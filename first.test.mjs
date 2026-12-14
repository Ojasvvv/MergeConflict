import { seed, values } from "./catalog.mjs";
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { base, paths, combine } from "./app/game.mjs";
import { milestones, proof } from "./app/milestones.mjs";
import { claim, publicSite } from "./app/api/first/claim.mjs";
const db = new PGlite();
await db.exec(await readFile("schema.sql", "utf8"));
await db.query(seed, values);
const query = async (sql, values) => (await db.query(sql, values)).rows;
const p = paths();
const submission = (name, token = "a".repeat(64)) => ({
  name,
  token,
  path: proof(
    p[name].slice(0, -1).map((k) => ({ k, c: combine(...k.split("|")) })),
    p[name].at(-1),
  ),
});
try {
  assert.equal(
    publicSite("https://play.example.com"),
    "https://play.example.com/",
  );
  assert.equal(
    publicSite("play.example.org/game"),
    "https://play.example.org/game",
  );
  for (const v of [
    undefined,
    "javascript:test",
    "http://localhost",
    "https://localhost:3091",
    "https://127.0.0.2:3000",
    "https://192.168.0.3",
    "https://user:pass@example.com",
    "https://example.org/?secret=123",
  ])
    assert.equal(publicSite(v), null);
  assert.equal(await claim(submission("Coffee"), query), null);
  assert.equal(
    await claim({ ...submission("Open Source"), path: ["Brain|Git"] }, query),
    null,
  );
  assert.equal(
    await claim({ ...submission("Open Source"), name: "Vim" }, query),
    null,
  );
  assert.equal(new Set(milestones).size, 180);
  await db.query(seed, values);
  assert.equal(
    (await query("select element from mc_milestones")).length,
    milestones.length,
  );
  for (const name of milestones) {
    assert(p[name].length >= 4, name);
    const players = ["a", "b", "c", "d"].map((k) =>
      submission(name, k.repeat(64)),
    );
    const results = await Promise.all(players.map((v) => claim(v, query)));
    const wins = results.filter((r) => r?.winner);
    assert.equal(wins.length, 1, name);
    const idx = results.indexOf(wins[0]);
    assert.deepEqual(await claim(players[idx], query), wins[0]);
  }
  assert.equal(
    (await query("select * from mc_world_firsts")).length,
    milestones.length,
  );
  console.log(
    "Verified all " +
      milestones.length +
      " firsts with four competing claims per target, retries, invalid paths, and common-element exclusion.",
  );
} finally {
  await db.close();
}
