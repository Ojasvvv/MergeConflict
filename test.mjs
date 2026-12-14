import assert from "node:assert/strict";
import {
  base,
  art,
  book,
  paths,
  key,
  recipes,
  combine,
  goals,
} from "./app/game.mjs";
const p = paths();
const used = new Set(recipes.flatMap(([a, b]) => [a, b]));
for (const [a, b, c] of recipes) {
  assert(p[a] && p[b] && p[c] && art[c], a + " + " + b + " = " + c);
  assert.equal(book[key(b, a)], c);
  assert(
    used.has(c) || Object.keys(p).some((b) => combine(b, c)),
    c + " is a dead end",
  );
}
for (const n of Object.keys(p)) {
  const s = new Set(base);
  for (const k of p[n]) {
    assert(k.split("|").every((x) => s.has(x)));
    s.add(book[k]);
  }
  assert(s.has(n));
}
assert(goals.every((x) => p[x]));
for (const n of [1, 2, 3, 4, 8, 50]) {
  const a = new Set(Object.keys(p).filter((x) => p[x].length <= n));
  const count = recipes.filter(([x, y]) => a.has(x) && a.has(y)).length;
  console.log(
    n,
    a.size,
    count,
    ((count * 200) / a.size / (a.size + 1)).toFixed(1) + "%",
  );
}
console.log(
  "Verified",
  recipes.length,
  "recipes and",
  goals.length,
  "challenges",
);
