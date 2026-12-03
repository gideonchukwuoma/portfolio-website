import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
const base = process.argv[2] || "http://localhost:3100";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
for (const [path, scheme, w] of [["/", "light", 1440], ["/", "dark", 1440], ["/", "light", 390], ["/work/payecards", "light", 1440]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(base + path, { waitUntil: "networkidle" });
  // reveal everything
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += 600) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(30); }
  await p.waitForTimeout(400);
  const r = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
  console.log(`\n== ${path} ${scheme} ${w}: ${r.violations.length} violations`);
  for (const v of r.violations) {
    console.log(`- [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length})`);
    for (const n of v.nodes.slice(0, 4)) console.log(`    ${n.target.join(" ")} :: ${(n.failureSummary || "").split("\n").slice(1, 2).join(" ").slice(0, 160)}`);
  }
  await ctx.close();
}
await b.close();
