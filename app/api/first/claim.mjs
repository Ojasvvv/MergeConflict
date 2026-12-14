import { infer } from "../../pair-model.mjs";
import { createHash } from "node:crypto";
import { key, combine, base } from "../../engine.mjs";
import { milestones } from "../../milestones.mjs";

export { publicSite } from "../../public-site.mjs";

// query(text, parameters) returns rows for both Neon and in-process PostgreSQL tests.
export async function claim({ name, token, path }, query) {
  if (
    !milestones.includes(name) ||
    typeof token !== "string" ||
    !/^[a-f0-9]{64}$/.test(token) ||
    !Array.isArray(path) ||
    !path.length ||
    path.length > 512
  )
    return null;
  const pairs = [],
    lookup = new Set();
  for (const pair of path) {
    if (typeof pair !== "string" || pair.length > 85) return null;
    const [a, b] = pair.split("|");
    if (!a || !b || key(a, b) !== pair) return null;
    const result = combine(a, b);
    pairs.push({ a, b, result, pair });
    if (!result) lookup.add(pair);
  }
  const stored = new Map();
  if (lookup.size) {
    const rows = await query(
      "SELECT r.pair, e.name FROM mc_recipes r JOIN mc_elements e ON e.slug = r.result WHERE r.pair = ANY($1::text[]) AND r.expires > now()",
      [[...lookup]],
    );
    for (const row of rows) stored.set(row.pair, row.name);
  }
  const items = new Set(base);
  for (const step of pairs) {
    const result =
      step.result || stored.get(step.pair) || infer(step.a, step.b);
    if (
      !result ||
      !items.has(step.a) ||
      !items.has(step.b) ||
      items.has(result)
    )
      return null;
    if ((step === pairs.at(-1)) !== (result === name)) return null;
    items.add(result);
  }
  // A retry can recover its own receipt after a dropped response. No other
  // claimant can overwrite the winner, even when two requests race.
  const digest = createHash("sha256").update(token).digest("hex");
  const [win] = await query(
    `INSERT INTO mc_world_firsts(element,claim_hash,winning_pair)
 VALUES($1,$2,$3)
 ON CONFLICT(element) DO UPDATE SET claim_hash=excluded.claim_hash
 WHERE mc_world_firsts.claim_hash=excluded.claim_hash
 RETURNING earned_at`,
    [name, digest, path.at(-1)],
  );
  return win
    ? { winner: true, name, earnedAt: new Date(win.earned_at).toISOString() }
    : { winner: false };
}
