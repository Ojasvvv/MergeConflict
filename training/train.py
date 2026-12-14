"""Train an order-invariant embedding classifier on the packaged game."""

import json
import os
import time
from pathlib import Path

import numpy as np

root = Path(__file__).resolve().parent
cache = Path(os.environ["MODEL_CACHE"])
cache.mkdir(parents=True, exist_ok=True)


def load():
    import subprocess

    return json.loads(subprocess.check_output(["node", root / "data.mjs"]))


SEED = 171
rng = np.random.default_rng(SEED)
data = load()
names = data["names"]
n = len(names)
pairs = np.asarray(data["pairs"], np.int32)
assert len({(min(a, b), max(a, b)) for a, b, c in pairs}) == len(pairs)
order = rng.permutation(len(pairs))
k = len(order) // 10
test, valid, train = pairs[order[:k]], pairs[order[k : 2 * k]], pairs[order[2 * k :]]


def score(y, rows):
    z = rows[:, 2]
    ranks = (y > y[np.arange(len(z)), z, None]).sum(1)
    return {
        "top1": round(float((ranks == 0).mean()), 5),
        "top5": round(float((ranks < 5).mean()), 5),
    }


def predict(E, W, b, rows):
    a, d = rows[:, 0], rows[:, 1]
    return np.maximum(0, E[a] + E[d]) @ W + b


def fit():
    # Each training example is an unordered pair of concept ids and one target.
    # A tied embedding lookup makes the network invariant to swapping inputs.
    h = int(os.environ.get("HIDDEN", "192"))
    E = rng.normal(0, 0.15, (n, h)).astype("f")
    W = rng.normal(0, 0.08, (h, n)).astype("f")
    b = np.zeros(n, "f")
    params = [E, W, b]
    first = [np.zeros_like(x) for x in params]
    second = [np.zeros_like(x) for x in params]
    step = 0
    best = 0
    start = time.time()
    for epoch in range(36):
        batch = train[rng.permutation(len(train))]
        lr = 0.014 if epoch < 18 else 0.006 if epoch < 29 else 0.002
        for i in range(0, len(batch), 512):
            a, d, target = batch[i : i + 512].T
            hidden = np.maximum(0, E[a] + E[d])
            logits = hidden @ W + b
            prob = np.exp(logits - logits.max(axis=1, keepdims=True))
            prob /= prob.sum(axis=1, keepdims=True)
            prob[np.arange(len(a)), target] -= 1
            prob /= len(a)
            delta = (prob @ W.T) * (hidden > 0)
            grad = np.zeros_like(E)
            np.add.at(grad, a, delta)
            np.add.at(grad, d, delta)
            step += 1
            rate = lr * np.sqrt(1 - 0.999**step) / (1 - 0.9**step)
            for p, m, v, g in zip(
                params, first, second, [grad, hidden.T @ prob, prob.sum(0)]
            ):
                m *= 0.9
                m += 0.1 * g
                v *= 0.999
                v += 0.001 * g * g
                p -= rate * m / (np.sqrt(v) + 1e-8)
        metrics = score(predict(E, W, b, valid), valid)
        print(epoch + 1, round(time.time() - start, 1), metrics, flush=True)
        if metrics["top1"] > best:
            best = metrics["top1"]
            np.savez(cache / f"weights-{h}.npz", E=E, W=W, b=b, epoch=epoch + 1)


if __name__ == "__main__":
    fit()
