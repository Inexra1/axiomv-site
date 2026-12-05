/* Chemistry 1 — Structure of Atom. Five 100-mark papers.
 * Question data lives in ./data/chemistry-02-p<N>.json in section order. */
import fs from "node:fs";
import { buildPapers } from "./_shared.mjs";

const SHAPE = [10, 5, 6, 4, 3, 2];

const chunks = (flat) => {
  const total = SHAPE.reduce((a, b) => a + b, 0);
  if (!Array.isArray(flat) || flat.length !== total) {
    throw new Error(`chemistry-02: expected ${total} questions, found ${flat ? flat.length : 0}`);
  }
  const out = [];
  let i = 0;
  for (const n of SHAPE) { out.push(flat.slice(i, i + n)); i += n; }
  return out;
};

const load = (n) =>
  JSON.parse(fs.readFileSync(new URL(`./data/chemistry-02-p${n}.json`, import.meta.url), "utf8"));

export const papers = buildPapers({
  chapterTitle: "Structure of Atom",
  subject: "Chemistry",
  note: "Use h = 6.626 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.602 × 10⁻¹⁹ C, N_A = 6.022 × 10²³ mol⁻¹, R_H = 1.097 × 10⁷ m⁻¹ and the mass of an electron as 9.109 × 10⁻³¹ kg unless a question states otherwise. Give numerical answers to three significant figures.",
  instructions: "All questions are compulsory.",
  sections: [1, 2, 3, 4, 5].map((n) => chunks(load(n))),
});
