"""CPU inference over the trained answer vocabulary. No transformer, network or GPU required."""

from pathlib import Path
import argparse, json
import numpy as np
from safetensors.numpy import load_file


class Retriever:
    def __init__(self, folder, cuda=False):
        folder = Path(folder)
        self.names = json.loads((folder / "words.json").read_text())
        self.index = {s: i for i, s in enumerate(self.names)}
        self.lower = {s.casefold(): i for i, s in enumerate(self.names)}
        weights = load_file(folder / "retrieval.safetensors")
        self.q = weights["cue"].astype(np.float32)
        self.cuda = cuda
        if cuda:
            import torch

            self.k = torch.as_tensor(weights["answer"], device="cuda")
        else:
            self.k = weights["answer"].astype(np.float32)
        self.allowed = np.zeros(len(self.names), dtype=bool)
        self.allowed[json.loads((folder / "outputs.json").read_text())] = True

    def vector(self, s):
        hit = self.index.get(s, self.lower.get(s.casefold()))
        if hit is not None:
            return self.q[hit]
        parts = [
            self.lower[x]
            for x in s.casefold().replace("-", " ").split()
            if x in self.lower
        ]
        if not parts:
            raise ValueError(f"No known terms in {s!r}")
        v = self.q[parts].sum(0)
        return v / max(1e-9, np.linalg.norm(v))

    def combine(self, a, b, limit=5):
        q = self.vector(a) + self.vector(b)
        q /= max(1e-9, np.linalg.norm(q))
        if self.cuda:
            import torch

            s = (
                (self.k @ torch.as_tensor(q, device="cuda", dtype=self.k.dtype))
                .float()
                .cpu()
                .numpy()
            )
        else:
            s = self.k @ q
        s[~self.allowed] = -np.inf
        for word in (a, b):
            if word.casefold() in self.lower:
                s[self.lower[word.casefold()]] = -np.inf
            if word in self.index:
                s[self.index[word]] = -np.inf
        ix = np.argpartition(-s, limit)[:limit]
        return [(self.names[j], round(float(s[j]), 5)) for j in ix[np.argsort(-s[ix])]]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Rank words by cosine similarity to two clues."
    )
    parser.add_argument("left")
    parser.add_argument("right")
    parser.add_argument("--model", type=Path, default=Path(__file__).parent)
    parser.add_argument("--limit", type=int, choices=range(1, 21), default=5)
    parser.add_argument(
        "--cuda", action="store_true", help="Use PyTorch CUDA for FP16 answer search"
    )
    args = parser.parse_args()
    try:
        for name, score in Retriever(args.model, args.cuda).combine(
            args.left, args.right, args.limit
        ):
            print(f"{score:.4f}  {name}")
    except ValueError as exc:
        parser.error(str(exc))
