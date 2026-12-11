import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const base = process.env.TEST_BASE_URL || "http://localhost:3100";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

async function verify(viewport, isMobile) {
  const context = await browser.newContext({ viewport, isMobile, hasTouch: isMobile });
  try {
    const page = await context.newPage();
    const hydrationErrors = [];
    page.on("pageerror", (error) => {
      if (error.message.includes("ref is defined but not hydrated")) hydrationErrors.push(error.message);
    });
    const waitForY = (target) => page.waitForFunction((y) => Math.abs(window.scrollY - y) < 4, target);
    await page.goto(base + "/");
    await page.waitForFunction(() => !!history.state?.__portfolioScrollEntry);
    const skip = page.getByRole("button", { name: /skip intro/i });
    if (await skip.isVisible()) await skip.click();

    const caseStudy = page.locator('#work a[href="/work/payecards"]');
    await caseStudy.scrollIntoViewIfNeeded();
    const origin = await page.evaluate(() => window.scrollY);
    assert.ok(origin > 500);
    await caseStudy.click();
    await page.waitForURL("**/work/payecards");
    await waitForY(0);

    await page.evaluate(() => window.scrollTo(0, 350));
    await waitForY(350);
    await page.goBack();
    await page.waitForURL(base + "/");
    await waitForY(origin);

    await page.goForward();
    await page.waitForURL("**/work/payecards");
    await waitForY(350);

    const nextCaseStudy = page.getByRole("navigation", { name: "Next case study" }).getByRole("link");
    const nextPath = await nextCaseStudy.getAttribute("href");
    await nextCaseStudy.scrollIntoViewIfNeeded();
    assert.ok(await page.evaluate(() => window.scrollY) > 500);
    if (isMobile) {
      await nextCaseStudy.tap();
    } else {
      await nextCaseStudy.evaluate((link) => {
        // Start a smooth wheel scroll just before following the link.
        link.dispatchEvent(new WheelEvent("wheel", { deltaY: -600, bubbles: true, cancelable: true }));
        link.click();
      });
    }
    await page.waitForURL(base + nextPath);
    await waitForY(0);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await page.evaluate(() => window.scrollY), 0);

    await page.goBack();
    await page.waitForURL("**/work/payecards");

    const allWork = page.getByRole("link", { name: "All work" });
    if (isMobile) await allWork.tap();
    else await allWork.click();
    await page.waitForURL("**/#work");
    await page.waitForFunction(() => {
      const work = document.getElementById("work");
      if (!work) return false;
      const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const margin = Number.parseFloat(getComputedStyle(work).scrollMarginTop);
      return Math.abs(work.getBoundingClientRect().top - padding - margin) < 5;
    });

    assert.deepEqual(hydrationErrors, []);
    console.log(`Scroll navigation passes at ${viewport.width}×${viewport.height}`);
  } finally {
    await context.close();
  }
}

try {
  await verify({ width: 1440, height: 900 }, false);
  await verify({ width: 390, height: 844 }, true);
} finally {
  await browser.close();
}
