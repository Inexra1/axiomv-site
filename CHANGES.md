# CHANGES

A record of what changed on this branch, why, and what is still outstanding.
For the audit that motivated it, see `AUDIT_REPORT.md`. For the status of every
individual requirement, see `COMPLETION_REPORT.md`.

Branch: `arena/ebd63e34-axiomv-site`, based on `7b42d83` of `build/axiomv-platform-foundation`.
Pull request: https://github.com/Inexra1/axiomv-site/pull/2 (draft, against `build/axiomv-complete-remediation`).

---

## 1. Summary

Before this branch, AxiomV was a chapter directory with **one** lesson, a paper
generator that produced blueprints rather than papers, and several claims that
were not true: an "ISC track" with no ISC content, a "V-Series with answer keys"
with no papers, and a progress counter that could display 148%.

After this branch, three chapters have complete lessons and five complete papers
each, and every page states the true position: **3 of 37 chapters are written.**

| | Before | After |
|---|---|---|
| Chapters with a lesson | 1 | 3 |
| Complete five-paper sets | 0 | 3 |
| Papers with answer keys | 0 | 15 |
| Questions with worked solutions | ~0 | 450 |
| Original SVG diagrams | 0 | 11 |
| Worked derivations | 0 | 7 |
| Automated checks | none | 11 content checks + 32 interaction tests + 84 layout checks |
| Pages with shared styling | 1 | 9 |

## 2. What was removed

- **The "ISC track"** — a nav claim with no ISC content behind it.
- **"V-Series with answer keys"** — advertised, never produced.
- **The 148% progress counter** — caused by counting roadmap topics in the denominator while counting every tick in the numerator.
- **Placeholder chapter cards** that looked like content but led nowhere useful.
- **Unverified "complete" badges** on chapters that had only topic lists.

## 3. New engines

### Lesson renderer (`public/lesson.html`)
A single data-driven page renders *any* chapter from `public/data/lessons/<id>.js`.
Supports: introduction, prerequisites, objectives, syllabus note, numbered
teaching sections, bullet and numbered lists, tables, formula blocks, callouts
(note / warning / success), worked examples in the eight-step format, numbered
derivations, original SVG figures, common mistakes, summary, formula sheet,
self-assessment with feedback and explanations, a per-topic checklist, prev/next
navigation, breadcrumbs and printing.

### Paper engine (`public/papers.html`)
Five papers per chapter, each selected by chapter and paper number, with
difficulty tabs and **separate question and answer-key views** so a paper can be
attempted without seeing the answers. Every paper shows its instructions, a
per-section subtotal, a printed marks-verification line, and a marking scheme on
every question.

### Content pipeline (`build/`)
Lessons are authored in a small markup under `build/curriculum/`, compiled to
JSON, and the chapter directory is patched **from the authored source**. This
means the directory cannot advertise a lesson that does not exist.

The builder refuses to emit:
- a paper that is not exactly 100 marks;
- a question without a solution;
- a paper set that is not exactly five papers;
- a figure without a `viewBox`, a `<title>`, a caption, or with an external resource;
- a derivation with fewer than three steps or no closing line.

## 4. Content written

### Physics 1 — Units and Measurements (5,725 words)
Need for measurement, systems of units, SI base and derived units including the
2019 constant-based definitions, prefixes, significant figures, uncertainty
combination (sums, products, quotients, powers), dimensions, dimensional
formulae, and dimensional analysis with four applications and five stated limits.

- 4 diagrams: why a unit is needed, the SI base units, uncertainty intervals, dimensional consistency.
- 2 derivations: error combination for quotients; the pendulum period by dimensions, including the honest caveat that dimensions cannot supply 2π.
- **Syllabus note:** the current NCERT edition has dropped detailed instrument-error treatment, but CBSE 2026–27 still lists *determining the uncertainty in a result*. Uncertainty is taught fully; vernier calipers, screw gauge and least count are marked **supplementary**.

### Physics 2 — Motion in a Straight Line (5,365 words)
Frames of reference, distance vs displacement, average and instantaneous
velocity, the sign of acceleration (with the "negative acceleration is not
always slowing down" trap), uniform and non-uniform acceleration, reading x–t
and v–t graphs, the three equations of motion, free fall including a full
upward-throw analysis, and calculus for motion.

- 3 diagrams: distance vs displacement, what each graph's slope and area mean, the v–t trapezium behind s = ut + ½at².
- 3 derivations: all three equations of motion, step by step by calculus, with the reason for each line.
- **Syllabus note:** relative velocity is included but labelled **supplementary**, because CBSE 2026–27 does not list it as a separate item.

### Mathematics 1 — Sets (5,923 words)
Representation (roster and set-builder), types of sets, subsets and the power
set, intervals in all nine standard forms, universal sets and Venn diagrams,
union / intersection / difference with their algebraic properties, complements
and their properties, De Morgan's laws, and two- and three-set counting.

- 4 diagrams: a labelled two-set Venn diagram, union vs intersection shaded side by side, complement, and De Morgan's two sides drawn identically.
- 2 proofs: De Morgan by double containment; why a set with \(n\) elements has \(2^n\) subsets.
- **Syllabus note:** the current syllabus does not name the power set or the \(2^n\) result, so both are labelled **extension** rather than presented as guaranteed exam content.

### Papers
15 papers, 450 questions, 450 solutions, 450 marking schemes.
Pattern per paper: A 10×1, B 5×2, C 6×3, D 4×5, E 3×6, F 2×12 = **100 marks, 30 questions**.
Levels: Foundation → Easy to moderate → Moderate → Moderate to challenging → Mixed.
This pattern is AxiomV's own and is labelled as such everywhere it appears.

## 5. Pages rebuilt

| Page | Change |
|---|---|
| `index.html` | Honest hero and status line; removes unbacked claims; reads counts from data |
| `learn.html` | Search across titles, keywords *and* topics, with highlighted matches; subject filters; empty state; progress strip |
| `lesson.html` | New — data-driven lesson renderer |
| `papers.html` | New — papers, exam view, answer key, marks verification, print |
| `progress.html` | Counts only published chapters, so the total cannot exceed 100%; confirmed reset; device-only wording |
| `about.html` | New — status table generated from data, the three-level content model, the paper-pattern disclaimer, and an explicit "what AxiomV does not do" |
| `chapter.html` | Breadcrumbs, topic list, roadmap wording that does not imply notes exist |
| `404.html` | New — custom, with skip link and useful links |
| `assets/site.css`, `assets/ax.js` | New shared design system and runtime |

## 6. Defects found and fixed

Each of these was found by testing the result, not by inspection.

1. **`papers.html` crashed on load** — `renderTabs()` read `data.papers` before the fetch resolved. The page rendered nothing.
2. **The answer key rendered in a 34px column** — solution elements were direct children of a two-column grid and landed in the number column.
3. **`lesson.html` had a syntax error** (a stray double quote) that would have trapped the page on "Loading chapter…" forever. The inline-script syntax check now catches this class of bug.
4. **Mobile table of contents overflowed 553px on a 375px screen** — a grid item sized to `min-content`. Fixed with `min-width:0` and `minmax(0,1fr)`, not with a new breakpoint.
5. **`chapter.html` header links overflowed at 320–360px** — replaced with a wrapping nav.
6. **Stray space in the wordmark** ("Axiom V") and a plural-agreement error in the homepage status line.
7. **CSS uppercased formulas.** `text-transform:uppercase` on derivation titles rendered `s = ut + ½at²` as "S = UT + ½AT²" — different symbols, different physics. Titles and example labels now keep their case.
8. **Lesson text ghosted through the sticky header on mobile** at 97% opacity. The header is now opaque, and the mobile nav is a single swipeable row (86px tall at 390px) instead of three wrapped rows.
9. **CI ran the browser tests on Node 20**, where jsdom 31 (which requires ≥22.22.2) installs nothing, so the job failed for a configuration reason rather than a real one. CI now runs Node 22, and job logs that are not retrievable are surfaced as check annotations instead.

## 7. Tests added

`scripts/check-site.mjs` — 11 categories of content check, no dependencies:
links, duplicate ids, page metadata, inline-script syntax, chapter shape, lesson
completeness, figure safety, five papers per set, exact 100 marks, solution
presence, duplicate stems, and status/file consistency.

`scripts/render-tests.cjs` — 32 assertions in jsdom against a real server:
rendering, quiz feedback, storage writes, search hits, empty states, filtering,
paper/key separation, unpublished-chapter handling, no-JS fallback.

`scripts/screenshot.cjs` — 84 layout checks (12 pages × 7 widths) plus console
and page-error capture, against a Chromium over CDP.

`.github/workflows/quality.yml` — runs the content checks, a
**reproducible-build check** (rebuild from source; fail if the committed data
differs), and the interaction suite.

## 8. Deliberate decisions

- **Static, dependency-free front end.** No framework, no bundler, no runtime CDN. `public/` is plain files.
- **Data-driven content.** Adding a chapter is adding two source files and running the builder.
- **Honest status as a load-bearing feature**, not a disclaimer bolted on: the counts on the homepage, directory, progress page and About page all come from `public/data/chapters.js`.
- **No dark mode, no chatbot, no account system** — none were asked for, and each would add surface area to maintain.
- **Only published chapters count towards progress**, so the percentage means something.
- **`localStorage` failures are reported**, not silently swallowed.

## 9. Not done

- 34 chapters have no lesson; 170 papers do not exist. No Chemistry content exists at all.
- Solutions are machine-checked for structure and arithmetic, **not** independently reviewed for correctness by a subject expert.
- No screen-reader, Safari or real-device testing.
- No deployment; `main` untouched; nothing force-pushed.
- The daily quote Worker still needs CORS preflight handling and a KV-failure fallback.
- A Cloudflare "Workers Builds" check runs on this repository via an existing Git integration and currently fails; it was not investigated and **no deploy was performed**.
