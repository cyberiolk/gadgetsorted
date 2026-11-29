# GadgetSorted.com: AI Newsroom Tech Blog

A fast, SEO-ready tech blog for **Australia and the US** (fix guides, price comparisons, deals, buying guides), run by a team of Claude agents that meet twice a day and open pull requests for you to approve.

```
GitHub Actions (7am + 5pm Sydney, plus a Sunday review)
   └─ Claude Code = Max, the Editor-in-Chief
        ├─ Priya  · trend-scout      → what people need this week
        ├─ Daniel · seo-strategist   → Search Console + briefs
        ├─ Leo    · price-analyst    → real, verified AU/US prices
        ├─ Sam    · writer           → articles
        └─ Grace  · fact-checker     → PASS/FAIL quality gate
   └─ commits to branch newsroom/drafts → one PR you review on your phone
Cloudflare Worker (static site + private /newsroom) → preview link for drafts, production on merge to main
```

## Stack
Astro 7 (static, very fast, great Core Web Vitals) · MDX content · sitemap · RSS · JSON-LD (Article, Breadcrumb, FAQ, ItemList) · AU/US region hubs · auto-hiding expired deals · AdSense slots (off until approved).

## Setup (about 30–45 min)

### 1. Brand it
Brand is set to **GadgetSorted** (gadgetsorted.com). To tweak, edit **`src/site.config.ts`** and replace `TODO`s in `src/pages/*.md`. Add your photo at `public/images/authors/ragu.jpg` and a 1200×630 `public/og-default.png`. The site URL is set in one place: the `SITE_URL` env var (step 3), with a fallback in `astro.config.mjs`.

### 2. GitHub
Create a **public** repo and push this folder to `main` (public = unlimited free Actions minutes; secrets stay hidden). Turn on GitHub → Settings → Emails → *Keep my email address private*.

### 3. Cloudflare (Worker with static assets; config in `wrangler.jsonc`)
1. **Move gadgetsorted.com's DNS to Cloudflare (domain stays registered at SiteGround):**
   - Cloudflare dashboard → **Add a domain** → `gadgetsorted.com` → Free plan. Note the two nameservers it gives you (e.g. `xxx.ns.cloudflare.com`).
   - SiteGround → **Client Area → Services → Domains → gadgetsorted.com → Manage → Nameservers** → replace SiteGround's nameservers with Cloudflare's two. It usually takes from a few minutes to a few hours.
2. **Free email `hello@gadgetsorted.com`:** Cloudflare → gadgetsorted.com → **Email → Email Routing** → enable → add a rule forwarding `hello@` to your Gmail. No mailbox needed.
3. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
4. Build settings: Framework preset **Astro** · Build command `npm run build` · Output directory `dist` · Production branch `main`.
5. Environment variable (Production): `SITE_URL` = `https://gadgetsorted.com`. Node 22 is picked up from `.nvmrc`.
6. After the first deploy: project → **Custom domains** → add `gadgetsorted.com` and `www.gadgetsorted.com`, then redirect www → root (Rules → Redirect Rules → "Redirect from WWW to root" template).
7. Draft previews appear at `https://newsroom-drafts-gadgetsorted.ragu-k.workers.dev` (enable Settings → Build → Branch control → Builds for non-production branches). Bookmark it on your phone so you can read drafts before merging. Preview URLs are automatically marked `noindex` (`public/_headers`), so Google only indexes your real domain.

Included already: `public/_headers` (security headers, 1-year caching of build assets, noindex on previews) and `public/_redirects` (for when an article URL changes).

### 4. Connect Claude (uses your Max plan)
On your computer: `npm i -g @anthropic-ai/claude-code`, then run `claude setup-token` and copy the token.
GitHub repo → Settings → Secrets and variables → Actions:
- Secret **`CLAUDE_CODE_OAUTH_TOKEN`** = that token

Runs count toward your plan's usage limits. If you hit limits, drop the evening meeting (delete its cron line).

### 5. Search Console (do this once the domain is live)
1. Verify the domain in Google Search Console (DNS method) and submit `https://gadgetsorted.com/sitemap-index.xml`.
2. In Google Cloud: create a project → enable **Search Console API** → create a **service account** → download its JSON key.
3. In Search Console → Settings → Users → add the service account email as a **Restricted** user.
4. GitHub: secret **`GSC_SA_JSON`** = the whole JSON file; variable **`GSC_SITE`** = `sc-domain:gadgetsorted.com`.

### 6. First run
GitHub → Actions → **Newsroom** → *Run workflow* → `morning-meeting`. Watch the log, then review the PR.

## Your weekly routine (the "mentor" check-in)
1. Read the Sunday **weekly report** PR comment.
2. Write guidance at the top of **`newsroom/mentor-notes.md`** (commit from your phone in GitHub). Max reads it every meeting, and your notes override the strategy.
3. Review and merge the drafts PR. To approve an article, add `reviewedBy: ragu` to its frontmatter. That shows a "reviewed by a human editor" line, which is good for trust.

## Controls (GitHub → Settings → Variables)
| Variable | Effect |
|---|---|
| `NEWSROOM_PAUSED=true` | Stops all meetings |
| `AUTO_PUBLISH=true` | Skips PR review and pushes straight to `main`. Only turn this on after a month of consistently clean PRs |
| `GSC_SITE` | Search Console property |

Run a one-off task: Actions → Newsroom → Run workflow → add an instruction in **extra** (e.g. "Write a Click Frenzy laptop deals roundup for AU").

## Local commands
```
./ship.sh "message"  # pull latest, check, build, commit, push → Cloudflare deploys
./sync.sh              # pull latest from GitHub (merged AI articles)
npm run dev            # http://localhost:4321 (drafts visible)
npm run build          # production build into dist/
npm run check:content  # editorial lint (titles, banned phrases, prices, sources…)
npm run stale-prices   # price pages older than 14 days
```

## AdSense later
Apply when there are around 30+ strong articles, steady organic traffic and all policy pages are complete. Then:
1. Create `public/ads.txt` with the line AdSense gives you (`google.com, pub-XXXX, DIRECT, f08c47fec0942fa0`).
2. Set `adsense.enabled`, `client` and slot IDs in `site.config.ts`.
3. Turn on Google's consent message (AdSense → Privacy & messaging) for EU/UK visitors.
Cloudflare tip: leave Rocket Loader **off**, since it can interfere with ad scripts.

## Guardrails that protect the site
- One keyword per URL (`newsroom/keywords.md` + lint) → no cannibalisation
- Max 2 articles per meeting, 25 per week → no "scaled content abuse"
- Every price links to a retailer page that was actually fetched, with the date shown; stale prices get a warning
- No fake "hands-on testing" claims
- Fact-checker must PASS before anything merges

## Private Newsroom (/newsroom/)
Locked by an 8-digit code (Worker in `worker/`, config `wrangler.jsonc`). Setup: `npm run newsroom-pin`, then add in Cloudflare → Worker → Settings → Variables and Secrets:
`NEWSROOM_PIN_HASH` (Secret), `NEWSROOM_SECRET` (Secret), `GITHUB_TOKEN` (Secret; fine-grained, Contents + Pull requests read/write on this repo), `GITHUB_REPO` = `cyberiolk/gadgetsorted` (Variable), `PREVIEW_BASE` = `https://newsroom-drafts-gadgetsorted.ragu-k.workers.dev` (Variable).
