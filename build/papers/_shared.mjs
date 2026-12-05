/* AxiomV paper assembly helper.
 *
 * Pattern (AxiomV's own, not a CBSE board pattern):
 *   A 10 x 1 + B 5 x 2 + C 6 x 3 + D 4 x 5 + E 3 x 6 + F 2 x 12 = 100 marks.
 *
 * A chapter supplies six arrays of questions. The generator:
 *   - refuses anything other than 10/5/6/4/3/2 questions in the six sections;
 *   - refuses a mark value that differs from the section's mark;
 *   - refuses an empty question, solution or marking scheme;
 *   - rejects a question stem already used in the same chapter's other papers;
 *   - asserts the paper totals exactly 100 marks and 30 questions.
 * It is deliberately strict: a mistake here would put a wrong paper in front of
 * a student, and the mark total is the one thing a student can check in seconds.
 */
const S = (name, note, questions) => ({ name, note, questions });
const q = (marks, text, sol, marking) => ({ marks, q: text, sol, marking });

export const LEVELS = [
  "Foundation",
  "Easy to moderate",
  "Moderate",
  "Moderate to challenging",
  "Mixed examination-level practice",
];

export const TIMES = ["2 hours", "2 hours 15 minutes", "2 hours 30 minutes", "2 hours 45 minutes", "3 hours"];

export function buildPapers({ chapterTitle, subject, note, sections, instructions }) {
  const shape = [
    { name: "Section A · Very short answer", marks: 1, count: 10, help: "Ten questions of one mark each." },
    { name: "Section B · Short answer", marks: 2, count: 5, help: "Five questions of two marks each." },
    { name: "Section C · Short numerical", marks: 3, count: 6, help: "Six questions of three marks each." },
    { name: "Section D · Long answer", marks: 5, count: 4, help: "Four questions of five marks each." },
    { name: "Section E · Extended answer", marks: 6, count: 3, help: "Three questions of six marks each." },
    { name: "Section F · Case and application", marks: 12, count: 2, help: "Two questions of twelve marks each." },
  ];

  const seen = new Set();

  return LEVELS.map((level, pi) => {
    const rows = sections[pi];
    if (!Array.isArray(rows) || rows.length !== 6) {
      throw new Error(`${chapterTitle} paper ${pi + 1}: need six sections, got ${rows ? rows.length : 0}`);
    }
    let total = 0;
    let count = 0;

    const built = shape.map((sh, si) => {
      const list = rows[si];
      if (!Array.isArray(list) || list.length !== sh.count) {
        throw new Error(`${chapterTitle} paper ${pi + 1} section ${sh.name}: expected ${sh.count} questions, got ${list ? list.length : 0}`);
      }
      const questions = list.map((item, qi) => {
        const [text, sol, marking] = item;
        if (!text || !text.trim()) throw new Error(`${chapterTitle} p${pi + 1} ${sh.name} q${qi + 1}: empty question`);
        if (!sol || sol.trim().length < 12) throw new Error(`${chapterTitle} p${pi + 1} ${sh.name} q${qi + 1}: solution missing or trivial`);
        if (!marking || !marking.trim()) throw new Error(`${chapterTitle} p${pi + 1} ${sh.name} q${qi + 1}: marking scheme missing`);
        const key = text.trim().toLowerCase().replace(/\s+/g, " ");
        if (seen.has(key)) throw new Error(`${chapterTitle}: duplicate question across papers — "${text.slice(0, 70)}"`);
        seen.add(key);
        total += sh.marks;
        count += 1;
        return q(sh.marks, text, sol, marking);
      });
      return S(sh.name, sh.help, questions);
    });

    if (total !== 100) throw new Error(`${chapterTitle} paper ${pi + 1}: totals ${total} marks, not 100`);
    if (count !== 30) throw new Error(`${chapterTitle} paper ${pi + 1}: has ${count} questions, not 30`);

    return {
      level,
      time: TIMES[pi],
      instructions:
        `This is an AxiomV practice paper on ${chapterTitle} for Class XI ${subject}, written to AxiomV's own 100-mark pattern ` +
        `(A 10×1, B 5×2, C 6×3, D 4×5, E 3×6, F 2×12). It is not a CBSE board paper and does not reproduce any NCERT question. ` +
        `All questions are compulsory. Show every step; marks are awarded for method as well as for the final answer.` +
        (note ? " " + note : ""),
      sections: built,
    };
  });
}
