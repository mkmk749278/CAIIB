# C04 · "CRR, SLR, NDTL and monetary policy" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C1.md`, all fixes applied. **LOCKED (craft).**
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

N001 · Thirtieth of November twenty twenty-six at Deccan Commercial Bank, in our sample ledger. The liability whiteboard lists public deposits, paid-up capital, NABARD refinance, and seven-year infrastructure bonds.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "CRR, SLR, NDTL and Monetary Policy"

N002 · Before the bank sets aside its statutory reserves, half the team includes everything on that board and the other half crosses out half of it. Which items stay out?
> 1 S: warm-up desk icon + 8-function calculator icon · H: 4 s

N003 · Hold your cuts. First, last class's practice sum: a one-hundred-forty-six-day Certificate of Deposit of ten lakh rupees at seven point five percent. What were its price per hundred and proceeds?
> 1 S: recall card "146-day CD · ₹10,00,000 · 7.50 % → price per ₹100? proceeds?" · H: 5 s

N004 · Seven point five times one hundred forty-six, divided by thirty-six thousand five hundred, gives zero point zero three. Add one to get one point zero three.
> 1 N: "7.5 × 146 ÷ 36500 + 1 = 1.03"

N004a · One hundred divided by one point zero three is ninety-seven point zero eight seven four. Scale to ten lakh, and the proceeds are nine lakh seventy thousand eight hundred seventy-four rupees.
> 1 N: "100 ÷ 1.03 = 97.0874 · × 10000 = ₹9,70,874 ✓"

N005 · One quick reach back two classes: which overnight facility forms RBI's policy corridor floor today?
> 1 S: recall card "Floor of the LAF corridor?" · H: 4 s

N006 · The Standing Deposit Facility, or SDF, twenty-five basis points below repo.
> 1 N: "SDF = corridor floor (Repo − 25 bps) ✓" [F35]

N007 · CRR and SLR come in most exam cycles, often as linked multi-part cases.
> 1 C: exam-signal badge "4 of 7 cycles · linked cases" [F38]

N008 · By the end you'll be able to strip NDTL down, work out CRR and SLR and what a shortfall costs, and answer the monetary policy questions.
> 1 N: goal line "NDTL → CRR & SLR → 90 % daily floor → MPC & M3"

N011 · Think of the bank's deposits as one pool. RBI takes out two parts before the bank lends.
> 1 S: deposit jar with two scoops labelled "CRR → RBI" and "SLR → Bank holds" [F18, F22]

## Chapter 1 · NDTL: what is in, and what is out

N012 · First, let us get the base right: Net Demand and Time Liabilities, or NDTL.
> 1 N: new term card "NDTL = Net Demand & Time Liabilities" · M: Reserves & payments → NDTL [F1]

N013 · Under Section forty-two of the RBI Act, NDTL adds liabilities to others plus net inter-bank liabilities.
> 1 N: "NDTL = Liabilities to others + Net inter-bank liabilities" [F1]

N014 · Demand liabilities are payable on demand: current deposits, overdue fixed deposits, unpaid drafts, unclaimed deposits, and credit balances in Cash Credit accounts.
> 1 N: "Demand: current, overdue FD, DDs/TTs, CC credit, unclaimed" [F2]

N015 · Time liabilities are payable later: fixed deposits, recurring deposits, cash certificates, staff security deposits, and bullion deposits.
> 1 N: "Time: FD, RD, cash cert, staff security, gold deposits" [F3]

N016 · Savings bank deposits split into demand and time liabilities twice a year. Which two dates govern that split?
> 1 S: question card "Savings split dates?" · H: 4 s

N017 · Thirty-first of March and thirtieth of September: the average of monthly minimum balances is the time portion, and the balance above it is demand.
> 1 N: "Savings split: 31 Mar & 30 Sep (min = time, rest = demand)" [F4]

N018 · We also include Other Demand and Time Liabilities, or ODTL: accrued deposit interest, bills payable, unpaid dividends, Tier Two borrowings, and cash collateral held on derivative contracts.
> 1 N: "ODTL: accrued interest, bills payable, Tier 2, derivative cash" [F5]

N019 · Foreign borrowings count as liabilities to others, and lending to banks abroad cannot be netted against them.
> 1 N: "Borrow abroad = IN · Lend abroad = NO netting" [F6]

N020 · Watch one common trap: excess inter-bank assets never reduce public deposits. Net inter-bank liability stops at zero.
> 1 C: trap card "Inter-bank assets > liabilities → net = ₹0 (never negative)" [F7]

N021 · Scheduled banks are also exempt from CRR, the Cash Reserve Ratio, on net domestic inter-bank liabilities.
> 1 N: "Net domestic inter-bank liability: exempt from CRR · SLR: inter-bank term liabilities IN (¶29)" [F7, F10]

N021a · That exemption is for CRR only. For SLR, the Statutory Liquidity Ratio, a positive net inter-bank liability still sits inside NDTL.
> 1 T: "Net inter-bank exempt for SLR ✗ · CRR-only exemption" [F7, F10]

N021b · December twenty twenty-six papers gave raw liability lists rather than a ready NDTL, so you strip every exclusion yourself before any reserve calculation.
> 1 N: "Dec 2026 papers: raw liability lists → strip exclusions first"

N022 · Back to our whiteboard: under RBI's CRR and SLR Directions, thirteen items are excluded from both.
> 1 C: "13 Exclusions (Para 19 · out of both CRR & SLR)" [F8, F9]

N023 · Group one is own funds and refinance: paid-up capital, reserves, Tier One borrowings, profit balance, and refinance from RBI and Development Finance Institutions, or DFIs, such as NABARD, SIDBI, NHB, EXIM, and NaBFID.
> 1 N: "OUT (1): Capital, reserves, T1/AT1, P&L, RBI/DFI refinance" [F8]

N023a · On the balance sheet, refinance from RBI, SIDBI, or NABARD sits under Borrowings, and it stays completely out of NDTL.
> 1 C: "RBI / SIDBI / NABARD refinance → 'Borrowings' head · out of NDTL" [F8]

N023b · Exclusion lists like this came up in February twenty twenty-two, July twenty twenty-four, June twenty twenty-six, and December twenty twenty-six.
> 1 N: "Past exam: Feb 2022 · Jul 2024 · Jun 2026 · Dec 2026"

N024 · Group two is third-party claims and tax: net income-tax provision, pending DICGC, ECGC, and National Credit Guarantee Trustee Company, NCGTC, claim receipts, Court Receiver funds, and ad-hoc insurance receipts.
> 1 N: "OUT (2): Net tax prov, DICGC/ECGC/NCGTC, Court Receiver" [F9]

N025 · Group three is special items. From the Government and NABARD: the rural godown subsidy, and zero-percent government subsidy deposits. From bills: Bankers Acceptance Facility liabilities, short-term trade bills accepted by banks, and rediscounted bills. And two more: advance fees, and paper mark-to-market gains on trading derivatives.
> 1 N: "OUT (3): BAF, govt/NABARD subsidy, unrealised derivs, rediscounted bills" [F9] · H: 2 s

N026 · Some liabilities are exempt as well. Asian Clearing Union, ACU, regional trade dollar balances and Offshore Banking Unit, OBU, liabilities are exempt from CRR. GIFT City International Financial Services Centre, IFSC, Banking Unit, IBU, liabilities and G-sec repo are exempt from both CRR and SLR.
> 1 N: "Exempt: ACU/OBU (CRR) · IBU & G-sec repo (CRR+SLR)" [F10]

N027 · Watch one sharp trap: corporate-bond repo is not exempt; only government-security repo is exempt.
> 1 C: trap card "G-sec repo = Exempt · Corporate-bond repo = IN NDTL" [F11]

N028 · Are seven-year Long-Term Bonds for infrastructure and affordable housing still exempt in December twenty twenty-six?
> 1 S: question card "Infra/affordable housing LTB exemption still alive?" · H: 4 s

N029 · Yes, confirmed in RBI's November twenty twenty-five Directions: deduct the lower of Eligible Credit or Long-Term Bonds.
> 1 N: "LTB (≥7 yr INR plain vanilla): DTL = I − Min(EC, LB)" [F13, F14]

N030 · Also note that the temporary twenty twenty-six reserve exemption for fresh Non-Resident External, NRE, and FCNR B deposits closed on thirty-first August twenty twenty-six.
> 1 N: "2026 NRE/FCNR(B) window closed 31 Aug 2026 (prior deposits keep cover)" [F12]

N031 · Quick check on NDTL. First: is NABARD refinance included in NDTL?
> 1 S: pause check Q1 "NABARD refinance in NDTL?" · H: 4 s

N032 · No, RBI and Development Finance Institution, DFI, refinance is excluded from both CRR and SLR.
> 1 N: "Q1: No — excluded under Para 19(1) ✓" [F8]

N033 · Second: if inter-bank assets exceed inter-bank liabilities by seven hundred crore rupees, do you subtract that seven hundred crore from public deposits?
> 1 S: pause check Q2 "Subtract excess inter-bank assets?" · H: 4 s

N034 · No. Net inter-bank liability stops at zero and never reduces public deposits.
> 1 N: "Q2: No — floor at ₹0 ✓" [F7]

N035 · Third: a bank has two thousand five hundred crore rupees of infrastructure bonds against two thousand crore rupees of eligible loans. How much do you deduct?
> 1 S: pause check Q3 "LB ₹2,500 cr vs EC ₹2,000 cr → deduction?" · H: 8 s

N036 · Two thousand crore rupees, always the lower of Eligible Credit and Long-Term Bonds.
> 1 N: "Q3: Min(2,000, 2,500) = ₹2,000 cr ✓" [F14]

N037 · So to reach NDTL: strip own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds, and never let net inter-bank go below zero.
> 1 B: box around NDTL formula on notebook page [F8, F9, F14]

## Chapter 2 · CRR, SLR, the new fortnight, and the 90% daily floor

N038 · Now let us calculate both statutory reserves. Quick check first: is corporate-bond repo exempt from CRR and SLR?
> 1 S: recall card "Corporate-bond repo exempt?" · H: 4 s

N039 · No, corporate-bond repo counts inside NDTL. Only government-security repo is exempt.
> 1 N: "Corporate-bond repo = IN NDTL ✓" [F11]

N040 · Legal basis: CRR sits in Section forty-two sub-section one of the RBI Act, while SLR sits in Section twenty-four of the Banking Regulation Act.
> 1 C: legal basis card "CRR: RBI Act s.42(1) | SLR: BR Act s.24" [F16, F21]

N041 · In June twenty oh six, Parliament removed CRR's three to twenty percent band, leaving no statutory floor and no ceiling, and RBI stopped paying interest on CRR.
> 1 N: "CRR: no floor, no ceiling (2006 Act); 0% interest" [F16, F17]

N042 · In January twenty oh seven, Parliament removed SLR's twenty-five percent floor while keeping the forty percent statutory ceiling.
> 1 N: "SLR: no floor (2007 Act), 40% statutory ceiling" [F21]

N043 · Today CRR stands at three percent of NDTL, reduced in four twenty-five-basis-point steps completed by twenty-ninth November twenty twenty-five.
> 1 N: "CRR = 3.0% (4% → 3% by 29 Nov 2025)" · M: Reserves & payments → CRR [F18]

N044 · Older classes still teach four percent CRR and alternate-Friday fortnights. Both rules changed in late twenty twenty-five.
> 1 C: trap card "Old: 4 % / 4.5 % (older book) CRR & Fri–Fri ✗ | Now: 3 % CRR & 1–15 / 16–month end" [F18, F19]

N045 · From the fifteenth of December twenty twenty-five, under the Banking Laws Amendment Act, every fortnight runs from the first to the fifteenth, or from the sixteenth to month-end.
> 1 N: "Fortnight (w.e.f. 15 Dec 2025): 1–15 & 16–month end" · B: underline date [F19]

N046 · Reserves for sixteen to thirty-first December rest on NDTL of the thirtieth of November, the last day of the second preceding fortnight.
> 1 S: calendar strip "30 Nov NDTL → 16–31 Dec reserves" [F19]

N046a · In a multi-fortnight table, trace each fortnight back one step: first to fifteenth March rests on fifteenth February, and the second half of March rests on the last day of February.
> 1 C: "1–15 Mar ← 15 Feb · 16–31 Mar ← last day of Feb" [F19]

N046b · One wording point: older questions still say the second preceding Friday. That was the calendar before fifteenth December twenty twenty-five, with the same one-fortnight lag. If it is the only matching option, pick it; today's wording is the last day of the second preceding fortnight.
> 1 C: card "'Second preceding Friday' = old wording, same one-fortnight lag · today: last day of 2nd preceding fortnight" [F19]

N047 · Now a dated trap. From sixteenth October twenty twenty-six, the daily minimum CRR rose to ninety-nine percent. From first December twenty twenty-six, it returned to ninety percent.
> 1 C: trap card "99 % only 16 Oct–30 Nov 2026 (RBI/2026-27/290) · 90 % from 1 Dec 2026 (RBI/2026-27/310)" · G: glow "90%" [F20]

N047a · So every day you hold at least ninety percent, while the fortnight's average must still reach a full hundred percent.
> 1 N: "Daily ≥ 90 % · Fortnight average ≥ 100 % (MD ¶10)" [F20]

N047b · In the exam, answer by today's ninety percent rule. If the options show ninety-nine and no ninety, the question was set during that brief window, so choose ninety-nine.
> 1 C: exam-rule card "Today's figure first · old figure only if it is the only fit"

N048 · Let us work a shortfall sum on forty thousand crore rupees of NDTL. Key forty thousand times zero point zero three.
> 1 S: calculator display 40000 × 3 % = 1200 · N: "Required CRR = ₹1,200 cr" [F18]

N049 · Required CRR is one thousand two hundred crore rupees. Key one thousand two hundred times zero point nine zero for the daily floor: one thousand eighty crore rupees.
> 1 S: calculator display 1200 × 90 % = 1080 · N: "Daily floor ₹1,080 cr (Oct–Nov 99 % gave ₹1,188 cr)" [F20]

N050 · On Day one, the bank's RBI balance slips to one thousand forty crore rupees, a forty crore rupee shortfall below the one thousand eighty crore floor.
> 1 N: "Day 1 balance ₹1,040 cr → shortfall = 1,080 − 1,040 = ₹40 cr"

N050a · Watch two traps: papers print the repo rate beside CRR to bait the wrong rate, and daily shortfall is measured below the ninety percent floor while the fortnight average is measured against the full hundred percent.
> 1 T: "Repo rate in a penalty sum ✗ · daily < 90% · fortnight average < 100%" [F20, F30]

N050b · Always read the stem first: if the question prints its own CRR or Bank Rate, use the printed figure; if it gives none, use today's three percent and six point two five percent.
> 1 N: "Printed CRR / Bank Rate in the stem? use it · else 3% and 6.25%"

N051 · Day one penal interest is Bank Rate plus three percent. With Bank Rate at six point two five percent, that is nine point two five percent per annum.
> 1 N: "Day 1 penal rate = 6.25% + 3% = 9.25% p.a. (RBI/2026-27/324)" [F30, F35]

N052 · Key forty crore as four zero followed by seven zeros, times zero point zero nine two five, divided by three hundred sixty-five: Day one penal interest is one lakh one thousand three hundred sixty-nine rupees eighty-six paise.
> 1 S: calculator 400000000 × 9.25 % ÷ 365 = 101369.86 · N: "Day 1 penalty = ₹1,01,369.86" [F30]

N053 · Your turn. That forty crore shortfall continues on Day two. Compute Day two's penal interest.
> 1 S: "Your turn · Day 2 shortfall ₹40 cr · Bank Rate 6.25%" · H: 15 s

N054 · On Day two, penal interest jumps to Bank Rate plus five percent, eleven point two five percent. Key forty crore times zero point one one two five, divided by three hundred sixty-five: one lakh twenty-three thousand two hundred eighty-seven rupees sixty-seven paise.
> 1 S: calculator 400000000 × 11.25 % ÷ 365 = 123287.67 · N: "Day 2 (11.25%) = ₹1,23,287.67" [F30]

N054a · The daily floor and the Day one to Day two penalty jump came up in June twenty twenty-three, June twenty twenty-six, and December twenty twenty-six.
> 1 N: "Past exam: Jun 2023 · Jun 2026 · Dec 2026"

N055 · Common mistakes: using October's old five point seven five percent Bank Rate, or forgetting the jump to plus five percent.
> 1 C: error-analysis note "Not 8.75 % / 10.75 % (Bank Rate 5.75 % till 3 Dec 2026) · Day 2 jumps +3 → +5" [F30, F35]

N056 · If default continues into the next fortnight, Section forty-two sub-section three-A imposes fines on officers and lets RBI prohibit fresh deposits.
> 1 N: "s.42(3A): ₹500 fine on officers + RBI may bar fresh deposits" [F31]

N057 · Second scoop: Statutory Liquidity Ratio, or SLR, is eighteen percent of NDTL daily.
> 1 N: "SLR = 18.0% daily (w.e.f. 11 Apr 2020)" · M: Reserves & payments → SLR [F22]

N058 · SLR sits in three asset classes: cash and deemed cash, gold valued at or below market price, and unencumbered SLR securities.
> 1 N: "SLR assets: Cash/Deemed cash · Gold ≤ market · Unencumbered SLR secs" [F23, F25, F26]

N059 · Watch two traps: branch cash and SDF count for SLR, never for CRR; mandatory CRR never counts for SLR, only excess CRR above the requirement does.
> 1 C: trap card "Branch cash & SDF → SLR only · Excess CRR only → SLR" [F18, F23, F24]

N059a · Keep their jobs separate: CRR is a cash reserve for monetary control, while SLR is a liquidity buffer for safety, even though both share the same NDTL.
> 1 C: "CRR = monetary control · SLR = liquidity buffer · same NDTL, separate tools"

N060 · Eligible SLR securities are Government of India dated securities, Treasury Bills including Cash Management Bills, and State Government Securities. Development-bank bonds do not automatically qualify.
> 1 N: "SLR secs: G-secs, T-Bills/CMBs, SGS · Dev-bank bonds OUT" [F26]

N061 · Securities pledged for market borrowing are encumbered and excluded, but securities carved out under the Marginal Standing Facility, MSF, up to two percent of NDTL still count.
> 1 N: "Encumbered OUT · MSF (up to 2% NDTL) & FALLCR stay IN" [F27]

N062 · From fifteenth December twenty twenty-five, banks file one single electronic Form A on CIMS, RBI's Centralised Information Management System, within five days, with no provisional or final split.
> 1 N: "Form A (CRR): single CIMS filing within 5 days" [F28]

N063 · Monthly Form Eight for SLR goes on CIMS before the twentieth of the next month. SLR default carries the exact same penal rates plus licence risk.
> 1 N: "Form VIII (SLR): before 20th · Penal 9.25%/11.25% · Licence risk" [F29, F32]

N064 · Quick check on reserves. First: does branch vault cash count toward CRR for a scheduled commercial bank?
> 1 S: pause check Q1 "Branch cash counts for CRR?" · H: 4 s

N065 · No. Scheduled commercial banks hold CRR solely as balances with RBI; branch cash counts toward SLR.
> 1 N: "Q1: No — RBI balance only for CRR; branch cash is SLR ✓" [F18, F23]

N066 · Second: when is the single electronic Form A due after a fortnight ends?
> 1 S: pause check Q2 "Form A filing deadline?" · H: 4 s

N067 · Within five days after the last day of the fortnight, filed on CIMS.
> 1 N: "Q2: Within 5 days on CIMS ✓" [F28]

N068 · Third: does five hundred crore rupees parked in SDF help CRR or SLR?
> 1 S: pause check Q3 "SDF balance → CRR or SLR?" · H: 4 s

N069 · SLR only. SDF balances are eligible for SLR in Form Eight, never for CRR in Form A.
> 1 N: "Q3: SLR only, never CRR ✓" [F24]

N070 · CRR is three percent with a ninety percent daily floor. SLR is eighteen percent. Shortfalls cost nine point two five percent, then eleven point two five percent.
> 1 B: box around CRR 3%/90% and SLR 18% summary [F18, F20, F22, F30]

## Chapter 3 · Monetary policy, MPC, M3, and the money multiplier

N071 · Now let us see who sets policy rates. Quick bridge: what statutory ceiling applies to SLR under Section twenty-four?
> 1 S: recall card "Statutory ceiling on SLR?" · H: 4 s

N072 · Forty percent of NDTL, while the twenty-five percent floor was removed in twenty oh seven.
> 1 N: "SLR statutory ceiling = 40%, no floor ✓" [F21]

N073 · Under Section forty-five ZA of the RBI Act, India follows flexible inflation targeting: four percent Consumer Price Index, or CPI, inflation with a plus-or-minus two percent tolerance band.
> 1 N: "s.45ZA: CPI target 4% ± 2% (2%–6%)" · M: Reserves & payments → MPC [F33]

N074 · On twenty-fifth March twenty twenty-six, the Government retained that four percent target through thirty-first March twenty thirty-one.
> 1 N: "Retained 25 Mar 2026 for 1 Apr 2026 – 31 Mar 2031" [F33]

N075 · If average CPI stays above six percent or below two percent for three consecutive quarters, RBI must report the reasons and remedies to the Government.
> 1 N: "Failure = 3 consecutive quarters outside 2%–6% → report to Govt" [F33]

N076 · Under Section forty-five ZB, the six-member Monetary Policy Committee, three from RBI and three external, meets at least four times a year with a quorum of four. If the votes are equal, the Governor has a second, casting vote.
> 1 N: "s.45ZB: 6-member MPC · ≥4 meetings/yr · quorum 4 · Governor casting vote" [F34]

N077 · Minutes are published on the fourteenth day under Section forty-five ZL.
> 1 N: "s.45ZL: minutes on day 14" [F34]

N077a · On fourth December twenty twenty-six, the MPC raised the repo rate by fifty basis points to six percent. Five members voted for fifty basis points and one voted for twenty-five.
> 1 N: "4 Dec 2026: Repo 6.00% | SDF 5.75% | MSF & Bank Rate 6.25% · vote 5–1 (one for +25 bps) · stance 5–1" [F34, F35]

N078 · That moved SDF to five point seven five percent, MSF and Bank Rate to six point two five percent, and the stance stayed calibrated tightening.
> 1 C: corridor card "5.75% SDF ← 6.00% Repo (WACR target) → 6.25% MSF/BR · calibrated tightening (retained)" [F35]

N079 · Reserve Money, M-zero, is the central bank's base; Broad Money, M-three, is currency with the public plus demand, time, and other RBI deposits.
> 1 N: "M0 = Base money · M3 = Currency + Demand + Time + Other RBI dep" [F36]

N079a · Between the two sit the smaller measures. M-one is currency with the public plus demand deposits: money you can use at once, so it is called narrow money. Add post office savings, and you have M-two. Which is the least liquid, M-one or M-three?
> 1 C: "M1 = currency + demand deposits + other deposits with RBI (narrow) · M2 = M1 + post office savings · M3 = M1 + time deposits (broad) · M4 = M3 + all post office deposits" · H: 5 s

N079b · M-three, because a time deposit cannot be spent today.
> 1 G: "Liquidity: M1 most → M4 least"


N080 · The money multiplier equals M-three divided by M-zero, like a waterwheel turning reserves into deposits, though public cash hoarding slows its spin.
> 1 S: waterwheel diagram M3 = m × M0 (limit: public cash & excess reserves) [F37]

N081 · Cutting CRR by one hundred basis points on two hundred lakh crore rupees of NDTL injects two lakh crore rupees of primary liquidity and lifts the multiplier.
> 1 S: calculator 20000000 × 1 % = 200000 · N: "(illustrative NDTL) 100 bps CRR cut → ₹2 lakh cr injected; m rises" [F37]

N081a · The other way round: raising CRR cuts both a bank's liquidity and its profit, because CRR balances earn zero interest and cannot be lent.
> 1 C: "CRR ↑ → liquidity ↓ · profit ↓ (idle, no interest)"

N081b · Cutting SLR works on the credit side: funds come out of Government securities and are free for loans, so credit supply and interest income can rise.
> 1 C: "SLR ↓ → funds freed for loans · credit ↑"

N082 · Quick check on money supply. First: if M-zero is fifty lakh crore rupees and M-three is two hundred seventy-five lakh crore rupees, what is the money multiplier?
> 1 S: pause check Q1 "M0 ₹50L cr, M3 ₹275L cr → multiplier?" · H: 5 s

N083 · Five point five zero, found by dividing two hundred seventy-five by fifty. Second: who breaks a three-three tie inside the Monetary Policy Committee?
> 1 N: "Q1: 275 ÷ 50 = 5.50 ✓" · S: Q2 "Who breaks an MPC tie?" · H: 4 s

N084 · The RBI Governor holds a second or casting vote. And remember: a CRR cut injects liquidity and expands M-three through the multiplier.
> 1 N: "Q2: Governor's casting vote ✓" · B: underline "CRR cut → injects liquidity" [F34, F37]

## Chapter 4 · Five-part case: Deccan Commercial Bank

N085 · Before our linked cases, one quick check: what are today's Bank Rate and Day one penal rate?
> 1 S: recall card "Bank Rate & Day 1 penal rate?" · H: 4 s

N086 · Bank Rate is six point two five percent, so Day one penal interest is nine point two five percent. Now let us run our five-part exam case.
> 1 N: "Bank Rate 6.25% · Day 1 penalty 9.25% ✓" [F30, F35]

N087 · Part one: Deccan Commercial Bank holds twelve thousand crore demand deposits, twenty-eight thousand crore time liabilities, and two thousand crore ODTL, totalling forty-two thousand crore rupees.
> 1 S: case table "Demand 12,000 + Time 28,000 + ODTL 2,000 = ₹42,000 cr" [F2, F3, F5]

N088 · Its whiteboard also lists capital, NABARD refinance, tax provision, and DICGC claims, all excluded, plus excess inter-bank assets, so net inter-bank is zero.
> 1 N: "Capital, NABARD, tax, DICGC = OUT · Net inter-bank = ₹0" [F7, F8, F9]

N089 · Inside time liabilities sit two thousand five hundred crore rupees of seven-year infrastructure bonds against two thousand crore rupees of eligible loans. Deduct the lower figure, and adjusted NDTL is forty thousand crore rupees.
> 1 S: calculator 42000 − 2000 = 40000 · N: "LB sits inside I first · then I − Min(EC, LB) · Q1: Adjusted NDTL = ₹40,000 cr" [F14]

N090 · Part two: at three percent, required CRR is one thousand two hundred crore rupees, and the ninety percent daily floor is one thousand eighty crore rupees, branch cash excluded.
> 1 N: "Q2: CRR ₹1,200 cr · 90% daily floor ₹1,080 cr (branch cash OUT)" [F18, F20]

N091 · Part three: SLR at eighteen percent is seven thousand two hundred crore rupees. The bank's asset list reads: branch cash one hundred fifty crore, excess CRR thirty, SDF balances one hundred twenty, gold two hundred, unencumbered G-secs six thousand nine hundred, encumbered securities four hundred, and development-bank bonds three hundred. Which items do you drop, and what is eligible SLR?
> 1 S: asset list "Branch cash 150 · Excess CRR 30 · SDF 120 · Bullion 200 · Unenc G-secs 6,900 · Encumbered 400 · Dev-bank bonds 300" · H: 5 s

N092 · Drop the four hundred crore rupees of encumbered securities and three hundred crore rupees of development-bank bonds. Eligible SLR totals seven thousand four hundred crore rupees, a two hundred crore surplus.
> 1 S: calculator 150 + 30 + 120 + 200 + 6900 = 7400 · N: "Q3: Eligible SLR ₹7,400 cr → Surplus ₹200 cr" [F23–F27]

N093 · Part four, an exam favourite: cost of SLR non-deployment. That two hundred crore surplus earns six point eight zero percent instead of nine point eight zero percent in loans.
> 1 S: "Excess SLR ₹200 cr · G-sec 6.80% vs Advances 9.80%" · H: 5 s

N094 · Key nine point eight minus six point eight, giving three percent, times two hundred crore: six crore rupees of annual opportunity cost.
> 1 S: calculator 200 × 3 % = 6 · N: "Q4: Opportunity cost = ₹6.00 cr/year"

N095 · Part five: Day five is the first short day this fortnight. The RBI balance slips to one thousand fifty crore rupees, thirty crore below one thousand eighty.
> 1 S: "Day 5 balance ₹1,050 cr vs ₹1,080 cr floor → shortfall = 1,080 − 1,050 = ₹30 cr" · H: 5 s

N096 · Key thirty crore times zero point zero nine two five, divided by three hundred sixty-five: seventy-six thousand twenty-seven rupees forty paise in penal interest for that day.
> 1 S: calculator 300000000 × 9.25 % ÷ 365 = 76027.40 · N: "Q5: Day 5 penalty = ₹76,027.40" [F30]

N096a · Now a second case like December twenty twenty-six. Deccan Commercial Bank is planning reserves for the fortnight from first to fifteenth January twenty twenty-seven. Three fortnight-end ledgers sit on the desk: thirtieth November, fifteenth December, and thirty-first December.
> 1 C: "Case 2 · Deccan Commercial Bank · fortnight 1–15 Jan 2027 · ledgers 30 Nov · 15 Dec · 31 Dec"

N096b · Step one: which ledger supplies the NDTL for that January fortnight?
> 1 N: "Step 1: base date?" · H: 4 s

N096c · Fifteenth December twenty twenty-six, the last day of the second preceding fortnight.
> 1 N: "15 Dec 2026" [F19]

N096d · Step two: on that date, liabilities to others total sixty-three thousand crore rupees. Inside them sit three thousand five hundred crore of capital and reserves, one thousand five hundred crore of SIDBI refinance, and four thousand crore of seven-year infrastructure bonds against three thousand crore of eligible loans. Inter-bank assets exceed inter-bank liabilities by five hundred crore. Pause and write them down: what is adjusted NDTL?
> 1 C: "₹63,000 cr · capital + reserves 3,500 · SIDBI 1,500 · infra bonds 4,000 vs loans 3,000 · inter-bank assets +500" · H: 10 s

N096e · Key sixty-three thousand minus three thousand five hundred minus one thousand five hundred minus three thousand: fifty-five thousand crore rupees. Capital and refinance come out, excess inter-bank stops at zero, and only the lower three thousand crore comes off for infrastructure bonds.
> 1 N: "63,000 − 3,500 − 1,500 − 3,000 = ₹55,000 cr" [F7, F8, F10]

N096f · Step three: CRR is three percent, SLR eighteen percent, repo six percent, and Bank Rate six point two five percent. Find required CRR, the daily floor, and required SLR. Stop the video here if you'd like to press the keys yourself.
> 1 N: "Step 3: CRR? floor? SLR?" · H: 12 s

N096g · Ignore the repo rate. Fifty-five thousand times zero point zero three is one thousand six hundred fifty crore; times zero point nine zero gives the floor, one thousand four hundred eighty-five crore; fifty-five thousand times zero point one eight gives nine thousand nine hundred crore rupees of SLR.
> 1 N: "CRR ₹1,650 cr · floor ₹1,485 cr · SLR ₹9,900 cr"

N096h · Step four, hit pause if you like. Against the one thousand four hundred eighty-five crore floor, Day one is one thousand seven hundred, Day two one thousand six hundred eighty, Day three one thousand four hundred sixty, Day four one thousand four hundred thirty-five, and Day five one thousand seven hundred twenty crore. Which two days break the floor, and by how much?
> 1 C: "Days 1–5: 1,700 · 1,680 · 1,460 · 1,435 · 1,720" · H: 10 s

N096i · Days three and four. Day three is short by twenty-five crore rupees, and Day four by fifty crore rupees. Days one, two, and five sit above one thousand four hundred eighty-five crore.
> 1 N: "Day 3 short ₹25 cr · day 4 short ₹50 cr"

N096j · Step five, no options here. Pause the video to key it in: what is the penal interest for Day three, the first short day?
> 1 N: "Step 5: day-3 penal interest?" · H: 12 s

N096k · Key twenty-five crore times zero point zero nine two five, divided by three hundred sixty-five: sixty-three thousand three hundred fifty-six rupees sixteen paise.
> 1 N: "25 cr × 9.25% ÷ 365 = ₹63,356.16" [F30]

N096l · Step six: Day four is the second short day in a row. Pause the video to work both: what is Day four's penal interest, and the total for both days?
> 1 N: "Step 6: day 4? total?" · H: 12 s

N096m · Now Bank Rate plus five percent, eleven point two five percent. Key fifty crore times zero point one one two five, divided by three hundred sixty-five: one lakh fifty-four thousand one hundred nine rupees fifty-nine paise. Add sixty-three thousand three hundred fifty-six rupees sixteen paise: two lakh seventeen thousand four hundred sixty-five rupees seventy-five paise in total.
> 1 N: "50 cr × 11.25% ÷ 365 = ₹1,54,109.59 · total ₹2,17,465.75" [F30]

N098a · Now a short exam-style round with fresh numbers.
> 1 C: "Past-exam round"

N098b · Question one, three statements. One: SIDBI refinance sits under Borrowings and stays out of NDTL. Two: net inter-bank liabilities are exempt from CRR, but a positive balance still counts for SLR. Three: IFSC Banking Unit liabilities are exempt from CRR only. Which statements are correct?
> 1 C: "Q1 · 1 SIDBI refinance out · 2 inter-bank CRR-exempt, SLR in · 3 IBU CRR-only" · H: 6 s

N098c · One and two. IBU liabilities are exempt from both CRR and SLR.
> 1 N: "Q1 → 1 and 2 (IBU: both)"

N098d · Question two, pick the false statement today: A, CRR has had no statutory floor or ceiling since June twenty oh six; B, SLR has a forty percent ceiling and no floor; C, the mandatory CRR balance counts toward SLR; D, CRR and SLR are separate tools sharing one NDTL. Which option is false?
> 1 C: "Q2 · NOT true? A CRR no band · B SLR 40% ceiling · C mandatory CRR counts for SLR · D separate tools" · H: 6 s

N098e · Option C. Only CRR held above the requirement counts toward SLR.
> 1 N: "Q2 → C"

N098f · Question three, no options: adjusted NDTL is eighty thousand crore rupees, CRR three percent, repo six percent, and today's RBI balance two thousand one hundred crore rupees. What is the shortfall below the daily floor, in crore rupees?
> 1 C: "Q3 · typed · NDTL ₹80,000 cr · CRR 3% · repo 6% · balance ₹2,100 cr" · H: 12 s

N098g · Sixty crore rupees. Required CRR is two thousand four hundred crore, the ninety percent floor is two thousand one hundred sixty crore, and two thousand one hundred sixty minus two thousand one hundred is sixty. Repo plays no part.
> 1 N: "2,400 × 90% = 2,160 − 2,100 = ₹60 cr"

N098h · Question four, no options: a question gives Bank Rate as six point seven five percent. What penal rates apply on the first and second short days?
> 1 C: "Q4 · typed · Bank Rate 6.75%: day 1? day 2?" · H: 6 s

N098i · Nine point seven five percent on the first day and eleven point seven five percent on the second: plus three percent, then plus five percent.
> 1 N: "9.75% · 11.75%"

N098j · Question five: which date's NDTL governs the fortnight from sixteenth to thirty-first January twenty twenty-seven?
> 1 C: "Q5 · fortnight 16–31 Jan 2027: base date?" · H: 5 s

N098k · Thirty-first December twenty twenty-six, the last day of the second preceding fortnight.
> 1 N: "31 Dec 2026"

N098l · Question six: if RBI raises CRR by fifty basis points, what happens to a bank's liquidity and profit?
> 1 C: "Q6 · CRR +50 bps: liquidity? profit?" · H: 4 s

N098m · Both fall, because more cash sits idle with RBI earning zero interest.
> 1 N: "Both fall"

## Close

N099 · Back to Deccan Commercial Bank's liability whiteboard. Four things came out of it today. What must be stripped before you reach NDTL, and what are the two reserves?
> 1 M: blank mind map branch "Reserves and payments" (4 empty boxes) · H: 5 s

N100 · Out go own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds. Then CRR at three percent with a ninety percent daily floor, and SLR at eighteen percent across cash, gold, and unencumbered sovereign securities. And above them the six-member MPC, steering four percent CPI inflation, with M-three beside it.
> 1 M: fill nodes 1 "NDTL", 2 "CRR 3 % · floor 90 %", 3 "SLR 18 %", 4 "MPC 6 · CPI 4 % · M3", each on its word; the whole map glows once [F1, F18, F20]

N103 · Liquidity Adjustment Facility auctions were covered earlier; payment and settlement plumbing comes next.
> 1 C: scope card "Earlier: LAF auctions · Next class: RTGS, NEFT, CCIL, NDS-OM"

N104 · One practice sum before next time: on fifty thousand crore rupees of NDTL, compute required CRR, the ninety percent daily floor, and required SLR.
> 1 N: "Homework: NDTL ₹50,000 cr → CRR? 90% floor? SLR?"

N105 · Carry one teaser into next class: at four fifty-five in the afternoon, your treasury pays three hundred crore rupees for a bond, and we will trace which payment pipe settles it and when.
> 1 S: preview card "4:55 p.m. · ₹300 cr G-sec trade · Which pipe? When final?"

N106 · That wraps up CRR, SLR, and monetary policy. Keep that three-hundred-crore bond question in mind, we'll start with it next class.
> 1 S: notebook closes gently
