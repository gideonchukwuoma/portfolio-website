// Usage: node tests/shots.mjs [baseUrl] [outDir]
import { chromium } from "@playwright/test";
const base = process.argv[2] || "http://localhost:3100";
const out = process.argv[3] || "../review/leo";
const exe = process.env.CHROME || "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath: exe });
const runs = [
  { name: "home-1440-light", path: "/", w: 1440, h: 900, scheme: "light" },
  { name: "home-1440-dark", path: "/", w: 1440, h: 900, scheme: "dark" },
  { name: "home-390-light", path: "/", w: 390, h: 844, scheme: "light", mobile: true },
  { name: "home-390-dark", path: "/", w: 390, h: 844, scheme: "dark", mobile: true },
  { name: "work-payecards-1440-light", path: "/work/payecards", w: 1440, h: 900, scheme: "light" },
];
for (const r of runs) {
  const ctx = await browser.newContext({
    viewport: { width: r.w, height: r.h },
    colorScheme: r.scheme,
    deviceScaleFactor: 1,
    isMobile: !!r.mobile,
    hasTouch: !!r.mobile,
    reducedMotion: process.env.RM ? "reduce" : "no-preference",
  });
  const page = await ctx.newPage();
  await page.goto(base + r.path, { waitUntil: "networkidle" });
  // Scroll through so reveal-once content is shown, then back to top.
  const H = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += Math.round(r.h * 0.6)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${r.name}-top.png` });
  await page.screenshot({ path: `${out}/${r.name}-full.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
console.log("ok");
