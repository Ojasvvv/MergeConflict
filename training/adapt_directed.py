"""Adapt the directed network to Merge Conflict. Compile a single matrix for phones."""

import json, os
from pathlib import Path
import torch
from torch import nn
import torch.nn.functional as F
from safetensors.torch import load_file, save_file
from rank_cards import (
    cache,
    train,
    valid,
    device,
    names,
    n,
    freq,
    center,
    geometry,
    evidence,
    compile_model,
    logits,
    pack,
    root,
    base,
)
import numpy as np

stage = Path(os.environ["T"])
torch.backends.cuda.matmul.allow_tf32 = False


def features(extended=False):
    # Fixed web representations only. No access to held-out answers.
    legacy = geometry()
    bank = load_file(stage / "retrieval.safetensors")
    assert names == json.loads((stage / "words.json").read_text())[:n]
    inputs, outputs = [
        F.normalize(bank[key][:n].float().to(device)) for key in ("cue", "answer")
    ]
    cards = center(
        torch.tensor(np.load(cache / "semantic.npz")["cards"], device=device)
    )
    hints = center(torch.tensor(np.load(stage / "hint-vectors.npy"), device=device))
    priors = F.normalize(
        torch.tensor(np.load(stage / "initial.npy")[:n].astype("f"), device=device)
        - torch.tensor(
            np.load(stage / "initial.npy", mmap_mode="r").mean(0, dtype="f"),
            device=device,
        )
    )
    directed = inputs @ outputs.T
    extra = (
        torch.stack(
            [
                directed,
                directed.T,
                inputs @ inputs.T,
                outputs @ outputs.T,
                cards @ hints.T,
                hints @ cards.T,
                hints @ hints.T,
                priors @ priors.T,
            ],
            2,
        )
        * 5
    )
    if extended:
        second = load_file(stage / "semantic.safetensors")
        q, k = [
            F.normalize(second[key][:n].float().to(device)) for key in ("cue", "answer")
        ]
        cross = q @ k.T
        semantic = torch.stack([cross, cross.T, q @ q.T, k @ k.T], 2) * 5
        return torch.cat([legacy, extra, semantic], 2)
    return torch.cat([legacy, extra], 2)


def counts(rows):
    forward = evidence(rows)
    a, b, c = rows.T
    pair = (
        torch.bincount(torch.cat([a * n + b, b * n + a]), minlength=n * n)
        .reshape(n, n)
        .float()
    )
    profile = F.normalize(forward)
    return torch.stack([forward, forward.T, pair, profile @ profile.T], 2)


class Scorer(nn.Module):
    def __init__(self, width):
        super().__init__()
        self.edge = nn.Sequential(
            nn.Linear(width, 32), nn.SiLU(), nn.Linear(32, 1, bias=False)
        )
        self.balance = nn.Parameter(torch.tensor(0.16))

    def forward(self, x):
        return self.edge(x).squeeze(-1)


def prior_mask():
    # Use exact browser acceptance for validation, including invalid/low-support classes.
    import subprocess

    code = """import {predict} from "./app/pair-model.mjs";import{readFileSync}from "node:fs";
    const {names,rows}=JSON.parse(readFileSync(0,"utf8"));
    console.log(JSON.stringify(rows.map(([a,b])=>!!(predict(names[a],names[b])?.confidence>=.5))))"""
    raw = subprocess.check_output(
        ["node", "--input-type=module", "-e", code],
        input=json.dumps(dict(names=names, rows=valid[:, :2].tolist())).encode(),
        cwd=root.parent,
    )
    return torch.tensor(json.loads(raw), device=device)


@torch.no_grad()
def evaluate(out, remaining):
    table, scale, balance = out
    scores = logits(table.float()[valid[:, :2]] * scale, valid, balance)
    prob, answer = scores.softmax(1).max(1)
    good = answer == valid[:, 2]
    pos = (scores > scores.gather(1, valid[:, 2:])).sum(1)
    return dict(
        top1=int(good.sum()),
        remaining=int(remaining.sum()),
        hits=int((good & remaining).sum()),
        top5=int(((pos < 5) & remaining).sum()),
        mrr=round(float((1 / (1 + pos[remaining].float())).mean()), 6),
        bins={
            str(t): [
                int((remaining & (prob >= t)).sum()),
                int((remaining & good & (prob >= t)).sum()),
            ]
            for t in [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]
        },
    )


def train_adapter(geo, mask, remaining, label, seed=154):
    torch.manual_seed(seed)
    model = Scorer(len(mask)).to(device)
    opt = torch.optim.AdamW(model.parameters(), lr=0.018, weight_decay=0.02)
    fold = torch.arange(len(train), device=device) % 4
    flags = torch.tensor(mask, device=device, dtype=torch.float32)

    # Only the other folds contribute recipe features for a given training pair.
    def inputs(rows):
        return torch.cat([geo, counts(rows)], 2) * flags

    subsets = [(inputs(train[fold != i]), train[fold == i]) for i in range(4)]
    full = inputs(train)
    best = -1
    for epoch in range(10):
        if epoch == 7:
            opt.param_groups[0]["lr"] = 0.004
        for data, part in subsets:
            for ix in torch.randperm(len(part), device=device).split(256):
                rows = part[ix]
                # Mask all recipe statistics for a fraction of examples to learn a text-only path.
                x = data[rows[:, :2]]
                x[:, :, -4:] *= torch.rand((len(rows), 1, 1, 1), device=device) > 0.18
                with torch.autocast("cuda", dtype=torch.bfloat16):
                    edge = model(x)
                score = logits(edge.float(), rows, model.balance.tanh())
                target = rows[:, 2]
                loss = F.cross_entropy(score, target, reduction="none")
                weight = freq[target].float().pow(-0.65)
                loss = loss @ weight / weight.sum()
                opt.zero_grad(set_to_none=True)
                loss.backward()
                opt.step()
        with torch.no_grad():
            out = compile_model(model, full)
            result = evaluate(out, remaining)
            if result["mrr"] > best:
                best = result["mrr"]
                bestmetrics = dict(epoch=epoch + 1, **result)
                chosen = pack(out)
                save_file(model.state_dict(), stage / (label + ".safetensors"))
    (stage / (label + "-edges.json")).write_text(
        json.dumps(chosen, separators=(",", ":"))
    )
    print(label, bestmetrics, flush=True)
    return bestmetrics


if __name__ == "__main__":
    geo = features()
    rest = ~prior_mask()
    report = {}
    for label, mask in [
        ("without-directed", [1] * 4 + [0] * 4 + [1] * 8),
        ("directed", [1] * 16),
    ]:
        report[label] = train_adapter(geo, mask, rest, label)
    report["both"] = train_adapter(features(True), [1] * 20, rest, "both")
    (stage / "adaptation.json").write_text(json.dumps(report, indent=2))
