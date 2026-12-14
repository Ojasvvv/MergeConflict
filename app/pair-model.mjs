// Fixed-point classifier. Both input orders use the same embeddings.
// The tables are unpacked once. All inner products fit in signed int32.
import { associate } from "./associations.mjs";
import { topicResult, fallbackResult } from "./topic-model.mjs";
import model from "./pair-weights.json" with { type: "json" };
const { width, names, support, freq, weights } = model;
const index = new Map(names.map((name, i) => [name, i]));
const [[es], [ws], [bs]] = weights;
const scale = es * ws;
const [emb, project, bias] = weights.map(([, encoded]) => {
  const raw = atob(encoded),
    data = new Int8Array(raw.length);
  for (let i = 0; i < raw.length; i++) data[i] = raw.charCodeAt(i);
  return data;
});
const scores = new Int32Array(names.length);
export function predict(a, b) {
  const x = index.get(a),
    y = index.get(b);
  if (x === undefined || y === undefined || freq[x] < 5 || freq[y] < 5) return;
  scores.fill(0);
  for (let i = 0; i < width; i++) {
    const active = emb[x * width + i] + emb[y * width + i];
    if (active <= 0) continue;
    const offset = i * names.length;
    for (let j = 0; j < scores.length; j++)
      scores[j] += active * project[offset + j];
  }
  let top = -Infinity,
    id = -1;
  for (let j = 0; j < scores.length; j++) {
    const logit = scores[j] * scale + bias[j] * bs;
    if (logit > top) {
      top = logit;
      id = j;
    }
  }
  if (id === x || id === y || support[id] < 5) return;
  let sum = 0;
  for (let j = 0; j < scores.length; j++)
    sum += Math.exp(scores[j] * scale + bias[j] * bs - top);
  return { name: names[id], confidence: 1 / sum };
}
export function infer(a, b) {
  const primary = predict(a, b);
  return (
    topicResult(a, b, primary) ||
    associate(a, b) ||
    fallbackResult(a, b, primary)
  );
}
