# GitHub AI Rankings — Operations Guide

The `/github` section is a curated, weekly-refreshed leaderboard of open-source AI
projects. It is separate from the AI tool directory: only tools that live on GitHub
(and fit one of four categories) are included.

## Pages

| URL | Content |
|---|---|
| `/github` | Hub: stats, four category cards, top 20 table, methodology, FAQ |
| `/github/[category]` | `coding`, `agents`, `local-llm`, `rag` — 10 repos each |
| `/zh/github`, `/zh/github/[category]` | Chinese versions |

Pages are statically generated with `dynamicParams = false` and `revalidate = 86400`.
The data is imported from `data/github_rankings.json` at build time, so there are no
runtime GitHub API calls.

## Data

- `data/github_repos_seed.json` — the curated list (40 repos). Each entry has
  `repo`, `category`, `name`, `why_zh`, `why_en`, `tags`. This is the file to edit
  when adding or removing a project.
- `data/github_rankings.json` — generated snapshot: stars, forks, language, license,
  last push, rank, history, `stars_7d`. Do not edit by hand; the refresh script owns it.

Categories: `coding`, `agents`, `local-llm`, `rag` (10 repos each, active only).

## Scripts

```bash
node scripts/github/verify-candidates.js   # check candidate repos via GitHub API
node scripts/github/build-snapshot.js      # rebuild rankings from seed + verified cache
node scripts/github/refresh.js             # weekly refresh from the live GitHub API
node scripts/github/build-charts.js        # regenerate article SVGs in public/images/github/
```

`refresh.js` uses `curl` because Node's fetch fails on this Windows machine's TLS
stack (`CRYPT_E_NO_REVOCATION_CHECK`). It appends a history point when the last one
is at least 5 days old, computes `stars_7d` against a baseline at least 7 days old,
and keeps the last good row if a repo request fails. If at least half the requests
fail, it exits non-zero and the workflow does not commit.

`build-charts.js` is intentionally **not** part of the weekly job. The charts are
figures inside articles that cite a specific snapshot date, so they stay pinned to
that date. Run the script manually when you write or update an article; the ranking
pages themselves always read the latest JSON.

## Weekly automation

`.github/workflows/refresh-github-rankings.yml` runs every Monday at 03:17 UTC and
can be triggered manually (`workflow_dispatch`). It uses the built-in
`GITHUB_TOKEN` (1,000 requests/hour per repository) and commits
`data/github_rankings.json`. The commit triggers the normal Netlify deploy.

Requirements: the workflow needs `contents: write` (already set). If `master` has
branch protection that blocks direct pushes, switch the commit step to open a PR
instead.

## Adding a repo

1. Add an entry to `data/github_repos_seed.json` with bilingual `why_zh`/`why_en`.
2. Verify it is active and not archived:
   `node scripts/github/verify-candidates.js` (uses `scripts/github/candidates.json`).
3. Rebuild the snapshot: `node scripts/github/build-snapshot.js`.
4. Rebuild charts only if you are also updating the articles; otherwise leave them
   pinned to the article snapshot.
5. `npm run build` and check `/github/[category]`.

Keep each category at 10 active repos. If a repo is archived, replace it instead of
leaving the category with 9 entries — the UI counts only non-archived repos while
the stats total includes every row in the JSON.

## Articles

Two bilingual articles reference the snapshot:

- `github-open-source-ai-ranking-2026` — category-by-category analysis
- `open-source-ai-coding-assistants` — comparison of the 10 coding projects

Sources live in `scripts/temp_blog6/*.md`; `node scripts/temp_blog6/build.js`
regenerates `data/new_blog_posts_batch6.json` and `data/blog_zh_batch6.json`.
`scripts/sync-blog-posts.js` loads batch 6, and `seed_db3.js` fills the Chinese
translations during deploys.

## Caveats

- Stars measure attention, not quality. The UI flags projects with no commit in
  180 days and labels `NOASSERTION` licenses as custom.
- `stars_7d` stays `null` until a second weekly snapshot exists.
- Do not add thin per-repo pages. The value is the curated ranking and commentary;
  mass-generated pages are an SEO liability.
- The charts are one-hue ranked bars with direct labels, generated from the same
  JSON so they cannot drift from the table.
