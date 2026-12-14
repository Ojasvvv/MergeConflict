import { hasCerebras, keysFrom } from "./providers.mjs";
import { extraCards } from "../../associations.mjs";
import { infer } from "../../pair-model.mjs";
import { acquire, makeCache, commitRecipe } from "./cache.mjs";
import { cerebrasGenerate as generate } from "./cerebras.mjs";
import { neon } from "@neondatabase/serverless";
import { combine, key, art } from "../../engine.mjs";
import { createHash, randomUUID } from "node:crypto";
import {
  canonical,
  clean,
  slug,
  craftBody,
  craftRecovery,
} from "./quality.mjs";
const cached = makeCache();
const json = Response.json.bind(Response);
async function quota(sql, bucket, max) {
  const r =
    await sql`insert into mc_quota(bucket,used) values(${bucket},1) on conflict(bucket) do update set used=mc_quota.used+1 where mc_quota.used<${max} returning used`;
  return r.length > 0;
}
// A bounded snapshot of shared, finished recipes. No saves, claims, leases
// or misses leave the server. The normal POST still resolves everything else.
let snapshot;
export async function GET() {
  if (!hasCerebras(process.env)) return json([]);
  try {
    if (!snapshot || snapshot.until <= Date.now()) {
      const sql = neon(process.env.DATABASE_URL);
      snapshot = {
        until: Date.now() + 60000,
        rows: sql`
        select pair,name,emoji from mc_recipes join mc_elements on result=slug
        where expires='infinity' order by pair limit 512`.then((rows) => rows),
      };
    }
    return json(await snapshot.rows, {
      headers: { "Cache-Control": "private, max-age=60" },
    });
  } catch {
    snapshot = undefined;
    return json([], { status: 503 });
  }
}
export async function POST(req) {
  try {
    const raw = await req.text();
    if (raw.length > 450) return json({}, { status: 400 });
    const { a, b, provider, model } = JSON.parse(raw);
    // Accept the previous Cerebras client while rejecting model overrides.
    if (
      (provider !== undefined && provider !== "cerebras") ||
      model !== undefined ||
      !clean(a) ||
      !clean(b)
    )
      return json({}, { status: 400 });
    const available = hasCerebras(process.env);
    const local = combine(a, b) || (!available && infer(a, b));
    if (local)
      return json({ name: local, emoji: art[local], ...extraCards.get(local) });
    if (!available) return json({ error: "Cloud play is not configured" });
    const pair = key(a, b);
    const { DATABASE_URL, DAILY_LIMIT } = process.env;
    const timings = [];
    let since = performance.now();
    function mark(stage) {
      const now = performance.now();
      timings.push(stage + ";dur=" + (now - since).toFixed(1));
      since = now;
    }
    const result = await cached(pair, () =>
      resolvePair(
        req,
        a,
        b,
        pair,
        keysFrom(process.env),
        neon(DATABASE_URL),
        DAILY_LIMIT,
        mark,
      ),
    );
    if (!timings.length) mark("reuse");
    return json(result, { headers: { "Server-Timing": timings.join(", ") } });
  } catch {
    return json({ error: "Cloud unavailable" });
  }
}
async function resolvePair(req, a, b, pair, apiKeys, sql, limit, mark) {
  const ip =
    req.headers.get("x-vercel-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "local";
  const bucket = createHash("sha256")
    .update(ip + Math.floor(Date.now() / 60000))
    .digest("hex");
  const owner = randomUUID(),
    day = () => new Date().toISOString().slice(0, 10);
  const max = Math.max(1, Number(limit) || 500);
  const available = generate.available(apiKeys);
  const unknown = [a, b].filter((n) => canonical(n) !== n);
  const [state] = await sql.query(acquire, [
    bucket,
    unknown,
    pair,
    owner,
    day(),
    max,
    available,
  ]);
  mark("lookup");
  if (!state.allowed) return { error: "Slow down, speedrunner!" };
  if (!state.valid)
    return {
      error: "Unknown ingredient. Check your saved discoveries.",
      code: "ingredient",
    };
  const hit = ({ name, emoji }) =>
    name ? { name, emoji, settled: true } : { settled: true };
  if (!state.acquired) {
    if (state.settled) return hit(state);
    if (!available)
      return { error: "Cloud play is cooling down. Local recipes still work." };
    // Another instance owns this pair. Same-process waits share one promise.
    const until = Date.now() + 5500;
    while (Date.now() < until) {
      await new Promise((resolve) => setTimeout(resolve, 240));
      const [r] =
        await sql`select name,emoji,expires>now()+interval '1 minute' as settled from mc_recipes left join mc_elements on result=slug where pair=${pair}`;
      if (r?.settled) return hit(r);
      if (!r) break;
    }
    return { error: "Still compiling. Try again shortly.", code: "pending" };
  }
  let first = true;
  const allow = () => {
    if (!first) return quota(sql, day(), max);
    first = false;
    return state.reserved;
  };
  const { value, error } = await generate(
    apiKeys,
    craftBody(a, b),
    allow,
    fetch,
    craftRecovery(a, b),
  );
  mark("generation");
  const result = value?.candidates[0];
  if (!result) {
    // A rejected suggestion is not a durable recipe. Release our lease.
    await sql`delete from mc_recipes where pair=${pair} and owner=${owner} and result is null`;
    return error ? { error } : { settled: true };
  }
  const { name, emoji } = result;
  const id = slug(name);
  const [row] = await sql.query(commitRecipe, [pair, owner, id, name, emoji]);
  mark("commit");
  if (!row) return { error: "Try that pair again.", code: "pending" };
  snapshot = undefined;
  return hit(row);
}
