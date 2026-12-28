# Handoff — W0EMZ Club Website

The living status file. AI tools read it before every task (`AGENTS.md`). The Owner decides what goes here.

## 1. What this is

The public website and officer tools of the Detroit Lakes Amateur Radio Club (W0EMZ). w0emz.org holds the public pages, calendar, agendas, minutes, announcements and newsletter; only officers sign in. HamClubOnline runs the member side (roster, dues, directory, event signups, members-only files), and w0emz.org only reads from it.

## 2. Decisions locked with the Owner

- Dec 26, 2026: the build plan and its defaults are approved (see Source docs).
- Dec 27, 2026: governance installed from `shauncarlson79/ai-governance-kit` with the Gemini review (Shaun's choice) and without the `issue-triage` and `manager` skills, to keep the repo small. They can be added later from the kit.
- Dec 27, 2026: officers edit w0emz.org with EmDash, a ready-made CMS, instead of a custom admin. It is tested on Cloudflare's free plan first; the $5 a month plan is approved if needed.

## 3. Infrastructure

- Astro and TypeScript on Cloudflare Workers, with EmDash as the CMS. Nothing is deployed yet.
- D1 and R2: `w0emz-prod-db` and `w0emz-prod-media` for the live site, `w0emz-preview-db` and `w0emz-preview-media` for previews. `cloudflare.config.ts` picks the preview pair with `--mode preview`.
- `package.json` pins four newer helper packages under `overrides` to clear security warnings in EmDash 1.8.0 and Astro. Drop each one when `npm audit` stays clean without it.
- HamClubOnline (read-only source for roster and events), Brevo (club email), groups.io (member discussion)

## 4. Still open (Owner)

- [x] Apply the GitHub settings in `docs/branch-protection.md` (Dec 27, 2026)
- [x] Get board approval for the paid Gemini key and add it as the `GEMINI_API_KEY` repository secret (Dec 27, 2026)
- [x] Make this repo public and turn on the `main` ruleset (Dec 27, 2026)
- [ ] Limit the Claude GitHub App to the club's repositories
- [ ] Google Cloud project behind that key: a budget with email alerts (Billing → Budgets & alerts), and a daily request quota on the Generative Language API (APIs & Services → Quotas) so a runaway run has a ceiling. Billing export to BigQuery only if per-run costs need a closer look; each run's job summary already shows tokens and estimated cost.

## 5. Next tasks for AI (in order)

1. Shaun: add `build`, `test`, `lint` and `dependency audit` to the `main` ruleset's required checks.
2. Shaun: decide whether to add the kit's `node` and `cloudflare-workers` permission entries to `.claude/settings.json`.
3. Google sign-in for officers, then the rest of the build plan's stages.

## 6. Source docs

- Build plan, scope questionnaire and Stitch design: links are kept in the Claude project, not here, because this repo is public. Ask Shaun for access.
- `AGENTS.md`, `GOVERNANCE.md`, `docs/ai-lessons.md`
