# Brief: iOS 27.3.1 update to existing iOS 27.3 post (UPDATE, no new page)
- Slug / URL: /phones/ios-27-3-whats-new-should-you-update/ (unchanged; file src/content/posts/ios-27-3-whats-new-should-you-update.mdx)
- Type / Region / Category: news / both / phones
- Primary keyword: ios 27.3 (unchanged, one URL). Secondary: ios 27.3.1, ios 27.3.1 security update, should I update iphone, ios 27.3.1 exploited
- Search intent: "Is there a new iOS update, is it urgent, and how do I install it safely?"
- Reader: iPhone 11+ owner who saw headlines about a possibly exploited flaw and wants to know whether to update today.
- Title options (<=70): (1) "iOS 27.3.1 fixes a possibly exploited flaw: update now?" (55) (2) "iOS 27.3.1 security fix: what it patches and how to update" (58). NEVER flatly "exploited".
- Description options (70-160): (1) "Apple released iOS 27.3.1 on 21 December 2026 with security fixes for iPhone 11 and later. See what it patches, who is at risk and how to update." (2) "iOS 27.3.1 fixes three security issues, one Apple says may have been exploited in targeted attacks. Here is what to do, and what about iOS 27.3 features."
  (Writer: check char counts.)
- Must-cover outline (H2s, in order):
  1. Lead (2-3 sentences, as of 22 Dec): iOS 27.3.1 released 21 Dec, iPhone 11 and later, security fixes; update soon; most people are not targeted.
  2. iOS 27.3.1: what Apple fixed (table: component | CVE | what Apple says | exploitation statement)
     - MobileBackup CVE-2026-145459: crafted SQLite database, code execution; Apple "aware of a report that this issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27.3"; fix restricts folders where SQLite databases are processed during backup. Credit to Citizen Lab is Apple's (say "Apple credits..."), only if confirmed on 150281.
     - boringssl CVE-2026-114015: privileged network position may intercept traffic; Apple makes no exploitation statement.
     - WebKit CVE-2026-145443: a site may determine your IP address when Private Relay is on; no exploitation statement.
     - Source: https://support.apple.com/en-us/150281 (CVE IDs appear only there).
  3. Should you update now? Plain answer: yes, install soon; "may have been exploited" is Apple's wording, targeted individuals, not mass attacks per Apple. No spyware attribution, no Lockdown Mode cure claims.
  4. How to update (steps): back up first (link), Settings > General > Software Update, charge/Wi-Fi, if stalls see Apple page.
  5. Older iPhones: iOS 18.7.13 also released 21 Dec for iPhone XS, XS Max, XR; Apple's security content for it was not opened/listed on pages we checked - say so plainly.
  6. iOS 27.3 features (existing content kept, trimmed): what's new, feature table, Callouts (au/us), usage limits.
  7. 26.7.4 section REWRITTEN (see writer fixes).
- Writer fixes required (stale content):
  - Intro line "iOS 26.7.4 also got security fixes the same day, so staying on it is still patched" (line ~36 area) and FAQ "Is iOS 26.7.4 still getting security fixes?" and section "Stay on iOS 26.7.4 or move to 27.3?": re-open https://support.apple.com/en-us/150142 and https://support.apple.com/en-us/100100 to verify. Brief note from Grace: 100100 lists only iPadOS 26.7.4, no iOS 26.x. If 26.7.4 iOS claim cannot be verified, remove/correct it everywhere (description, intro, FAQ, section, sources title).
  - Replace "Neither page says whether any issue was exploited" - now false for 27.3.1 (Apple does make a "may have been exploited" statement for CVE-2026-145459 on versions before 27.3). Keep Apple's line that it does not disclose issues until patches are available only if still on page.
  - Say "as of 22 Dec" for status claims.
  - Add sources: 150281, 100100 (keep 149076, 150141, 118575; keep or drop 150142 per verification).
  - Update updatedDate via `date +%FT%T%:z`; leave pubDate. Update title, description, faq (add: "What is iOS 27.3.1?", "Was iOS 27.3.1 exploited?" answered with Apple's exact "may have been" wording, "Which iPhones get it?").
  - Length: news 250-600; aim ~600, modest extension acceptable. Trim feature list to keep it focused.
  - Write targetKeyword unchanged. Keep hero image. No emoji, AU English.
- Our edge: a clear "possibly exploited" explanation with exact Apple wording, plain what-to-do steps, honest note on unverified older-device (18.7.13) security content.
- FAQ candidates: What is iOS 27.3.1 / Should I update now / Was this flaw exploited / Which iPhones get it / What about iPhone XS and XR.
- Official sources: https://support.apple.com/en-us/150281 ; https://support.apple.com/en-us/100100 ; https://support.apple.com/en-us/150141 ; https://support.apple.com/en-us/150142 ; https://support.apple.com/en-us/149076 ; https://support.apple.com/en-au/118575
- Internal links to: /phones/iphone-backup-icloud-vs-computer/ ; /phones/siri-ai-excluded-apps-privacy-settings/ ; /phones/iphone-duo-esim-only-how-to-switch/ ; /phones/iphone-battery-health-normal-percentage/ ; /phones/iphone-storage-almost-full-what-to-delete/ (update needs free space) ; /phones/before-you-wipe-your-old-phone-checklist/ (optional)
- Internal links from (older pages to edit, check category folders in URLs): iphone-backup-icloud-vs-computer ("back up before you install iOS 27.3.1"); iphone-storage-almost-full-what-to-delete ("free space before an update"); iphone-battery-health-normal-percentage; child-iphone-setup-ios-27-screen-time (anchor "latest iOS 27.3.1 update"); got-a-data-breach-notice-what-to-do (optional, security hygiene). Anchors: "iOS 27.3.1 security update".
- Price research needed? No.
- Keywords.md: keep 'ios 27.3' row, no new row; mention 27.3.1 as secondary.
- Risk: legal/accuracy. Do not attribute to any spyware vendor or government; do not claim Lockdown Mode protects or cures; do not say "actively exploited".
