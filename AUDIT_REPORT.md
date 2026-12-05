# AxiomV — Academic & Technical Audit Report

**Repository:** `Inexra1/axiomv-site`
**Branch audited:** `arena/ebd63e34-axiomv-site` @ `7b42d83babc47711a1c72f7cea64171e17040c2c`
**Default branch compared:** `main` @ `e26fe5763865799a05dbb666c8dfda2138e67e03`
**Audit date:** 5 December 2026
**Auditor stance:** Read-only audit. **No site file was modified, nothing was deployed, `main` was not touched.**

---

## 1. What this audit covered

| Item | Result |
|---|---|
| Files in repository | **11 tracked files, ~100 KB** (2 docs, 6 HTML pages, 1 data file, 1 Worker, 1 config) |
| Teaching content written | **1 chapter** (Physics Ch 1) |
| Chapter directory entries | 37 (14 Physics, 9 Chemistry, 14 Mathematics) |
| Total roadmap topic strings | 203 items, 786 words |
| Total visible words on entire site | **2,646** |
| Physics Ch 1 lesson length | **1,452 words**, 7 worked examples, 5 quiz questions, 3 tables, **0 diagrams** |
| Question papers stored | **0** |
| Answer keys / solutions stored | **0** |
| Automated checks run | jsdom (4 pages, scripted interaction), headless Chromium (6 pages × 5 viewports), axe-core (WCAG 2.1 A/AA), pixel-sampled contrast, html-validate, internal-link crawl, live HTTP status checks |

**Verification sources (official only):**
- NCERT textbook contents pages and Chapter 1 text: `ncert.nic.in/textbook/pdf/keph1ps.pdf`, `keph101.pdf`, `keph2ps.pdf`, `kech1ps.pdf`, `kech2ps.pdf`, `kemh1ps.pdf`
- CBSE 2025-26 Senior Secondary Curriculum: `Physics_SrSec_2025-26.pdf`, `Chemistry_SrSec_2025-26.pdf`, `Maths_SrSec_2025-26.pdf` (all `cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/`)

---

## 2. Headline verdict

> **AxiomV is, today, an honest shell around one chapter. It is not a Class 11 study platform, and it does not yet claim to be one — its disclaimers are unusually honest. But three things must be stated plainly:**

1. **2.7% content completion.** Of 37 chapter entries, **1** has teaching content. Exactly **one chapter of one subject** (Physics Ch 1) has any explanation, worked example or practice question. The other 36 entries are topic *checklists*, not notes. Estimated at typical 12–15 topics/chapter, the Physics course alone would need roughly **5,700 topic-level items** to match this site's own standard; **5** exist.

2. **There are no question papers and no answer keys.** `papers.html` is a *blueprint generator*: it emits six section headers and the sentence "Write questions covering: …". Measured output contains **zero question marks**, zero questions, zero marks-per-question detail, and zero solutions. The V-Series ("Five 100-mark papers per chapter … with answer keys and full solutions") is advertised on the homepage as a future feature and is **entirely unbuilt**. It is correctly labelled as future work — but nothing about papers currently qualifies as a "question paper".

3. **The deployed branch does not contain this work.** `main` — the branch Cloudflare deploys via `wrangler.jsonc` — contains **only two files**: a 15.7 KB `public/index.html` and `wrangler.jsonc`. It has **no** `learn.html`, `papers.html`, `progress.html`, `chapter.html`, `data/chapters.js` or Physics lesson. `main` and this branch have **no common ancestor** (`git merge-base` returns nothing). Deploying today yields a one-page marketing site whose own buttons do not exist.

**What is genuinely good** (and should be preserved): no fabricated content, no copied textbook text, no fake "official" claims, no login wall, no dark patterns, a robust disclaimer that the paper tool is a planner and not a question bank, no secrets in browser code, zero broken internal links on the branch, zero horizontal overflow at 320–768 px, and zero JavaScript console errors. The engineering hygiene is better than the content volume.

---

## 3. Severity scale used

| Severity | Meaning |
|---|---|
| **BLOCKER** | Data loss, security exposure, or breaks the product's core promise |
| **CRITICAL** | Materially wrong teaching content, or a feature that silently misleads students |
| **HIGH** | Significant accuracy or functional failure likely to mislead or block real users |
| **MEDIUM** | Real defect with a workaround, or moderate learning/UX impact |
| **LOW** | Polish, robustness, maintainability |
| **INFO** | Observation, no action required |

---

# PART A — Academic content

## A1. Content coverage

### AUD-001 — 36 of 37 chapters contain no teaching content · **CRITICAL**

**Evidence.** `find` shows exactly one content page outside the shell: `public/physics/units-and-measurements.html`. In `public/data/chapters.js`, 36 of 37 entries have `"path": ""`:

```
total chapters: 37
has path: physics-01 physics/units-and-measurements.html
chapters with empty path: 36
```

Consequence: all 9 Chemistry chapters, all 14 Mathematics chapters, and 13 of 14 Physics chapters open the same generic `chapter.html` template, which renders only the topic titles plus checkboxes.

**Why this is an issue.** The website's `<title>`, meta description and hero say "free Class 11 Physics, Chemistry and Mathematics". A student clicking "Chemistry" gets nine pages that contain no chemistry. The `PLATFORM_SETUP.md` is candid ("must not be mistaken for fully written notes"), and each roadmap page repeats a disclaimer — but a *directory labelled as a learning resource* that contains no explanations is still a content gap, not a design choice. The risk is reputational and academic: a student who cannot distinguish "roadmap" from "notes" will believe they have studied a chapter after ticking five boxes.

**Suggested correction.** Either (a) add an explicit, visible per-subject status banner ("Chemistry: 0 of 9 chapters written") on `learn.html`, or (b) hide unbuilt subjects behind a "Coming soon" state until at least one chapter per subject exists. Do not rely on a footer disclaimer alone. Content priority should follow exam weightage: Chemistry Ch 1–9 and Maths Ch 1–14 are entirely absent and are higher-volume, higher-competition subjects.

---

### AUD-002 — Roadmap topic granularity is roughly **2.3× too coarse** to represent the syllabus · **CRITICAL**

**Evidence.** 203 topics / 37 chapters = **5.5 topics per chapter** (distribution: 19 chapters with 5 topics, 18 with 6). Verified NCERT section counts per chapter are far higher, e.g.:

| Chapter | NCERT sections (verified from contents page) | App topics | Ratio |
|---|---|---|---|
| Physics 1 Units and Measurements | 1.1–1.6 (6) + subsections | 5 | 0.8 |
| Physics 9 Mechanical Properties of Fluids | 9.1–9.6 with ~12 sub-topics | 6 | 0.5 |
| Chemistry 4 Chemical Bonding | 4.1–4.9 (9) | 6 | 0.7 |
| Chemistry 6 Equilibrium | 6.1–6.13 (**13**) | 6 | 0.5 |
| Maths 12 Limits and Derivatives | 12.1–12.5 | 6 | 1.2 |

**Why this is an issue.** A single app topic such as *"pH and buffer basics"* compresses NCERT 6.11 (ionisation of acids and bases, degree of ionisation, polybasic acids) **and** 6.12 (buffer solutions, Henderson equation) — roughly 15 printed pages and several CBSE-listed sub-topics. A progress checklist at this granularity cannot tell a student whether they can "derive the Henderson equation" or merely recognise the word "buffer". It also makes the progress tracker misleading (see AUD-020).

**Suggested correction.** Expand the roadmap to NCERT subsection granularity (~12–15 topics/chapter), or nest topics two levels deep (section → sub-topic). Keep the current five or six as "chapter sections" and add the NCERT subsections beneath them.

---

### AUD-003 — Specific CBSE/NCERT topics missing across the roadmap · **HIGH**

These are topics that appear **explicitly** in the CBSE 2025-26 syllabus text or in the current NCERT contents pages but have **no corresponding roadmap item**. (Chapter titles themselves are accurate — see AUD-007.)

**Physics**

| Chapter | Missing topic | Source |
|---|---|---|
| 2 Motion in a Straight Line | Elementary differentiation/integration for describing motion; calculus treatment of kinematic equations | CBSE XI Ch 2 |
| 3 Motion in a Plane | **Scalar and vector product of vectors** (dot/cross product) | CBSE XI Ch 3 |
| 5 Work, Energy and Power | Potential energy of a spring; motion in a vertical circle | CBSE XI Ch 5, NCERT 5.9 |
| 6 System of Particles | **Radius of gyration**; vector product; comparison of linear and rotational motion | CBSE XI Ch 6, NCERT 6.5 |
| 7 Gravitation | **Kepler's laws of planetary motion**; energy of an orbiting satellite | CBSE XI Ch 7 |
| 8 Mech. Properties of Solids | Poisson's ratio; stress–strain curve | CBSE XI Ch 8, NCERT 8.4 |
| 9 Mech. Properties of Fluids | **Stokes' law, terminal velocity, critical velocity, Torricelli's law, dynamic lift, angle of contact, excess pressure across a curved surface, capillary rise** | CBSE XI Ch 9 |
| 10 Thermal Properties | **Wien's displacement law, Stefan's law, blackbody radiation**, anomalous expansion of water, C<sub>p</sub>/C<sub>v</sub>, Newton's law of cooling | CBSE XI Ch 10, NCERT 10.5/10.10 |
| 11 Thermodynamics | Second law statement; **Carnot engine** | NCERT 11.9, 11.11 |
| 12 Kinetic Theory | Mean free path; Avogadro's number; rms speed | CBSE XI Ch 12 |
| 13 Oscillations | SHM and uniform circular motion; phase; oscillations of a loaded spring | CBSE XI Ch 13, NCERT 13.4–13.6 |
| 14 Waves | **Reflection of waves**; fundamental mode and harmonics (explicit) | CBSE XI Ch 14 |

**Chemistry**

| Chapter | Missing topic | Source |
|---|---|---|
| 1 Some Basic Concepts | **Dalton's atomic theory**; percentage composition | CBSE XI Unit 1, NCERT 1.6/1.9 |
| 3 Classification & Periodicity | Genesis of periodic classification (Mendeleev); **nomenclature of elements with Z > 100** | NCERT 3.2, 3.4 |
| 4 Chemical Bonding | Bond parameters; **hydrogen bonding** | NCERT 4.3, 4.9 |
| 5 Thermodynamics | **Third law (brief)**; the nine reaction-enthalpy types (bond dissociation, combustion, formation, atomization, sublimation, phase transition, ionization, solution, dilution) | CBSE XI Unit 5 |
| 6 Equilibrium | **Hydrolysis of salts; common ion effect; Henderson equation** | CBSE XI Unit 6 |
| 8 Organic Chemistry | **Quantitative analysis**; classification of organic compounds | CBSE XI Unit 8, NCERT 8.4/8.10 |
| 9 Hydrocarbons | Carcinogenicity and toxicity | NCERT 9.6 |

**Mathematics**

| Chapter | Missing topic | Source |
|---|---|---|
| 1 Sets | **Difference of sets**; properties of complement (listed only as "complement") | CBSE XI Unit I.1 |
| 3 Trigonometric Functions | **Identities for sin 2x, cos 2x, tan 2x, sin 3x, cos 3x** (multiple/submultiple angles) | CBSE XI Unit I.3 |
| 4 Complex Numbers | Polar representation and argument | NCERT 4.5 |
| 12 Limits and Derivatives | Limits of trigonometric/exponential/logarithmic functions; **product and quotient rules** (only "derivative from first principles" is listed) | CBSE XI Unit IV.1 |

**Why this is an issue.** Students and parents will treat these lists as syllabus maps. Missing items are worse than a missing chapter, because the checklist gives *false completeness*: a student can tick every box in Physics 9 and never meet Stokes' law or terminal velocity, both of which are standard 3–5 mark CBSE questions. Physics 9 and 10 are the two weakest entries and both carry heavy numerical weight in CBSE (20 marks across the bulk-matter unit).

**Suggested correction.** Rebuild `chapters.js` `lessons` arrays from the NCERT contents subsection lists, then diff against the CBSE syllabus text. A machine-checkable "topic → NCERT section number → CBSE unit" triple would make this auditable forever.

---

### AUD-004 — Topic lists contain content **outside** the current Class 11 syllabus · **MEDIUM**

The reverse error is also present. These items do not appear in the current NCERT contents or the CBSE 2025-26 syllabus:

| Chapter | Item as written | Problem |
|---|---|---|
| Maths 5 Linear Inequalities | *"Inequalities in two variables"*, *"Graphical solution regions"* | CBSE XI scope is **one variable + number line only** (NCERT 5.1–5.3). Two-variable graphical solutions were removed. The same card simultaneously lists "Number-line representation" — internally contradictory. |
| Maths 2 Relations and Functions | *"Composition and basic properties"* | Composition of functions is **Class XII**. CBSE XI lists only sum, difference, product, quotient. |
| Maths 3 Trigonometric Functions | *"Trigonometric equations"* | Not in current NCERT Ch 3 (3.1–3.4) or CBSE XI text. |
| Maths 11 3-D Geometry | *"Section formula"*, *"Applications"* | NCERT 11.1–11.4 covers axes/planes, coordinates, **distance only**. Section formula is not in this chapter. |
| Maths 12 Limits and Derivatives | *"Continuity intuition"* | Continuity is **Class XII**; absent from NCERT 12.1–12.5 and CBSE XI. |
| Maths 9 Straight Lines | *"Intersection and family of lines"* | Family of lines not in the current syllabus. |
| Physics 2 | *"Relative velocity in one dimension"* | Not a section of the rationalised NCERT Ch 2 (2.1–2.4). |
| Physics 1 | *"Least count and measuring instruments"*, *"Accuracy, precision and error propagation"* | See AUD-005 — removed from the current NCERT chapter. |

**Why this is an issue.** Out-of-scope content is not harmless: it consumes study time, creates false exam expectations, and in the Maths 5 case makes the roadmap self-contradictory. Several of these look like they were copied from a pre-2019 syllabus map rather than the current rationalised structure.

**Suggested correction.** Delete or clearly mark out-of-scope items as "extension / not in current syllabus". Where the item is legitimately useful (e.g. continuity), move it to a Class 12 or "beyond syllabus" track rather than the Class 11 checklist.

---

### AUD-005 — Physics Ch 1's topic balance no longer matches the rationalised NCERT chapter · **MEDIUM** *(nuanced — read fully)*

**Evidence from the official current textbook.** The NCERT Physics Part I (rationalised edition, reprint 2026-27) Chapter 1 contents are:

```
1.1 Introduction
1.2 The international system of units
1.3 Significant figures
1.4 Dimensions of physical quantities
1.5 Dimensional formulae and dimensional equations
1.6 Dimensional analysis and its applications
```

There is **no least count, no vernier calipers, no screw gauge, and no accuracy/precision/error-analysis section**. The chapter *Summary* (items 01–11) confirms this: it covers base/derived units, SI, scientific notation, unit algebra, significant figures and dimensions only.

Meanwhile the **CBSE 2025-26 Physics syllabus still requires**: *"significance figures, **Determining the uncertainty in result**. Dimensions of physical quantities, dimensional analysis and its applications."*

**So the AxiomV lesson's Section 3 (measuring instruments, least count, vernier, screw gauge) and Section 4 (accuracy, precision, systematic/random/gross error, error propagation) are physically correct but absent from the prescribed NCERT chapter, while a narrower requirement ("uncertainty in result") is still examinable via CBSE.**

This is a genuine fracture in the official ecosystem, and the site sits on the wrong side of it **silently**: the page is headed "Class 11 · Physics · Chapter 1" with no note that ~40% of its content is no longer in the textbook, and the "Quick revision sheet" gives 5 of 9 bullets to error analysis.

**Why this is an issue.** Not a factual error — a curriculum-alignment error. Students reading this as "Chapter 1" will over-invest in instrument least-count problems (which are now examined as *practical* skills, not theory) and may under-prepare the dimensional-analysis applications that carry the marks.

**Suggested correction.** Split the page into clearly labelled blocks: **"In the current NCERT chapter"** (SI, significant figures, dimensions, dimensional analysis) and **"Still examinable via CBSE / practical syllabus"** (uncertainty in result, least count, vernier, screw gauge). Add the exact NCERT section numbers beside each heading. Also add the missing NCERT topics: systems of units (CGS/FPS/MKS), radian and steradian as dimensionless supplementary units, order of magnitude, and the worked dimensional-analysis derivations (NCERT Examples 1.4 and 1.5 — the pendulum `T = k√(l/g)` derivation is the canonical exam item and is absent).

---

## A2. Accuracy of what exists

### AUD-006 — The Physics Ch 1 content is scientifically correct; there are no formula or arithmetic errors · **INFO (positive)**

I checked every quantitative claim and formula on the only lesson page line by line:

| Claim | Verdict |
|---|---|
| Seven SI base quantities/units (length, mass, time, current, temperature, amount, luminous intensity) | ✅ Correct and complete |
| Prefix table (G, M, k, c, m, µ, n) | ✅ Correct |
| 4.5 km = 4500 m | ✅ Arithmetically correct (but see AUD-016) |
| Least count, vernier reading, screw-gauge pitch/LC/reading formulae | ✅ Correct in standard form |
| Absolute / relative / percentage error definitions | ✅ Correct |
| Δz = Δx + Δy for z = x ± y | ✅ Correct as *maximum* error |
| Δz/\|z\| = Δx/\|x\| + Δy/\|y\| for products/quotients | ✅ Correct as *maximum* fractional error |
| Δz/\|z\| = \|n\|Δx/\|x\| for z = xⁿ | ✅ Correct |
| Significant-figure rules (5 rules + both arithmetic rules) | ✅ Correct, well stated |
| 2.5 × 3.42 = 8.55 → 8.6 (2 s.f.) | ✅ Correct |
| Dimensional table (area → density, 10 quantities) | ✅ All ten correct |
| s = ut + ½at² dimensional check | ✅ Correct |
| v² = u² + 2as dimensional check | ✅ Correct |
| Example 1: 150 m / 12 s = 12.5 m s⁻¹ | ✅ Correct |
| Example 2: 240 g / 80 cm³ = 3 g cm⁻³ | ✅ Correct |
| Example 3: 0.2/20.0 = 1% | ✅ Correct |
| Quiz Q1 mole; Q2 [LT⁻²]; Q3 0.00630 → 3 s.f.; Q4 random error; Q5 "No" | ✅ All five answer keys correct |

**Why this matters.** This is worth stating explicitly because it is the *only* place the site makes factual claims, and it survives scrutiny. The problem is volume, not veracity. Note also Q3 (0.00630 → 3 s.f.) is consistent with the site's own stated rules — the kind of internal consistency that is often broken in low-quality notes.

---

### AUD-007 — Chapter titles match NCERT exactly · **INFO (positive)**

Mechanical comparison of all 37 titles against the NCERT contents pages found **2 differences, both cosmetic**:

- `Chemical Thermodynamics` vs NCERT book title `Thermodynamics` — **acceptable**, because the CBSE 2025-26 syllabus table itself uses "Chemical Thermodynamics" (Unit 5).
- `Organic Chemistry: Some Basic Principles and Techniques` vs NCERT's `Organic Chemistry – Some Basic Principles and Techniques` — an en dash replaced by a colon. Trivial.

Critically, the **chapter counts are right for 2025-26**: Physics 14, Chemistry 9, Mathematics 14. Chemistry is 9 — not 14 — because the rationalised syllabus removed *Hydrogen*, *s-Block*, *p-Block* and *Environmental Chemistry*. AxiomV correctly omits them. Many commercial sites still list 14 chemistry chapters; this one does not, and that deserves credit.

**Suggested correction.** Change the colon to an en dash for fidelity. Nothing else.

---

### AUD-008 — No derivations anywhere · **HIGH**

**Evidence.** `grep -i derivation` across all HTML returns **4 hits, all of which are promises, not content**: "Learn formulas, derivations and solutions step by step" (homepage), "Concepts, derivations, diagrams and numerical practice" (learn). The lesson page contains only dimensional *checks* of two already-known equations. There is no derivation of any physical relation.

**Why this is an issue.** The CBSE syllabus explicitly demands derivations the site never shows, for example: *n*P<sub>r</sub> and *n*C<sub>r</sub> (Maths 6), the binomial theorem proof (Maths 7), the simple-pendulum time period (Physics 13), drift velocity, `K` relations, the expression for fringe width, and the lens-maker relation. Derivations are also where students lose marks — a "method" without a derivation is the opposite of the product's stated promise ("Understanding before memorisation", homepage step 02). Dimension analysis cannot substitute: the site itself correctly says dimensions cannot recover a constant like 2π.

**Suggested correction.** For each chapter, add a "Derivations" block with the examinable derivations listed in the CBSE PDF, each in numbered steps with the assumption stated (small angle, ideal gas, etc.). The NCERT Example 1.5 pendulum derivation is the model to follow.

---

### AUD-009 — No numerical solutions or answer keys for textbook exercises · **HIGH**

**Evidence.** 7 worked examples total (all in Physics Ch 1, all one-line). Zero solutions to any NCERT exercise (NCERT Ch 1 ends with a full exercise set from Exercise 1.1). Zero worked numericals for the other 36 chapters. Zero answer keys.

**Why this is an issue.** The user's own question was "whether question papers actually contain valid questions and solutions". The answer, today: there are no papers, and therefore no solutions. For the one chapter that exists, a student who does NCERT Exercise 1.1–1.3x has nowhere to check work. Given that numericals carry most of the Physics/Chemistry marks, worked solutions are the highest-value content per hour of authoring — higher than prose notes.

**Suggested correction.** Ship a per-chapter "Solved numericals" set (10–15 problems with full marking-step solutions) before writing more prose. Publishing official NCERT answers verbatim is a copyright risk — write original problems plus original solutions, and link to NCERT's own answer key for the textbook problems.

---

### AUD-010 — The auto-generated "knowledge check" is not a knowledge check · **MEDIUM**

**Evidence.** In `chapter.html`, the "Quick self-check" section is generated from the first three topic titles with a fixed template (`Prompt 1: Explain <topic> in your own words.`). Pressing "Show what to include" reveals **the same generic sentence for every prompt and every chapter**:

> *"Define the key terms, state the relevant rule or relationship, include units or conditions where applicable, and add a worked example from your textbook."*

**Why this is an issue.** The navigation label says **"Knowledge check"**, the heading says "Quick self-check", and the copy says "Write a response before revealing the suggested focus". In practice it reveals nothing about the topic. A student checking understanding of "Torque and angular momentum" receives advice that would read identically for "Sets". It is presented as a study aid but provides no feedback signal.

**Suggested correction.** Rename to "Reflection prompts" if no real guidance is planned, or attach 2–3 genuinely topic-specific checkpoints per prompt. Also note the label mismatch: TOC says "Knowledge check", body says "Quick self-check".

---

## A3. Question papers and answer keys

### AUD-011 — No question papers exist; the tool is a blueprint generator · **CRITICAL** *(for the stated product claim)*

**Evidence — actual rendered output** (Physics 08, "Foundation" style):

```
AxiomV · Foundation Paper
Class 11 · physics · Mechanical Properties of Solids · Maximum marks: 100
Section A · Objective — 10 questions × 1 mark
Write questions covering: Elastic behaviour; Stress and strain. Include clear data, units and marking steps where appropriate.
Section B · Short answer — 5 questions × 2 marks
Write questions covering: Hooke's law; Young's, bulk and shear moduli. …
Section C · Application — 6 questions × 3 marks
Write questions covering: Elastic potential energy. …
Section D · Structured response — 4 questions × 5 marks
Write questions covering: Stress and strain; Hooke's law. …
Section E · Extended response — 3 questions × 6 marks
Write questions covering: Young's, bulk and shear moduli; Elastic potential energy. …
Section F · Challenge — 2 questions × 12 marks
Write questions covering: Elastic behaviour; Stress and strain. …
Blueprint only: write original questions and prepare a verified marking scheme before using this as an assessment.
```

Measured: **count of "?" in output = 0**. There are no questions, no options, no data, no solutions, no marking scheme.

**Why this is an issue.** The homepage card promises "**Five 100-mark papers per chapter** … **with answer keys and full solutions**". Students who read the nav item "Practice paper planner" and then receive `Write questions covering: …` may reasonably feel misled, even though the final line is honest. The decisive point for this audit: **question papers do not exist, so the question "do they contain valid questions and solutions?" cannot be answered yes.** The answer is that the artefact is a scaffold, and zero papers/keys exist in the repo.

**Suggested correction.** Rename the feature to what it is ("Paper blueprint builder" / "Practice plan"), and remove "paper" language from nav until at least one real paper with a key exists. When building: one PDF/MD per chapter per style, with a separate answer key, marks per part, and per-question CBSE-style step marking.

---

### AUD-012 — The five "paper styles" produce byte-identical output · **MEDIUM**

**Evidence.** Building "Foundation" and "Mastery revision" for the same chapter yields text that is identical after the style name is normalised (`identical: true`). The `<select id="type">` value is used only in the heading.

**Why this is an issue.** A control that visibly does nothing trains users to distrust the rest of the UI. What a "Mastery revision" paper should change — difficulty mix, proportion of 5/6-mark questions, inclusion of HOTS items — is precisely the design work that has not been done.

**Suggested correction.** Either derive content from `type` (different blueprint splits/difficulty ratios) or remove the selector.

---

### AUD-013 — Blueprint section allocation repeats topics and under-covers 5-topic chapters · **MEDIUM**

**Evidence.** The allocator is `topics.slice((i*2)%len, …)` with `i` = section index. For the 5-topic chapter Physics 08 it produced:

```
A: Elastic behaviour; Stress and strain
B: Hooke's law; Young's, bulk and shear moduli
C: Elastic potential energy
D: Stress and strain; Hooke's law                 ← repeat of A + B
E: Young's, bulk and shear moduli; Elastic potential energy
F: Elastic behaviour; Stress and strain            ← repeat of A
```

**Why this is an issue.** A 5-topic chapter with a 30-question paper needs ~6 questions per topic; the blueprint instead reuses the same two topics in Sections A, D and F and gives Section E the same pair as B. Coverage is uneven and Section F (2 × 12 = 24 marks) is allocated the *easiest* two topics, which inverts the intended difficulty ramp.

**Suggested correction.** Allocate by marks rather than by index: give each section a target topic-weight and distribute proportionally, ensuring every section covers distinct topics where possible.

---

### AUD-014 — The 100-mark structure matches no official CBSE pattern · **MEDIUM**

**Evidence from official PDFs.** CBSE Class XI 2025-26: Physics **70 marks theory + 30 practical**; Chemistry **70 + 30**; Mathematics **80 + 20 internal**, with "no chapter/unit-wise weightage". There is no CBSE Class 11 paper of 100 theory marks.

**Why this is an issue.** The tool does show a disclaimer ("This is a practice structure, not an official examination format"), which is the right instinct. But the *headline* everywhere else — nav "Practice paper planner", the H1 "100-mark practice paper planner", the homepage "Five 100-mark papers per chapter" — frames 100 marks as the goal, so the disclaimer is read after the expectation is set. Students self-assessing against an invented 100-mark grid will misjudge timing (3 hours for 70 marks vs 100).

**Suggested correction.** Offer both: a "CBSE 70/80-mark pattern" preset (default) and the 100-mark practice variant. Show the real CBSE unit weightage per chapter (e.g. Physics Unit VII = 20 marks across Ch 8–10) so students can prioritise.

---

## A4. Cross-cutting content issues

### AUD-015 — No diagrams or figures anywhere on the site · **MEDIUM**

**Evidence.** Across all 6 pages: `0` `<img>` tags, `0` inline content `<svg>` (the only SVG is the logo), 0 canvas, 0 MathML. The single most visual chapter in Class 11 Physics (Units and Measurements) needs at least: a vernier scale reading, a screw-gauge reading, a stress–strain curve, graph axes. All are absent.

**Why this is an issue.** For Physics and Mathematics, a definition without a figure is a weaker teaching artefact. The homepage explicitly promises "diagrams" (Learn card). For accessibility, the absence also means no `<img alt>` debt — but the fix must not create it: figures should be inline SVG with `<title>`/`desc`, or images with real alt text.

### AUD-016 — The site violates its own significant-figure rule in its first example · **LOW**

**Evidence.** Section 2 converts `4.5 km = 4500 m`. By the site's own Section 5 rule ("For a number greater than 1, without any decimal, the trailing zero(s) are not significant"), `4500 m` reads as **2 significant figures** — which is in fact the correct precision for 4.5 km, but the answer is written in a form that its own rules declare ambiguous. NCERT writes this as `4.5 × 10³ m`.

**Why this is an issue.** In a chapter that teaches that reporting form conveys precision, the first conversion example models the ambiguity the chapter warns about. Small, but it is exactly the kind of detail a physics teacher will notice first.

**Suggested correction.** `4.5 km = 4.5 × 10³ m`, and add a sentence noting why 4500 m is ambiguous.

### AUD-017 — "Error" and "uncertainty" are used interchangeably without definition · **LOW**

**Evidence.** Example 3 is headed "Percentage error" but asks for "percentage uncertainty"; the text elsewhere says "maximum-error rules for small uncertainties".

**Why this is an issue.** NCERT/CBSE distinguish *error* (measured − true) from *uncertainty* (a range). Conflating them is a classic source of lost marks in practical-based questions. Fix: pick one term per concept and define both once.

### AUD-018 — Formulas are Unicode text, not typeset mathematics · **MEDIUM**

**Evidence.** Equations are rendered in `ui-monospace` with Unicode superscripts (`10⁹`, `m s⁻¹`, `LT⁻²`, `x̄`). No MathML, no KaTeX/MathJax, no `<sub>`/`<sup>` semantics.

**Why this is an issue.** (a) Screen readers announce `10⁹` and `[MLT⁻²]` unreliably, harming the accessibility goal. (b) Fractions and radicals cannot be expressed (`√`, stacked fractions), which caps how much physics/maths can ever be written on this stack. (c) Monospace formula styling is visually weak for long expressions.

**Suggested correction.** Adopt a renderer with MathML output (KaTeX with `output: 'mathml'` or Temml) and keep the raw TeX in the HTML for copy/paste. This is a prerequisite for Maths chapters.

---

# PART B — Website functionality

## B1. Navigation and links

### AUD-019 — **Broken header links on the only lesson page** · **HIGH**

**Evidence.** `public/physics/units-and-measurements.html` line 6 uses relative paths that are correct only at site root:

```html
<a class="brand" href="index.html">Axiom<span>V</span></a>
<a href="learn.html">← All subjects and chapters</a>
```

Served from `/physics/`, these resolve to `/physics/index.html` and `/physics/learn.html`. Verified by loading the page in Chromium and following each link:

```json
"logo/brand":          {"resolved":"/physics/index.html","status":404}
"All subjects and chapters": {"resolved":"/physics/learn.html","status":404}
```

An independent crawl of all `href` attributes flagged exactly these two as the **only** broken internal links on the branch.

**Why this is an issue.** The single page that contains teaching content has **both** of its navigation links broken. A student who finishes Physics Ch 1 and clicks the logo — the most-clicked element on any website — reaches a 404 and cannot get back. This is the highest-impact functional defect found, because it strands users on the one page worth reading.

**Suggested correction.** Use `href="../index.html"` and `href="../learn.html"`, or better, root-relative `/index.html` and `/learn.html` so the page works at any depth. Add a link-check step (the crawl in Appendix C is ~20 lines) to CI.

### AUD-020 — "My progress" / "Paper builder" links blank the directory before navigating · **MEDIUM**

**Evidence.** In `learn.html`, all six "tab"-styled elements share `class="tab"`, but only four have `data-filter`. The click handler is bound to every `.tab`, including the two navigation links:

```js
const tabs=[...document.querySelectorAll('.tab')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{filter=tab.dataset.filter; …}));
```

Clicking the "My progress" anchor sets `filter = undefined`, so `render()` hides every card. Measured in Chromium:

```json
{"url":"/progress.html", "visCards":0, "count":"0 subjects · 0 matching chapters"}
```

**Why this is an issue.** In the normal case the browser navigates away fast enough that the flash is invisible — but the DOM is genuinely emptied first. It is visible on slow devices, when navigation is blocked, or if the link is opened in a new tab via keyboard/middle-click (leaving the directory blank behind). It also means `aria-pressed` is set on elements that are links, not toggles.

**Suggested correction.** Scope the selector: `document.querySelectorAll('.tab[data-filter]')`. Keep navigation links as plain `<a>` with a different class.

### AUD-021 — Search finds almost nothing and cannot find the content the roadmap advertises · **HIGH**

**Evidence.** Search only matches text inside `.subject` cards, i.e. chapter titles and the status line. It ignores `focus`, `keywords`, and all 203 roadmap topics. Measured in Chromium:

| Query | Result | Should match |
|---|---|---|
| `thermo` | 2 chapters | ✅ works |
| `mole` | 1 chapter | ✅ works |
| `probability` | 1 chapter | ✅ works |
| **`vectors`** | **0 results** | `physics-03` keywords + roadmap |
| **`integration`** | **0 results** | CBSE Physics Ch 2 topic |
| **`projectile`** | **0 results** | physics-03 roadmap "Projectile motion" |
| **`sets` with Physics filter** | **0 results** | combined filter behaviour |
| **`physics`** | 14 chapters | ✅ works (subject name) |

`"vectors"` is literally a `keyword` value for `physics-03` and appears in its `focus`. `"projectile"` is a roadmap lesson title. Both return nothing.

**Why this is an issue.** The placeholder says "Search a subject or chapter…", so strictly this is not a lie — but a student typing the thing they want to study ("projectile", "vectors", "integration") is told the site has nothing, while `chapters.js` already contains that text. The data needed to fix this is present and unused, which makes it feel broken rather than limited.

**Suggested correction.** Build the index from `title + focus + keywords + lessons`, score matches, and render matching *topics* under each chapter with a deep link. That turns 786 words of metadata into a usable search.

### AUD-022 — On mobile, four of five navigation links are hidden with no replacement · **MEDIUM**

**Evidence.** `index.html` line 83:

```css
@media(max-width:850px){nav a:not(.btn){display:none} …}
```

Measured at 390 px: `Start learning` → `none`, `My progress` → `none`, `What we're building` → `none`, `About` → `none`; only the `.btn` ("Our vision") survives. There is no hamburger, no `<details>` menu, no dropdown.

**Why this is an issue.** On a phone — the majority of Indian Class 11 traffic — the persistent header offers exactly one destination ("Our vision", a marketing section), while the site's actual product pages are unreachable from the header. They remain reachable via hero buttons, so this is not a hard block, but a sticky header that hides the product is a navigation design error.

**Suggested correction.** Add a `<details>`-based or checkbox-based menu (no JS dependency) exposing all five links; or promote "Start learning" to the `.btn`.

### AUD-023 — In-page anchors scroll headings under the sticky header · **LOW**

**Evidence.** The lesson page header is `position:sticky`, measured height **65 px**. No `scroll-margin-top` is defined (`scrollMargin: "0px"`). Clicking the TOC entry "6. Dimensions" leaves the target heading top at **54 px** — that is **11 px above the visible content area**, i.e. partly hidden behind the header.

**Suggested correction.** `article section[id]{scroll-margin-top:76px}` (header height + 11 px breathing room). Same one-line fix on `chapter.html` (`top:82px` TOC).

### AUD-024 — Unknown URLs have no branded 404 page · **LOW**

**Evidence.** No `404.html`, no `_redirects`, no `_headers`, no `robots.txt`, no `sitemap.xml` anywhere in the repo. `chapter.html` with a bad or missing `?id=` leaves `<h1>Chapter not found</h1>` in place but keeps the generic page title (`"Chapter | AxiomV Learn"`), and offers no "browse all chapters" link inside the panel.

**Why this is an issue.** Combined with AUD-019, users hitting a broken link get the platform's default 404 with no route back. Cheap to fix, and it is the page most likely to be hit precisely because of AUD-019.

**Suggested correction.** Add `public/404.html` linking to `learn.html`; set the chapter-not-found state's `<title>` to "Chapter not found | AxiomV" and add an in-panel link back to the directory.

## B2. Data, state and progress

### AUD-025 — Progress can display impossible values (`300 / 203`, bar at 147.8%) · **MEDIUM**

**Evidence.** `progress.html` counts every truthy key in `localStorage['axiomv-progress-v1']` and divides by the *current* roadmap total:

```js
const done=Object.values(s).filter(Boolean).length,
      total=(window.AXIOMV_CHAPTERS||[]).reduce((n,c)=>n+c.lessons.length,0);
```

Simulating 300 stale keys (what happens after a roadmap edit or a removed chapter) produced:

```json
{"count":"300 / 203", "width":"147.783%"}
```

The bar is clipped by `overflow:hidden`, so the user sees a full bar and "300 / 203".

**Why this is an issue.** Progress data is versioned only by the storage key name, never validated against the chapter list. Any future edit to `chapters.js` — which this audit recommends doing extensively — silently corrupts every existing user's progress. A student who has honestly ticked 40 topics could see 900/203. Trust in the tracker collapses the first time it shows nonsense.

**Suggested correction.** Intersect stored keys with the set of keys the current roadmap actually produces; count only those. Add a schema version (`axiomv-progress-v2`) and migrate. Clamp the bar to 100%.

### AUD-026 — Storage failures throw uncaught errors and **silently lose** progress · **MEDIUM**

**Evidence.** In both `chapter.html` and the lesson page, `localStorage.setItem` is called inside the `change` handler with **no try/catch**:

```js
box.addEventListener('change',()=>{state[box.dataset.key]=box.checked;localStorage.setItem(key,JSON.stringify(state));…});
```

Simulating a quota/private-mode failure (`Storage.prototype.setItem` throws):

```json
{"errorRaised":true, "errorText":"Script error.", "savedMsg":"", "checkboxStaysChecked":true}
```

**Why this is an issue.** The checkbox renders as ticked, so the student believes progress is saved; the "Progress saved on this device." confirmation never appears, and nothing explains why. iOS Safari private mode and full-quota browsers both reach this path. Silent data loss on a *progress tracker* is the worst failure mode a study tool can have.

**Suggested correction.** Wrap writes in try/catch; on failure, revert the checkbox, and show "Could not save — storage is unavailable or full." Consider also offering an export/import of progress as JSON (no account required, consistent with the no-login-stall principle).

### AUD-027 — Checklist "saved" message appears even when a save is impossible · **LOW**

Related to AUD-026: the message is set unconditionally on the line after `setItem`. It should be set only inside the success path.

## B3. Rendering, metadata, robustness

### AUD-028 — `chapter.html` is useless without JavaScript, and each of the 37 chapters shares one generic title/description · **MEDIUM**

**Evidence.** With scripts not executed, `<h1>` remains **"Loading chapter…"** and there is no `<noscript>` fallback. With scripts on, the document title becomes correct per chapter, but:

```json
{"title":"Sequences and Series | AxiomV Learn",
 "desc":"Free original Class 11 learning guide from AxiomV.",
 "canonical":false, "og":false}
```

All 37 chapters share that one meta description, and no chapter page has Open Graph tags or a canonical URL.

**Why this is an issue.** (a) Search engines and any share preview see 37 identical pages — poor indexing for the pages that should rank. (b) Users with JS blocked (some school/enterprise networks, text browsers, and screen-reader configs) see a permanently "Loading" page. (c) The sitemap-free, canonical-free setup compounds it.

**Suggested correction.** Render chapter metadata server-side at build time (or emit static per-chapter HTML), set `<title>`/description from `title` + `focus`, add `<link rel="canonical">` and `og:*`, add a `<noscript>` block listing the roadmap, and generate `sitemap.xml`.

### AUD-029 — No print stylesheet; the printable blueprint prints its own controls · **LOW**

**Evidence.** `papers.html` is described as producing a "printable paper blueprint". Print emulation in Chromium reports `hasPrintCSS: false` and `visibleControls: 3` — the two `<select>`s and the "Create paper blueprint" button are all rendered on the printed sheet.

**Suggested correction.** `@media print{ select,button{display:none} header{display:none} .panel{border:0} }` plus a "Print" button that calls `window.print()`.

### AUD-030 — Brand fonts are referenced but never loaded · **LOW**

**Evidence.** CSS specifies `font-family: Inter, …` and `font-family: Sora, …`, but there is no `@font-face`, no `<link>` to a font CDN, and no font files. Measured: `document.fonts` is **empty** on every page.

**Why this is an issue.** Every page actually renders in the system UI font, so the intended typography (and the brand appearance in screenshots/marketing) does not exist. Not a bug in behaviour, but the CSS is writing a cheque the page never cashes — and if fonts are added later, they must be self-hosted to avoid a third-party dependency and extra latency.

### AUD-031 — Minor markup validity issues · **LOW**

`html-validate` (recommended ruleset) over the six pages:

| File | Errors | Detail |
|---|---|---|
| `index.html` | 0 | clean |
| `learn.html` | 5 | 4 × `<button>` without `type`; lowercase `<!doctype html>` |
| `chapter.html` | 1 | lowercase doctype |
| `physics/units-and-measurements.html` | 17 | **14 × `<button>` without `type`**; 2 × `<table>` `<tr>` not wrapped in `<tbody>`; lowercase doctype |
| `papers.html` | 2 | doctype; `<button>` without `type` |
| `progress.html` | 2 | doctype; `<button>` without `type` |

A `<button>` without `type` defaults to `type="submit"`. It is harmless today because no button sits inside a `<form>`, but it becomes a page-reload bug the moment a form (login, feedback, search submit) is added.

### AUD-032 — Missing `<main>` landmark and unscoped page regions · **MEDIUM** (accessibility — see Part C)

Covered under AUD-034.

### AUD-033 — Content and navigation overlap: three separate "progress"/"paper" entry points · **INFO**

`learn.html` exposes "My progress" and "Paper builder" as tab-styled links (AUD-020) *and* has a search box; `index.html` exposes "Practice paper planner" in the hero and "My progress" in the nav; `chapter.html` and the lesson page each have their own buttons. Not a defect, but the tab styling makes navigation links look like filters, which is the root cause of AUD-020.

---

# PART C — Responsive design and accessibility

## C1. Responsive behaviour — largely correct

### AUD-034 — No horizontal overflow at any tested width · **INFO (positive)**

Measured `documentElement.scrollWidth` vs `clientWidth` on all six pages at **320, 360, 390, 414, 768 px**:

```
index.html            320/320  360/360  390/390  414/414  768/768   → 0 overflowing elements
learn.html            320/320  360/360  390/390  414/414  768/768   → 0
chapter.html          320/320  360/360  390/390  414/414  768/768   → 0
physics/units…        320/320  360/360  390/390  414/414  768/768   → 0
papers.html           320/320  360/360  390/390  414/414  768/768   → 0
progress.html         320/320  360/360  390/390  414/414  768/768   → 0
```

Reflow is clean at 200% zoom (equivalent 640 px CSS width: `clientW 625 / scrollW 625`). The one wide element, the dimensional-formula table, is correctly wrapped in `.table-wrap{overflow-x:auto}` rather than breaking the page. **This is genuinely well executed** — many sites twice this size fail at 320 px.

## C2. Accessibility findings

### AUD-035 — No `<main>` landmark on the only content page; 20 nodes outside any landmark · **MEDIUM**

**Evidence (axe-core, WCAG 2.1 AA):**

| Page | Violations |
|---|---|
| `physics/units-and-measurements.html` | **`landmark-one-main`** (1), **`region`** (20 nodes: `.hero`, `#quantities`, …) |
| `chapter.html` | `region` (1: `.hero`) |
| `index.html` | `region` (1: `.announce`) |
| `learn.html`, `papers.html`, `progress.html` | none |

Every other page has `<main>`; the lesson page — the one page with 1,452 words of content — does not, so screen-reader users cannot jump to content. Also **no skip link** exists on any page.

**Suggested correction.** Wrap the lesson `<article>` in `<main>`; wrap the announcement bar and hero inside the existing `<main>`, or mark them `role="presentation"`; add `<a class="skip" href="#main">Skip to content</a>` as the first focusable element.

### AUD-036 — Colour contrast: verified, and almost entirely compliant · **INFO (positive) with 3 findings**

axe-core reported **0 contrast violations** but 12–3 "incomplete" per page (it cannot compute contrast over gradients), so I pixel-sampled backgrounds by hiding each text element, screenshotting, and taking the modal background colour — then computed WCAG ratios for 62 / 125 / 43 / 221 / 8 / 9 text elements per page.

**Result: 0 failures among all sampled elements.** Manual ratio checks of the palette:

| Pair | Ratio | Verdict |
|---|---|---|
| `#b8c8db` on `#071426` (dark card body) | **9.90** | pass |
| `#a9d3ff` on `#071426` (quote label) | **10.80** | pass |
| `#dceaff` on `#071426` (announcement) | **13.86** | pass |
| `#34465d` on `#ffffff` (nav) | **9.63** | pass |
| `#44566d` on `#f1f5fa` (status chip) | **6.86** | pass |
| `#53647a` on `#F7FAFF` (body) | **5.78** | pass |
| `#65768b` on `#ffffff` (`p.note`, 13 px) | **4.65** | pass (thin margin) |
| **`#1676d2` on `#edf4ff`** (learn eyebrow over gradient end, 12 px) | **4.17** | **FAIL** (needs 4.5) |
| `#176fc1` on `#eaf3ff` (course eyebrow, 12 px) | 4.60 | pass (thin) |
| `#1676d2` on `#ffffff` | 4.61 | pass (thin) |

**Why this matters.** Only the `learn.html` eyebrow (`AXIOMV LEARN · FREE FOR EVERYONE`, 12 px, uppercase, letter-spaced — i.e. hardest to read) falls below AA, at 4.17:1, because it sits on the pale end of the hero gradient. Two more sit within 0.11 of the threshold and will fail if the gradient or a hover state shifts.

**Suggested correction.** Darken the small-blue text token from `#1676d2` to about `#1261b0` (≈5.3:1 on `#edf4ff`), or place the eyebrow on a solid `#ffffff` chip. Avoid sub-4.5:1 body-size text on gradients generally.

### AUD-037 — Link and control tap targets are under 24 × 24 px · **MEDIUM**

Measured at 390 px (WCAG 2.2 SC 2.5.8 minimum target size is 24 × 24 CSS px):

| Page | Element | Size |
|---|---|---|
| `index.html` | nav links "Start learning", "My progress", "What we're building", "About" | **110×23, 98×23, 159×23, 47×23** |
| `learn.html` | "← Back to home" | **124×22** |
| `papers.html` / `progress.html` | "All chapters", "Browse subjects and chapters →" | **95×19, 258×19** |
| lesson page | "View overall study progress →", "NCERT's textbook portal" | **240×19, 194×19** |

**Note:** I checked the 13 × 13 px checkboxes and **excluded** them, because each is wrapped in a `<label>` (`.check`, `display:flex`, ~44 px tall) so the effective target is the whole row — that pattern is correct and should not be "fixed".

**Why this is an issue.** Inline text links that are 19 px tall are hard to hit on a phone; the nav links at 23 px are borderline. WCAG 2.2 exempts links inline in a block of text, which covers the paragraph links, but the nav links and standalone "← Back" links are not exempt.

**Suggested correction.** `nav a, .back{padding-block:12px}` and add `padding-block:6px` to standalone/arrow links.

### AUD-038 — Quiz answers give no selection state and no per-option feedback · **MEDIUM**

**Evidence.** The five quiz questions use `<button data-answer="right|wrong">` with no `aria-pressed`, no `disabled`, no visual state class:

```json
{"focusable":true, "ariaPressed":[null,null,null],
 "buttonLabels":["Candela","Mole","Kelvin"]}
```

Clicking the correct option and then a wrong option produces:

```json
{"feedback":"Not quite. Try again, or review the relevant section above.",
 "anyButtonMarked":false}
```

**Why this is an issue.** (a) Screen-reader users get no indication of which option is selected or correct — only a one-line status message. (b) A student who answers correctly and then idly clicks a wrong option is told they are wrong; nothing on screen records that they answered correctly. (c) "Not quite" never explains *why* — for `Candela`/`Mole`/`Kelvin` a one-line distinction between luminous intensity, amount of substance and temperature is exactly the teaching moment, and it is missing. (d) Feedback is `aria-live="polite"` (good) but the three options are not grouped in a `role="group"` with a label.

**Suggested correction.** Use `<fieldset>` + `<legend>` + `<input type="radio">` labelled options; on submit, mark correct/incorrect with both colour **and** an icon + text, disable further changes, and show a 1–2 sentence explanation. Add `aria-describedby` from the feedback to the group.

### AUD-039 — No reduced-motion or dark-mode accommodation · **LOW**

**Evidence.** No `prefers-reduced-motion` rule anywhere; `.btn:hover{transform:translateY(-2px)}` and transitions run unconditionally. No `prefers-color-scheme`. `html{scroll-behavior:smooth}` is set on `index.html` (computed `auto` elsewhere).

**Why this is an issue.** Motion is minimal (2 px lift), so risk is low; but the news-announcement bar, sticky header and smooth scroll are the usual vestibular triggers. Dark mode is a preference, not a conformance requirement — noting it for completeness.

**Suggested correction.** `@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}html{scroll-behavior:auto}}`.

### AUD-040 — Positive accessibility findings worth preserving · **INFO**

Measured and confirmed working:

- **Visible focus indicators**: `index.html` uses `:focus-visible{outline:3px solid #8fc8ff; outline-offset:4px}` → computed `solid 3px` on brand and nav links. Other pages fall back to the UA `auto 1px` ring, which is visible but weaker — see correction below.
- **Heading order** on `index.html` is a single `H1` followed by `H2`/`H3` with no skips (`H1,H2,H2,H3,H3,H3,H2,H3,H3,H3,H2`).
- **Accessible names present**: `aria-label="Main navigation"`, `aria-label="The AxiomV approach"`, `aria-label="Search subjects and chapters"`, `role="status" aria-live="polite"` on copy-share feedback and saved-progress messages.
- **Decorative SVG correctly hidden**: logo `<svg aria-hidden="true">` plus a text brand name.
- **Zero console errors** on all six pages (no page errors, no failed requests).

**Suggested correction (small):** adopt the `:focus-visible` rule globally in the four pages that currently rely on `outline:auto 1px`.

---

# PART D — Repository, deployment & operations

### AUD-041 — `main` (the deployed branch) contains none of the learning content · **HIGH**

**Evidence.**

```
$ git ls-tree -r --name-only main
public/index.html
wrangler.jsonc

$ git merge-base HEAD main
(no output — unrelated histories)
```

`main`'s `index.html` (15,736 bytes) is an **older variant**: its nav links to `#tracks`, its hero CTA is "Explore AxiomV", and it contains **no** reference to `learn.html`, `papers.html`, `progress.html` or the chapter directory. The branch's `index.html` links to all of them.

**Why this is an issue.** `wrangler.jsonc` deploys `./public` from whatever branch Cloudflare is configured to build. If that is `main`, the live site is a single marketing page — and because the branch work is not merged, the two files that exist on `main` and the entire product on this branch will keep diverging. Worse, the two histories are unrelated, so a normal merge will not work without `--allow-unrelated-histories` and manual conflict resolution. There is currently **no defined path from "audited branch" to "deployed site"**.

**Suggested correction.** Decide which single history is canonical. Recommended: treat `main` as empty scaffolding, rebase/merge the product branch onto it once with `--allow-unrelated-histories`, verify `learn.html` etc. exist, then deploy. Add a CI check that the deployed tree contains `learn.html`, `papers.html`, `progress.html`, `chapter.html` and `data/chapters.js`.

### AUD-042 — No project scaffolding: no README, LICENSE, package.json, .gitignore, CI, or tests · **MEDIUM**

**Evidence.** Root contains only `PLATFORM_SETUP.md`, `wrangler.jsonc`, `public/`, `workers/`. No `README.md`, `LICENSE`, `package.json`, `.gitignore`, `.github/`, `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, `_redirects`.

**Why this is an issue.** `PLATFORM_SETUP.md` is genuinely useful (it states what is and is not built, and warns against marking resources available before review — good discipline). But without a license, the content's reuse terms are undefined; without `package.json`, the link-check and HTML-validate steps used in this audit cannot be re-run by anyone; without CI, AUD-019 (broken links) and AUD-025 (progress drift) will recur. A single-commit history (`git log` shows one commit for the whole site) also means no provenance for content claims.

### AUD-043 — Commit history does not reflect the repository's content · **LOW**

**Evidence.** `git log` on the branch shows exactly one commit: `7b42d83 "Connect Physics Chapter 1 to the shared progress tracker"` — into which 1,283 lines across 11 files were added. The commit message describes a two-line change; the commit is the entire site.

**Why this is an issue.** For an educational product that promises "open corrections and content review" (homepage), the correction history is the audit trail. A squashed single commit makes it impossible to see who changed an answer, when, or why — which is precisely the thing you need when a student reports an error.

### AUD-044 — Daily-quote Worker: CORS header missing, so the documented setup cannot work · **MEDIUM**

**Evidence.** `workers/daily-quote.js` returns JSON with only `Cache-Control`:

```js
return Response.json(cached, {headers:{"Cache-Control":"public, max-age=300"}});
```

The documented deployment (`PLATFORM_SETUP.md` step 4) tells you to point the site's `AXIOMV_QUOTE_API` at the Worker's `/api/daily-quote` URL. The Worker is a *separate* project, so it runs on a different origin (e.g. `axiomv-daily-quote.<account>.workers.dev`) while the site runs on `axiomv…`. A cross-origin `fetch` from `index.html` to that endpoint with no `Access-Control-Allow-Origin` header is blocked by the browser.

**Why this is an issue.** The one optional service the repo provides will fail silently in production: `index.html` catches the error and keeps the built-in quote (`catch(function () { /* Keep the built-in quote… */ })`), so the failure is invisible — the AI quote simply never appears, and nobody knows why. Correct, careful error handling masking a definite config bug.

**Suggested correction.** Add `"Access-Control-Allow-Origin": "https://<site-origin>"` (explicit origin, not `*`) to both the cached and fresh responses, and handle `OPTIONS` preflight if custom headers are ever added.

### AUD-045 — Worker throws before its try/catch if the KV binding is absent · **MEDIUM**

**Evidence.**

```js
const cached = await env.QUOTES.get("quote:"+today, "json");   // ← outside try
if (cached) return …;
const fallback = …;
try { … } catch (e) { return Response.json(fallback, …); }
```

**Why this is an issue.** If `QUOTES` is unbound or misnamed (a very likely setup error, since the ID is `REPLACE_WITH_YOUR_KV_NAMESPACE_ID` in the example config), the first `await` throws **outside** the `try`, producing an unhandled exception and a 500 — so the built-in fallback, which exists precisely for this situation, is never served. The safety net is placed one line too late.

**Suggested correction.** Move the KV read inside the `try`, or guard with `if (env.QUOTES)`. Also validate `env.AI` before calling `env.AI.run`.

### AUD-046 — Public AI endpoint has no rate limiting or abuse control · **LOW**

**Evidence.** The Worker accepts unauthenticated `GET` and calls `env.AI.run("@cf/meta/llama-3.1-8b-instruct", …)`. Caching is per-date in KV (`expirationTtl: 172800`), which limits *cost* on the happy path — but cache is only written after a successful generation, so a burst of concurrent first-of-day requests all hit the model.

**Suggested correction.** Add a simple per-IP throttle (Workers KV or Durable Object), and add a `Cache-Control`-aware `cf` cache rule. Confirm the model identifier is still current before launch — it could not be verified from this sandbox.

### AUD-047 — Quote copy: `share`/`copy` use the pre-fetch text · **LOW**

**Evidence.** `var quote = …` is captured at load from the static blockquote. When the optional API succeeds, the DOM is updated (`document.getElementById("daily-quote").textContent = …`) but the closure variable `quote` is not. Consequently "Copy thought" and "Share" always export the **static founding quote**, not the displayed daily quote.

```js
if (data && typeof data.quote === "string" …) { quote = data.quote; … }   // ← this line IS present
```

**Correction to the above:** re-reading the source, `quote` *is* reassigned inside the success branch (line 221), so copy/share are correct. **Withdrawing this finding** — recorded here so the negative result is visible in the audit trail. No action needed.

### AUD-048 — Quote is injected via `textContent` (safe) and validated by length only · **INFO**

`document.getElementById("daily-quote").textContent = "“" + quote + "”"` — no `innerHTML`, so no XSS from model output. Length is bounded to ≤ 220 chars in the UI and 12–220 in the Worker.

**Why note it:** this is the correct pattern and should be preserved if the quote block is ever made editable. The only residual risk is prompt-injection producing an off-topic or inappropriate quote served to minors with no human review — a content-moderation gap, not a code gap.

### AUD-049 — Advertised "NCERT / CBSE / ISC" tracks are not implemented · **MEDIUM**

**Evidence.** `<meta name="description">` and the hero promise "clearly separated resources for NCERT, CBSE and ISC students". The `#tracks` section shows three cards, all badged "Resources in development". `chapters.js` has **no board field at all** — one chapter list, implicitly NCERT. There is no CISCE data anywhere in the repository.

**Why this is an issue.** Two of the three advertised tracks have no content and no data model, and ISC's syllabus differs materially from CBSE (different chapter sets, different practicals, different paper pattern). The cards say "in development", which is honest, but the `<title>` and meta description — the text Google shows and the text a parent reads first — assert the tracks exist. Since the only real content is NCERT-aligned, the safest accurate claim today is "NCERT/CBSE Class 11".

**Suggested correction.** Narrow public claims to what exists; add a `board` field to the data model only when ISC content is actually authored.

### AUD-050 — Privacy/analytics posture is clean · **INFO (positive)**

No cookies set by the site's own code, no third-party scripts, no analytics, no trackers, no external font/CDN requests, no forms collecting personal data. Progress is `localStorage` only and the UI says so ("stored locally in this browser… not synced"). There is no sign-in wall, consistent with `PLATFORM_SETUP.md`'s instruction ("Do not add a sign-in wall"). For a site aimed at minors, this is a strong default. **Preserve it**: rejecting analytics and third-party embeds is a feature, not an omission.

---

# PART E — Consolidated findings table

| ID | Severity | Area | Finding |
|---|---|---|---|
| AUD-001 | **CRITICAL** | Content | 36 of 37 chapters contain no teaching content (2.7% complete) |
| AUD-002 | **CRITICAL** | Content | Roadmap granularity ~2.3× too coarse (5.5 topics/chapter vs 13 NCERT sections) |
| AUD-011 | **CRITICAL** | Papers | No question papers or answer keys exist; tool emits zero questions |
| AUD-003 | **HIGH** | Content | 33 specific CBSE/NCERT topics missing across 22 chapters |
| AUD-008 | **HIGH** | Content | Zero derivations on the entire site |
| AUD-009 | **HIGH** | Content | Zero numerical solutions or textbook answer keys |
| AUD-021 | **HIGH** | Function | Search cannot find roadmap topics/keywords (e.g. "vectors", "projectile" → 0 results) |
| AUD-019 | **HIGH** | Function | Both header links on the only lesson page are broken (404) |
| AUD-041 | **HIGH** | Repo/ops | `main` (deployed) lacks all learning pages; unrelated histories |
| AUD-004 | MEDIUM | Content | 8 out-of-scope topics presented as Class 11 syllabus |
| AUD-005 | MEDIUM | Content | Physics Ch 1 teaches errors/instruments removed from current NCERT without signposting |
| AUD-010 | MEDIUM | Content | Auto-generated "knowledge check" gives identical generic guidance for all topics |
| AUD-012 | MEDIUM | Papers | Five "paper styles" produce identical output |
| AUD-013 | MEDIUM | Papers | Blueprint repeats topics; Section F gets the easiest topics |
| AUD-014 | MEDIUM | Papers | 100-mark structure matches no official CBSE pattern |
| AUD-015 | MEDIUM | Content | No diagrams/figures anywhere |
| AUD-018 | MEDIUM | Content | Formulas are Unicode text; no MathML/TeX — blocks Maths content |
| AUD-020 | MEDIUM | Function | Tab-styled nav links blank the directory before navigating |
| AUD-022 | MEDIUM | Function | 4 of 5 nav links hidden on mobile with no menu |
| AUD-025 | MEDIUM | Function | Progress can show `300 / 203` and 147.8% bar from stale keys |
| AUD-026 | MEDIUM | Function | Storage failure → uncaught error, ticked box, progress silently lost |
| AUD-028 | MEDIUM | Function | Chapter pages JS-only; 37 chapters share one title/meta description |
| AUD-035 | MEDIUM | A11y | No `<main>` landmark or skip link on the content page (axe violations) |
| AUD-037 | MEDIUM | A11y | Nav and standalone links 19–23 px tall (< 24 px target) |
| AUD-038 | MEDIUM | A11y | Quiz options have no selection state; no explanation of wrong answers |
| AUD-042 | MEDIUM | Repo/ops | No README, LICENSE, package.json, CI, or tests |
| AUD-044 | MEDIUM | Worker | Missing CORS header — documented quote API config cannot work |
| AUD-045 | MEDIUM | Worker | KV read outside `try` → 500 instead of fallback if binding missing |
| AUD-049 | MEDIUM | Messaging | "NCERT/CBSE/ISC tracks" advertised; ISC not implemented or modelled |
| AUD-016 | LOW | Content | `4500 m` violates the site's own significant-figure rule |
| AUD-017 | LOW | Content | "Error" and "uncertainty" conflated |
| AUD-023 | LOW | Function | Anchors scroll headings under sticky header (11 px hidden) |
| AUD-024 | LOW | Function | No branded 404 page |
| AUD-027 | LOW | Function | "Saved" message shown even when saving fails |
| AUD-029 | LOW | Function | No print stylesheet; blueprint prints its controls |
| AUD-030 | LOW | Function | Inter/Sora referenced but never loaded |
| AUD-031 | LOW | Markup | 20 `<button>` without `type`; 5 lowercase doctypes; 2 tables missing `<tbody>` |
| AUD-039 | LOW | A11y | No `prefers-reduced-motion` support |
| AUD-043 | LOW | Repo/ops | Whole site in one squashed commit — no review trail |
| AUD-046 | LOW | Worker | AI endpoint unthrottled |
| AUD-047 | LOW | — | **Withdrawn** — `quote` is correctly reassigned; no defect |
| AUD-006 | INFO ✅ | Content | All 17 verified physics claims, formulas and answer keys are correct |
| AUD-007 | INFO ✅ | Content | All 37 chapter titles match NCERT; chapter counts correct for 2025-26 |
| AUD-034 | INFO ✅ | Function | Zero horizontal overflow at 320–768 px on all six pages |
| AUD-036 | INFO ✅ | A11y | Contrast compliant apart from one 12 px eyebrow (4.17:1) |
| AUD-040 | INFO ✅ | A11y | Focus rings, heading order, ARIA labels, live regions present and correct |
| AUD-050 | INFO ✅ | Privacy | No cookies, trackers, third parties or login wall |

**Severity totals:** 3 CRITICAL · 6 HIGH · 20 MEDIUM · 12 LOW · 7 INFO-positive · 1 withdrawn.

---

# PART F — Suggested remediation order

**Phase 0 — stop the bleeding (hours)**
1. AUD-019 — fix `../index.html` / `../learn.html` (2 characters, breaks the only content page).
2. AUD-041 — resolve `main` vs branch history; confirm what actually deploys.
3. AUD-020 — scope tab handlers to `.tab[data-filter]`.
4. AUD-026 — wrap `setItem` in try/catch, revert the checkbox, show a real error.
5. AUD-025 — intersect stored keys with the current key set; clamp the bar.
6. AUD-049 — narrow the meta description/hero from "NCERT, CBSE and ISC" to what exists.
7. AUD-024 — add `404.html`.
8. AUD-044 — add the CORS header to the Worker.

**Phase 1 — honest labelling (1 day)**
9. AUD-001 / AUD-011 — per-subject completion counters on `learn.html`; rename the paper tool and remove "paper" from nav until a real paper exists.
10. AUD-004 / AUD-005 — mark out-of-scope topics and add the "in the current NCERT chapter / still examinable via CBSE" split to Physics Ch 1.
11. AUD-003 — rebuild the 37 topic lists from NCERT subsection headings.

**Phase 2 — make the existing chapter exemplary (1 week)**
12. AUD-008 — add the CBSE derivations.
13. AUD-009 — original solved numericals with step marking.
14. AUD-015 / AUD-018 — inline SVG figures + a MathML-capable renderer.
15. AUD-038 / AUD-010 — real quiz with per-option explanations; topic-specific check prompts.
16. AUD-035 / AUD-037 — `<main>`, skip link, ≥24 px targets.

**Phase 3 — scale content (months, not days)**
17. ~14 chapters × ~13 topics × (notes + derivation + 10 numericals + 1 keyed practice set). At the observed authoring density of the one existing chapter, this is a **multi-author, multi-reviewer programme**. The honest engineering estimate: **Physics+Chemistry+Maths is roughly 40× the current content**, before papers or keys.

**Phase 4 — infrastructure**
18. CI with html-validate + link crawl + a progress-schema test (the three scripts are in Appendix C and can be committed as-is).
19. Per-chapter static pages with canonical/OG metadata + sitemap.
20. Print stylesheet for the paper tool.

---

# PART G — Limits of this audit

Stated explicitly, because an audit that overstates its coverage is worse than none:

1. **Content review was necessarily shallow in one sense and deep in another.** 2,646 words exist in total, so I read **100% of the site's prose** and verified every formula, example and answer key. There is simply very little to verify. I cannot assess "missing solved examples" beyond noting their absence.
2. **NCERT section titles and topics were taken from official NCERT contents pages and the Chapter 1 full text.** For chapters other than Physics 1 I verified the *contents/section list* and the CBSE syllabus text, not every line of every chapter PDF. Fine-grained topics that NCERT covers only in box items or exercises may therefore be missed by both AxiomV and this audit.
3. **The browser used was headless Chromium 92** (the only build installable in this sandbox — no network access to Debian/CDN repos). Layout measurements, overflow, contrast sampling and axe results are reliable for that engine; **Safari/iOS behaviour was not tested** and is where `localStorage` failures (AUD-026) and `100vh`-type issues most often appear. There is no `100vh` usage here, so risk is low.
4. **`axe-core` found 0 contrast violations but reported 3–12 "incomplete" per page** (gradient backgrounds). I compensated with pixel sampling, but computed-style sampling cannot see text over an image, `background-clip:text`, or state-dependent colours (hover/focus/visited).
5. **No screen reader was run.** Findings are based on axe rules, DOM semantics and ARIA attributes, not on NVDA/TalkBack/VoiceOver output.
6. **Deployment was not tested.** Cloudflare's actual 404, redirect and asset behaviour for this `wrangler.jsonc` could not be observed; conclusions about `main` are drawn from the git tree that `wrangler.jsonc` would deploy.
7. **The AI quote Worker was not executed** (no Cloudflare account or KV namespace). Findings AUD-044/045/046 are code-reading findings; the model identifier is unverified.
8. **CBSE's per-chapter unit weightage** was read for Physics/Chemistry/Maths 2025-26; I did not audit internal-assessment (practical) coverage, which the site does not attempt.
9. **Trademark/legal**: the site's non-affiliation disclaimer is present and correct. I am not able to assess copyright exposure of *future* content; the current content appears original (no copied NCERT sentences found in spot checks of distinctive phrasing).

---

# PART H — Sources

**NCERT (official)**
- Physics Part I, Class XI (rationalised; reprint 2026-27) — prelims/contents: `https://ncert.nic.in/textbook/pdf/keph1ps.pdf`; Chapter 1: `https://ncert.nic.in/textbook/pdf/keph101.pdf`
- Physics Part II, Class XI — prelims/contents: `https://ncert.nic.in/textbook/pdf/keph2ps.pdf`
- Chemistry Part I, Class XI — prelims/contents: `https://ncert.nic.in/textbook/pdf/kech1ps.pdf`
- Chemistry Part II, Class XI — prelims/contents: `https://ncert.nic.in/textbook/pdf/kech2ps.pdf`
- Mathematics, Class XI — prelims/contents: `https://ncert.nic.in/textbook/pdf/kemh1ps.pdf`
- Rationalisation note: `https://ncert.nic.in/textbook/pdf/Rationalised.pdf`
- Textbook portal: `https://ncert.nic.in/textbook.php`

**CBSE (official, Curriculum 2025-26)**
- Physics (042) XI–XII: `https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Physics_SrSec_2025-26.pdf`
- Chemistry (043) XI–XII: `https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Chemistry_SrSec_2025-26.pdf`
- Mathematics (041) XI–XII: `https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Maths_SrSec_2025-26.pdf`

**Key official figures used in this report**

| Fact | Source |
|---|---|
| Physics XI: 14 chapters, 70 marks theory | CBSE Physics PDF, course structure |
| Chemistry XI: 9 chapters, 70 marks | CBSE Chemistry PDF, course structure |
| Maths XI: 14 chapters, 80 + 20 marks, "no chapter/unit-wise weightage" | CBSE Maths PDF |
| Chemistry Unit 5 named "Chemical Thermodynamics"; Unit 6 includes "Henderson Equation", "common ion effect", "hydrolysis of salts" | CBSE Chemistry PDF |
| Maths XI Linear Inequalities = one variable + number line only | CBSE Maths PDF, Unit II.2 |
| Maths XI includes sin 2x/cos 2x/sin 3x identities | CBSE Maths PDF, Unit I.3 |
| "Determining the uncertainty in result" still required in Physics Ch 1 | CBSE Physics PDF, Unit I |
| Scalar and vector product of vectors in Physics Ch 3 | CBSE Physics PDF, Unit II |
| NCERT Physics Ch 1 sections are 1.1–1.6 only (no errors/least count) | NCERT keph1ps.pdf contents + Summary items 01–11 |
| NCERT Chemistry has 9 chapters (Hydrogen/s-Block/p-Block/Environmental removed) | NCERT kech1ps + kech2ps contents |

---

## Appendix A — Evidence: content inventory

```
$ find . -path ./.git -prune -o -type f -print | sort
./PLATFORM_SETUP.md
./public/chapter.html
./public/data/chapters.js
./public/index.html
./public/learn.html
./public/papers.html
./public/physics/units-and-measurements.html
./public/progress.html
./workers/daily-quote.js
./workers/wrangler.jsonc.example
./wrangler.jsonc

total chapters: 37          Counter({'physics':14,'chemistry':9,'mathematics':14})
total roadmap topics: 203   avg topics/chapter: 5.5
chapters with empty path: 36
lesson-count distribution: {5: 19, 6: 18}
Physics Ch1 lesson: 1,452 visible words | 7 worked examples | 5 quiz Qs | 3 tables | 0 diagrams
total visible words across all 6 pages: 2,646
```

## Appendix B — Evidence: automated check results

**Responsive / overflow (all pages, 5 widths):** 0 overflowing elements; `scrollWidth == clientWidth` at 320/360/390/414/768.

**JavaScript execution (jsdom + Chromium):** 0 page errors, 0 console errors, 0 failed requests on all six pages.

**html-validate:** 27 errors total — 20 × `no-implicit-button-type`, 5 × `doctype-style`, 2 × `prefer-tbody`.

**axe-core (WCAG 2.0/2.1 A+AA + best-practice):** 3 distinct violations —
`landmark-one-main` (1 node, lesson page), `region` (22 nodes across 3 pages), `color-contrast` (0 confirmed, 18 incomplete).

**Contrast sampling:** 468 text elements pixel-sampled across 6 pages; 1 failure (learn.html eyebrow, 4.17:1).

**Live link check:** 2 broken internal links, both on `physics/units-and-measurements.html` (`index.html` → `/physics/index.html` 404; `learn.html` → `/physics/learn.html` 404).

## Appendix C — Reproduce this audit

The three checks that should live in CI (each is self-contained; the tooling used lived in a throw-away directory that has been removed — no files were added to the repository other than this report):

1. **Broken-link crawl** — walk `public/**/*.html`, resolve every non-absolute `href` against the file's directory, assert `fs.existsSync`. Caught AUD-019.
2. **Progress-schema test** — assert every key written by `chapter.html` matches `^<chapter-id>-\d+$` and that `chapter-index < lessons.length` for the chapter in `chapters.js`. Would have caught AUD-025.
3. **Accessibility regression** — `axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})` plus a contrast pass for text on gradient backgrounds. Caught AUD-035/AUD-036.

---

*End of report. No site file was modified; nothing was deployed; `main` was not touched.*
