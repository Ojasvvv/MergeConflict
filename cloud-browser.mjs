import { chromium } from "playwright";
import assert from "node:assert/strict";
import { paths } from "./app/game.mjs";
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const p = await browser.newPage({
    viewport: { width: 375, height: 720 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const sent = [],
    errors = [];
  p.on("pageerror", (err) => errors.push(err));
  p.setDefaultTimeout(4500);
  await p.route("**/api/first", (r) =>
    r.fulfill({ json: { enabled: false, cerebras: true } }),
  );
  const recipe = (name) => ({
    name,
    emoji: "🎲",
    description: "It works on my machine.",
  });
  await p.route("**/api/craft", (r) => {
    if (r.request().method() === "GET")
      return r.fulfill({
        json: [{ pair: "Blame|Time", ...recipe("Time Machine") }],
      });
    sent.push(r);
  });
  await p.goto(process.env.TEST_URL || "http://127.0.0.1:3091");
  await p.locator(".world .chip").first().waitFor();
  const item = (n) =>
    p.locator(".inventory").getByRole("button", { name: n, exact: true });
  const play = async (...names) => {
    for (const n of names) await item(n).evaluate((b) => b.click());
  };
  const waitCount = async (n) => {
    for (let i = 0; i < 60 && sent.length < n; i++) await p.waitForTimeout(25);
    assert.equal(sent.length, n);
  };
  for (const pair of paths().Blame) await play(...pair.split("|"));
  await play("Time", "Blame");
  await item("Time Machine").waitFor();
  assert.equal(sent.length, 0);
  await play("Blame", "Logic Gate");
  await waitCount(1);
  await p.locator(".waiting").waitFor();
  await play("Logic Gate", "Blame");
  await play("Blame", "Human");
  await waitCount(2);
  await play("Human", "Electricity");
  await item("Idea").waitFor();
  await p.locator(".hint").tap();
  assert.equal(await p.locator(".marked").count(), 2);
  await p.getByLabel("Search elements").fill("electric");
  await sent[1].fulfill({ json: recipe("Code Review") });
  await p.locator('.world [aria-label="Code Review"]').waitFor();
  await sent[0].fulfill({ json: recipe("Root Cause") });
  await p.locator('.world [aria-label="Root Cause"]').waitFor();
  assert.equal(await p.getByLabel("Search elements").inputValue(), "electric");
  assert.equal(await p.locator(".marked").count(), 2);
  await p.getByLabel("Search elements").fill("");
  await play("Logic Gate", "Blame", "Human", "Blame");
  assert.equal(sent.length, 2);
  await play("Blame", "Electricity");
  await waitCount(3);
  await sent[2].fulfill({ json: { error: "Cloud unavailable" } });
  await p
    .getByRole("alert")
    .getByText(/solo student developer/)
    .waitFor();
  await p.getByRole("button", { name: "Dismiss service notice" }).tap();
  await play("Electricity", "Blame");
  await waitCount(4);
  await sent[3].fulfill({ json: { settled: true } });
  await p.locator(".toast strong svg").waitFor();
  await play("Electricity", "Blame");
  await play("Blame", "Bug");
  await waitCount(5);
  await p.getByTitle("Challenges", { exact: true }).tap();
  await p.locator('[data-goal="Code"]').tap();
  await sent[4].fulfill({ json: recipe("Late reply") }).catch(() => {});
  await p.getByText("5 merges left").waitFor();
  assert.equal(await p.locator(".inventory .chip").count(), 4);
  await p.getByText("End run").tap();
  assert.equal(await item("Late reply").count(), 0);
  await p.reload();
  await item("Code Review").waitFor();
  await item("Root Cause").waitFor();
  await play("Blame", "Logic Gate", "Blame", "Human");
  assert.equal(sent.length, 5);
  await play("Blame", "Bug");
  await waitCount(6);
  await p.getByTitle("More board tools").tap();
  await p.getByText("Clear board", { exact: true }).tap();
  await sent[5].fulfill({ json: recipe("Late reply") }).catch(() => {});
  await p.getByText("Restore starters").waitFor();
  assert.equal(await item("Late reply").count(), 0);
  assert.equal(await p.locator(".recents,.mixing,.waiting").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "Shared snapshot, nonblocking play, deduplication, out-of-order replies, search, hints, error retry, misses, reload, challenge and clear passed.",
  );
} finally {
  await browser.close();
}
