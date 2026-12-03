// 1440 viewport capture of the Selected work grid (light + dark), plus 390.
import { chromium } from "@playwright/test";
const out = process.argv[2] || "../review/leo/phaseC";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
for (const [w, h, scheme] of [[1440, 900, "light"], [1440, 900, "dark"], [390, 844, "light"]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, isMobile: w < 500, hasTouch: w < 500 });
  const p = await ctx.newPage();
  await p.goto("http://localhost:3100/", { waitUntil: "networkidle" });
  const grid = p.locator("#work .grid").first();
  await grid.scrollIntoViewIfNeeded();
  await p.evaluate(() => document.querySelectorAll("#work [data-reveal], #work img").forEach((el) => { el.setAttribute("data-shown", ""); el.loading = "eager"; }));
  await p.waitForTimeout(1200);
  await grid.screenshot({ path: `${out}/work-grid-${w}-${scheme}.png` });
  if (w === 1440) {
    const box = await grid.boundingBox();
    await p.evaluate((y) => window.scrollTo(0, y), (await p.evaluate(() => scrollY)) + box.y - 90);
    await p.waitForTimeout(600);
    await p.screenshot({ path: `${out}/work-grid-${w}-${scheme}-viewport.png` });
  }
  await ctx.close();
}
await b.close();
console.log("ok");
