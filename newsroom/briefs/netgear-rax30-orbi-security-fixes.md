# Brief: NETGEAR RAX30 and Orbi RBR350/RBS350 get security fixes
- Slug / URL: /internet/netgear-rax30-orbi-security-fixes/
- Type / Region / Category: news / both / internet
- Length: 250-600 words (counts as half an article)
- Primary keyword: netgear rax30 firmware 1.0.15.110
- Secondary: netgear rax30 security update; netgear orbi rbr350 firmware 4.4.3.4; CVE-2026-123180; CVE-2026-123178; netgear router update firmware
- Search intent: I own one of these NETGEAR devices. Is mine affected, how do I check my firmware version, and how do I update it safely?
- Reader: Home or small-office owner of a RAX30 or Orbi RBR350/RBS350 who saw a security headline. Wants to know what to do in 5 minutes, without panic.
- Frontmatter hints: type news, category internet, region both, targetKeyword as above, pubDate 2026-12-01, tags [netgear, router, security, firmware, orbi]. Use "as of 1 Dec" and "per the advisory updated 11 Nov 2026".

## Title (<=70) and meta (70-160)
- A: "NETGEAR RAX30 and Orbi RBR350/RBS350 get security fixes" (55 chars)
- B: "NETGEAR RAX30 and Orbi RBR350/RBS350: Update Your Firmware" (writer to count)
- Meta A: "NETGEAR has issued firmware fixes for the RAX30 and Orbi RBR350/RBS350. Here is how to check your version and update safely." (writer to count)
- Meta B: "RAX30 firmware 1.0.15.110 and Orbi 4.4.3.4 fix medium-severity flaws. Check your version, update, and turn on auto-update." (writer to count)

## Facts (from NETGEAR advisory, https://kb.netgear.com/000070971/November-2026-NETGEAR-Security-Advisory, updated 11/11/2026; writer MUST open and re-confirm each)
| Device | CVE | Issue | Severity | Who can exploit | Fixed in |
|---|---|---|---|---|---|
| RAX30 | CVE-2026-123180 | Missing authentication | Medium (CVSS 4.0) | Attacker must be on the Wi-Fi network; can read information and change settings, including admin credentials | v1.0.15.110 |
| Orbi RBR350 / RBS350 | CVE-2026-123178 | Insufficient input validation | Medium | Attacker must be an authenticated admin on the local network | v4.4.3.4 (router and satellite) |
- NETGEAR "strongly recommends" auto-update; devices with it on may already be patched.

## Grace's constraints (verbatim, non-negotiable)
- Severity exactly as published: Medium. Never "critical" or "urgent".
- No claim of attacks in the wild.
- Lead with what to do: check version, update, turn on auto-update.
- Warn: do not unplug or lose power during the update. For mesh, update both the router and the satellite.
- Menu paths only from NETGEAR support pages the writer actually opens. If not opened, say "see NETGEAR's support page for your model" with no menu path.
- No prices. No claims about AU/US availability; say the advisory does not say which regions the devices are sold in.
- Include "See NETGEAR support if the update fails."
- 2+ internal links to existing articles; edit one older internet article to link to this post.
- Hero image required (see below).
- Wording: "as of 1 Dec", "per the advisory updated 11 Nov 2026". No "we tested".

## Must-cover outline (H2s, in order; keep it short)
1. Lead (no H2): what to do in the first 2-3 sentences. Check your firmware, update to RAX30 v1.0.15.110 or Orbi RBR350/RBS350 v4.4.3.4, and turn on auto-update. NETGEAR rates both Medium, as of 1 Dec, per the advisory updated 11 Nov 2026.
2. H2 "Check and update your firmware": menu path only if opened on a NETGEAR support page; power-loss warning; update router AND satellite for Orbi; if update fails, see NETGEAR support.
3. H2 "What was fixed": the table above or two short bullets (CVE, issue, severity, who must be on the network, fixed version). Plain English: RAX30 flaw needs the attacker to already be on your Wi-Fi; Orbi flaw needs an authenticated admin on the local network. No "in the wild" claims; say the advisory does not state any.
4. H2 "Turn on auto-update": NETGEAR strongly recommends it; yours may already be patched; confirm the version rather than assume.
5. Short "Worth knowing" para: advisory doesn't say which regions the models are sold in; AU/US not separated (no callouts unless the advisory differs).
6. Related links (see below). No FAQ needed for a news post (optional 2 items if the word count allows).

## Our edge
Search results will be the NETGEAR advisory (dense, multi-product) and news rewrites that inflate severity. We give a short do-this-now list for just these three models, the exact fixed versions, the correct "Medium" framing, and the mesh and power-loss cautions. Competition: NETGEAR KB, BleepingComputer, SecurityWeek-style rewrites. Easy to medium; winnable on the version-string long tail ("rax30 firmware 1.0.15.110"). Not in keywords.md before today.

## Official sources to use (writer must open each)
- https://kb.netgear.com/000070971/November-2026-NETGEAR-Security-Advisory
- NETGEAR support page(s) on updating firmware for RAX30 and Orbi (writer to find and open; cite only if opened)
- Not allowed: news sites, security blogs, forums.

## Internal links
- To -> /internet/do-you-need-wifi-7-mesh-router/ (anchor: "mesh router")
- To -> /internet/internet-slower-than-plan-speed-test/ (anchor: "slower than your plan"), as a "if the router acts oddly after updating" pointer
- To -> /internet/windows-11-wifi-connected-no-internet/ (anchor: "Wi-Fi connected but no internet"), for readers with trouble after the reboot
- From <- EDIT /internet/internet-slower-than-plan-speed-test/: add one line in its router/Wi-Fi checks, e.g. "Own a NETGEAR RAX30 or Orbi? [Check its firmware](/internet/netgear-rax30-orbi-security-fixes/)." (alternatively edit the Wi-Fi 7 mesh page)

## Imagery
Neutral router scene, no specific model shown. Per CLAUDE.md: `npm run find-image -- "wifi router"` then `--pick <ID>` if UNSPLASH_ACCESS_KEY is set; otherwise WebFetch unsplash.com/s/photos/wifi-router, open the photo's own page to confirm photographer, images.unsplash.com URL and free Unsplash License (not Unsplash+). Must differ from every existing hero (check `grep heroImage src/content/posts`). Do not imply the photo shows an affected NETGEAR model.

## Price research needed? No. Price-free.

Status: DRAFTED (Sam 2026-12-01)
