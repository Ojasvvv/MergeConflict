"""Build web training triples from public topic metadata only. Never reads code or accounts."""

import os, gzip, json, re
from pathlib import Path
import numpy as np
import pyarrow.parquet as pq
from collections import Counter
from itertools import groupby
from operator import itemgetter

cache = Path(os.environ["V"])


def stack():
    with gzip.open(cache / "fulltags.gz", "rb") as f:
        assert next(f).strip() == b"Id,Tag"
        for _, g in groupby(
            (line.rstrip().split(b",", 1) for line in f), itemgetter(0)
        ):
            yield [tag for _, tag in g]


def github():
    for i in range(4):
        for batch in pq.ParquetFile(cache / f"gh{i}.parquet").iter_batches(
            columns=["topics"], batch_size=16384
        ):
            for topics in batch.column(0).to_pylist():
                if topics:
                    yield [x.encode() for x in topics]


def encode(source, groups):
    count = Counter()
    ids = {}
    skip = re.compile(rb"[^a-z0-9+.#-]")

    def index(tag):
        if tag not in ids:
            ids[tag] = (
                len(ids) + 1 if 1 < len(tag) <= 48 and not skip.search(tag) else 0
            )
        return ids[tag]

    seen = 0
    with (cache / (source + ".bin")).open("wb") as f:
        buf = []
        for group in groups:
            if len(group) < 3:
                continue
            row = [ids[tag] if tag in ids else index(tag) for tag in group]
            if len(row) > 20:
                continue
            count.update(row)
            buf.extend([len(row), *row])
            seen += 1
            if len(buf) > 500000:
                np.asarray(buf, "<u4").tofile(f)
                buf = []
        np.asarray(buf, "<u4").tofile(f)
    meta = {k.decode(): [v, count[v]] for k, v in ids.items() if v}
    (cache / (source + ".json")).write_text(json.dumps(meta))
    print(source, seen, "groups with at least 3 topics", len(meta), "tags", flush=True)


def prepare():
    rng = np.random.default_rng(404)
    counts = Counter()
    for src in ["so", "gh"]:
        meta = json.loads((cache / (src + ".json")).read_text())
        counts.update({k: v for k, (i, v) in meta.items()})
    names = [k for k, v in counts.most_common(32768)]
    (cache / "vocab.json").write_text(json.dumps(names))
    index = {k: i + 1 for i, k in enumerate(names)}
    print("tail count", counts[names[-1]])

    def stream(src):
        meta = json.loads((cache / (src + ".json")).read_text())
        remap = np.zeros(max(i for i, v in meta.values()) + 1, dtype=np.uint32)
        for k, (i, v) in meta.items():
            remap[i] = index.get(k, 0)
        data = np.memmap(cache / (src + ".bin"), "<u4", "r")
        pos = 0
        while pos < len(data):
            end = min(len(data), pos + 2000000)
            starts = np.empty(end - pos, np.int32)
            n = 0
            while pos < end:
                starts[n] = pos
                n += 1
                pos += int(data[pos]) + 1
            ix = starts[:n]
            lengths = data[ix]
            offsets = np.arange(1, int(lengths.max()) + 1)
            # Each set contributes up to four random triples. Padding never becomes a label.
            raw = remap[data[np.minimum(ix[:, None] + offsets, len(data) - 1)]]
            raw[offsets > lengths[:, None]] = 0
            for rep in range(4 if src == "gh" else 1):
                rows = raw[(raw > 0).sum(1) >= 3 + rep]
                if not len(rows):
                    continue
                u = rng.random(rows.shape, dtype="f")
                u[rows == 0] = 2
                tri = np.take_along_axis(rows, u.argsort(1)[:, :3], 1)
                tri.sort(1)
                a, b, c = tri.astype("int64").T - 1
                yield ((a << 30) + (b << 15) + c)[(a != b) & (b != c)]

    batches = []
    for src in ["so", "gh"]:
        batch = np.unique(np.concatenate(list(stream(src))))
        print(src, len(batch), "distinct triples", flush=True)
        batches.append(batch)
    allrows = np.union1d(*batches)
    # Block exact matches to every game recipe, including the held-out folds,
    # regardless of which of the three terms would be picked as the target.
    import subprocess

    game = json.loads(
        subprocess.check_output(["node", Path(__file__).with_name("data.mjs")])
    )
    tags = [index.get(word.lower().replace(" ", "-"), 0) - 1 for word in game["names"]]
    blocked = set()
    for triple in game["pairs"]:
        a, b, c = sorted(tags[i] for i in triple)
        if a >= 0:
            blocked.add((a << 30) + (b << 15) + c)
    clean = np.setdiff1d(
        allrows, np.array(sorted(blocked), dtype=np.int64), assume_unique=True
    )
    print("blocked exact catalog triples", len(allrows) - len(clean), flush=True)
    allrows = clean
    rng.shuffle(allrows)
    ids = np.stack([allrows >> 30, (allrows >> 15) & 32767, allrows & 32767], 1).astype(
        "int32"
    )
    np.save(cache / "topics.npy", ids)
    print("total", ids.shape, flush=True)


if __name__ == "__main__":
    import sys

    if "so" in sys.argv:
        encode("so", stack())
    if "gh" in sys.argv:
        encode("gh", github())
    if "prepare" in sys.argv:
        prepare()
