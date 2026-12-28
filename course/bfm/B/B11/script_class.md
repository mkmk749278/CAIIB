# B11 · "Credit risk controlled: from one loan to the whole book" · CLASS EDITION (script c3, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**
* Status: c4, 2026-12-15. c3 + past-question pass (pqB3, other session) + review_pastqB3 fixes (₹3 cr = RFA reporting threshold per FRM26 para 22, any account can be red-flagged; pricing factors no longer from a recall key; credit-equivalent guarantee exposure in the LEF case; round Q1/Q4 replaced). No length target.
* Plan: course/bfm/B/plans_B.md §B11 (split: B11 controls & LRM; v3 additions (1)–(5)). Course order v4: B10 → B11 → B11b.
* Syllabus: B5.3 (Credit risk control and monitoring), B5.4 (Credit risk policies at transaction level), B5.5 (Portfolio-level control; active portfolio management), B5.6 (Loan review mechanism).
* Facts: B11_fact_sheet, rows cited as [F1]–[F28]. Sums: B11_numericals. Practice: B11_practice.
* Rule version (opening card): "RBI Guidance Note on Credit Risk Management (12 Oct 2002) · Risk Management Systems in Banks (21 Oct 1999) · RBI (Commercial Banks – Credit Risk Management / Concentration Risk / RSA / IRACP) Directions, 2025 (updated 1 Oct 2026) · RBI (Fraud Risk Management) Directions, 2026 (31 Jul 2026) · BCBS Credit Risk Principles (Apr 2025) · ECL Directions 2026 (effective 1 Apr 2027: issued, coming) · as at 31 December 2026".
* Greeting / goodbye (new, checked against course/bfm/greetings.md): greeting "Welcome back, everyone. Last class we measured credit risk; today we step into the file room to control it."; goodbye "That's credit risk controlled, from one loan file to the whole book. Take a breather, and I'll see you in the next class."
* Story: A mid-corporate working capital borrower, Tirupur Textiles Ltd (₹40 crore cash credit limit, illustrative), reviewed six months after sanction; plus a bank with ₹8,000 crore Tier 1 capital checking its Large Exposures limits.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: "L-E-I" (Legal Entity Identifier), "C-R-M-D" (Credit Risk Management Department), "E-W-S" (Early Warning Signals), "R-F-A" (Red Flagged Account), "S-M-A" (Special Mention Account), "C-R-I-L-C", "L-E-F" (Large Exposures Framework), "Credit VaR" (Credit Value at Risk), "L-R-M" (Loan Review Mechanism), "I-C-A" (Inter-Creditor Agreement).
* Not in this video: Collateral haircuts (covered earlier); Credit Risk Mitigation levels, securitisation, and credit derivatives (next class); full NPA provisioning tables (Module D).
* Length: 1,885 spoken words (104 lines, 0 lines over 25 words) + ~2.3 min of holds ≈ 14.9 min at 150 wpm.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: a loan-file checklist in Ch. 1; a 90-day stress timeline (EWS → SMA-0/1/2 → NPA) in Ch. 2; a portfolio grid by rating and sector in Ch. 3; a magnifier over 30–40% of the loan book in Ch. 4.

---

## Warm-up


N001 · Last class we measured credit risk on paper; tonight we walk into the branch file room to see how a bank actually controls it before and after disbursement.
> 1 C: Rule-version card (as at 31 Dec 2026) · 2 S: notebook page; title "Credit risk controlled"


N002 · First, the Altman Zed-score from last class. The five ratios were zero point zero five, zero point one zero, zero point zero five, zero point five zero and zero point nine zero. Multiply each by its weight and add them up. What total do you get?
> 1 S: calculator icon; homework data "X1=0.05 · X2=0.10 · X3=0.05 · X4=0.50 · X5=0.90" · H: 6 s

N002a · The five products are zero point zero six, zero point one four, zero point one six five, zero point three, and zero point nine, and together they make one point five six five.
> 1 N: "The five products are zero"


N004 · Because one point five six five sits below one point eight one, that borrower lands squarely in the Distress Zone.
> 1 B: box "Z = 1.565 → Distress Zone ✓"


N005 · One quick warm-up from last class: does bank capital cover Expected Loss, or Unexpected Loss?
> 1 C: recall card "Capital covers EL or UL?" · H: 4 s


N006 · Unexpected Loss, while Expected Loss sits in loan pricing and provisions.
> 1 N: "Capital → UL ✓"


N007 · Tonight's rules are daily branch bread and butter, and exam favourites too: Special Mention Account buckets, Large Exposure limits, and Loan Review Mechanism.
> 1 N: "Exam signal: SMA · LEF · LRM"


N008 · By the end of tonight's class you will know how to police a single loan file, spot early stress before default, guard the whole portfolio, and run an independent loan review.
> 1 N: "Goal: transaction · monitoring · portfolio · LRM"


## Opening


N009 · Picture a credit reviewer opening Tirupur Textiles' forty-crore loan file six months after sanction.
> 1 S: loan file "Tirupur Textiles Ltd · ₹40 cr CC (illustrative)"


N010 · Three warning lights flash immediately: stock statements are four months old, temporary overdrafts keep repeating, and operating margins have slipped.
> 1 N: "3 signs: old stock statement · repeated TODs · falling margin"


N012 · The borrower has not crossed the ninety-day overdue mark yet. Should the branch wait for the formal ninety-day NPA tag, or intervene well before default?
> 1 S: two buttons "Wait for 90 days" · "Act before default" · H: 4 s


## Chapter 1 · Transaction-level credit risk policies


N013 · Hold that file in mind; we will come back to Tirupur Textiles right after we lock in the pre-sanction controls. Credit risk control begins at the transaction level, before a single rupee leaves the bank.
> 1 S: chapter title "1 · Transaction-level controls" · 2 C: card "Control starts at appraisal & sanction" [F1]


N014 · Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow the two thousand two Guidance Note on Credit Risk Management.
> 1 N: "CRM Directions 2025 para 6 → Guidance Note 2002 mandatory" [F1]


N015 · Rule one is independent, objective credit appraisal: a bank cannot lean on appraisal reports prepared by outside consultants, especially the borrower's own in-house consultants.
> 1 C: card "1. Independent appraisal (no outside/borrower consultants)" [F2]


N016 · For infrastructure projects, banks must run sensitivity tests for time delays and cost overruns, and confirm promoter equity is genuine rather than parent debt disguised as project equity.
> 1 N: "2. Sensitivity tests + real promoter equity (no debt-as-equity)" [F3]


N017 · Loan policies must also require Credit Information Reports from credit bureaus and a twenty-digit Legal Entity Identifier, LEI, for non-individual borrowers.
> 1 N: "3. CIC reports + 20-digit LEI" [F4]


N018 · At what aggregate banking exposure does that twenty-digit LEI become mandatory for non-individual borrowers: one crore, or five crore?
> 1 C: question card "LEI mandatory for non-individuals at ≥ ₹1 cr or ₹5 cr?" · H: 4 s


N019 · Five crore and above. Without a valid LEI, a bank cannot sanction new limits, renew existing limits, or grant enhancements.
> 1 B: box "LEI ≥ ₹5 cr (no new loan/renewal without LEI)" [F4]


N020 · The Board-approved Loan Policy sets prudential benchmarks too: ratios like debt-to-equity and debt service coverage, plus exposure, industry, and maturity ceilings.
> 1 C: card "Prudential limits: current ratio · debt-equity · DSCR · profitability · single/group · industry · sensitive sectors · maturity profile" [F5]


N021 · A deviation from policy is allowed only where the Loan Policy explicitly permits it and the designated higher authority approves it.
> 1 N: "Deviation → only as Loan Policy allows, by named approver" [F5]


N022 · Above a specified loan threshold, no single officer sanctions alone: an Approval Grid or Committee of at least three or four officers decides, with approval authority escalating as loan size or risk rating worsens.
> 1 S: Approval Grid diagram "3–4 officers" [F5]


N023 · That Approval Grid must invariably include one officer from the Credit Risk Management Department, CRMD, carrying zero volume and zero profit targets.
> 1 C: card "CRMD officer on committee: NO volume or profit targets" · 2 B: underline "NO volume or profit targets" [F5]


N024 · A proposal cannot pass without majority agreement on creditworthiness, and any dissenting view must be placed on record.
> 1 N: "Majority must agree · dissent recorded" [F5]


N025 · Watch a common branch misconception: people assume internal credit ratings are updated only when a loan comes up for annual renewal.
> 1 C: trap card "'Update rating only at renewal' ✗" · 2 B: strike through "only at renewal"


N026 · Under RBI norms, internal credit ratings must be reviewed quarterly or at least half-yearly, and invariably delinked from regular loan renewal, with shorter cycles for weaker borrowers.
> 1 N: "Rating review: quarterly/half-yearly, DELINKED from renewal" [F7]


N027 · Remember also that assigning a rating and approving it must stay segregated, and loan pricing follows the rating through risk-based pricing and RAROC, risk-adjusted return on capital.
> 1 N: "Rating assignment ≠ approval · Risk-based pricing + RAROC" [F6, F8] · 2 M: node "Credit risk: transaction controls"

N027a · Risk-based pricing builds the interest rate from expected loss probability, the bank's required return on capital, and its margin, factoring in rating, tenor, collateral, and guarantees.
> 1 N: "Pricing: loss probability · return on net worth · profit margin"

N027b · If an A-rated company and a B-rated company both borrow ten crore, the B-rated borrower pays a higher spread so the bank never underprices risk just to win market share.
> 1 S: "A-rated vs B-rated: B pays more"


N027d · A December twenty twenty-three exam question listed pricing inputs and slipped in operating income as a decoy: operating income is not a risk-based pricing factor.
> 1 C: badge "Asked: Dec 2023" · 2 C: trap card "Operating income ✗"


N028 · Test yourself on three single-loan rules. One: can a bank rely on a credit appraisal written by the borrower's outside consultant?
> 1 S: pause card "Ch. 1 check (1/3): rely on borrower consultant?" · H: 4 s


N029 · No, appraisal must be independent. Two: at what aggregate exposure is a twenty-digit LEI mandatory for non-individual borrowers?
> 1 N: "1. No — independent appraisal ✓" · 2 S: card "2/3: LEI threshold?" [F2] · H: 4 s


N030 · Five crore and above. Three: can the CRMD officer sitting on an Approval Grid carry a branch loan-growth target?
> 1 N: "2. ₹5 crore and above ✓" · 2 S: card "3/3: CRMD officer with loan target?" [F4] · H: 4 s


N031 · No, that CRMD officer must have zero volume and zero profit targets.
> 1 N: "3. No — zero volume/profit targets ✓" [F5]


N032 · Before the money goes out, then: appraise independently, require a twenty-digit LEI at five crore and above, seat a target-free CRMD officer on the Approval Grid, and review internal ratings quarterly or half-yearly delinked from renewal.
> 1 C: summary bar "Independent appraisal · target-free CRMD · delinked ratings"


## Chapter 2 · Post-disbursement monitoring, EWS, and SMA


N033 · Now step past disbursement into post-sanction monitoring. Quick check first: can a branch renew a six-crore corporate limit without a valid LEI?
> 1 S: chapter title "2 · Monitoring, EWS & SMA" · 2 C: recall card "Renew ₹6 cr corporate loan without LEI?" · H: 4 s


N034 · No, LEI is mandatory from five crore upward. Now return to Tirupur Textiles' file.
> 1 N: "No — LEI required ≥ ₹5 cr ✓" [F4]


N035 · Waiting for the ninety-day NPA tag means acting after the damage is done; real credit control lives in active post-disbursement monitoring, including industry studies, site visits, and at least quarterly management reviews of weak accounts.
> 1 C: trap card "'Wait for 90-day NPA' ✗ · Act on early stress ✓"


N036 · Start with working-capital discipline: drawing power must be calculated from current stock statements not older than three months.
> 1 S: monitoring checklist "1. Stock statements ≤ 3 months" [F10]


N037 · Any outstanding based on a four-month-old stock statement, like Tirupur Textiles, is already deemed irregular.
> 1 N: "Stock statement older than 3 months = irregular" [F10]


N038 · Regular and ad-hoc credit limits must be reviewed within three months of their due date; if a limit stays unreviewed for one hundred and eighty days, the account turns NPA.
> 1 N: "Limit review ≤ 3 months of due date · unreviewed 180 days → NPA" [F10]


N039 · Check current-account discipline too: where total banking-system exposure is ten crore or more, only banks holding at least a ten percent share may run current or overdraft accounts, while non-eligible banks may keep only collection accounts that remit funds within two working days.
> 1 N: "Exposure ≥ ₹10 cr → need ≥ 10% share for CA/OD (else collection a/c)" [F11]

N039a · And on the working-capital side, once fund-based limits reach one hundred and fifty crore or more, at least sixty percent must be drawn as a working capital loan component.
> 1 N: "And on the working-capital side"


N040 · Next come Early Warning Signals, EWS. Under RBI's July twenty twenty-six Fraud Risk Management Directions, the Board's Risk Management Committee oversees the EWS framework and approves the alert indicators.
> 1 S: 90-day stress timeline "EWS (≤30d TAT) → RFA (7d CRILC) → SMA → NPA" [F13]


N041 · Every EWS alert must be examined within a turnaround time of preferably thirty days or less.
> 1 N: "EWS alert examination TAT ≤ 30 days" [F13]


N042 · If EWS triggers raise fraud suspicion, the bank tags the account as a Red Flagged Account, RFA. Any account can be red-flagged regardless of its loan size.
> 1 C: card "RFA (≥ ₹3 cr): report to CRILC in 7 days · decide in 180 days" [F14]


N043 · However, if aggregate fund and non-fund exposure is three crore or more, the bank must report the RFA on CRILC, RBI's Central Repository of Information on Large Credits, within seven days, and ordinarily finish deciding fraud or lifting the flag within one hundred and eighty days.
> 1 G: "7 days CRILC · 180 days decision" glows [F14]


N044 · Alongside EWS sits Special Mention Account, SMA, classification, tagged immediately on default at day-end to catch incipient stress early.
> 1 S: three buckets "SMA-0 (1–30d) · SMA-1 (31–60d) · SMA-2 (61–90d)" [F15]


N045 · For term loans and non-revolving facilities, SMA-zero covers one to thirty days overdue, SMA-one covers thirty-one to sixty days, and SMA-two covers sixty-one to ninety days.
> 1 N: "Term loan: SMA-0 (≤30) · SMA-1 (31–60) · SMA-2 (61–90)" [F15]


N046 · Watch the revolving-credit trap that trips up even seasoned officers: does a cash credit or overdraft account have an SMA-zero bucket?
> 1 C: trap card "CC / OD account: does SMA-0 exist?" · H: 4 s


N047 · No. Cash credit and overdraft accounts skip SMA-zero completely and start at SMA-one after staying continuously over limit or drawing power for more than thirty days up to sixty days, followed by SMA-two from sixty-one to ninety days.
> 1 B: box "CC/OD: NO SMA-0 · starts at SMA-1 (31–60d)" [F15]


N048 · For borrowers with aggregate exposure of five crore and above, banks report SMA status monthly and defaults weekly every Friday to CRILC.
> 1 N: "CRILC ≥ ₹5 cr (monthly SMA + Friday default) → 30-day Review Period" [F16]

N048c · Once default occurs, a thirty-day Review Period begins: lenders sign an Inter-Creditor Agreement, a joint resolution pact backed by seventy-five percent of lenders by value and sixty percent by number, and for large accounts of one thousand five hundred crore and above, the Resolution Plan must be implemented within one hundred and eighty days.
> 1 N: "Once default occurs a thirty-day"

N048a · Keep three rupee thresholds cleanly separated on exam day: three crore triggers seven-day CRILC reporting for Red Flagged Accounts; five crore, sometimes written as fifty million, triggers mandatory LEI and monthly or Friday CRILC SMA reporting; and ten crore triggers the ten-percent-share current-account rule.
> 1 C: trap card "RFA ₹3 cr · CRILC & LEI ₹5 cr"

N048b · And lock in the revolving-credit rule: cash credit and overdraft accounts never have an SMA-zero bucket.
> 1 C: trap card "CC / OD: no SMA-0"


N049 · One regulatory timeline note: RBI's Expected Credit Loss Directions issued in April twenty twenty-six replace the twenty twenty-five asset-classification rules from first April twenty twenty-seven, so as at thirty-first December twenty twenty-six they are issued and coming.
> 1 C: card "ISSUED, COMING (1 Apr 2027): ECL 3-stage replaces IRACP" · 2 M: node "Credit risk: monitoring & SMA" [F17]


N050 · Picture three quick files on your branch desk. First, a borrower brings in a four-month-old stock statement. What is the maximum age allowed for drawing power?
> 1 S: pause card "Ch. 2 check (1/3): max age of stock statement?" · H: 4 s


N051 · Three months. Second, your branch red-flags a four-crore account for fraud suspicion. Within how many days must it go on CRILC?
> 1 N: "1. 3 months ✓" · 2 S: card "2/3: RFA CRILC reporting window?" [F10] · H: 4 s


N052 · Seven days. Third, a cash credit account stays over drawing power for twenty days straight. Which SMA bucket is it in?
> 1 N: "2. 7 days ✓" · 2 S: card "3/3: CC over DP for 20 days → SMA bucket?" [F14] · H: 4 s


N053 · None, because cash credit has no SMA-zero bucket; SMA-one begins only after thirty days.
> 1 N: "3. Not yet SMA (no SMA-0 for CC/OD) ✓" [F15]


N054 · After the money goes out: stock statements stay within three months, EWS alerts get examined within thirty days, RFAs at three crore go to CRILC within seven days, monthly CRILC reporting starts at five crore, and revolving cash credit has no SMA-zero.
> 1 C: summary bar "Stock ≤3m · EWS ≤30d · RFA 7d · CC/OD has no SMA-0"


## Chapter 3 · Portfolio-level control, concentration, and active management


N055 · Now zoom out from one loan file to the entire credit portfolio. One fast threshold check: does monthly CRILC SMA reporting start at three crore, or five crore?
> 1 S: chapter title "3 · Portfolio control & concentration" · 2 C: recall card "Monthly SMA CRILC threshold: ₹3 cr or ₹5 cr?" · H: 4 s


N056 · Five crore, while three crore is the RFA reporting line. Now look at the whole loan book.
> 1 N: "₹5 cr (SMA) vs ₹3 cr (RFA) ✓" [F14, F16]


N057 · Counting NPAs at year-end tells you what already broke; true portfolio control starts with rating migration.
> 1 S: portfolio grid by rating grade (1–9) and industry [F18]


N058 · CRMD tracks upward and downward rating migration across internal grades every quarter or half-year to spot quiet portfolio erosion well before accounts turn bad.
> 1 N: "Track rating migration (quarterly/half-yearly)" [F18]


N059 · Next come portfolio ceilings: caps on aggregate exposure in lower rating grades, industry and sector limits, and sub-limits on unsecured consumer credit.
> 1 N: "Ceilings: by rating grade · by sector · REITs ≤ 10% · CME ≤ 40%" [F19]

N059a · Banks also cap exposure to REITs, Real Estate Investment Trusts, at ten percent of eligible capital, and hold aggregate Capital Market Exposure within forty percent of eligible capital, with direct investment capped at twenty percent.
> 1 N: "Banks also cap exposure to"


N060 · Under RBI's twenty twenty-five Concentration Risk Management Directions, the Large Exposures Framework, LEF, caps single and connected-group borrowers strictly against Tier One capital.
> 1 C: card "LEF base = Tier 1 capital · Large Exposure ≥ 10%" [F20]


N061 · Any exposure at ten percent or more of Tier One capital is defined as a Large Exposure. What is the normal ceiling for a single counterparty?
> 1 C: question card "Single counterparty LEF ceiling (% of Tier 1)?" · H: 4 s


N062 · Twenty percent of Tier One capital, though the Board may allow an extra five percent in exceptional circumstances, taking it to twenty-five percent.
> 1 B: box "Single counterparty ≤ 20% Tier 1 (+5% Board exception)" [F20]


N063 · For a group of connected counterparties, linked by more than fifty percent voting control or economic interdependence such as half or more of receipts or spending, the ceiling is twenty-five percent of Tier One capital.
> 1 N: "Connected group ≤ 25% Tier 1 (control >50% or ≥50% dependence)" [F20]


N064 · Ignore older textbooks quoting fifteen percent single and forty percent group limits of total capital funds: RBI replaced those old exposure norms in April twenty nineteen.
> 1 C: trap card "15% single / 40% group of capital funds ✗ (pre-2019) → 20% (+5%) / 25% of Tier 1 ✓" · 2 B: strike through "15% / 40%" [F20]

N064a · Examiners still plant fifteen percent, forty percent, or total capital funds as distractors; always anchor current LEF ceilings at twenty and twenty-five percent of Tier One capital only.
> 1 C: trap card "Now 20 % / 25 % of Tier 1 · 15 / 40 % ✗"


N065 · Try a quick mental figure: a bank has Tier One capital of eight thousand crore. What is its normal twenty percent single-borrower limit?
> 1 S: calculation "Tier 1 ₹8,000 cr × 20% = ?" · H: 6 s


N066 · One thousand six hundred crore, with exceptional Board approval able to stretch it up to twenty-five percent, or two thousand crore.
> 1 N: "Keys: 8000 × 20 % = ₹1,600 cr (25% = ₹2,000 cr)" [F20]

N066a · Does the limit apply to everybody? Think of the biggest borrower in the country, the Government of India. If the twenty percent ceiling applied there, no bank could keep its SLR bonds. So exposures to the Government of India, the State Governments and the RBI stay outside. So do loans that the Government of India fully guarantees.
> 1 C: "Outside the LEF: Government of India · States · RBI · loans fully guaranteed by the Government of India" [CRM-C25 para 8]

N066b · Money that banks lend each other within the day is outside too, and so are food credit and the deposits kept with NABARD or SIDBI for a priority sector shortfall.
> 1 N: "Also outside: intra-day interbank · food credit · PSL shortfall deposits (NABARD, NHB, SIDBI, MUDRA)" [CRM-C25 para 8]

N066c · And a finance company, an NBFC? It is inside, and RBI holds one company to twenty percent of Tier One capital. A gold loan company is much tighter, seven point five percent, and that one rule is still written on capital funds.
> 1 C: "One NBFC: 20 % · gold loan NBFC: 7.5 % of capital funds" [CRM-C25 paras 79-80]

N066d · Check yourself. One company borrows with a full guarantee of the Government of India. Does it eat into the bank's large exposure limit?
> 1 C: "Loan fully guaranteed by the Government of India: inside or outside the LEF?" · H: 5 s

N066e · Outside. Principal and interest are both guaranteed, so for this limit the bank is looking at the Government, not at the company.
> 1 C: "Outside ✓"

N067 · Now watch a subtle diversification trap: suppose a bank lends to one steel company and one cement company owned by completely different promoters.
> 1 S: two factories "Steel Corp" & "Cement Co" both linked to "Govt Capex" [F21]


N068 · On paper that looks diversified, yet if both depend heavily on government infrastructure spending, a budget slowdown hits both at once. That shared sensitivity is portfolio correlation.
> 1 C: trap card "Unrelated obligors can still move together (correlation)" [F21]


N069 · Banks also run macro-economic stress tests to uncover hidden correlation, and use Credit VaR, typically at ninety-nine percent confidence over one year, to estimate extreme unexpected losses in a bad year beyond normal Expected Loss.
> 1 N: "Macro stress test · Credit VaR (99%, 1-yr tail loss for UL)" [F21, F22]


N070 · Rather than holding every loan passively to maturity, banks also practise active credit portfolio management by selling, securitising, or hedging loans.
> 1 C: question card "Why active portfolio management?" · H: 3 s


N071 · Three forces drive active management: top corporate borrowers raise money directly in bond markets, concentrations build up inside banks, and thinner margins demand sharper capital use.
> 1 N: "Why: disintermediation · capital mobility · thinner returns" [F23]


N072 · The main active tools are secondary-market loan sales, securitisation, and credit derivatives, and we will open securitisation and credit derivatives in our next class.
> 1 N: "Tools: secondary loan sales · securitisation · credit derivatives" · 2 M: node "Credit risk: portfolio" [F23]


N073 · Before we run a Large Exposures case, confirm two quick numbers. First, are LEF ceilings measured on Tier One capital, or total capital?
> 1 S: pause card "Ch. 3 check (1/3): LEF capital base?" · H: 4 s


N074 · Tier One capital. And what is the normal ceiling for a connected group of borrowers?
> 1 N: "1. Tier 1 capital ✓" · 2 S: card "2/3: connected group ceiling?" [F20] · H: 4 s


N075 · Twenty-five percent of Tier One capital. One last concept check: does lending to two different industries with different promoters guarantee zero correlation?
> 1 N: "2. 25% of Tier 1 ✓" · 2 S: card "3/3: two industries = zero correlation?" [F20] · H: 4 s


N076 · No, shared macro drivers like government capex or interest rates can pull both down together.
> 1 N: "3. No — shared macro drivers create correlation ✓" [F21]


N077 · For the whole book: track rating migration, and watch for shared macro correlation. Cap single counterparties at twenty percent and connected groups at twenty-five percent of Tier One capital, never old fifteen or forty percent of capital funds.
> 1 C: summary bar "Migration · 20% single / 25% group (Tier 1) · Credit VaR · active PM"

N077a · Now work a four-step Large Exposures branch case where you derive every number step by step. Take a bank with paid-up equity capital of four thousand two hundred crore, statutory and free reserves of two thousand eight hundred crore, and Tier Two capital of two thousand five hundred crore.
> 1 C: title card "Case: Alpha Steel group"

N077b · The bank lends to Alpha Steel Limited and to Beta Power Limited, in which Alpha Steel holds a sixty percent controlling stake. We will bring in each borrower's exposure at the step you need it.
> 1 N: "Alpha 1,100 + 450 · Beta 300 (60 % owned by Alpha)"

N077c · Step one: derive the bank's Tier One capital base for Large Exposures limits from paid-up equity four thousand two hundred crore, free reserves two thousand eight hundred crore, and Tier Two two thousand five hundred crore.
> 1 C: card "Step 1: Tier 1?" · H: 8 s

N077d · Four thousand two hundred plus two thousand eight hundred equals seven thousand crore of Tier One capital; ignore the two thousand five hundred crore of Tier Two capital completely.
> 1 S: "4,200 + 2,800 = 7,000"

N077e · Step two: Alpha Steel has a one thousand one hundred crore term loan plus four hundred and fifty crore of guarantee exposure after conversion factors. Find Alpha Steel's total exposure and compare it with the normal twenty percent limit on seven thousand crore Tier One.
> 1 C: card "Step 2: Alpha vs 20 %?" · H: 15 s

N077f · Alpha Steel's total exposure is one thousand one hundred plus four hundred and fifty, or one thousand five hundred and fifty crore. Twenty percent of seven thousand is one thousand four hundred crore, so Alpha Steel sits one hundred and fifty crore above the normal limit, needing exceptional Board approval while staying inside the twenty-five percent maximum of one thousand seven hundred and fifty crore.
> 1 S: "1,550 vs 1,400 · Board approval up to 1,750"

N077g · Step three: because Alpha Steel owns sixty percent of Beta Power, they form a connected group. Beta Power has a three hundred crore loan. Add it to Alpha Steel's one thousand five hundred and fifty crore and find by how many crore the group breaches the one thousand seven hundred and fifty crore ceiling.
> 1 C: card "Step 3: group vs 25 %?" · H: 10 s

N077h · One thousand five hundred and fifty plus three hundred equals one thousand eight hundred and fifty crore, which breaches the one thousand seven hundred and fifty crore ceiling by one hundred crore. On a calculator, one thousand eight hundred and fifty divided by seven thousand works out to twenty-six point four three percent of Tier One capital.
> 1 S: "1,850 vs 1,750 → breach 100 (26.43 %)"

N077i · Step four: what is the ten percent Large Exposure threshold on seven thousand crore Tier One, and is Beta Power's three hundred crore loan a standalone Large Exposure?
> 1 C: card "Step 4: 10 % threshold?" · H: 10 s

N077j · Ten percent of seven thousand is seven hundred crore. Beta Power's three hundred crore loan is below seven hundred crore, so it is not a standalone Large Exposure, yet combining it with Alpha Steel pushes the connected group one hundred crore over the cap.
> 1 S: "700 · Beta 300 below"


## Chapter 4 · Loan Review Mechanism (LRM)


N078 · Now turn to the final safeguard: who audits whether all these transaction and portfolio rules actually happened on the ground? First, one quick echo: above what share of Tier One capital is an exposure called a Large Exposure?
> 1 S: chapter title "4 · Loan Review Mechanism (LRM)" · 2 C: recall card "Large Exposure threshold (% of Tier 1)?" · H: 4 s


N079 · Ten percent of Tier One capital. Now meet the independent audit arm on the loan book.
> 1 N: "≥ 10% of Tier 1 ✓" [F20]


N080 · It is the Loan Review Mechanism, LRM, also called Credit Audit: an independent health check across the bank's loan portfolio.
> 1 S: magnifier over loan book "LRM / Credit Audit" [F24]


N081 · LRM serves five core objectives: catch early signs of weakness in loan accounts, maintain rating integrity, check adequacy of loan-loss provisions, check compliance with policy and regulations, and keep top management briefed.
> 1 C: card "5 objectives: weak loans · portfolio · provisions · compliance · top mgmt" [F24]

N081a · The primary objective of the Loan Review Mechanism has appeared in past exams too.
> 1 C: badge "Asked: LRM objective"

N081b · When asked for the main objective of LRM, pick early detection of weakness and deterioration in loan accounts, rather than routine sanction checking or factory inspections.
> 1 N: "LRM: early detection of weakness"


N082 · Do not fall for two common myths: LRM does not stop at checking the sanction note, and a sanctioning officer can never review their own file.
> 1 C: trap card "'Check sanction only / self-review' ✗" · 2 B: strike through "self-review"


N083 · Loan Review Officers must have strong credit, legal, and policy expertise, stay completely independent of credit sanction and administration, and report their findings directly to the Board or a Board Committee.
> 1 B: box "LRM independent of sanction · reports to Board / Committee" [F25]


N084 · They operate under a Board-approved Loan Review Policy, which the Board reviews every year.
> 1 N: "Loan Review Policy: Board-approved, reviewed annually" [F25]


N085 · Their scope covers both sanction and post-sanction follow-up: documentation, covenant compliance, and whether the branch's internal credit rating was accurate.
> 1 N: "Scope: sanction + post-sanction + covenants + rating accuracy" [F28]


N086 · In terms of annual coverage, at least thirty to forty percent of the total loan portfolio must be subjected to LRM every year.
> 1 C: card "Annual LRM coverage: ≥ 30–40% of portfolio" · 2 G: "30–40%" glows [F26]


N087 · That coverage includes all accounts above a cut-off limit, their group and associate accounts, plus a five to ten percent random sample of smaller loans including retail.
> 1 N: "Above cut-off + group concerns + 5–10% random sample (retail)" [F26]


N088 · Fresh and renewed high-value loans are reviewed within three to six months of sanction, usually within three months for large accounts, and ongoing frequency then follows risk.
> 1 S: frequency table "High risk: 3m · Average: 6m · Low: 1 yr" [F27]


N089 · In RBI's illustration, high-risk accounts are reviewed every three months, average-risk accounts every six months, and low-risk accounts once a year.
> 1 G: "3m · 6m · 1 yr" glows [F27]


N090 · Note one practical detail credit auditors appreciate: LRM is carried out on-site at the sanctioning branch, without requiring visits to the borrower's factory or office.
> 1 N: "On-site at the appraising branch · no factory visits required" · 2 M: node "Credit risk: LRM" [F28]


N091 · Check LRM before our final practice round. To whom do Loan Review Officers report their findings directly?
> 1 S: pause card "Ch. 4 check (1/3): LRM reports to?" · H: 4 s


N092 · Directly to the Board or a Board Committee. What minimum share of the loan portfolio must LRM cover each year?
> 1 N: "1. Board / Board Committee ✓" · 2 S: card "2/3: annual LRM portfolio coverage?" [F25] · H: 4 s


N093 · At least thirty to forty percent. And in RBI's illustration, how often does a high-risk account get reviewed?
> 1 N: "2. At least 30–40% ✓" · 2 S: card "3/3: high-risk account LRM frequency?" [F26] · H: 4 s


N094 · Every three months.
> 1 N: "3. Every 3 months ✓" [F27]


N095 · That rounds out the fourth layer: Loan Review Mechanism runs independently of sanction, reports directly to the Board or a Board Committee, covers at least thirty to forty percent of the portfolio yearly with a five to ten percent sample of smaller loans, and audits on-site at the branch without factory visits.
> 1 C: summary bar "Independent · 30–40% yearly · 3m/6m/1y · post-sanction scope"

N095a · Now seven fresh questions across tonight's rules, mixed the way the paper mixes them.
> 1 C: title card "Past-exam round · 7 questions"

N095b · Question one: an account with a total exposure of two crore throws up EWS fraud signals. Can the bank red-flag it, and must it report it on CRILC?
> 1 C: card "Q1: ₹2 cr account · fraud signals · RFA? CRILC?" · H: 6 s

N095c · Yes, any account can be red-flagged regardless of size, yet no CRILC RFA return is required because CRILC RFA reporting starts at three crore.
> 1 S: answer "✓ RFA yes · CRILC return no (from ₹3 cr)" [F14]

N095d · Question two, three brief statements. One: internal credit ratings are reviewed quarterly or half-yearly, delinked from renewal. Two: a bank may rely on the borrower's outside consultant for appraisal. Three: the CRMD officer on an Approval Grid carries zero volume targets. Which statements are right?
> 1 C: card "Q2: three statements" · H: 12 s

N095e · Statements one and three only: appraisal must be independent of borrower consultants, while rating reviews stay delinked from renewal and CRMD carries no business targets.
> 1 S: answer "✓ 1 and 3"

N095f · Question three, no options: a bank has Tier One capital of six thousand five hundred crore and Tier Two capital of one thousand five hundred crore. What is its normal single-counterparty Large Exposure limit in crore?
> 1 C: card "Q3: Tier 1 6,500 · Tier 2 1,500" · H: 10 s

N095g · One thousand three hundred crore: twenty percent of six thousand five hundred crore Tier One capital, ignoring Tier Two completely.
> 1 S: answer "✓ 1,300 cr"

N095h · Question four: a term loan's instalment is forty days overdue. Which SMA bucket does it fall into?
> 1 C: card "Q4: term loan · 40 days overdue" · H: 4 s

N095i · SMA-one, the thirty-one to sixty day bucket.
> 1 S: answer "✓ SMA-1 (31–60 days)"

N095j · Question five: what is the primary objective of a Loan Review Mechanism, and what minimum share of the portfolio must it cover yearly?
> 1 C: card "Q5: LRM objective and coverage?" · H: 6 s

N095k · Early detection of weakness and deterioration in loan accounts, covering at least thirty to forty percent of the portfolio each year.
> 1 S: answer "✓ early detection · 30–40 %"

N095l · Question six, no options: a bank has twelve thousand crore in total advances, with nine thousand crore above the LRM cut-off limit and three thousand crore in smaller loans. Under the five to ten percent random-sample rule, what is the minimum value of smaller loans to sample?
> 1 C: card "Q6: smaller loans 3,000 · sample 5 %" · H: 10 s

N095m · One hundred and fifty crore, which is five percent of the three thousand crore in smaller loans; the nine thousand crore above cut-off is already reviewed in full.
> 1 S: answer "✓ 150 cr"

N095n · Question seven, spot the one false statement among three. One: RFAs of three crore and above go on CRILC within seven days. Two: monthly CRILC SMA reporting starts at three crore. Three: an unreviewed credit limit turns NPA after one hundred and eighty days. Which statement is false?
> 1 C: card "Q7: EXCEPT" · H: 12 s

N095o · Statement two is false: monthly CRILC SMA reporting and mandatory LEI start at five crore, whereas three crore is the RFA reporting threshold.
> 1 S: answer "✓ CRILC monthly from ₹5 cr, not 3"


## Close


N096 · One final tie-breaker before we close: a cash credit account stays continuously over drawing power for forty-five days. Which SMA bucket is it in?
> 1 S: mixed check card "1. CC over DP for 45 days → SMA?" · H: 4 s


N097 · SMA-one, since cash credit skips SMA-zero and enters SMA-one after thirty days.
> 1 N: "1. SMA-1 (31–60d) ✓" · 2 S: card "2. Single counterparty LEF cap?" · H: 3 s [F15]


N099 · The file has four parts now, and the map is empty. Which part comes first, and what is in it?
> 1 N: "3. 5–10% ✓" · 2 S: blank mind map with 4 empty boxes [F26] · H: 6 s


N100 · At sanction, appraise independently, enforce LEI from five crore, seat a target-free CRMD officer on the Approval Grid, and delink rating reviews from renewal.
> 1 M: all 4 nodes fill: "Transaction controls · Monitoring & SMA · Portfolio · LRM"

N100a · After disbursement, keep stock statements within three months, examine EWS within thirty days, report RFAs at three crore in seven days and SMA at five crore on CRILC, and remember cash credit has no SMA-zero.
> 1 N: "After disbursement keep stock statements"

N100b · Across the portfolio, watch rating migration and macro correlation while holding single borrowers to twenty percent and connected groups to twenty-five percent of Tier One capital.
> 1 N: "Across the portfolio watch rating"

N100c · And behind it all, let an independent Loan Review Mechanism audit thirty to forty percent of the book every year and report straight to the Board.
> 1 N: "And behind it all let"


N101 · With those four layers in place, you can police a single loan file, tag EWS and SMA accurately, compute Large Exposures limits, and outline an LRM cycle without missing a trap.
> 1 C: "You can now" card (B5.3, B5.4, B5.5, B5.6)


N102 · One quick number to carry to next class: a bank has Tier One capital of ten thousand crore, and one single borrower owes two thousand one hundred crore. Check whether that sits inside the normal limit, and if not, what allows it.
> 1 C: homework card "Tier 1 ₹10,000 cr · Exposure ₹2,100 cr → within 20%? If not, what allows it?"


N103 · Next class we learn how banks pass credit risk on, through collateral, securitisation, and credit derivatives, and what residual risk still stays on the books.
> 1 S: preview card "Next class: CRM, securitisation & credit derivatives"


N104 · From one branch file to the whole portfolio: that is how a bank controls credit risk. Close the file for now; next class, we hand some of that risk to others.
> 1 S: closing card; map stays visible

