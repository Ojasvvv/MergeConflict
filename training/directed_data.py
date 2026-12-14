"""Rebuild the two-cue corpus. Source downloads are hash pinned and kept outside the app."""

import collections, hashlib, itertools, json, os, re, subprocess
from pathlib import Path
import numpy as np
import pyarrow.parquet as pq
import yaml

root = Path(__file__).resolve().parent
data = Path(os.environ["T"])
data.mkdir(exist_ok=True, parents=True)
v2 = Path(os.environ["V"])
revision = "c07b767cd80fb8203ed5016ef721c15459f7ad8a"
repo = "https://huggingface.co/datasets/linguabase/linguabase/resolve/" + revision + "/"
stop = set(
    "a an and the to of from with in on it that you we this by if or at as for into but its which is be i up no one now some than only has more out can per your not too two see when use what after how will used very do they through have first other most was where new about also type often thing part like something made three own their these before only all many usually most just good may such used makes any way another same".split()
)


def fetch(name, url, digest):
    path = data / name
    if not path.exists():
        tmp = path.with_suffix(".partial")
        subprocess.run(["curl", "-fsSL", "--retry", "3", url, "-o", tmp], check=True)
        tmp.replace(path)
    with path.open("rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != digest:
            raise ValueError("Wrong hash for " + name)


def sources():
    for key, digest in {
        "vocabulary": "493be8c1356ed195a91a985b1db60dcdead68467cb4441b72a44ef6295caa621",
        "associations": "c5e82cf1abf4311e9c93d056a4f0430e2705d51f2326127d3e6e10f1498050d6",
        "clues": "6649a203e5cc25d0090e31e29bd9c0a266e1f6ced95c865f8241e8efbce64ccc",
        "labels": "f6c3d59a97801f751388a82022e4e69d785e4db9c36cf545bdd198d34e359eb5",
    }.items():
        folder = "scores_labels" if key == "labels" else key
        fetch(key + ".parquet", repo + folder + "/" + folder + ".core.parquet", digest)
    fetch(
        "glossary.yml",
        "https://raw.githubusercontent.com/carpentries/glosario/7211b30b130948974159893cc880130ee37be495/glossary.yml",
        "0051cad3dddaeaa062e0d1c5f821b9d3550b6f0617f66fdfb464dce78ece9ecc",
    )


def records(name, cols):
    for batch in pq.ParquetFile(data / (name + ".parquet")).iter_batches(
        4096, columns=cols
    ):
        yield from zip(*(c.to_pylist() for c in batch.columns))


def main():
    sources()
    rng = np.random.default_rng(211)
    game = json.loads(subprocess.check_output(["node", root / "data.mjs"]))
    names = game["names"]
    primary = {s.lower(): s for s in names}
    # Preserve the distinct acronyms and title-case cards (GOAT vs Goat).
    assert len(set(names)) == len(names)
    tech = {s.replace("-", " ") for s in json.loads((v2 / "vocab.json").read_text())}
    glos = {
        item["slug"]: item["en"]
        for item in yaml.safe_load((data / "glossary.yml").read_text())
        if "en" in item and item["en"].get("term")
    }
    terms = {z["term"].lower() for z in glos.values()}
    familiar = {
        s: rank
        for s, rank in records("vocabulary", ["word", "familiarity_rank"])
        if rank
    }
    selected = {}
    for word, g, s, r in records(
        "labels", ["word", "game_suitability", "sensitivity", "content_rating"]
    ):
        w = word.lower()
        if (
            r not in {"G", "PG"}
            or (s or 0) < 4
            or len(w) < 2
            or len(w) > 36
            or w in stop
        ):
            continue
        if not re.fullmatch(r"[a-z0-9][a-z0-9 +#'.-]*", w) or w.isnumeric():
            continue
        dev = w in tech or w in terms or w in primary
        if not dev and (g or 0) < 3:
            continue
        # Exact spelling matters for technical senses, e.g. Git or Docker.
        priority = (
            (100 if primary.get(w) == word else 0)
            + (12 if dev else 0)
            + (g or 0) * 0.35
            + (0.9 if dev and word != w else 0)
            - np.log1p(familiar.get(word, 1000000))
        )
        if w not in selected or priority > selected[w][0]:
            selected[w] = (priority, word)
    order = sorted(selected, key=lambda w: -selected[w][0])
    vocab = (
        list(names)
        + [selected[w][1] for w in order if w not in primary][: 65536 - len(names)]
    )
    assert len(vocab) == 65536
    (data / "words.json").write_text(json.dumps(vocab))
    index = {w.lower(): i for i, w in enumerate(vocab)}
    print(
        "Terms",
        len(index),
        "technical tag overlap",
        len(tech & index.keys()),
        flush=True,
    )
    del familiar
    exact = set(names)

    def lookup(w):
        i = index.get(w.lower())
        if w in exact:
            i = names.index(w)
        if i is None or selected.get(w.lower(), (None, None))[1] != w:
            return None
        return i

    def clues_for(label, raw):
        key = vocab[label].lower().strip()
        clean = []
        for cue in raw:
            if not cue:
                continue
            w = cue.strip(" .,?!").lower()
            if w in stop or w not in index or index[w] in clean:
                continue
            # Avoid trivial inflections or simply returning text found in a clue.
            if w.rstrip("s") == key.rstrip("s") or key in w.split() or w in key.split():
                continue
            clean.append(index[w])
        return clean

    assoc = {}
    for w, arr in records("associations", ["word", "associates"]):
        i = lookup(w)
        if i is not None:
            assoc[i] = clues_for(i, arr[:40])[:14]
    lexical = {}
    for w, sense, *clues in records(
        "clues",
        ["word", "meaning", "clue_W1", "clue_SYN", "clue_ASS", "clue_W2", "clue_W3"],
    ):
        i = lookup(w)
        if i is not None and sense == "main":
            tokens = [word for clue in clues[3:] if clue for word in clue.split()]
            lexical[i] = clues_for(i, clues[:3] + tokens)[:6]
    glossary = {}
    for entry in glos.values():
        i = index.get(entry["term"].lower())
        if i is None:
            continue
        words = [
            glos[z]["term"]
            for z in re.findall(r"\(#([\w-]+)\)", entry.get("def") or "")
            if z in glos
        ]
        glossary[i] = clues_for(i, words)
    print(
        "Association, clue and glossary terms",
        len(assoc),
        len(lexical),
        len(glossary),
        flush=True,
    )
    # Form directional examples. A clue pair points to the headword, not vice versa.
    samples = []
    for i in range(len(vocab)):
        nearby = assoc.get(i, [])
        high = lexical.get(i, []) + glossary.get(i, [])
        pool = list(dict.fromkeys(nearby[:6] + high + nearby[6:]))[:18]
        if len(pool) < 3:
            continue
        pairs = [
            (min(a, b), max(a, b))
            for a, b in itertools.combinations(pool, 2)
            if (a in nearby[:6] or b in nearby[:6] or a in high or b in high)
            and max(a, b) >= len(names)
        ]
        if len(pairs) > 40:
            pairs = [pairs[j] for j in rng.choice(len(pairs), size=40, replace=False)]
        samples.extend((a, b, i) for a, b in pairs)
    x = np.asarray(samples, dtype=np.int32)
    del samples
    # Discard ambiguous pairs, e.g. same cues linked to two different answers.
    ids = x[:, 0].astype(np.int64) * 65536 + x[:, 1]
    _, keep, counts = np.unique(ids, return_index=True, return_counts=True)
    pure = x[keep[counts == 1]]
    rng.shuffle(pure)
    assert (pure[:, 1] >= len(names)).all()
    np.save(data / "directed.npy", pure)
    (data / "outputs.json").write_text(json.dumps(np.unique(pure[40000:, 2]).tolist()))
    print("Raw and unambiguous", len(x), len(pure), flush=True)
    print("Result vocabulary", len(np.unique(pure[:, 2])), flush=True)
    (data / "data_counts.json").write_text(
        json.dumps(
            dict(
                raw=len(x),
                unambiguous=len(pure),
                targets=len(np.unique(pure[:, 2])),
                glossary=len(glossary),
                glossary_links=sum(map(len, glossary.values())),
                associations=len(assoc),
                clues=len(lexical),
            ),
            indent=2,
        )
    )
    for a, b, c in pure[40000:40010]:
        print(vocab[a], "+", vocab[b], "->", vocab[c])


if __name__ == "__main__":
    main()
