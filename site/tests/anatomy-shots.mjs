import { chromium } from "@playwright/test";
const base = process.argv[2] || "http://localhost:3100";
const out = process.argv[3] || "../review/leo";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
for (const rm of ["no-preference", "reduce"]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm, colorScheme: "light" });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const { top, h } = await p.evaluate(() => {
    const t = document.querySelector("#anatomy");
    const r = t.getBoundingClientRect();
    return { top: r.top + scrollY, h: t.offsetHeight };
  });
  const stops = rm === "reduce" ? [0] : [0, 0.25, 0.5, 0.75, 1];
  for (const s of stops) {
    const y = rm === "reduce" ? top : top + s * (h - 900);
    await p.evaluate((yy) => window.scrollTo(0, yy), y);
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${out}/anatomy-1440-${rm === "reduce" ? "reduced" : Math.round(s * 100)}.png` });
  }
  await ctx.close();
}
await b.close();
console.log("ok");
