# Merge Conflict model report · 14 December 2026

## Release

Free play now has two local models. The original classifier handles familiar patterns. The new scorer uses a 33,554,432-parameter topic model trained from scratch on a laptop RTX 3050, a frozen 109,482,240-parameter BGE encoder and a game-specific ranking network. Training uses both game recipes and external tag metadata. No general-purpose language model was trained or fine-tuned. The web and language embeddings are compiled into the scoring table before the game ships.

Packaged and saved recipes still take precedence. When cloud play is enabled, the client also checks its downloaded shared snapshot. The first model uses a 0.50 cutoff, lowered from 0.90 after validation. For weaker predictions or missing evidence, the new scorer ranks existing results and uses a 0.25 cutoff, reduced to 0.05 if both models agree. The cutoffs are selection rules, not calibrated probabilities of a good joke. An ingredient absent from the 995-card vocabulary still needs an existing recipe or an optional cloud lookup. This includes Zombie Process, whose previously saved cloud combination with Rubber Duck remains Duck Debugging. The GPT-OSS 20B trial on Groq remains available for unresolved pairs. Challenges still use the packaged engine.

## Evaluation

All game figures below refer to the same fixed split as the original model. They measure exact matches to a known recipe with that lookup withheld. There may be several fun answers to the same pair. Actual previously unknown pairs have no reference label. The catalog was designed for this game, and many easy examples repeat design patterns. Card titles and jokes are available to the encoder, including on held-out recipes.

| Game test on 4,966 pairs | Accepted | Exact matches | Exact among accepted |
|---|---:|---:|---:|
| Original cutoff | 4,603 | 4,562 | 99.11% |
| Additional answers from the lower first cutoff | 168 | 101 | 60.12% |
| Additional answers from the learned ranking stage | 92 | 28 | 30.43% |
| Combined | 4,863 | 4,691 | 96.46% |

The combined system answered 260 more held-out pairs. It matched the reference on 129 of those and differed on 131. It abstained on 103 pairs. On the 197 rare-output tests, the system returned 31 exact answers. The original unfiltered classifier's top prediction was correct on 15. The additional answers are experimental, especially where both ingredients are poorly represented.

Three variants were selected by the number of correct first choices on the 361 validation pairs declined at the original cutoff. With no additional score cutoff, directed game counts alone gave 54 exact hits. Adding frozen language embeddings gave 70. Adding the trained web embeddings reached 75. The five extra matches over text alone are a modest difference on a small sample and need further validation. These figures isolate the ranker. They use a different subset from the final test after changing the first cutoff.

| Web task, 20,000 held-out triples | Top 1 | Top 5 | Top 20 |
|---|---:|---:|---:|
| Most frequent tags excluding the inputs | 1.50% | 6.26% | 12.50% |
| Learned embeddings only | 2.47% | 7.34% | 16.02% |
| Embeddings plus validation-selected frequency adjustment | 7.80% | 20.69% | 36.52% |

The standalone topic query predicts a third tag out of 32,768. Training against in-batch negatives reduces the influence of frequent tags. We tested a log frequency adjustment from 0 to 1.5 in steps of 0.25, selected 1.0 on validation top five and measured the adjusted result on the web test. This adjustment applies to the standalone topic query. The game's scorer uses the embeddings themselves. Epoch four had the highest raw validation top five, 7.555%. Training all five epochs took about 325 seconds including cooling pauses.

## Browser coverage and latency

Of the 46,984 unordered pairs of early cards without a packaged recipe, the original classifier covered 2,600 (5.53%). The new pipeline returns 18,406 (39.18%). Lowering the original cutoff adds 7,865. The ranking stage then adds 7,941 spanning 393 result cards. Coverage is the fraction that produced an answer. It says nothing about the quality of these previously unlabelled combinations. The sample uses ingredients individually reachable with at most five merges.

On a laptop running headless Chromium with a 390 × 844 touch viewport, 1,000 warmed calls on the additional ranking path took 0.1 ms median, 0.2 ms at p95 and 0.3 ms at p99. A scripted Electricity + Wizard merge produced Productivity without a craft POST. Over 32 trials, second click to board DOM update measured 3.3 ms median and 5.5 ms p95. This excludes model loading, screen painting, physical touch and the network. A physical phone may be slower. The same card also appeared in the standalone file with the browser offline.

## Run the checkpoint

Extract the model ZIP and install NumPy and safetensors. Use `python query_topics.py . database cache` inside the extracted directory to inspect the web network on CPU. Add `--raw` for unadjusted cosine neighbors. This diagnostic accepts exact web tags and returns raw topics from the metadata. The playable app uses the separate catalog scorer and only returns game cards. The archive contains FP16 topic weights, vocabulary, frequency adjustment, the three game scorers, compiled browser tables, metrics, attribution and file hashes. The source ZIP includes all training scripts.

## How the new model learns

The training inputs and attributions are listed in [SOURCES.md](SOURCES.md). Stack Overflow tags produced 4,007,713 different triples and GitHub topics produced 1,945,748. After merging duplicates across sources and removing 251 exact matches to existing game triples in any order, 5,900,755 distinct triples remained. The first 20,000 shuffled triples are test examples, the next 20,000 are validation examples and the rest form the training pool. Sorting before deduplication keeps permutations in one split. Two tags can still occur together in different triples. Different labels for the same pair are common on the web.

The training algorithm is **contrastive continuous bag of words (CBOW)**. A 32,768 × 1,024 trainable matrix starts from random Gaussian weights. Each epoch, two tags give the context and a randomly selected third tag is the target. The model adds normalized context embeddings, normalizes the sum, and uses cosine similarity divided by 0.075 to rank possible targets. Each group of 1,024 training examples supplies the other targets as negatives, masking repeated targets and ingredients. Cross-entropy loss and AdamW update the tied matrix. Five passes use learning rates of 0.003, 0.002, 0.001, 0.0005 and 0.0002 with 4,096 examples per optimizer step. Each pass drops a final partial batch after reshuffling. Selection uses validation top five. The winning weights are archived in FP16.

For transfer, the existing BGE Base English v1.5 encoder embeds each game title, the title with its punchline, and the web topic labels. It is frozen throughout. The top twelve topic vectors for each card are blended using a softmax over title similarity. This also gives cards with unusual names a representation even without exact tag matches.

The second stage trains a neural scorer on the original training split of 39,737 unordered recipes. For each ingredient and possible result it scores five signals. These are similarities between titles, between captioned titles, between the ingredient title and captioned result, between the web embeddings, and the log of one plus the number of training recipes linking that ingredient to the result. Each training fold computes the counts from the other three folds. This prevents a recipe from counting itself. A shared layer of 24 SiLU units produces one affinity per ingredient and candidate. To rank results the model adds both affinities and subtracts their absolute difference times a learned coefficient. It excludes both inputs and starter cards. AdamW minimizes cross-entropy weighted by inverse square root of target frequency. Validation selects a checkpoint using correct additional matches on pairs the original model declined.

The browser uses an 8-bit version of those learned ingredient-to-candidate affinities. It scores the two ingredients together at runtime. This is a fixed-vocabulary retrieval model. Only catalog cards can be returned, which keeps all artwork and captions consistent. A new word outside the catalog still needs the optional cloud service. The model never displays raw web tags as new game cards.

## Reproduce the web training run

Use a Linux environment with Node, curl, Python 3.12 and an NVIDIA GPU. The training pipeline downloads the public metadata and encoder on demand. Allow disk space for CUDA dependencies, cached inputs and checkpoints. Prebuilt inference files in the source archive are sufficient to run the game without Python.

```bash
npm ci
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r training/requirements-web.txt
export V="$(mktemp -d)"
export HF_HUB_OFFLINE=1 TOKENIZERS_PARALLELISM=false
python training/get_web_data.py
python training/topics.py so gh prepare
python training/train_topics.py
python training/calibrate_topics.py
python training/encode_cards.py
python training/rank_cards.py
python training/publish.py
node training/evaluate.mjs
npm test
npm run offline
npm run build
npm start -- -H 127.0.0.1 -p 3091
```

In a second terminal run `npx playwright install chromium`, `npm run test:model` and `node cloud-browser.mjs`. The model checkpoint ZIP includes the web table, vocabulary, scorer weights, evaluation and compiled artifacts. For a new catalog, rebuild the original classifier first, then repeat the web pipeline with the new vocabulary. Small numerical variations across GPU runs can change the selected checkpoint.

## Appendix · Original classifier and historical results

The training pipeline exports ingredient and result IDs from the existing game. It excludes templated product suffixes and includes core concepts, products, signature features and incidents. No private saves, failed suggestions or API credentials enter the dataset. The experiment used 49,669 unique unordered pairs and 995 labels. A seeded permutation assigned 39,737 pairs to training, 4,966 to validation and 4,966 to testing. Reverse orders always belong to the same split.

For each pair, look up both rows in the same trainable embedding table. Add the rows, apply ReLU, then project to 995 logits and normalize with softmax. Addition makes the result independent of ingredient order. The optimizer was Adam with cross-entropy loss, batches of 512 and 36 epochs. The learning rate was 0.014 for 18 epochs, 0.006 for 11 and 0.002 for the final seven. Each run kept the first checkpoint with the best validation accuracy. The export script rounds each tensor to signed eight-bit integers with a separate scale. The browser uses integer inner products and applies the scales before softmax.

| Hidden width | Parameters | Best epoch | Validation top 1 after quantization |
|---|---:|---:|---:|
| 192 | 383,075 | 12 | 94.12% |
| 768 | 1,529,315 | 29 | 94.22% |

The 192-wide network is shipped. The larger network cost around four times the parameters for 0.10 percentage points of additional validation accuracy. The smaller model's JSON file is 527,893 bytes, including the label index, counts and encoded weights. No external embedding service runs during play.

## How to interpret the numbers

The selected network predicted 94.16% of held-out results exactly. Its top five included the correct answer 95.83% of the time. A constant majority-label predictor scored 2.32%. Many existing recipes follow repeated patterns. Exact accuracy was just 7.61% on the 197 test pairs whose output appeared ten times or fewer in the training sample.

The original release declined names outside the vocabulary, ingredients or predictions with fewer than five observations in their respective roles, outputs that repeat an ingredient, and predictions below 0.90 softmax confidence. This threshold is a selection rule. It does not guarantee that a prediction makes sense. On held-out recipes, 4,603 of 4,966 predictions passed these checks and 99.11% of those matched the stored answer.

For a separate coverage check, model.test.mjs enumerated unordered pairs of cards reachable in five or fewer packaged merges each. Among the 46,984 pairs with no packaged answer, the classifier accepted 2,600 (5.53%). This measures how many could be answered locally. There is no ground truth for the quality of those new matches. A game with a different mix of pairs can have very different coverage. Better quality on genuinely new pairs will need more varied examples, especially for rare outputs.

## Original local measurements

A headless Chromium run on the development laptop emulated a 390 × 844 touch viewport. After 100 warmups, 1,000 local inference calls measured 0.1 ms median, 0.2 ms p95 and 0.3 ms p99. Across 32 scripted Human + Factory merges in alternating order the median from the second click to the new board element appearing in the DOM was 3.1 ms and p95 was 5.6 ms. The result was Salary with zero craft POSTs. These timings exclude physical touch, screen paint, model loading and network calls. They are not measurements on a physical phone.

## Reproduce the original classifier

Node 22.10+ runs the app. Training used Python 3.12 and NumPy 2.5.5 with CPU matrix multiplication. The prebuilt weights are included. Run the following from the app directory to retrain and replace them. Numerical results can vary across BLAS libraries and machines.

```bash
npm ci
python3 -m venv .venv
.venv/bin/python -m pip install numpy==2.5.5
export MODEL_CACHE="$(mktemp -d)"
export OPENBLAS_NUM_THREADS=3 OMP_NUM_THREADS=3
HIDDEN=192 .venv/bin/python training/train.py
HIDDEN=768 .venv/bin/python training/train.py
.venv/bin/python training/export.py
npm test
npm run offline
npm run build
npm start -- -H 127.0.0.1 -p 3091
```

In another terminal run `npx playwright install chromium` and `npm run test:model`. The browser test blocks real Groq and trophy submissions. The training and export scripts write checkpoints to MODEL_CACHE, the final weights to app/pair-weights.json and the evaluation summary to training/metrics.json.
