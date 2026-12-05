# AxiomV

A free, independent Class 11 learning website for Physics, Chemistry and Mathematics.

## Principles
- All learning resources remain free; there are no premium tiers or paywalls.
- Reading and studying never require registration.
- Progress is currently stored locally in the visitor's browser and is not synced.
- There is no AI tutor or chatbot. The optional AI feature is limited to one cached homepage quote per India-local day.
- A chapter roadmap is not a substitute for a fully authored and reviewed lesson.
- The paper planner is a blueprint tool, not a question bank. Do not label papers or answer keys as available until complete and reviewed.

## Project layout
- `public/`: static site served by Cloudflare Pages/Workers static assets.
- `public/data/chapters.js`: chapter directory metadata and topic maps.
- `public/physics/units-and-measurements.html`: currently the only dedicated long-form lesson page.
- `workers/daily-quote.js`: optional daily quote Worker.
- `scripts/check-site.mjs`: dependency-free link and chapter-data checks.

## Local quality check
Requires Node.js 20 or newer:

```sh
node scripts/check-site.mjs
```

## Development and deployment
Work on `build/axiomv-complete-remediation`. The existing `main` branch has unrelated history and is not changed by this work. Before deployment, a maintainer must decide how to reconcile the current production branch with this development tree. Do not force-push or deploy this branch without a reviewed deployment plan.

## Curriculum sources
Use the current academic-session documents, not cached or prior-year copies:
- CBSE 2026–27 curriculum: https://cbseacademic.nic.in/curriculum_2027.html
- NCERT textbooks: https://ncert.nic.in/textbook.php

AxiomV is independent and is not affiliated with NCERT, CBSE, CISCE or any government body.
