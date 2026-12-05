# AxiomV

A free, independent Class 11 learning website for Physics, Chemistry and Mathematics, built against the CBSE 2026–27 Class XI syllabus and the current NCERT textbooks.

## Principles
- All learning resources remain free; there are no premium tiers or paywalls.
- Reading and studying never require registration.
- Progress is stored locally in the visitor's browser and is not synced.
- There is no AI tutor or chatbot. The only optional AI feature is one cached homepage quote per India-local day.
- A topic roadmap is not a lesson. A chapter is labelled **Lesson published** only when the lesson text exists.
- Practice papers are published only when all five papers and every answer key are written and machine-checked.

## What is published

| | Physics | Chemistry | Mathematics | Total |
|---|---|---|---|---|
| Chapters mapped | 14 | 9 | 14 | 37 |
| Full lessons | 2 | 0 | 1 | 3 |
| Five-paper sets | 2 | 0 | 1 | 3 |

`public/data/chapters.js` is the source of truth; the homepage, directory, progress page and About page all read their counts from it, so the stated status cannot drift from reality. Check it — or `node scripts/check-site.mjs` — rather than trusting this table, which will age.

## Project layout
- `public/`: static site served by Cloudflare static assets.
- `public/assets/`: shared `site.css` and `ax.js` runtime.
- `public/lesson.html`: data-driven lesson renderer.
- `public/papers.html`: five-paper viewer with separate answer key.
- `public/data/chapters.js`: chapter directory, topic maps, status flags.
- `public/data/lessons/*.js`, `public/data/papers/*.js`: **generated** data. Do not hand-edit.
- `build/curriculum/*.mjs`: lesson source (compact markup).
- `build/papers/*.mjs`: paper source (questions, solutions, marking schemes).
- `build/lesson-builder.mjs`: parser and generator.
- `scripts/check-site.mjs`: dependency-free test suite.
- `scripts/serve.mjs`: dependency-free local server.
- `workers/daily-quote.js`: optional daily quote Worker.

## Writing a chapter

1. Copy `build/curriculum/physics-01.mjs` and replace the content.
2. Copy `build/papers/physics-01.mjs` and write five genuinely different papers.
3. Add original diagrams to `build/figures/<chapter-id>.mjs` and derivations to `build/derivations/<chapter-id>.mjs`; reference them with `{{figure:key}}` and `{{deriv:key}}`.
4. Run `node build/lesson-builder.mjs` — it refuses to emit a paper that does not total 100 marks or that has a question without a solution.
5. Run `node scripts/check-site.mjs`.
6. Preview with `node scripts/serve.mjs`.

The builder patches `public/data/chapters.js` (topics, status, path, keywords) from the authored source, so the directory cannot claim a lesson that does not exist.

### Lesson markup
```
## Heading            -> h3
#### Heading          -> h4
- item                -> bullet list
1. item               -> numbered steps
= formula             -> formula block
> callout / >> warn / >>> success
| a | b |             -> table (first row = header)
```ex                 -> worked example (Q:/S:/A:/C: lines)
```html               -> raw HTML escape hatch
**bold** *italic* `code` [text](url)
```

Two block types live in their own files so that diagrams and derivations stay
reviewable and are not buried inside prose:

- `build/figures/<chapter-id>.mjs` exports `figures = { key: { caption, svg } }`.
  A lesson body references one with a bare `{{figure:key}}` line. The builder
  rejects a figure with no `viewBox`, no `<title>`, a short caption, or any
  external resource, because all four break mobile, screen readers, print or
  offline reading.
- `build/derivations/<chapter-id>.mjs` exports `derivations = { key: { title, steps, after } }`,
  referenced with `{{deriv:key}}`. Steps render as a numbered, reasoned list.

Every published lesson must carry at least one original diagram and at least one
derivation; `check-site.mjs` fails the build otherwise.

## Local quality check
Requires Node.js 20 or newer:

```sh
node scripts/check-site.mjs
node scripts/serve.mjs     # http://localhost:8080
```

The checks verify: local links, duplicate ids, inline-script syntax, chapter counts, lesson completeness (objectives, worked examples, **at least one original diagram and one derivation**), figure safety (`viewBox`, `<title>`, caption, no external resources), five papers per set, **exactly 100 marks per paper**, a solution for every question, no duplicate questions, and consistency between directory status and files on disk.

## Development and deployment
Work happens on `arena/ebd63e34-axiomv-site`. The existing `main` branch has unrelated history and is not modified by this work. Before deployment a maintainer must decide how to reconcile the production branch with this development tree. Do not force-push or deploy without a reviewed deployment plan.

## Curriculum sources
Use the current academic-session documents, not cached or prior-year copies:
- CBSE 2026–27 curriculum: https://cbseacademic.nic.in/curriculum_2027.html
- NCERT textbooks: https://ncert.nic.in/textbook.php

AxiomV is independent and is not affiliated with NCERT, CBSE, CISCE or any government body.
