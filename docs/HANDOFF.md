# Handoff — W0EMZ Club Website

The living status file. AI tools read it before every task (`AGENTS.md`). The Owner decides what goes here.

## 1. What this is

The public website and officer tools of the Detroit Lakes Amateur Radio Club (W0EMZ). w0emz.org holds the public pages, calendar, agendas, minutes, announcements and newsletter; only officers sign in. HamClubOnline runs the member side (roster, dues, directory, event signups, members-only files), and w0emz.org only reads from it.

## 2. Decisions locked with the Owner

- Dec 26, 2026: the build plan and its defaults are approved (see Source docs).
- Dec 27, 2026: governance installed from `shauncarlson79/ai-governance-kit` with the Gemini review (Shaun's choice) and without the `issue-triage` and `manager` skills, to keep the repo small. They can be added later from the kit.

## 3. Infrastructure

Approved in the build plan (Dec 26, 2026); nothing is scaffolded yet:
- Astro and TypeScript on Cloudflare Workers, with D1 (database) and R2 (photos, public documents)
- HamClubOnline (read-only source for roster and events), Brevo (club email), groups.io (member discussion)

## 4. Still open (Owner)

- [ ] Apply the GitHub settings in `docs/branch-protection.md`
- [ ] Get board approval for the paid Gemini key, then add it as the `GEMINI_API_KEY` repository secret. Reviews are skipped until it exists.
- [ ] Decide whether this repo goes public, stays private, or moves to a paid GitHub plan. Branch rules do not work on a private repo on the free plan.
- [ ] Limit the Claude GitHub App to the club's repositories
- [ ] Google Cloud project behind that key: a budget with email alerts (Billing → Budgets & alerts), and a daily request quota on the Generative Language API (APIs & Services → Quotas) so a runaway run has a ceiling. Billing export to BigQuery only if per-run costs need a closer look; each run's job summary already shows tokens and estimated cost.

## 5. Next tasks for AI (in order)

1. With the foundation stage: add `build`, `test`, `lint` and `dependency audit` jobs to `.github/workflows/ci.yml`, and the kit's `node` and `cloudflare-workers` permission entries to `.claude/settings.json`.
2. In the same stage: give preview builds their own test database and storage, so previews never touch real member data.

## 6. Source docs

- [Build plan](https://claude.ai/artifact/HMtgxG998AXGjfX47QWnKJ)
- [Scope questionnaire](https://docs.google.com/document/d/1YI0hKdQlFp6-mcFOFLXlASGYct-Bmy2tzybGpM-qUwU/edit)
- [Design in Stitch](https://stitch.google.com/projects/10014283944156820226)
- `AGENTS.md`, `GOVERNANCE.md`, `docs/ai-lessons.md`