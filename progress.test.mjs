import { chromium } from "playwright";
import assert from "node:assert/strict";
import { paths, combine } from "./app/game.mjs";
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const p = await browser.newPage({
    viewport: { width: 375, height: 700 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(3500);
  await p.goto("file://" + process.cwd() + "/Merge Conflict.html");
  await p.locator(".world .chip").first().waitFor();
  const item = (n) =>
    p.locator(".inventory").getByRole("button", { name: n, exact: true });
  const click = (n) => item(n).evaluate((el) => el.click());
  const discovered = new Set(["Electricity", "Logic", "Time", "Human"]);
  const targets = [
    "Productivity",
    "LARP",
    "Bug",
    "Feature",
    "Code",
    "Vibe Coding",
    "AI",
    "Clanker",
  ];
  const routes = paths();
  for (const goal of targets) {
    for (const pair of routes[goal]) {
      const [x, y] = pair.split("|"),
        out = combine(x, y);
      if (discovered.has(out)) continue;
      await click(x);
      assert.equal(await item(y).locator(".spark").count(), 1, pair);
      await click(y);
      await item(out).waitFor();
      discovered.add(out);
      const count = discovered.size - 4;
      if ([3, 7, 12].includes(count))
        assert.match(await p.locator(".toast").innerText(), /Level up/);
    }
    if (goal === "Productivity") {
      await click("Productivity");
      assert.equal(await item("Electricity").locator(".spark").count(), 0);
      await click("Electricity");
      assert.equal(
        await p.locator(".toast strong").innerText(),
        "Merge Conflict",
      );
      assert.equal(await p.locator(".toast strong svg").count(), 1);
    }
  }
  assert(discovered.size >= 16);
  const button = (n) => p.getByRole("button", { name: n, exact: true }).first();
  await button("Challenges").click();
  await p.locator('[data-goal="Code"]').click();
  await click("Logic");
  assert.equal(await p.locator(".spark").count(), 0);
  await click("Time");
  await p.getByText("4 merges left").waitFor();
  await p.reload();
  await p.getByText("4 merges left").waitFor();
  await button("Challenges").click();
  assert.equal(await p.locator("article .endRun").count(), 0);
  await p.locator(".resume").click();
  await p.getByTitle("Restart challenge").click();
  await p.getByText("5 merges left").waitFor();
  await button("End run").click();
  assert.equal(await p.locator(".inventory .chip").count(), discovered.size);
  await p.getByTitle("Settings").click();
  await p.getByRole("switch", { name: "Discovery sparks" }).click();
  await p.getByTitle("Close").click();
  await click("Logic");
  assert.equal(await p.locator(".spark").count(), 0);
  console.log(
    "Verified " +
      (discovered.size - 4) +
      " discoveries, early ranks, sparks, logo, challenge reload, resume, restart and end.",
  );
} finally {
  await browser.close();
}
