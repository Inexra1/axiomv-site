/* Physics 3 — Work, Energy and Power. Five 100-mark papers, 150 questions.
 *
 * The questions live in ./data/physics-05-p<N>.json as a flat list of
 * [question, solution, marking scheme] triples, in section order. Marks are
 * assigned by position: the first 10 entries are 1 mark, then 5 x 2, 6 x 3,
 * 4 x 5, 3 x 6 and 2 x 12. JSON is used deliberately — it is strict, so a
 * malformed entry fails at parse time instead of silently shifting questions
 * between sections.
 */
import fs from "node:fs";
import { buildPapers } from "./_shared.mjs";

export const SHAPE = [10, 5, 6, 4, 3, 2];

const chunks = (flat, shape) => {
  if (!Array.isArray(flat)) throw new Error("physics-05: paper data is not an array");
  const total = shape.reduce((a, b) => a + b, 0);
  if (flat.length !== total) {
    throw new Error(`physics-05: expected ${total} questions, found ${flat.length}`);
  }
  const out = [];
  let i = 0;
  for (const n of shape) {
    out.push(flat.slice(i, i + n));
    i += n;
  }
  return out;
};

const load = (n) => {
  const file = new URL(`./data/physics-05-p${n}.json`, import.meta.url);
  return JSON.parse(fs.readFileSync(file, "utf8"));
};

export const papers = buildPapers({
  chapterTitle: "Work, Energy and Power",
  subject: "Physics",
  note: "Take g = 9.8 m s⁻² unless a question states otherwise. State which force does the work you are calculating, and give the sign. Use energy methods where the path is curved, and momentum plus energy for collisions.",
  instructions: "All questions are compulsory.",
  sections: [1, 2, 3, 4, 5].map((n) => chunks(load(n), SHAPE)),
});
