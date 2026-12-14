"""Inspect a trained topic checkpoint outside the game. No API or GPU needed."""

import argparse
import json
from pathlib import Path
import numpy as np
from safetensors.numpy import load_file


def unit(x):
    return x / np.maximum(np.linalg.norm(x, axis=-1, keepdims=True), 1e-9)


def main():
    p = argparse.ArgumentParser()
    p.add_argument(
        "checkpoint", type=Path, help="Folder with topic.safetensors and vocab.json"
    )
    p.add_argument("first")
    p.add_argument("second")
    p.add_argument("--limit", type=int, default=5)
    p.add_argument(
        "--raw", action="store_true", help="Rank with cosine similarity alone"
    )
    options = p.parse_args()
    names = json.loads((options.checkpoint / "vocab.json").read_text())
    idx = {name: i for i, name in enumerate(names)}

    def find(s):
        s = s.lower().strip().replace(" ", "-")
        if s not in idx:
            p.error(f"No exact web tag for {s!r}")
        return idx[s]

    a, b = map(find, (options.first, options.second))
    table = unit(
        load_file(options.checkpoint / "topic.safetensors")["topic"].astype("f")
    )
    affinity = table @ unit(table[a] + table[b])
    if not options.raw:
        prior = json.loads((options.checkpoint / "prior.json").read_text())
        affinity = affinity / 0.075 + prior["weight"] * np.log(
            np.maximum(prior["counts"], 1)
        )
    affinity[[a, b]] = -np.inf
    for j in np.argsort(-affinity)[: min(50, max(1, options.limit))]:
        print(f"{names[j]}  {affinity[j]:.4f}")


if __name__ == "__main__":
    main()
