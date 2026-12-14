import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { paths, combine } from "../app/game.mjs";
import { infer, predict } from "../app/pair-model.mjs";
import { extraCards } from "../app/associations.mjs";
import catalog from "../app/pair-weights.json" with { type: "json" };
import previous from "./release.json" with { type: "json" };
import challenges from "./challenges.json" with { type: "json" };
const old = JSON.parse(readFileSync(join(process.env.V, "web-edges.json")));
const rows = Buffer.from(old.edges, "base64"),
  n = catalog.names.length;
function v2(a, b) {
  const p = predict(a, b);
  if (p?.confidence >= previous.primaryThreshold) return p.name;
  const x = catalog.names.indexOf(a),
    y = catalog.names.indexOf(b);
  if (x < 0 || y < 0) return;
  let best = -Infinity,
    pick;
  const scores = [];
  for (let i = 0; i < n; i++) {
    if (i === x || i === y || old.base.includes(i)) continue;
    const l = rows[x * n + i],
      r = rows[y * n + i];
    const s = (l + r - old.balance * Math.abs(l - r)) * old.step;
    scores.push(s);
    if (s > best) {
      best = s;
      pick = catalog.names[i];
    }
  }
  const prob = 1 / scores.reduce((total, s) => total + Math.exp(s - best), 0);
  if (
    prob >=
    (p?.name === pick ? previous.agreementThreshold : previous.threshold)
  )
    return pick;
}
const details = challenges.map(([a, b, options]) => {
  if (combine(a, b)) throw Error("Already solved");
  return { a, b, options, v2: v2(a, b), v3: infer(a, b) };
});
const result = {};
for (const label of ["v2", "v3"]) {
  result[label] = {
    cases: details.length,
    answered: details.filter((c) => c[label]).length,
    hits: details.filter((c) => c.options.includes(c[label])).length,
  };
}
const routes = paths(),
  pool = Object.keys(routes).filter((n) => routes[n].length <= 5);
const extra = new Set();
const early = { cases: 0, v2: 0, v3: 0, retained: 0, same: 0, expanded: 0 };
for (const [i, a] of pool.entries())
  for (const b of pool.slice(i)) {
    if (combine(a, b)) continue;
    const old = v2(a, b),
      cur = infer(a, b);
    early.cases++;
    if (old) early.v2++;
    if (cur) early.v3++;
    if (old && cur) early.retained++;
    if (old && old === cur) early.same++;
    if (extraCards.has(cur)) {
      early.expanded++;
      extra.add(cur);
    }
  }
early.extraNames = extra.size;
console.log(result, early);
writeFileSync(
  new URL("./comparison.json", import.meta.url),
  JSON.stringify({ result, early, details }, null, 2) + "\n",
);
