# C01b · "Organising the treasury and the dealing room" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C1.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 6)**: strict Gemini listen-and-adjust 7/8 → 9/9 (`gemini_edits_batch6.md`), every edit checked; content review `course/bfm/_batches/review_batch6.md` 0 H / 0 M / 2 L, fixed. Previous version kept as `script_class_c3.md`. Earlier: **c3 locked**, 2026-12-06: re-review `review_c2.md` ADOPT WITH FIXES (0 H, 3 M, 6 L): Mediums and L1, L2, L4, L5, L6 applied; L3 (cue F-numbers off by one against the sheet) recorded, the new exclusion row added. **c2**, 2026-12-06: independent review `review_c1.md` ADOPT WITH FIXES (2 H, 6 M, 9 L); all fixed (see its acknowledgement). Re-review c2 pending before lock. Earlier: **c1 GEMINI DRAFT, spot-checked, full review pending** (owner, 2026-11-24: "save as drafts, check later"). Not locked: do not voice until reviewed.
- **pq6 (2026-12-14) LOCKED: past-question pass, batch 6** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq6.md` 1 H / 5 M / 9 L fixed).
* Plan: course/bfm/C/plans_C.md §C01b (v4 split: C01 = C1.1–C1.3, C2.1, C2.4; C01b = C1.4, A1.4, C5.1 dealer level; all 9 v3 depth additions covered: 3 from depth/C + 6 from depth/A). Course order v4: C01 → C01b → C02.
* Syllabus: C1.4 (Organisation of treasury), A1.4 (Foreign exchange dealing room operations), C5.1 (Supervision and control of treasury — dealer level).
* Facts: C01b_fact_sheet, rows cited as [F1]–[F39]. Sums: C01b_numericals (verified two independent ways in Python Decimal). Practice: C01b_practice.
* Rule version (opening card): "RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · RBI A.P. (DIR) Circular No. 13 (8 Jun 2026, swap-facility exclusion) · RBI A.P. (DIR) Circular No. 24 (27 Mar 2026, NOP-INR USD 100m w.e.f. 10 Apr 2026) · RBI Commercial Banks Investment Portfolio Directions 2025 (updated 1 Oct 2026) · RBI Governance Directions 2025 (updated 1 Oct 2026) · RBI Financial Statements Directions 2025 (updated 1 Jul 2026) · RBI Internal Control Guidelines for FX Business (2011) · RBI ETP Directions 2025 (16 Jun 2025) & Alert List (Nov 2025) · BIS RMA20 (Jan 2026) · Capital Adequacy 10th Amendment 2026 (issued 24 Jun 2026, coming 1 Apr 2027) · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md): greeting "Good to have you back at the trading desk. Last class we saw why treasury earns; today we see how it is controlled."; goodbye "That is the dealing room mapped and guarded. Put the calculator aside, get some rest, and I will meet you next class."
* Story: Kaveri Commercial Bank (illustrative) in Mumbai. Forex dealer Arjun executes a large US dollar deal at 3:00 p.m., and his own dealing-room manager supervises deal confirmations. All names, amounts, and rates are illustrative.
* Holds: recall/check questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "A-S seventeen" for AS 17; "G-L" for General Ledger; "P-and-L" for Profit and Loss; "A-D Category One"; "M-T-M" for mark-to-market; "M-I-S"; "C-R-O" for Chief Risk Officer; "R-M-C-B"; "N-O-O-P-L"; "N-O-P-I-N-R"; "A-G-L"; "F-B-I-L"; "F-E-D-A-I"; "F-I-M-M-D-A"; "C-C-I-L"; "C-I-M-S"; "F-T-D"; "G-P-B"; "E-D-P"; "P-V-P"; "I-S-D-A"; "I-F-E-M-A"; "I-C-O-M"; "E-T-P"; "L-R-S"; "Her-stat" for Herstatt.
* Not in this video: Integrated treasury concept, profit-centre drivers, globalisation, and covered interest arbitrage (last class); money-market instruments and RBI liquidity tools (next classes); full VaR, duration, BPV, and portfolio stop-loss governance (later in this module); FEMA adjudication and AD categories (earlier in international banking).
* Length (c2): 2,007 spoken words + 1.7 min holds ≈ 15.1 min (cut N072 first if a take runs over 15:00).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: the treasury desk seen from above with three concentric rings (Front: deal · Mid: watch risk · Back: settle and account) plus the dealing-room clock for daylight and overnight limits.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 11 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Three p.m. inside Kaveri Commercial Bank's Mumbai dealing room. Dealer Arjun books a large dollar forward trade, and to beat the settlement cut-off, Arjun's own dealing-room manager signs and sends the counterparty confirmation.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Organising the Treasury and the Dealing Room"

N002 · Pause for a second: did that manager just save the bank time, or trigger a serious RBI control breach?
> 1 S: homework card "USD 200,000 @ 4% · 6m · Spot 84.00 · INR @ 7% · 6m Fwd 85.00 (illustrative)" · H: 4 s

N003 · That is a major red flag, and we will see why in a moment. First, to close last class's six-month arbitrage sum on two lakh dollars at spot eighty-four and forward eighty-five:
> 1 N: "200000 × 84 × 1.035 = ₹1,73,88,000 · 204000 × 85 = ₹1,73,40,000 · gain ₹48,000 ✓"

N003a · Seven percent rupee investment yields one crore seventy-three lakh eighty-eight thousand rupees, while four percent dollar repayment costs one crore seventy-three lakh forty thousand rupees, leaving a net gain of forty-eight thousand rupees.
> 1 N: "Seven percent rupee investment yields"

N004 · One short recall before we step onto the desk: is FEDAI, the Foreign Exchange Dealers' Association of India, a statutory regulator or a self-regulatory association?
> 1 S: recall card "FEDAI: statutory regulator or self-regulatory association?" · H: 4 s

N005 · A self-regulatory association of authorised dealer banks, set up in nineteen fifty-eight.
> 1 N: "FEDAI = self-regulatory association (est. 1958) ✓"

N006 · Treasury organisation, functional segregation, and RBI's twenty twenty-six rupee limit rules have shown up across recent exam cycles.
> 1 C: Importance Map badge "Recent cycles · segregation & 2026 NOP-INR" [F19]

N007 · Tonight we walk through four parts: how treasury is organised, the three offices, dealing-room limits, and forex risks.
> 1 S: Mind Map C centre "The bank's trading desk" with 4 empty branches


## Opening

N010 · If you wondered whether having the dealing manager sign confirmations just speeds things up, keep watching; RBI draws a hard wall right between trading and confirming.
> 1 B: underline "Serious control breakdown" [F9, F11]


## Chapter 1 · Two ways to organise the treasury

N011 · Start with where treasury sits inside a bank. Under Accounting Standard seventeen on segment reporting, treasury is one of four primary reportable business segments.
> 1 S: four-box segment strip; N: "AS 17 segment: Treasury (includes entire investment portfolio)" [F1]

N012 · It holds the entire investment portfolio plus money-market and forex operations, headed by a senior executive.
> 1 N: "Head of Treasury: senior executive" [F1, F3]

N013 · Banks organise treasury either as a Head Office department or as a specialised treasury branch. What separates the two?
> 1 S: two-column comparison card "HO Department vs Specialised Branch" · H: 4 s

N014 · A Head Office department does not keep its own branch books; a specialised treasury branch runs its own General Ledger and profit-and-loss account.
> 1 N: left "HO Dept: part of central office" · right "Specialised Branch: own GL & P&L" [F2]

N015 · A specialised branch is usually an Authorised Dealer branch, settling directly with market counterparties, clearing corporations, and RBI.
> 1 N: right column "+ AD Cat-I · direct settlement" [F2]

N016 · Large banks prefer a specialised branch for clean profit tracking; smaller banks often use a department.
> 1 G: glow "Specialised Branch: own GL & P&L" [F2]

N017 · Either way, the Board approves the Investment Policy and risk policy, while support units back up the dealing desk daily.
> 1 N: "Board approves Investment & Risk Policy" [F3]

N018 · Those support units cover the investment cell, accounts, IT systems, and market connectivity through SWIFT, RTGS, NEFT, and CCIL, India's central clearing house that guarantees settlement.
> 1 N: "Support: Investment Cell · Accounts · IT · SWIFT/RTGS/NEFT/CCIL" · M: node "Organisation" [F3]

N019 · Test that organisation split before we enter the dealing room. Under Accounting Standard seventeen, which portfolio must always sit inside the Treasury business segment?
> 1 C: Pause Check 1 Q1 "AS 17 Treasury includes?" · H: 4 s

N020 · The bank's entire investment portfolio.
> 1 N: "Q1: Entire investment portfolio ✓" · C: Q2 "Own GL & direct settlement?" · H: 3 s

N020a · And which treasury form maintains its own General Ledger and settles directly with counterparties and RBI?
> 1 N: "And which treasury form maintains" · H: 4 s

N021 · The specialised treasury branch, because it operates as an independent accounting and Authorised Dealer unit.
> 1 N: "Q2: Specialised treasury branch ✓" [F2]

N022 · Department or specialised branch, the Board sets policy and support units power connectivity.
> 1 B: box "Policy = Board · Connectivity = Support Units" [F3]


## Chapter 2 · Front, mid, and back office

N023 · Now step inside the dealing room itself. Before any dealer touches a screen, who approves a commercial bank's comprehensive Investment Policy?
> 1 S: recall banner "Who approves Investment Policy?" · H: 4 s

N024 · The Board of Directors. Now step inside the desk, where one cardinal rule protects the bank: strict functional segregation.
> 1 N: "Board of Directors ✓" · S: desk from above with three concentric rings [F3, F4, F5]

N025 · RBI's twenty twenty-five Investment Directions mandate four-way separation: trading, settlement, monitoring and control, and accounting.
> 1 N: "4-way separation: Trading · Settlement · Monitoring · Accounting" [F4]

N026 · In forex dealing, RBI's Internal Control Guidelines split the department into three distinct offices: Front Office, Mid Office, and Back Office.
> 1 N: ring 1 "Front Office" · ring 2 "Mid Office" · ring 3 "Back Office" [F5]

N027 · At a branch, people sometimes picture Back Office as simple filing and Mid Office as another trading desk. Both pictures are wrong.
> 1 C: Misconception card struck through "Back = only paper · Mid = trades ✗" [F6, F7, F9]

N028 · Front Office is the dealing room: dealers execute trades and primary-auction bids strictly within delegated limits.
> 1 G: glow Ring 1 "Front Office: deals & primary bids only" [F6]

N028a · Who generally heads the Front Office?
> 1 N: "Front Office head = chief dealer (usual practice)" · H: 3 s

N028c · In most banks, the chief dealer, who runs the dealers and their delegated limits day to day.
> 1 N: "In most banks the chief"

N028b · Dealing-room roles and who heads the Front Office came up more than once in December twenty twenty-five, and again in June twenty twenty-six.
> 1 N: "Past exam: Dec 2025 · Jun 2026"

N029 · Deals go on serially numbered deal slips or automated systems straight to Back Office; dealers never touch accounting or settlement.
> 1 N: "Front: deal slip → Back · NO accounting, NO settlement" [F6]

N030 · Mid Office is the independent risk and compliance watch. It tracks dealer limits, stop-loss triggers, and mark-to-market valuation, meaning revaluing positions at today's market prices.
> 1 G: glow Ring 2 "Mid Office: risk, limits, stop-loss, MTM, MIS" [F7]

N030b · Mid Office also oversees accounting policies and sends Management Information System or MIS reports to top management and the Asset-Liability Committee, or ALCO.
> 1 N: "Mid Office also oversees accounting"

N030a · Notice how stop-loss works: the Board approves the overall risk policy, while Mid Office administers the stop-loss limits, watches triggers, and escalates any breach on its own. So when an exam question asks who handles stop-loss limits, pick the Mid Office.
> 1 C: "Stop-loss: Board approves policy → Mid Office administers, watches, escalates"

N031 · Now test a favourite exam trap: should the Mid Office report to the Head of Treasury?
> 1 C: Trap question "Does Mid Office report to Treasury Head?" · H: 4 s

N032 · Never. Mid Office must report outside the Head of Treasury, because risk oversight cannot sit under the person who profits from trading.
> 1 B: box "Mid Office reports OUTSIDE Treasury Head" [F8]

N033 · Under RBI's twenty twenty-five Governance Directions, the Chief Risk Officer reports directly to the MD and CEO or the Board Risk Committee, with zero business targets.
> 1 N: "CRO → MD&CEO / RMCB · no business vertical · no dual hatting" [F8]

N034 · Mid Office, Back Office, and audit pay stays independent of trading profits and weighted toward fixed pay.
> 1 N: "Control staff pay: independent, weighted to fixed pay" [F10]

N035 · Back Office is the operations engine: it handles independent counterparty confirmation, value-date settlement, accounting, and Position and Funds Registers.
> 1 G: glow Ring 3 "Back Office: confirm, settle, account, reconcile, flag" [F9]

N035a · Back Office also reconciles Nostro accounts, our bank's foreign-currency accounts abroad, alongside Public Debt Office or PDO government-bond accounts, and flags operational or rate breaches.
> 1 N: "Back Office also reconciles Nostro"

N036 · Keep this boundary sharp: Back Office confirms deals independently, and Mid or Back Office values positions, never the dealer.
> 1 C: Trap card "Confirm = Back Office (never dealer) · Value = Mid/Back" [F7, F9]

N036a · The Front-versus-Back-Office line was asked as early as June twenty twenty-three, and in December twenty twenty-five it came back as a full dealing-room case study.
> 1 N: "Past exam: Jun 2023 · Dec 2025 dealing-room case study"

N036b · Recent papers often hide these duties inside multi-statement questions. Watch for one swapped phrase: trade confirmation or Nostro reconciliation handed to Front Office, or trade execution handed to Mid Office.
> 1 T: "Confirmation / Nostro reconciliation → Front ✗ · execution → Mid ✗"

N037 · Look back at Arjun at Kaveri Commercial Bank. When his dealing-room manager signed the counterparty confirmation, Front Office and Back Office collapsed under one boss.
> 1 S: case diagram "Arjun (Front) + Confirmations (Back) → same manager ✗" [F9, F11]

N038 · RBI rules state dealers may never sign confirmations, except deals matched automatically through CCIL; Back Office verifies and fixes discrepancies the very same day.
> 1 B: strike "Dealer signs confirmation ✗" · N: "Same-day discrepancy fix" [F9]

N039 · If Mid Office breach reports are also ignored, that structural control failure invites off-market rates, unauthorised positions, and hidden losses.
> 1 N: "Ignored Mid Office alerts → structural control failure" [F11]

N040 · Good dealers need calm judgment under stress, strict limit discipline, owning mistakes early, and checked background and integrity.
> 1 N: "Dealer: stress discipline, integrity, owns mistakes, Code undertaking" · M: node "Three offices" [F12]

N040a · Every dealer must also sign written undertakings under the FEDAI and FIMMDA, Fixed Income Money Market and Derivatives Association of India, Codes of Conduct.
> 1 N: "Every dealer must also sign"

N041 · Put those three offices to work right away. Which office independently confirms forex trades with the counterparty bank?
> 1 C: Pause Check 2 Q1 "Who confirms deals independently?" · H: 4 s

N042 · Back Office, because dealers may never sign confirmations.
> 1 N: "Q1: Back Office ✓" · C: Q2 "Never reports to?" · H: 3 s

N042a · Second, to whom must Mid Office and the Chief Risk Officer never report?
> 1 N: "Second to whom must Mid" · H: 4 s

N043 · The Head of Treasury or any business vertical.
> 1 N: "Q2: Never Treasury Head ✓" · C: Q3 "Who monitors stop-loss & MTM?" · H: 3 s

N043a · Third, which office monitors stop-loss limits and mark-to-market valuation?
> 1 N: "Third which office monitors stop-loss" · H: 4 s

N044 · Mid Office monitors risk, stop-loss, and valuation, while Back Office also flags operational or rate breaches.
> 1 N: "Q3: Mid Office (Back flags breaches) ✓" [F7, F9]

N045 · Keep one plain line for the three offices: Front deals, Mid watches risk independently outside the Head of Treasury, and Back confirms, settles, and reconciles; no dealer ever signs a confirmation.
> 1 B: box "Front = deal · Mid = independent risk · Back = confirm & settle" [F5, F8, F9]


## Chapter 3 · The dealing room's positions, limits, and controls

N046 · Now move from people to numbers and limits. Before we open the position sheet, why is control-function staff pay weighted toward fixed compensation?
> 1 S: recall banner "Why fixed-weighted pay for control staff?" · H: 4 s

N047 · So short-term trading profits cannot compromise their independence. Now let us examine the dealing room's daily numbers, limits, and controls.
> 1 N: "Preserves independence ✓" · S: dealing-room clock + Position & Funds Registers [F10, F13]

N048 · Separate two terms Back Office updates continuously: Funds Position and Currency Position. They measure different risks.
> 1 C: Names-first card "Funds Position vs Currency Position" [F13]

N049 · Funds Position tracks Nostro cash liquidity for value-date settlements; Currency Position tracks net exchange-rate exposure across spot, forwards, and options.
> 1 N: "Funds = Nostro cash · Currency = net FX exposure" [F13, F16]

N050 · Purchases above sales mean Overbought or Long; sales above purchases mean Oversold or Short; equal means Square.
> 1 N: "Buys > Sells = Overbought (Long) · Sells > Buys = Oversold (Short)" [F13]

N051 · Let us work one net currency position step by step. Kaveri Commercial Bank opens the day Overbought four point five zero million dollars.
> 1 S: numerical board "Opening: +USD 4.50m (Overbought)" [F13]

N052 · Four deals hit the desk: buy three point two million from an exporter, sell five point eight million to an importer, buy two point six million spot, and sell one point five million forward.
> 1 N: "+4.50 | +3.20 | −5.80 | +2.60 | −1.50 (USD m)" [F13, F16]

N053 · Add buys and subtract sales: four point five plus three point two minus five point eight plus two point six minus one point five equals plus three million dollars.
> 1 N: "Keys: 4.5 + 3.2 − 5.8 + 2.6 − 1.5 = +USD 3.00m (Overbought)" [F13]

N054 · Double-check by totals: total longs of ten point three zero minus total shorts of seven point three zero equals plus three million dollars. Never drop the opening balance or the forward leg.
> 1 B: box "Closing: +USD 3.00m Overbought · Trap: include opening & forwards" [F13, F16]

N055 · Your turn on euros, and jot the four figures down or pause if you like: the desk opens oversold two million euros, buys four point five million, sells six point two five million, and buys one point two five million. What is the closing position?
> 1 S: faded sum "Open −2.00 | +4.50 | −6.25 | +1.25 (EUR m)" · H: 12 s

N056 · Buys total five point seven five million; sells plus the opening short total eight point two five million. Net closing position is minus two point five zero million euros, oversold.
> 1 N: "5.75 − 8.25 = −EUR 2.50m (Oversold / Short) ✓" [F13] · H: 3 s

N057 · Now try the shorthand method and RBI's regulatory cap. Suppose a bank has Total Capital of two thousand crore rupees.
> 1 S: Your Turn card "Total Capital = ₹2,000 cr (illustrative)" [F16, F17]

N058 · Its end-of-day positions in crore rupees are: dollar long one hundred and eighty, euro long seventy, pound short one hundred and forty, and yen short one hundred and sixty.
> 1 N: "USD +180 · EUR +70 · GBP −140 · JPY −160 (₹ cr)" [F17]

N059 · Hit Take a moment with it; pause me if you need.
> 1 C: "Your Turn: Overall NOP & Max 25% NOOPL" · H: 15 s

N060 · Add longs together: one hundred and eighty plus seventy gives two hundred and fifty crore. Add shorts together: one hundred and forty plus one hundred and sixty gives three hundred crore. Shorthand never nets longs against shorts.
> 1 N: "Longs = ₹250 cr · Shorts = ₹300 cr → Higher = ₹300 cr" [F17]

N061 · Take the higher of the two sides: three hundred crore rupees. Since RBI caps Net Overnight Open Position Limit at twenty-five percent of total capital, twenty-five percent of two thousand crore is five hundred crore, so the bank sits comfortably inside the cap.
> 1 B: box "Overall NOP = ₹300 cr · Max NOOPL (25%) = ₹500 cr ✓" [F16, F17]

N062 · Keep the authority clear: the bank's Board, not RBI case by case, fixes dealer limits, and reports the net overnight open position limit and the Aggregate Gap Limit, or AGL, to RBI through CIMS, RBI's Centralised Information Management System.
> 1 C: Trap card "Board sets limits within RBI caps (not RBI case by case)" [F14]

N063 · Dealers work under deal-size, currency-wise, counterparty, stop-loss, daylight, and overnight limits.
> 1 N: "limits: deal size · currency-wise · counterparty · stop-loss · daylight · overnight" [F18]

N063a · A stop-loss limit is the most loss a dealer may run before he must close the position.
> 1 N: "stop-loss = maximum loss before the position must be closed" [F18]

N064 · Daylight limit caps the largest open position at any moment during trading hours; overnight limit caps what remains open at close of business. Which limit is larger?
> 1 N: "peak in the day → daylight limit · close of business → overnight limit" [F18] · H: 4 s

N064a · Daylight is larger: during market hours dealers actively watch and square positions, whereas overnight markets abroad move while our desk is closed.
> 1 N: "Daylight limit > Overnight limit ✓" [F18]

N064b · Tie those two ideas together: Funds position tracks Nostro cash, currency position tracks exchange-rate exposure, shorthand never nets longs against shorts, and daylight limits always sit above overnight.
> 1 N: "Tie those two ideas together"

N065 · Now two current twenty twenty-six rules. RBI's direction of twenty-seven March twenty twenty-six caps onshore deliverable Net Open Position in Indian Rupees, or NOP INR, at one hundred million US dollars at the end of each day.
> 1 C: 2026 rule badge "NOP-INR ≤ USD 100 m at end of each business day (direction 27 Mar 2026, RBI/2025-26/252; from 10 Apr 2026)" [F19]

N065a · And since June twenty twenty-six, swaps struck with RBI under its special swap windows for FCNR B deposits, External Commercial Borrowings, and overseas borrowings stay outside that cap.
> 1 N: "excluded from NOP-INR: swaps under RBI's FCNR(B) and ECB / OFCB swap facilities (A.P. (DIR) 13, 8 Jun 2026; MD Annex I A(iii))" [F19]

N067 · Also note one issued rule coming into force on the first of April twenty twenty-seven: RBI revamps how the open position is computed, while the forex capital charge stays at nine percent.
> 1 C: Issued, coming card "from 1 Apr 2027: one NOP onshore + offshore, spot rates, gold added · capital charge still 9 % of NOP" [F20]

N068 · Next, the Board-approved Aggregate Gap Limit, which caps maturity mismatches across foreign-currency cash flows, cannot exceed six times total capital.
> 1 N: "Max AGL = 6× Total Capital (or Board PV01 & VaR)" [F21]

N068a · Banks with strong risk models may replace that gap limit with Board-approved PV zero one, meaning how much a portfolio moves for a one-hundredth-of-a-percent rate shift, and Value at Risk or VaR limits.
> 1 N: "Banks with strong risk models"

N069 · Head Office reports daily forex turnover in Form FTD and gaps, positions, and cash balances in Form GPB through CIMS by the next working day.
> 1 N: "Daily CIMS returns: Form FTD & Form GPB" [F23]

N070 · Securities trades per approved broker are capped at five percent of annual brokered turnover; Primary Dealers are exempt, and brokers never settle deals.
> 1 N: "Broker cap = 5% of brokered turnover · PDs exempt · no settlement" [F24]

N071 · On daily dealing-room hygiene, keep four controls together: Electronic Data Processing or EDP access set by non-dealers, auto-stamped trade times, two-month voice recordings, and compulsory continuous annual leave for dealers of at least two weeks.
> 1 N: "Controls: non-dealer EDP · 2m voice tapes · 2-wk annual leave" [F25, F26, F27]

N072 · On periodic checks, run rate-scan reports to spot off-market deals, monthly FEDAI revaluation, monthly concurrent audit, and an annual dealing-room system audit.
> 1 N: "3× rate scan · monthly reval · concurrent audit · annual system audit" [F24, F28, F30, F32]

N073 · And on real-time Nostro reconciliation, remember two strict timelines: unreconciled debits over two years need full provision, while unreconciled credits over three years move to a Blocked Account.
> 1 N: "Nostro: >2 yr debit = 100% prov · >3 yr credit = Blocked A/c" · M: node "Dealer limits" [F31]

N074 · Check these limit numbers before our full case. What is the twenty twenty-six end-of-day cap on onshore deliverable NOP INR?
> 1 C: Pause Check 3 Q1 "Onshore deliverable NOP-INR cap?" · H: 4 s

N075 · One hundred million US dollars at day end.
> 1 N: "Q1: USD 100 million ✓" · C: Q2 "Who sets NOOPL & cap?" · H: 3 s

N075a · Second, who fixes the net overnight open position limit, and what is its regulatory ceiling?
> 1 N: "Second who fixes the net" · H: 4 s

N076 · The bank's Board fixes it, capped at twenty-five percent of total capital.
> 1 N: "Q2: Board, max 25% total capital ✓" · C: Q3 "Nostro debit 100% provision?" · H: 3 s

N076a · Third, after how many years do unreconciled Nostro debits require full provision?
> 1 N: "Third after how many years" · H: 4 s

N077 · Over two years, while credits over three years move to Blocked Account. Keep that cluster together: Board sets N O O P L within twenty-five percent and AGL within six times capital, onshore rupee open position caps at one hundred million dollars, and unreconciled Nostro debits over two years take full provision while credits over three years go to Blocked Account.
> 1 N: "Q3: >2 years ✓" · B: box "Board sets within RBI caps · daily controls" [F14, F16, F19, F31]

N077a · Now let us work a full dealing-room case in recent exam style. Kaveri Commercial Bank has total capital of one thousand six hundred crore rupees and a specialised treasury branch in Mumbai. Chief dealer Mohan heads its Front Office; Mid Office reports to the Chief Risk Officer; Back Office handles confirmations and Nostro reconciliation.
> 1 C: "Case · Kaveri Commercial Bank · capital ₹1,600 cr · Front: chief dealer Mohan · Mid → CRO · Back: confirmations"

N077b · The desk opens overbought six million dollars, buys fourteen million from exporters, sells eleven million to importers, and sells five million two months forward, with the closing dollar rate at eighty-five rupees.
> 1 C: "Open +6 m USD · buy 14 · sell 11 · fwd sell 5 · ₹85 · EUR −3 m @ 90 · GBP −2 m @ 110"

N077l · In two other currencies, the desk closes oversold three million euros at ninety rupees, and oversold two million pounds at one hundred and ten rupees.
> 1 N: "In two other currencies the"

N077c · Just before close, a dealer breaches his dollar stop-loss by twelve lakh rupees, and asks Mohan to sign the counterparty confirmation himself so the deal settles before the cut-off.
> 1 C: "Stop-loss breach ₹12 lakh · dealer asks chief dealer to sign confirmation"

N077d · Step one: find the closing dollar position in million dollars, and convert it into crore rupees. Run the keys once on your own; I can wait if you pause.
> 1 N: "Step 1: closing USD position? in crore?" · H: 12 s

N077e · Six plus fourteen minus eleven minus five gives plus four million dollars, overbought. Multiply four by eighty-five and divide by ten, because ten million make one crore, giving thirty-four crore rupees. Remember the forward sale always counts.
> 1 N: "6 + 14 − 11 − 5 = +4 m · × 85 ÷ 10 = ₹34 cr"

N077f · Step two: find the overall net open position by the shorthand method, the Board's maximum N O O P L cap, and the nine percent forex capital charge. Hit Think it through; the pause button is yours.
> 1 N: "Step 2: shorthand NOOP · cap · 9% charge?" · H: 15 s

N077g · Longs are thirty-four crore in dollars. Shorts are three times ninety over ten, twenty-seven crore in euros, plus two times one hundred and ten over ten, twenty-two crore in pounds, totalling forty-nine crore.
> 1 N: "Longs 34 · shorts 27 + 22 = 49 → NOOP ₹49 cr · cap ₹400 cr · charge ₹4.41 cr"

N077m · Take the higher side with no netting: forty-nine crore rupees. Twenty-five percent of one thousand six hundred crore gives a cap of four hundred crore, so the bank is well inside. And nine percent of forty-nine, keyed as forty-nine times zero point zero nine, gives a capital charge of four point four one crore rupees.
> 1 N: "Take the higher side with"

N077h · Step three: who handles that twelve lakh stop-loss breach, and can chief dealer Mohan waive it?
> 1 N: "Step 3: who handles the breach? can the chief dealer waive it?" · H: 5 s

N077i · The Mid Office records the breach and escalates it outside the treasury line. Mohan heads the Front Office; he cannot waive or bury a Mid Office report.
> 1 N: "Mid Office escalates · chief dealer cannot waive"

N077j · Step four: can Mohan sign the counterparty confirmation himself to beat the settlement cut-off?
> 1 N: "Step 4: chief dealer signs the confirmation?" · H: 4 s

N077k · No. Only the independent Back Office confirms deals, except those matched through CCIL. No dealer, chief dealer included, signs a confirmation.
> 1 T: "Dealer / chief dealer signs confirmation ✗ (Back Office; CCIL-matched exempt)"


## Chapter 4 · Risks in forex dealing and the RBI Alert List

N078 · Final part of the session: risks behind every dealing screen. One number to carry over from gap limits: up to how many times total capital may the Board fix the Aggregate Gap Limit?
> 1 S: recall banner "AGL ceiling?" · H: 4 s

N079 · Six times total capital. Now let us map each dealing-room risk clearly.
> 1 N: "6 × total capital ✓" · S: single 10-risk grid card "Risks in Forex Dealing" [F22]

N080 · Exchange risk comes from adverse currency moves on open positions, and gap risk from maturity mismatches in forwards, swaps, and deposits.
> 1 N: grid "1. Exchange · 2. Gap (maturity/interest)" [F33]

N081 · Credit risk has two halves: pre-settlement risk is replacement cost, meaning the extra cost of re-booking the trade at today's worse rate if the other side defaults before settlement, while settlement risk loses full principal across time zones.
> 1 N: grid "3. Credit: Pre-settlement (replacement) & Settlement (full principal)" [F34]

N082 · That settlement principal risk is called Herstatt Risk, named after a German bank failure where counterparties paid one leg across time zones and never received the other. How do banks eliminate Herstatt Risk under Basel guidance?
> 1 G: glow "Herstatt Risk" · H: 4 s

N083 · Through Payment-versus-Payment settlement, such as CLS, Continuous Linked Settlement Bank, where one currency moves only if the other moves at the same instant. In India, CCIL guarantees settlement.
> 1 N: "Mitigant: Payment-versus-Payment (PVP)" [F34]

N084 · Liquidity risk covers funding and market shortages; operational risk covers system breakdowns, fat-finger errors, and misconduct, reduced by straight-through processing where trades flow automatically from screen to settlement with zero manual re-typing.
> 1 N: grid "4. Liquidity · 5. Operational (STP & BCP)" [F35, F36]

N085 · Legal risk, from unenforceable contracts or netting clauses, is cut using standard international master agreements backed by corporate Board resolutions.
> 1 N: grid "6. Legal (ISDA / IFEMA / ICOM)" [F36]

N085a · Keep the three names straight: ISDA, the International Swaps and Derivatives Association, for derivatives; IFEMA, the International Foreign Exchange Master Agreement, for forex; and ICOM, the International Currency Options Market, for options.
> 1 N: "Keep the three names straight"

N086 · Finish with country risk, sovereign risk of government default, and systemic risk of market contagion.
> 1 N: grid "7. Country · 8. Sovereign · 9. Systemic" [F37]

N087 · One practical counter warning before we finish: under RBI's twenty twenty-five Electronic Trading Platforms Directions, no trading platform may operate in India without prior RBI authorisation.
> 1 C: ETP card "RBI ETP Directions 2025: prior RBI authorisation mandatory" [F38]

N088 · Residents may trade forex only with Authorised Persons on RBI-authorised platforms or recognised exchanges; sending margin overseas under the Liberalised Remittance Scheme, or LRS, is strictly banned.
> 1 N: "Only Authorised Persons / RBI ETPs / NSE-BSE-MSE · LRS margin banned" [F39]

N089 · RBI publishes an Alert List of unauthorised forex platforms. Many customers assume that if an app is not on that Alert List, it must be RBI-authorised.
> 1 C: Trap card "Not on Alert List = Authorised? ✗" · H: 3 s

N090 · Wrong. The Alert List is non-exhaustive; absence from the list never implies authorisation, so always verify directly on RBI's official authorised lists.
> 1 B: box "Alert List is NON-EXHAUSTIVE" · M: node "Forex risks" [F39]

N091 · Check these risk rules. First, which settlement mechanism eliminates Herstatt principal risk?
> 1 C: Pause Check 4 Q1 "What eliminates Herstatt risk?" · H: 4 s

N092 · Payment-versus-Payment settlement, because both currency legs settle simultaneously.
> 1 N: "Q1: Payment-versus-Payment (PVP) ✓" · C: Q2 "Master agreements for legal risk?" · H: 3 s

N092a · Second, which international master agreements cut legal risk in forex and derivatives?
> 1 N: "Second which international master agreements" · H: 4 s

N093 · ISDA, IFEMA, and ICOM.
> 1 N: "Q2: ISDA / IFEMA / ICOM ✓" · C: Q3 "LRS margin for overseas forex?" · H: 3 s

N093a · Third, can a resident remit margin under LRS to an overseas forex platform?
> 1 N: "Third can a resident remit" · H: 4 s

N094 · No, it is prohibited under FEMA. Keep this summary sharp: pre-settlement loses replacement cost, settlement or Herstatt risk loses full principal until Payment-versus-Payment removes it, ISDA and IFEMA cut legal risk, and absence from RBI's Alert List never means a platform is authorised.
> 1 N: "Q3: Prohibited under FEMA ✓" [F39]


## Close

N095 · Return to Arjun at Kaveri Commercial Bank. His manager signing confirmations broke functional separation; only independent Back Office staff may confirm deals.
> 1 S: opening case resolved "Independent Back Office confirms · dealers never sign ✓" [F9, F11]

N096 · Two mixed checks across tonight's rules. First, suppose a bank's brokered securities turnover is one thousand crore rupees and direct non-brokered deals are five hundred crore. What is the five percent single-broker cap?
> 1 C: Mixed Check 1 "Brokered ₹1,000 cr + Direct ₹500 cr → 5% cap?" · H: 10 s

N097 · Fifty crore rupees, five percent of the one thousand crore brokered turnover only, excluding direct deals.
> 1 N: "1: ₹50 cr (5% of ₹1,000 cr only) ✓" · C: Mixed Check 2 "No annual leave for 2 years?" · H: 3 s

N097a · Second, a dealer skips annual leave for two full years. Which internal control rule did the bank breach?
> 1 N: "Second a dealer skips annual" · H: 4 s

N098 · The mandatory continuous annual leave of at least two weeks under RBI's Internal Control Guidelines, backed by dealer rotation, designed to uncover concealed positions.
> 1 N: "2: Compulsory 2-week continuous leave breached ✓" [F24, F27]

N098a · Before we close, let us run a five-question past-exam round in fresh words: statements, negative-wording questions, and a typed numerical.
> 1 C: "Past-exam round"

N098b · Question one, three statements. One: the Front Office executes trades within delegated limits. Two: the Mid Office monitors risk, compliance, and stop-loss limits. Three: the Back Office confirms, settles, and reconciles Nostros. Which statements are correct?
> 1 C: "Q1 · Front executes · Mid monitors risk / stop-loss · Back confirms + reconciles: which correct?" · H: 5 s

N098c · All three. RBI's internal control rules split dealing, independent oversight, and settlement cleanly across the three offices.
> 1 N: "Q1 → all three"

N098d · Question two: in a bank's treasury dealing room, who generally heads the Front Office?
> 1 C: "Q2 · who heads the Front Office?" · H: 4 s

N098e · The chief dealer, working within Board-approved limits, apart from the Mid and Back Offices.
> 1 N: "Q2 → chief dealer"

N098f · Question three, pick the item that is not part of the Mid Office's job: A, monitoring stop-loss limits; B, tracking regulatory compliance; C, confirming deals with counterparties; or D, sending risk MIS to ALCO. Which option is it?
> 1 C: "Q3 · NOT Mid Office? A stop-loss · B compliance · C counterparty confirmation · D MIS to ALCO" · H: 5 s

N098g · Option C. Confirming deals belongs strictly to the Back Office; the Mid Office watches risk, limits, and compliance.
> 1 N: "Q3 → C (Back Office confirms)"

N098h · Question four, no options, and hit Give it a few seconds; pause if it helps. A bank with total capital of one thousand two hundred crore rupees closes long ninety-five crore in dollars and long forty-five crore in Swiss francs, and short one hundred and ten crore in euros and short sixty-five crore in yen. What are its shorthand open position and its maximum Board limit, in crore?
> 1 C: "Q4 · typed · capital ₹1,200 cr · USD +95 · CHF +45 · EUR −110 · JPY −65" · H: 15 s

N098i · One hundred and seventy-five crore, and three hundred crore. Longs total one hundred and forty crore, shorts total one hundred and seventy-five crore, so the higher side is one hundred and seventy-five; twenty-five percent of one thousand two hundred crore is three hundred crore.
> 1 N: "Longs 140 · shorts 175 → NOOP ₹175 cr · cap ₹300 cr"

N098j · Question five, pick the statement that is not true: A, Payment-versus-Payment removes Herstatt risk; B, ISDA and IFEMA cut legal risk; C, LRS margin remittances to overseas forex platforms are banned; or D, settlement risk is only the replacement cost of the deal. Which option is it?
> 1 C: "Q5 · NOT true? A PvP · B ISDA / IFEMA · C LRS margin ban · D settlement risk = replacement cost" · H: 6 s

N098k · Option D. Replacement cost is pre-settlement risk; settlement, or Herstatt, risk can lose the full principal.
> 1 N: "Q5 → D (settlement = full principal)"

N099 · Four parts went up on the board tonight. Say each one out loud before we wrap up.
> 1 M: blank Mind Map C branch "The desk" (4 empty slots) · H: 6 s

N100 · Organisation, Three Offices, Dealer Limits, and Forex Risks. You already worked full Value at Risk calculations back in Module B.
> 1 M: full branch filled "Organisation · Three offices · Dealer limits · Forex risks"

N100a · As you close your notebook, keep three clean walls in mind: Front trades, Mid reports outside the treasury head, and Back owns every confirmation.
> 1 N: "As you close your notebook"

N100b · Separate Nostro cash from currency exposure, never net longs against shorts in shorthand, and expect daylight limits to sit above overnight.
> 1 N: "Separate Nostro cash from currency"

N100c · Remember the Board fixes the net overnight open position limit up to twenty-five percent and AGL up to six times capital, the onshore rupee open position stops at one hundred million dollars, and old Nostro debits over two years take full provision.
> 1 N: "Remember the Board fixes the"

N100d · Finally, Payment-versus-Payment shuts down Herstatt principal risk, master agreements shut down legal risk, and a clean Alert List search never proves an app is authorised.
> 1 N: "Finally Payment-versus-Payment shuts down Herstatt"

N101 · Before our next session, try one multi-currency position sum on paper: in dollars, opening long twelve million, buy eighteen million, sell twenty-two million, at closing rate eighty-five rupees.
> 1 S: homework card opens "USD (illustrative)"

N101a · Add euro short four million at ninety-two rupees, and pound short three million at one hundred and eight rupees, and find the overall open position in crore rupees.
> 1 C: Homework card "USD +12+18−22 @85 · EUR −4 @92 · GBP −3 @108 → Overall NOP?"

N102 · And one thought to carry into our next class: when a bank's treasury needs overnight rupee cash at four p.m., which money-market instruments can it tap within minutes?
> 1 C: Next-class teaser "Overnight rupee cash at 4 p.m. — which instruments?" · H: 3 s

N103 · That is the dealing room mapped and guarded. Rest well tonight, and we will open the money market in the next session.
> 1 S: end card "Next class: Money-market instruments"
