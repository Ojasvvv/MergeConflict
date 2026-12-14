import assert from "node:assert/strict";
import { keysFrom, hasCerebras } from "./app/api/craft/providers.mjs";
import { createGenerator } from "./app/api/craft/cerebras.mjs";
import { craftBody, craftRecovery } from "./app/api/craft/quality.mjs";
const env = {
  DATABASE_URL: "mock",
  CEREBRAS_API_KEY: " a ",
  CEREBRAS_API_KEY_2: "b",
  CEREBRAS_API_KEY_3: "c",
  CEREBRAS_API_KEY_4: "d",
  CEREBRAS_API_KEY_5: "e",
  CEREBRAS_API_KEY_6: "ignored",
};
const keys = keysFrom(env);
assert.deepEqual(keys, ["a", "b", "c", "d", "e"]);
assert.equal(keysFrom({ ...env, CEREBRAS_API_KEY_2: "a" }).length, 4);
assert(hasCerebras({ DATABASE_URL: "mock", CEREBRAS_API_KEY_5: "fallback" }));
const generator = createGenerator();
const events = [];
const body = craftBody("App", "Blame");
const ok = () =>
  Response.json({
    choices: [
      {
        message: {
          content: JSON.stringify({ name: "Git Blame", emoji: "🔎" }),
        },
      },
    ],
  });
let charges = 0;
const run = (pool, results, allowed = () => true) =>
  pool(
    keys,
    body,
    () => {
      charges++;
      return allowed();
    },
    async (_, opts) => {
      events.push(opts.headers.Authorization.slice(7));
      const status = results.shift();
      if (status === 0) throw Error("network");
      if (status === 200) return ok();
      return new Response(null, { status });
    },
    craftRecovery("App", "Blame"),
  );
assert((await run(generator, [401, 403, 503, 0, 200])).value);
assert.equal(charges, 5);
assert.equal(events.join(""), "abcde");
assert((await run(generator, [200])).value);
assert.equal(events.join(""), "abcdee");
const paused = createGenerator();
assert((await run(paused, [429])).error);
assert(!paused.available(keys));
assert((await run(paused, [])).error);
assert.equal(charges, 7);
let left = 1;
assert.match(
  (await run(createGenerator(), [401], () => left-- > 0)).error,
  /quota/,
);
assert.equal(events.length, 8);
const round = createGenerator();
events.length = 0;
await Promise.all(keys.map(() => run(round, [200])));
assert.equal(events.join(""), "abcde");
console.log(
  "Verified five key slots, key isolation, rotation, quota and shared throttling.",
);
