import { chromium } from "playwright";
import { paths, goals } from "./app/game.mjs";
import assert from "node:assert/strict";
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(4000);
  // Challenge completions can win real awards even when using only built-in recipes.
  // Keep both offline and TEST_URL runs independent of the shared database.
  await p.route("**/api/**", (route) => {
    const request = route.request();
    if (
      request.method() === "GET" &&
      new URL(request.url()).pathname === "/api/craft"
    )
      return route.fulfill({ json: [] });
    if (
      request.method() === "GET" &&
      new URL(request.url()).pathname === "/api/first"
    )
      return route.fulfill({
        json: { enabled: false, cerebras: false, claimed: [] },
      });
    errors.push("Unexpected API call during challenge playtest");
    return route.abort();
  });
  await p.goto(
    process.env.TEST_URL || "file://" + process.cwd() + "/Merge Conflict.html",
  );
  await p.locator(".world .chip").first().waitFor();
  const title = (t) => p.getByTitle(t, { exact: true }).click();
  await title("Mute");
  await title("Dark mode");
  await title("Your progress");
  await p.locator(".albumLink").click();
  const targets = await p.locator(".set button").allTextContents();
  const routes = paths();
  for (const n of targets) assert(routes[n], n);
  await p.getByText("Developer", { exact: true }).click();
  for (let i = 0; i < routes.Developer.length; i++) {
    await p.locator(".hint").click();
    await p.locator(".marked").first().click();
    await p.locator(".marked").last().click();
  }
  await p
    .locator(".inventory")
    .getByRole("button", { name: "Developer", exact: true })
    .waitFor();
  await title("Arrange cards");
  await p
    .locator(".inventory")
    .getByRole("button", { name: "Developer", exact: true })
    .click({ button: "right" });
  await title("Toggle favorite");
  await title("Close");
  await title("Favorites");
  assert.equal(await p.locator(".inventory button").count(), 1);
  await title("Favorites");
  assert.equal(
    await p.locator("header .coffee").getAttribute("href"),
    "https://www.buymeacoffee.com/ojasvv",
  );
  await p.keyboard.press("/");
  assert(
    await p
      .locator("input")
      .first()
      .evaluate((e) => document.activeElement === e),
  );
  await p.keyboard.press("Escape");
  await title("Clear board");
  await p.keyboard.press("Control+z");
  assert((await p.locator(".world .chip").count()) > 0);
  assert.equal(await p.locator(".buddy").count(), 0);
  console.log(
    "Goals, collection paths, favorites, shortcuts, coffee link and dark mode passed.",
  );
  for (const n of goals.slice(27, 30)) {
    for (const pair of routes[n]) {
      const items = await p
        .locator(".inventory button")
        .evaluateAll((nodes) => nodes.map((n) => n.ariaLabel));
      const [a, b] = pair.split("|");
      if (!items.includes(a) || !items.includes(b)) throw Error(pair);
      for (const input of [a, b])
        await p
          .locator(".inventory")
          .getByRole("button", { name: input, exact: true })
          .evaluate((node) => node.click());
    }
  }
  for (const n of goals) {
    await p.locator("nav").getByText("Challenges").click();
    const goal = p.locator(`[data-goal="${n}"]`);
    await goal.evaluate((node) => node.click());
    assert.equal(await p.locator(".runBar strong").innerText(), "Craft " + n);
    for (const _ of routes[n]) {
      await p.locator(".hint").evaluate((node) => node.click());
      await p
        .locator(".marked")
        .first()
        .evaluate((node) => node.click());
      await p
        .locator(".marked")
        .last()
        .evaluate((node) => node.click());
    }
    await p.getByText("🏆 Challenge cleared!").waitFor();
  }
  console.log("All 42 browser challenge runs won using suggested paths.");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
