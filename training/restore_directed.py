"""Rebuild inference tensors from the full training checkpoint, without optimization."""

import os
from pathlib import Path
import numpy as np
import torch
from torch.nn.functional import normalize
from safetensors.torch import load_file, save_file
from train_directed import Directed
from transfer import Network

root = Path(os.environ["T"])


def export(name, weights):
    dest = root / (name + ".safetensors")
    if dest.exists():
        existing = load_file(dest, device="cuda")
        for key, x in weights.items():
            torch.testing.assert_close(existing[key], x, rtol=0.003, atol=0.0005)
            print(
                name, key, "maximum difference", float((x - existing[key]).abs().max())
            )
    else:
        save_file(weights, dest)
        print("Exported", dest.name)


with torch.no_grad():
    words = torch.from_numpy(np.load(root / "initial.npy")).to("cuda", torch.float32)
    words = normalize(words - words.mean(0))
    for name, net in [
        ("trainable", Directed(words).cuda()),
        ("transfer", Network().cuda()),
    ]:
        net.load_state_dict(load_file(root / (name + ".safetensors"), device="cuda"))
        net.eval()
        if name == "trainable":
            export("retrieval", net.export())
        else:
            export("semantic", net.export(words))
