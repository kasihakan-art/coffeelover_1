// Playwright layout audit: tests 375 / 768 / 1280 px against the preview build.
// Usage: node scripts/audit.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:4173/";
const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1280", width: 1280, height: 800 },
];

mkdirSync("shots", { recursive: true });

const browser = await chromium.launch({ channel: "msedge", headless: true });
const report = [];

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
  page.on("pageerror", (e) => consoleErrors.push(`pageerror: ${e.message}`));

  await page.goto(BASE, { waitUntil: "networkidle" });

  // Trigger all scroll reveals by walking the page
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 800));
  });

  const issues = await page.evaluate(() => {
    const problems = [];

    // 1. Horizontal overflow anywhere in the document
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) {
      const wide = [];
      document.querySelectorAll("*").forEach((el) => {
        if (
          el.scrollWidth > el.clientWidth + 1 &&
          getComputedStyle(el).overflowX !== "auto" &&
          getComputedStyle(el).overflowX !== "scroll"
        ) {
          wide.push(
            `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} ` +
              `(scroll ${el.scrollWidth} > client ${el.clientWidth})`
          );
        }
      });
      problems.push(`Document horizontal overflow. Suspects: ${wide.slice(0, 6).join(" | ")}`);
    }

    // 2. Fixed navbar overlapping section content after anchor scroll
    const nav = document.querySelector("header");
    const navH = nav ? nav.getBoundingClientRect().height : 0;

    // 3. Elements visually overlapping the hero scroll cue
    const cue = document.querySelector('a[aria-label="Scroll to services"]');
    if (cue) {
      const cueBox = cue.getBoundingClientRect();
      const cueVisible = cueBox.height > 0;
      document.querySelectorAll("dl *, dd, dt").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (cueVisible && b.top < cueBox.bottom && b.bottom > cueBox.top && b.left < cueBox.right && b.right > cueBox.left) {
          problems.push(`Scroll cue overlaps stat element: ${el.textContent.trim().slice(0, 30)}`);
        }
      });
    }

    // 4. Text clipped in cards (overflow hidden cutting content) — rough heuristic
    document.querySelectorAll("article, li, p, h1, h2, h3").forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.overflow === "hidden" && el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 0 && cs.display !== "none") {
        problems.push(`Possible clipped text: ${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 40)}" (${el.scrollHeight} > ${el.clientHeight})`);
      }
    });

    // 5. Anchor targets hidden behind navbar
    ["services", "pricing", "faq", "journal", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) problems.push(`Missing anchor target #${id}`);
    });

    // 6. Any element extending beyond viewport width
    const vw = document.documentElement.clientWidth;
    document.querySelectorAll("body *").forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && (b.right > vw + 2 || b.left < -2) && getComputedStyle(el).position !== "fixed") {
        const insideOverflow = el.closest('[aria-hidden="true"]');
        if (!insideOverflow) {
          problems.push(
            `Element beyond viewport: ${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)} left=${Math.round(b.left)} right=${Math.round(b.right)} vw=${vw}`
          );
        }
      }
    });

    return [...new Set(problems)].slice(0, 25);
  });

  // Anchor offset check: click each nav link, ensure section heading isn't under navbar
  const anchorIssues = [];
  for (const id of ["services", "pricing", "faq", "journal", "contact"]) {
    await page.evaluate((i) => {
      const a = document.querySelector(`a[href="#${i}"]`);
      a && a.click();
    }, id);
    await page.waitForTimeout(1600);
    const off = await page.evaluate((i) => {
      const nav = document.querySelector("header");
      const navH = nav ? nav.getBoundingClientRect().height : 0;
      const el = document.getElementById(i);
      const top = el.getBoundingClientRect().top;
      return Math.round(top - navH); // should be >= -4
    }, id);
    if (off < -6) anchorIssues.push(`#${id} sits ${-off}px under the navbar after anchor jump`);
  }

  // Full-page screenshot (reveals already triggered)
  await page.screenshot({ path: `shots/${vp.name}.png`, fullPage: true });
  // Hero viewport shot
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `shots/${vp.name}-hero.png` });

  report.push({
    viewport: vp.name,
    issues,
    anchorIssues,
    consoleErrors,
  });

  await context.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
