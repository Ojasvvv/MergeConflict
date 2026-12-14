// Browser-only regression checks, with all cloud calls intercepted.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { paths } from "./app/game.mjs";
const routes = paths();
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 375, height: 780 },
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const errors = [],
    posts = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(7000);
  await page.route("**/api/first?claimed", (r) =>
    r.fulfill({ json: { claimed: ["Open Source"] } }),
  );
  await page.route("**/api/first", (r) =>
    r.fulfill({
      json:
        r.request().method() === "GET"
          ? {
              enabled: true,
              site: null,
              cerebras: true,
            }
          : {
              name: r.request().postDataJSON().name,
              winner: r.request().postDataJSON().name === "Open Source",
              earnedAt: new Date().toISOString(),
            },
    }),
  );
  await page.route("**/api/craft", (r) => {
    if (r.request().method() === "GET") return r.fulfill({ json: [] });
    posts.push(r.request().postDataJSON());
    return r.fulfill({
      json:
        posts.length === 1
          ? { error: "Cloud unavailable" }
          : { name: "Trial Result", emoji: "💡", description: "Remove me" },
    });
  });
  const tap = async (n) =>
    page
      .locator(".inventory")
      .getByRole("button", { name: n, exact: true })
      .evaluate((el) => el.click());
  const craft = async (n) => {
    for (const k of routes[n]) for (const item of k.split("|")) await tap(item);
  };
  const button = (n) =>
    page.getByRole("button", { name: n, exact: true }).first();
  const close = () => page.getByTitle("Close", { exact: true }).click();
  await page.goto(process.env.TEST_URL || "http://127.0.0.1:3091");
  await page.locator(".world .chip").first().waitFor();
  await craft("Open Source");
  const toast = page.locator(".firstNotice");
  await toast.waitFor();
  const start = Date.now();
  await page.waitForTimeout(4200);
  assert(await toast.isVisible());
  await toast.waitFor({ state: "hidden", timeout: 1900 });
  console.log("World first visible for", Date.now() - start, "ms");
  await button("Discoveries").click();
  await page.locator(".albumLink").filter({ hasText: "World firsts" }).click();
  await page.locator(".row").filter({ hasText: "You were first" }).click();
  await button("Copy text").click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  assert(
    text.includes("Open Source") &&
      !/localhost|127\.0\.0|undefined|null/.test(text),
  );
  const download = page.waitForEvent("download");
  await button("Story card").click();
  assert((await download).suggestedFilename().endsWith(".png"));
  await close();
  const long = "Reminder App Invoice";
  await craft(long);
  for (const area of [".world", ".inventory"]) {
    const card = page
      .locator(area)
      .getByRole("button", { name: long, exact: true })
      .last();
    await card.waitFor();
    const measure = await card.evaluate(async (el) => {
      await document.fonts.ready;
      const r = document.createRange();
      r.selectNodeContents(el.querySelector(".label"));
      return {
        width: el.offsetWidth,
        lines: r.getClientRects().length,
        overflow: el.scrollWidth - el.clientWidth,
      };
    });
    console.log(area, measure);
    assert.equal(measure.lines, 1);
    assert(measure.overflow <= 1);
    if (process.env.SNAPSHOTS && area === ".world")
      await card.screenshot({ path: process.env.SNAPSHOTS + "/invoice.png" });
  }
  await page.getByTitle("Settings", { exact: true }).tap();
  assert.equal(await page.getByRole("switch").count(), 3);
  assert.equal(await page.locator("#provider").count(), 0);
  assert.equal(await page.getByText(/Cerebras|Groq|local model/i).count(), 0);
  if (process.env.SNAPSHOTS)
    await page.screenshot({ path: process.env.SNAPSHOTS + "/settings.png" });
  await close();
  await craft("Runtime Error");
  await tap("Logic");
  await tap("Runtime Error");
  await page.locator('.inventory [aria-label="Syntax Error"]').waitFor();
  await page
    .getByRole("alert")
    .getByText(/solo student developer/)
    .waitFor();
  await page.getByRole("button", { name: "Dismiss service notice" }).tap();
  await tap("Logic");
  await tap("Runtime Error");
  await page.locator('.inventory [aria-label="Trial Result"]').waitFor();
  assert.equal(posts.length, 2);
  for (const r of posts) assert.deepEqual(Object.keys(r).sort(), ["a", "b"]);
  assert(!(await page.getByText("Remove me").count()));
  await page.reload();
  await page.locator('.inventory [aria-label="Trial Result"]').waitFor();
  await tap("Runtime Error");
  await tap("Logic");
  await page
    .locator('.world .chip:last-child[aria-label="Trial Result"]')
    .waitFor();
  assert.equal(posts.length, 2);
  assert.deepEqual(errors, []);
  console.log(
    "Local sharing, label fit, Cerebras routing, local fallback and saved result passed.",
  );
} finally {
  await browser.close();
}
