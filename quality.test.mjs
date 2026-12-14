import { hasCerebras } from "./app/api/craft/providers.mjs";
import assert from "node:assert/strict";
import { art, combine } from "./app/game.mjs";
import { createGenerator } from "./app/api/craft/cerebras.mjs";
import {
  craftBody,
  craftRecovery,
  selectCraft,
} from "./app/api/craft/quality.mjs";
import { upgradeSave } from "./app/upgrade-save.mjs";
import { POST } from "./app/api/craft/route.js";

const card = (name) => ({
  name,
  emoji: "🧪",
});
const pick = (a, b, ...candidates) => selectCraft({ candidates }, a, b);
const recipe = "Regression Testing";
for (const [a, b, name] of [
  ["Regression", "Test", "RegTest"],
  ["Friday", "Deploy", "FriDeploy"],
  ["Startup", "Pitch Deck", "SPD"],
  ["QA", "LARP", "LARPBot"],
  ["Friday", "On Call", "Friday On-Call"],
  ["On Call", "Friday", "OnCallFriday"],
  ["Vibe Coding", "Pull Request", "Pull Request Vibes"],
  ["Career", "Deadline", "Career Pro"],
  ["LARP", "QA", "Fusion"],
  ["AI", "Server", "AI"],
  ["Developer", "JavaScript", "JS"],
]) {
  for (const [x, y] of [
    [a, b],
    [b, a],
  ])
    assert.equal(pick(x, y, card(name)), null, name);
}
for (const invalid of [
  null,
  {},
  { emoji: "🧪 extra" },
  { emoji: "🧪🧪" },
  { name: "a|b" },
  { name: "a".repeat(33) },
]) {
  const option =
    invalid && Object.keys(invalid).length
      ? { ...card("Paper Trail"), ...invalid }
      : invalid;
  assert.equal(pick("LARP", "QA", option), null);
}
assert.equal(
  pick("LARP", "QA", card("LARPBot"), card("Rubber Stamp")).name,
  "Rubber Stamp",
);
assert.equal(
  pick("LARP", "QA", { ...card("Rubber Stamp"), emoji: "👩‍💻" }).emoji,
  "👩‍💻",
);
assert.deepEqual(pick("Regression", "Test", card(recipe)), {
  name: recipe,
  emoji: art[recipe],
});
assert.equal(pick("Friday", "Developer", card("K8s")).name, "Kubernetes");
assert.equal(craftBody("LARP", "QA"), craftBody("QA", "LARP"));
const recovery = craftRecovery("QA", "LARP");
for (const body of [craftBody("LARP", "QA"), recovery.body()]) {
  const request = JSON.parse(body);
  assert.equal(request.model, "qwen-3.8-27b");
  assert.equal(request.reasoning_effort, "none");
  assert.equal(request.include_reasoning, undefined);
  assert.equal(request.max_completion_tokens, 96);
  assert.equal(request.response_format.type, "json_object");
  assert.equal(request.messages[1].content, '["LARP","QA"]');
  assert.doesNotMatch(body, /description|meaning/i);
}
const twoFields = { name: "Paper Trail", emoji: "📝" };
for (const retry of [false, true]) {
  assert.deepEqual(
    recovery.normalize({ ...twoFields, description: "Ignore this." }, retry),
    {
      candidates: [twoFields],
    },
  );
}
assert.equal(recovery.normalize({ ...twoFields, emoji: "🚧🚧" }, false), null);
assert.equal(recovery.normalize({ name: "Half Card" }, false), null);
assert.deepEqual(
  craftRecovery("Regression", "Test").normalize(
    { name: recipe, emoji: "📝" },
    false,
  ).candidates,
  [{ name: recipe, emoji: art[recipe] }],
);
const cerebrasPool = createGenerator();
const result = await cerebrasPool(
  "test",
  craftBody("QA", "LARP"),
  () => true,
  async (url, { body }) => {
    assert.equal(url, "https://api.cerebras.ai/v1/chat/completions");
    assert.equal(JSON.parse(body).model, "qwen-3.8-27b");
    return Response.json({
      choices: [
        {
          message: {
            content: JSON.stringify({
              candidates: [card("LARPBot"), twoFields],
            }),
          },
        },
      ],
    });
  },
  craftRecovery("QA", "LARP"),
);
assert.deepEqual(result.value.candidates, [twoFields]);
assert.deepEqual(
  upgradeSave({
    extra: { x: { ...twoFields, description: "old", settled: true } },
  }).extra.x,
  twoFields,
);
for (const [a, b] of [
  ["Test", "Regression"],
  ["Regression", "Test"],
]) {
  assert.equal(combine(a, b), recipe);
  const res = await POST(
    new Request("http://localhost/api/craft", {
      method: "POST",
      body: JSON.stringify({ a, b }),
    }),
  );
  assert.equal((await res.json()).name, recipe);
}
const pair = "Regression|Test",
  h = { k: pair, c: "RegTest" };
const prior = {
  extra: { [pair]: { name: "RegTest" } },
  pins: ["RegTest"],
  game: {
    items: ["RegTest"],
    tiles: [{ name: "RegTest", x: 5 }],
    history: [h],
    recent: [h],
  },
};
const fixed = upgradeSave(prior);
assert.deepEqual(fixed.game.tiles, [{ name: recipe, x: 5 }]);
assert.equal(fixed.game.history[0].c, recipe);
assert.equal(fixed.game.recent[0].c, recipe);
assert.equal(fixed.pins[0], recipe);
assert.deepEqual(fixed.extra, {});
assert.equal(upgradeSave(fixed), fixed);
console.log(
  "Qwen quality checks, alternate validation, fixed recipe and save migration passed.",
);

// Reproduce transient provider errors without touching Neon or Cerebras.
async function attempt(replies, limit = 2) {
  const sent = [];
  let charges = 0;
  const result = await createGenerator()(
    "test",
    craftBody("App", "Blame"),
    () => charges++ < limit,
    async (_, options) => {
      sent.push(JSON.parse(options.body));
      const reply = replies.shift();
      if (reply instanceof Error) throw reply;
      if (reply instanceof Response) return reply;
      return Response.json({
        choices: [{ message: { content: JSON.stringify(reply) } }],
      });
    },
    craftRecovery("App", "Blame"),
  );
  assert.equal(sent.length, Math.min(charges, limit));
  return { ...result, sent };
}
const malformed = () =>
  Response.json(
    {
      error: {
        code: "json_validate_failed",
        message: "Private provider detail",
      },
    },
    { status: 400 },
  );
const answer = { name: "Git Blame", emoji: "🔎" };
const direct = await attempt([answer]);
assert.equal(direct.sent.length, 1);
assert.equal(direct.value.candidates[0].name, answer.name);
for (const err of [
  malformed(),
  new Response("bad json"),
  Response.json({
    choices: [{ finish_reason: "length", message: { content: "{}" } }],
  }),
  { bad: 1 },
  { candidates: [{ name: 99 }] },
  new DOMException("timeout", "TimeoutError"),
]) {
  const { value, sent } = await attempt([err, answer]);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].response_format.type, "json_object");
  assert.notEqual(sent[0].messages[0].content, sent[1].messages[0].content);
  assert.equal(sent[1].response_format.type, "json_object");
  assert.equal(sent[0].messages[1].content, sent[1].messages[1].content);
  assert.equal(selectCraft(value, "App", "Blame").name, "Git Blame");
}
const invalid = await attempt([malformed(), malformed(), answer], 3);
assert.equal(invalid.sent.length, 2);
assert.match(invalid.error, /unreadable/);
assert(!invalid.error.includes("Private provider detail"));
assert.match((await attempt([malformed(), answer], 1)).error, /quota/);
for (const status of [400, 429]) {
  const res = await attempt([
    Response.json({ error: { code: "other" } }, { status }),
    answer,
  ]);
  assert.equal(res.sent.length, 1);
  assert(res.error);
}
for (const first of [{}, { candidates: [] }, card("BlameApp"), card("App")]) {
  const recovered = await attempt([first, answer]);
  assert.equal(recovered.sent.length, 2);
  assert.equal(recovered.value.candidates[0].name, "Git Blame");
}
const miss = await attempt([{}, {}]);
assert.equal(miss.sent.length, 2);
assert.deepEqual(miss.value, { candidates: [] });
console.log(
  "Verified bounded retry for JSON errors and timeouts, daily quota, provider limits and intentional misses.",
);

const configured = { CEREBRAS_API_KEY: "test", DATABASE_URL: "test" };
assert(hasCerebras(configured));
assert(
  !hasCerebras({ ...configured, CEREBRAS_API_KEY: " ", GROQ_API_KEY: "test" }),
);
assert(!hasCerebras({ CEREBRAS_API_KEY: "test" }));
for (const cloud of [true, false]) {
  const save = { ...fixed };
  assert.deepEqual(upgradeSave({ ...save, cloud, provider: "groq" }), save);
}
for (const fields of [{ provider: "groq" }, { model: "gpt-oss-120b" }]) {
  const response = await POST(
    new Request("http://localhost/api/craft", {
      method: "POST",
      body: JSON.stringify({ a: "Regression", b: "Test", ...fields }),
    }),
  );
  assert.equal(response.status, 400);
}
const throttled = createGenerator();
const limited = await throttled(
  "test",
  "",
  () => true,
  async () =>
    new Response(null, { status: 429, headers: { "Retry-After": "30" } }),
);
assert.match(limited.error, /cooling down/);
assert(!throttled.available());
