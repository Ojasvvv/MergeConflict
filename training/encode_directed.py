"""Text initialization for the directed model. Exclude puzzle hints from the web test features."""

import json, os
from pathlib import Path
import numpy as np
from encode_cards import embed

here = Path(__file__).resolve().parent
cache = Path(os.environ["T"])
names = json.loads((cache / "words.json").read_text())
clues = json.loads((here / "card-context.json").read_text())
hints = [s + ". " + ", ".join(clues.get(s, [])) for s in names[:995]]
np.save(cache / "hint-vectors.npy", embed(hints))
features = []
for start in range(0, len(names), 8192):
    batch = names[start : start + 8192]
    features.append(embed(batch).astype("float16"))
    print(start + len(batch), "terms embedded", flush=True)
np.save(cache / "initial.npy", np.concatenate(features))
