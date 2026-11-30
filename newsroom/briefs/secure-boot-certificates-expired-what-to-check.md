# Brief: Secure Boot certificates have expired: what to check on your PC
- Slug / URL: /software/secure-boot-certificates-expired-what-to-check/
- Type / Region / Category: explainer / both / software
- Primary keyword: secure boot certificate expired windows 11
- Secondary: secure boot certificate update; secure boot not yet updated; windows security secure boot requires action; kek ca 2011 expired; windows production pca 2011 expired; secure boot certificates bitlocker recovery key
- Search intent: understand whether the already-expired Secure Boot certificates affect my PC, check my status, and know what (little) to do.
- Reader: Windows 10/11 owner who saw a Windows Security warning, a yellow status or a news story saying certificates expired. Worried the PC will stop booting or get no updates.
- Frontmatter hints: appliesTo ["Windows 11", "Windows 10"] (writer to confirm from the Microsoft pages); explainer format, no steps that touch firmware. Checked date line: "Checked 2026-11-30".

## Title (<=70) and meta (70-160)
- A: "Secure Boot Certificates Have Expired: What to Check on Your PC" (writer to count)
- B: "Expired Secure Boot Certificate in Windows 11: Do You Need to Act?" (writer to count)
- Meta A: "Microsoft's 2011 Secure Boot certificates have expired. See what it means, how to check your PC's status, and what not to do." (writer to count)
- Meta B: "Seen a Secure Boot warning? Your PC should still boot and update. Here is what the status means and when a firmware update matters." (writer to count)

## Grace's constraints (verbatim, non-negotiable)
- Reframe as ALREADY expired: KEK CA 2011 expired 2026-06-24, UEFI CA 2011 2026-06-27, Windows Production PCA 2011 2026-10-19 (from Microsoft support page 7ff40d33-95dc-4c3c-8725-a9b95457578e and 5079373; writer must re-open them).
- Most personal PCs update automatically; unupdated devices keep booting and getting normal updates but miss early-boot protections; some need OEM firmware update, maybe only in support period; quote 'Secure Boot should not be disabled to work around certificate expiration.'
- Windows Security app labels (Fully updated / Not yet updated / Requires action, Device security > Secure Boot) only from the Microsoft status page https://support.microsoft.com/en-us/topic/5ce39986-7dd2-4852-8c21-ef30dd04f046 which the writer must open, otherwise omit.
- Say yellow means nothing is broken.
- No registry or firmware flashing steps; save BitLocker recovery key first, labelled as our precaution; OEM pages only if opened; no hands-on claims.

## Must-cover outline (H2s, in order)
1. Quick answer (first 2-3 sentences): the certificates have already expired, but per Microsoft an unupdated PC keeps booting and receiving normal Windows updates; it only misses newer early-boot protections. Most personal PCs update automatically. Add "Checked 2026-11-30".
2. What expired and when (small table, our edge): KEK CA 2011 expired 2026-06-24; UEFI CA 2011 expired 2026-06-27; Windows Production PCA 2011 expired 2026-10-19. Writer must re-open Microsoft support pages 7ff40d33-95dc-4c3c-8725-a9b95457578e and 5079373 and confirm each date and wording before use.
3. What Secure Boot is, in two or three plain sentences (explainer), and why certificates matter, only as stated on the opened Microsoft pages.
4. What it means for you: what keeps working (booting, normal Windows updates) versus what you miss (early-boot protections). Quote exactly, if still on the opened page: "Secure Boot should not be disabled to work around certificate expiration." Reinforce: do not turn Secure Boot off.
5. How to check your status: only if the writer opens https://support.microsoft.com/en-us/topic/5ce39986-7dd2-4852-8c21-ef30dd04f046. Then give the Windows Security path (Device security > Secure Boot) and the labels exactly as listed there (Fully updated / Not yet updated / Requires action). If the page is not opened or does not confirm them, omit this section and the labels entirely.
6. What each status means: yellow means nothing is broken (state this plainly, as the status page supports it). Say what Microsoft says to do for each state; do not invent actions.
7. If your PC needs a firmware (BIOS/UEFI) update: some devices need an OEM firmware update, possibly available only while the device is in its support period (confirm on the opened page). Tell the reader to check the maker's own support page; name specific OEM pages (Dell, HP, Lenovo, ASUS, Microsoft Surface etc.) only if the writer opened them. NO firmware flashing steps, NO registry steps, NO command-line tweaks. Point to the maker's instructions and say when to ask a pro.
8. Our precaution before any firmware or Windows security change: save your BitLocker recovery key (check where it is stored in your Microsoft account or work/school account; confirm path on a Microsoft support page the writer opens). Label clearly as "our precaution", not a Microsoft requirement, unless the opened page says so.
9. When to see a pro: PC will not boot or loops into BitLocker recovery, status stuck at Requires action with no OEM update available, work or school PC (ask IT), dual-boot or Linux setups (state only what Microsoft pages say).
10. Common mistakes: disabling Secure Boot, flashing BIOS from random sites, editing the registry from forum posts, panicking at yellow, ignoring a managed-PC IT notice.
11. FAQ.

## Region callouts
- Not region-specific. One short info note: the same applies in AU and the US. Do not add consumer-law or warranty claims. If the writer mentions OEM support periods, describe Microsoft/OEM wording only.

## Our edge
Top results are Microsoft support pages (several, technical, framed as upcoming expiry), news stories and IT-admin blogs full of registry keys and PowerShell. We reframe as already expired, add a date table, say plainly what still works, say yellow is not broken, skip the risky steps entirely, and add the BitLocker precaution. Competition: Microsoft Support, Windows Central, BleepingComputer, Neowin, vendor pages. Medium-hard; winnable on "secure boot certificate expired what to do" and the Windows Security status wording. Not in keywords.md before today.

## FAQ candidates
1. Will my PC stop booting because the certificate expired? (per Microsoft, unupdated devices keep booting; writer to quote from opened page)
2. Should I turn off Secure Boot? (No. Quote Microsoft.)
3. What does "Not yet updated" or yellow mean in Windows Security? (only if status page opened; nothing is broken)
4. Do I need a BIOS update? (some devices do; check maker's page; no flashing steps here)
5. Do I need my BitLocker recovery key? (our precaution: save it first)

## Official sources to use (writer must open each before citing)
- Microsoft Support (expiry dates and impact): https://support.microsoft.com/en-us/topic/7ff40d33-95dc-4c3c-8725-a9b95457578e
- Microsoft Support (KB5079373): https://support.microsoft.com/help/5079373
- Microsoft Secure Boot status page (labels, Device security > Secure Boot): https://support.microsoft.com/en-us/topic/5ce39986-7dd2-4852-8c21-ef30dd04f046
- BitLocker recovery key help (Microsoft Support) for the precaution
- OEM support pages: only if opened by the writer
- Not allowed: competitor blogs or news sites.

## Internal links
- To -> /software/windows-11-update-error-0x800f0993/ (anchor: "Windows update error 0x800f0993", for readers whose update fails)
- To -> /software/windows-11-24h2-end-of-updates-move-to-26h2/ (anchor: "move to a supported Windows 11 version"), once published
- From <- EDIT /software/windows-11-update-error-0x800f0993/: one line "Seeing a Secure Boot warning instead? Read [what to check now the certificates have expired](/software/secure-boot-certificates-expired-what-to-check/)."
- From <- EDIT /software/windows-11-24h2-end-of-updates-move-to-26h2/ (after publish): same link in the "after the update" section.

## Imagery
No product. Unsplash route in CLAUDE.md: `npm run find-image -- "laptop security"` then `--pick <ID>` if key set; otherwise WebFetch unsplash.com/s/photos/laptop-security, open the photo page and confirm photographer, images.unsplash.com URL and free Unsplash License (not Unsplash+). Neutral scene, different photo from every other article.

## Price research needed? No. Price-free.

Status: DRAFTED (Sam 2026-11-30)
