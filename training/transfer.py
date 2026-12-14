"""Learn semantic transformations shared across all words. Select on never-seen links."""

import os, json, time
from pathlib import Path
from safetensors.torch import load_file, save_file
import torch
from torch import nn
import torch.nn.functional as F
import numpy as np
from train_directed import evaluate, cool

d = Path(os.environ["T"])
device = "cuda"
torch.manual_seed(400)
torch.set_num_threads(2)
torch.backends.cuda.matmul.allow_tf32 = True


class Encoder(nn.Module):
    def __init__(self):
        super().__init__()
        self.transform = nn.Sequential(
            nn.Dropout(0.12),
            nn.Linear(768, 1536, bias=False),
            nn.LayerNorm(1536),
            nn.GELU(),
            nn.Dropout(0.2),
            nn.Linear(1536, 768, bias=False),
        )
        nn.init.zeros_(self.transform[-1].weight)

    def forward(self, x):
        return F.normalize(x + 0.045 * self.transform(x).float(), dim=-1)


class Network(nn.Module):
    def __init__(self):
        super().__init__()
        self.left = Encoder()
        self.right = Encoder()

    def forward(self, terms, rows):
        a, b, c = rows.T
        q = F.normalize(self.left(terms[a]) + self.left(terms[b]))
        target = self.right(terms[c])
        score = (
            torch.bmm(
                q.reshape(-1, 1024, 768), target.reshape(-1, 1024, 768).transpose(1, 2)
            ).float()
            / 0.044
        )
        ids = c.view(-1, 1024, 1)
        other = ids.transpose(1, 2)
        ignore = (
            ((ids == other) & ~eye)
            | (a.view(-1, 1024, 1) == other)
            | (b.view(-1, 1024, 1) == other)
        )
        return F.cross_entropy(
            score.masked_fill(ignore, -1e6).reshape(-1, 1024), labels
        )

    @torch.no_grad()
    def export(self, terms):
        self.eval()
        return {
            k: torch.cat([layer(x) for x in terms.split(2048)]).half()
            for k, layer in [("cue", self.left), ("answer", self.right)]
        }


def load_rows(path):
    return torch.from_numpy(np.load(d / path)).to(device, torch.long)


if __name__ == "__main__":
    x = load_rows("directed.npy")
    training = x[40000:]
    novel = load_rows("novel.npy")
    valid, test = novel[:6000], novel[6000:]
    words = torch.from_numpy(np.load(d / "initial.npy")).to(device, torch.float32)
    words = F.normalize(words - words.mean(0))
    seed = dict(cue=words.half(), answer=words.half())
    original = load_file(d / "retrieval.safetensors", device=device)
    report = {
        "validation": {
            "frozen": evaluate(seed, valid),
            "directed": evaluate(original, valid),
        },
        "epochs": [],
    }
    print(report, flush=True)
    net = Network().cuda()
    opt = torch.optim.AdamW(net.parameters(), lr=0.0006, weight_decay=0.03, fused=True)
    batch = 4096
    eye = torch.eye(1024, device=device, dtype=torch.bool)
    labels = torch.arange(1024, device=device).repeat(batch // 1024)
    best = -1
    start = time.monotonic()
    for epoch, lr in enumerate([0.0006, 0.0005, 0.00035, 0.0002, 0.0001], 1):
        opt.param_groups[0]["lr"] = lr
        total = 0
        net.train()
        for k, ix in enumerate(
            torch.randperm(len(training), device=device).split(batch)
        ):
            if len(ix) < batch:
                break
            opt.zero_grad(set_to_none=True)
            with torch.autocast("cuda", dtype=torch.bfloat16):
                loss = net(words, training[ix])
            loss.backward()
            torch.nn.utils.clip_grad_norm_(net.parameters(), 1)
            opt.step()
            total = total + loss.detach()
        bank = net.export(words)
        metrics = evaluate(bank, valid)
        entry = dict(
            epoch=epoch,
            loss=round(float(total) / (len(training) // batch), 5),
            validation=metrics,
            elapsed=round(time.monotonic() - start, 1),
        )
        report["epochs"].append(entry)
        print(entry, flush=True)
        if metrics["mrr"] > best:
            best = metrics["mrr"]
            report["selected"] = epoch
            save_file(net.state_dict(), d / "transfer.safetensors")
        del bank
        cool()
    net.load_state_dict(load_file(d / "transfer.safetensors", device=device))
    bank = net.export(words)
    save_file(bank, d / "semantic.safetensors")
    report["parameters"] = sum(p.numel() for p in net.parameters())
    report["hard_test"] = {
        name: evaluate(candidate, test)
        for name, candidate in [
            ("frozen", seed),
            ("directed", original),
            ("semantic", bank),
        ]
    }
    report["ordinary_test"] = evaluate(bank, x[:20000])
    print(report["hard_test"], report["ordinary_test"], flush=True)
    (d / "transfer.json").write_text(json.dumps(report, indent=2))
