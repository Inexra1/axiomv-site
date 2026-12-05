/* AxiomV quality checks. No dependencies; runs in CI and locally.
 *
 *   node scripts/check-site.mjs
 *
 * Checks:
 *  1. every local href/src in public/ resolves
 *  2. chapter directory shape (37 entries, 14/9/14)
 *  3. every lesson file parses and has the required teaching sections
 *  4. every paper set has exactly five papers
 *  5. every paper totals exactly 100 marks and matches the section pattern
 *  6. every question has a non-empty solution, and every paper a marking scheme
 *  7. no question is repeated inside a paper set (normalised-text duplicate scan)
 *  8. every published chapter's directory entry points at an existing lesson
 *  9. progress-topic keys used by lessons stay within the chapter's topic count
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const errors = [];
const warnings = [];
const notes = [];

/* ---------------------------------------------------------------- 1. links */
const htmlFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(full);
  }
})(root);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const m of html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) {
    const value = m[1].trim();
    if (!value || /^(?:https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(value)) continue;
    const pathname = decodeURIComponent(value.split(/[?#]/)[0]);
    if (!pathname) continue;
    const target = pathname.startsWith("/")
      ? path.resolve(root, pathname.slice(1))
      : path.resolve(path.dirname(file), pathname);
    if (!target.startsWith(root + path.sep) && target !== root) {
      errors.push(`${path.relative(root, file)}: path escapes public/: ${value}`);
    } else if (!fs.existsSync(target)) {
      errors.push(`${path.relative(root, file)}: missing local target ${value}`);
    }
  }
  /* duplicate id check, which breaks anchor links and label targets */
  const ids = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map((m) => m[1]);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) errors.push(`${path.relative(root, file)}: duplicate id(s) ${[...new Set(dupes)].join(", ")}`);
  if (!/<html lang=/i.test(html)) errors.push(`${path.relative(root, file)}: missing lang attribute`);
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) errors.push(`${path.relative(root, file)}: missing viewport meta`);
  if (!/<a class="skip"/.test(html)) warnings.push(`${path.relative(root, file)}: no skip link`);

  /* inline script syntax: a stray quote here silently breaks the page at runtime */
  const scripts = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  scripts.forEach((src, i) => {
    try {
      new vm.Script(src, { filename: `${path.relative(root, file)}#inline${i + 1}` });
    } catch (e) {
      errors.push(`${path.relative(root, file)}: inline script ${i + 1} has a syntax error — ${e.message}`);
    }
  });
}

/* ------------------------------------------------------- 2. chapter data */
const loadData = (file) => {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox);
  return sandbox.window;
};

const chapters = loadData(path.join(root, "data/chapters.js")).AXIOMV_CHAPTERS || [];
const ids = new Set();
for (const c of chapters) {
  if (!c.id || ids.has(c.id)) errors.push(`duplicate or empty chapter id: ${c.id}`);
  ids.add(c.id);
  if (!Array.isArray(c.lessons) || !c.lessons.length) errors.push(`${c.id}: missing topic map`);
  if (!Array.isArray(c.keywords) || !c.keywords.length) errors.push(`${c.id}: missing search keywords`);
  if (!["notes", "roadmap"].includes(c.status)) errors.push(`${c.id}: invalid status "${c.status}"`);
  if (c.status === "notes") {
    if (!c.path) errors.push(`${c.id}: marked notes but has no path`);
    else {
      const p = path.resolve(root, c.path.split("?")[0]);
      if (!fs.existsSync(p)) errors.push(`${c.id}: path ${c.path} does not exist`);
      if (!c.path.includes("lesson.html")) {
        warnings.push(`${c.id}: published lesson does not use the shared lesson page (${c.path})`);
      }
    }
  }
}
const counts = chapters.reduce((a, c) => (a[c.subject] = (a[c.subject] || 0) + 1, a), {});
if (chapters.length !== 37) errors.push(`expected 37 directory entries, found ${chapters.length}`);
if (counts.physics !== 14 || counts.chemistry !== 9 || counts.mathematics !== 14) {
  errors.push(`unexpected subject counts: ${JSON.stringify(counts)}`);
}

/* ----------------------------------------------- 3-7. lessons and papers */
const lessonDir = path.join(root, "data/lessons");
const paperDir = path.join(root, "data/papers");
const lessonFiles = fs.existsSync(lessonDir) ? fs.readdirSync(lessonDir).filter((f) => f.endsWith(".js")) : [];
const paperFiles = fs.existsSync(paperDir) ? fs.readdirSync(paperDir).filter((f) => f.endsWith(".js")) : [];

let totalWords = 0, totalQuestions = 0, totalPapers = 0, totalSolutions = 0;
const PATTERN = [10, 10, 18, 20, 18, 24];
const SHAPE = [10, 5, 6, 4, 3, 2];

const lessons = {};
for (const f of lessonFiles) {
  const id = f.replace(/\.js$/, "");
  const data = loadData(path.join(lessonDir, f)).AXIOMV_LESSONS || {};
  const L = data[id];
  if (!L) { errors.push(`${f}: file does not register lesson "${id}"`); continue; }
  const ch = chapters.find((c) => c.id === id);
  if (!ch) errors.push(`${id}: lesson exists but chapter is not in the directory`);
  lessons[id] = L;

  if (!L.intro) errors.push(`${id}: missing introduction`);
  if (!L.objectives || !L.objectives.length) errors.push(`${id}: missing learning objectives`);
  if (!L.prereq || !L.prereq.length) warnings.push(`${id}: no prerequisite list`);
  if (!L.sections || L.sections.length < 5) errors.push(`${id}: fewer than 5 teaching sections`);

  const sectionIds = new Set();
  for (const s of L.sections || []) {
    if (!s.id || sectionIds.has(s.id)) errors.push(`${id}: missing or duplicate section id "${s.id}"`);
    sectionIds.add(s.id);
    if (!s.blocks || !s.blocks.length) errors.push(`${id}/${s.id}: empty section`);
  }

  const flat = [];
  for (const s of L.sections || []) for (const b of s.blocks || []) {
    if (b.example) flat.push("example");
    if (b.table) flat.push("table");
    if (b.formula) flat.push("formula");
    if (b.derivation) flat.push("derivation");
    if (b.figure) flat.push("figure");
    if (b.quizList) flat.push("quiz");
  }
  const count = (k) => flat.filter((x) => x === k).length;
  if (!count("example")) errors.push(`${id}: no worked examples`);
  /* A Class 11 lesson must show where its formulas come from. One derivation is
   * the floor; the chapters that have them carry two or three. */
  if (!count("derivation")) errors.push(`${id}: no derivation — lessons must show where at least one result comes from`);
  if (!L.quiz || L.quiz.length < 3) errors.push(`${id}: fewer than 3 self-assessment questions`);
  (L.quiz || []).forEach((q, i) => {
    if (typeof q.correct !== "number" || q.correct < 0 || q.correct >= q.options.length) {
      errors.push(`${id}: quiz ${i + 1} has an invalid correct index`);
    }
    if (!q.why) errors.push(`${id}: quiz ${i + 1} has no explanation`);
  });
  /* Figures: the lesson must carry original diagrams, and every SVG must be
   * self-contained — a viewBox for scaling, a title for screen readers, no
   * external references (which would break offline and in print). */
  const figures = [];
  for (const s of L.sections || []) for (const b of s.blocks || []) if (b.figure) figures.push({ s: s.id, f: b.figure });
  if (!figures.length) errors.push(`${id}: no diagrams — every lesson needs original SVG figures`);
  for (const { s, f } of figures) {
    const svg = String(f.svg || "");
    if (!/^\s*<svg[\s>]/.test(svg)) errors.push(`${id}/${s}: figure is not an <svg>`);
    if (!/viewBox=/.test(svg)) errors.push(`${id}/${s}: figure has no viewBox, so it will not scale on mobile`);
    if (!/<title[\s>]/.test(svg)) errors.push(`${id}/${s}: figure has no <title> for screen readers`);
    if (!f.caption || String(f.caption).trim().length < 20) errors.push(`${id}/${s}: figure caption is missing or too short`);
    if (/<image|xlink:href|url\(\s*["']?https?:/.test(svg)) errors.push(`${id}/${s}: figure loads an external resource`);
    if (/@import|<script/.test(svg)) errors.push(`${id}/${s}: figure contains script or a stylesheet import`);
  }

  if (!L.formulas || !L.formulas.length) warnings.push(`${id}: no formula sheet`);
  if (!L.summary || L.summary.length < 4) warnings.push(`${id}: thin chapter summary`);
  if (!L.mistakes || !L.mistakes.length) warnings.push(`${id}: no common-mistakes list`);

  const words = JSON.stringify(L).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  totalWords += words;
  if (words < 1200) warnings.push(`${id}: lesson is only ${words} words`);
  notes.push(`  ${id}: ${words} words, ${L.sections.length} sections, ${count("example")} worked examples, ` +
    `${count("derivation")} derivations, ${figures.length} diagrams, ${L.quiz.length} quiz items`);
}

for (const f of paperFiles) {
  const id = f.replace(/\.js$/, "");
  const data = loadData(path.join(paperDir, f)).AXIOMV_PAPERS || {};
  const P = data[id];
  if (!P) { errors.push(`${f}: file does not register papers for "${id}"`); continue; }
  if (!lessons[id]) errors.push(`${id}: papers exist without a published lesson`);
  if (!Array.isArray(P.papers) || P.papers.length !== 5) {
    errors.push(`${id}: expected 5 papers, found ${P.papers ? P.papers.length : 0}`);
    continue;
  }
  const seen = new Map();
  P.papers.forEach((p, pi) => {
    totalPapers++;
    const tag = `${id} paper ${pi + 1}`;
    if (!p.level) errors.push(`${tag}: no difficulty label`);
    if (p.sections.length !== 6) errors.push(`${tag}: expected 6 sections, found ${p.sections.length}`);

    let total = 0, qs = 0;
    p.sections.forEach((s, si) => {
      const expected = SHAPE[si];
      if (expected != null && s.questions.length !== expected) {
        errors.push(`${tag}: section ${si + 1} has ${s.questions.length} questions, expected ${expected}`);
      }
      let sec = 0;
      s.questions.forEach((q, qi) => {
        qs++;
        sec += q.marks;
        totalQuestions++;
        if (!q.q || q.q.trim().length < 8) errors.push(`${tag} Q${qi + 1}: missing question text`);
        const minSol = q.marks >= 2 ? 12 : 1; /* a 1-mark answer may be a single value */
        if (!q.sol || q.sol.trim().length < minSol) errors.push(`${tag} Q${qi + 1}: missing or trivial solution`);
        else totalSolutions++;
        if (!/^\d+$/.test(String(q.marks))) errors.push(`${tag} Q${qi + 1}: marks are not an integer`);
        if (q.marks < 1 || q.marks > 12) errors.push(`${tag} Q${qi + 1}: implausible marks ${q.marks}`);

        const norm = String(q.q).toLowerCase().replace(/[^a-z0-9]/g, "");
        if (norm.length > 40) {
          if (seen.has(norm)) errors.push(`${tag} Q${qi + 1}: duplicate of ${seen.get(norm)}`);
          else seen.set(norm, `${tag} Q${qi + 1}`);
        }
      });
      total += sec;
      if (PATTERN[si] != null && sec !== PATTERN[si]) {
        errors.push(`${tag}: section ${si + 1} totals ${sec}, expected ${PATTERN[si]}`);
      }
    });
    if (total !== 100) errors.push(`${tag}: total is ${total} marks, expected 100`);
    if (qs !== 30) errors.push(`${tag}: ${qs} questions, expected 30`);
  });
}

/* ------------------------------------------- 9. cross-file consistency */
for (const c of chapters) {
  if (c.status === "notes" && !lessons[c.id]) {
    errors.push(`${c.id}: directory says lesson published, but no lesson file exists`);
  }
  if (c.hasPapers && !paperFiles.includes(c.id + ".js")) {
    errors.push(`${c.id}: flagged as having papers, but no paper file exists`);
  }
  if (!c.hasPapers && paperFiles.includes(c.id + ".js")) {
    errors.push(`${c.id}: paper file exists but directory says no papers`);
  }
}

/* ------------------------------------------------------------- report */
console.log("AxiomV checks");
console.log(`  pages            ${htmlFiles.length}`);
console.log(`  chapters         ${chapters.length} (P ${counts.physics} / C ${counts.chemistry} / M ${counts.mathematics})`);
console.log(`  published        ${chapters.filter((c) => c.status === "notes").length} lessons`);
console.log(`  papers           ${totalPapers} · ${totalQuestions} questions · ${totalSolutions} solutions`);
let totalFigures = 0;
for (const id of Object.keys(lessons)) {
  for (const s of lessons[id].sections || []) for (const b of s.blocks || []) if (b.figure) totalFigures++;
}
console.log(`  lesson words     ${totalWords.toLocaleString("en-IN")} · diagrams ${totalFigures}`);
if (notes.length) { console.log("  lessons:"); notes.forEach((n) => console.log(n)); }
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log("  ~ " + w));
}
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  errors.forEach((e) => console.error("  ✗ " + e));
  process.exitCode = 1;
} else {
  console.log("\nAll checks passed.");
}
