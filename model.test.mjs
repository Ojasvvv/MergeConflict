// Exercise the unconfigured server without live inference.
delete process.env.DATABASE_URL;
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { paths } from "./app/game.mjs";
import { art, combine } from "./app/engine.mjs";
import { extraCards, associate } from "./app/associations.mjs";
import { rank } from "./app/topic-model.mjs";
import { infer, predict } from "./app/pair-model.mjs";
import { POST } from "./app/api/craft/route.js";
import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const metrics = JSON.parse(readFileSync("training/metrics.json"));
assert.equal(
  createHash("sha256")
    .update(readFileSync("app/pair-weights.json"))
    .digest("hex"),
  metrics.sha256,
);
const topicReport = JSON.parse(readFileSync("training/topic-metrics.json"));
assert.equal(
  createHash("sha256")
    .update(readFileSync("app/topic-weights.json"))
    .digest("hex"),
  topicReport.sha256,
);
for (const [asset, info] of [
  ["associations", topicReport.association],
  ["topic-fallback", topicReport.fallback],
]) {
  assert.equal(
    createHash("sha256")
      .update(readFileSync("app/" + asset + ".json"))
      .digest("hex"),
    info.sha256,
  );
}
assert.equal(infer("Arbitrary new title", "Code"), undefined);
assert.equal(rank("Arbitrary new title", "Code"), undefined);
assert.deepEqual(
  rank("Rubber Duck", "Zombie Process"),
  rank("Zombie Process", "Rubber Duck"),
);
const routes = paths(),
  pool = Object.keys(routes).filter((n) => routes[n].length <= 5);
const sample = [];
let previous = 0,
  additionalPrimary = 0;
const newCards = new Set();
let missing = 0,
  answered = 0;
for (const [i, a] of pool.entries())
  for (const b of pool.slice(i)) {
    if (combine(a, b)) continue;
    missing++;
    const original = predict(a, b);
    const wasLocal = original?.confidence >= 0.9;
    const c = infer(a, b);
    if (wasLocal) {
      previous++;
      assert.equal(c, original.name);
    }
    if (!c) continue;
    assert(c !== a && c !== b && (art[c] || extraCards.has(c)));
    assert.equal(infer(b, a), c);
    answered++;
    if (!wasLocal && original?.confidence >= 0.5) additionalPrimary++;
    else if (!wasLocal) {
      newCards.add(c);
      if (routes[a].length <= 4 && routes[b].length <= 4)
        sample.push([a, b, c]);
    }
  }
assert(sample.length > 0);
const expanded = sample.find(([a, b, c]) => a !== b && extraCards.has(c));
assert(expanded);
const [left, right, card] = expanded;
assert.equal(associate(right, left), card);
const next = pool.find((n) => infer(card, n));
assert(next);
assert.equal(infer(card, next), infer(next, card));
const response = await POST(
  new Request("http://localhost/api/craft", {
    method: "POST",
    body: JSON.stringify({ a: left, b: right }),
  }),
);
assert.deepEqual(await response.json(), {
  name: card,
  ...extraCards.get(card),
});
console.log({ expanded, next, result: infer(card, next) });

assert.equal(previous, 2600);
assert(answered > previous);
console.log({
  missing,
  previous,
  answered,
  additional: answered - previous,
  additionalPrimary,
  additionalTopic: answered - previous - additionalPrimary,
  distinctNewPathResults: newCards.size,
});
const [a, b, c] = expanded;
const api = await POST(
  new Request("http://localhost/api/craft", {
    method: "POST",
    body: JSON.stringify({ a, b }),
  }),
);
assert.equal((await api.json()).name, c);
const bundle = await build({
  entryPoints: ["app/pair-model.mjs"],
  write: false,
  bundle: true,
  format: "iife",
  globalName: "model",
  minify: true,
});
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5500);
  let posts = 0;
  await page.route("**/api/first", (r) =>
    r.fulfill({ json: { enabled: false, cerebras: false } }),
  );
  await page.route("**/api/craft", (r) => {
    if (r.request().method() === "POST") {
      posts++;
      return r.abort();
    }
    return r.fulfill({ json: [] });
  });
  await page.goto(process.env.TEST_URL || "http://127.0.0.1:3091", {
    waitUntil: "networkidle",
  });
  assert.equal(
    await page.getByRole("switch", { name: /Cloud recipes/ }).count(),
    0,
  );
  const item = (n) =>
    page.locator(".inventory").getByRole("button", { name: n, exact: true });
  const tap = (n) => item(n).evaluate((el) => el.click());
  for (const pair of [...routes[a], ...routes[b]])
    for (const n of pair.split("|")) await tap(n);
  const times = [];
  for (let i = 0; i < 32; i++) {
    await tap(i % 2 ? a : b);
    const t = await item(i % 2 ? b : a).evaluate(
      (el, result) =>
        new Promise((resolve) => {
          const observer = new MutationObserver(() => {
            if (
              document
                .querySelector(".world .chip:last-child")
                ?.getAttribute("aria-label") === result
            ) {
              observer.disconnect();
              resolve(performance.now() - start);
            }
          });
          observer.observe(document.querySelector(".world"), {
            childList: true,
          });
          const start = performance.now();
          el.click();
          setTimeout(() => resolve(-1), 1500);
        }),
      c,
    );
    assert(t >= 0);
    times.push(t);
  }
  assert.equal(posts, 0);
  const first = times[0];
  times.sort((x, y) => x - y);
  console.log({
    a,
    b,
    c,
    firstToDOM: first,
    medianToDOM: times[16],
    p95ToDOM: times[30],
    posts,
  });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  console.log(
    await page.evaluate((rows) => {
      const times = [];
      for (let i = 0; i < 1100; i++) {
        const [a, b, c] = rows[i % rows.length];
        const start = performance.now();
        const got = window.model.infer(a, b);
        const dt = performance.now() - start;
        if (got !== c) throw Error("Mismatch");
        if (i >= 100) times.push(dt);
      }
      times.sort((a, b) => a - b);
      return {
        samples: times.length,
        medianModel: times[500],
        p95Model: times[950],
        p99Model: times[990],
      };
    }, sample),
  );
} finally {
  await browser.close();
}
