"""Test whether held-out pairs also have unseen individual clue-to-answer links."""

import json, os
from pathlib import Path
import torch, numpy as np
from torch.nn import functional as F
from safetensors.torch import load_file

torch.backends.cuda.matmul.allow_tf32 = True
torch.set_num_threads(2)
stage = Path(os.environ["T"])
x = np.load(stage / "directed.npy")


def keys(t):
    return t[:, :2].astype("int64") * 65536 + t[:, 2:3]


held = x[:20000]
known = np.isin(keys(held), keys(x[40000:])).sum(axis=1)
z = load_file(stage / "retrieval.safetensors", device="cuda")
q, k = [F.normalize(z[name].float()) for name in ("cue", "answer")]
rows = torch.tensor(held, device="cuda", dtype=torch.long)
ranks = []
for r in rows.split(256):
    left, right, y = r.T
    s = (q[left] + q[right]) @ k.T
    s.scatter_(1, r[:, :2], -1e5)
    ranks.append((s > s.gather(1, y[:, None])).sum(1))
rank = torch.cat(ranks).cpu().numpy()
report = {}
for old in [0, 1, 2]:
    subset = rank[known == old]
    report[old] = dict(
        rows=len(subset), first=int((subset == 0).sum()), top5=int((subset < 5).sum())
    )
print(report)
(stage / "edge-audit.json").write_text(json.dumps(report, indent=2))
