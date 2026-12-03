import { chromium } from "@playwright/test";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome" });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
// Never send real submissions: every Formspree request is intercepted and answered locally.
let posted = null;
await p.route("https://formspree.io/**", (r) => { posted = r.request().url(); return r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
await p.goto("http://localhost:3100/#contact", { waitUntil: "networkidle" });
await p.getByRole("button", { name: "Send message" }).click();
console.log("errors:", await p.locator(".form-error").allTextContents());
console.log("focused:", await p.evaluate(() => document.activeElement?.getAttribute("name")));
await p.locator("#contact").screenshot({ path: "/home/claude/portfolio/review/leo/phaseB/contact-form-errors.png" });
await p.locator("#contact form").scrollIntoViewIfNeeded();
await p.getByRole("textbox", { name: "Name" }).fill("Test");
await p.getByRole("textbox", { name: "Email" }).fill("t@example.com");
await p.getByRole("textbox", { name: "Message" }).fill("Hello there, this is a test.");
await p.getByRole("button", { name: "Send message" }).click();
await p.waitForTimeout(300);
await p.waitForTimeout(500); console.log("mocked POST to:", posted); console.log("sent visible:", await p.getByText("Message sent.").isVisible(), "| alert:", await p.locator("[role=alert]").allTextContents());
await b.close();
