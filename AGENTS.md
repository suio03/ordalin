# Ordalin project instructions

## Project identity

- The repository name is `ordalin`.
- The product and brand name is **Ordalin**.
- Treat Ordalin as the final selected name, not a working title or naming candidate.

## Sources of truth

- Follow `MVP_PLAN.md` for approved product scope, routes, data, ranking, and operational constraints.
- Follow `docs/design-system.md` for the approved **Quiet Radar** product design language.
- Use `docs/tokens.json` as the platform-neutral token source and `docs/design-tokens.css` as the web adapter.
- Follow `brand/BRAND_GUIDELINES.md` for the approved **Editorial Cut** logo; do not redraw or retype it.

## Implementation boundaries

- Support System, Light, and Dark appearance modes. System is the default; preserve the user's explicit choice and prevent a wrong-theme first paint.
- Keep the homepage search-first but not search-only; useful inventory must be visible without entering a query. The homepage is a category sidebar beside a column of shelves; the full catalogue lives at `/tools`.
- Use semantic tokens instead of introducing visual one-off values.
- Build hierarchy with three surface steps (page ground, raised cards and panels with `shadowCard`, quiet fills inside cards); keep raised surfaces clearly distinct from the ground in both themes.
- Green communicates active, freshness, or verified-positive state; it is not decorative brand fill.
- Do not add AI sparkles, glowing gradients, robots, literal radar graphics, blur-heavy glass, or fictional engagement metrics.
- Preserve the approved mobile orders. Homepage: search, horizontal categories, editorial shortlists, newest tools, category-group shelves (Find by goal and Collections live in the desktop sidebar and the mobile header menu). `/tools`: search, horizontal categories, catalogue filters and results, Collections, then editor picks.
- Page metadata (titles, canonical, robots, share tags) follows `docs/seo.md`; wrap new indexable pages in `withSocial()`.
- Editorial pages (`/best`, `/alternatives`, `/compare`) follow `docs/editorial-standard.md`. Write new articles as `status: "draft"`; only the maintainer publishes them.
- Approved 2026-11-05: pages the maintainer asks for (editorial, guides, skills, MCP) ship in the same session: set `status: "published"`, push to `main` after the local checks, then verify live. Unrequested pages still start as drafts.
- Exception (approved 2026-11-02): the unattended radar auto-publish run in `docs/radar-autopublish.md` imports tools and publishes guides directly, and pushes guide commits to `main`. It does not write editorial pages. The run is stopped since 2026-11-18 (job unloaded); the exception applies only if the maintainer turns it back on.

## ChatGPT experiments (maintainer, 2026-11-25)

- Some pages on this site are part of experiments on how ChatGPT picks pages. They are registered in another repo: `~/Documents/side-projects/gpt-researcher/experiments/` (one file per experiment) and `~/Documents/side-projects/gpt-researcher/tracking/pages.tsv` (the tracked URLs).
- Before changing the title, H1 or first sentence of a page, check `tracking/pages.tsv`. If the page is listed, do not change those three things; record the wanted change in the experiment's file there and tell the maintainer.
- For a term that has a file in `experiments/`, the target question, title, H1 and first-sentence rules in that file win over SERP research and over `lyl-keyword-launch` steps 1, 2 and 5.
- Problems the research sessions notice on this site but do not fix are in `~/Documents/side-projects/gpt-researcher/product-notes/ordalin.md` (it may not exist yet). When you pick one up, change its status there and add the date.
- New pages for this site are built in a session opened here, from research to launch (owner, 2026-12-01; until then they were built from `gpt-researcher` sessions). Run `lyl-keyword-launch` here. Its ChatGPT research steps (2a–2b) use the tools and records in `gpt-researcher` and follow that project's rules: ask ChatGPT only through Monid; quote the cost of every paid call, wait for the owner's approval, then report the actual cost; run Python that reads downloaded data with `-I`; read raw data (`rounds/*.jsonl`, `rounds/daily/`, `rounds/parts-*`) only through its scripts. Before running a tool read `gpt-researcher/tools/README.md`; for the conclusions read `summary.md` and `playbook-new-pages.md` there. List pages (`/best/...`) are written, reviewed and price-checked from `gpt-researcher` sessions, which add the data file here directly (owner, 2026-12-21); a session here only builds a new template when one is needed and changes database content. Rules: section 8 of `playbook-new-pages.md`.
- What a session here may write in `gpt-researcher`: the keyword's own files (`rounds/<date>-<slug>.*`, `rounds/parts-kw-<slug>/`, `tools/keywords/<slug>.tsv`, `experiments/<date>-<site>-<slug>.md`), one line in `tracking/spend.md` per paid run, and at launch a row in `tracking/pages.tsv` and `tracking/hit-rate.tsv`. Questions go into `tools/daily-questions.tsv` only after the owner approves the daily cost. Nothing else there: not its `CLAUDE.md`, `summary.md`, `hypotheses.md`, `playbook-new-pages.md`, `README.md` or the scripts in `tools/` (`.claude/settings.json` denies them). Never commit in `gpt-researcher`; its own session commits the research files when the owner says so.
- When a page launches, or a research round ends without one, add an entry to `gpt-researcher/product-notes/ordalin.md`: date, URL, launch time in UTC, commit, registration file, cost. The `gpt-researcher` session takes over daily tracking from there.

## Local verification

- `pnpm dev` uses ignored `wrangler.production.jsonc` for production D1/R2
  read-only preview when present; fresh clones use isolated local demo data.
  `pnpm dev:demo` always uses `.wrangler/demo`, initialized by `pnpm demo:setup`.
- Keep production configuration, secrets, database exports, and research bundles
  out of Git. Remote commands must explicitly select the private configuration.
- Do not test submissions, edits, deletions, seeds or migrations against production.
  Use isolated test fixtures for write paths; see `docs/environment.md`.
- About ranking has no public navigation entry. Guides is in the primary
  navigation and footer (approved 2026-10-31).

## Deployment

- Cloudflare Workers Builds deploys the `ordalin` Worker on every push to
  `main` (`pnpm run build:production`, then `pnpm run deploy:production`). The
  build variable `ORDALIN_WRANGLER_CONFIG` holds the base64-encoded
  `wrangler.production.jsonc`; the file itself stays out of Git. Non-production
  branch builds stay disabled because previews would bind production D1/R2.
- Pushing to `main` is a production deploy: apply migrations first when a
  change needs them, and push only when the maintainer asks.
- A maintainer can still deploy manually with `pnpm run deploy`. `pnpm deploy`
  is a built-in pnpm command and does not run this script.
- Do not rename the demo Worker in `wrangler.jsonc` or merge automated PRs
  that change it to match production.
- Deploy only when the maintainer asks, then verify the live homepage,
  `/submit`, sitemap and canonical URL.

## Catalogue research standard

- New manual and scheduled imports must follow `docs/catalog-profile-standard.md`. Granola is the approved content-depth reference; a short description and screenshot alone are insufficient.
- `analysis.profile` is required for publishable imports. Read the research contract even if an older Schedule prompt lists only the basic analysis fields.
- Use HTTP crawling for official-site content, then have Codex clean and verify the saved evidence into `analysis.profile`. Do not routinely re-read those pages through Computer Use.
- Capture one 1440 × 900 website preview per product through Cloudflare server-side Browser Rendering (`pnpm imports:screenshots`). Reuse valid captures. Never launch local Chrome or a temporary browser profile for imports.
