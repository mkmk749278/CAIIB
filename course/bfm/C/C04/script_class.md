# C04 · "CRR, SLR, NDTL and monetary policy" · CLASS EDITION (script c1, with cue sheet)
* Status: **c2**, 2026-12-06: review `review_c1.md` REWORK (numbers only; 2 H, 6 M, 6 L) applied: daily CRR floor 90 % (RBI/2026-27/310) and every shortfall sum; Bank Rate 6.25 % after the MPC of 4 Dec 2026 (penal 9.25 / 11.25 %); story moved to NDTL 30 Nov 2026 / fortnight 16–31 Dec; warm-up answers C03 homework; book traps (CRR 4.5 % ✗, reverse repo floor ✗). Re-review c2 pending. Earlier: **c1 GEMINI DRAFT, gate PASS, full review pending** (owner, 2026-11-24: "save as drafts, check later"). Not locked: do not voice until reviewed.
* Plan: course/bfm/C/plans_C.md §C04 (v4 split: C04 = C4.1 — NDTL, exclusions, LTB exemption, CRR, SLR, daily minimum 90 % (99 % only 16 Oct – 30 Nov 2026), new fortnight, penalties, MPC, M3, money multiplier, 5-part case; C4.3 payment & settlement systems moved to C04b; all 6 v3 depth additions covered). Course order v4: C03 → C04 → C04b.
* Syllabus: C4.1 (Reserve assets: CRR and SLR).
* Facts: C04_fact_sheet, rows cited as [F1]–[F38]. Sums: C04_numericals (verified two independent ways in Python Decimal). Practice: C04_practice. Map nodes: C04_map_nodes.
* Rule version (opening card): "RBI Act 1934 ss. 42, 45ZA–45ZL, 49 · BR Act 1949 ss. 18, 24, 46 · Banking Laws (Amendment) Act, 2025 (w.e.f. 15 Dec 2025) · RBI (Commercial Banks – CRR and SLR) Directions, 2025 (updated 27 Nov 2026) · RBI/2026-27/310 (daily CRR 90 % from 1 Dec 2026; 99 % only 16 Oct – 30 Nov 2026) · RBI (Commercial Banks – Resource Raising Norms) Directions, 2025 · Monetary Policy Statement (7 Oct 2026) · as at 31 December 2026 (verify 2–4 Dec 2026 MPC at freeze)".
* Greeting / goodbye (new, verified unused in greetings.md and C01): greeting "Hello everyone, and welcome back to the desk. Today we measure what a bank must set aside before it lends."; goodbye "That is reserves and monetary policy clear in your head. Close the notebook, take a breath, and I will see you next class."
* Story: Morning review at the Mumbai treasury of Deccan Commercial Bank (illustrative), looking at a whiteboard of the bank's liabilities on 15 October 2026 to compute reserves for the fortnight 1–15 November 2026. All names, amounts, rates, and dates are illustrative.
* Holds: recall and check questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "C-R-R", "S-L-R", "N-D-T-L", "O-D-T-L", "L-T-B", "S-D-F", "M-S-F", "W-A-C-R", "C-I-M-S", "M-P-C", "C-P-I", "M-zero", "M-one", "M-three"; "section forty-two, sub-section one" on first use, then "forty-two-one"; "five point seven five per cent" for 5.75%; "eight point seven five per cent" for 8.75%; "forty thousand crore" for ₹40,000 crore.
* Not in this video: LAF auction mechanics, VRR/VRRR tenors, and OMO (covered earlier in this module); payment and settlement systems — RTGS, NEFT, CCIL, NDS-OM, PSS Act (next class); bond pricing and HTM/AFS/FVTPL valuation (later in this module); LCR and NSFR (covered in risk management).
* Length: 1,788 spoken words + ~2.7 min of holds ≈ 14.6 min at 150 wpm (exact count verified by linter; 0 lines > 25 words; 0 spoken lesson codes; 0 exclamation marks).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: a jar of bank deposits with two scoops taken out (CRR cash to RBI, SLR liquid assets kept) beside a calendar showing the new 1st–15th and 16th–month-end fortnights with a 90 % daily bar.


---

## Warm-up

N001 · [warmly] Hello everyone, and welcome back to the desk. Today we measure what a bank must set aside before it lends.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "CRR, SLR, NDTL and Monetary Policy"

N002 · Phone on silent, basic calculator beside you. Let us begin with two recall questions.
> 1 S: warm-up desk icon + 8-function calculator icon

N003 · From last class: a 146-day C-D of ten lakh rupees at seven point five percent. Price per hundred, and proceeds?
> 1 S: recall card "146-day CD · ₹10 lakh · 7.50 % → price? proceeds?" · H: 8 s

N004 · Seven point five times one forty-six, divided by thirty-six five hundred, plus one, gives one point zero three. Price: ninety-seven point zero eight seven four.
> 1 N: "7.5 × 146 ÷ 36500 + 1 = 1.03 · 100 ÷ 1.03 = 97.0874 · × 1,00,000 = proceeds ₹9,70,874 ✓"

N004a · So the proceeds are nine lakh seventy thousand eight hundred seventy-four rupees.
> 1 B: box "₹9,70,874"

N005 · Reach back two classes: which overnight facility forms the RBI policy corridor floor today?
> 1 S: recall card "Floor of the LAF corridor?" · H: 3 s

N006 · The Standing Deposit Facility, or S-D-F, is the floor, twenty-five basis points below repo. Not reverse repo.
> 1 N: "SDF = corridor floor (repo − 25 bps) ✓ · reverse repo = floor ✗" [F35]

N007 · Reserve assets appeared in 4 of 7 recent exam cycles, often as linked cases.
> 1 C: exam-signal badge "4 of 7 cycles · linked cases" [F38]

N008 · Stay with me to master NDTL, CRR, SLR, shortfall penalties, and monetary policy.
> 1 N: goal line "NDTL → CRR & SLR → 90 % daily floor → MPC & M3"

N009 · Picture Deccan Commercial Bank, illustrative, facing a liability whiteboard on thirty November twenty twenty-six.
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

N015 · Time liabilities are payable later: fixed deposits, recurring deposits, cash certificates, staff security deposits, and gold deposits.
> 1 N: "Time: FD, RD, cash cert, staff security, gold deposits" [F3]

N016 · How are savings deposits split into demand and time? Recall the two dates.
> 1 S: question card "Savings split dates?" · H: 3 s

N017 · On 31 March and 30 September: average monthly minimum is time; the rest is demand.
> 1 N: "Savings split: 31 Mar & 30 Sep (min = time, rest = demand)" [F4]

N018 · We also add Other Demand and Time Liabilities, or ODTL: accrued deposit interest, bills payable, unpaid dividends, Tier 2 borrowings, and derivative cash collateral.
> 1 N: "ODTL: accrued interest, bills payable, Tier 2, derivative cash" [F5]

N019 · Foreign borrowings count as liabilities to others; lending abroad cannot be netted.
> 1 N: "Borrow abroad = IN · Lend abroad = NO netting" [F6]

N020 · Many think excess inter-bank assets reduce public deposits. Wrong: net inter-bank stops at zero.
> 1 C: trap card "Inter-bank assets > liabilities → net = ₹0 (never negative)" [F7]

N021 · Scheduled banks are also exempt from CRR on net domestic inter-bank liabilities.
> 1 N: "Net domestic inter-bank liability: exempt from CRR" [F7, F10]

N022 · Answering our whiteboard: thirteen items are excluded from both CRR and SLR under paragraph 19.
> 1 C: "13 Exclusions (Para 19 · out of both CRR & SLR)" [F8, F9]

N023 · Group one is own funds and refinance: paid-up capital, reserves, Tier 1 borrowings, profit balance, and refinance from RBI, NABARD, SIDBI, NHB, EXIM, NaBFID.
> 1 N: "OUT (1): Capital, reserves, T1/AT1, P&L, RBI/DFI refinance" [F8]

N024 · Group two is third-party claims and tax: net income-tax provision, pending DICGC, ECGC, and NCGTC claim receipts, Court Receiver funds, and ad-hoc insurance receipts.
> 1 N: "OUT (2): Net tax prov, DICGC/ECGC/NCGTC, Court Receiver" [F9]

N025 · Group three is special items: Bankers Acceptance Facility, NABARD rural godown subsidy, 0% government subsidy deposits, unrealised trading derivative gains, advance fees, rediscounted bills.
> 1 N: "OUT (3): BAF, govt/NABARD subsidy, unrealised derivs, rediscounted bills" [F9]

N026 · Next come exempted categories under paragraph 20: ACU dollar balances and OBU liabilities are exempt from CRR; IBU liabilities and G-sec repo from both.
> 1 N: "Exempt: ACU/OBU (CRR) · IBU & G-sec repo (CRR+SLR)" [F10]

N027 · Watch one trap: corporate-bond repo is NOT exempt; only government-security repo is exempt.
> 1 C: trap card "G-sec repo = Exempt · Corporate-bond repo = IN NDTL" [F11]

N028 · Are 7-year Long-Term Bonds for infrastructure and affordable housing still exempt in December 2026?
> 1 S: question card "Infra/affordable housing LTB exemption still alive?" · H: 3 s

N029 · Yes, confirmed in RBI's November 2025 Directions: deduct the lower of Eligible Credit or Long-Term Bonds.
> 1 N: "LTB (≥7 yr INR plain vanilla): DTL = I − Min(EC, LB)" [F13, F14]

N030 · Also, the temporary 2026 reserve exemption for fresh NRE and FCNR(B) deposits closed 31 August 2026.
> 1 N: "2026 NRE/FCNR(B) window closed 31 Aug 2026 (prior deposits keep cover)" [F12]

N031 · Pause check for Chapter 1. First: is NABARD refinance included in NDTL?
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

N037 · One thing to remember from Chapter 1: strip own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds.
> 1 B: box around NDTL formula on notebook page [F8, F9, F14]

## Chapter 2 · CRR, SLR, the new fortnight, and the 99% daily floor

N038 · Recall from Chapter 1: is corporate-bond repo exempt from CRR and SLR?
> 1 S: recall card "Corporate-bond repo exempt?" · H: 3 s

N039 · No, corporate-bond repo counts inside NDTL. Now let us measure both statutory scoops.
> 1 N: "Corporate-bond repo = IN NDTL ✓" [F11]

N040 · Legal basis: CRR is RBI Act section 42(1); SLR is Banking Regulation Act section 24.
> 1 C: legal basis card "CRR: RBI Act s.42(1) | SLR: BR Act s.24" [F16, F21]

N041 · In June 2006, Parliament removed C-R-R's three to twenty percent band, and R-B-I pays no interest on C-R-R.
> 1 N: "CRR: no floor, no ceiling (2006 Act); 0% interest" [F16, F17]

N042 · In January 2007, Parliament removed SLR's 25% floor while keeping the 40% ceiling.
> 1 N: "SLR: no floor (2007 Act), 40% statutory ceiling" [F21]

N043 · CRR stands at 3.0% of NDTL, cut in four 25-bps steps by 29 November 2025.
> 1 N: "CRR = 3.0% (4% → 3% by 29 Nov 2025)" · M: Reserves & payments → CRR [F18]

N044 · Older books print four point five percent C-R-R, many classes say four, with alternate-Friday fortnights. All changed in late twenty twenty-five.
> 1 C: trap card "4.5 % (IIBF book, 2023) / 4 % ✗ · Fri–Fri ✗ | 3 % · 1–15 / 16–end ✓" [F18, F19]

N045 · Write this down: from 15 December 2025, under the Banking Laws Amendment Act, every fortnight is 1st to 15th, or 16th to month-end.
> 1 N: "Fortnight (w.e.f. 15 Dec 2025): 1–15 & 16–month end" · B: underline date [F19]

N046 · One-fortnight lag: reserves for sixteen to thirty-one December rest on the N-D-T-L of thirty November.
> 1 S: calendar strip "30 Nov NDTL → 16–31 Dec reserves" [F19]

N047 · Each day, hold at least ninety percent of required C-R-R; the fortnight average must still reach the full hundred.
> 1 C: card "daily minimum 90 % · fortnightly average 100 %" · G: glow "90 %" [F20]

N047a · Careful: R-B-I raised the floor to ninety-nine percent from sixteen October twenty twenty-six, then cut it back to ninety from first December.
> 1 C: trap card "99 % ✗ (16 Oct – 30 Nov 2026 only) · 90 % ✓ from 1 Dec 2026 (RBI/2026-27/310)" [F20]

N048 · Let us work a shortfall sum on ₹40,000 crore NDTL. Press 40,000 times 3%.
> 1 S: calculator display 40000 × 3 % = 1200 · N: "Required CRR = ₹1,200 cr" [F18]

N049 · Required C-R-R is twelve hundred crore. Press twelve hundred times ninety percent for the daily floor.
> 1 S: calculator display 1200 × 90 % = 1080 · N: "90 % daily floor = ₹1,080 cr" [F20]

N050 · Day one R-B-I balance is ten forty crore, a forty crore shortfall below ten eighty crore.
> 1 N: "Day 1 balance ₹1,040 cr → shortfall = 1,080 − 1,040 = ₹40 cr"

N051 · Day one penal interest is Bank Rate plus three. Bank Rate is six point two five, so that is nine point two five percent a year.
> 1 N: "Day 1 penal rate = 6.25 % + 3 % = 9.25 % p.a." [F30, F35]

N052 · Key forty crore as 400000000, times nine point two five percent, divided by 365: one lakh one thousand three hundred seventy rupees.
> 1 S: calculator 400000000 × 9.25 % ÷ 365 = 101369.86 · N: "Day 1 penalty = ₹1,01,369.86" [F30]

N053 · Your turn: ₹40 crore shortfall continues on Day 2. Pause 15 seconds and compute penalty.
> 1 S: "Your turn · Day 2 shortfall ₹40 cr · Bank Rate 6.25 %" · H: 15 s

N054 · On day two, penal interest jumps to Bank Rate plus five, or eleven point two five percent: one lakh twenty-three thousand two hundred eighty-eight rupees.
> 1 S: calculator 400000000 × 11.25 % ÷ 365 = 123287.67 · N: "Day 2 (11.25 %) = ₹1,23,287.67" [F30]

N055 · Common error: using the old five point seven five Bank Rate, or missing the jump to plus five.
> 1 C: error-analysis note "Not 8.75 % / 10.75 % · Day 2 jumps +3 % → +5 %" [F30, F35]

N056 · If default runs into the next fortnight, section forty-two, three-A, allows fines up to five hundred rupees on officers, and R-B-I may bar fresh deposits.
> 1 N: "s.42(3A): ₹500 fine on officers + RBI may bar fresh deposits" [F31]

N057 · Second scoop: Statutory Liquidity Ratio, or SLR, is 18.0% of NDTL daily.
> 1 N: "SLR = 18.0% daily (w.e.f. 11 Apr 2020)" · M: Reserves & payments → SLR [F22]

N058 · SLR sits in three asset classes: cash and deemed cash, bullion valued at or below market price, and unencumbered SLR securities.
> 1 N: "SLR assets: Cash/Deemed cash · Gold ≤ market · Unencumbered SLR secs" [F23, F25, F26]

N059 · Watch two traps: branch cash and SDF count for SLR, never CRR; mandatory CRR never counts for SLR, only excess CRR does.
> 1 C: trap card "Branch cash & SDF → SLR only · Excess CRR only → SLR" [F18, F23, F24]

N060 · Eligible SLR securities are GoI dated securities, Treasury Bills including Cash Management Bills, and State Government Securities. Development-bank bonds do not automatically qualify.
> 1 N: "SLR secs: G-secs, T-Bills/CMBs, SGS · Dev-bank bonds OUT" [F26]

N061 · Securities pledged for market borrowing are encumbered and excluded. Securities carved out under M-S-F, up to two percent of N-D-T-L, still count, without a waiver.
> 1 N: "Encumbered OUT · MSF (up to 2% NDTL) & FALLCR stay IN" [F27]

N062 · From 15 December 2025, banks file one single electronic Form A on CIMS within 5 days, with no provisional or final split.
> 1 N: "Form A (CRR): single CIMS filing within 5 days (2 digital signs)" [F28]

N063 · Monthly Form VIII for SLR goes on CIMS before the 20th of next month; SLR default carries identical penal rates and licence risk.
> 1 N: "Form VIII (SLR): before 20th · Penal 9.25 % / 11.25 % · Licence risk" [F29, F32]

N064 · Chapter 2 pause check. First: does branch vault cash count toward CRR?
> 1 S: pause check Q1 "Branch cash counts for CRR?" · H: 3 s

N065 · No, scheduled commercial banks hold CRR solely as balances with RBI; branch cash counts toward SLR instead.
> 1 N: "Q1: No — RBI balance only for CRR; branch cash is SLR ✓" [F18, F23]

N066 · Second: when is the single electronic Form A due after a fortnight ends?
> 1 S: pause check Q2 "Form A filing deadline?" · H: 3 s

N067 · Within 5 days after the last day of the fortnight on CIMS, signed digitally by two authorised officials.
> 1 N: "Q2: Within 5 days on CIMS ✓" [F28]

N068 · Third, a twist: ₹500 crore in SDF helps CRR or SLR?
> 1 S: pause check Q3 "SDF balance → CRR or SLR?" · H: 3 s

N069 · S-L-R only. S-D-F balances count for S-L-R in Form Eight, never for C-R-R in Form A.
> 1 N: "Q3: SLR only, never CRR ✓" [F24]

N070 · Remember from chapter two: C-R-R three percent with a ninety percent daily floor, S-L-R eighteen, penalties nine point two five, then eleven point two five.
> 1 B: box around CRR 3 % / 90 % and SLR 18 % summary [F18, F20, F22, F30]

## Chapter 3 · Monetary policy, MPC, M3, and the money multiplier

N071 · Recall from Chapter 2: what statutory ceiling applies to SLR under section 24?
> 1 S: recall card "Statutory ceiling on SLR?" · H: 3 s

N072 · 40% of NDTL, while the statutory floor was removed in 2007. Now let us see who sets policy rates.
> 1 N: "SLR statutory ceiling = 40%, no floor ✓" [F21]

N073 · Under RBI Act section 45ZA, India follows flexible inflation targeting: 4% CPI inflation with a plus-or-minus 2% tolerance band.
> 1 N: "s.45ZA: CPI target 4% ± 2% (2%–6%)" · M: Reserves & payments → MPC [F33]

N074 · On 25 March 2026, Government retained that 4% target through 31 March 2031.
> 1 N: "Retained 25 Mar 2026 for 1 Apr 2026 – 31 Mar 2031" [F33]

N075 · If average CPI stays above 6% or below 2% for three consecutive quarters, RBI must report reasons and remedies to Government.
> 1 N: "Failure = 3 consecutive quarters outside 2%–6% → report to Govt" [F33]

N076 · Under section 45ZB, the 6-member Monetary Policy Committee — three RBI and three external — meets at least four times yearly, quorum four.
> 1 N: "s.45ZB: 6-member MPC · ≥4 meetings/yr · quorum 4 · Governor casting vote" [F34]

N077 · Minutes publish on day fourteen under section forty-five Z-L. On four December twenty twenty-six, the M-P-C raised repo by fifty basis points to six percent.
> 1 N: "4 Dec 2026: repo 6.00 % | SDF 5.75 % | MSF & Bank Rate 6.25 %" [F34, F35]

N078 · That moved S-D-F to five point seven five, and M-S-F and Bank Rate to six point two five. The stance stays calibrated tightening.
> 1 C: corridor card "5.75 % SDF ← 6.00 % repo (WACR target) → 6.25 % MSF / Bank Rate · calibrated tightening" [F35]

N079 · Reserve Money, M0, is the central bank's base; Broad Money, M3, is currency with public plus demand, time, and other RBI deposits.
> 1 N: "M0 = Base money · M3 = Currency + Demand + Time + Other RBI dep" [F36]

N080 · The money multiplier equals M3 divided by M0, like a waterwheel turning reserves into deposits, though public cash hoarding limits its spin.
> 1 S: waterwheel diagram M3 = m × M0 (limit: public cash & excess reserves) [F37]

N081 · Cutting CRR by 100 basis points on ₹200 lakh crore of NDTL injects ₹2 lakh crore of primary liquidity and lifts the multiplier.
> 1 S: calculator 20000000 × 1 % = 200000 · N: "100 bps CRR cut → ₹2 lakh cr injected; m rises" [F37]

N082 · Chapter 3 check. First: M0 ₹50 lakh crore, M3 ₹275 lakh crore. Multiplier?
> 1 S: pause check Q1 "M0 ₹50L cr, M3 ₹275L cr → multiplier?" · H: 4 s

N083 · 5.50, found by dividing 275 by 50. Second: who breaks a 3–3 tie inside the Monetary Policy Committee?
> 1 N: "Q1: 275 ÷ 50 = 5.50 ✓" · S: Q2 "Who breaks an MPC tie?" · H: 3 s

N084 · The RBI Governor holds a second or casting vote. One thing to remember: CRR cuts inject liquidity and expand M3 via the multiplier.
> 1 N: "Q2: Governor's casting vote ✓" · B: underline "CRR cut → injects liquidity" [F34, F37]

## Chapter 4 · Five-part case: Deccan Commercial Bank

N085 · Recall from Chapter 3: current Bank Rate and Day 1 penal rate?
> 1 S: recall card "Bank Rate & Day 1 penal rate?" · H: 3 s

N086 · Bank Rate is six point two five, so day one penal interest is nine point two five. Now our five-part exam case.
> 1 N: "Bank Rate 6.25 % · Day 1 penalty 9.25 % ✓" [F30, F35]

N087 · Part 1: Deccan Commercial Bank holds ₹12,000 crore demand deposits, ₹28,000 crore time deposits, and ₹2,000 crore ODTL — ₹42,000 crore total.
> 1 S: case table "Demand 12,000 + Time 28,000 + ODTL 2,000 = ₹42,000 cr" [F2, F3, F5]

N088 · Its whiteboard also lists capital, NABARD refinance, tax provision, and DICGC claims — all excluded — plus excess inter-bank assets, so net inter-bank is zero.
> 1 N: "Capital, NABARD, tax, DICGC = OUT · Net inter-bank = ₹0" [F7, F8, F9]

N089 · It has ₹2,500 crore of 7-year infrastructure bonds against ₹2,000 crore of eligible loans. Deduct the lower figure: adjusted NDTL is ₹40,000 crore.
> 1 S: calculator 42000 − 2000 = 40000 · N: "Q1: Adjusted NDTL = ₹40,000 cr" [F14]

N090 · Part two: at three percent, required C-R-R is twelve hundred crore, and the ninety percent daily floor is ten eighty crore, branch cash excluded.
> 1 N: "Q2: CRR ₹1,200 cr · 90 % daily floor ₹1,080 cr (branch cash OUT)" [F18, F20]

N091 · Part 3: SLR at 18% is ₹7,200 crore. Pause 5 seconds; sum eligible SLR assets.
> 1 S: asset list "Branch cash 150 · Excess CRR 30 · SDF 120 · Bullion 200 · Unenc G-secs 6,900 · Encumbered 400 · Dev-bank bonds 300" · H: 5 s

N092 · Drop the ₹400 crore encumbered securities and ₹300 crore development-bank bonds. Eligible SLR totals ₹7,400 crore — a ₹200 crore surplus.
> 1 S: calculator 150 + 30 + 120 + 200 + 6900 = 7400 · N: "Q3: Eligible SLR ₹7,400 cr → Surplus ₹200 cr" [F23–F27]

N093 · Part 4, an exam favourite: cost of SLR non-deployment. That ₹200 crore surplus earns 6.80% instead of 9.80% in loans.
> 1 S: "Excess SLR ₹200 cr · G-sec 6.80% vs Advances 9.80%" · H: 5 s

N094 · Press 9.8 minus 6.8, giving 3%, times ₹200 crore: ₹6.00 crore of annual opportunity cost.
> 1 S: calculator 200 × 3 % = 6 · N: "Q4: Opportunity cost = ₹6.00 cr/year"

N095 · Part five: on day five, the bank's R-B-I balance slips to ten fifty crore, thirty crore below the ten eighty crore daily floor.
> 1 S: "Day 5 balance ₹1,050 cr vs ₹1,080 cr floor → shortfall ₹30 cr" · H: 5 s

N096 · Press 300000000 times nine point two five percent, divided by 365: seventy-six thousand and twenty-seven rupees for that single day.
> 1 S: calculator 300000000 × 9.25 % ÷ 365 = 76027.40 · N: "Q5: Day 5 penalty = ₹76,027.40" [F30]

N097 · Mixed check: two SLR-only items, and which repo counts inside NDTL?
> 1 S: mixed check card "2 SLR-only items + 1 repo inside NDTL?" · H: 4 s

N098 · Branch cash and SDF balances count for SLR only, and corporate-bond repo counts inside NDTL while G-sec repo is exempt.
> 1 N: "SLR-only: branch cash & SDF · IN NDTL: corporate-bond repo ✓" [F11, F23, F24]

## Close

N099 · Look at our blank Reserves branch. Pause 5 seconds and name all four nodes.
> 1 M: blank mind map branch "Reserves and payments" (4 empty boxes) · H: 5 s

N100 · Slot one: N-D-T-L with thirteen exclusions and the long-term bond formula. Slot two: C-R-R at three percent, with a ninety percent daily floor.
> 1 M: fill nodes 1 "NDTL" and 2 "CRR" [F1, F18, F20]

N101 · Slot three: SLR at 18% across cash, bullion, and unencumbered sovereign securities. Slot four: MPC, policy corridor, M3, and the money multiplier.
> 1 M: fill nodes 3 "SLR" and 4 "MPC" [F22, F33–F37]

N102 · You can now handle N-D-T-L, C-R-R, S-L-R, penalties, and monetary policy for this syllabus topic.
> 1 C: "You can now (C4.1): NDTL · CRR 3 % / 90 % · SLR 18 % · penalties · MPC / M3"

N103 · Outside today: LAF auctions were covered earlier; payment plumbing comes next class.
> 1 C: scope card "Earlier: LAF auctions · Next class: RTGS, NEFT, CCIL, NDS-OM"

N104 · Homework: on fifty thousand crore N-D-T-L, compute C-R-R, the ninety percent daily floor, and S-L-R.
> 1 N: "Homework: NDTL ₹50,000 cr → CRR? 90 % floor? SLR?"

N105 · Carry one question into next class: at 4:55 p.m., your treasury pays ₹300 crore for a bond. Which pipe settles it, and when?
> 1 S: preview card "4:55 p.m. · ₹300 cr G-sec trade · Which pipe? When final?"

N106 · That is reserves and monetary policy clear in your head. Close the notebook, take a breath, and I will see you next class.
> 1 S: notebook closes gently