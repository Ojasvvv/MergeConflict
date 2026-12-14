"""Validate whether a second scorer helps on weak queries, then score held-out data."""

import json, os
from pathlib import Path
import numpy as np
import torch
import torch.nn.functional as F
from safetensors.torch import load_file

root = Path(os.environ["T"])
torch.backends.cuda.matmul.allow_tf32 = True


def tables(name):
    d = load_file(root / (name + ".safetensors"), device="cuda")
    return [F.normalize(d[key].float()) for key in ("cue", "answer")]


main = tables("retrieval")
semantic = tables("semantic")


def read(name):
    return torch.tensor(
        np.load(root / (name + ".npy")), device="cuda", dtype=torch.long
    )


x = read("directed")
hard = read("novel")
weights = [0, 0.15, 0.30, 0.5, 0.75, 1]
gates = [0.1 + i * 0.025 for i in range(21)] + [1.1]


def score(rows):
    peaks = []
    ranks = []
    for raw in rows.split(256):
        a, b, c = raw.T

        def predict(q, k):
            s = F.normalize(q[a] + q[b]) @ k.T
            s.scatter_(1, raw[:, :2], -100)
            return s

        d = predict(*main)
        sem = predict(*semantic)
        peaks.append(d.amax(1))

        def rank(s):
            return 1 + (s > s.gather(1, c[:, None])).sum(1)

        ranks.append(torch.stack([rank(torch.lerp(d, sem, w)) for w in weights]))
    return torch.cat(peaks).cpu().numpy(), torch.cat(ranks, 1).cpu().numpy()


def metrics(r):
    return dict(
        top1=float(np.mean(r == 1)),
        top5=float(np.mean(r <= 5)),
        mrr=float(np.mean(1 / r)),
    )


def selection(dataset, gate, i):
    peaks, r = dataset
    return np.where(peaks < gate, r[i], r[0])


v = [score(x[20000:40000]), score(hard[:6000])]
quality, gate, i = max(
    (sum(np.mean(1 / selection(s, t, i)) for s in v) / 2, t, i)
    for t in gates
    for i in range(len(weights))
)
report = dict(gate=round(gate, 4), weight=weights[i], validation_mrr=quality)
print(report, flush=True)
for name, rows in [("ordinary", x[:20000]), ("strict", hard[6000:])]:
    dataset = score(rows)
    report[name] = dict(
        original=metrics(dataset[1][0]),
        combined=metrics(selection(dataset, gate, i)),
        second_pass=float(np.mean(dataset[0] < gate)),
    )
    print(name, report[name], flush=True)
(root / "blend.json").write_text(json.dumps(report, indent=2))
