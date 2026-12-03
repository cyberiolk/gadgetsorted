# Brief: Transfer your authenticator app to a new phone (before you wipe the old one)
- Slug / URL: /software/transfer-authenticator-app-to-new-phone/
- Type / Region / Category: fix-guide / both / software
- Primary keyword: transfer authenticator app to new phone
- Secondary: move microsoft authenticator to new phone; google authenticator new phone transfer; authenticator app backup restore; lost old phone authenticator codes; 2fa new phone; authy new phone
- Search intent: move two-factor login codes to a new phone without getting locked out of accounts.
- Reader: someone about to swap phones (or already has), still holds the old phone or has lost it, worried the codes will not come across. Has probably restored a phone backup and found the app empty or the codes missing.
- Frontmatter hints: difficulty Medium; timeRequired "30-90 minutes"; appliesTo: name the app versions and OS actually checked on opened pages; toolsNeeded ["Old phone (working)", "New phone", "Wi-Fi", "Account passwords"].

## Status of research (honest note from Daniel)
Search-level only so far. No SERP competitor pages were opened this session, so the competition rating below is provisional. Writer must open every source and state only what it shows.

## Title (<=70) and meta (70-160)
- A: "Transfer Your Authenticator App to a New Phone Without Lockouts" (62)
- B: "Authenticator App on a New Phone: Move Your 2FA Codes Safely" (59)
- Meta A: "Moving to a new phone? Move your authenticator codes first: check each app's backup or transfer option, test every login, then wipe the old phone." (writer to count)
- Meta B: "Step-by-step: transfer Microsoft Authenticator and other 2FA apps to a new phone, what to do if the old phone is gone, and how to avoid lockouts." (writer to count)

## Must-open sources (writer opens each; no claim without an opened page)
- MANDATORY: Microsoft Authenticator support page, "Back up your accounts in Microsoft Authenticator": https://support.microsoft.com/account-billing/back-up-your-accounts-in-microsoft-authenticator-bb939936-7a8d-4e88-bc43-49bc1a700a40
- Microsoft restore page: https://support.microsoft.com/en-au/account-billing/restore-account-credentials-from-microsoft-authenticator-ce53096e-1e1c-4840-9e32-1618bc33cd43
- Microsoft Learn (work or school accounts): https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-transfer-authenticator-new-phone
- Google Authenticator: Google Account Help page on transferring codes / Google Authenticator support (find and open; do not rely on memory of the export QR flow)
- Apple and Google phone-move pages only if the article mentions them (e.g. what a phone-to-phone transfer does and does not carry); open before citing.
- Any third-party authenticator (Authy, 1Password etc.): only the vendor's own support page, opened. If not opened, do not name it.
- Not allowed: blogs, forums, Microsoft Q&A community answers, Reddit.

## Search-level findings to verify on the opened pages (do NOT state until confirmed)
- Microsoft Authenticator cloud backup needs to be turned on BEFORE the old phone is lost; backup stores credentials in a personal Microsoft account.
- Backups reportedly do not cross platforms (iOS to Android); on iPhone the backup uses iCloud settings (verify exact wording and requirements).
- Restore = install app on new phone, sign in with the backup account; Microsoft advises keeping the old phone until sign-ins are confirmed (verify).
- Work or school accounts may need extra steps or re-registration (verify on the Learn page).
- Some accounts may need re-adding after restore. Verify wording; do not claim a failure rate.

## Must-cover outline (H2s, in order)
1. Quick answer (first 2-3 sentences): do not wipe or trade in the old phone yet; check whether your app has backup/transfer (Microsoft Authenticator: cloud backup, per Microsoft's page), move codes, then test every login on the new phone.
2. Warning first (Callout warning): lockout risk; keep the old phone working until every account is tested; do not factory reset yet; have recovery codes ready where each service offers them (only if a source page says so).
3. Which app are you using? Decision table: app / has backup or transfer? / what to do / source page. (our edge)
4. Microsoft Authenticator, old phone still works: turn on backup, then restore on the new phone (steps exactly as the opened Microsoft pages show, menu names current).
5. Google Authenticator and other apps, old phone still works (only what opened pages show; otherwise: re-register each account with its own site).
6. Re-register account by account (the universal fallback): sign in to each service, add a new authenticator device, remove the old one. Which accounts first (email, Apple Account, Google, banking, password manager).
7. Old phone already gone or broken: honest section. Backup restore only if it was enabled; otherwise use each service's own recovery route (recovery codes, backup methods, account recovery). Warn that recovery can take days and may need ID checks (only if a source says so).
8. Test before you wipe: checklist of logins to test on the new phone.
9. Common mistakes: wiping the old phone first; assuming a phone backup restore carries the codes; trading in the phone early; screenshots of QR codes (security risk: say it only as our own judgement, labelled as such, or omit); forgetting accounts that use SMS instead.
10. When to stop and get help: locked out of a work or school account (contact your IT admin), locked out of a bank (contact the bank via official number), suspect your account was taken (link to data breach article).
11. FAQ.

## Our edge
Search results (provisional) look like a mix of Microsoft and Google official pages plus tech blogs and password-manager vendor posts. Gaps we can fill: a single decision table by app, a hard "do not wipe yet" gate, a test-everything checklist, an honest "old phone already gone" section, and AU/US-neutral wording. Provisional difficulty: medium (official pages are strong but app-specific; nobody appears to cover the whole move in order). Longer-tail angle if SERP proves hard once opened: "microsoft authenticator new phone old phone lost".

## FAQ candidates
1. Can I transfer Microsoft Authenticator to a new phone? (per Microsoft page: yes via cloud backup/restore, set up beforehand)
2. Will my codes come across when I restore my iPhone or Android from a backup? (answer only from opened Apple, Google or Microsoft pages)
3. What if I lost my old phone and never turned on backup? (use each service's recovery route)
4. Can I move codes from iPhone to Android or back? (only as Microsoft or Google pages state)
5. How do I know it worked? (test checklist)

## Internal links
- To -> /software/got-a-data-breach-notice-what-to-do/ (anchor: "data breach notice"; natural in the "suspect your account was taken" section)
- To -> /phones/iphone-duo-esim-only-how-to-switch/ (anchor: "switching to an eSIM-only iPhone"; natural in the new-phone context; the eSIM move also affects SMS codes, say so only if verified in that article)
- To -> /phones/iphone-storage-almost-full-what-to-delete/ only if there is a natural line about clearing space on the new phone; do not force.
- From <- EDIT /phones/iphone-duo-esim-only-how-to-switch/: add a line in the prep part: "Moving to a new phone? Move your two-factor codes first: [transfer your authenticator app to a new phone](/software/transfer-authenticator-app-to-new-phone/)."
- From <- EDIT /software/got-a-data-breach-notice-what-to-do/: where it mentions two-factor authentication, link "moving your authenticator app to a new phone".
- Planned later: link to and from the iPhone backup article (/phones/iphone-backup-icloud-vs-computer/) once published.

## Risks (Grace and Daniel)
- Security how-to: no advice that weakens security; do not recommend screenshots or unencrypted exports of codes.
- No claims about third-party apps unless that vendor's page was opened.
- Do not promise a restore works; say "Microsoft's page says" and note accounts should be checked.
- No claim of testing; we have not run any of these apps on a phone.
- Menu names must match the current app version on the opened page; state the version or date checked.

## Imagery
Neutral scene (hands holding two phones or a phone showing a lock). Unsplash route per CLAUDE.md; open the photo page to confirm photographer, images.unsplash.com URL and free Unsplash License (not Unsplash+). Do not imply a specific phone model. Unique photo per article.

## Price research needed? No. Price-free.

Status: DRAFTED (Sam 2026-12-03)
