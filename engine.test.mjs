import assert from "node:assert/strict";
import * as source from "./app/game.mjs";
import { productIndex } from "./app/products.mjs";
import * as game from "./app/engine.mjs";
assert.deepEqual({ ...game.art }, source.art);
assert.deepEqual(game.goals, source.goals);
assert.deepEqual(game.base, source.base);
const paths = source.paths();
for (const [n, path] of Object.entries(paths))
  assert.deepEqual(game.pathFor(n), path);
for (const [a, b, c] of source.recipes) {
  assert.equal(game.combine(a, b), c);
  assert.equal(game.combine(b, a), c);
}
const names = Object.keys(paths);
for (let i = 0; i < names.length; i++)
  for (let j = 0; j < names.length; j += 41) {
    const a = names[i],
      b = names[j];
    if (game.combine(a, b) !== source.combine(a, b)) throw Error(a + " + " + b);
  }
console.log(
  "Compact index matches the source paths, recipes, and sampled product combinations.",
);

const extras = Object.keys(productIndex().effects).filter((n) => !paths[n]);
for (const n of names)
  for (const extra of extras) {
    const target = source.combine(n, extra);
    assert.equal(game.combine(n, extra), target);
    assert.equal(game.combine(extra, n), source.combine(extra, n));
  }
console.log("Product actions outside the packaged vocabulary verified.");
