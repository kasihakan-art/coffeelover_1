// Capture the mobile contact section (the previously overflowing area)
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await (
  await browser.newContext({ viewport: { width: 375, height: 812 } })
).newPage();

await page.goto("http://localhost:4173/", { waitUntil: "networkidle" });
await page.evaluate(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y < h; y += 400) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 50));
  }
});
await page.waitForTimeout(600);
await page.evaluate(() => {
  const dd = [...document.querySelectorAll("dd")].pop();
  dd.scrollIntoView({ block: "center" });
});
await page.waitForTimeout(500);
await page.screenshot({ path: "shots/mobile-contact.png" });
await browser.close();
console.log("done");
