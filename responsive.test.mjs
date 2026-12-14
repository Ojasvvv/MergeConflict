// Replay a long player path without writing to the live recipe or trophy tables.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { key } from "./app/engine.mjs";
import { mkdir } from "node:fs/promises";
const steps = [
  ["Electricity", "Logic", "Logic Gate"],
  ["Logic Gate", "Time", "Clock"],
  ["Clock", "Human", "Alarm"],
  ["Alarm", "Human", "Snooze"],
  ["Clock", "Snooze", "Nap"],
  ["Electricity", "Nap", "Low Battery"],
  ["Human", "Low Battery", "Sleep"],
  ["Low Battery", "Sleep", "Insomnia"],
  ["Insomnia", "Sleep", "Ruined Weekend"],
  ["Ruined Weekend", "Sleep", "Burnout"],
  ["Burnout", "Burnout", "Goat Farmer"],
  ["Goat Farmer", "Time", "Side Project"],
  ["Side Project", "Side Project", "Abandonware"],
  ["Abandonware", "Abandonware", "Lasagna Code"],
  ["Lasagna Code", "Lasagna Code", "Pizza"],
  ["Pizza", "Pizza", "Microservices"],
  ["Electricity", "Microservices", "Data Center"],
  ["Data Center", "Data Center", "Cloud"],
  ["Cloud", "Lasagna Code", "Tech Debt"],
];
const site = "https://example.com/play";
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 788 },
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  let requests = 0;
  await page.route("**/api/**", (route) => {
    const req = route.request();
    if (req.url().endsWith("/api/first") && req.method() === "GET")
      return route.fulfill({ json: { site, enabled: false, cerebras: true } });
    if (req.url().endsWith("/api/craft")) {
      if (req.method() === "GET") return route.fulfill({ json: [] });
      requests++;
      const { a, b } = req.postDataJSON();
      const match = steps.find(([x, y]) => key(a, b) === key(x, y));
      return route.fulfill({
        json: match
          ? { name: match[2], emoji: "✨", settled: true }
          : { error: "Cerebras is cooling down." },
      });
    }
    errors.push("unexpected " + req.method() + " request");
    return route.abort();
  });
  const snapshots = process.env.SNAPSHOTS;
  async function snap(n) {
    if (!snapshots) return;
    await mkdir(snapshots, { recursive: true });
    await page.screenshot({
      path: snapshots + "/" + n + ".png",
      animations: "disabled",
    });
  }
  await page.goto(process.env.TEST_URL || "http://127.0.0.1:3091", {
    waitUntil: "networkidle",
  });
  const title = (name) =>
    page.getByTitle(name, { exact: true }).first().click();
  const card = (name) =>
    page.locator(".inventory").getByRole("button", { name, exact: true });
  const tap = (n) => card(n).evaluate((el) => el.click());
  await card("Human").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await snap("board");
  await title("Dark mode");
  await snap("midnight");
  for (const [a, b, n] of steps) {
    await tap(a);
    await tap(b);
    await card(n).waitFor();
  }
  assert(requests > 0);
  await card("Tech Debt").click({ button: "right" });
  const path = page.locator(".pathBody");
  await path.waitFor();
  assert.equal(await path.locator("li").count(), 19);
  const sizes = [
    [320, 568],
    [360, 640],
    [375, 750],
    [390, 844],
    [430, 932],
    [515, 758],
    [560, 320],
    [640, 360],
    [768, 1024],
    [844, 390],
    [881, 680],
    [1024, 768],
    [1280, 720],
    [1920, 1080],
  ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(55);
    const problems = await page.evaluate(() => {
      const failures = [];
      for (const el of document.querySelectorAll(
        "header,header .brand,.layout aside,.inventory,.bottom,.pathPanel,.pathBody,.pathBody li,.pathFooter,.pathTitle",
      )) {
        const r = el.getBoundingClientRect();
        if (
          r.width &&
          (r.left < -1 ||
            r.right > innerWidth + 1 ||
            (!el.matches(".pathBody li") &&
              (r.bottom > innerHeight + 1 || r.top < -1)) ||
            el.scrollWidth > el.clientWidth + 1)
        )
          failures.push([
            el.className,
            el.scrollWidth - el.clientWidth,
            r.right,
            r.bottom,
          ]);
      }
      const boxes = [
        ...document.querySelectorAll("header .brand,header nav,header .tools"),
      ].map((el) => el.getBoundingClientRect());
      if (
        boxes[0].right > boxes[1].left + 1 ||
        boxes[1].right > boxes[2].left + 1
      )
        failures.push("header overlap");
      if (document.querySelector(".pathBody").clientHeight < 55)
        failures.push("path too short");
      return failures;
    });
    if (problems.length) errors.push({ width, height, problems });
    if (width === 390) await snap("discovery-dark");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await path.evaluate((el) => (el.scrollTop = el.scrollHeight));
  const last = await path.locator("li").last().boundingBox();
  const copy = await page.locator(".pathFooter").boundingBox();
  assert(
    last.y + last.height <= copy.y + 1,
    "Last recipe must scroll fully above the copy button",
  );
  await snap("discovery-end");
  await page.getByRole("button", { name: "Copy path" }).click();
  await page.getByText("Path copied", { exact: true }).waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert(
    copied.includes("Cloud + Lasagna Code → Tech Debt") &&
      copied.includes("Try this game here") &&
      copied.includes(site),
  );
  await title("Close");
  await title("Settings");
  await snap("preferences");
  assert.equal(await page.getByRole("switch").count(), 3);
  await page.getByRole("switch", { name: "Dark mode" }).click();
  await title("Close");
  await card("Tech Debt").click({ button: "right" });
  await snap("discovery");
  await title("Close");
  await title("Challenges");
  await snap("challenges");
  await title("Close");
  await tap("Lasagna Code");
  await tap("Tech Debt");
  await page.locator(".outage").waitFor();
  await snap("outage");
  await page.getByRole("button", { name: "Dismiss service notice" }).click();
  assert.deepEqual(errors, []);
  console.log(
    "19 steps, website copy, settings, outage and",
    sizes.length,
    "screen sizes passed",
  );
} finally {
  await browser.close();
}
