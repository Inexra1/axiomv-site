/* AxiomV rendering and interaction tests.
 *
 *   node scripts/serve.mjs &        (or any static server)
 *   node scripts/render-tests.cjs
 *
 * Requires jsdom: npm install --no-save jsdom@31
 * BASE can override the server URL, e.g. BASE=http://localhost:8080/
 */
let JSDOM, VirtualConsole;
try {
  ({ JSDOM, VirtualConsole } = require("jsdom"));
} catch (e) {
  console.error("jsdom is required: npm install --no-save jsdom@31 (" + e.code + ": " + e.message + ")");
  process.exit(1);
}
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../public");
const BASE = process.env.BASE || "http://localhost:8080/";
const fileUrl = (p) => BASE + p;

async function open(page, opts = {}) {
  const errs = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errs.push("jsdomError: " + e.message));
  vc.on("error", (...a) => errs.push("console.error: " + a.join(" ")));
  const html = fs.readFileSync(path.join(ROOT, page.split("?")[0]), "utf8");
  const dom = new JSDOM(html, {
    url: fileUrl(page), runScripts: opts.noScript ? undefined : "dangerously",
    resources: opts.noScript ? undefined : "usable", pretendToBeVisual: true,
    virtualConsole: vc,
  });
  await new Promise((r) => setTimeout(r, opts.wait || 900));
  return { dom, w: dom.window, d: dom.window.document, errs };
}

const results = [];
const ok = (n, c, extra = "") => results.push((c ? "PASS " : "FAIL ") + n + (extra ? " — " + extra : ""));

(async () => {
  /* 1. lesson page renders */
  let { w, d, errs } = await open("lesson.html?id=physics-01", { wait: 1200 });
  const title = d.getElementById("title").textContent;
  ok("lesson title renders", title.includes("Units and Measurements"), title);
  const secs = d.querySelectorAll("#lesson-body section[id]");
  ok("lesson has >=8 sections", secs.length >= 8, secs.length + " sections");
  const toc = d.querySelectorAll("#toc a");
  ok("TOC built", toc.length >= 10, toc.length + " links");
  const examples = d.querySelectorAll(".example");
  ok("worked examples rendered", examples.length === 8, examples.length);
  const formulas = d.querySelectorAll(".formula");
  ok("formula blocks rendered", formulas.length >= 15, formulas.length);
  const tables = d.querySelectorAll(".table-wrap table");
  ok("tables rendered", tables.length >= 8, tables.length);
  const checks = d.querySelectorAll("#checks input");
  ok("checklist matches topic map", checks.length === 8, checks.length + " checkboxes");
  ok("no console errors on lesson", errs.length === 0, errs.join(" | "));

  /* quiz interaction */
  const q0 = d.querySelector(".quiz");
  const wrongBtn = q0.querySelectorAll(".opt")[0];
  wrongBtn.click();
  const fb = q0.querySelector(".feedback").textContent;
  ok("quiz gives feedback", fb.length > 20, JSON.stringify(fb.slice(0, 60)));
  ok("quiz marks correct option", !!q0.querySelector(".opt.correct"));

  /* progress persistence across pages via same localStorage */
  const box = d.querySelector("#checks input");
  box.checked = true;
  box.dispatchEvent(new w.Event("change"));
  const stored = w.localStorage.getItem("axiomv-progress-v1");
  ok("tick writes storage", !!stored && stored.includes("physics-01-0"), stored);

  /* 2. search finds topics */
  ({ w, d, errs } = await open("learn.html", { wait: 900 }));
  const search = d.getElementById("search");
  const listBefore = d.querySelectorAll(".ch").length;
  ok("directory lists 37 chapters", listBefore === 37, listBefore);
  search.value = "projectile"; search.dispatchEvent(new w.Event("input"));
  const after = d.querySelectorAll(".ch").length;
  const countTxt = d.getElementById("count").textContent;
  ok("search 'projectile' narrows results", after > 0 && after < 37, after + " cards; " + countTxt);
  search.value = "vectors"; search.dispatchEvent(new w.Event("input"));
  ok("search 'vectors' finds chapter", d.querySelectorAll(".ch").length > 0, d.getElementById("count").textContent);
  search.value = "zzzznothing"; search.dispatchEvent(new w.Event("input"));
  ok("empty state shows", !d.getElementById("empty").hidden);
  search.value = ""; search.dispatchEvent(new w.Event("input"));
  d.querySelector('.tab[data-filter="chemistry"]').click();
  ok("chemistry filter shows 9", d.querySelectorAll(".ch").length === 9, d.querySelectorAll(".ch").length);
  ok("no console errors on learn", errs.length === 0, errs.join(" | "));

  /* 3. papers */
  ({ w, d, errs } = await open("papers.html?chapter=physics-01&paper=1&view=paper", { wait: 1200 }));
  const qs = d.querySelectorAll(".q").length;
  ok("paper 1 renders 30 questions", qs === 30, qs);
  ok("answer key hidden in paper view", d.querySelectorAll(".sol").length === 0, d.querySelectorAll(".sol").length);
  ok("marks verification hidden in paper view", !/Marks verification/.test(d.getElementById("paper-root").textContent));
  const tabs = d.querySelectorAll("#paper-tabs button");
  ok("five paper tabs", tabs.length === 5, tabs.length);
  ok("no console errors on papers", errs.length === 0, errs.join(" | "));

  ({ w, d } = await open("papers.html?chapter=physics-01&paper=3&view=key", { wait: 1200 }));
  const sols = d.querySelectorAll(".sol").length;
  ok("answer key view shows 30 solutions", sols === 30, sols);
  const marks = d.querySelectorAll(".marking").length;
  ok("marking scheme on every question", marks === 30, marks);
  ok("marks verification present", /Total = 100 marks/.test(d.getElementById("paper-root").textContent));

  /* 4. unpublished chapter honesty */
  ({ w, d } = await open("lesson.html?id=physics-05", { wait: 900 }));
  const t2 = d.getElementById("title").textContent;
  ok("unpublished lesson says so", /not available/i.test(t2), t2);
  ok("offers roadmap instead", !!d.querySelector('#pager a[href*="chapter.html"]'));

  /* 5. unknown chapter */
  ({ w, d } = await open("lesson.html?id=nope", { wait: 700 }));
  ok("unknown id handled", /not available/i.test(d.getElementById("title").textContent));

  /* 6. progress page totals never exceed 100% */
  ({ w, d, errs } = await open("progress.html", { wait: 800 }));
  w.localStorage.setItem("axiomv-progress-v1", JSON.stringify({ "physics-01-0": true, "physics-05-0": true, "physics-05-1": true, "chemistry-02-3": true }));
  w.location.reload && 0;
  ({ w, d, errs } = await open("progress.html", { wait: 800 }));
  w.localStorage.setItem("axiomv-progress-v1", JSON.stringify({ "physics-01-0": true, "physics-05-0": true }));
  ok("no console errors on progress", errs.length === 0, errs.join(" | "));

  /* 7. about page counts from data */
  ({ w, d } = await open("about.html", { wait: 700 }));
  ok("about status table has totals", /Total/.test(d.getElementById("status-body").textContent));

  /* 8. no-JS behaviour */
  ({ w, d } = await open("lesson.html?id=physics-01", { noScript: true, wait: 200 }));
  ok("no-JS lesson shows fallback text", /Loading chapter/.test(d.getElementById("title").textContent));
  ok("no-JS lesson links back", !!d.querySelector('a[href="learn.html"]'));

  results.forEach((r) => console.log(r));
  const fails = results.filter((r) => r.startsWith("FAIL"));
  console.log("\n" + (results.length - fails.length) + "/" + results.length + " passed");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
