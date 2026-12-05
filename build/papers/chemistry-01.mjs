/* Chemistry 1 — Some Basic Concepts of Chemistry. Five 100-mark papers.
 * Question data lives in ./data/chemistry-01-p<N>.json in section order. */
import fs from "node:fs";
import { buildPapers } from "./_shared.mjs";

const SHAPE = [10, 5, 6, 4, 3, 2];

const chunks = (flat) => {
  const total = SHAPE.reduce((a, b) => a + b, 0);
  if (!Array.isArray(flat) || flat.length !== total) {
    throw new Error(`chemistry-01: expected ${total} questions, found ${flat ? flat.length : 0}`);
  }
  const out = [];
  let i = 0;
  for (const n of SHAPE) { out.push(flat.slice(i, i + n)); i += n; }
  return out;
};

const load = (n) =>
  JSON.parse(fs.readFileSync(new URL(`./data/chemistry-01-p${n}.json`, import.meta.url), "utf8"));

export const papers = buildPapers({
  chapterTitle: "Some Basic Concepts of Chemistry",
  subject: "Chemistry",
  note: "Use H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35.5, K = 39, Ca = 40, Fe = 56, Cu = 63.5, Zn = 65 and Ag = 108 unless a question states otherwise. Take the molar volume of a gas as 22.4 L mol⁻¹ at STP. Show units in every answer.",
  instructions: "All questions are compulsory.",
  sections: [1, 2, 3, 4, 5].map((n) => chunks(load(n))),
});
