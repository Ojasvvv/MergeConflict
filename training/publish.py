"""Publish only the scored, quantized edge weights and model configuration."""

from pathlib import Path
import os, json, hashlib, subprocess
import numpy as np

v = Path(os.environ["V"])
here = Path(__file__).resolve().parent
app = here.parent / "app"
settings = json.loads((here / "release.json").read_text())
variant = settings["variant"]
model = json.loads((v / (variant + "-edges.json")).read_text())
game = json.loads(subprocess.check_output(["node", here / "data.mjs"]))
assert game["names"] == json.loads((app / "pair-weights.json").read_text())["names"]
model.update(settings)
out = app / "topic-weights.json"
out.write_text(json.dumps(model, separators=(",", ":")))
metrics = dict(
    triples=json.loads((v / "topic-metrics.json").read_text()),
    ranker=json.loads((v / "ablation.json").read_text()),
    calibration=json.loads((v / "calibration.json").read_text()),
    release=settings,
    bytes=out.stat().st_size,
    sha256=hashlib.sha256(out.read_bytes()).hexdigest(),
)
(here / "topic-metrics.json").write_text(json.dumps(metrics, indent=2) + "\n")
# Mirror v1's held-out unordered recipes for exact end-to-end JS scoring.
pairs = np.asarray(game["pairs"])
ids = np.random.default_rng(171).permutation(len(pairs))
(v / "test-pairs.json").write_text(json.dumps(pairs[ids[: len(pairs) // 10]].tolist()))
