/* Quick visual probe for one page and viewport.
 *   node scripts/probe-page.cjs "papers.html?chapter=physics-03&paper=1&view=key" out.png [width]
 */
const puppeteer = require("puppeteer-core");
const [, , path = "index.html", out = ".qa/shots/probe.png", width = "1280"] = process.argv;
(async () => {
  const b = await puppeteer.connect({ browserURL: process.env.CDP_URL || "http://127.0.0.1:9333", defaultViewport: null });
  const p = await b.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await p.setViewport({ width: Number(width), height: 1000, deviceScaleFactor: 2 });
  await p.goto((process.env.BASE || "http://127.0.0.1:8080/") + path, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: out });
  console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "no console errors");
  await p.close(); b.disconnect();
})();
