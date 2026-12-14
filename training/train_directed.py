"""Directed two-cue retrieval on a single GPU. The input and target roles are distinct."""

import json, os, time, subprocess
from pathlib import Path
import torch
from torch import nn
from torch.nn import functional as F
import numpy as np
from safetensors.torch import save_file, load_file

root = Path(os.environ["T"])
dim = 768
batch = 4096
group = 1024
temp = 0.044


class Directed(nn.Module):
    def __init__(self, seed):
        super().__init__()
        self.cue = nn.Embedding.from_pretrained(seed.clone(), freeze=False)
        self.answer = nn.Embedding.from_pretrained(seed.clone(), freeze=False)
        self.project = nn.Sequential(
            nn.LayerNorm(dim),
            nn.Linear(dim, 768),
            nn.SiLU(),
            nn.Linear(768, dim, bias=False),
        )
        nn.init.zeros_(self.project[-1].weight)

    def transform(self, x):
        # Same map for both cues. Its output can be evaluated ahead of gameplay.
        return F.normalize(x + 0.04 * self.project(x).float())

    def forward(self, r):
        a, b, z = r.T
        left, right = self.transform(self.cue(r[:, :2])).unbind(1)
        query = F.normalize(left + right)
        targets = F.normalize(self.answer(z))
        scores = (
            torch.bmm(
                query.view(-1, group, dim).half(),
                targets.view(-1, group, dim).transpose(1, 2).half(),
            ).float()
            / temp
        )
        ids = z.view(-1, group, 1)
        other = ids.transpose(1, 2)
        # Do not treat a duplicate positive or an input as an incorrect candidate.
        exclude = (
            ((ids == other) & ~eye)
            | (a.view(-1, group, 1) == other)
            | (b.view(-1, group, 1) == other)
        )
        return F.cross_entropy(
            scores.masked_fill(exclude, -1e6).view(batch, group), target
        )

    @torch.no_grad()
    def export(self):
        return {
            "cue": torch.cat(
                [self.transform(x) for x in self.cue.weight.split(2048)]
            ).half(),
            "answer": F.normalize(self.answer.weight).half(),
        }


@torch.no_grad()
def evaluate(table, rows):
    cue, answer = [F.normalize(table[name].float()) for name in ["cue", "answer"]]
    rank = []
    for data in rows.split(256):
        a, b, y = data.T
        s = (cue[a] + cue[b]) @ answer.T
        s.scatter_(1, data[:, :2], -1e5)
        rank.append((s > s.gather(1, y[:, None])).sum(1))
    pos = torch.cat(rank)
    return {
        **{f"top{k}": round(float((pos < k).float().mean()), 6) for k in (1, 5, 20)},
        "mrr": round(float((1 / (1 + pos.float())).mean()), 6),
    }


def cool():
    try:
        degrees = float(
            subprocess.check_output(
                [
                    "nvidia-smi",
                    "--query-gpu=temperature.gpu",
                    "--format=csv,noheader,nounits",
                ],
                timeout=4,
            )
        )
        if degrees >= 82:
            time.sleep(4)
    except (OSError, ValueError, subprocess.SubprocessError):
        pass


if __name__ == "__main__":
    torch.manual_seed(522)
    torch.set_num_threads(2)
    torch.backends.cuda.matmul.allow_tf32 = True
    triples = torch.from_numpy(np.load(root / "directed.npy")).to("cuda", torch.long)
    test, valid, train = triples[:20000], triples[20000:40000], triples[40000:]
    initial = torch.from_numpy(np.load(root / "initial.npy")).to("cuda", torch.float32)
    initial = F.normalize(initial - initial.mean(0))
    assert initial.shape == (65536, dim)
    base = {"cue": initial.half(), "answer": initial.half()}
    ref = evaluate(base, valid)
    net = Directed(initial).cuda()
    del initial
    eye = torch.eye(group, dtype=torch.bool, device="cuda")
    target = torch.arange(group, device="cuda").repeat(batch // group)
    optimizer = torch.optim.AdamW(
        net.parameters(), lr=0.001, weight_decay=0.02, fused=True
    )
    params = sum(x.numel() for x in net.parameters())
    best = -1
    history = []
    started = time.monotonic()
    print(
        params,
        "trainable parameters",
        len(train),
        "training rows, initial validation",
        ref,
        flush=True,
    )
    for epoch, lr in enumerate([0.002, 0.0015, 0.001, 0.00055, 0.00025, 0.0001], 1):
        optimizer.param_groups[0]["lr"] = lr
        total = 0
        order = torch.randperm(len(train), device="cuda")
        net.train()
        for k, ix in enumerate(order.split(batch)):
            if len(ix) < batch:
                break
            optimizer.zero_grad(set_to_none=True)
            with torch.autocast("cuda", dtype=torch.bfloat16):
                loss = net(train[ix])
            loss.backward()
            optimizer.step()
            total = total + loss.detach()
            if k % 100 == 99:
                print(
                    "epoch",
                    epoch,
                    "batch",
                    k + 1,
                    "mean loss",
                    round(float(total) / (k + 1), 4),
                    flush=True,
                )
                cool()
        net.eval()
        fitted = net.export()
        scores = evaluate(fitted, valid)
        info = dict(
            epoch=epoch,
            lr=lr,
            loss=round(float(total) / (len(train) // batch), 6),
            validation=scores,
            seconds=round(time.monotonic() - started, 1),
        )
        history.append(info)
        print(info, flush=True)
        if scores["mrr"] > best:
            best = scores["mrr"]
            selected = epoch
            save_file(fitted, root / "stage.tmp")
            (root / "stage.tmp").replace(root / "retrieval.safetensors")
            save_file(net.state_dict(), root / "trainable.safetensors")
        del fitted
        cool()
    baseline = evaluate(base, test)
    score = evaluate(load_file(root / "retrieval.safetensors", device="cuda"), test)
    summary = dict(
        corpus=json.loads((root / "data_counts.json").read_text()),
        parameters=params,
        train=len(train),
        validation=len(valid),
        test=len(test),
        epochs=history,
        selected=selected,
        initial_validation=ref,
        initial_test=baseline,
        trained_test=score,
        peak_MiB=torch.cuda.max_memory_allocated() // 2**20,
    )
    print("test", baseline, score, flush=True)
    (root / "metrics.json").write_text(json.dumps(summary, indent=2))
