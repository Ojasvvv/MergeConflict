import { art, base, goals, recipes, paths } from "./app/game.mjs";
import { productIndex } from "./app/products.mjs";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";

// Do the graph traversal and product expansion once, outside the game.
const names = [...base, ...Object.keys(art)];
const ids = new Map(names.map((name, i) => [name, i]));
const route = paths();
const lookup = new Map();
const words = [];
function encode(numbers) {
  const data = Buffer.alloc(numbers.length * 2);
  numbers.forEach((id, i) => {
    assert(Number.isInteger(id) && id >= 0 && id < 65536);
    data.writeUInt16LE(id, 2 * i);
  });
  return data.toString("base64");
}
for (const [i, [a, b, c]] of recipes.entries()) {
  lookup.set(a + "|" + b, i);
  words.push(ids.get(a), ids.get(b), ids.get(c));
}
const steps = names.flatMap((n) => [
  route[n].length,
  ...route[n].map((k) => lookup.get(k)),
]);
const { families, ...rules } = productIndex();
const roles = Object.keys(families[0]);
const payload = {
  base,
  goals,
  names,
  icons: names.map((n) => art[n] || ""),
  rows: encode(words),
  steps: encode(steps),
  roles,
  families: encode(
    families.flatMap((group) => roles.map((role) => ids.get(group[role]))),
  ),
  ...rules,
};
writeFileSync(
  new URL("./app/recipe-index.json", import.meta.url),
  JSON.stringify(payload),
);
console.log("Indexed", names.length, "items and", recipes.length, "recipes");
