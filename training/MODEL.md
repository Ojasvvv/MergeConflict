# Merge Conflict training report · 15 December 2026

## Current runtime update

This report describes the training build. For the latest performance numbers and Cerebras trial see HANDOFF.md in the source archive. The live game retains the same learned scores, strips descriptions from its index, and automatically uses Qwen 3.8 27B through Cerebras in configured web games. The compiled local model runs offline and serves as fallback. Captions are retained only in the authoring and training inputs.

## What changed

Free play now uses a 101,845,248-parameter two-clue retrieval network trained locally on an RTX 3050 Laptop GPU. A separate 4,724,736-parameter model learns semantic relationships that transfer across words. The models rank candidates in a fixed vocabulary. They cannot invent an arbitrary new phrase. The game includes 122 new reusable cards and compiles the learned scores for 1,117 titles into a small local model. Nothing in the game downloads the full neural checkpoints. No hosted endpoint is required.

**The gain is primarily coverage.** In the same set of 46,984 early-game combinations without a packaged recipe, the previous model returned 18,406 results (39.2%). This build returns 26,069 (55.5%). All previously answered pairs still get an answer. Of those, 17,043 retain the same result and 1,363 change. The 20,915 abstentions remain eligible for online recipes. Saved recipes, built-in recipes and loaded shared answers take priority. Challenges use the built-in rules.

### Game quality

| Fixed evaluation | Earlier build | Current build |
|---|---:|---:|
| Early pairs answered | 18,406 / 46,984 | 26,069 / 46,984 |
| Unpackaged challenge pairs answered | 52 / 92 | 74 / 92 |
| Challenge results matching a proposed answer | 23 / 92 | 30 / 92 |
| Held-out game recipes answered | 4,863 / 4,966 | 4,898 / 4,966 |
| Exact held-out answers | 4,691 / 4,966 | 4,698 / 4,966 |
| Correct among accepted held-out answers | 96.46% | 95.92% |
| Rare answer matches | 31 / 197 | 37 / 197 |

The 92 challenges were written for this project before evaluating the new weights. Each pair has one or more proposed answers and no built-in recipe. This is a small handpicked check, without player ratings. Matching a proposal rose by seven, while the fraction matching among attempted answers **fell from 44.2% to 40.5%**. The model now gets Sleep + Alarm → Snooze and Terminal + Linux → Bash. Internet + Blackout → Stack Overflow is an example of a weak association. See comparison.json in the source package for every answer and abstention.

The held-out recipes are much easier. The original game repeats many patterns. On that test the first classifier alone contributed 4,663 of the 4,698 exact matches at a 0.50 cutoff. The remaining stages supplied 127 more answers with 35 exact matches. Many plausible alternatives are scored as misses. These diagnostics reuse the earlier split and were inspected during development. They cannot establish quality for arbitrary new pairs.

Early pairs are unordered pairs, including self-pairs, of items reachable within five built-in merges. Of those without a built-in result, 438 now yield one of 82 expansion titles. The separate reachability test found a path to all 122 new cards from the broader game and at least one follow-up merge for each. New titles use reviewed art and captions. No ingredient pair was manually added.

## Data and training

See [sources and attribution](SOURCES.md). The vocabulary contains 65,536 entries, including 995 core cards. GOAT and Goat are separate titles. Of the 65,535 case-insensitive entries, 8,148 overlap the earlier technical tag vocabulary. We filtered for familiarity, content rating, sensitivity, game suitability and technical relevance. We combined associations, short lexical clues and glossary links, removed trivial word matches and sampled up to 40 pairs per answer. We excluded every pair consisting of two core game ingredients. After removing repeated and conflicting pairs, 2,606,147 samples became 1,907,580 distinct examples with 65,185 targets.

The shuffled split contains 1,867,580 training examples, 20,000 validation examples and 20,000 test examples. We initialized separate cue and answer tables from centered, normalized frozen BGE title embeddings. A shared residual network transforms each cue with layer normalization, two 768-wide linear layers and SiLU. Adding and normalizing the cues makes the prediction independent of ingredient order. Dot products rank candidate answers. Most parameters are in the two word tables. This is a specialized retrieval model.

Training used contrastive cross-entropy with 1,024 in-batch candidates, masking duplicate positives and ingredients. AdamW used batches of 4,096, temperature 0.044 and a learning rate decreasing from 0.002 to 0.0001 over six epochs. Each pass shuffled the data and skipped its incomplete final batch. Validation mean reciprocal rank selected epoch six. Training took 185.3 seconds on this GPU, excluding collection and embedding. The second model used frozen BGE vectors and two residual projections with 1,536 hidden units, GELU and dropout. It trained on the same examples for five epochs in 112 seconds. It was selected on a separate, harder 6,000-pair validation split.

### The generalization check

| Model | Ordinary top 1 | Ordinary top 5 | New links top 1 | New links top 5 |
|---|---:|---:|---:|---:|
| Frozen title similarity | 1.11% | 6.29% | 0.34% | 2.52% |
| 101.8M directed model | 71.99% | 93.86% | 0.37% | 2.59% |
| 4.7M semantic model | 7.15% | 25.45% | 1.10% | 5.78% |

The ordinary test excludes identical ingredient pairs. For 18,514 of 20,000 pairs both individual clue-to-answer links had been seen in training. The large model recovered 13,923 of those, 475 of 1,464 cases with one known link and zero of the 22 cases with neither. To measure that failure separately, we took lower-ranked alternate clues from the same source and excluded every previously used pair and individual cue-to-answer link, including validation and test links. The harder test has 12,000 examples. The target words are known. Ranking uses all 65,536 entries except the inputs.

The harder clues are weaker and often ambiguous. Even so, these results show that the large model mostly recombines familiar relationships. A validation-selected blend did not materially improve the full-vocabulary result. The CLI therefore defaults to the large model alone. Numerical differences of around 0.01 percentage points between evaluation scripts reflect normalization and mixed-precision matrix products.

## How the game uses the model

1. The original int8 classifier accepts scores of at least 0.50. All lower-confidence core pairs go to a shared 32-unit neural scorer. This scorer uses the new network, older topic and caption features, frozen language embeddings, synthetic context, and recipe statistics. It trained on 39,737 game pairs. Each of four folds uses evidence from the other three folds. Evidence is dropped on 18% of examples. AdamW minimizes frequency-weighted cross-entropy.
2. Training compiles one byte per ingredient and candidate. At play time the ranker adds the two scores and subtracts a learned penalty for disagreement. Inputs and starters are excluded. We chose 0.20 for acceptance or 0.05 if the first classifier agrees. These scores are heuristics. On the 173 validation pairs declined by the first stage, the scorer without the directed features got 35 top answers correct before cutoffs. Adding the directed features raised this to 40. Adding the semantic features too produced 38. The directed variant was selected.
3. The expansion stage combines 65% directed and 35% semantic similarity, retaining 64 neighbors for each of 1,117 titles. A result needs support from both inputs. Each affinity must reach 0.20, and 70% of the weaker score plus 30% of the stronger must reach 0.30. These are design choices informed by sample inspection. The expansion stage can also reuse the new cards as inputs.
4. The previous scorer runs on remaining core pairs to preserve coverage. Its table adds 1,320,212 bytes. Before keeping it, the build lost 1,594 previously answered early pairs. It added two exact hits in seven additional answers on the harder game validation subset. Low scores still lead to abstention. The in-game engine never displays raw vocabulary results.

The source archive includes topic-metrics.json, heldout.json, comparison.json, the previous model metrics, training code and tests. The previous training procedure is in [MODEL-v2.md](MODEL-v2.md).

## Latency on the development laptop

| Workload | Samples | Median | p95 |
|---|---:|---:|---:|
| Local game inference in Chromium | 1,000 | 0.1 ms | 0.2 ms |
| Scripted second click to board DOM change | 32 | 2.6 ms | 3.9 ms |
| Full vocabulary, RTX 3050 Laptop, FP16 search | 200 | 0.97 ms | 1.19 ms |
| Full vocabulary, Ryzen 5 7235HS, 3 OpenBLAS threads | 200 | 8.89 ms | 10.10 ms |

Chromium used a 390 × 844 mobile viewport on desktop with reduced motion. Inference used a mix of lower-confidence locally answered pairs after 100 warm-ups. The DOM check used Logic + Runtime Error → Syntax Error, with the first update taking 6.3 ms. It excludes touch handling before the click, rendering the frame and screen refresh. No craft POSTs were sent. The offline file also completed Syntax Error + Automation → VBA, and both discoveries survived a reload. The standalone game is 4,502,251 bytes.

The full-vocabulary benchmark includes query construction, search, top-five selection and GPU-to-host transfer if applicable. It uses 25 warm-up requests with the same resident process and 200 random vocabulary pairs. Initial load took about 2.0 seconds on GPU including the PyTorch import and 1.1 seconds on CPU. A separate four-thread CPU run took 8.32 ms median and 10.17 ms p95. These tests exclude network and cloud traffic. They are not measurements on a physical phone.

## Run the model

Open Merge Conflict.html to play locally. The separate **Merge Conflict directed model.zip** contains the FP16 serving weights and Python utilities. Extract it, enter that directory and run the following commands.

```bash
python -m pip install numpy safetensors
python query_directed.py "database" "cache"
OPENBLAS_NUM_THREADS=3 python benchmark_directed.py
```

With a CUDA-enabled PyTorch installation, add `--cuda` to either command. An application can instantiate `Retriever(folder, cuda=True)` once and reuse `combine(a, b)`. Restarting Python per query includes the full loading cost. The CLI ranks only the 65,185 targets represented in training and prints cosine scores. If an exact phrase is missing, it averages recognized word vectors. Fully unknown text raises a clear error. Diagnostic vocabulary outputs are unreviewed. For example the standalone model ranked “debug” first for Zombie Process + Rubber Duck. The game's previously shared answer is still Duck Debugging.

## Restore or retrain

**Merge Conflict training checkpoint.zip** contains the selected full-precision parameter states, initial embeddings, prepared numeric examples, vocabulary, splits and associated scripts. It excludes optimizer state, raw website dumps, credentials and private game saves. After extracting it, use Python 3.12 with NumPy, safetensors and a CUDA build of PyTorch. The following command reconstructs both FP16 inference tables without retraining. An existing table is checked instead of overwritten.

```bash
export T="$PWD"
python restore_directed.py
python query_directed.py "database" "cache" --cuda
```

The restored tensors matched the original FP16 outputs exactly on this machine. To train the two networks again from prepared inputs, work on a copy and run `python train_directed.py` then `python transfer.py`. Training overwrites the corresponding weights. The first 20,000 rows of directed.npy are test, the next 20,000 validation, and the remainder training. In novel.npy the first 6,000 are validation and the last 12,000 test. Each row contains two cue indices followed by the target index into words.json.

### Rebuild from public inputs

Use the **source** archive for the complete game training pipeline. The commands below use Linux, curl, Node 22.10 or newer, Python 3.12 and a CUDA GPU. The earlier topic model supplies features to the new game scorer. The title clues are bundled. Rebuilding from the bundled title clues requires no cloud key or running language model.

```bash
npm ci
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r training/requirements-web.txt
export V="$(mktemp -d)" T="$(mktemp -d)"
export HF_HUB_OFFLINE=1 TOKENIZERS_PARALLELISM=false
python training/get_web_data.py
python training/topics.py so gh prepare
python training/train_topics.py
python training/calibrate_topics.py
python training/encode_cards.py
python training/rank_cards.py
python training/publish.py

python training/directed_data.py
python training/encode_directed.py
python training/train_directed.py
python training/edge_audit.py
python training/novel_pairs.py
python training/transfer.py
python training/blend_directed.py
python training/adapt_directed.py
python training/release_directed.py
node training/evaluate.mjs
node training/comparison.mjs
npm test
npm run offline
npm run build
npm start -- -H 127.0.0.1 -p 3091
```

From a second terminal run `npx playwright install chromium`, `npm run test:model`, `node cloud-browser.mjs` and `TEST_URL=http://127.0.0.1:3091 npm run smoke`. GPU kernels can introduce small differences on a fresh training run. Run tests on a copy before replacing the shipped assets.
