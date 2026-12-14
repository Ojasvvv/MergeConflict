"""Compare both checkpoints, then evaluate and export a compact int8 network."""

import base64
import hashlib
import json

from train import cache, n, names, np, pairs, predict, root, score, test, train, valid

freq = np.bincount(train[:, :2].ravel(), minlength=n)
support = np.bincount(train[:, 2], minlength=n)


def quantize(x):
    scale = float(abs(x).max() / 127)
    packed = np.round(x / scale).clip(-127, 127).astype("int8")
    return [scale, base64.b64encode(packed.tobytes()).decode()], packed.astype(
        "f"
    ) * scale


def metrics(params, rows):
    logits = predict(*params, rows)
    top = logits.argmax(1)
    prob = 1 / np.exp(logits - logits.max(1, keepdims=True)).sum(1)
    rare = support[rows[:, 2]] <= 10
    use = (
        (prob >= 0.90)
        & (freq[rows[:, :2]].min(1) >= 5)
        & (support[top] >= 5)
        & (top != rows[:, 0])
        & (top != rows[:, 1])
    )
    return dict(
        rows=len(rows),
        **score(logits, rows),
        rareRows=int(rare.sum()),
        rareTop1=score(logits[rare], rows[rare])["top1"],
        accepted=int(use.sum()),
        acceptedTop1=score(logits[use], rows[use])["top1"],
    )


results = {}
models = {}
for h in [192, 768]:
    model = np.load(cache / f"weights-{h}.npz")
    compressed, decoded = zip(*(quantize(model[k]) for k in ["E", "W", "b"]))
    results[h] = {
        "epoch": int(model["epoch"]),
        "parameters": sum(x.size for x in decoded),
        "validation": metrics(decoded, valid),
    }
    models[h] = (compressed, decoded)
# Prefer the smaller download if extra width buys <0.5 percentage points.
h = (
    768
    if results[768]["validation"]["top1"] > results[192]["validation"]["top1"] + 0.005
    else 192
)
weights, decoded = models[h]
# Evaluate the selected checkpoint on untouched pairs after model selection.
report = {
    "examples": len(pairs),
    "labels": n,
    "training": len(train),
    "validation": len(valid),
    "candidates": results,
    "selected": h,
    "test": metrics(decoded, test),
    "majorityBaseline": round(float((test[:, 2] == support.argmax()).mean()), 5),
}
content = json.dumps(
    {
        "width": h,
        "names": names,
        "freq": freq.tolist(),
        "support": support.tolist(),
        "weights": weights,
    },
    separators=(",", ":"),
)
(root.parent / "app" / "pair-weights.json").write_text(content)
report["bytes"] = len(content)
report["sha256"] = hashlib.sha256(content.encode()).hexdigest()
(root / "metrics.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
