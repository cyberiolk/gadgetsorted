# Brief: Windows 11 December update fails with error 0x800f081f (Microsoft investigating)
- Slug / URL: /software/windows-11-december-update-error-0x800f081f/
- Type / Region / Category: news / both / software (counts as half an article)
- Primary keyword: windows 11 december update error 0x800f081f
- Secondary: KB5135566 fails to install; 0x800f081f windows 11 update; windows update stuck 99% fails; KB5127936 october preview update; windows 11 december 2026 update fails to install
- Search intent: "My December update keeps failing at 99% with 0x800f081f. Is this known, is it me, what should I do?"
- Reader: Windows 11 (24H2/25H2/26H2) owner whose KB5135566 download works but install fails and retries. Probably tried restarting.
- Published as-of: write "as of 12 December 2026, Sydney time" and the Microsoft PT time-stamp. Re-check status on the day.

## Verified this session (fetched 2026-12-12 Sydney)
Source 1: Microsoft Learn release health, Windows 11 25H2 (https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2), page updated_at 2026-12-12 02:08 UTC.
- Entry title: "December 2026 security update might fail with error 0x800f081f". Summary: "This installation error is observed only on devices that had previously installed the October 2026 preview update."
- Status: Investigating. Opened 2026-12-11, 17:35 PT. Last updated 2026-12-11, 17:50 PT.
- Originating update: OS Build 26200.10248, KB5135566, 2026-12-08.
- Body: "Microsoft is investigating reports that some Windows devices might repeatedly fail to install the December 2026 security update (KB5135566) and later updates. An initial investigation indicates that affected devices had previously installed the October 2026 preview update (KB5127936). Affected devices might successfully download the December update but encounter error 0x800f081f during installation. In some cases, installation might progress to 99% before failing."
- Next steps: "Microsoft is investigating the installation failures and potential mitigations. More information will be provided as it becomes available."
- Affected platforms: Client Windows 11 26H2, 25H2, 24H2 (26H1 is NOT listed). Server: None.
- No workaround, no mitigation, no ETA is published.

Source 2: Microsoft Support KB5135566 (https://support.microsoft.com/help/5135566), fetched.
- Released December 8, 2026. Builds 26300.10248 (26H2), 26200.10248 (25H2), 26100.10248 (24H2).
- IMPORTANT: the KB page does NOT mention 0x800f081f. Its known issues list only Bluetooth hands-free calling and an Autodesk Desktop Connector issue. So do not say the KB page confirms the error; only the release health page does. Writer must say so plainly.
- Prereqs: 26H2 needs KB5124010 or later; 24H2/25H2 need KB5060842 or later. (Optional, only if space allows.)

## Hard rules for this post
- Only Microsoft sources: the two above. No BleepingComputer, forums or Reddit.
- Writer must re-open both Microsoft pages before writing and quote only what they say. Re-check the entry status: if it changed from Investigating (e.g. Mitigated or Resolved), rewrite to match, change title and time-stamp.
- NO invented workarounds. Do not suggest DISM, SFC, uninstalling KB5127936, hiding updates, registry edits or resets for this error. Say plainly: "Microsoft has not published a workaround. We won't guess."
- What you CAN say, as common-sense safety, clearly separated from Microsoft's words: don't repeatedly force reinstalls or run risky repair commands on the strength of this entry; keep Windows Update running and check back. Keep this to one sentence and label it as our advice, not Microsoft's.
- Do not claim the cause. Microsoft says "an initial investigation indicates" a link to the October preview update. Quote that hedge.
- "How to check if you're affected": Microsoft's description is the symptom (download works, install fails with 0x800f081f, may reach 99%). Check Settings > Windows Update > Update history for failed KB5135566 entry; only use menu paths already verified in our published guides ("Settings > Windows Update", "Update history"). If you can't confirm the October preview update (KB5127936) is installed from a Microsoft page, don't give a check method beyond "Update history" listing it.
- Don't name KB5127936 as a cause. It is "the October 2026 preview update (KB5127936)" that affected devices "had previously installed".
- No hands-on claims. No "we tested". 250-600 words.
- Australian English. Callout type="info": same worldwide notice in AU and US.
- Don't tell the reader to skip security updates.

## Title (<=70) and meta (70-160)
- A: "Windows 11 December Update Fails With Error 0x800f081f" (53)
- B: "KB5135566 Fails With 0x800f081f: What Microsoft Has Said" (55)
- Meta A: "Microsoft is investigating Windows 11 December update failures with error 0x800f081f, some stopping at 99%. Here is what it says, as of 12 December." (about 148, writer to count)
- Meta B: "Windows 11 KB5135566 failing with 0x800f081f? Microsoft lists it as under investigation. Who is affected, what is known and what isn't." (about 135, writer to count)

## Must-cover outline (H2s, in order)
Opening (no H2, answers intent in 2-3 sentences): Microsoft says the December update KB5135566 can repeatedly fail with 0x800f081f, status Investigating, affected PCs had installed the October preview update, no workaround published. Then the time-stamp line: "As of 12 December 2026, Sydney time. Microsoft last updated this entry on 11 December, 17:50 PT."
1. What Microsoft says (symptoms: download works, install fails, sometimes at 99%; the October preview link; hedged language).
2. Who is affected (26H2, 25H2, 24H2; 26H1 not listed; devices that had KB5127936; "some" devices).
3. What we don't know yet (no cause, no mitigation, no date; KB5135566's own page doesn't list it).
4. What to do now (honest: nothing official; check Update history; don't run random repair tools; check back at the release health page; work PCs -> IT). Link to our generic fix ladder with a caveat: /software/windows-11-update-error-0x800f0993/ is a different error code with a different Microsoft entry, so don't assume its fixes apply. 
5. Related: other December issues, one line each with links: Phone Link calling now fixed (/software/windows-11-bluetooth-hands-free-phone-link-calls/), PxHlpa64.sys boot loop resolved by KB5135566 (/software/windows-11-pxhlpa64-driver-boot-loop/).
6. FAQ (frontmatter faq, not necessarily rendered as H2).

## Our edge
Search results are largely forum threads and "fix" listicles with unverified commands. We give a time-stamped, Microsoft-only status with a clear "known / unknown" split, the 26H1 exclusion and a note that the KB page omits it. Competition: BleepingComputer, Windows Latest, Neowin, Microsoft Q&A (news-led, will be faster). Rating: medium-hard for head term; winnable as an updated status page. Plan to revisit when Microsoft changes the status (updating this page, not a new one).

## FAQ candidates (answers only from Microsoft's text)
1. Has Microsoft confirmed the 0x800f081f error? (Status Investigating, opened 11 Dec 2026 17:35 PT.)
2. Which Windows versions are affected? (26H2, 25H2, 24H2 listed; 26H1 not listed.)
3. Is there a workaround? (Microsoft hasn't published one; says more information will be provided.)
4. Why does it stop at 99%? (Microsoft says "in some cases" it may reach 99% before failing; no cause given.)
5. Is this the same as 0x800f0993? (Separate Microsoft entries; different code. Microsoft doesn't link them.)

## Official sources (frontmatter `sources`)
- Microsoft Learn: Windows 11, version 25H2 known issues and notifications https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2
- Microsoft Support: December 8, 2026 update, KB5135566 https://support.microsoft.com/help/5135566
(Optionally also the 24H2 and 26H2 release-health pages if the writer re-fetches them and they show the same entry. If not fetched, don't list.)

## Internal links
- To (3 required, plus 1): /software/windows-11-update-error-0x800f0993/ (anchor "Windows update error 0x800f0993 guide"), /software/windows-11-bluetooth-hands-free-phone-link-calls/ (anchor "Phone Link calling fix"), /software/windows-11-pxhlpa64-driver-boot-loop/ (anchor "PxHlpa64.sys boot loop"), optional /software/windows-11-24h2-end-of-updates-move-to-26h2/ (anchor "which Windows 11 version you are on").
- From (edit these older articles):
  1. /software/windows-11-update-error-0x800f0993/ (src/content/posts/windows-11-update-error-0x800f0993.mdx): REQUIRED. Add one line near the top after the first paragraph or in the "When to stop" section: "Seeing 0x800f081f on the December update (KB5135566) instead? That's a separate issue Microsoft is investigating, see [Windows 11 December update error 0x800f081f](/software/windows-11-december-update-error-0x800f081f/)." Add `updatedDate` from `date +%FT%T%:z`.
  2. /software/windows-11-bluetooth-hands-free-phone-link-calls/: in the "If the update won't install" section (see the other brief).
  3. /software/windows-11-pxhlpa64-driver-boot-loop/: one-line "Related: December update failing with 0x800f081f".
- Keywords: the 0x800f0993 row stays; do not retarget that page.

## Imagery (hero)
- Unsplash neutral scene only (laptop on desk, person at a laptop, desk setup). Not a screenshot of an error, not a Microsoft logo or branded product.
- No UNSPLASH_ACCESS_KEY: writer uses WebFetch on https://unsplash.com/s/photos/laptop-desk, opens the chosen photo's page, confirms photographer, the images.unsplash.com URL and that it is free (not Unsplash+).
- Must differ from every hero already used. Photo IDs already used (do not reuse): 1499750310107-5fef28a66643, 1511467687858-23d96c32e4ae, 1516044734145-07ca8eef8731, 1544197150-b99a580bb7a8, 1549206464-82c129240d11, 1557767382-97b28f5488e7, 1558864559-ed673ba3610b, 1585060282215-39a72f82385c, 1592890288564-76628a30a657, 1593733925160-6f78dc0be8b6, 1604357209793-fca5dca89f97, 1604869515882-4d10fa4b0492, 1606420187127-dae7c868fa7a, 1606904825846-647eb07f5be2, 1624571395775-253d9666612b, 1633265486064-086b219458ec, 1681383064412-171e5bee5f6e, 1703868175568-d5e194332ed4, 1709534644752-784aaf486afc, 1713942590404-d6981e63fb56, 1737868131532-0efce8062b43, 1745847768408-b7b83796cae6, 1752703515214-fb2d2fa7f4e6, 1753973170095-09e6a8515a0f, 1758274251589-fb70a3654a1b, 1758974643303-df01b895e6a7, 1784969301355-502222cb4703. Writer should re-grep `heroImage` in src/content/posts before choosing.

## Price research needed? No. Prices none, products none.

## Risk notes for Max
- Entry is hours old and "Investigating", so it may change before publish. Writer re-checks the page last.
- The KB5135566 page doesn't list the error: do not overstate.
- Competitors will be faster; our value is accuracy and updates.
- 0x800f0993 guide is edited only to add a link and an `updatedDate`; the post's claim that "KB5132061 fixed" stays as is.

Status: PUBLISHED 2026-12-12 (drafted by Sam, awaiting fact-check)
