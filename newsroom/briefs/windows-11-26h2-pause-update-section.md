# Brief: UPDATE, add "pause or delay the 26H2 rollout" section
- Slug / URL: /software/windows-11-24h2-end-of-updates-move-to-26h2/ (existing: src/content/posts/windows-11-24h2-end-of-updates-move-to-26h2.mdx). Edit this page only. No new page.
- Type / Region / Category: fix-guide / both / software
- Primary keyword: update windows 11 to 26h2 (unchanged; no new keyword, no keywords.md change)
- Secondary: delay windows 11 26h2 update; pause windows 11 update; stop windows 11 26h2 automatic update
- Search intent: 24H2 owner who sees 26H2 is rolling out automatically and wants to hold off for a short, safe time (busy week, work deadline, waiting for a driver) without being left unpatched.
- Reader: Windows 11 Home/Pro user on 24H2 or 25H2, nervous about a big feature update landing mid-task. Has probably seen the "Pause updates" button.
- Frontmatter changes: bump updatedDate to 2026-12-01 (pubDate is also 2026-12-01; keep it valid); add source KB 5121772 (writer must open it first); add source https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26H2 if quoted. Keep targetKeyword. Add "Checked on 2026-12-01" to the new section (not the whole page unless every other claim is rechecked).
- Title/meta: keep current title and description. Only change if the writer can fit a pause mention within limits (title <=70, meta 70-160); not required.

## Grace's constraints (verbatim, non-negotiable)
- Say "up to 35 days at a time". Source: KB 5121772. Path: Settings > Windows Update > Pause updates > Pick a date. The writer MUST open KB 5121772 and confirm path and wording before use.
- Do not say "indefinite" or "can't repeat". No Group Policy, no registry.
- Pausing is only a delay. 24H2 Home/Pro security updates have already ended (last one 13 Oct 2026 per the page), so update within the pause window.
- Work/school PCs are managed: ask IT.
- Back up and stay on power before updating.
- Include a "when to see a pro" line.
- AU/US callouts only if something genuinely differs (expected: none; skip them).
- No "we tested" or hands-on claims.

## Rollout wording (flag for the writer)
- Grace could NOT find "automatic delivery expands from 18 Nov 2026 to unmanaged 24H2/25H2 PCs" on any page she opened. She found only the 29 Sep "gradual rollout over the next few months".
- Writer must open https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26H2 and either (a) quote the exact release-health line with its date, or (b) drop the 18 Nov date entirely and say "Microsoft says 26H2 is rolling out gradually". Do not paraphrase an unconfirmed date. Check the existing page for any unverified rollout claim too.

## Where it goes and outline
Insert after "Step 2: If 26H2 doesn't appear" and before "Step 3" (or directly before "Before you start" if the writer finds that reads better). New H2:
1. H2 "Want to wait? How to pause the 26H2 update" (sentence case)
   - Answer in 2 sentences: you can pause Windows updates for up to 35 days at a time from Settings > Windows Update > Pause updates > Pick a date (as confirmed on KB 5121772). It only delays; it does not make 24H2 safe.
   - Numbered steps from KB 5121772, exact current labels only.
   - Plain warning (Callout type="warning"): 24H2 Home/Pro already gets no security fixes, so a pause leaves you unpatched. Pick a date, then update before it ends. Pausing also holds back any security updates that would apply to your build (writer to state only what KB says).
   - Before you update when the pause ends: back up, keep laptops plugged in.
   - Work/school PC: managed by your organisation; the option may be missing or controlled. Ask IT; don't try workarounds.
   - When to see a pro: Pause option missing/greyed out on a personal PC, update keeps failing (link /software/windows-11-update-error-0x800f0993/), or you can't back up.
   - Footer line: "Checked on 2026-12-01 against Microsoft's KB 5121772."
2. Add one FAQ: "Can I pause the 26H2 update?" (answer matches the section; no indefinite claim).
3. Optional one-line pointer in Step 1 or "Common mistakes": "Pausing isn't a fix; see how to pause" anchor link to the new heading.

## Our edge
Top results are Microsoft pages and generic "how to stop Windows updates" blogs, many pushing Group Policy/registry/service-disable hacks. We give the safe 35-day pause only, and say plainly that on 24H2 the pause is a short countdown, not a solution. Competition: Microsoft Support, Windows Central, How-To Geek. Low risk because we are adding to a page we already target.

## FAQ candidate
- Can I pause the 26H2 update? Yes, for up to 35 days at a time per KB 5121772, but 24H2 Home/Pro no longer gets security updates, so use the time to prepare, not to stay.

## Official sources (writer must open each)
- KB 5121772 (Microsoft Support): Pause updates path and the 35-day limit. Confirm the URL on opening; use the exact URL the page shows.
- https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26H2 (rollout wording)
- Existing sources stay.
- Not allowed: competitor blogs, news sites, forum tips.

## Internal links
- To -> /software/windows-11-update-error-0x800f0993/ (anchor: "update error 0x800f0993") inside the new section's pro/trouble line (link already exists in Step 2; add a second contextual use only if natural).
- To -> /software/secure-boot-certificates-expired-what-to-check/ is optional, only if relevant. Do not force.
- From <- none required (page is already linked). This is an edit, not a new article.

## Imagery
Unchanged (existing hero stays).

## Price research needed? No.

Status: DRAFTED (Sam 2026-12-01)
