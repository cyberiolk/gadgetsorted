# Brief: Windows 11 PxHlpa64.sys driver problem: check, prevent, recover
- Slug / URL: /software/windows-11-pxhlpa64-driver-boot-loop/
- Type / Region / Category: news / both / software
- Primary keyword: windows 11 pxhlpa64.sys not starting
- Secondary: pxhlpa64.sys windows 11; KB5127936 pxhlpa64; windows 11 won't start after update disc burning software; photoshop elements 9 windows 11 24h2 boot; roxio corel sonic windows 11 update problem
- Search intent: find out if my PC is at risk from this update issue, stop it happening, and recover if Windows already will not start.
- Reader: Windows 11 owner (24H2/25H2/26H1/26H2) with old disc-burning or Photoshop Elements software installed, who saw the Microsoft notice or a boot failure after KB5127936. Has not opened WinRE before.
- Frontmatter hints: appliesTo ["Windows 11"]; sources limited to microsoft.com, learn.microsoft.com, support.microsoft.com; no products, no prices (`price: 0` conventions if schema requires). Add a visible date stamp.

## Title (<=70) and meta (70-160)
- A: "Windows 11 PxHlpa64.sys Problem: Check Your PC and Recover" (writer to count)
- B: "Windows 11 Might Not Start With Old Disc-Burning Software" (writer to count)
- Meta A: "Old Roxio, Corel, Sonic or Photoshop Elements 9 software can stop Windows 11 starting after KB5127936. Check your driver and how to recover." (writer to count)
- Meta B: "Microsoft lists a PxHlpa64.sys issue on Windows 11. See if you are affected, how to prevent it and the WinRE recovery steps." (writer to count)

## Grace's constraints (verbatim, non-negotiable)
- Date-stamp near the top: "As of 4 December 2026, Microsoft lists this as Confirmed."
- Quote 'planned in the coming days' ONLY as Microsoft's words, attributed to Microsoft, about its planned resolution. Never state a fix date ourselves.
- Scope: Photoshop Elements 9 or older, or older Roxio/Corel/Sonic disc-burning software; PxHlpa64.sys driver version 3.1.16 or earlier; virtualization-based security (VBS) on; KB5127936 (released 2026-10-28); affects 24H2, 25H2, 26H1, 26H2. Wording: Windows "might not start" (not "will not").
- Prevention first: check C:\Windows\System32\drivers\PxHlpa64.sys > Properties > Details for the version; update or uninstall the affected software; then run Windows Update.
- Recovery: WinRE > Troubleshoot > Advanced options > Command Prompt. BitLocker recovery key warning before starting. Drive letter in WinRE may not be C:. Use Microsoft's EXACT commands; explain `ren` = rename, not delete. Then exit and Continue.
- When-to-stop section (see below).
- Symptom table.
- Do NOT suggest disabling VBS, BitLocker or Secure Boot, or uninstalling KB5127936.
- No hands-on claims; write "based on Microsoft's documentation".
- 250-600 words.
- Writer MUST open https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2, https://support.microsoft.com/help/5127936 and the Microsoft WinRE page (find the current URL on support.microsoft.com) before writing, copy the commands and menu paths only from them, and RE-CHECK the status again just before finishing. If status changed (Resolved, fix released), update the article and tell Max. If a page cannot be opened, omit that part and tell Max.

## Must-cover outline (H2s, in order)
1. Quick answer (2-3 sentences) plus date stamp: some PCs with old disc-burning software might not start after KB5127936; Microsoft lists it Confirmed as of 4 December 2026; check first, then update or remove the software.
2. Who is affected: scope bullets (software, driver 3.1.16 or earlier, VBS on, KB5127936, 24H2/25H2/26H1/26H2). Microsoft's "planned in the coming days" quoted as its words on a resolution.
3. Check and prevent before anything else: driver version steps; update/uninstall software; Windows Update. Order safest first.
4. What you will see (symptom table): symptom / likely meaning / what to do. Writer to take symptoms ONLY from Microsoft's wording; do not invent error screens. Include "Windows starts normally, no old software" = not affected as described; "Windows will not start" = recovery.
5. If Windows will not start: recovery in WinRE. Warning box first (BitLocker key may be asked: find it before starting; drive letter may not be C:). Exact Microsoft commands in code blocks with plain-English note on each (`ren` renames, nothing deleted). Exit, Continue.
6. When to stop and get help: asked for BitLocker key you cannot find; commands return errors or the file is not found; still will not start after Continue; work or school PC (ask IT); not comfortable in Command Prompt.
7. Short FAQ (optional if word count allows; skip first if over 600).

## Region callouts
None needed; issue is global. No AU/US difference.

## Our edge
Top results: Microsoft release-health and KB pages (accurate, terse, no check-first order), plus news sites (Windows Latest, BleepingComputer, Neowin) repeating the notice, some suggesting risky workarounds. We lead with a prevention check, a symptom table, a BitLocker and drive-letter warning, and a clear stop point. Competition: medium for the exact filename, low for long-tail "might not start after update". Winnable if first with a safe order. Not in keywords.md; Max to add as `briefed`.

## FAQ candidates
1. How do I check my PxHlpa64.sys version? (Properties > Details, per Microsoft)
2. Is this fixed yet? (status as of 4 Dec 2026: Confirmed; link release-health page)
3. Do I need to uninstall KB5127936? (No advice to; follow Microsoft's steps)
4. Does `ren` delete the file? (No, it renames it)
5. Will I lose files? (Writer: only state what Microsoft says; otherwise say recovery steps do not target personal files per docs, or omit)

## Official sources to use (writer must open each)
- https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2
- https://support.microsoft.com/help/5127936
- Microsoft WinRE / "Windows Recovery Environment" support page (find current URL)
- Microsoft BitLocker recovery key page if mentioned (support.microsoft.com)
- Not allowed: news sites, forums, competitor blogs.

## Internal links
- To -> /software/windows-11-24h2-end-of-updates-move-to-26h2/ (anchor: "move to Windows 11 26H2")
- To -> /software/secure-boot-certificates-expired-what-to-check/ (anchor: "what to check now the Secure Boot certificates have expired")
- To -> /software/windows-10-extended-security-updates-enrol/ (anchor: "Windows 10 Extended Security Updates"; for readers still on Windows 10)
- To -> /software/windows-11-update-error-0x800f0993/ (optional)
- From <- EDIT /software/windows-11-24h2-end-of-updates-move-to-26h2/: add a line "Have old disc-burning software? Check [the PxHlpa64.sys update issue](/software/windows-11-pxhlpa64-driver-boot-loop/) before updating."
- From <- EDIT /software/windows-11-update-error-0x800f0993/: one related line (optional).

## Imagery
Unsplash route in CLAUDE.md: `npm run find-image -- "laptop windows"` then `--pick <ID>` if key set; otherwise WebFetch unsplash.com/s/photos/<words>, open the photo page and confirm photographer, images.unsplash.com URL and free Unsplash License (not Unsplash+). Neutral laptop scene; unique photo.

## Price research needed? No.

Status: DRAFTED (Sam 2026-12-04)

---

## UPDATE BRIEF 2026-12-08 (Daniel) - refresh of the published post
Keyword unchanged: "windows 11 pxhlpa64.sys not starting". Same URL, no new page. Writer sets `updatedDate` to `date +%FT%T%:z` (with time; currently date-only 2026-12-04). Word cap for news (250-600) is lifted for this refresh to a sensible ~700 max; keep it tight. Max to decide if the type should stay `news`.

### Status re-check (non-negotiable)
- Writer MUST re-open https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-26h2 on the day of writing and state ONLY what it says, with the date read ("As of <date>, Microsoft lists this as ..."). Replace the 4 December stamp.
- Last read by Daniel's team: status Confirmed; Microsoft says resolution "planned in the coming days"; nothing seen about an 8 Dec update fixing it. This may have changed. Do not repeat it unless the page still says it. Never give our own fix date.
- If status is Resolved or a fix is listed, rewrite the top and tell Max.

### Add (in this order, after the existing recovery section)
1. **WinRE symptom-to-option table.** Columns: what you see / what it likely means (Microsoft's wording only) / option to use (from Microsoft's WinRE and KB5127936 pages only). Rows only for options Microsoft documents (for example Windows won't start and lands in recovery; Command Prompt route from the existing section; Startup Repair or other Advanced options only if Microsoft's page lists them for this issue). No invented error screens. Menu paths copied from Microsoft's current WinRE page.
2. **BitLocker recovery key and data-loss warning**, placed BEFORE the table and the commands. Say: find your BitLocker recovery key first (Microsoft account at account.microsoft.com/devices/recoverykey, work/school PC via IT; confirm on Microsoft's BitLocker page); Windows may ask for it in WinRE; without it the drive may stay locked; a wrong command or reset option can cause data loss; back up what you can first if the PC still starts. Do not tell readers to disable BitLocker. Link: "what to check now the Secure Boot certificates have expired" (/software/secure-boot-certificates-expired-what-to-check/) for BitLocker prompts.
3. **When to see a pro / get help** (expand the existing section): key not found, commands error or file not found, still won't start after Continue, work or school PC (ask IT), not comfortable in Command Prompt, data is irreplaceable (a repair shop or the PC maker; no recommendations of specific paid recovery services).
4. **OPTIONAL short "Point-in-time restore" section.** Include only if the writer can quote Microsoft's page https://learn.microsoft.com/en-us/windows/configuration/quick-machine-recovery/point-in-time-restore. Microsoft's docs conflict on default state and preview vs general availability, so: state only that the feature exists and what the page says on the day; attribute ("Microsoft's documentation says ..."); say "check whether it is available on your PC"; no promise it fixes this issue and no claim it is turned on by default. If the writer can't resolve the conflict, omit the section and tell Max.

### Constraints carried over (Grace)
- Still do NOT suggest disabling VBS, BitLocker or Secure Boot, or uninstalling KB5127936.
- Say "might not start", never "will not". Based on Microsoft's documentation; no hands-on claims; no medical/legal advice.
- Keep sources to microsoft.com, learn.microsoft.com, support.microsoft.com; add the point-in-time restore URL to `sources` only if used.
- Internal links: keep existing; add the Secure Boot post link above. Check that /software/windows-11-24h2-end-of-updates-move-to-26h2/ links back (existing edit item).
- Run check:content and build after edit.

Status: UPDATED (Sam 2026-12-08)
