// For each card, retain its strongest links to individual possible answers.
// A result must be a neighbor of both inputs. No pair lookup or network call.
import bank from "./associations.json" with { type: "json" };
import catalog from "./pair-weights.json" with { type: "json" };

export const extraCards = new Map(
  bank.cards.map(([name, emoji]) => [name, { emoji }]),
);
const names = [...catalog.names, ...extraCards.keys()];
const ids = new Map(names.map((name, i) => [name, i]));
const bytes = atob(bank.edges);
const n = names.length;
const width = bank.neighbors;
if (bytes.length !== 3 * n * width)
  throw new Error("Invalid association table");
const table = new Uint8Array(n * n);
const candidates = new Uint16Array(n * width);
for (let i = 0; i < candidates.length; i++) {
  const j = bytes.charCodeAt(3 * i) + bytes.charCodeAt(3 * i + 1) * 256;
  candidates[i] = j;
  table[Math.floor(i / width) * n + j] = bytes.charCodeAt(3 * i + 2);
}

export function associate(a, b) {
  const x = ids.get(a),
    y = ids.get(b);
  if (x === undefined || y === undefined) return;
  let best = -1,
    answer;
  for (let k = x * width; k < (x + 1) * width; k++) {
    const j = candidates[k];
    const l = table[x * n + j],
      r = table[y * n + j];
    const low = Math.min(l, r);
    if (low < bank.minimum * 255) continue;
    const score = 7 * low + 3 * Math.max(l, r);
    if (score > best || (score === best && j < answer)) {
      best = score;
      answer = j;
    }
  }
  if (best >= bank.threshold * 2550) return names[answer];
}
