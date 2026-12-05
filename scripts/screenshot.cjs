/* AxiomV visual and layout probe.
 *
 *   node scripts/serve.mjs &
 *   node scripts/screenshot.cjs
 *
 * Needs a Chromium reachable over CDP; set CDP_URL to override the default.
 * Checks every page for horizontal overflow at seven widths, reports console
 * errors, and writes mobile screenshots. Requires puppeteer-core.
 */
const puppeteer = require("puppeteer-core");

const BASE = process.env.BASE || "http://127.0.0.1:8080/";
const CDP = process.env.CDP_URL || "http://127.0.0.1:9333";
const OUT = process.env.SHOT_DIR || ".qa/shots";

const PAGES = [
  "index.html", "learn.html",
  "lesson.html?id=physics-01", "lesson.html?id=physics-02", "lesson.html?id=mathematics-01",
  "papers.html?chapter=physics-01&paper=1&view=paper",
  "papers.html?chapter=physics-01&paper=1&view=key",
  "papers.html?chapter=mathematics-01&paper=5&view=key",
  "progress.html", "about.html", "chapter.html?id=chemistry-01", "404.html",
];
const WIDTHS = [320, 360, 390, 414, 768, 1024, 1280];

(async () => {
  const browser = await puppeteer.connect({ browserURL: CDP, defaultViewport: null });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });

  let overflow = 0;
  for (const width of WIDTHS) {
    for (const path of PAGES) {
      await page.setViewport({ width, height: 800 });
      await page.goto(BASE + path, { waitUntil: "networkidle0" });
      await new Promise((r) => setTimeout(r, 120));
      const m = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        vw: window.innerWidth,
      }));
      if (m.doc > m.vw + 1) {
        console.log(`OVERFLOW ${width}px ${path}: scrollWidth ${m.doc} > viewport ${m.vw}`);
        overflow++;
      }
    }
  }
  console.log(overflow
    ? `${overflow} overflow(s)`
    : `no horizontal overflow on ${PAGES.length} pages x ${WIDTHS.length} widths (${PAGES.length * WIDTHS.length} checks)`);
  console.log(errors.length
    ? "ERRORS: " + [...new Set(errors)].join(" | ")
    : "no console or page errors");

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto(BASE + "lesson.html?id=mathematics-01", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: OUT + "/mobile-lesson.png" });

  await page.close();
  browser.disconnect();
  process.exit(overflow || errors.length ? 1 : 0);
})();
