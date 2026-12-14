import { seed, values } from "./catalog.mjs";
import { chromium } from "playwright";
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { claim } from "./app/api/first/claim.mjs";
import { paths } from "./app/game.mjs";
import assert from "node:assert/strict";

const site = "https://example.com/play";
const db = new PGlite();
await db.exec(await readFile("schema.sql", "utf8"));
await db.query(seed, values);
const browser = await chromium.launch({ args: ["--no-sandbox"] });
const plans = paths();
try {
  for (let index = 0; index < 2; index++) {
    const context = await browser.newContext({
      viewport: index
        ? { width: 390, height: 790 }
        : { width: 1280, height: 820 },
      permissions: ["clipboard-read", "clipboard-write"],
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [],
      requests = [];
    page.setDefaultTimeout(5500);
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      const start = OscillatorNode.prototype.start;
      window.pips = 0;
      OscillatorNode.prototype.start = function (...args) {
        window.pips++;
        return start.apply(this, args);
      };
    });
    // No remote credentials, public data or real posts involved.
    await page.route("**/api/first?claimed", async (route) => {
      const { rows } = await db.query("SELECT element FROM mc_world_firsts");
      await route.fulfill({ json: { claimed: rows.map((r) => r.element) } });
    });
    await page.route("**/api/first", async (route) => {
      if (route.request().method() === "GET")
        return route.fulfill({
          json: { enabled: true, site, cerebras: false },
        });
      const payload = route.request().postDataJSON();
      requests.push(payload.name);
      const result = await claim(
        payload,
        async (sql, values) => (await db.query(sql, values)).rows,
      );
      await route.fulfill({ json: result });
    });
    await page.route("**/api/craft", (r) =>
      r.request().method() === "GET" ? r.fulfill({ json: [] }) : r.abort(),
    );
    await page.goto(process.env.TEST_URL || "http://localhost:3091");
    const btn = (n) =>
      page.getByRole("button", { name: n, exact: true }).first();
    const merge = async (name) => {
      for (const pair of plans[name])
        for (const ingredient of pair.split("|"))
          await page
            .locator(".inventory")
            .getByRole("button", { name: ingredient, exact: true })
            .evaluate((node) => node.click());
    };
    await page.locator(".world .chip").first().waitFor();
    if (!index) {
      const tile = page.locator(".inventory .chip").first();
      const board = page.locator("section");
      await tile.dragTo(board, { targetPosition: { x: 230, y: 100 } });
      assert.equal(await page.evaluate(() => window.pips), 5);
      await page.getByTitle("Mute").click();
      await tile.dragTo(board, { targetPosition: { x: 370, y: 100 } });
      assert.equal(await page.evaluate(() => window.pips), 5);
    }
    await merge("Open Source");
    await page.waitForFunction(
      () =>
        document.querySelector(".firstNotice") ||
        document.body.innerText.includes("Open Source"),
    );
    await page.waitForTimeout(500);
    assert.deepEqual(requests, ["Open Source"]);
    if (index) {
      assert.equal(await page.locator(".firstNotice").count(), 0);
      await context.close();
      continue;
    }
    await page.locator(".firstNotice").waitFor();
    if (process.env.SNAPSHOTS)
      await page.screenshot({
        path: process.env.SNAPSHOTS + "/award-notice.png",
      });
    await btn("Share").click();
    const panel = page.locator(".awardPanel");
    const x = new URL(await panel.getByText("Post on X").getAttribute("href"));
    const gmail = new URL(await panel.getByText("Gmail").getAttribute("href"));
    const text = x.searchParams.get("text");
    assert(
      text.includes("Open Source") &&
        text.includes("Try this game here") &&
        text.includes(site),
    );
    assert.equal(gmail.searchParams.get("body"), text);
    await btn("Copy text").click();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      text,
    );
    await page.setViewportSize({ width: 375, height: 800 });
    if (process.env.SNAPSHOTS)
      await page.screenshot({
        path: process.env.SNAPSHOTS + "/award-panel.png",
      });
    const download = page.waitForEvent("download");
    await btn("Story card").click();
    const card = await download;
    const bytes = await readFile(await card.path());
    assert.equal(bytes.readUInt32BE(16), 1080);
    assert.equal(bytes.readUInt32BE(20), 1920);
    if (process.env.SNAPSHOTS)
      await card.saveAs(process.env.SNAPSHOTS + "/award-story.png");
    await page.reload();
    await page.locator(".world .chip").first().waitFor();
    await btn("Discoveries").click();
    await page
      .locator(".albumLink")
      .filter({ hasText: "World firsts" })
      .click();
    await page.locator(".row").filter({ hasText: "You were first" }).click();
    await panel.waitFor();
    assert.deepEqual(errors, []);
    await context.close();
  }
  console.log(
    "Pickup, drop, mute, Open Source claim, winner-only notice, share links, copy, story PNG and reopen passed.",
  );
} finally {
  await browser.close();
  await db.close();
}
