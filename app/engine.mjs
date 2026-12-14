// Build with node build-index.mjs. Numeric ids are private to this index.
// Saves, claim paths and shared pairs continue to use the original titles.
import data from "./recipe-index.json" with { type: "json" };
export const { base, goals } = data;
const { names, roles } = data;
export const key = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
const ids = new Map(names.map((name, i) => [name, i]));
export const art = Object.create(null);
for (let i = 0; i < names.length; i++)
  if (data.icons[i]) art[names[i]] = data.icons[i];

function unpack(text) {
  const bytes = atob(text);
  const out = new Uint16Array(bytes.length / 2);
  for (let i = 0; i < out.length; i++)
    out[i] = bytes.charCodeAt(2 * i) | (bytes.charCodeAt(2 * i + 1) << 8);
  return out;
}
const rows = unpack(data.rows);
const fixed = new Map();
const pairId = (x, y) => (x < y ? x * names.length + y : y * names.length + x);
for (let i = 0; i < rows.length; i += 3)
  fixed.set(pairId(rows[i], rows[i + 1]), rows[i + 2]);

const families = unpack(data.families);
const product = new Map();
for (let i = 0; i < families.length; i += roles.length) {
  const group = Object.create(null);
  for (let j = 0; j < roles.length; j++) {
    const id = families[i + j];
    group[roles[j]] = names[id];
    product.set(id, { group, role: roles[j] });
  }
}
const effects = new Map(Object.entries(data.effects));
export function combine(a, b) {
  const i = ids.get(a),
    j = ids.get(b);
  // Shared and expansion cards may still name a product action (e.g. LLM).
  if (i !== undefined && j !== undefined) {
    const result = fixed.get(pairId(i, j));
    if (result !== undefined) return names[result];
  }
  let x = product.get(i),
    y = product.get(j);
  if (!x && !y) return;
  if (!x) {
    x = y;
    y = undefined;
    [a, b] = [b, a];
  }
  const other = y?.role || effects.get(b);
  if (!other) return;
  const forward = x.role + " " + other,
    reverse = other + " " + x.role;
  if (y && x.group !== y.group) {
    const role = data.cross[forward];
    return role ? x.group[role] : y.group[data.cross[reverse]];
  }
  if (!y && x.role === "product") return x.group[other];
  const role = data.links[forward];
  const owner = y && (!role || (x.role === other && a > b)) ? y : x;
  const target = owner.group[role || data.links[reverse]];
  if (target !== a && target !== b) return target;
}

// Materialize just the challenge and hint paths the player actually opens.
const steps = unpack(data.steps),
  starts = new Uint32Array(names.length);
for (let i = 0, pos = 0; i < names.length; i++) {
  starts[i] = pos;
  pos += steps[pos] + 1;
}
const routes = new Map();
export function pathFor(name) {
  const id = ids.get(name);
  if (id === undefined) return;
  if (!routes.has(id)) {
    const p = starts[id],
      path = [];
    for (let j = 1; j <= steps[p]; j++) {
      const offset = 3 * steps[p + j];
      path.push(key(names[rows[offset]], names[rows[offset + 1]]));
    }
    routes.set(id, path);
  }
  return routes.get(id);
}
export const challenges = Object.fromEntries(goals.map((n) => [n, pathFor(n)]));
export function suggest(known) {
  const offset = Math.floor(Math.random() * (rows.length / 3)) * 3;
  let backup;
  for (let k = 0; k < rows.length; k += 3) {
    const pos = (offset + k) % rows.length;
    const a = names[rows[pos]],
      b = names[rows[pos + 1]],
      c = names[rows[pos + 2]];
    if (!known.has(a) || !known.has(b) || known.has(c)) continue;
    const family = product.get(rows[pos + 2])?.group.product;
    if (!family || !c.startsWith(family + " ")) return [a, b, c];
    backup ??= [a, b, c];
  }
  return backup;
}
