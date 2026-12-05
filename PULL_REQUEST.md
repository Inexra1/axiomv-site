# PR description — AxiomV Class 11 platform

## What this branch does

It converts AxiomV from a *chapter directory with one lesson* into a **content platform** with a real lesson engine, a real practice-paper engine, fifteen fully written chapters (lesson + five papers each), working search over topics, working progress tracking, and a test suite that runs on every push.

It also removes the false claims the audit found: the "ISC track" that had no ISC content, the "V-Series with answer keys" that had no papers, and a progress counter that could show 148%.

## The honest bottom line

> **15 of 37 chapters are fully written. 22 remain roadmaps.**

Everywhere in the site this is stated plainly, generated from `public/data/chapters.js` rather than typed by hand. A chapter is never labelled *Lesson published* until the lesson exists, and the *5 papers* chip never appears until all five papers and their answer keys have been written and machine-checked.

| | Physics | Chemistry | Mathematics | Total |
|---|---|---|---|---|
| Chapters mapped | 14 | 9 | 14 | **37** |
| Full lessons | 11 | 2 | 2 | **15** |
| Five-paper sets | 11 | 2 | 2 | **15** |
| Lessons still to write | 3 | 7 | 12 | **22** |
| Papers still to write | 18 | 35 | 60 | **113** |

---

## Published chapters

Each of these has a complete lesson (5,000–7,200 words) and five distinct 100-mark papers.

Fourteen chapters are written. In Physics: Units and Measurements, Motion in a Straight Line, Motion in a Plane, Laws of Motion, Work Energy and Power, System of Particles and Rotational Motion, Gravitation, Mechanical Properties of Solids, Mechanical Properties of Fluids, Thermal Properties of Matter, Thermodynamics. In Chemistry: Some Basic Concepts of Chemistry, Structure of Atom. In Mathematics: Sets, Relations and Functions.

### Physics 1 — Units and Measurements
8 teaching sections, 8 worked examples, 5 tables, 23 formula blocks, **4 original diagrams**, **2 derivations**, 5 self-assessment questions with worked explanations.
Covers: need for measurement and systems of units, SI base and derived units with the 2019 constant-based definitions, significant figures, uncertainty combination, dimensions and dimensional formulae, dimensional analysis with four applications and five stated limits.
**Syllabus judgement recorded in the lesson:** the current NCERT edition has removed the detailed instrument/error treatment, but CBSE 2026–27 still lists *determining the uncertainty in a result*. The lesson teaches uncertainty fully and labels vernier calipers / screw gauge / least count as clearly marked **supplementary** material.

### Physics 2 — Motion in a Straight Line
9 sections, 8 worked examples, 5 tables, 14 formulas, **3 original diagrams**, **3 derivations** (each of the three equations of motion derived step by step by calculus, with the reason for every line).
Covers: frame of reference, distance vs displacement, average and instantaneous velocity, the sign of acceleration (the "negative acceleration ≠ slowing down" trap), uniform and non-uniform acceleration, reading x–t and v–t graphs, all three equations derived **both graphically and by calculus**, free fall with a full upward-throw analysis, and differentiation/integration for motion.
Relative velocity is included but **labelled supplementary**, because CBSE 2026–27 does not list it as a separate item.

### Physics 6 — System of Particles and Rotational Motion
6 sections, 8 worked examples, 3 tables, 18 formula blocks, **3 original diagrams**, **2 derivations** (centre-of-mass motion; moment of inertia and the rolling-body energy result), 5 self-assessment questions.
Covers: centre of mass of two particles and of rigid bodies, torque and angular momentum with the translation-to-rotation dictionary, conservation of angular momentum, equilibrium of rigid bodies, rotational kinematics and dynamics with constant angular acceleration, moment of inertia and radius of gyration, parallel-axis and perpendicular-axis theorems, rolling without slipping including the energy split and the shape-ordered race down an incline.
**Syllabus judgement recorded in the lesson:** derivations of the standard moments of inertia are not examinable in CBSE 2026–27 Class XI, so they are quoted and the derivations given here are labelled supporting work; the perpendicular-axis theorem is used in textbook problems and is labelled accordingly.

### Physics 7 — Gravitation
8 sections, 8 worked examples, 4 tables, 13 formula blocks, **3 original diagrams**, **3 derivations** (g from the universal law; escape speed; orbital velocity and energy), 5 self-assessment questions.
Covers: Kepler's three laws of planetary motion, Newton's universal law of gravitation and the gravitational field, variation of g with altitude and depth, gravitational potential energy and potential with zero at infinity, escape speed, orbital velocity and period of satellites, geostationary satellites, and the energy of an orbiting satellite.
**Syllabus judgement recorded in the lesson:** all seven CBSE 2026–27 topics are covered in syllabus order; escape speed, orbital velocity and the g-variation derivations are derived step by step, and geostationary satellites are treated as an application of the period formula.

### Physics 8 — Mechanical Properties of Solids
9 sections, 8 worked examples, 3 tables, 13 formula blocks, **3 original diagrams**, **3 derivations** (Young's modulus of a wire; elastic energy density; bulk modulus/compressibility), 5 self-assessment questions.
Covers: elasticity and elastic behaviour, stress and strain (tensile, compressive, shear), Hooke's law and the stress–strain curve regions, Young's modulus, bulk modulus and compressibility, shear modulus (qualitative), Poisson's ratio, elastic energy and energy density, applications of elastic behaviour.
**Syllabus judgement recorded in the lesson:** all nine CBSE 2026–27 topics are covered in syllabus order; Hooke's law, Young's modulus, bulk modulus and elastic energy are treated quantitatively, while shear modulus and applications are treated qualitatively as the syllabus requires.

### Physics 9 — Mechanical Properties of Fluids
9 sections, 8 worked examples, 4 tables, 13 formula blocks, **3 original diagrams**, **4 derivations** (pressure with depth; Bernoulli's equation; terminal velocity/Stokes; capillary rise), 5 self-assessment questions.
Covers: pressure due to a fluid column and Pascal's law (hydraulic lift and brakes), Archimedes' principle and buoyancy, viscosity and Stokes' law, terminal velocity, streamline vs turbulent flow and critical velocity, equation of continuity, Bernoulli's theorem and applications (dynamic lift, Torricelli's law), surface energy and surface tension, angle of contact, excess pressure across a curved surface, drops and bubbles, capillary rise.
**Syllabus judgement recorded in the lesson:** all twelve CBSE 2026–27 topics are covered; Bernoulli's equation, terminal velocity and capillary rise are derived step by step with their range of validity stated (streamline, incompressible, non-viscous flow; small sphere at low speed).

### Physics 10 — Thermal Properties of Matter

10 sections, 8 worked examples, 3 tables, 13 formula blocks, **3 original diagrams** (linear expansion, heat-transfer modes, blackbody spectrum), **3 derivations** (linear expansion; thermal conduction rate; Wien's displacement law and Stefan's law), 5 self-assessment questions.
Covers: heat and temperature, thermal expansion of solids/liquids/gases and the anomalous expansion of water, specific heat capacity and calorimetry, change of state and latent heat, conduction/convection/radiation, thermal conductivity, blackbody radiation, Wien's displacement law and Stefan's law, followed by eight worked numerical examples.
**Worked examples** include: a bimetallic-strip expansion problem, a calorimetry mixture with a container water equivalent, a latent-heat ice/steam problem, a composite-wall conduction problem, a Newton's cooling estimate, a blackbody peak-wavelength calculation, and two Stefan's-law power problems.

### Physics 11 — Thermodynamics

10 sections, 8 worked examples, 3 tables, 13 formula blocks, **3 original diagrams** (PV diagram with isotherms/adiabats, Carnot cycle, first-law energy flow), **3 derivations** (first law of thermodynamics; isothermal work; Carnot efficiency), 5 self-assessment questions.
Covers: thermal equilibrium and the zeroth law, heat/work/internal energy, the first law of thermodynamics, the second law (Kelvin–Planck and Clausius), heat engines and refrigerators, state variables and the ideal-gas equation of state, isothermal and adiabatic processes, reversible and irreversible processes, cyclic processes, and the Carnot engine, followed by eight worked numerical examples.
**Worked examples** include: first-law internal-energy change, isothermal expansion work, adiabatic cooling, heat-engine efficiency, Carnot efficiency, cyclic-process net work, adiabatic compression, and refrigerator coefficient of performance.

### Mathematics 1 — Sets
8 sections, 8 worked examples, 5 tables, 11 formulas, **4 original Venn diagrams**, **2 proofs** (De Morgan by double containment; why a set has 2ⁿ subsets).
Covers: representation, the types of sets, subsets and 2ⁿ, intervals (all nine standard forms), universal sets and Venn diagrams, union/intersection/difference with their algebraic properties, complements, De Morgan's laws proved by double containment, and two- and three-set counting with the inclusion–exclusion reasoning explained rather than asserted.
Power set is included but **labelled as an extension**, since the current syllabus does not name it.

---

## Practice papers

`papers.html` renders five complete papers per published chapter.

* **Pattern:** A 10×1, B 5×2, C 6×3, D 4×5, E 3×6, F 2×12 = **100 marks, 30 questions**. Verified arithmetically on every build, not asserted.
* **Distinct papers:** Foundation → Easy-to-moderate → Moderate → Moderate-to-challenging → Mixed examination-level. Questions are genuinely different, not reshuffled; a duplicate-detection check runs over all 2,250 questions.
* **Answer key on a separate tab** — the question view contains zero solutions, so a paper can actually be attempted.
* **Marking scheme** on every question: how the marks are allocated, not just the answer.
* **Worked solutions** show given → formula → substitution → calculation → unit → answer, with a reasonableness check where one is meaningful.
* **Printable** via a real print stylesheet; the UI, tabs and buttons are excluded from print.
* **Marks verification** is printed at the foot of each answer key: `Section A: 10 × [1…1] = 10 · … · Total = 100 marks`.

**The 100-mark pattern is AxiomV's own.** It is not the CBSE pattern (70 marks Physics/Chemistry, 80 Mathematics), and the site says so on the papers page, in the "About" page, in the homepage footer, and in every paper's instructions.

---

## Engineering

### New architecture
| File | Purpose |
|---|---|
| `public/assets/site.css` | Single shared stylesheet: responsive, print-aware, `prefers-reduced-motion`, focus rings, 44px targets |
| `public/assets/ax.js` | Shared runtime: guarded progress store, scrollspy TOC, data loading |
| `public/lesson.html` | Data-driven lesson renderer — *any* chapter becomes a lesson by adding a data file |
| `public/data/lessons/<id>.js` | Generated lesson data |
| `public/data/papers/<id>.js` | Generated paper data |
| `build/curriculum/<id>.mjs` | **Lesson source** — compact markup, readable in review |
| `build/papers/<id>.mjs` | **Paper source** — questions, solutions, marking schemes |
| `build/figures/<id>.mjs` | **Original SVG diagrams**, one registry per chapter |
| `build/derivations/<id>.mjs` | **Derivations**, as reasoned step lists |
| `build/lesson-builder.mjs` | Parser + generator; validates marks totals and solution presence before emitting |
| `scripts/check-site.mjs` | Test suite (see below) |
| `scripts/serve.mjs` | Dependency-free dev server |

Lessons are authored in a small markup (`##`, `-`, `=`, `>`, `|`, ```` ```ex ````) that compiles to structured JSON. This keeps lesson text reviewable in a diff instead of buried in HTML, and it makes the 32 remaining chapters mechanical to add.

### Checks that now run (all passing)
```
node scripts/check-site.mjs
  pages 15 · chapters 37 (P 14 / C 9 / M 14) · published 15 lessons
  papers 75 · 2250 questions · 2250 solutions · lesson words 80,434
```
1. every local `href`/`src` resolves
2. no duplicate `id` (which silently breaks anchors and labels)
3. every page has `lang`, `viewport`, skip link
4. **inline scripts are syntax-checked** — this caught a real stray-quote bug that would have broken the lesson page in a browser
5. chapter directory shape: 37 entries, 14/9/14
6. every lesson has introduction, objectives, ≥5 sections, worked examples, ≥3 quiz items with valid answer indices and explanations
7. every lesson carries at least one original diagram and at least one derivation; every SVG has a `viewBox`, a `<title>`, a caption and no external resource
8. every paper set has exactly 5 papers, 6 sections, the exact question-count and marks pattern per section, **100 marks total**
9. every question has a non-trivial solution; every 1-mark answer is allowed to be a single value
10. duplicate-question scan across all papers
11. `status: "notes"` implies an existing lesson file; `hasPapers` implies an existing paper file, and vice versa

### Browser verification
32 interaction assertions in jsdom, and Puppeteer screenshots at 1280px and 390px:

* lesson renders 12 sections, 8 examples, TOC, 8-item checklist
* quiz gives correct/incorrect feedback and reveals the right option
* ticking a topic writes to `localStorage`
* search finds *"projectile"* (2 results) and *"vectors"* (4 topics) — the old search returned **0** for both
* empty state appears for a nonsense query
* chemistry filter returns exactly 9
* papers: 30 questions in the paper view, **0 solutions**, 30 solutions in the key view, 30 marking schemes
* unpublished chapter says so and offers the roadmap
* unknown `?id=` handled without a crash
* no-JS fallback text present
* **zero horizontal overflow** on 12 pages at 320/360/390/414/768/1024/1280 px — 84 checks
* **zero console/page errors** across all of them
* print emulation produces a clean 7-page A4 PDF of a paper and its key, with header, tabs, buttons and TOC removed

### Bugs found and fixed during this work
1. **`papers.html` crashed on load** — `renderTabs()` read `data.papers` before the data was fetched, so the page showed nothing. Caught by the jsdom test.
2. **Answer key rendered as a 34px-wide column** — solution `<div>`s were direct children of a CSS grid, so they were placed in the number column. Fixed by wrapping them.
3. **Lesson page had a syntax error** (stray `"` instead of `'`) — would have left the page permanently on "Loading chapter…". Now caught by check #4 above.
4. **Mobile TOC overflowed 553px on a 375px screen** — grid item used implicit `min-content`; fixed with `minmax(0,1fr)` and `min-width:0`.
5. **`chapter.html` header links overflowed** at 320–360px — replaced inline links with a wrapping nav.
6. **Stray space in the wordmark** ("Axiom V") and a plural-agreement slip in the homepage status line.
7. **Maths corrupted by CSS uppercasing** — derivation titles are formulas, and `text-transform:uppercase` rendered `s = ut + ½at²` as "S = UT + ½AT²". Different symbols, different physics. Caught by reading a screenshot rather than by a test, which is why the figure and derivation screenshots are now part of the review routine.
8. **Lesson text ghosted through the sticky header** at 97% opacity on mobile, making the nav unreadable while scrolling; the header is now opaque and the mobile nav is a single swipeable row instead of three wrapped ones.

### Design decisions worth flagging for review
* **No dark mode, no framework, no build step for the site itself.** `public/` is still plain static files; the build script only generates data.
* **`site.css` and `ax.js` are shared** — the four legacy pages (`index`, `chapter`, `papers`, `progress`) now load them, which is why the whole site finally looks like one product.
* **Progress counts only published chapters.** The denominator is the number of topics in lessons that exist (25 today), not 282. Ticking a roadmap topic can no longer inflate the percentage past 100%.
* **`localStorage` writes are wrapped** and report failure to the user ("This browser blocked local storage…") instead of silently losing the tick.

---

## What is still not done

Stated plainly, because the alternative is the thing this branch was built to fix.

* **32 chapters** have no lesson. They have accurate, syllabus-mapped topic lists (`chapter.html`) and nothing more.
* **113 papers** do not exist.
* **Zero Chemistry chapters** are written. Chemistry's s-/p-block and gaseous-state units are formative-only in CBSE 2026–27; the directory notes this, but no lesson covers them.
* **Diagrams cover only the three published chapters** — 11 original SVGs in total. The 34 unwritten chapters have none, obviously, and within the published chapters the coverage is one diagram per major topic, not a full figure set.
* **Diagrams were checked visually, not by an accessible-technology audit.** Each has a `viewBox`, a `<title>`, a `<desc>` and a caption, and the checker enforces the first two, but no screen reader was run against them.
* **No screen-reader testing** on real assistive technology; no Safari/iOS test (Chromium 92 was the only build installable in this environment).
* **`main` is still unrelated in history** to this branch. Deployment requires a deliberate reconciliation decision by a maintainer; nothing here deploys or force-pushes.
* **Not deployed.** No Cloudflare credentials, no `wrangler deploy`, no DNS change.

## Recommended review order

1. `public/data/chapters.js` — the single source of truth for what is published
2. `build/curriculum/physics-01.mjs` — the markup and syllabus-note pattern
3. `public/lesson.html` and `public/papers.html` — the two renderers
4. `scripts/check-site.mjs` — what is and is not machine-verified
5. Spot-check two numerical solutions by hand (suggestions: Physics 1 paper 4 Q12(c), Physics 2 paper 2 Q10)
