/* AxiomV content builder.
 *
 * Source:  build/curriculum/<chapter-id>.mjs   (lesson, in compact markup)
 *          build/papers/<chapter-id>.mjs       (five papers)
 * Output:  public/data/lessons/<id>.js
 *          public/data/papers/<id>.js
 *          public/data/chapters.js            (topics, status, path, keywords)
 *
 * The markup is deliberately small so lesson text stays readable in source:
 *   ## Heading            h3
 *   #### Heading          h4
 *   - item                bullet list
 *   1. item               numbered steps
 *   = formula             formula block
 *   > callout             info callout
 *   >> callout            warning callout
 *   >>> callout           success callout
 *   | a | b |             table row (first row is the header)
 *   ```ex                 worked example
 *   ```deriv              derivation
 *   ```figure             first line = caption, then inline SVG
 *   ```html               raw HTML (escape hatch; prefer ```figure)
 *   **bold** *italic* `code`
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUB = path.join(ROOT, "public");

const escape = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Inline formatting only. Raw HTML is not accepted here on purpose. */
function inline(text) {
  let s = escape(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return s;
}

function parseFence(kind, raw) {
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  if (kind === "html") return { html: raw.trim() };

  /* ```figure  — first line is the caption, the rest is the SVG.
   * Figures stay structured rather than raw HTML so the renderer controls
   * the wrapper, the caption and the print rules. */
  if (kind === "figure") {
    const nl = raw.indexOf("\n");
    const caption = inline((nl === -1 ? "" : raw.slice(0, nl)).trim());
    const svg = (nl === -1 ? "" : raw.slice(nl + 1)).trim();
    if (!svg.startsWith("<svg")) throw new Error("figure fence needs an <svg> body");
    if (!caption) throw new Error("figure fence needs a caption on its first line");
    return { figure: { caption, svg } };
  }

  if (kind === "ex") {
    const label = lines[0] || "Worked example";
    const out = { label, steps: [] };
    for (const line of lines.slice(1)) {
      const m = line.match(/^([QSA C]):\s*([\s\S]*)$/);
      if (!m) continue;
      const tag = m[1].trim();
      const val = m[2].trim();
      if (tag === "Q") out.given = inline(val);
      else if (tag === "S") out.steps.push(inline(val));
      else if (tag === "A") out.answer = inline(val);
      else if (tag === "C") out.check = inline(val);
    }
    return { example: out };
  }

  if (kind === "deriv") {
    const title = lines[0] || "Derivation";
    const steps = [];
    let after = "";
    for (const line of lines.slice(1)) {
      if (/^A:\s*/.test(line)) after = inline(line.replace(/^A:\s*/, ""));
      else if (/^S:\s*/.test(line)) steps.push(inline(line.replace(/^S:\s*/, "")));
      else if (line) steps.push(inline(line));
    }
    return { derivation: { title, steps, after } };
  }
  if (kind === "table") {
    const rows = lines.filter((l) => l.includes("|")).map((l) =>
      l.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim())));
    return { table: { head: rows[0] || [], rows: rows.slice(1) } };
  }
  return null;
}

/* Figures live in build/figures/<chapter-id>.mjs, keyed by name, so diagrams
 * are original source files rather than blobs inside lesson prose. A body can
 * reference one with a bare {{figure:key}} line. */
function figureRegistry(id) {
  const file = path.join(ROOT, "build", "figures", id + ".mjs");
  if (!fs.existsSync(file)) return {};
  return null; // resolved lazily in main(), which is async
}

/* Derivations live in build/derivations/<chapter-id>.mjs as {title, steps, after}.
 * They are referenced with a bare {{deriv:key}} line. Keeping them out of the
 * lesson body avoids the markup tripping over itself: a derivation is one
 * ordered argument, and the steps are rendered as a numbered list. */
export function expandDerivMarkers(body, registry, chapterId) {
  return body.replace(/^[\t ]*\{\{deriv:([a-z0-9-]+)\}\}[\t ]*$/gm, (_, key) => {
    const d = registry[key];
    if (!d) throw new Error(`${chapterId}: derivation "${key}" is not defined in build/derivations/${chapterId}.mjs`);
    if (!d.steps || d.steps.length < 3) throw new Error(`${chapterId}: derivation "${key}" needs at least 3 steps`);
    if (!d.after) throw new Error(`${chapterId}: derivation "${key}" needs a closing "after" line`);
    const lines = ["```deriv", d.title, ...d.steps.map((x) => "S: " + x), "A: " + d.after, "```"];
    return lines.join("\n");
  });
}

export function expandFigureMarkers(body, registry, chapterId) {
  return body.replace(/^[\t ]*\{\{figure:([a-z0-9-]+)\}\}[\t ]*$/gm, (_, key) => {
    const f = registry[key];
    if (!f) throw new Error(`${chapterId}: figure "${key}" is not defined in build/figures/${chapterId}.mjs`);
    if (!f.svg || !f.svg.trim().startsWith("<svg")) {
      throw new Error(`${chapterId}: figure "${key}" has no <svg> body`);
    }
    if (!f.caption) throw new Error(`${chapterId}: figure "${key}" has no caption`);
    /* Indent-free fence so parseFence receives the caption then the SVG. */
    return "```figure\n" + f.caption.trim() + "\n" + f.svg.trim() + "\n```";
  });
}

/* Parse one section body into the block format lesson.html understands. */
export function parseBody(src) {
  const blocks = [];
  const lines = src.replace(/\r/g, "").split("\n");
  let i = 0;
  let list = null, ordered = null, table = null;

  const flush = () => {
    if (list) { blocks.push({ ul: list }); list = null; }
    if (ordered) { blocks.push({ ol: ordered }); ordered = null; }
    if (table) { blocks.push({ table: { head: table.head, rows: table.rows } }); table = null; }
  };

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (line.startsWith("```")) {
      const kind = line.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { buf.push(lines[i]); i++; }
      i++;
      flush();
      const block = parseFence(kind, buf.join("\n"));
      if (block) blocks.push(block);
      continue;
    }

    if (!line) { flush(); i++; continue; }

    if (line.startsWith("|") && line.endsWith("|")) {
      const cells = line.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      if (list) { blocks.push({ ul: list }); list = null; }
      if (ordered) { blocks.push({ ol: ordered }); ordered = null; }
      if (!table) table = { head: cells, rows: [] };
      else table.rows.push(cells);
      i++;
      continue;
    } else if (table) { blocks.push({ table }); table = null; }

    if (line.startsWith("### ")) { flush(); blocks.push({ h4: inline(line.slice(4)) }); i++; continue; }
    if (line.startsWith("## ")) { flush(); blocks.push({ h: inline(line.slice(3)) }); i++; continue; }
    if (line.startsWith("- ")) {
      if (ordered) { blocks.push({ ol: ordered }); ordered = null; }
      if (!list) list = [];
      list.push(inline(line.slice(2)));
      i++;
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      if (list) { blocks.push({ ul: list }); list = null; }
      if (!ordered) ordered = [];
      ordered.push(inline(line.replace(/^\d+\.\s/, "")));
      i++;
      continue;
    }
    if (line.startsWith("= ")) { flush(); blocks.push({ formula: inline(line.slice(2)) }); i++; continue; }
    if (line.startsWith(">> ")) { flush(); blocks.push({ callout: { tone: "warn", html: inline(line.slice(3)) } }); i++; continue; }
    if (line.startsWith(">>> ")) { flush(); blocks.push({ callout: { tone: "good", html: inline(line.slice(4)) } }); i++; continue; }
    if (line.startsWith("> ")) { flush(); blocks.push({ callout: { tone: "", html: inline(line.slice(2)) } }); i++; continue; }

    flush();
    blocks.push({ p: inline(line) });
    i++;
  }
  flush();
  return blocks;
}

const STOP = new Set(("a an the of and or in on for with to from by as at is are was were be been being this that these those " +
  "it its into their there which what when where how why can could may might should would will shall do does did not no nor " +
  "using use used various simple basic some other more most such than then them they we you your our").split(" "));

function keywords(ch) {
  const words = new Set();
  const push = (s) => String(s || "").toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ").split(/\s+/)
    .forEach((w) => { if (w.length > 2 && !STOP.has(w)) words.add(w); });
  push(ch.title); push(ch.focus || "");
  (ch.lessons || []).forEach(push);
  return [...words].slice(0, 40);
}

async function main() {
  const dir = path.join(ROOT, "build", "curriculum");
  const pdir = path.join(ROOT, "build", "papers");
  const outLessons = path.join(PUB, "data", "lessons");
  const outPapers = path.join(PUB, "data", "papers");
  fs.mkdirSync(outLessons, { recursive: true });
  fs.mkdirSync(outPapers, { recursive: true });

  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort() : [];
  const built = [];

  for (const file of files) {
    const mod = await import(pathToFileURL(path.join(dir, file)).href);
    const ch = mod.chapter || mod.default;
    if (!ch || !ch.id) throw new Error(`${file}: no chapter export`);
    if (!ch.sections || !ch.sections.length) throw new Error(`${ch.id}: no sections`);

    const figFile = path.join(ROOT, "build", "figures", ch.id + ".mjs");
    const registry = fs.existsSync(figFile)
      ? (await import(pathToFileURL(figFile).href)).figures || {}
      : {};
    const dFile = path.join(ROOT, "build", "derivations", ch.id + ".mjs");
    const derivs = fs.existsSync(dFile)
      ? (await import(pathToFileURL(dFile).href)).derivations || {}
      : {};
    for (const sec of ch.sections) {
      if (typeof sec.body === "string") {
        sec.body = expandFigureMarkers(sec.body, registry, ch.id);
        sec.body = expandDerivMarkers(sec.body, derivs, ch.id);
      }
    }

    const lesson = {
      id: ch.id,
      title: ch.title,
      subject: ch.subject,
      intro: ch.intro ? inline(ch.intro) : "",
      why: ch.why ? inline(ch.why) : "",
      prereq: (ch.prereq || []).map(inline),
      objectives: (ch.objectives || []).map(inline),
      syllabusNote: ch.syllabusNote ? inline(ch.syllabusNote) : "",
      readMinutes: ch.readMinutes || 20,
      sections: ch.sections.map((s) => ({
        id: s.id,
        title: s.title,
        blocks: parseBody(s.body)
      })),
      formulas: (ch.formulas || []).map(([expr, meaning]) => ({ expr: inline(expr), meaning: inline(meaning) })),
      mistakes: (ch.mistakes || []).map(inline),
      summary: (ch.summary || []).map(inline),
      quiz: (ch.quiz || []).map((q) => ({
        q: inline(q.q),
        options: q.options.map(inline),
        correct: q.correct,
        why: inline(q.why)
      })),
      excluded: ch.excluded || []
    };

    const words = JSON.stringify(lesson)
      .replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

    fs.writeFileSync(
      path.join(outLessons, ch.id + ".js"),
      "/* AxiomV lesson data. Generated by build/lesson-builder.mjs — edit build/curriculum, not this file. */\n" +
      "window.AXIOMV_LESSONS=window.AXIOMV_LESSONS||{};\nwindow.AXIOMV_LESSONS[" + JSON.stringify(ch.id) + "]=" +
      JSON.stringify(lesson) + ";\n"
    );

    /* Papers */
    const pfile = path.join(pdir, ch.id + ".mjs");
    if (fs.existsSync(pfile)) {
      const pmod = await import(pathToFileURL(pfile).href);
      const papers = pmod.papers;
      if (!Array.isArray(papers) || papers.length !== 5) throw new Error(`${ch.id}: expected 5 papers`);
      papers.forEach((p, pi) => {
        const total = p.sections.reduce((n, s) => n + s.questions.reduce((m, q) => m + q.marks, 0), 0);
        if (total !== 100) throw new Error(`${ch.id} paper ${pi + 1}: totals ${total}, expected 100`);
        p.sections.forEach((s) => s.questions.forEach((q) => {
          if (!q.q || !q.sol) throw new Error(`${ch.id} paper ${pi + 1}: question missing text or solution`);
        }));
      });
      fs.writeFileSync(
        path.join(outPapers, ch.id + ".js"),
        "/* AxiomV practice papers. Generated by build/lesson-builder.mjs. */\n" +
        "window.AXIOMV_PAPERS=window.AXIOMV_PAPERS||{};\nwindow.AXIOMV_PAPERS[" + JSON.stringify(ch.id) + "]=" +
        JSON.stringify({ id: ch.id, papers: papers.map((p) => ({
          level: p.level,
          time: p.time,
          instructions: p.instructions ? inline(p.instructions) : "",
          sections: p.sections.map((s) => ({
            name: s.name,
            note: s.note ? inline(s.note) : "",
            questions: s.questions.map((q) => ({
              q: String(q.q).trim(),
              marks: q.marks,
              sol: String(q.sol).trim(),
              marking: q.marking ? String(q.marking).trim() : ""
            }))
          }))
        })) }) + ";\n"
      );
    }

    built.push({ id: ch.id, title: ch.title, words, hasPapers: fs.existsSync(pfile) });
  }

  /* Patch chapters.js from the authored set. */
  const chaptersPath = path.join(PUB, "data", "chapters.js");
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(chaptersPath, "utf8"), sandbox);
  const chapters = sandbox.window.AXIOMV_CHAPTERS;
  let changed = 0;

  for (const b of built) {
    const c = chapters.find((x) => x.id === b.id);
    if (!c) { console.warn(`! ${b.id} is not in the chapter directory — skipping metadata patch`); continue; }
    const mod = await import(pathToFileURL(path.join(dir, b.id + ".mjs")).href);
    const ch = mod.chapter || mod.default;
    c.path = "lesson.html?id=" + b.id;
    c.status = "notes";
    c.lessons = ch.sections.map((s) => s.topic || s.title);
    c.words = b.words;
    c.hasPapers = b.hasPapers;
    c.keywords = keywords(c);
    changed++;
  }

  const source =
    "/* AxiomV chapter directory. Topics follow the CBSE 2026-27 Class XI syllabi.\n" +
    "   status: \"notes\" = full lesson published, \"roadmap\" = topic map only.\n" +
    "   Generated metadata is maintained by build/lesson-builder.mjs; keep the array valid. */\n" +
    "window.AXIOMV_CHAPTERS=" + JSON.stringify(chapters, null, 1) + ";\n";
  fs.writeFileSync(chaptersPath, source);

  console.log(`Built ${built.length} lesson${built.length === 1 ? "" : "s"}; patched ${changed} directory entries.`);
  built.forEach((b) => console.log(`  ${b.id.padEnd(16)} ${String(b.words).padStart(6)} words  ${b.hasPapers ? "5 papers" : "—"}`));
}

main().catch((e) => { console.error(e.message); process.exit(1); });
