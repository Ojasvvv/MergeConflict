import { cerebrasModel, keysFrom } from "./app/api/craft/providers.mjs";
// Small direct trial. Only sends the two public game titles. No database writes.
import { craftBody, craftRecovery } from "./app/api/craft/quality.mjs";
import { cerebrasGenerate } from "./app/api/craft/cerebras.mjs";
import { infer } from "./app/pair-model.mjs";
import challenges from "./training/challenges.json" with { type: "json" };
const keys = keysFrom(process.env);
if (!keys.length) {
  console.error("Add CEREBRAS_API_KEY to .env.local");
  process.exit(1);
}
const model = cerebrasModel;
const pairs =
  process.argv.length === 4
    ? [[...process.argv.slice(2), []]]
    : [
        ["Zombie Process", "Rubber Duck", []],
        ...challenges.filter((_, i) => i % 10 === 0),
      ];
console.log("Model", model);
console.log("| Pair | Local | Cerebras | Total ms | Server ms | Attempts |");
console.log("|---|---|---|---:|---:|---:|");
const times = [];
let local = 0,
  remote = 0,
  failed = 0;
for (const [a, b, accepted] of pairs) {
  const old = infer(a, b);
  let attempts = 0,
    server = 0;
  const record = async (url, opts) => {
    attempts++;
    const r = await fetch(url, opts);
    if (r.status === 429)
      console.error(
        "Cerebras rate limit (HTTP 429). Wait for the cooldown before retrying.",
      );
    if (r.ok) {
      const data = await r.json();
      server += 1000 * (data.time_info?.total_time || 0);
      return { ok: true, json: async () => data };
    }
    return r;
  };
  const start = performance.now();
  const { error, value } = await cerebrasGenerate(
    keys,
    craftBody(a, b),
    () => true,
    record,
    craftRecovery(a, b),
  );
  const ms = performance.now() - start;
  const name = value?.candidates[0]?.name;
  console.log(
    "|",
    a,
    "+",
    b,
    "|",
    old || "—",
    "|",
    name || error || "Declined",
    "|",
    ms.toFixed(1),
    "|",
    server ? server.toFixed(1) : "—",
    "|",
    attempts,
    "|",
  );
  if (name) times.push(ms);
  else failed++;
  if (accepted.includes(old)) local++;
  if (accepted.includes(name)) remote++;
  if (error) {
    process.exitCode = 1;
    break;
  }
}
console.log({
  successful: times.length,
  failed,
  localMatches: local,
  cerebrasMatches: remote,
});
if (times.length > 1) {
  const warm = times.slice(1).sort((a, b) => a - b);
  console.log(
    "Warm median ms",
    (
      (warm[Math.floor((warm.length - 1) / 2)] +
        warm[Math.floor(warm.length / 2)]) /
      2
    ).toFixed(1),
  );
}
