/* Chemistry 1 — Relations and Functions. Five 100-mark papers.
 * Question data lives in ./data/mathematics-02-p<N>.json in section order. */
import fs from "node:fs";
import { buildPapers } from "./_shared.mjs";

const SHAPE = [10, 5, 6, 4, 3, 2];

const chunks = (flat) => {
  const total = SHAPE.reduce((a, b) => a + b, 0);
  if (!Array.isArray(flat) || flat.length !== total) {
    throw new Error(`mathematics-02: expected ${total} questions, found ${flat ? flat.length : 0}`);
  }
  const out = [];
  let i = 0;
  for (const n of SHAPE) { out.push(flat.slice(i, i + n)); i += n; }
  return out;
};

const load = (n) =>
  JSON.parse(fs.readFileSync(new URL(`./data/mathematics-02-p${n}.json`, import.meta.url), "utf8"));

export const papers = buildPapers({
  chapterTitle: "Relations and Functions",
  subject: "Mathematics",
  note: "Show every step of working; marks are awarded for method as well as for the final answer. State domains as sets or intervals, and justify one-one and onto claims algebraically rather than by example. A graph may be sketched wherever it makes the reasoning clearer.",
  instructions: "All questions are compulsory.",
  sections: [1, 2, 3, 4, 5].map((n) => chunks(load(n))),
});
