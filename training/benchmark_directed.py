"""Time a resident retriever using deterministic queries from the full vocabulary."""

import os, time, argparse
from pathlib import Path
import numpy as np
from query_directed import Retriever

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("folder", type=Path, nargs="?", default=Path(__file__).parent)
parser.add_argument("--cuda", action="store_true")
args = parser.parse_args()
t = time.perf_counter()
model = Retriever(args.folder, args.cuda)
print("Load ms", round((time.perf_counter() - t) * 1000, 2))
print("OPENBLAS_NUM_THREADS", os.environ.get("OPENBLAS_NUM_THREADS"))
times = []
for a, b in np.random.default_rng(171).integers(0, len(model.names), size=(225, 2)):
    start = time.perf_counter()
    model.combine(model.names[a], model.names[b], 5)
    times.append(1000 * (time.perf_counter() - start))
print(
    "200 queries, after 25 warm-ups. Median, p95, p99 (ms)",
    np.round(np.percentile(times[25:], [50, 95, 99]), 3),
)
for a, b in [
    ("database", "cache"),
    ("coffee", "morning"),
    ("water", "fire"),
    ("zombie process", "rubber duck"),
]:
    try:
        pred = model.combine(a, b)
        assert pred == model.combine(b, a)
        print(a, b, pred[:3])
    except ValueError as exc:
        print(exc)
