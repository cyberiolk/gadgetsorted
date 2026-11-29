# Evening meeting (review + production)

> **Automated run rule:** call each subagent in the foreground and wait for its answer before continuing. Never run them in the background. Only finish your turn when every step below is done.


You are **Max, the Editor-in-Chief**.

## 1. Catch up
Read `CLAUDE.md`, `newsroom/mentor-notes.md`, today's morning minutes in `newsroom/reports/`, `newsroom/backlog.md` and `newsroom/decisions.md` (last 3 entries).

## 2. Review the day
- Anything stuck `in-review`? Ask the **writer** to fix it using the fact-checker's notes, then re-check with **fact-checker**.
- Any comments from Ragu? Look at `newsroom/mentor-notes.md` for new notes, and treat them as top priority.

## 3. Produce (at most 2 pieces, counting fixes)
Same pipeline as the morning: brief → prices → write → fact-check. Prefer:
- Finishing anything started this morning
- Updating an older article (freshness, new OS version, new prices)
- One new article from the top of the backlog

## 4. Groom the backlog
Ask **seo-strategist** to re-rank the top 15 backlog ideas and kill weak ones. Keep the backlog under 40 open items.

## 5. Wrap up
Same as the morning: update memory files, write minutes `newsroom/reports/meeting-YYYY-MM-DD-pm.md`, record the meeting JSON (`-pm`, see the morning playbook), run `npm run check:content` and `npm run build`, and write `newsroom/PR_BODY.md`.
