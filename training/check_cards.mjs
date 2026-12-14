import { associate, extraCards } from "../app/associations.mjs";
import { canonical } from "../app/api/craft/quality.mjs";
import { infer } from "../app/pair-model.mjs";
import { combine, paths, art } from "../app/game.mjs";
import catalog from "../app/pair-weights.json" with { type: "json" };
import assert from "node:assert/strict";
const pathsSaved = new Set(Object.keys(paths()));
const names = [...catalog.names, ...extraCards.keys()],
  available = new Set(catalog.names.filter((n) => pathsSaved.has(n)));
for (const [n, card] of extraCards) {
  assert.equal(canonical(n), n);
  assert(!art[n] && card.emoji && !("description" in card) && n.length <= 32);
}
function go() {
  let newFound = 0;
  for (let i = 0; i < names.length; i++) {
    const a = names[i];
    if (!available.has(a)) continue;
    for (let j = i; j < names.length; j++) {
      const b = names[j];
      if (!available.has(b)) continue;
      let c = associate(a, b);
      if (
        !extraCards.has(c) ||
        available.has(c) ||
        combine(a, b) ||
        infer(a, b) !== c
      )
        continue;
      available.add(c);
      newFound++;
    }
  }
  return newFound;
}
while (go()) {}
const missing = [...extraCards.keys()].filter((n) => !available.has(n));
const stranded = [...extraCards.keys()].filter(
  (n) => !names.some((m) => available.has(m) && infer(n, m)),
);
console.log({ extraCards: extraCards.size, missing, stranded });
assert.deepEqual(missing, []);
assert.deepEqual(stranded, []);
