// Manual theme toggle must swap screenshots regardless of the OS setting.
import { chromium } from "@playwright/test";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
for (const [os, manual] of [["light", "dark"], ["dark", "light"], ["dark", null], ["light", null]]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: os });
  if (manual) await ctx.addInitScript((t) => localStorage.setItem("theme", t), manual);
  const p = await ctx.newPage();
  await p.goto("http://localhost:3100/", { waitUntil: "networkidle" });
  await p.waitForTimeout(400);
  const src = await p.evaluate(() => {
    const imgs = [...document.querySelectorAll("#top .device-screen img")].filter((i) => i.offsetParent !== null);
    return imgs.map((i) => (i.currentSrc || i.src).split("/").pop());
  });
  console.log(`OS ${os}, manual ${manual ?? "none"} -> visible hero img: ${src.join(", ")}`);
  if (manual) await p.screenshot({ path: `../review/leo/phaseB/theme-os-${os}-manual-${manual}.png` });
  await ctx.close();
}
await b.close();
