# C04 · "CRR, SLR, NDTL and monetary policy" · CLASS EDITION (script c4, with cue sheet)
* Status: **c4 locked (2026-12-13, batch 7)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch7.md`), every edit checked; content review `course/bfm/_batches/review_batch7.md` 0 H / 0 M / 2 L, fixed. Previous version kept as `script_class_c3.md`. Earlier: **c2** (2026-12-06): review c1 fixes applied (daily CRR 90 % from 1 Dec 2026; MPC 4 Dec 2026 rates; penal 9.25 / 11.25 %; case bonds inside time liabilities; warm-up answers C03 homework; new greeting). Re-review c2 ADOPT (2026-12-06); its 7 Lows applied: **c3 LOCKED**.
- **pq7 (2026-12-14) LOCKED: past-question pass, batch 7** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq7.md` 0 H / 6 M / 14 L fixed).
* Plan: course/bfm/C/plans_C.md §C04 (v4 split: C04 = C4.1 — NDTL, exclusions, LTB exemption, CRR, SLR, daily minimum 90 % (99 % 16 Oct–30 Nov 2026 as a dated trap), new fortnight, penalties, MPC, M3, money multiplier, 5-part case; C4.3 payment & settlement systems moved to C04b; all 6 v3 depth additions covered). Course order v4: C03 → C04 → C04b.
* Syllabus: C4.1 (Reserve assets: CRR and SLR).
* Facts: C04_fact_sheet, rows cited as [F1]–[F38]. Sums: C04_numericals (verified two independent ways in Python Decimal). Practice: C04_practice. Map nodes: C04_map_nodes.
* Rule version (opening card): "RBI Act 1934 ss. 42, 45ZA–45ZL, 49 · BR Act 1949 ss. 24, 46 · Banking Laws (Amendment) Act, 2025 (fortnight, w.e.f. 15 Dec 2025) · RBI (Commercial Banks – CRR and SLR) Directions, 2025 (updated 27 Nov 2026) · RBI/2026-27/310 (daily CRR 90 % from 1 Dec 2026; 99 % 16 Oct–30 Nov 2026 under RBI/2026-27/290) · RBI/2026-27/324 (penal 9.25 % / 11.25 %, 4 Dec 2026) · MPC resolution 4 Dec 2026 · RBI (Commercial Banks – Resource Raising Norms) Directions, 2025 · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Nice to see you all again. Today we count how much of every deposit a bank must set aside before it lends."; goodbye "That is reserves and monetary policy clear in your head. Let those two scoops sink in tonight, and I will see you next class."
* Story: Morning review at the Mumbai treasury of Deccan Commercial Bank (illustrative), looking at a whiteboard of the bank's liabilities on 30 November 2026 to compute reserves for the fortnight 16–31 December 2026. All names, amounts, rates, and dates are illustrative.
* Holds: recall and check questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "C-R-R", "S-L-R", "N-D-T-L", "O-D-T-L", "L-T-B", "S-D-F", "M-S-F", "W-A-C-R", "C-I-M-S", "M-P-C", "C-P-I", "M-zero", "M-one", "M-three"; "section forty-two, sub-section one" on first use, then "forty-two-one"; "six point two five per cent" for 6.25%; "nine point two five per cent" for 9.25%; "eleven point two five per cent" for 11.25%; "forty thousand crore" for ₹40,000 crore.
* Not in this video: LAF auction mechanics, VRR/VRRR tenors, and OMO (covered earlier in this module); payment and settlement systems — RTGS, NEFT, CCIL, NDS-OM, PSS Act (next class); bond pricing and HTM/AFS/FVTPL valuation (later in this module); LCR and NSFR (covered in risk management).
* Length (c2): 110 spoken lines, 1,870 spoken words ÷ 140 wpm = 13.4 min + 91 s holds ≈ 14.9 min; 0 lines > 25 words; no lesson codes spoken.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: a jar of bank deposits with two scoops taken out (CRR cash to RBI, SLR liquid assets kept) beside a calendar showing the new 1st–15th and 16th–month-end fortnights with a 90% daily bar.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 9 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · [warmly] Nice to see you all again. Today we count how much of every deposit a bank must set aside before it lends.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "CRR, SLR, NDTL and Monetary Policy"

N002 · Let us begin with last class's homework.
> 1 S: warm-up desk icon + 8-function calculator icon

N003 · A 146-day C-D of ten lakh at seven point five percent. Price per hundred, and proceeds?
> 1 S: recall card "146-day CD · ₹10,00,000 · 7.50 % → price per ₹100? proceeds?" · H: 5 s

N004 · Seven point five times 146, divided by 36,500, gives 0.03. Add one: 1.03.
> 1 N: "7.5 × 146 ÷ 36500 + 1 = 1.03"

N004a · Hundred divided by 1.03 is ninety-seven point zero eight seven four. Proceeds: nine lakh seventy thousand eight hundred seventy-four rupees.
> 1 N: "100 ÷ 1.03 = 97.0874 · × 10000 = ₹9,70,874 ✓"

N005 · Reach back two classes: which overnight facility forms the RBI policy corridor floor today?
> 1 S: recall card "Floor of the LAF corridor?" · H: 3 s

N006 · The Standing Deposit Facility, or SDF, is the floor — 25 basis points below repo.
> 1 N: "SDF = corridor floor (Repo − 25 bps) ✓" [F35]

N007 · Reserve assets appeared in 4 of 7 recent exam cycles, often as linked cases.
> 1 C: exam-signal badge "4 of 7 cycles · linked cases" [F38]

N008 · By the end, NDTL, CRR, SLR, shortfall penalties and monetary policy will all sit together on one page.
> 1 N: goal line "NDTL → CRR & SLR → 90 % daily floor → MPC & M3"

N009 · Picture Deccan Commercial Bank, illustrative, facing a liability whiteboard on the thirtieth of November twenty twenty-six.
> 1 S: treasury whiteboard titled "Deccan Commercial Bank (illustrative) · 30 Nov 2026"

N010 · Deposits, capital, NABARD refinance, and infra bonds sit there. Some include everything; others exclude half.
> 1 S: whiteboard items split into two question columns · H: 3 s

N011 · Picture a jar of deposits with two statutory scoops taken out.
> 1 S: deposit jar with two scoops labelled "CRR → RBI" and "SLR → Bank holds" [F18, F22]

## Chapter 1 · NDTL: what is in, and what is out

N012 · First measure the jar: Net Demand and Time Liabilities, or NDTL.
> 1 N: new term card "NDTL = Net Demand & Time Liabilities" · M: Reserves & payments → NDTL [F1]

N013 · Under RBI Act section 42, NDTL adds liabilities to others plus net inter-bank liabilities.
> 1 N: "NDTL = Liabilities to others + Net inter-bank liabilities" [F1]

N014 · Demand liabilities are payable on demand: current deposits, overdue FDs, unpaid drafts, unclaimed deposits, CC credits.
> 1 N: "Demand: current, overdue FD, DDs/TTs, CC credit, unclaimed" [F2]

N015 · Time liabilities are payable later: fixed deposits, recurring deposits, cash certificates, staff security deposits, and bullion deposits.
> 1 N: "Time: FD, RD, cash cert, staff security, gold deposits" [F3]

N016 · How are savings deposits split into demand and time? Recall the two dates.
> 1 S: question card "Savings split dates?" · H: 3 s

N017 · On the thirty-first of March and the thirtieth of September: average monthly minimum is time; the rest is demand.
> 1 N: "Savings split: 31 Mar & 30 Sep (min = time, rest = demand)" [F4]

N018 · We also add Other Demand and Time Liabilities, or ODTL: accrued deposit interest, bills payable, unpaid dividends, Tier 2 borrowings, and derivative cash collateral.
> 1 N: "ODTL: accrued interest, bills payable, Tier 2, derivative cash" [F5]

N019 · Foreign borrowings count as liabilities to others; lending abroad cannot be netted.
> 1 N: "Borrow abroad = IN · Lend abroad = NO netting" [F6]

N020 · Many think excess inter-bank assets reduce public deposits. Wrong: net inter-bank stops at zero.
> 1 C: trap card "Inter-bank assets > liabilities → net = ₹0 (never negative)" [F7]

N021 · Scheduled banks are also exempt from CRR on net domestic inter-bank liabilities.
> 1 N: "Net domestic inter-bank liability: exempt from CRR · SLR: inter-bank term liabilities IN (¶29)" [F7, F10]

N021a · That exemption is for C-R-R only. For S-L-R, a positive net inter-bank liability still sits inside NDTL.
> 1 T: "Net inter-bank exempt for SLR ✗ · CRR-only exemption" [F7, F10]

N021b · The December twenty twenty-six papers gave raw liability lists, not a ready NDTL, so you strip every exclusion yourself before any reserve sum.
> 1 N: "Dec 2026 papers: raw liability lists → strip exclusions first"

N022 · Answering our whiteboard: thirteen items are excluded from both CRR and SLR under paragraph 19.
> 1 C: "13 Exclusions (Para 19 · out of both CRR & SLR)" [F8, F9]

N023 · Group one is own funds and refinance: paid-up capital, reserves, Tier 1 borrowings, profit balance, and refinance from RBI and Development Finance Institutions, or DFIs, such as NABARD, SIDBI, NHB, EXIM, and NaBFID.
> 1 N: "OUT (1): Capital, reserves, T1/AT1, P&L, RBI/DFI refinance" [F8]

N023a · On the balance sheet, refinance from RBI, SIDBI or NABARD sits under the head Borrowings, and it stays out of NDTL.
> 1 C: "RBI / SIDBI / NABARD refinance → 'Borrowings' head · out of NDTL" [F8]

N023b · Exclusion lists like this came up in February twenty twenty-two, July twenty twenty-four, June twenty twenty-six and December twenty twenty-six.
> 1 N: "Past exam: Feb 2022 · Jul 2024 · Jun 2026 · Dec 2026"

N024 · Group two is third-party claims and tax: net income-tax provision, pending DICGC, ECGC, and NCGTC claim receipts, Court Receiver funds, and ad-hoc insurance receipts.
> 1 N: "OUT (2): Net tax prov, DICGC/ECGC/NCGTC, Court Receiver" [F9]

N025 · Group three is special items: Bankers Acceptance Facility, NABARD rural godown subsidy, 0% government subsidy deposits, unrealised trading derivative gains, advance fees, rediscounted bills.
> 1 N: "OUT (3): BAF, govt/NABARD subsidy, unrealised derivs, rediscounted bills" [F9] · H: 2 s

N026 · Next come exempted categories under paragraph 20: Asian Clearing Union, or ACU, dollar balances and Offshore Banking Unit, or OBU, liabilities are exempt from CRR; IFSC Banking Unit, or IBU, liabilities and G-sec repo are exempt from both.
> 1 N: "Exempt: ACU/OBU (CRR) · IBU & G-sec repo (CRR+SLR)" [F10]

N027 · Watch one trap: corporate-bond repo is NOT exempt; only government-security repo is exempt.
> 1 C: trap card "G-sec repo = Exempt · Corporate-bond repo = IN NDTL" [F11]

N028 · Are 7-year Long-Term Bonds for infrastructure and affordable housing still exempt in December twenty twenty-six?
> 1 S: question card "Infra/affordable housing LTB exemption still alive?" · H: 3 s

N029 · Yes, confirmed in RBI's November twenty twenty-five Directions: deduct the lower of Eligible Credit or Long-Term Bonds.
> 1 N: "LTB (≥7 yr INR plain vanilla): DTL = I − Min(EC, LB)" [F13, F14]

N030 · Also, the temporary twenty twenty-six reserve exemption for fresh NRE and FCNR(B) deposits closed the thirty-first of August twenty twenty-six.
> 1 N: "2026 NRE/FCNR(B) window closed 31 Aug 2026 (prior deposits keep cover)" [F12]

N031 · NDTL, tested. First: is NABARD refinance included in NDTL?
> 1 S: pause check Q1 "NABARD refinance in NDTL?" · H: 3 s

N032 · No, RBI and DFI refinance is excluded from both CRR and SLR.
> 1 N: "Q1: No — excluded under Para 19(1) ✓" [F8]

N033 · Second: if inter-bank assets exceed liabilities by ₹700 crore, do you subtract it?
> 1 S: pause check Q2 "Subtract excess inter-bank assets?" · H: 3 s

N034 · No, net inter-bank liability stops at zero and never reduces public deposits.
> 1 N: "Q2: No — floor at ₹0 ✓" [F7]

N035 · Third, a twist: ₹2,500 crore infra bonds against ₹2,000 crore eligible loans. Deduct what?
> 1 S: pause check Q3 "LB ₹2,500 cr vs EC ₹2,000 cr → deduction?" · H: 4 s

N036 · ₹2,000 crore — always the lower of Eligible Credit and Long-Term Bonds.
> 1 N: "Q3: Min(2,000, 2,500) = ₹2,000 cr ✓" [F14]

N037 · So: strip own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds.
> 1 B: box around NDTL formula on notebook page [F8, F9, F14]

## Chapter 2 · CRR, SLR, the new fortnight, and the 90% daily floor

N038 · Recall from Chapter 1: is corporate-bond repo exempt from CRR and SLR?
> 1 S: recall card "Corporate-bond repo exempt?" · H: 3 s

N039 · No, corporate-bond repo counts inside NDTL. Now let us measure both statutory scoops.
> 1 N: "Corporate-bond repo = IN NDTL ✓" [F11]

N040 · Legal basis: CRR is RBI Act section 42(1); SLR is Banking Regulation Act section 24.
> 1 C: legal basis card "CRR: RBI Act s.42(1) | SLR: BR Act s.24" [F16, F21]

N041 · In June twenty oh six, Parliament removed CRR's 3% to 20% band, leaving no statutory floor and no ceiling, and RBI stopped paying interest on CRR.
> 1 N: "CRR: no floor, no ceiling (2006 Act); 0% interest" [F16, F17]

N042 · In January twenty oh seven, Parliament removed SLR's 25% floor while keeping the 40% ceiling.
> 1 N: "SLR: no floor (2007 Act), 40% statutory ceiling" [F21]

N043 · CRR stands at 3.0% of NDTL, cut in four 25-bps steps by the twenty-ninth of November twenty twenty-five.
> 1 N: "CRR = 3.0% (4% → 3% by 29 Nov 2025)" · M: Reserves & payments → CRR [F18]

N044 · Many older classes still teach 4% CRR and alternate-Friday fortnights. Both rules changed in late twenty twenty-five.
> 1 C: trap card "Old: 4 % / 4.5 % (older book) CRR & Fri–Fri ✗ | Now: 3 % CRR & 1–15 / 16–month end" [F18, F19]

N045 · Write this down: from the fifteenth of December twenty twenty-five, under the Banking Laws Amendment Act, every fortnight runs from the first to the fifteenth, or from the sixteenth to month-end.
> 1 N: "Fortnight (w.e.f. 15 Dec 2025): 1–15 & 16–month end" · B: underline date [F19]

N046 · Reserves for 16 to the thirty-first of December rest on NDTL of the thirtieth of November, the last day of the second fortnight before.
> 1 S: calendar strip "30 Nov NDTL → 16–31 Dec reserves" [F19]

N046a · In a multi-fortnight table, trace each fortnight back one step: the first to the fifteenth of March rests on the fifteenth of February, and the second half of March rests on the last day of February.
> 1 C: "1–15 Mar ← 15 Feb · 16–31 Mar ← last day of Feb" [F19]

N046b · One wording point. Older questions, and some recent ones, still say "the second preceding Friday". That was the calendar before the fifteenth of December twenty twenty-five; the lag is the same one fortnight. If it is the only option that fits, pick it; today's wording is the last day of the second preceding fortnight.
> 1 C: card "'Second preceding Friday' = old wording, same one-fortnight lag · today: last day of 2nd preceding fortnight" [F19]

N047 · Now a dated trap. From the sixteenth of October twenty twenty-six the daily minimum rose to ninety-nine percent. From the first of December, it is back to ninety.
> 1 C: trap card "99 % only 16 Oct–30 Nov 2026 (RBI/2026-27/290) · 90 % from 1 Dec 2026 (RBI/2026-27/310)" · G: glow "90%" [F20]

N047a · So every day you hold at least ninety percent, and the fortnight's average must still reach a full hundred.
> 1 N: "Daily ≥ 90 % · Fortnight average ≥ 100 % (MD ¶10)" [F20]

N047b · In the exam, answer by today's rule. If the options show only ninety-nine, the item was set while that rule ran, so choose it.
> 1 C: exam-rule card "Today's figure first · old figure only if it is the only fit"

N048 · Let us work a shortfall sum on ₹40,000 crore NDTL. Press 40,000 times 3%.
> 1 S: calculator display 40000 × 3 % = 1200 · N: "Required CRR = ₹1,200 cr" [F18]

N049 · Required CRR is ₹1,200 crore. Press 1,200 times 90% for the daily floor: ₹1,080 crore.
> 1 S: calculator display 1200 × 90 % = 1080 · N: "Daily floor ₹1,080 cr (Oct–Nov 99 % gave ₹1,188 cr)" [F20]

N050 · Day 1 RBI balance is ₹1,040 crore, a ₹40 crore shortfall below ₹1,080 crore.
> 1 N: "Day 1 balance ₹1,040 cr → shortfall = 1,080 − 1,040 = ₹40 cr"

N050a · Two traps here. Papers print the repo rate beside the CRR to bait the wrong figure. And the daily shortfall is measured below the 90% floor, while the fortnight's average is measured against the full 100%.
> 1 T: "Repo rate in a penalty sum ✗ · daily < 90% · fortnight average < 100%" [F20, F30]

N050b · Read the stem first: if the paper prints its own CRR, say 4.5%, or its own Bank Rate, work with the printed figure. If it gives none, use today's 3% and 6.25%.
> 1 N: "Printed CRR / Bank Rate in the stem? use it · else 3% and 6.25%"

N051 · Day 1 penal interest is Bank Rate plus 3%. With Bank Rate at 6.25%, that equals 9.25% per annum.
> 1 N: "Day 1 penal rate = 6.25% + 3% = 9.25% p.a. (RBI/2026-27/324)" [F30, F35]

N052 · Key ₹40 crore as 400000000, times 9.25%, divided by 365: Day 1 penal interest is ₹1,01,369.86.
> 1 S: calculator 400000000 × 9.25 % ÷ 365 = 101369.86 · N: "Day 1 penalty = ₹1,01,369.86" [F30]

N053 · Your turn: ₹40 crore shortfall continues on Day 2. Pause 15 seconds and compute penalty.
> 1 S: "Your turn · Day 2 shortfall ₹40 cr · Bank Rate 6.25%" · H: 15 s

N054 · On Day 2, penal interest jumps to Bank Rate plus 5%, or 11.25%, giving ₹1,23,287.67 for that day.
> 1 S: calculator 400000000 × 11.25 % ÷ 365 = 123287.67 · N: "Day 2 (11.25%) = ₹1,23,287.67" [F30]

N054a · The daily floor and the day-one, day-two penalty jump came up in June twenty twenty-three, June twenty twenty-six and December twenty twenty-six.
> 1 N: "Past exam: Jun 2023 · Jun 2026 · Dec 2026"

N055 · Common error: using October's 5.75% Bank Rate, or missing the jump to plus 5%.
> 1 C: error-analysis note "Not 8.75 % / 10.75 % (Bank Rate 5.75 % till 3 Dec 2026) · Day 2 jumps +3 → +5" [F30, F35]

N056 · If default continues into the next fortnight, section 42(3A) imposes fines on officers and lets RBI prohibit fresh deposits.
> 1 N: "s.42(3A): ₹500 fine on officers + RBI may bar fresh deposits" [F31]

N057 · Second scoop: Statutory Liquidity Ratio, or SLR, is 18.0% of NDTL daily.
> 1 N: "SLR = 18.0% daily (w.e.f. 11 Apr 2020)" · M: Reserves & payments → SLR [F22]

N058 · SLR sits in three asset classes: cash and deemed cash, bullion valued at or below market price, and unencumbered SLR securities.
> 1 N: "SLR assets: Cash/Deemed cash · Gold ≤ market · Unencumbered SLR secs" [F23, F25, F26]

N059 · Watch two traps: branch cash and SDF count for SLR, never CRR; mandatory CRR never counts for SLR, only excess CRR does.
> 1 C: trap card "Branch cash & SDF → SLR only · Excess CRR only → SLR" [F18, F23, F24]

N059a · Keep the big picture straight: CRR and SLR are separate requirements with separate jobs, a cash reserve for monetary control and a liquidity buffer for safety, even though both start from the same NDTL.
> 1 C: "CRR = monetary control · SLR = liquidity buffer · same NDTL, separate tools"

N060 · Eligible SLR securities are GoI dated securities, Treasury Bills including Cash Management Bills, and State Government Securities. Development-bank bonds do not automatically qualify.
> 1 N: "SLR secs: G-secs, T-Bills/CMBs, SGS · Dev-bank bonds OUT" [F26]

N061 · Securities pledged for market borrowing are encumbered and excluded, but securities carved out under the Marginal Standing Facility, or MSF, up to 2% of NDTL still count.
> 1 N: "Encumbered OUT · MSF (up to 2% NDTL) & FALLCR stay IN" [F27]

N062 · From the fifteenth of December twenty twenty-five, banks file one single electronic Form A on CIMS — RBI's Centralised Information Management System — within 5 days, with no provisional or final split.
> 1 N: "Form A (CRR): single CIMS filing within 5 days" [F28]

N063 · Monthly Form VIII for SLR goes on CIMS before the 20th of next month; SLR default carries identical penal rates and licence risk.
> 1 N: "Form VIII (SLR): before 20th · Penal 9.25%/11.25% · Licence risk" [F29, F32]

N064 · Reserves, tested. First: does branch vault cash count toward CRR?
> 1 S: pause check Q1 "Branch cash counts for CRR?" · H: 3 s

N065 · No, scheduled commercial banks hold CRR solely as balances with RBI; branch cash counts toward SLR instead.
> 1 N: "Q1: No — RBI balance only for CRR; branch cash is SLR ✓" [F18, F23]

N066 · Second: when is the single electronic Form A due after a fortnight ends?
> 1 S: pause check Q2 "Form A filing deadline?" · H: 3 s

N067 · Within 5 days after the last day of the fortnight, filed on CIMS.
> 1 N: "Q2: Within 5 days on CIMS ✓" [F28]

N068 · Third, a twist: ₹500 crore in SDF helps CRR or SLR?
> 1 S: pause check Q3 "SDF balance → CRR or SLR?" · H: 3 s

N069 · It is SLR only; SDF balances are eligible for SLR in Form VIII, never for CRR in Form A.
> 1 N: "Q3: SLR only, never CRR ✓" [F24]

N070 · CRR is 3% with a 90% daily floor, SLR is 18%, and shortfalls cost 9.25% then 11.25%.
> 1 B: box around CRR 3%/90% and SLR 18% summary [F18, F20, F22, F30]

## Chapter 3 · Monetary policy, MPC, M3, and the money multiplier

N071 · Recall from Chapter 2: what statutory ceiling applies to SLR under section 24?
> 1 S: recall card "Statutory ceiling on SLR?" · H: 3 s

N072 · 40% of NDTL, while the statutory floor was removed in twenty oh seven. Now let us see who sets policy rates.
> 1 N: "SLR statutory ceiling = 40%, no floor ✓" [F21]

N073 · Under RBI Act section 45ZA, India follows flexible inflation targeting: 4% Consumer Price Index, or CPI, inflation with a plus-or-minus 2% tolerance band.
> 1 N: "s.45ZA: CPI target 4% ± 2% (2%–6%)" · M: Reserves & payments → MPC [F33]

N074 · On the twenty-fifth of March twenty twenty-six, Government retained that 4% target through the thirty-first of March twenty thirty-one.
> 1 N: "Retained 25 Mar 2026 for 1 Apr 2026 – 31 Mar 2031" [F33]

N075 · If average CPI stays above 6% or below 2% for three consecutive quarters, RBI must report reasons and remedies to Government.
> 1 N: "Failure = 3 consecutive quarters outside 2%–6% → report to Govt" [F33]

N076 · Under section 45ZB, the 6-member Monetary Policy Committee — three RBI and three external — meets at least four times yearly, quorum four.
> 1 N: "s.45ZB: 6-member MPC · ≥4 meetings/yr · quorum 4 · Governor casting vote" [F34]

N077 · Minutes publish on day 14 under section 45ZL.
> 1 N: "s.45ZL: minutes on day 14" [F34]

N077a · On the fourth of December twenty twenty-six, the MPC raised the repo rate by fifty basis points, to 6.00%. Five voted for fifty; one, for twenty-five.
> 1 N: "4 Dec 2026: Repo 6.00% | SDF 5.75% | MSF & Bank Rate 6.25% · vote 5–1 (one for +25 bps) · stance 5–1" [F34, F35]

N078 · That moved S-D-F to 5.75%, M-S-F and Bank Rate to 6.25%, and the stance stayed calibrated tightening.
> 1 C: corridor card "5.75% SDF ← 6.00% Repo (WACR target) → 6.25% MSF/BR · calibrated tightening (retained)" [F35]

N079 · Reserve Money, M0, is the central bank's base; Broad Money, M3, is currency with public plus demand, time, and other RBI deposits.
> 1 N: "M0 = Base money · M3 = Currency + Demand + Time + Other RBI dep" [F36]

N080 · The money multiplier equals M3 divided by M0, like a waterwheel turning reserves into deposits, though public cash hoarding limits its spin.
> 1 S: waterwheel diagram M3 = m × M0 (limit: public cash & excess reserves) [F37]

N081 · Cutting CRR by 100 basis points on ₹200 lakh crore of NDTL injects ₹2 lakh crore of primary liquidity and lifts the multiplier.
> 1 S: calculator 20000000 × 1 % = 200000 · N: "(illustrative NDTL) 100 bps CRR cut → ₹2 lakh cr injected; m rises" [F37]

N081a · The other way round: raising CRR cuts both a bank's liquidity and its profit, because CRR money earns nothing and cannot be lent.
> 1 C: "CRR ↑ → liquidity ↓ · profit ↓ (idle, no interest)"

N081b · Cutting SLR works on the credit side: money comes out of Government securities and is free for loans, so credit supply and interest income can rise.
> 1 C: "SLR ↓ → funds freed for loans · credit ↑"

N082 · Money supply, tested. First: M0 ₹50 lakh crore, M3 ₹275 lakh crore. Multiplier?
> 1 S: pause check Q1 "M0 ₹50L cr, M3 ₹275L cr → multiplier?" · H: 4 s

N083 · 5.50, found by dividing 275 by 50. Second: who breaks a 3–3 tie inside the Monetary Policy Committee?
> 1 N: "Q1: 275 ÷ 50 = 5.50 ✓" · S: Q2 "Who breaks an MPC tie?" · H: 3 s

N084 · The RBI Governor holds a second or casting vote. And a CRR cut injects liquidity and expands M3 through the multiplier.
> 1 N: "Q2: Governor's casting vote ✓" · B: underline "CRR cut → injects liquidity" [F34, F37]

## Chapter 4 · Five-part case: Deccan Commercial Bank

N085 · Recall from Chapter 3: current Bank Rate and Day 1 penal rate?
> 1 S: recall card "Bank Rate & Day 1 penal rate?" · H: 3 s

N086 · Bank Rate is 6.25%, so Day 1 penal interest is 9.25%. Now let us run our five-part exam case.
> 1 N: "Bank Rate 6.25% · Day 1 penalty 9.25% ✓" [F30, F35]

N087 · Part 1: Deccan Commercial Bank holds ₹12,000 crore demand deposits, ₹28,000 crore time liabilities, and ₹2,000 crore ODTL: ₹42,000 crore.
> 1 S: case table "Demand 12,000 + Time 28,000 + ODTL 2,000 = ₹42,000 cr" [F2, F3, F5]

N088 · Its whiteboard also lists capital, NABARD refinance, tax provision, and DICGC claims — all excluded — plus excess inter-bank assets, so net inter-bank is zero.
> 1 N: "Capital, NABARD, tax, DICGC = OUT · Net inter-bank = ₹0" [F7, F8, F9]

N089 · Its time liabilities include ₹2,500 crore of seven-year infra bonds, against ₹2,000 crore of eligible loans. Deduct the lower: adjusted NDTL is ₹40,000 crore.
> 1 S: calculator 42000 − 2000 = 40000 · N: "LB sits inside I first · then I − Min(EC, LB) · Q1: Adjusted NDTL = ₹40,000 cr" [F14]

N090 · Part 2: at 3%, required CRR is ₹1,200 crore, and the 90% daily floor is ₹1,080 crore, branch cash excluded.
> 1 N: "Q2: CRR ₹1,200 cr · 90% daily floor ₹1,080 cr (branch cash OUT)" [F18, F20]

N091 · Part 3: SLR at 18% is ₹7,200 crore. Your turn: pick the assets that qualify and add them up.
> 1 S: asset list "Branch cash 150 · Excess CRR 30 · SDF 120 · Bullion 200 · Unenc G-secs 6,900 · Encumbered 400 · Dev-bank bonds 300" · H: 5 s

N092 · Drop the ₹400 crore encumbered securities and ₹300 crore development-bank bonds. Eligible SLR totals ₹7,400 crore — a ₹200 crore surplus.
> 1 S: calculator 150 + 30 + 120 + 200 + 6900 = 7400 · N: "Q3: Eligible SLR ₹7,400 cr → Surplus ₹200 cr" [F23–F27]

N093 · Part 4, an exam favourite: cost of SLR non-deployment. That ₹200 crore surplus earns 6.80% instead of 9.80% in loans.
> 1 S: "Excess SLR ₹200 cr · G-sec 6.80% vs Advances 9.80%" · H: 5 s

N094 · Press 9.8 minus 6.8, giving 3%, times ₹200 crore: ₹6.00 crore of annual opportunity cost.
> 1 S: calculator 200 × 3 % = 6 · N: "Q4: Opportunity cost = ₹6.00 cr/year"

N095 · Part 5: Day 5 is the first short day this fortnight. The RBI balance slips to ₹1,050 crore, ₹30 crore below ₹1,080.
> 1 S: "Day 5 balance ₹1,050 cr vs ₹1,080 cr floor → shortfall = 1,080 − 1,050 = ₹30 cr" · H: 5 s

N096 · Press 300000000 times 9.25% divided by 365: ₹76,027.40 in penal interest for that single day.
> 1 S: calculator 300000000 × 9.25 % ÷ 365 = 76027.40 · N: "Q5: Day 5 penalty = ₹76,027.40" [F30]

N096a · Now a second case, the way the December twenty twenty-six papers set it: build NDTL from a raw ledger, find the base date, ignore a distractor rate, and check five daily balances. Deccan Commercial Bank is planning reserves for the fortnight from the first to the fifteenth of January twenty twenty-seven. Three fortnight-end ledgers sit on the desk: the thirtieth of November, the fifteenth of December, and the thirty-first of December.
> 1 C: "Case 2 · Deccan Commercial Bank · fortnight 1–15 Jan 2027 · ledgers 30 Nov · 15 Dec · 31 Dec"

N096b · Step 1: which ledger supplies the NDTL for this fortnight?
> 1 N: "Step 1: base date?" · H: 4 s

N096c · The fifteenth of December twenty twenty-six, the last day of the second preceding fortnight.
> 1 N: "15 Dec 2026" [F19]

N096d · Step 2: on that date, liabilities to others total ₹63,000 crore, with inter-bank items kept aside. Inside them sit ₹3,500 crore of capital and reserves, ₹1,500 crore of SIDBI refinance, and ₹4,000 crore of seven-year infra bonds against ₹3,000 crore of eligible infra loans. Inter-bank assets exceed inter-bank liabilities by ₹500 crore. What is adjusted NDTL?
> 1 C: "₹63,000 cr · capital + reserves 3,500 · SIDBI 1,500 · infra bonds 4,000 vs loans 3,000 · inter-bank assets +500" · H: 8 s

N096e · Key 63,000 minus 3,500 minus 1,500 minus 3,000: ₹55,000 crore. Capital and refinance go out, the excess inter-bank assets stop at zero, and only the lower figure, ₹3,000 crore, comes off for the infra bonds.
> 1 N: "63,000 − 3,500 − 1,500 − 3,000 = ₹55,000 cr" [F7, F8, F10]

N096f · Step 3: CRR is 3%, SLR 18%, repo 6.00%, Bank Rate 6.25%. Find required CRR, the daily floor, and required SLR.
> 1 N: "Step 3: CRR? floor? SLR?" · H: 8 s

N096g · Leave the repo rate alone. 55,000 times 3% is ₹1,650 crore; times 90% gives the floor, ₹1,485 crore; 55,000 times 18% is ₹9,900 crore of SLR.
> 1 N: "CRR ₹1,650 cr · floor ₹1,485 cr · SLR ₹9,900 cr"

N096h · Step 4: from day 1 to day 5, the RBI balance reads ₹1,700, ₹1,680, ₹1,460, ₹1,435 and ₹1,720 crore. Which days break the floor, and by how much?
> 1 C: "Days 1–5: 1,700 · 1,680 · 1,460 · 1,435 · 1,720" · H: 6 s

N096i · Days 3 and 4. Day 3 is short by ₹25 crore, day 4 by ₹50 crore. Days 1, 2 and 5 are above ₹1,485 crore.
> 1 N: "Day 3 short ₹25 cr · day 4 short ₹50 cr"

N096j · Step 5, no options: the penal interest for day 3, the first short day.
> 1 N: "Step 5: day-3 penal interest?" · H: 8 s

N096k · Key twenty-five crore, that is 25 followed by seven zeros, times 9.25%, divided by 365: ₹63,356.16.
> 1 N: "25 cr × 9.25% ÷ 365 = ₹63,356.16" [F30]

N096l · Step 6: day 4 is the second short day in a row. Its penal interest, and the total for both days?
> 1 N: "Step 6: day 4? total?" · H: 8 s

N096m · Now Bank Rate plus 5%, 11.25%. Key fifty crore, 50 followed by seven zeros, times 11.25%, divided by 365: ₹1,54,109.59. Add ₹63,356.16: ₹2,17,465.75 in all.
> 1 N: "50 cr × 11.25% ÷ 365 = ₹1,54,109.59 · total ₹2,17,465.75" [F30]

N097 · Mixed check: two SLR-only items, and which repo counts inside NDTL?
> 1 S: mixed check card "2 SLR-only items + 1 repo inside NDTL?" · H: 4 s

N098 · Branch cash and SDF balances count for SLR only, and corporate-bond repo counts inside NDTL while G-sec repo is exempt.
> 1 N: "SLR-only: branch cash & SDF · IN NDTL: corporate-bond repo ✓" [F11, F23, F24]

N098a · Before the recap, a past-exam round in our own words, with fresh numbers.
> 1 C: "Past-exam round"

N098b · Question 1, three statements. One: SIDBI refinance sits under Borrowings and stays out of NDTL. Two: net inter-bank liabilities are exempt from CRR, but a positive balance still counts for SLR. Three: IFSC Banking Unit liabilities are exempt from CRR only. Which are correct?
> 1 C: "Q1 · 1 SIDBI refinance out · 2 inter-bank CRR-exempt, SLR in · 3 IBU CRR-only" · H: 5 s

N098c · One and two. IBU liabilities are exempt from both CRR and SLR.
> 1 N: "Q1 → 1 and 2 (IBU: both)"

N098d · Question 2: which is NOT true today? A, CRR has had no statutory floor or ceiling since June twenty oh six. B, SLR has a 40% ceiling and no floor. C, the mandatory CRR balance counts toward SLR. D, CRR and SLR are separate tools that share one NDTL.
> 1 C: "Q2 · NOT true? A CRR no band · B SLR 40% ceiling · C mandatory CRR counts for SLR · D separate tools" · H: 5 s

N098e · C. Only CRR held above the requirement can count for SLR.
> 1 N: "Q2 → C"

N098f · Question 3, no options: adjusted NDTL is ₹80,000 crore, CRR 3%, repo 6.00%, and today's RBI balance ₹2,100 crore. What is the shortfall below the daily floor, in crore?
> 1 C: "Q3 · typed · NDTL ₹80,000 cr · CRR 3% · repo 6% · balance ₹2,100 cr" · H: 8 s

N098g · ₹60 crore. Required CRR is ₹2,400 crore, the floor ₹2,160 crore, and 2,160 minus 2,100 is 60. The repo rate plays no part.
> 1 N: "2,400 × 90% = 2,160 − 2,100 = ₹60 cr"

N098h · Question 4, no options: a question gives the Bank Rate as 6.75%. What penal rates apply on the first and the second short day?
> 1 C: "Q4 · typed · Bank Rate 6.75%: day 1? day 2?" · H: 5 s

N098i · 9.75% on the first day and 11.75% on the next: plus 3%, then plus 5%.
> 1 N: "9.75% · 11.75%"

N098j · Question 5: which date's NDTL governs the fortnight from the sixteenth to the thirty-first of January twenty twenty-seven?
> 1 C: "Q5 · fortnight 16–31 Jan 2027: base date?" · H: 5 s

N098k · The thirty-first of December twenty twenty-six, the last day of the second preceding fortnight.
> 1 N: "31 Dec 2026"

N098l · Question 6: if RBI raises CRR by 50 basis points, what happens to a bank's liquidity and profit?
> 1 C: "Q6 · CRR +50 bps: liquidity? profit?" · H: 4 s

N098m · Both fall: more money sits idle with RBI, earning nothing.
> 1 N: "Both fall"

## Close

N099 · Four parts made up today's Reserves map. Say them before the recap does.
> 1 M: blank mind map branch "Reserves and payments" (4 empty boxes) · H: 5 s

N100 · Part one: NDTL with thirteen exclusions and the long-term bond formula. Part two: CRR at 3% and 90% daily.
> 1 M: fill nodes 1 "NDTL" and 2 "CRR" [F1, F18, F20]

N101 · Part three: SLR at 18% across cash, bullion, and unencumbered sovereign securities. Part four: MPC, policy corridor, M3, and the money multiplier.
> 1 M: fill nodes 3 "SLR" and 4 "MPC" [F22, F33–F37]

N102 · You can now handle NDTL, CRR, SLR, penalties, and the MPC.
> 1 C: "You can now (C4.1): NDTL · CRR 3%/90% · SLR 18% · Penalties · MPC/M3"

N103 · Outside today: LAF auctions were covered earlier; payment plumbing comes next class.
> 1 C: scope card "Earlier: LAF auctions · Next class: RTGS, NEFT, CCIL, NDS-OM"

N104 · Homework: on ₹50,000 crore NDTL, compute CRR, the 90% daily floor, and SLR.
> 1 N: "Homework: NDTL ₹50,000 cr → CRR? 90% floor? SLR?"

N105 · Carry one question into next class: at 4:55 p.m., your treasury pays ₹300 crore for a bond. Which pipe settles it, and when?
> 1 S: preview card "4:55 p.m. · ₹300 cr G-sec trade · Which pipe? When final?"

N106 · That closes reserves and monetary policy. Take a breath, and bring the three-hundred-crore question with you.
> 1 S: notebook closes gently
