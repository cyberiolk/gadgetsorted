# Brief: UPDATE Windows 11 Bluetooth hands-free calling / Phone Link to "Resolved"
- Slug / URL: /software/windows-11-bluetooth-hands-free-phone-link-calls/ (existing, keep slug, no new page)
- File: src/content/posts/windows-11-bluetooth-hands-free-phone-link-calls.mdx
- Type / Region / Category: news / both / software
- Primary keyword: windows 11 bluetooth hands-free calling not working phone link (already mapped, status stays published)
- Secondary: KB5143899; phone link we couldn't connect to your mobile device; windows 11 phone link calls tab not working
- Search intent: "Is it fixed, and what do I install?"
- Reader: Windows 11 owner whose Phone Link Calls tab or dial pad broke after the 8 Dec update (KB5135566), now wants the fix.
- Written: 2026-12-12 (Sydney). Updating counts as a win, not a new article (no cap use).

## Verified this session (fetched 2026-12-12, release health 25H2 page updated_at 2026-12-12 02:08 UTC; KB5135566 page)
- Status: **Resolved**, resolution KB5143899. Opened 2026-12-09 21:20 PT. Resolved 2026-12-11 14:00 PT. Last updated 2026-12-11 16:47 PT.
- Microsoft text: "This issue was resolved by Windows updates released December 11, 2026 (KB5143899), and later. We recommend you install the latest security update for your device..." and "If you install an update released December 11, 2026 or later, you do not need to use a workaround for this issue."
- Earlier updates: "a temporary mitigation is available for IT administrators" via Microsoft Support for business (unchanged).
- Affected platforms now: Windows 11 26H2, 26H1, 25H2 and 24H2. (Our old text said 26H1 had no entry. That is now wrong.) Server: None.
- Microsoft now says "Bluetooth audio devices like speakers and headphones are not impacted." (We previously said Microsoft was silent on this. Update that sentence and quote it.)
- Microsoft's current wording no longer mentions the Phone Link app update "in the short term". It names Windows updates only. Remove that claim from the post and FAQ.
- Not verified: KB5143899's own page was not fetched. Writer must fetch https://support.microsoft.com/help/5143899 and state only what it says (release date, build, how to get it). If it can't be fetched, say only what the release health page says.

## Edit list (writer)
1. Frontmatter title: change from "...Calls Failing in Phone Link After Update". Option A: "Windows 11 Bluetooth Calls in Phone Link: Fixed in KB5143899" (58). Option B: "Phone Link Bluetooth Calls Fixed: Install KB5143899" (51). Keep under 70.
2. Description (70-160): "Microsoft says the Windows 11 Bluetooth hands-free calling bug that broke Phone Link calls is resolved from 11 December. Here is what to install." (about 145, writer to count)
3. Add `updatedDate:` from `date +%FT%T%:z`. Keep original `pubDate`. Do not change `featured`.
4. Keep tags; add `kb5143899`. Update `appliesTo` to ["Windows 11 24H2", "Windows 11 25H2", "Windows 11 26H1", "Windows 11 26H2"] if schema allows free text (it already holds strings).
5. Add source: Microsoft Support KB5143899 (https://support.microsoft.com/help/5143899) if fetched. Keep the four release-health pages (26H1 page now relevant) and KB5135566. Re-fetch at least the 25H2 page before editing and quote only what it says.
6. Rewrite the intro (first 2-3 sentences): Microsoft lists the issue as Resolved. Install the 11 December update (KB5143899) or any later update and no workaround is needed. Add a time-stamp line: "Status as of 12 December 2026, Sydney time, per Microsoft release health (last updated 11 December, 16:47 PT). The status can change, so re-check the page."
7. Replace "What Microsoft says is happening" with a short past-tense summary (keep the symptom wording and Phone Link error text, add "speakers and headphones are not impacted").
8. Replace "Who is affected" with "Which Windows versions": 26H2, 26H1, 25H2, 24H2. Delete the 26H1 "no entry" sentence. Keep the link to the 26H2 move guide.
9. Replace "What you can do now" with "How to get the fix": Settings > Windows Update > Check for updates; install the latest update. Only use menu path text already used in our published guides or Microsoft's page ("Settings > Windows Update", "Check for updates"). Add: "Microsoft says if you install an update released December 11, 2026 or later you do not need a workaround." Add the IT-admin mitigation line for PCs not yet updated.
10. Add a short H2 "If the update won't install": link /software/windows-11-december-update-error-0x800f081f/ (new post, link only once it exists) and /software/windows-11-update-error-0x800f0993/. Be careful: do not say the 0x800f081f issue is related to Bluetooth. Microsoft lists them as separate issues.
11. Remove "What to watch for" bullets about waiting for a Phone Link update. Keep the Australia/US callout (single worldwide notice).
12. Update FAQ: (a) "Has Microsoft fixed it?" Yes, status Resolved 11 Dec 2026 via KB5143899. (b) "Do I need a workaround?" No if on 11 Dec update or later; IT-admin mitigation for older. (c) "Do messages and notifications work?" keep, per Microsoft. (d) New: "Are Bluetooth headphones affected?" Microsoft says speakers and headphones are not impacted.
13. Keep the PxHlpa64 related link.
14. Do not mention Ragu's testing. Do not claim it works for any individual; say "Microsoft says".
15. Keep word count 250-600 (news). No new image needed.

## Internal links
- To: /software/windows-11-update-error-0x800f0993/, /software/windows-11-24h2-end-of-updates-move-to-26h2/, /software/windows-11-pxhlpa64-driver-boot-loop/, /software/windows-11-december-update-error-0x800f081f/ (when published).
- From: new 0x800f081f news post links here (anchor "Phone Link calling fix").

## keywords.md
No new row. Row stays `published`. Max/Daniel note: keep status "published" and URL unchanged.

## Risk
Single-source (Microsoft) news; only restate. Date/time accuracy: Microsoft uses PT, convert nothing, quote PT as given.

Status: UPDATED 2026-12-12 (Sam, awaiting fact-check)
