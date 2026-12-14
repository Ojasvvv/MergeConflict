"""Contrastive continuous bag of words, with unordered two-topic contexts."""

from pathlib import Path
import os, json, time
import numpy as np
import torch
import torch.nn.functional as F
from safetensors.torch import save_file, load_file

root = Path(os.environ["V"])
device = "cuda"
width = 1024
vocab = 32768
batch = 4096
temperature = 0.075
torch.manual_seed(426)
torch.set_num_threads(2)
torch.backends.cuda.matmul.allow_tf32 = True


# One tied table with row normalization for both context and result roles.
# In-batch noise is drawn from the topic distribution, not uniform over labels.
def train(emb, rows, opt):
    total = 0
    eye = torch.eye(1024, device=device, dtype=torch.bool)
    labels = torch.arange(1024, device=device).repeat(batch // 1024)
    order = torch.randperm(len(rows), device=device)
    for ix in order.split(batch):
        if len(ix) != batch:
            break
        opt.zero_grad(set_to_none=True)
        which = torch.randint(0, 3, (batch,), device=device)
        a, b, c = rows[ix].gather(1, (which[:, None] + axes) % 3).T
        x, y, w = (F.normalize(emb[i]) for i in [a, b, c])
        q = F.normalize(x + y)
        logits = (
            torch.bmm(
                q.view(-1, 1024, width).half(),
                w.view(-1, 1024, width).transpose(1, 2).half(),
            ).float()
            / temperature
        )
        tags = c.view(-1, 1024, 1)
        cols = tags.transpose(1, 2)
        mask = (
            ((tags == cols) & ~eye)
            | (a.view(-1, 1024, 1) == cols)
            | (b.view(-1, 1024, 1) == cols)
        )
        loss = F.cross_entropy(logits.masked_fill(mask, -1e5).view(batch, 1024), labels)
        loss.backward()
        opt.step()
        total = total + loss.detach()
    return round(float(total) / (len(order) // batch), 5)


@torch.no_grad()
def evaluate(table, rows):
    m = F.normalize(table.float())
    ranks = []
    for r in rows.split(512):
        a, b, c = r.T
        scores = (m[a] + m[b]) @ m.T
        scores.scatter_(1, r[:, :2], -1e6)
        ranks.append((scores > scores.gather(1, c[:, None])).sum(1))
    rank = torch.cat(ranks)
    return {f"top{k}": round(float((rank < k).float().mean()), 6) for k in (1, 5, 20)}


if __name__ == "__main__":
    axes = torch.arange(3, device=device)[None, :]
    triples = torch.from_numpy(np.load(root / "topics.npy")).to(
        device, dtype=torch.long
    )

    def holdout(x):
        return x.gather(1, (torch.randint(0, 3, (len(x), 1), device=device) + axes) % 3)

    test, valid = holdout(triples[:20000]), holdout(triples[20000:40000])
    rows = triples[40000:]
    print("train, val, test", len(rows), len(valid), len(test), flush=True)
    t0 = time.monotonic()
    emb = torch.nn.Parameter(torch.randn((vocab, width), device=device) * 0.04)
    opt = torch.optim.AdamW([emb], lr=0.003, fused=True, weight_decay=0.015)
    hist = []
    best = -1
    for epoch, lr in enumerate([0.003, 0.002, 0.001, 0.0005, 0.0002], 1):
        opt.param_groups[0]["lr"] = lr
        loss = train(emb, rows, opt)
        metrics = evaluate(emb, valid)
        elapsed = round(time.monotonic() - t0, 2)
        hist.append(
            dict(epoch=epoch, lr=lr, loss=loss, validation=metrics, elapsed=elapsed)
        )
        print(hist[-1], flush=True)
        if metrics["top5"] > best:
            save_file({"topic": emb.detach().half()}, root / "topic.safetensors")
            best = metrics["top5"]
            selected = epoch
    chosen = load_file(root / "topic.safetensors", device=device)["topic"]
    stats = dict(
        parameters=emb.numel(),
        training=len(rows),
        validation=len(valid),
        testing=len(test),
        epochs=hist,
        selected=selected,
        test=evaluate(chosen, test),
        peak_gpu_MiB=torch.cuda.max_memory_allocated() // 2**20,
    )
    print("web test", stats["test"], stats["peak_gpu_MiB"], flush=True)
    (root / "topic-metrics.json").write_text(json.dumps(stats, indent=2))
