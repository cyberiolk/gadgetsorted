# Brief: Windows 11 Bluetooth hands-free calling not working in Phone Link after KB5135566
- Slug / URL: /software/windows-11-bluetooth-hands-free-phone-link-calls/
- Type / Region / Category: news / both / software
- Length: 250-400 words (news post; counts as half an article)
- Primary keyword: Windows 11 Bluetooth hands-free calling not working Phone Link
- Secondary: KB5135566 Bluetooth problem; Phone Link Calls tab error; Windows 11 Bluetooth speaker microphone missing; Windows 11 December update Bluetooth calls; Phone Link calling fix
- Search intent: find out whether the 8 December update broke my Bluetooth calls, whether Microsoft has confirmed it, and what (if anything) I can do now.
- Reader: Windows 11 user (home or small office) who installed the December update, still sees the phone paired over Bluetooth, but cannot make or take calls on the PC and may see an error in the Phone Link Calls tab. Has probably re-paired the phone already.
- Frontmatter hints: appliesTo ["Windows 11"] (writer to confirm affected versions from the release health pages); `updatedDate` only if revised; sources listed in frontmatter.
- Freshness note (required): add a visible line "Checked 2026-12-10, status as shown on Microsoft release health at that time" and tell the reader to check the page for changes.

## Title (<=70) and meta (70-160) options
- Title A: "Windows 11 Bluetooth Calls Failing in Phone Link After Update" (writer to count)
- Title B: "KB5135566: Bluetooth Hands-Free Calls Fail in Windows 11 Phone Link" (writer to count)
- Meta A: "Microsoft has confirmed that Bluetooth hands-free calling can fail after KB5135566. Here is the status, who is affected and what to do." (writer to count)
- Meta B: "Phone pairs but calls fail in Phone Link? Microsoft confirms a Windows 11 issue after the 8 December update. Here is what we know." (writer to count)

## Non-negotiable constraints (from Max)
- Facts must be verified by the writer on Microsoft release health before use: https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2 and the 26H2 and 24H2 status pages. If a detail is not on the opened page, leave it out.
- Facts to confirm: after KB5135566 (8 December) some PCs pair over Bluetooth but hands-free calling fails; speaker and microphone endpoints are missing; Phone Link Calls tab shows an error; status Confirmed; the only mitigation listed is for IT admins via Microsoft Support for business; fix "planned for a future update"; Phone Link update expected "short term". Use Microsoft's wording and attribute it.
- NO fix date or ETA beyond Microsoft's own words. NO uninstall-the-update advice. NO registry advice. NO invented workaround. If Microsoft lists no consumer step, say so plainly.
- NO prices. No hands-on claims ("based on Microsoft's release health notes and user reports" only if reports are sourced; otherwise Microsoft only).

## Must-cover outline (H2s, in order)
Opening (no H2, first 2-3 sentences): Microsoft has confirmed that after KB5135566 (8 December) some Windows 11 PCs pair with a phone over Bluetooth but cannot make hands-free calls. Say what this means for the reader and that no consumer fix exists yet (if the page confirms). Freshness line.
1. What Microsoft says is happening (symptoms: pairs fine, hands-free calling fails, speaker and mic endpoints missing, Phone Link Calls tab error; status Confirmed; which Windows versions as listed).
2. Who is affected (only what the page states; do not guess at hardware).
3. What you can do now (honest: Microsoft lists mitigation for IT admins only, via Microsoft Support for business; planned fix in a future update; Phone Link update "short term"). Work or school PC: ask IT. Music or other Bluetooth audio is not covered unless the page says so.
4. What to watch for (check Windows Update and the Microsoft Store for the Phone Link update; re-check the release health page). No dates.
Short region callouts below, then Related reading.

## Region callouts
- Not region-specific. One short `<Callout type="info">` that the issue applies in AU and the US alike. No carrier or consumer-law claims.

## Our edge
Top results will be Windows news sites repeating the Microsoft notice, plus forum threads that push uninstalling the update or registry edits. We stay on Microsoft's confirmed wording, state clearly that there is no safe consumer fix listed yet, give the "ask IT" route for work PCs, and add a dated freshness line. Competition: Windows Latest, BleepingComputer, Neowin, Microsoft Q&A. Fresh and news-led, so winnable if published quickly; expect decay once Microsoft ships the fix, then update the post rather than create another. Not in keywords.md before today.

## FAQ candidates (optional in a news post; max 3, only if word count allows)
1. Has Microsoft confirmed the Bluetooth calling problem? (status as on the page)
2. Is there a fix yet? (Microsoft: planned for a future update; Phone Link update short term)
3. Does Bluetooth music still work? (only if the page says; otherwise omit)

## Official sources to use (writer must open each)
- https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2
- Windows 11 26H2 and 24H2 release health pages (same site; writer to find via the 25H2 page)
- Microsoft's KB5135566 support article (writer to find via the release health entry)
- Not allowed: news sites, forums or competitor blogs.

## Internal links
- To -> /software/windows-11-24h2-end-of-updates-move-to-26h2/ (anchor: "which Windows 11 version you are on", natural placement near the affected-versions section)
- To -> /software/windows-11-pxhlpa64-driver-boot-loop/ (anchor: "another recent Windows 11 problem")
- To -> /software/windows-11-update-error-0x800f0993/ (anchor: "Windows update error 0x800f0993", for readers whose update will not install)
- From <- EDIT older post /software/windows-11-24h2-end-of-updates-move-to-26h2/: add one line near the end, "Already on the latest update and Bluetooth calls in Phone Link stopped working? See [Microsoft's confirmed Bluetooth hands-free calling issue](/software/windows-11-bluetooth-hands-free-phone-link-calls/)." Optional second back-link from /software/windows-11-pxhlpa64-driver-boot-loop/.

## Imagery (confirmed on the photo's own page, 2026-12-10)
Photo: "MacBook Pro beside iPad and iPhone turned on" by Firmbee.com (@firmbee). Page states "Free to use under the Unsplash License" (download button "Download free"; not Unsplash+). Photo ID 2mc2B5iX6as. Checked against all heroImage URLs in src: not used elsewhere. (Andrew Neel's cckf4TsHAuw was rejected: already the hero of iphone-backup-icloud-vs-computer.)
```yaml
heroImage: "https://images.unsplash.com/photo-1426024084828-5da21e13f5dc?auto=format&fit=crop&w=1600&q=80"
heroAlt: "A laptop with a tablet and a phone beside it on a desk"
heroSource: unsplash
heroCredit: "Firmbee.com / Unsplash"
heroCreditUrl: "https://unsplash.com/@firmbee?utm_source=gadgetsorted&utm_medium=referral"
heroLicenseUrl: "https://unsplash.com/license?utm_source=gadgetsorted&utm_medium=referral"
```
Writer: the scene shows a MacBook, iPad and iPhone, so keep alt text literal and do not imply it is a Windows PC. The page text gives no fuller description, so glance at the final render. If UNSPLASH_ACCESS_KEY is set, prefer `npm run find-image` output.

## Price research needed? No. Price-free.

Status: IN REVIEW (Sam 2026-12-10)
