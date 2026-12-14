// Compiled output of the shared edge scorer. Each entry relates ONE ingredient
// to a candidate, never a pair to its answer. Score both ingredients at play time.
import model from "./topic-weights.json" with { type: "json" };
import fallback from "./topic-fallback.json" with { type: "json" };
import catalog from "./pair-weights.json" with { type: "json" };

const { names } = catalog;
const n = names.length;
const starts = new Set(model.base);
const index = new Map(names.map((name, i) => [name, i]));
function unpack(encoded) {
  const bytes = atob(encoded);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) out[i] = bytes.charCodeAt(i);
  return out;
}
const table = unpack(model.edges);
const legacy = unpack(fallback.edges);
if (table.length !== n * n || legacy.length !== n * n)
  throw Error("Topic model and catalog differ");
const scratch = new Float64Array(n);

function score(a, b, table, model) {
  const x = index.get(a),
    y = index.get(b);
  if (x === undefined || y === undefined) return;
  let best = -Infinity,
    id = -1;
  for (let j = 0; j < n; j++) {
    if (j === x || j === y || starts.has(j)) {
      scratch[j] = -Infinity;
      continue;
    }
    const l = table[x * n + j],
      r = table[y * n + j];
    const score = (l + r - model.balance * Math.abs(l - r)) * model.step;
    scratch[j] = score;
    if (score > best) {
      best = score;
      id = j;
    }
  }
  let total = 0;
  for (let j = 0; j < n; j++) total += Math.exp(scratch[j] - best);
  return { name: names[id], confidence: 1 / total };
}

export function rank(a, b) {
  return score(a, b, table, model);
}

function accepted(choice, primary, settings) {
  if (!choice) return;
  const threshold =
    primary?.name === choice.name
      ? settings.agreementThreshold
      : settings.threshold;
  return choice.confidence >= threshold ? choice.name : undefined;
}

export function topicResult(a, b, primary) {
  if (primary?.confidence >= model.primaryThreshold) return primary.name;
  return accepted(rank(a, b), primary, model);
}

// Keep answers available for pairs the new model would otherwise decline.
export function fallbackResult(a, b, primary) {
  return accepted(score(a, b, legacy, fallback), primary, fallback);
}
