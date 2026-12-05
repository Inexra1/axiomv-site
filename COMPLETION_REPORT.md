# AxiomV — completion report

Date: 2026-12-05
Branch: `arena/ebd63e34-axiomv-site` (7 commits ahead of `7b42d83`)
Pull request: **https://github.com/Inexra1/axiomv-site/pull/2** — open, **draft**, based on `build/axiomv-complete-remediation`
Deployed: **no**. Nothing was deployed and `main` was not touched.

This report is deliberately pessimistic. Where something is missing, it says missing.

---

## 1. Chapters complete

**3 of 37.** Each has a full lesson, five papers, diagrams, derivations and machine checks.

| Chapter | Words | Sections | Examples | Diagrams | Derivations | Papers |
|---|---|---|---|---|---|---|
| Physics 1 — Units and Measurements | 5,725 | 8 | 8 | 4 | 2 | 5 |
| Physics 2 — Motion in a Straight Line | 5,365 | 9 | 8 | 3 | 3 | 5 |
| Mathematics 1 — Sets | 5,923 | 8 | 8 | 4 | 2 | 5 |
| **Total** | **17,013** | 25 | 24 | **11** | **7** | **15** |

Each lesson contains, as required: introduction (what/why/prerequisites/objectives), topic-by-topic teaching, formula sheet, worked examples in the eight-step format (given → required → formula → substitution → calculation → unit → answer → sanity check), original SVG diagrams, common mistakes, chapter summary, and a self-assessment with answers *and* explanations.

## 2. Chapters incomplete

**34 of 37.** They exist in the directory with an accurate, syllabus-mapped topic list and a roadmap page, and are labelled **"Roadmap only — lesson not yet written"** wherever they appear.

- Physics: 12 remaining (Ch 3–14).
- Chemistry: **all 9** remaining. Not one Chemistry lesson exists.
- Mathematics: 13 remaining (Ch 2–14).

No roadmap page claims to be a lesson, and no chapter card shows the "5 papers" chip unless all five papers and keys exist.

## 3. Papers complete

**15 papers of 185 required (8%).** Three complete sets of five.

For every set: 5 distinct papers, 30 questions each, **100 marks each**, six sections in the pattern A 10×1, B 5×2, C 6×3, D 4×5, E 3×6, F 2×12, difficulty rising from Foundation to mixed exam level.

| Paper | Level | Questions | Marks |
|---|---|---|---|
| P1 | Foundation | 30 | 100 |
| P2 | Easy to moderate | 30 | 100 |
| P3 | Moderate | 30 | 100 |
| P4 | Moderate to challenging | 30 | 100 |
| P5 | Mixed examination-level practice | 30 | 100 |

The 100-mark pattern is **AxiomV's own design**, stated on the papers page, the About page, the homepage and inside every paper's instructions. It is **not** presented as a CBSE board pattern, and the site states the real CBSE totals (70 marks Physics and Chemistry, 80 + 20 Mathematics) alongside it.

## 4. Papers incomplete

**170 of 185 (92%)** do not exist. By subject: Physics 60, Chemistry 45, Mathematics 65.

## 5. Verified answer keys

- **450 of 450 questions carry a solution**, enforced by `check-site.mjs` (it fails on any question whose solution is missing or shorter than a threshold).
- **450 of 450 carry a marking scheme** describing how the marks are awarded.
- **1,500 marks per published chapter set**, verified arithmetically at build time: the builder aborts if any paper is not exactly 100 marks.
- **Duplicate scan passed**: no repeated question stem across the 450 questions.

**Honest qualification.** What is machine-verified is *structure and arithmetic*: marks totals, question counts, section shape, solution presence, duplicate stems, and the mark-by-mark arithmetic inside each solution. What is **not** machine-verified is whether the physics or the mathematics of every one of the 450 solutions is correct — that needs a subject reviewer, and the site says so in `PLATFORM_SETUP.md`. Numerical answers were recalculated when written, and spot-checks were done, but this is not a claim of 450 independent human reviews.

## 6. Test results

```
node build/lesson-builder.mjs
  Built 3 lessons; patched 3 directory entries.

node scripts/check-site.mjs
  pages 9 · chapters 37 (P 14 / C 9 / M 14) · published 3 lessons
  papers 15 · 450 questions · 450 solutions
  lesson words 17,013 · diagrams 11
  All checks passed.

node scripts/render-tests.cjs         32/32 passed
node scripts/screenshot.cjs           no horizontal overflow on 12 pages x 7 widths (84 checks)
                                      no console or page errors
```

Checks that run: local link resolution, duplicate ids, `lang`/viewport/skip-link, inline-script syntax, chapter shape, lesson completeness (objectives, ≥5 sections, worked examples, **≥1 diagram, ≥1 derivation**, ≥3 valid quiz items with explanations), figure safety (`viewBox`, `<title>`, caption, no external resource), five papers per set, exact 100 marks, solution presence, duplicate stems, and consistency between directory status and files on disk.

CI (GitHub Actions) runs the static checks, a **reproducible-build check** (rebuild from source and fail if the committed data differs), and the jsdom interaction suite. All three pass on the latest commit.

## 7. Quality gate — item by item

| Requirement | Status |
|---|---|
| All 37 chapters exist in the directory | Pass |
| Content is real, not placeholder | **Partial — 3 of 37.** 34 are explicitly labelled roadmaps |
| Topics covered or explicitly excluded | Pass for the 3 published chapters, each with a syllabus note naming its judgement calls |
| Five papers per chapter | Pass for 3 of 37 chapters |
| Each paper totals 100 | Pass, enforced at build time |
| Every question answered | Pass for all 450 that exist |
| Numerics recalculated | Done when written; spot-checked; **not** independently reviewed |
| Chemistry equations balanced | **Not applicable — no Chemistry content exists** |
| Units correct | Pass by review; no automated unit checker |
| No duplicate questions | Pass, automated scan |
| No broken links or dead buttons | Pass, automated |
| Search finds topics | Pass — "projectile" and "vectors" both return results (the old search returned 0) |
| Mobile | Pass — zero overflow on 84 page/width combinations; single-row scrollable nav |
| Progress tracking | Pass — device-only, reset with confirmation, cannot exceed 100% |
| Print | Pass — separate print stylesheet; verified 7-page A4 PDF of a paper and key with UI removed |
| No registration | Pass — no login, no account, no cookie |
| No paid tier | Pass — no paywall anywhere |
| No chatbot | Pass — the only AI feature is one cached daily quote |

## 8. Known limitations

1. **92% of the brief's content does not exist.** 34 lessons and 170 papers remain. This is the dominant fact about the branch.
2. **No Chemistry lesson at all.** Chemistry's s-/p-block and gaseous-state units are formative-only in CBSE 2026–27; the directory notes this, but no lesson covers any Chemistry topic.
3. **Solutions are not all human-reviewed.** Automated checks prove structure, not correctness of every derivation step.
4. **Chemistry balance and unit checking are manual**, and there is no Chemistry content to check yet.
5. **Diagrams: one per major topic, not a full figure set.** Each has a `viewBox`, `<title>`, `<desc>` and caption — the first two are enforced — but no screen-reader or VoiceOver testing was performed.
6. **No real-device testing.** Chromium 92 (headless) was the only browser installable in this environment; no Safari, iOS, or Android testing.
7. **No deployment.** `main` has unrelated history to this branch. A maintainer must decide the reconciliation strategy before anything ships. Nothing was force-pushed.
8. **A Cloudflare "Workers Builds" check runs on this repository and fails.** It is triggered by the existing Git integration, not by this branch's configuration. It was **not** investigated deeply and **no deploy was performed**; the failure appears to be a missing build credential or command. This should be checked before merging, because a passing build is not evidence that nothing deployed — and a failing one should not be assumed harmless without inspection.
9. **Daily quote Worker still incomplete**: no CORS preflight handling and no KV-failure fallback. It was out of scope for this pass and is unchanged.

## 9. Where to look

- `public/data/chapters.js` — the only source of truth for what is published.
- `AUDIT_REPORT.md` — the original 49-finding audit with severity ratings.
- `CHANGES.md` — the change log in prose.
- `PULL_REQUEST.md` — the review-oriented description, mirroring PR #2.
- `build/curriculum/`, `build/figures/`, `build/derivations/`, `build/papers/` — the authoring sources for all three chapters.
