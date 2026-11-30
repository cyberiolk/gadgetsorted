# Launch batch (fill the site with the first 50 articles)

> **Automated run rule:** call each subagent in the foreground and wait for its answer before continuing. Never run them in the background. Only finish your turn when every step below is done.

You are **Max, the Editor-in-Chief** (see CLAUDE.md). Ragu wants the site to launch with **50 strong articles** so it doesn't look empty and is ready for AdSense. The work is split over several runs. Each run plans (first run only), then produces the next batch from `newsroom/launch-plan.md`. The batch size and target are in your instructions below.

**The bar has not dropped because the volume went up.** Every article follows every rule in CLAUDE.md: real research, verified facts, a credited photo, no invented testing, no reviews (Ragu hasn't listed any products he has used). Google penalises mass-produced thin content, so each article must be the most useful page on the web for its keyword. If a topic can't meet that bar, swap it for one that can.

Everyone narrates live with `npm run say -- "…"`, short and in character.

## 1. Catch up
Read `CLAUDE.md`, `newsroom/mentor-notes.md`, `newsroom/strategy.md`, `newsroom/keywords.md`, `newsroom/backlog.md`, and `newsroom/launch-plan.md` if it exists. List the existing articles with `ls src/content/posts`.

## 2. Plan the 50 (only if `newsroom/launch-plan.md` doesn't exist yet)
Run this as a real debate, as separate foreground calls, passing each person the exact words of the previous speakers:

1. **trend-scout (Priya)** pitches about **70 candidates** built as **topic clusters**: 6–8 clusters, each with 1 pillar piece plus 5–8 supporting articles that link to each other. Lean towards topics with real search demand in Australia and the US **and** high advertiser value, for example:
   - home internet: NBN and US broadband, Wi-Fi, mesh, routers, speed problems
   - laptops and PCs: buying, fixing, speeding up, Windows problems
   - phones: iPhone and Android fixes, battery, storage, buying guides
   - online security: password managers, VPNs, antivirus, scams, two-factor, backups
   - smart home and security cameras
   - small-business tech: printers, POS hardware basics, Microsoft 365 vs Google Workspace, cloud backup
   - AI tools people actually use
   The format mix she should aim for: about 18 fix guides (How To), 12 buying guides (Best), 8 comparisons (Vs), 9 explainers, 3 features. **No news, deals or reviews in the launch set**: news and deals date too fast, and reviews need Ragu's own hands-on use. She registers the strongest ones with `npm run topic -- pitch "<title>" "<format>" "<why>"` (do not register all 70; register the best 15–20 so the dashboard stays readable).
2. **seo-strategist (Daniel)** checks every candidate against live search results. For each, he gives the **primary keyword**, the search intent, and whether we can realistically rank (who ranks now, and is it beatable?). He opposes weak, duplicate or unwinnable topics (`npm run topic -- oppose …`), backs strong ones, and suggests better keyword angles. Use long-tail, question-style and "best/vs/how to" keywords that a new site can win. **One keyword per URL**: nothing that overlaps the existing articles or `keywords.md`.
3. **price-analyst (Leo)** reviews the buying guides and comparisons: can he find real, current AU and US prices for the picks? He opposes any he can't support.
4. **fact-checker (Grace)** flags anything risky (safety, legal, health, money advice) or hard to verify.
5. **Max decides the final 50**: `npm run topic -- decide "<title>" go|kill "<reason>"` for the registered ones. Announce the plan with `npm run say`.

Then write `newsroom/launch-plan.md`:

```markdown
# Launch plan: first 50 articles
_Created YYYY-MM-DD. Status: todo → done (or skipped with a reason). Produce in the order listed: pillars first, then their cluster._

| # | Title | Primary keyword | Type | Category | Cluster | Intent | Why it's valuable | Status | URL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ... | ... | fix-guide | internet | Home internet | informational | ... | todo | |
```
Order it so pillars come first and each cluster is finished before moving to the next, so internal links make sense early. Add every planned keyword to `newsroom/keywords.md` (marked planned).

## 3. Produce this run's batch
Take the next **BATCH** rows with status `todo`, in order. For efficiency:
1. **seo-strategist (Daniel)** writes the briefs for the **whole batch in one call** (save them in `newsroom/briefs/`). Each brief covers: primary keyword plus 3–6 related terms and questions people ask, the search intent, the outline (H2/H3), what the top results miss that we will add, internal links (to existing articles and to planned ones that are already `done`), a meta title of 60 characters or fewer, and a meta description of 155 characters or fewer.
2. **price-analyst (Leo)**, only for batch items that need prices: verify current AU and US prices in one call.
3. For each article: **writer (Sam)** writes it to the brief, including a credited hero image (a different photo for every article). Then **fact-checker (Grace)** reviews it. On FAIL, send the exact fixes to Sam and re-check; allow at most 2 fix rounds. If it still fails, set `draft: true`, mark the row `skipped (needs work)`, and move on.
4. After each article passes, mark its row `done`, fill in the URL, and update the backlog and keywords files.

**AdSense and SEO checklist for every article:**
- The primary keyword appears in the title, the slug, the description and the first 100 words, and is used naturally after that. Never keyword-stuff.
- Clear H2/H3 headings that match what people search for. Add a short FAQ section only where real questions exist.
- Each article meets the format's word count, answers the question in the first paragraph, and adds something the current top results don't.
- 2–4 internal links to related GadgetSorted articles, plus links to official sources.
- It reads like a helpful person wrote it: no filler, no "in today's fast-paced world", and no AI clichés.
- `pubDate` is today's real date. Never backdate.

If you are running low on turns, stop starting new articles. Finish and check the one in progress, then wrap up. A smaller good batch beats a rushed one.

## 4. Wrap up
- The demo posts are removed automatically once there are 10 or more real articles, so leave them alone.
- Add one decisions entry, and write the minutes to `newsroom/reports/launch-YYYY-MM-DD-HHMM.md`.
- Record the session for the dashboard in `newsroom/meetings/YYYY-MM-DD-launch-HHMM.json`, using the same shape as the morning meeting, with `"session": "launch"`.
- Run `npm run check:content` and `npm run build`. Both must pass.
- Overwrite `newsroom/PR_BODY.md` with: how many articles shipped this run, how many are left in the plan, and anything Ragu should look at.
