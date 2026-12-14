"""Create a harder benchmark from additional associations untouched by the supervised task."""

from directed_data import data, records, stop
import json
import numpy as np

vocab = json.loads((data / "words.json").read_text())
ids = {s.lower(): i for i, s in enumerate(vocab)}
directed = np.load(data / "directed.npy")


def key(a, b):
    return np.int64(a) * 65536 + b


# Treat appearances anywhere in the earlier experiment as seen, including validation.
seen = np.unique(
    np.concatenate(
        [key(directed[:, 0], directed[:, 2]), key(directed[:, 1], directed[:, 2])]
    )
)
pairs = key(directed[:, 0], directed[:, 1])
has_target = set(directed[40000:, 2].tolist())
rng = np.random.default_rng(1093)
examples = []
for w, links in records("associations", ["word", "associates"]):
    label = ids.get(w.lower())
    if label not in has_target or w != vocab[label]:
        continue
    known = []
    for clue in links[:60]:
        term = clue.strip(" .,?!").lower()
        x = ids.get(term)
        if x is None or term in stop or x == label or x in known:
            continue
        if (
            term.rstrip("s") == w.lower().rstrip("s")
            or w.lower() in term.split()
            or term in w.lower().split()
        ):
            continue
        known.append(x)
    # Sample alternate cues from the next group after the strongest training links.
    for a, b in zip(known[14:22:2], known[15:23:2]):
        if max(a, b) >= 995:
            examples.append((min(a, b), max(a, b), label))
x = np.asarray(examples, dtype=np.int32)
x = x[~(np.isin(key(x[:, 0], x[:, 2]), seen) | np.isin(key(x[:, 1], x[:, 2]), seen))]
x = x[~np.isin(key(x[:, 0], x[:, 1]), pairs)]
_, idx, count = np.unique(key(x[:, 0], x[:, 1]), return_index=True, return_counts=True)
x = x[idx[count == 1]]
rng.shuffle(x)
print("strict pairs", len(x))
assert len(x) >= 18000
np.save(data / "novel.npy", x[:18000])
for a, b, c in x[:10]:
    print(vocab[a], vocab[b], vocab[c])
