import { infer, predict } from "../app/pair-model.mjs";
import { rank } from "../app/topic-model.mjs";
import catalog from "../app/pair-weights.json" with { type: "json" };
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const { names, support } = catalog;
const rows = JSON.parse(readFileSync(join(process.env.V, "test-pairs.json")));
const test = {
  n: 0,
  prior: 0,
  priorHits: 0,
  fallback: 0,
  fallbackHits: 0,
  rare: 0,
  rareHits: 0,
  fallbackPrimary: 0,
  fallbackPrimaryHits: 0,
  priorRawHits: 0,
  combinedRawHits: 0,
};
for (const [i, j, k] of rows) {
  const [a, b, c] = [i, j, k].map((k) => names[k]);
  const primary = predict(a, b),
    got = infer(a, b);
  const previous = primary?.confidence >= 0.9;
  test.n++;
  if (previous) {
    test.prior++;
    test.priorHits += Number(primary.name === c);
  } else if (got) {
    if (primary?.confidence >= 0.5) {
      test.fallbackPrimary++;
      test.fallbackPrimaryHits += Number(got === c);
    }
    test.fallback++;
    test.fallbackHits += Number(got === c);
  }
  if (support[k] <= 10) {
    test.rare++;
    test.rareHits += Number(got === c);
  }
  const raw = got || rank(a, b)?.name;
  test.priorRawHits += Number(primary?.name === c);
  test.combinedRawHits += Number(raw === c);
}
console.log(test);
writeFileSync(
  new URL("./heldout.json", import.meta.url),
  JSON.stringify(test, null, 2) + "\n",
);
