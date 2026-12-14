"""Encode the catalog and web vocabulary once. No transformer is sent to the client."""

import json, os, subprocess
from pathlib import Path
import numpy as np
from tokenizers import Tokenizer
import torch
from safetensors.torch import load_file
from transformers import BertConfig, BertModel

here = Path(__file__).resolve().parent
v = Path(os.environ["V"])
torch.set_num_threads(2)
tok = Tokenizer.from_file(str(v / "tokenizer.json"))
tok.enable_truncation(max_length=48)
torch.set_grad_enabled(False)
with torch.device("cuda"):
    encoder = BertModel(BertConfig())
weights = load_file(v / "bge.safetensors")
weights.pop("embeddings.position_ids", None)
encoder.load_state_dict(weights, strict=True)
del weights
encoder = encoder.half().eval().cuda()


def embed(sentences):
    ids = [x.ids for x in tok.encode_batch(sentences)]
    order = np.argsort(list(map(len, ids)))
    features = np.empty((len(ids), 768), "f")
    for i in range(0, len(order), 256):
        ix = order[i : i + 256]
        n = len(ids[ix[-1]])
        token = torch.tensor(
            [ids[j] + [0] * (n - len(ids[j])) for j in ix], device="cuda"
        )
        hidden = encoder(input_ids=token, attention_mask=token.ne(0)).last_hidden_state[
            :, 0
        ]
        features[ix] = torch.nn.functional.normalize(hidden.float()).cpu().numpy()
    assert np.isfinite(features).all()
    return features


if __name__ == "__main__":
    data = json.loads(subprocess.check_output(["node", here / "data.mjs"]))
    jokes = json.loads(
        subprocess.check_output(
            [
                "node",
                "--input-type=module",
                "-e",
                'import {jokes} from "./app/game.mjs";console.log(JSON.stringify(jokes))',
            ],
            cwd=here.parent,
        )
    )
    names = data["names"]
    tags = json.loads((v / "vocab.json").read_text())
    cards = embed(names)
    copy = embed([name + ". " + jokes.get(name, "") for name in names])
    tag = embed([t.replace("-", " ") for t in tags])
    np.savez(v / "semantic.npz", cards=cards, copy=copy, tag=tag)
    print(
        "BGE",
        sum(p.numel() for p in encoder.parameters()),
        "cards",
        cards.shape,
        "topics",
        tag.shape,
    )
