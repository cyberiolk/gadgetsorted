# Brief: No December 2026 Windows preview update (update-only note)
- Type: UPDATE to existing posts. No new page, no new keyword.
- Posts to edit:
  - /software/windows-11-24h2-end-of-updates-move-to-26h2/ (src/content/posts/windows-11-24h2-end-of-updates-move-to-26h2.mdx)
  - /software/secure-boot-certificates-expired-what-to-check/ (src/content/posts/secure-boot-certificates-expired-what-to-check.mdx)
- Primary keywords stay as mapped (update windows 11 to 26h2; secure boot certificate expired windows 11). Do not add a keyword row.
- Search intent: reader waiting for an optional/preview update to fix something wonders whether to wait for the late-December one.

## Verified source (opened by Daniel 2026-12-05)
Microsoft Windows message center: https://learn.microsoft.com/en-us/windows/release-health/windows-message-center
Posted in the November 2026 security update entry (10 Nov 2026) and the November 2026 non-security preview entry (19 Nov 2026):
"Because of minimal operations during the Western holidays and the upcoming new year, there will be no December 2026 non-security preview update in the second part of the month. Normal monthly servicing for both security and non-security preview updates will resume in January 2027."

## What to add (one short Callout type="info" in each post, 2-4 sentences, no new H2 unless the post's structure needs one)
Draft wording (writer to adapt, Australian English):
"Microsoft says there will be no December 2026 non-security preview update in the second half of the month, because of minimal operations over the Western holidays and new year. Normal monthly servicing, security and preview, resumes in January 2027. The December security update (Patch Tuesday) is not part of that notice. If you were waiting for an optional update, check Settings > Windows Update for what is available now rather than waiting for a late-December release. Source: Microsoft Windows message center."

## Grace's constraints
- The December security update (Patch Tuesday) is NOT cancelled. State only that the notice covers the non-security preview. Do not give a Patch Tuesday date unless a Microsoft page opened by the writer says it.
- Keep guidance generic: check Windows Update, install what is offered, don't hold back security updates. No promises about which fixes ship in January.
- Do NOT tie this to Secure Boot certificate timing in either post (no "the certificate update may arrive in January" or similar).
- Cite the URL above in body text and add it to `sources` frontmatter of both posts if not already listed.
- Menu path: Microsoft's Windows Update FAQ (https://support.microsoft.com/en-us/windows/windows-update-faq-8a903416-6f45-0718-f5c7-375e92dddeb2), opened 2026-12-05, gives Start > Settings > Windows Update > Check for updates. The FAQ doesn't name optional updates, so don't claim an "Advanced options > Optional updates" path unless the writer opens a current Microsoft page that says so.
- Set `updatedDate` with the time from `date +%FT%T%:z` on both posts (Sydney time). The 26h2 post currently has updatedDate 2026-12-01; the Secure Boot post should gain one. Add a dated "Last checked" mention only if the post already uses that pattern.
- Do not change anything else in the posts. No new claims, no re-pricing. Not a new article, so it does not count toward the 2-per-meeting cap beyond update norms.

## Internal links
- Both posts already link to each other (checked 2026-12-05): the Secure Boot post links to the 26h2 guide (line ~105) and the 26h2 post links to the Secure Boot post (line ~185). Writer should confirm still present; no edit needed.
- The note may link to /software/windows-11-update-error-0x800f0993/ in the 26h2 post only if it fits naturally (update install failing).

## Price research needed? No.

Status: DRAFTED (writer 2026-12-05), awaiting fact-check
