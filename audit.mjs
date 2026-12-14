import {
  base,
  paths,
  combine,
  key,
  book,
  goals,
  art,
  jokes,
  contextFor,
} from "./app/game.mjs";
import { caption } from "./app/products.mjs";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const p = paths(),
  names = [...base, ...Object.keys(art)];
assert.equal(Object.keys(p).length, names.length);
const counts = new Map(),
  routeLengths = new Map();
let count = 0,
  checked = 0,
  narrated = 0,
  min = Infinity,
  smallest = Infinity;
for (let i = 0; i < names.length; i++) {
  const a = names[i],
    targets = new Set();
  assert(
    p[a] &&
      jokes[a] &&
      a === a.trim() &&
      a.length <= 42 &&
      !/[|<>_\x00-\x1f\u200b-\u200f]/.test(a),
    a,
  );
  const items = new Set(base);
  for (const pair of p[a]) {
    const [x, y] = pair.split("|");
    assert(items.has(x) && items.has(y) && combine(x, y) === book[pair]);
    items.add(combine(x, y));
  }
  assert(items.has(a));
  routeLengths.set(a, p[a].length);
  let branches = 0;
  for (let j = 0; j < names.length; j++) {
    const b = names[j],
      c = combine(a, b);
    if (i <= j) checked++;
    if (!c) continue;
    if (
      c === a ||
      c === b ||
      !p[c] ||
      !jokes[c] ||
      !art[c] ||
      combine(b, a) !== c
    )
      throw Error(JSON.stringify([a, b, c, combine(b, a)]));
    targets.add(c);
    branches++;
    if (i <= j) {
      count++;
      counts.set(c, (counts.get(c) || 0) + 1);
      if (
        contextFor(a) &&
        contextFor(b) &&
        contextFor(a) !== contextFor(b) &&
        !book[key(a, b)]
      ) {
        const line = caption(a, b, c);
        if (
          !line ||
          line !== caption(b, a, c) ||
          /undefined|\[|\]|\$|%/.test(line)
        )
          throw Error([a, b, c, line]);
        narrated++;
      }
    }
  }
  assert(targets.size, "dead end " + a);
  min = Math.min(min, branches);
  smallest = Math.min(smallest, targets.size);
}
assert(count > 48591 * 50);
assert(counts.size === names.length - 4);
assert(checked === (names.length * (names.length + 1)) / 2);
const challengeRoutes = Object.fromEntries(
  goals.map((x) => [x, routeLengths.get(x)]),
);
const report = {
  checkedUnorderedPairs: checked,
  deterministicSuccesses: count,
  crossProductStories: narrated,
  distinctResults: counts.size,
  elements: names.length,
  minimumWorkingPairsPerElement: min,
  minimumDistinctResultsPerElement: smallest,
  peakRecipesForOneResult: Math.max(...counts.values()),
  deadEnds: 0,
  challengeRoutes,
};
console.log(report);
writeFileSync("recipe-audit.json", JSON.stringify(report, null, 2) + "\n");
