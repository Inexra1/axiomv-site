# AxiomV platform setup

## What is included
- Static learning site in `public/`.
- Chapter directory with 37 Class XI entries: 14 Physics, 9 Chemistry and 14 Mathematics.
- Topic maps aligned to the **CBSE 2026–27** Class XI subject syllabi. These are navigation/syllabus maps, not full lesson content.
- One dedicated long-form lesson page: Physics Chapter 1, Units and Measurements.
- Reusable chapter roadmap pages for the remaining 36 entries.
- Browser-local progress tracking; no registration or account sync.
- A 100-mark practice-paper **blueprint planner**, not a question bank or answer-key system.
- Optional daily-quote Worker with India-local daily cache and fallback response.
- A custom 404 page and dependency-free link/data checks.

## Curriculum basis
The current topic maps are based on the official CBSE 2026–27 Class XI syllabi:
- Physics: https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Physics_SecP2_2026-27.pdf
- Chemistry: https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Chemistry_SecP2_2026-27.pdf
- Mathematics: https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Maths_SecP2_2026-27.pdf
- Curriculum landing page: https://cbseacademic.nic.in/curriculum_2027.html
- NCERT textbook portal: https://ncert.nic.in/textbook.php

Chemistry's 2026–27 syllabus identifies selected s-/p-block and gaseous-state material as formative-only. These are not represented as additional summative chapter entries. The NCERT textbook and CBSE syllabus are not identical documents; lesson pages must label the distinction.

## Daily quote service (optional)
The static site works without the quote Worker. To enable the optional API:
1. Create a Cloudflare KV namespace, e.g. `wrangler kv namespace create QUOTES`.
2. Deploy `workers/daily-quote.js` as a separate Worker.
3. Bind the KV namespace as `QUOTES` and enable a Workers AI binding named `AI`.
4. Set the homepage `axiomv-quote-api` meta content to the deployed `/api/daily-quote` URL.
5. Keep credentials out of browser code. Configure account-level rate limits/abuse controls before making the AI endpoint public.

The Worker returns a fallback quote if AI or KV is unavailable. It caches one generated quote by India-local calendar date when KV is configured. The Worker has not been deployed or connected to a live Cloudflare account in this repository session.

## Registration and progress
All study resources remain open without registration. Progress currently uses browser local storage; it is not account-synced. Do not add a sign-in wall. If cross-device sync is added later, it must remain optional and use a properly secured authentication/database service.

## Content status and publication standard
- Only Physics Chapter 1 currently has a dedicated long-form lesson page.
- The other 36 chapter entries are roadmaps, not completed notes.
- The paper planner creates a blueprint only. There are no published complete chapter papers or answer keys yet.
- Before marking any chapter complete, write original explanations, definitions, diagrams, derivations where applicable, worked solutions, topic checks and revision material; verify every answer independently.
- Before publishing a question paper, include actual questions, mark allocations, a complete answer key and worked solutions, and review the total marks and syllabus scope.
- Do not copy NCERT textbook pages or paid question banks.

## Development and deployment
The active development branch is `build/axiomv-complete-remediation`. The production `main` branch has unrelated Git history and has not been modified. Do not force-push, merge histories, or deploy without a deliberate migration/review plan. The GitHub Actions quality workflow runs `node scripts/check-site.mjs` on development pushes and pull requests.
