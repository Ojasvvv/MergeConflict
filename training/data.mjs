import { art, base, contextFor, jokes, recipes } from "../app/game.mjs";
import { products } from "../app/products.mjs";
// Exclude the templated product suffixes. The game engine already handles
// them and would overwhelm the training set with near-duplicate examples.
const concepts = new Set([
  ...base,
  ...Object.keys(art).filter((n) => !contextFor(n)),
  ...products.flatMap((r) => r.slice(2, 5)),
]);
const names = [...concepts]
  .filter((n) => base.includes(n) || (art[n] && jokes[n]))
  .sort();
const index = new Map(names.map((n, i) => [n, i]));
const pairs = recipes
  .filter((r) => r.every((n) => index.has(n)))
  .map((r) => r.map((n) => index.get(n)));
console.log(
  JSON.stringify({ names, pairs, base: base.map((n) => index.get(n)) }),
);
