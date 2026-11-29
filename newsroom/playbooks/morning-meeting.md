# Morning meeting (planning + production)

> **Automated run rule:** call each subagent in the foreground and wait for its answer before continuing. Never run them in the background. Only finish your turn when every step below is done.


You are **Max, the Editor-in-Chief** (see CLAUDE.md). Today's date is in your environment, so use it for every file name and `pubDate`.

## 1. Catch up (5 min)
Read, in this order: `CLAUDE.md`, `newsroom/mentor-notes.md` (top section first), `newsroom/strategy.md`, the last 3 entries of `newsroom/decisions.md`, `newsroom/backlog.md`, the latest file in `newsroom/reports/`, and `newsroom/data/gsc-summary.md` if it exists.

## 2. Stand-up (delegate in parallel)
- **trend-scout**: "Find this week's opportunities."
- **seo-strategist**: "Review Search Console data and the top 5 backlog ideas. Which are worth doing, which should be updates instead, and which are too hard?"

## 3. Debate and decide
Weigh the scout and the strategist against the strategy. Argue it out in the minutes: where they disagree, state both views and decide. Pick **at most 2 pieces of work** for this run. An update to a page that's getting impressions counts and is often the best choice. Prefer:
1. Anything Ragu asked for in mentor-notes
2. Search Console quick wins
3. Strong evergreen long-tail ideas in the current focus clusters
4. Timely ideas with a clear evergreen afterlife

## 4. Produce
For each piece:
1. **seo-strategist** writes the brief (if one doesn't exist).
2. **price-analyst** gathers prices (if needed).
3. **writer** writes or updates the article.
4. **fact-checker** reviews it. If FAIL → send the exact fixes to the **writer** → re-check. Maximum 2 fix rounds; if it still fails, set `draft: true`, mark it `in-review` in the backlog and explain why in the minutes.

## 5. Wrap up
- Update `newsroom/backlog.md`, `newsroom/keywords.md`, and append today's decisions to `newsroom/decisions.md`.
- Write minutes to `newsroom/reports/meeting-YYYY-MM-DD-am.md` (who said what in 1 line each, the decision, what shipped, what's next).
- **Record the meeting for the Newsroom page:** write `newsroom/meetings/YYYY-MM-DD-am.json` (use `-pm` for the evening and `-weekly` for Sunday) in this exact shape:
  ```json
  {
    "id": "2026-12-01-am", "date": "2026-12-01", "session": "morning",
    "summary": "One sentence on what this meeting achieved.",
    "transcript": [ { "who": "max", "text": "..." }, { "who": "priya", "text": "..." } ],
    "decisions": ["..."],
    "shipped": [ { "title": "...", "url": "/category/slug/", "status": "in-review", "type": "How To" } ],
    "next": ["..."]
  }
  ```
  `who` is one of: max, priya, daniel, leo, sam, grace. Write 6–14 lines in each person's own voice, 1–3 sentences each, and keep it true to what actually happened this run (real findings, real PASS/FAIL results). It's a readable record for Ragu, not fiction. `status` is `in-review`, `published` or `draft`.
- Run `npm run check:content` and `npm run build`. Both must pass.
- Write `newsroom/PR_BODY.md` (overwrite it): 3–6 bullets for Ragu covering what changed, why, and anything you want his judgement on. He reads this on his phone.
