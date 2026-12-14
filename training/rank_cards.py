"""Train a symmetric game scorer, then compile the learned affinities for browsers."""

import os, json, subprocess, base64
from pathlib import Path
import numpy as np
import torch
from torch import nn
import torch.nn.functional as F
from safetensors.torch import load_file, save_file

root = Path(__file__).resolve().parent
cache = Path(os.environ["V"])
torch.set_num_threads(2)
torch.backends.cuda.matmul.allow_tf32 = True
device = "cuda"
game = json.loads(subprocess.check_output(["node", root / "data.mjs"]))
names = game["names"]
n = len(names)
ordered = np.array(game["pairs"])[
    np.random.default_rng(171).permutation(len(game["pairs"]))
]
k = len(ordered) // 10
test, valid, train = [
    torch.as_tensor(x, device=device)
    for x in (ordered[:k], ordered[k : 2 * k], ordered[2 * k :])
]
freq = torch.bincount(train[:, 2], minlength=n)
base = game["base"]


def center(x):
    return F.normalize(x - x.mean(0))


def geometry():
    x = np.load(cache / "semantic.npz")
    names_raw, copy_raw, tags = [
        torch.tensor(x[key], device=device) for key in ["cards", "copy", "tag"]
    ]
    title, caption = center(names_raw), center(copy_raw)
    # Smooth links from cards to the web vocabulary. Exact matches dominate when present.
    similarity = names_raw @ tags.T
    sims, ix = similarity.topk(12, dim=1)
    weight = (sims / 0.036).softmax(1)
    vocab = F.normalize(
        load_file(cache / "topic.safetensors", device=device)["topic"].float()
    )
    web = center((vocab[ix] * weight[:, :, None]).sum(1))
    features = [title @ title.T, caption @ caption.T, title @ caption.T, web @ web.T]
    return torch.stack(features, 2) * 5


def evidence(rows):
    a, b, c = rows.T
    idx = torch.cat([a * n + c, b * n + c])
    return torch.bincount(idx, minlength=n * n).reshape(n, n).float().log1p()


def inputs(geo, rows):
    return torch.cat([geo, evidence(rows)[:, :, None]], 2)


class Ranker(nn.Module):
    def __init__(self):
        super().__init__()
        self.edge = nn.Sequential(
            nn.Linear(5, 24), nn.SiLU(), nn.Linear(24, 1, bias=False)
        )
        self.balance = nn.Parameter(torch.tensor(0.2))

    def forward(self, features):
        return self.edge(features).squeeze(-1)


def logits(values, rows, balance):
    left, right = values.unbind(1)
    scores = left + right - balance * (left - right).abs()
    scores[:, base] = -1e4
    return scores.scatter(1, rows[:, :2], -1e4)


@torch.no_grad()
def compile_model(net, features):
    raw = net(features)
    # A common additive offset cancels in the softmax and in the absolute difference.
    lo = raw.min()
    step = (raw.max() - lo) / 255
    edges = ((raw - lo) / step).round().byte()
    return edges, step, net.balance.tanh()


def original(rows):
    m = json.loads((root.parent / "app/pair-weights.json").read_text())
    E, W, b = [
        torch.tensor(
            np.frombuffer(base64.b64decode(raw), dtype=np.int8).copy(), device=device
        ).float()
        * scale
        for scale, raw in m["weights"]
    ]
    x, y = rows[:, :2].T
    e = E.reshape(n, -1)
    torch.backends.cuda.matmul.allow_tf32 = False
    p = (F.relu(e[x] + e[y]) @ W.reshape(-1, n) + b).softmax(1)
    torch.backends.cuda.matmul.allow_tf32 = True
    prob, pick = p.max(1)
    counts = torch.tensor(m["freq"], device=device)
    support = torch.tensor(m["support"], device=device)
    use = (
        (counts[x] >= 5)
        & (counts[y] >= 5)
        & (pick != x)
        & (pick != y)
        & (support[pick] >= 5)
        & (prob >= 0.90)
    )
    return use, pick


@torch.no_grad()
def stats(compiled, rows, threshold=0):
    table, step, weight = compiled
    scores = logits(table.float()[rows[:, :2]] * step, rows, weight)
    prob, pred = scores.softmax(1).max(1)
    actual = rows[:, 2]
    rare = freq[actual] <= 10
    use, old = original(rows)
    correct = pred == actual
    take = (~use) & (prob >= threshold)

    def count(x):
        return int(x.sum())

    return dict(
        rows=len(rows),
        rare=count(rare),
        top1=count(correct),
        top5=count((scores.topk(5, 1).indices == actual[:, None]).any(1)),
        rare_hits=count(correct & rare),
        prior_accepted=count(use),
        prior_hits=count(use & (old == actual)),
        extra=count(take),
        extra_hits=count(take & correct),
        extra_rare_hits=count(take & correct & rare),
    )


def fit(geo, kind):
    torch.manual_seed(2026)
    net = Ranker().to(device)
    opt = torch.optim.AdamW(net.parameters(), lr=0.025, weight_decay=0.01)
    # Cross-fit the directed count feature so the target cannot count its own recipe.
    fold = torch.arange(len(train), device=device) % 4
    chunks = [(inputs(geo, train[fold != i]), train[fold == i]) for i in range(4)]
    full = inputs(geo, train)
    best = -1
    for epoch in range(12):
        if epoch == 8:
            opt.param_groups[0]["lr"] = 0.006
        for feats, part in chunks:
            for ix in torch.randperm(len(part), device=device).split(384):
                rows = part[ix]
                target = rows[:, 2]
                logits_batch = logits(net(feats[rows[:, :2]]), rows, net.balance.tanh())
                loss = F.cross_entropy(logits_batch, target, reduction="none")
                weights = freq[target].float().rsqrt()
                loss = loss @ weights / weights.sum()
                opt.zero_grad(set_to_none=True)
                loss.backward()
                opt.step()
        if epoch in [1, 3, 5, 7, 9, 11]:
            compiled = compile_model(net, full)
            metrics = stats(compiled, valid)
            score = metrics["extra_hits"]
            if score > best:
                best = score
                selected = epoch + 1
                out = compiled
                save_file(net.state_dict(), cache / (kind + ".safetensors"))
    result = {"epoch": selected, "validation": stats(out, valid)}
    print(kind, result, flush=True)
    return out, result


def pack(out):
    table, step, weight = out
    return {
        "step": float(step),
        "balance": float(weight),
        "base": base,
        "edges": base64.b64encode(table.cpu().numpy().tobytes()).decode(),
    }


if __name__ == "__main__":
    geo = geometry()
    report = {}
    for key, mask in [
        ("counts", [0, 0, 0, 0]),
        ("text", [1, 1, 1, 0]),
        ("web", [1, 1, 1, 1]),
    ]:
        out, report[key] = fit(geo * torch.tensor(mask, device=device), key)
        (cache / (key + "-edges.json")).write_text(
            json.dumps(pack(out), separators=(",", ":"))
        )
    for t in [0, 0.01, 0.025, 0.05, 0.10, 0.15, 0.20, 0.3, 0.5]:
        print(t, stats(out, valid, t), flush=True)
    (cache / "ablation.json").write_text(json.dumps(report, indent=2))
