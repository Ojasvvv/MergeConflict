import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { acquire, makeCache, commitRecipe } from "./app/api/craft/cache.mjs";
import { key } from "./app/game.mjs";

const db = new PGlite();
try {
  await db.exec(await readFile("schema.sql", "utf8"));
  const take = async (pair, extra = [], available = true, bucket = "minute") =>
    (
      await db.query(acquire, [
        bucket,
        extra,
        pair,
        randomUUID(),
        "day",
        2,
        available,
      ])
    ).rows[0];
  const pair = key("Blame", "Bug");
  assert(!(await take("bad", ["unknown"])).valid);
  assert(!(await take(pair, [], false)).acquired);
  assert((await take(pair)).reserved);
  const pending = await take(pair);
  assert(!pending.acquired && !pending.reserved && !pending.settled);
  await db.exec(
    "insert into mc_elements values('mock','Mock','🧪','The laptop works.'); update mc_recipes set result='mock',expires='infinity';",
  );
  const hit = await take(pair);
  assert(hit.settled && !hit.reserved && !hit.acquired && hit.name === "Mock");
  assert((await take("Bug|Mock", ["Mock"])).reserved);
  await db.exec(
    "update mc_recipes set expires=now()+interval '1 day' where result is null",
  );
  const miss = await take("Bug|Mock", ["Mock"]);
  assert(miss.acquired && !miss.reserved && !miss.name);
  await db.exec(
    "update mc_recipes set expires=now()-interval '1 second' where result is null",
  );
  const exhausted = await take("Bug|Mock", ["Mock"]);
  assert(exhausted.acquired && !exhausted.reserved);
  await db.exec("insert into mc_quota(bucket,used) values('over',24)");
  assert(!(await take("other", [], true, "over")).allowed);
  const save = (pair, owner, name) =>
    db.query(commitRecipe, [pair, owner, "papertrail", name, "📝"]);
  for (const [i, k] of ["A|B", "C|D"].entries()) {
    const owner = randomUUID();
    await db.query(
      "insert into mc_recipes(pair,owner,expires) values ($1,$2,now()+interval '12 seconds')",
      [k, owner],
    );
    assert.equal((await save(k, randomUUID(), "Lost lease")).rows.length, 0);
    assert.deepEqual(
      (await save(k, owner, i ? "Paper-Trail" : "Paper Trail")).rows,
      [{ name: "Paper Trail", emoji: "📝" }],
    );
    assert.equal((await save(k, owner, "Overwrite")).rows.length, 0);
  }
  assert.equal(
    (
      await db.query(
        "select * from mc_recipes where result='papertrail' and expires='infinity'",
      )
    ).rows.length,
    2,
  );
  const cached = makeCache(2);
  let calls = 0;
  const lookup = async () => {
    calls++;
    return hit;
  };
  await Promise.all([
    cached(pair, lookup),
    cached(key("Bug", "Blame"), lookup),
  ]);
  assert.equal((await cached(pair, lookup)).name, "Mock");
  assert.equal(calls, 1);
  await cached("unavailable", async () => ({ error: "Unavailable" }));
  await cached("unavailable", lookup);
  assert.equal(calls, 2);
  await cached("miss", async () => ({ settled: true }));
  await cached("miss", lookup);
  assert.equal(calls, 2);
  await cached(pair, lookup);
  assert.equal(calls, 3);
  console.log(
    "Verified recipe leases, quotas, cache hits, expiry, deduplication and eviction.",
  );
} finally {
  await db.close();
}
