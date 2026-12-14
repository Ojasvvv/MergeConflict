"""Download versioned external training inputs. Check identity before processing."""

from pathlib import Path
import os, hashlib, subprocess

cache = Path(os.environ["V"])
cache.mkdir(exist_ok=True, parents=True)
gh = "https://huggingface.co/datasets/Mieaz/github-repos-metadata-ge3/resolve/f4b4cdc287445248e6c7bd53e770fb1e6c0cf504/data/"
bge = "https://huggingface.co/BAAI/bge-base-en-v1.5/resolve/a5beb1e3e68b9ab74eb54cfd186867f64f240e1a/"


def check(filename, url, digest):
    path = cache / filename
    if not path.exists():
        tmp = path.with_suffix(".part")
        subprocess.run(
            ["curl", "--retry", "3", "--fail", "--location", url, "-o", tmp], check=True
        )
        tmp.replace(path)
    with path.open("rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != digest:
            raise ValueError("Wrong hash: " + filename)
    print("Verified", filename)


check(
    "fulltags.gz",
    "https://media.githubusercontent.com/media/dgrtwo/StackLite/master/question_tags.csv.gz",
    "6c681a91555e398bc5c67f9d70e06b3b5de23fe6605310f0a2013295fc52d5d0",
)
for i, digest in enumerate(
    [
        "6123a9c21dc0914d875ad048220d44c60707f34e1657421d8d077b28275e7f1f",
        "d44d82a5353157aa67d6e211f35fbb906235f9ef97a3e173eb06484b1054679e",
        "137595fea9e5168d89459861bfb5b070ae2af43375636e1ba14f146a88a66118",
        "d62349cc14fd5bdfa4c2ae65b0f6cfed617d0938b9976b505e655e959bc296f7",
    ]
):
    check(f"gh{i}.parquet", gh + f"train-0000{i}-of-00004.parquet", digest)
if not os.getenv("TOPICS_ONLY"):
    check(
        "tokenizer.json",
        bge + "tokenizer.json",
        "d241a60d5e8f04cc1b2b3e9ef7a4921b27bf526d9f6050ab90f9267a1f9e5c66",
    )
    check(
        "bge.safetensors",
        bge + "model.safetensors",
        "c7c1988aae201f80cf91a5dbbd5866409503b89dcaba877ca6dba7dd0a5167d7",
    )
