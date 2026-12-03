import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import zlib from "node:zlib";
const base = "http://localhost:3100";
const POLY = process.env.POLY || "__none__";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
// 1. JS weight on /
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const js = [];
  p.on("response", async (r) => { if (r.url().endsWith(".js") && !r.url().includes(POLY)) { try { js.push((await r.body())); } catch {} } });
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const raw = js.reduce((a, x) => a + x.length, 0);
  const gz = js.reduce((a, x) => a + zlib.gzipSync(x).length, 0);
  console.log(`JS on / : ${js.length} files, ${(raw/1024).toFixed(1)}KB raw, ${(gz/1024).toFixed(1)}KB gzip`);
  const r = await new AxeBuilder({ page: p }).analyze();
  console.log("axe / motion on, at top:", r.violations.map((v) => v.id + "x" + v.nodes.length).join(", ") || "0 violations");
  await ctx.close();
}
// 2. Mobile menu keyboard path
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const menu = p.getByRole("button", { name: "Menu" });
  await menu.focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(200);
  console.log("menu open:", await p.evaluate(() => document.querySelector("#site-menu").open), "focus:", await p.evaluate(() => document.activeElement?.textContent));
  const seen = new Set();
  for (let i = 0; i < 25; i++) { await p.keyboard.press("Tab"); seen.add(await p.evaluate(() => !!document.activeElement?.closest("#site-menu"))); }
  console.log("focus stayed in menu over 25 tabs:", !seen.has(false));
  await p.screenshot({ path: "/home/claude/portfolio/review/leo/phaseB/menu-390-open.png" });
  await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  console.log("closed:", !(await p.evaluate(() => document.querySelector("#site-menu").open)), "focus restored to:", await p.evaluate(() => document.activeElement?.textContent));
  await ctx.close();
}
// 3. Skip link
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.keyboard.press("Tab");
  console.log("first tab stop:", await p.evaluate(() => document.activeElement?.textContent));
  await ctx.close();
}
await b.close();
