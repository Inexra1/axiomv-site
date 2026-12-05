# AxiomV platform setup

## What is included
- Static learning site in `public/`.
- One chapter directory and shared chapter roadmap for 37 Class 11 chapter entries (14 Physics, 9 Chemistry, 14 Mathematics).
- Chapter 1 Physics has its own original lesson page. Other entries use a reusable roadmap/checklist page and must not be mistaken for fully written notes.
- Local study progress saved in the current browser only.
- 100-mark paper blueprint generator. It is a planning tool, not a reviewed question bank or answer-key system.
- Optional daily quote Worker in `workers/daily-quote.js`.

## Daily quote service (optional)
The current static site remains deployable without the quote Worker. To enable the AI quote API:
1. Create a Cloudflare KV namespace, for example `wrangler kv namespace create QUOTES`.
2. Create a separate Worker project for `workers/daily-quote.js` (or add it as the Worker entry point in a separate deployment).
3. Bind the KV namespace as `QUOTES` and enable a Workers AI binding named `AI`.
4. Deploy the Worker, then set the site's `AXIOMV_QUOTE_API` configuration to its `/api/daily-quote` URL. Do not put account tokens or API keys in browser code.
5. The endpoint caches one quote per date in KV. If AI fails, it returns a built-in fallback.

No Cloudflare account credentials or KV namespace IDs are available in this repository session, so the optional service is supplied as source and needs dashboard/CLI configuration before it can run.

## Registration and progress
All study resources remain open without registration. Progress currently uses browser local storage; it is not account-synced. Do not add a sign-in wall. If cross-device sync is added later, it must be optional and use a properly secured authentication/database service.

## Content review before launch
- Check chapter inclusion against the current academic session's official NCERT/CBSE syllabus; chapter lists can change.
- Write and review full original notes, worked solutions, five complete 100-mark papers per chapter, and answer keys before marking those resources as available.
- Confirm mathematical notation, numerical answers, diagrams and marking schemes with a subject reviewer.
- Do not copy NCERT textbook pages or paid question banks.
- Test all links and keyboard/mobile behaviour after deployment.
