"""Export the quantized card ranker and a short list of associations per input."""

import base64, hashlib, json, os
from pathlib import Path
import numpy as np
from safetensors import safe_open

root = Path(__file__).resolve().parent
stage = Path(os.environ["T"])
app = root.parent / "app"


def read(path):
    return json.loads(path.read_text())


def write(name, obj):
    payload = json.dumps(obj, separators=(",", ":"), ensure_ascii=False).encode()
    (app / name).write_bytes(payload)
    return dict(bytes=len(payload), sha256=hashlib.sha256(payload).hexdigest())


settings = read(root / "release-directed.json")
conf = settings["association"]
model = read(stage / (settings["variant"] + "-edges.json"))
model.update({k: v for k, v in settings.items() if k != "association"})
titles = read(stage / "words.json")
names = read(app / "pair-weights.json")["names"]
assert names == titles[: len(names)]
cards = [
    line.split("|")
    for line in (root / "expansion.txt").read_text().splitlines()
    if line
]
lower = {name.casefold(): i for i, name in enumerate(titles)}
ids = list(range(len(names))) + [lower[name.casefold()] for name, emoji, joke in cards]
assert len(set(ids)) == len(ids)


def affinities(name):
    with safe_open(stage / (name + ".safetensors"), framework="np") as f:
        q, k = [f.get_tensor(key)[ids].astype("f") for key in ("cue", "answer")]
    return q @ k.T


w = conf["semanticWeight"]
scores = (1 - w) * affinities("retrieval") + w * affinities("semantic")
scores[:, model["base"]] = -1
np.fill_diagonal(scores, -1)
size = conf["neighbors"]
rows = np.argsort(-scores, kind="stable")[:, :size]
# Two bytes for the candidate id, then one byte of affinity.
edges = np.empty((*rows.shape, 3), dtype=np.uint8)
edges[:, :, 0] = rows % 256
edges[:, :, 1] = rows // 256
edges[:, :, 2] = np.rint(np.take_along_axis(scores, rows, 1).clip(0, 1) * 255)
extra = dict(**conf, cards=[row[:2] for row in cards], edges=base64.b64encode(edges.tobytes()).decode())
report = dict(
    **write("topic-weights.json", model),
    association=write("associations.json", extra),
    release=settings,
)
legacy = read(Path(os.environ["V"]) / "web-edges.json")
legacy.update(read(root / "release.json"))
assert legacy["base"] == model["base"]
report["fallback"] = write("topic-fallback.json", legacy)
for key in ("metrics", "transfer", "edge-audit", "adaptation", "blend"):
    report[key] = read(stage / (key + ".json"))
(root / "topic-metrics.json").write_text(json.dumps(report, indent=2) + "\n")
