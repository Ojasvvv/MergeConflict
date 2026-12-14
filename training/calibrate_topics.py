"""Compare web retrieval with frequency-only and tune a popularity adjustment on validation."""

import json
import numpy as np
import torch
from train_topics import root, device, vocab, temperature
from safetensors.torch import load_file
from torch.nn.functional import normalize

# Same shuffled triples and GPU draws as train_topics.py.
rows = torch.from_numpy(np.load(root / "topics.npy")).to(device, dtype=torch.long)
axes = torch.arange(3, device=device)[None, :]


def split(data):
    ix = (torch.randint(0, 3, (len(data), 1), device=device) + axes) % 3
    return data.gather(1, ix)


test, valid = split(rows[:20000]), split(rows[20000:40000])
counts = torch.bincount(rows[40000:].flatten(), minlength=vocab)
prior = counts.float().clamp_min(1).log()
table = normalize(load_file(root / "topic.safetensors", device=device)["topic"].float())


def measure(data, options):
    acc = torch.zeros(len(options), 3, device=device)
    for r in data.split(256):
        a, b, c = r.T
        context = normalize(table[a] + table[b])
        score = (context @ table.T) / temperature
        for i, alpha in enumerate(options):
            adjusted = (
                score + alpha * prior
                if alpha is not None
                else prior.expand_as(score).clone()
            )
            adjusted.scatter_(1, r[:, :2], -1e6)
            order = adjusted.topk(20, 1).indices == c[:, None]
            for j, k in enumerate((1, 5, 20)):
                acc[i, j] += order[:, :k].sum()
    return {
        str(alpha): [round(x, 6) for x in line]
        for alpha, line in zip(options, (acc / len(data)).tolist())
    }


validation = measure(valid, [0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5])
selected = float(max(validation, key=lambda a: validation[a][1]))
result = {
    "validation": validation,
    "selected": selected,
    "test": measure(test, [None, 0, selected]),
}
print(result)
(root / "calibration.json").write_text(json.dumps(result, indent=2))
(root / "prior.json").write_text(
    json.dumps(dict(weight=selected, counts=counts.tolist()))
)
