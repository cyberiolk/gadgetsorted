# Brief: Internet slower than your plan? How to read a speed test and fix it
- Slug / URL: /internet/internet-slower-than-plan-speed-test/
- Type / Region / Category: fix-guide / both / internet
- Primary keyword: internet slower than plan speed test
- Secondary: internet speed slower than what I pay for; wifi speed vs wired speed test; how to test internet speed properly; nbn slower than plan; isp speed complaint evidence; router reset slow internet
- Search intent: work out whether the slowness is the Wi-Fi, the router, the device or the provider's line, fix what can be fixed, and gather proof to take to the ISP if it is the line.
- Reader: home or home-office user whose speed test shows far less than the plan they pay for. Has probably run one test on Wi-Fi, maybe restarted the router.
- Frontmatter hints: difficulty Easy to Medium; timeRequired "30-60 minutes"; appliesTo ["Home broadband", "Windows 11", "macOS", "iPhone", "Android"] (writer to trim); toolsNeeded ["Ethernet cable", "A laptop or PC with an Ethernet port or adapter"].

## Title (<=70) and meta (70-160)
- A: "Internet Slower Than Your Plan? Read the Speed Test, Then Fix It" (63, writer to count)
- B: "Speed Test Slower Than Your Plan? What Each Result Means" (56)
- Meta A: "Speed test showing less than your plan? Learn what each result means, fix it from easiest to hardest, and collect the evidence your ISP will ask for." (writer to count)
- Meta B: "Slow speed test results explained: Wi-Fi vs cable, router, device or ISP line. Steps from easiest to hardest, plus what to send your provider." (writer to count)

## Grace's constraints (verbatim, non-negotiable)
- No NBN/FCC figures unless fetched and opened this session; otherwise describe the concept without numbers.
- No invented consumer rights.
- Warn that a router reset wipes settings/PPPoE.
- Never open the NBN box.
- No speed-tool accuracy claims.
- Price-free: no prices needed.

## Must-cover outline (H2s, in order)
1. Quick answer (first 2-3 sentences): run a wired test on one device with other devices idle; if wired is close to plan, the problem is Wi-Fi or the device; if wired is also low, restart then check the line and go to the ISP with evidence.
2. Before you start: what a speed test can and can't tell you. Say plan speeds are described by providers in different ways (maximum vs typical evening speed) and that readers should check the wording on their own plan page. NO numbers, NO claim any tool is accurate or inaccurate. Say "results vary between tools, times and devices" only as a general point, framed as a reason to record several tests.
3. Which result means what (table, our edge): wired low and Wi-Fi low -> line/modem/provider; wired near plan and Wi-Fi low -> Wi-Fi range, band, interference, router placement; one device slow only -> that device (old Wi-Fi adapter, VPN, background uploads); fast at 6am and slow at night -> congestion or evening-hours behaviour, ask ISP; download fine and upload poor, or the reverse -> plan type or line fault, check plan; latency/ping spikes with OK speed -> Wi-Fi interference or line quality (link to Wi-Fi 7 mesh guide for coverage). Columns: result pattern, likely cause, first fix, who fixes it.
4. How to run a test that means something: wired, one device, other devices and streaming paused, VPN off, run 3 tests at different times (morning, afternoon, evening), same tool each time, write results down (a small table to copy). Mention both browser tests and the provider's own tool as options without ranking accuracy.
5. Step 1 (safe): restart modem/router properly (power off, wait, power on) and the test device; pause big downloads/cloud backups/game updates.
6. Step 2 (safe): move closer / change Wi-Fi band (2.4 vs 5 GHz, plus 6 GHz if the router supports it) and re-test; check router placement. Link to /internet/do-you-need-wifi-7-mesh-router/ for coverage problems.
7. Step 3 (safe): check the device: VPN, antivirus web filtering, background sync, old Wi-Fi driver; try a second device. If connection says connected but no internet, link to /internet/windows-11-wifi-connected-no-internet/.
8. Step 4 (low risk): check the cable and port: swap the Ethernet cable, try another LAN port, check the modem-to-router cable. Check the router's admin page for link status and any connection log the router displays.
9. Step 5 (low risk): check the plan itself: what tier you are actually on, whether a promo ended or a plan was changed. Link to /internet/nbn-promo-price-vs-ongoing-price/ for the "am I on the right plan" side. No price numbers.
10. WARNING then Step 6 (higher risk): factory reset of the router. Warn clearly: a reset wipes Wi-Fi names/passwords, port forwards and, critically, the saved PPPoE login or other ISP settings; have the ISP login details and router admin password before touching it; try a normal restart first; if the ISP supplied the router, ask them first. Present as the last self-service step, not a casual fix.
11. When to stop and contact the ISP: wired results stay low across several times of day, or drops/disconnects. What to send: the table of dated results (time, wired or Wi-Fi, device, tool, download, upload, ping), plan name, router model, steps already tried, screenshots. Ask them to run line tests and check for faults.
12. Region callouts (see below).
13. Common mistakes (testing on Wi-Fi from another room, testing with a VPN on, one test only, testing while a console downloads, resetting the router before saving the PPPoE login, buying a new router before a wired test, opening the NBN box).
14. FAQ.

## Region callouts (use <Callout type="au"> and <Callout type="us">)
- AU (NBN): your retailer (RSP) is your first call; the NBN connection box on the wall (the NTD) is NBN Co's equipment and must never be opened, moved or tampered with: tell the reader to leave it alone and report a fault to the provider. Concept only: plans are sold in speed tiers, and providers publish how they describe typical evening speeds; readers should look at their own provider's plan page for those descriptions. NO numbers unless fetched and opened this session. Writer should fetch nbnco.com.au and ACCC pages, read them, and only then state anything specific; if skipped, stay conceptual. Whether a given complaint pathway (e.g. escalating to the telco ombudsman) exists should be described only if the Telecommunications Industry Ombudsman page is fetched; do not state timeframes or entitlements unless the opened page says so. No invented consumer rights.
- US: your ISP is first call; modem and router may be separate or combined, and rented equipment belongs to the ISP. FCC broadband labels exist as a concept (providers must show plan details at point of sale) but NO FCC figures or rules unless fcc.gov page is fetched and opened this session; otherwise describe at most "check the label or plan page your provider gave you". No promised remedies, credits or rights.

## Our edge
Top results (speed-test vendors, ISP help pages, tech blogs) tell people to "restart your router" and "run a speed test", and mostly skip: a result-pattern table that tells you where the fault is, a wired-first ladder ordered safe to risky, the router-reset warning about PPPoE, and a ready-to-use evidence table for the ISP call. Competition: Speedtest/Ookla articles, ISP help centres, Lifewire, PCMag how-tos. Medium-hard head term, winnable on the long tail ("wired vs wifi speed test", "isp evidence slow internet"). Keyword not in keywords.md before today.

## FAQ candidates
1. Why is my speed test lower than my plan? (several causes; wired test first, no accuracy claims)
2. Is it normal to get less than the plan speed? (depends on how your provider describes the plan; check its wording; no numbers)
3. Should I reset my router? (restart first; reset wipes settings and PPPoE login)
4. How many speed tests should I run before contacting my ISP? (several at different times, wired, recorded)
5. Can I open the NBN box to check it? (No. Report to your provider.)

## Official sources to use (writer must fetch and open each before citing)
- NBN Co consumer help on slow speeds / plan speeds: https://www.nbnco.com.au (find the "speeds" or "slow internet" page)
- ACCC broadband speed information: https://www.accc.gov.au (find the current page)
- Telecommunications Industry Ombudsman: https://www.tio.com.au (only if mentioning complaint escalation)
- FCC broadband labels / consumer help: https://www.fcc.gov/broadbandlabels (only if mentioning)
- Microsoft Support, network reset / Wi-Fi troubleshooting (Windows 11 paths): https://support.microsoft.com
- Router manufacturer support page for the reset procedure (e.g. Netgear, TP-Link, Telstra, Optus; writer picks one or two real ones)
- Not allowed: speed-test vendor blogs or competing how-tos as sources.

## Internal links
- To -> /internet/do-you-need-wifi-7-mesh-router/ (anchor: "Wi-Fi coverage problems" or "do you need a mesh router")
- To -> /internet/windows-11-wifi-connected-no-internet/ (anchor: "Wi-Fi connected but no internet on Windows 11")
- To -> /internet/nbn-promo-price-vs-ongoing-price/ (anchor: "check you are on the plan you think you are")
- From <- EDIT /internet/do-you-need-wifi-7-mesh-router/ (src/content/posts/do-you-need-wifi-7-mesh-router.mdx): add a line near the start of the "before you buy" part: "Slow speed test? Test wired first with our [internet slower than your plan guide](/internet/internet-slower-than-plan-speed-test/)."
- From <- EDIT /internet/nbn-promo-price-vs-ongoing-price/ : "Paying for a faster tier but not seeing it? See [why your speed test is lower than your plan](/internet/internet-slower-than-plan-speed-test/)."
- Out of scope for this brief: do NOT edit windows-11-wifi-connected-no-internet.mdx (the DNS section idea is a separate job).

## Imagery
No product. Hero via Unsplash route in CLAUDE.md: if UNSPLASH_ACCESS_KEY set, `npm run find-image -- "wifi router"` then `--pick <ID>`; otherwise WebFetch unsplash.com/s/photos/wifi-router, open the chosen photo's own page, confirm photographer, images.unsplash.com URL and that it is free under the Unsplash License (not Unsplash+). Set heroSource unsplash and the credit fields. Neutral scene only (a router, a laptop on a desk); different photo from every other article.

## Price research needed? No. Price-free: no products, no prices.

Status: DRAFTED (Sam 2026-11-30), awaiting fact-check
