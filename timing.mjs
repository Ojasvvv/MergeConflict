import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const files = process.argv.slice(2);
  for (const file of files.length ? files : ["Merge Conflict.html"]) {
    const times = [],
      merges = [];
    for (let i = 0; i < 7; i++) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
        isMobile: true,
        hasTouch: true,
      });
      await page.addInitScript(() => {
        new MutationObserver((_, o) => {
          if (document.querySelector(".world .chip")) {
            window.readyMs = performance.now();
            o.disconnect();
          }
        }).observe(document, { subtree: true, childList: true });
      });
      await page.goto(pathToFileURL(file).href);
      await page.waitForFunction(() => window.readyMs);
      times.push(await page.evaluate(() => window.readyMs));
      const clicks = await page.evaluate(async () => {
        const go = (name) =>
          document
            .querySelector('.inventory button[aria-label="' + name + '"]')
            .click();
        const next = () =>
          new Promise((resolve) => requestAnimationFrame(resolve));
        const times = [];
        for (let i = 0; i < 12; i++) {
          go("Electricity");
          await next();
          const dt = await new Promise((resolve) => {
            let obs = new MutationObserver(() => {
              obs.disconnect();
              resolve(performance.now() - t);
            });
            obs.observe(document.querySelector(".world"), { childList: true });
            const t = performance.now();
            go("Human");
          });
          times.push(dt);
          await next();
        }
        return times;
      });
      merges.push(...clicks);
      await page.close();
    }
    merges.sort((a, b) => a - b);
    times.sort((a, b) => a - b);
    console.log({
      file,
      loads: times.length,
      medianStartupMs: times[3],
      merges: merges.length,
      medianMergeMs: (merges[41] + merges[42]) / 2,
      p95MergeMs: merges[79],
    });
  }
} finally {
  await browser.close();
}
