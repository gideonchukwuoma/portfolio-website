// Scroll a real viewport through the pinned anatomy runway in 10% steps and measure how much of each
// frame (below the nav) differs from the page background. A blank frame would be ~0%.
import { chromium } from "@playwright/test";
const out = process.argv[2] || "../review/leo/phaseC";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
const p = await ctx.newPage();
await p.goto("http://localhost:3100/", { waitUntil: "networkidle" });
const { top, h } = await p.evaluate(() => {
  const t = document.querySelector("#anatomy");
  return { top: t.getBoundingClientRect().top + scrollY, h: t.offsetHeight };
});
console.log(`anatomy section: top=${Math.round(top)} height=${h} (runway = height - viewport = ${h - 900})`);
// From the anatomy intro scrolled to the top, through the end of the section, in 10% steps.
for (let s = 0; s <= 10; s++) {
  const y = Math.round(top + (s / 10) * (h - 900));
  await p.evaluate((yy) => window.scrollTo(0, yy), y);
  await p.waitForTimeout(450);
  const buf = await p.screenshot({ clip: { x: 0, y: 80, width: 1440, height: 820 } });
  const stats = await p.evaluate(async (b64) => {
    const img = new Image();
    img.src = "data:image/png;base64," + b64;
    await img.decode();
    const c = new OffscreenCanvas(img.width, img.height);
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, img.width, img.height).data;
    const bg = [0xf4, 0xf5, 0xf7];
    let diff = 0;
    for (let i = 0; i < d.length; i += 16) {
      if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 24) diff++;
    }
    return (diff / (d.length / 16)) * 100;
  }, buf.toString("base64"));
  const tag = `runway-${String(s * 10).padStart(3, "0")}.png`;
  if (s % 2 === 0) await p.screenshot({ path: `${out}/${tag}` });
  console.log(`${String(s * 10).padStart(3)}%  scrollY=${y}  non-background=${stats.toFixed(1)}%`);
}
await b.close();
