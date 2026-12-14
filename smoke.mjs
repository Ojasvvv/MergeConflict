import { chromium, firefox } from "playwright";
import assert from "node:assert/strict";
import { paths } from "./app/game.mjs";
const useFirefox = process.env.BROWSER === "firefox";
const browser = useFirefox
  ? await firefox.launch()
  : await chromium.launch({ args: ["--no-sandbox"] });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(4500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  await p.route("**/api/first", (r) =>
    r.fulfill({ json: { enabled: false, cerebras: false } }),
  );
  await p.route("**/api/craft", (r) =>
    r.request().method() === "GET" ? r.fulfill({ json: [] }) : r.abort(),
  );
  await p.goto(process.env.TEST_URL || "http://127.0.0.1:3091");
  const click = async (text) =>
    p.getByRole("button", { name: text, exact: true }).first().click();
  await p
    .locator(".world .chip")
    .first()
    .dragTo(p.locator(".world .chip").nth(1));
  await p
    .locator(".inventory")
    .getByRole("button", { name: "Logic Gate", exact: true })
    .waitFor();
  await p.reload();
  await p
    .locator(".inventory")
    .getByRole("button", { name: "Logic Gate", exact: true })
    .waitFor();
  await click("Challenges");
  await p.getByText("Fake it till you ship it").waitFor();
  assert.equal(await p.getByText("Slang", { exact: true }).count(), 0);
  await click("Memes");
  await p.getByText("Fake it till you ship it").click();
  for (const pair of paths().LARP)
    for (const n of pair.split("|"))
      await p
        .locator(".inventory")
        .getByRole("button", { name: n, exact: true })
        .click();
  await p.getByText("🏆 Challenge cleared!").waitFor();
  assert.equal(await p.locator(".inventory button").count(), 5);
  await click("Discoveries");
  await p.locator("article .row").first().click();
  await p.getByText("Discovery path").waitFor();
  await click("Close");
  await click("Settings");
  await click("Close");
  await p.getByText("Get a hint").click();
  await p.locator(".toast").getByText(/Try /).first().waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Passed drag, reload, slang run, board restore, discovery path, settings and hint",
  );
  const mobile = await browser.newPage({
    viewport: { width: 375, height: 760 },
    hasTouch: true,
    isMobile: !useFirefox,
  });
  await mobile.route("**/api/first", (r) =>
    r.fulfill({ json: { enabled: false, cerebras: false } }),
  );
  await mobile.route("**/api/craft", (r) =>
    r.request().method() === "GET" ? r.fulfill({ json: [] }) : r.abort(),
  );
  await mobile.goto(process.env.TEST_URL || "http://127.0.0.1:3091");
  await mobile.locator(".world .chip").first().waitFor();
  for (const n of [
    "Human",
    "Human",
    "Human",
    "Team",
    "Human",
    "Electricity",
    "Human",
    "Idea",
    "Human",
    "Startup",
  ])
    await mobile
      .locator(".inventory")
      .getByRole("button", { name: n, exact: true })
      .tap();
  await mobile
    .locator(".inventory")
    .getByRole("button", { name: "LARP", exact: true })
    .waitFor();
  console.log("Mobile passed");
  // Firefox used to break the final letter onto a second line beside emoji.
  const routes = paths();
  for (const page of [p, mobile]) {
    for (const name of ["Crash", "Loading"]) {
      for (const pair of routes[name]) {
        for (const ingredient of pair.split("|")) {
          await page
            .locator(".inventory")
            .getByRole("button", { name: ingredient, exact: true })
            .click();
        }
      }
      for (const panel of [".inventory", ".world"]) {
        const label = page
          .locator(panel)
          .getByRole("button", { name, exact: true })
          .first()
          .locator(".label");
        await label.waitFor();
        const lines = await label.evaluate(async (el) => {
          await document.fonts.ready;
          const range = document.createRange();
          range.selectNodeContents(el);
          return range.getClientRects().length;
        });
        assert.equal(lines, 1, name + " wrapped in " + panel);
      }
    }
  }
  console.log("Single-line Crash and Loading labels passed");
} finally {
  await browser.close();
}
