C25 · "Evening of the Thirty-First: Warning Buckets, NPA Classes, and Provisions" · CLASS EDITION (r1, with cue sheet)

- Status: c1 (23 Dec 2026) · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_B05.md + model_script_A02.md + story_C.md + C_status.md + C2_status.md + gemini_ABM_PLAN_C_r1_part3.md §C25

- Plan: gemini_ABM_PLAN_C_r1_part3.md §C25 + C_status.md + C2_status.md + bank.csv rows C8.1 (83 rows). Course order: C24 → C25 → C26.

- Syllabus: C8.1 (IRACP — Day-end overdue flagging, exact 30/60/90 day count, SMA-0/1/2 warning buckets, why revolving CC/OD has no SMA-0, CC/OD Out-of-Order 3-part test, agricultural 2-crop/1-crop season rules, borrower-wise classification, full-arrears upgradation across all facilities, cash-basis income recognition & unrealized interest reversal, Standard asset provisioning 0.25%/0.40%/0.75%/1.00%, Substandard 15%/25%/20% infra, Doubtful D1 25%/100%, D2 40%/100%, D3 100%, Loss 100%, Para 68(1) <50% security erosion straight to Doubtful & Para 68(2) <10% straight to Loss, ECGC/CGTMSE provisioning deducting security first, PCR 70% historical 2010 context vs no live regulatory minimum today).

- Facts & Proof: from_gemini_ABM_SCRIPT_C25_r1_part2.md, rows cited as [F1]–[F14]. Sums: Day-count sums (teacher + learner), 4-file multi-category NPA provisioning sum (teacher) + D2 sum (learner), ECGC cover provisioning sums (teacher + learner), and Akola 5-question case verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, 12 digits, no brackets).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · IRACP: SMA, NPA Classification & Provisioning (RBI Commercial Banks IRACP Directions 2025, id=13146, updated Oct 1, 2026; Resolution of Stressed Assets Directions 2025, id=13145 · in force to 31 Dec 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_latest.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), evening of the thirty-first of March. Vaishali (Branch Manager), Omkar (Credit Officer), and Faizan (Field Officer) sit over four stressed Kolhapur files — Panchganga Textiles, Karveer Cold Storage, Radhanagari Forgings, and Kagal Packaging — while Sarang Pumps remains completely regular and untouched (per story_C.md). Case study near the end uses fresh faces at Purna Commercial Bank, Akola: Shrikant (Branch Manager), Supriya (Credit Officer), and Gajanan of Vidarbha Cotton Spinning Private Limited. All names and situations illustrative.

- Confusion points (spoon-fed): (a) Revolving Cash Credit / Overdraft accounts have NO SMA-0 bucket — they start at SMA-1 (>30 to 60 days) and SMA-2 (>60 to 90 days) (N021–N023); (b) Paying one overdue instalment does NOT upgrade an NPA — upgradation requires clearing 100% of entire arrears of principal and interest across ALL facilities of the borrower (N030–N034); (c) Doubtful-2's 40% rate applies ONLY to the secured portion — the unsecured shortfall always takes 100% (N045–N054); (d) Under ECGC or CGTMSE cover, deduct realisable security FIRST, then apply cover percentage to the unsecured balance — never to the whole loan balance (N057–N066); (e) RBI prescribes NO regulatory minimum PCR today — 70% was a one-time historical requirement as on September 30, 2010 (N069–N070).

- Memory hooks (4, all original to this lesson): (1) "Term loan walks zero, one, two; cash credit skips straight to one" (N023); (2) "One loan slips, every loan slips; clear every rupee to walk back" (N034); (3) "Fifteen, twenty-five, forty, hundred — and unsecured doubtful is always hundred" (N048); (4) "Security off first, cover on the shortfall, hundred on what remains" (N062).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, SMA, NPA, CC, OD, ECGC, CGTMSE, CRE, PCR, SME, EMI); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: Wilful defaulters, non-cooperative borrowers, SARFAESI, DRT, and IBC resolution (taught in C26–C29); April 2027 ECL/IRACP Directions (not in force on 31 Dec 2026).

- Length: ~3,200 spoken words, 96 lines, ~26 min with holds.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: 30/60/90 Day-Count Calendar · SMA-0/1/2 vs CC/OD Table · Out-of-Order 3-Part Test · Borrower-Wise & Full-Arrears Rule · Substandard/D1/D2/D3/Loss Provisioning Ladder · Security-First ECGC Waterfall.

## Warm-up

N001 · Step quietly into Kolhapur on the evening of the thirty-first of March, because the shutters are half down and four red-tagged files sit on Vaishali's desk.

> S: Bhima Bank Kolhapur branch, 31 March evening · C: Opening Edition Card ("CAIIB ABM · Module C · SMA, NPA & Provisioning · RBI IRACP Directions 2025 updated Oct 1, 2026 · May/June 2027")

N002 · First, let us answer the question we carried out of our last class on credit bureaus and large-credit reporting.

> N: Bridge from C24 homework

N003 · We asked how a missed instalment travels across day one, day thirty-one, day sixty-one, and day ninety-one from Standard to Special Mention Account to Non-Performing Asset, and how much profit the bank must set aside.

> C: C24 Homework Answer | Day 1–30: SMA-0 · Day 31–60: SMA-1 · Day 61–90: SMA-2 · Over 90 Days: NPA (Substandard → D1 → D2 → D3 → Loss)

N004 · From day one to thirty an unpaid term loan sits in SMA-zero, from thirty-one to sixty in SMA-one, from sixty-one to ninety in SMA-two, and past ninety days it turns into a Non-Performing Asset that immediately drains branch profit through provisions ranging from fifteen per cent all the way to one hundred per cent.

> G: Highlight SMA-0 → SMA-1 → SMA-2 → NPA progression

N005 · Tonight in Kolhapur, Sarang Pumps is completely regular and tucked safely away in the cabinet, while four other Kolhapur borrowers — Panchganga Textiles, Karveer Cold Storage, Radhanagari Forgings, and Kagal Packaging — wait on Vaishali's desk for Faizan's day count.

> S: Vaishali, Omkar, and Faizan around four red-tagged folders; Sarang Pumps safely filed

N006 · Every mark Faizan writes tonight will hit Bhima Bank's profit-and-loss statement before midnight, so we will take each rule slowly and work every sum twice on your basic calculator.

> M: Today's Roadmap | 1. Day Count & Warning Buckets · 2. Out-of-Order & Borrower-Wise Rules · 3. NPA Classes & Provisions · 4. ECGC/CGTMSE Waterfall · 5. Akola Case & Quick-Fire

## Part 1 — The Day Count and the Three Warning Buckets

N007 · Start with why the calendar matters so much: under Reserve Bank rules, overdue tagging and asset classification run automatically at day-end on the exact calendar due date.

> C: Day-End Flagging Rule | Due date unpaid before day-end → Overdue on that exact date · Automated STP system updates daily

N008 · If an instalment falls due on the thirty-first of March and full dues are not received before the day-end batch runs, the account is tagged overdue on the thirty-first of March itself.

> B: Due Date = 31 March → Overdue Date = 31 March

N009 · Let us count forward together using the Reserve Bank's own calendar method.

> C: Teacher Day-Count Sum | Due Date: 31 March · +30 days (April has 30) → 30 April = SMA-1 · +30 days (May has 31) → 30 May = SMA-2 · +30 days → 29 June = NPA

N010 · Count thirty days forward from the thirty-first of March: April has thirty days, so on the thirtieth of April at day-end the loan completes thirty days overdue and enters SMA-one.

> B: 31 Mar + 30 days = 30 Apr (SMA-1)

N011 · Count thirty more days through May, which has thirty-one days: on the thirtieth of May the loan completes sixty days overdue and enters SMA-two.

> B: 30 Apr + 30 days = 30 May (SMA-2)

N012 · Count thirty more days into June — one day left in May plus twenty-nine days in June — and on the twenty-ninth of June at day-end, the account crosses ninety days and becomes a Non-Performing Asset.

> G: 30 May + 30 days = 29 June (NPA — 90 days completed)

N013 · Check that day count a second way: thirty days in April plus thirty-one days in May plus twenty-nine days in June equals exactly ninety days.

> B: Check: 30 + 31 + 29 = 90 days

N014 · Now try one day-count sum yourself for tonight's closing in a non-leap year.

> C: Learner Day-Count Sum | Due Date: 31 December (non-leap year ahead: Jan 31, Feb 28, Mar 31) · Find exact dates for SMA-1, SMA-2, and NPA

N015 · Suppose a term loan instalment was due on the thirty-first of December and stayed unpaid all winter: on which exact dates does it hit SMA-one, SMA-two, and NPA?

> B: Learner Date Prompt · H: 10 s

N016 · Check your three dates: thirty days into January lands on the thirtieth of January for SMA-one; thirty more days — one left in January, twenty-eight in February, and one in March — lands on the first of March for SMA-two; and thirty more days lands on the thirty-first of March tonight for NPA.

> B: 30 Jan (SMA-1) · 1 Mar (SMA-2) · 31 Mar (NPA) · Check: 31 (Jan) + 28 (Feb) + 31 (Mar) = 90 days

N017 · Now place the three Special Mention Account, or SMA, warning buckets cleanly side by side.

> C: SMA Warning Buckets | Term Loans: SMA-0 (1–30 days), SMA-1 (31–60 days), SMA-2 (61–90 days) · Revolving CC/OD: NO SMA-0! Starts at SMA-1 (>30–60 days) & SMA-2 (>60–90 days)

N018 · For a term loan with fixed instalments, overdue up to thirty days is SMA-zero, more than thirty up to sixty days is SMA-one, and more than sixty up to ninety days is SMA-two.

> G: Highlight Term Loan SMA-0, SMA-1, SMA-2

N019 · Pause on a favourite exam catch: a revolving Cash Credit or Overdraft account has no SMA-zero bucket at all.

> B: Trap Check — Cash Credit / Overdraft has NO SMA-0

N020 · Why does a Cash Credit skip SMA-zero?

> N: Say why before what

N021 · Because a Cash Credit balance moves up and down every day as business cheques clear; a brief two-day dip over drawing power is normal working-capital noise, not an instalment default.

> G: Revolving balance fluctuates daily

N022 · Therefore, the Reserve Bank tags a revolving Cash Credit or Overdraft as SMA-one only when the balance stays continuously above the sanctioned limit or drawing power for more than thirty up to sixty days, and as SMA-two from more than sixty up to ninety days.

> G: Highlight CC/OD SMA-1 (>30–60d) and SMA-2 (>60–90d)

N023 · Keep that split in one short line: a term loan walks zero, one, two, while cash credit skips straight to one.

> N: Memory Hook 1 — "Term loan walks zero, one, two; cash credit skips straight to one"

## Part 2 — Out-of-Order Cash Credit, Borrower-Wise Rule, and Upgradation

N024 · Now Faizan opens the Cash Credit file of Panchganga Textiles: its balance sits below the sanctioned limit, yet Omkar notices hardly any sales money entered the account over the past ninety days.

> S: Faizan pointing at Panchganga Textiles CC ledger

N025 · Under the out-of-order rule, a Cash Credit or Overdraft turns Non-Performing if any of three tests holds for ninety days: balance stays continuously above limit or drawing power, no credits arrive for ninety days, or credits fail to cover interest debited in those ninety days.

> C: CC/OD "Out of Order" (Any 1 of 3 → NPA) | 1. Balance > Limit/DP continuously for 90 days · 2. No credits continuously for 90 days · 3. Credits < Interest debited in previous 90 days

N026 · Add two quick companion rules for other loans: bills purchased or discounted turn NPA after ninety days overdue, and agricultural loans follow crop seasons — two crop seasons overdue for short-duration crops, and one crop season overdue for long-duration crops exceeding one year.

> C: Other NPA Triggers | Bills: >90 days overdue · Agriculture: 2 crop seasons (short duration) / 1 crop season (long duration >1 yr) · Credit cards: >90 days from due date

N027 · Quick desk check: a Cash Credit account stays below its drawing power, but the borrower deposits only forty thousand rupees over ninety days while interest debited was one lakh rupees — is it Standard or NPA?

> B: Check 1 · H: 5 s

N028 · It is NPA — because credits during the previous ninety days did not cover the interest debited, making the account out of order.

> G: Confirmed — Out of order → NPA

N029 · Now Omkar spots something that makes him sit up straight: Radhanagari Forgings has a Term Loan that crossed ninety days overdue, while its Cash Credit account at Bhima Bank is completely regular.

> S: Omkar comparing two folders for the same borrower

N030 · Under Reserve Bank norms, asset classification is strictly borrower-wise and never facility-wise: if one facility of a borrower turns NPA, every single loan and investment of that borrower in the bank turns NPA together.

> C: Borrower-Wise Rule & Upgradation | 1. Borrower-wise (not facility-wise): all facilities turn NPA together · 2. Upgradation: ONLY after 100% of entire arrears (principal + interest) across ALL facilities are paid

N031 · Now watch the first major exam trap: suppose tomorrow morning the borrower walks in and pays one overdue instalment to bring the oldest unpaid due under ninety days — does that upgrade the account back to Standard?

> B: Trap Check — Paying 1 EMI does NOT upgrade an NPA

N032 · No — once an account is classified as NPA, it can be upgraded to Standard only when the borrower clears the entire arrears of interest and principal across all credit facilities with the bank.

> G: Highlight "Entire Arrears Across All Facilities"

N033 · And the moment an account turns NPA, income recognition switches from accrual to cash basis: the bank stops booking unpaid interest as profit and immediately reverses any unrealized interest it had earlier credited to the income account.

> C: Income Recognition on NPA | Standard: Accrual basis · NPA: Cash / actual receipt basis · Unrealized past interest must be reversed from P&L

N034 · Hold that pair in one line: one loan slips and every loan slips; clear every rupee of arrears to walk back to Standard.

> N: Memory Hook 2 — "One loan slips, every loan slips; clear every rupee to walk back"

## Part 3 — Standard Assets, NPA Classes by Age, and Provisioning

N035 · Before counting the four bad files on Vaishali's desk, note that even healthy Standard loans carry a small general provision on funded outstandings.

> C: Standard Asset Provisioning Rates | Farm, Individual Housing, Small & Micro (SME): 0.25% · CRE – Residential Housing: 0.75% · Commercial Real Estate (CRE): 1.00% · All Others (incl. Medium Enterprises): 0.40%

N036 · Standard farm credit, individual housing loans, and Small and Micro Enterprises attract zero point two five per cent; Commercial Real Estate Residential Housing attracts zero point seven five per cent; Commercial Real Estate attracts one point zero zero per cent; and all other standard advances — including Medium Enterprises — attract zero point four zero per cent.

> G: Highlight 0.25% · 0.40% · 0.75% · 1.00%

N037 · Now step into the NPA provisioning ladder, which climbs strictly by how long the account stays bad and how much realisable tangible security backs it.

> C: NPA Categories by Age | Substandard: NPA ≤ 12 months · Doubtful: Remained Substandard > 12 months (D1: up to 1 yr · D2: 1 to 3 yrs · D3: > 3 yrs) · Loss: Uncollectible / security < 10%

N038 · For the first twelve months after turning NPA, a loan is a Substandard asset.

> B: Stage 1 — Substandard (≤ 12 months as NPA)

N039 · A secured Substandard loan requires fifteen per cent provision on total outstanding, with no deduction for security or ECGC cover at the Substandard stage.

> C: Substandard Provision Rates | Secured: 15% on total O/S · Unsecured ab initio (security ≤ 10%): 25% · Unsecured Infrastructure (with escrow & first claim): 20%

N040 · If the loan was unsecured from the start — meaning realisable security was not more than ten per cent ab initio — it attracts an extra ten per cent, making twenty-five per cent total, or twenty per cent for unsecured infrastructure loans backed by an escrow account with first legal claim on cash flows.

> G: Highlight 15% secured · 25% unsecured · 20% infra escrow

N041 · Once an account stays Substandard for twelve months, it steps into the Doubtful category, where every rupee is split cleanly into two buckets: secured and unsecured.

> C: Doubtful Provision Rates | Unsecured Shortfall: ALWAYS 100% · Secured Portion: D1 (up to 1 yr) = 25% · D2 (1 to 3 yrs) = 40% · D3 (> 3 yrs) = 100%

N042 · On the unsecured shortfall — the balance not covered by realisable tangible security — the bank must provide one hundred per cent immediately in every single Doubtful bucket.

> B: Unsecured Doubtful = ALWAYS 100%

N043 · On the secured portion, the rate steps up with age: twenty-five per cent in Doubtful-one for up to one year, forty per cent in Doubtful-two for one to three years, and one hundred per cent in Doubtful-three beyond three years.

> G: Highlight D1 25% · D2 40% · D3 100% (secured only)

N044 · Watch the second classic exam trap: in Doubtful-two, forty per cent applies strictly to the secured portion — never to the full loan balance, because the unsecured portion takes one hundred per cent.

> B: Trap Check — 40% applies ONLY to the secured portion

N045 · And if the bank, its auditors, or Reserve Bank inspectors identify a loan as uncollectible — a Loss asset — it must be written off or provided at one hundred per cent.

> C: Security Erosion Shortcuts (Straight Downgrade) | Realisable security < 50% of last assessed value → Straight to Doubtful · Realisable security < 10% of outstanding → Ignore security, straight to Loss (100%)

N046 · Add two sharp security-erosion shortcuts straight from the Reserve Bank directions: if realisable security falls below fifty per cent of the value last assessed by the bank or Reserve Bank, the NPA moves straight to Doubtful without waiting twelve months.

> G: Highlight < 50% → Straight to Doubtful

N047 · And if realisable security falls below ten per cent of the loan outstanding, the security is ignored altogether and the account moves straight to Loss with one hundred per cent provision.

> G: Highlight < 10% → Straight to Loss (100%)

N048 · Hold the whole ladder in one line: fifteen, twenty-five, forty, hundred — and unsecured doubtful is always hundred.

> N: Memory Hook 3 — "Fifteen, twenty-five, forty, hundred — and unsecured doubtful is always hundred"

N049 · Now let us compute tonight's closing provision for all four red-tagged files on Vaishali's desk on your basic calculator.

> C: Teacher Sum — Vaishali's 4 Closing Files | File 1: Substandard Secured ₹100L · File 2: Substandard Unsecured ₹40L · File 3: Doubtful-2 ₹100L (Security ₹60L) · File 4: Loss ₹20L

N050 · File one is a secured Substandard loan of one hundred lakh rupees: press one hundred, multiply by fifteen, divide by one hundred, equals fifteen lakh rupees.

> B: File 1 (Substandard Secured): 100 × 15 ÷ 100 = ₹15 lakh

N051 · File two is an unsecured Substandard loan of forty lakh rupees: press forty, multiply by twenty-five, divide by one hundred, equals ten lakh rupees.

> B: File 2 (Substandard Unsecured): 40 × 25 ÷ 100 = ₹10 lakh

N052 · File three is Doubtful-two for one hundred lakh rupees with sixty lakh security: sixty times forty divided by one hundred is twenty-four lakh on the secured part, plus one hundred minus sixty equals forty lakh at one hundred per cent, totalling sixty-four lakh rupees.

> B: File 3 (D2): Secured 60 × 40 ÷ 100 = 24L + Unsecured (100−60) × 100% = 40L → ₹64 lakh

N053 · File four is a Loss asset of twenty lakh rupees: at one hundred per cent, that is twenty lakh rupees; now add all four files — fifteen plus ten plus sixty-four plus twenty equals one hundred and nine lakh rupees hitting branch profit tonight.

> B: File 4 (Loss): ₹20L · Total = 15 + 10 + 64 + 20 = ₹109 lakh (Check: Gross NPA 260L; secured relief 85 + 30 + 36 = 151L; 260 − 151 = 109L)

N054 · Check that total a second way: total gross NPA across the four files is two hundred and sixty lakh rupees, minus the unprovided balance of eighty-five lakh on file one, thirty lakh on file two, and thirty-six lakh on file three — total relief one hundred and fifty-one lakh — leaving exactly one hundred and nine lakh rupees.

> G: Double-checked total provision = ₹109 lakh

N055 · Now your turn on the basic calculator: a Doubtful-two loan has an outstanding balance of eighty lakh rupees and realisable security of fifty lakh rupees — what is the total provision required?

> C: Learner Sum — D2 Provisioning | Balance: ₹80L · Category: Doubtful-2 (1–3 yrs) · Realisable Security: ₹50L · Find total provision · H: 10 s

N056 · Let us check both pieces: secured part is fifty times forty divided by one hundred equals twenty lakh rupees; unsecured shortfall is eighty minus fifty equals thirty lakh rupees at one hundred per cent, or thirty lakh; twenty plus thirty equals fifty lakh rupees total provision.

> B: 50 × 40 ÷ 100 = 20L + 30 × 100% = 30L → ₹50 lakh (Check: 80 − 30 unprovided secured = 50L)

## Part 4 — ECGC and CGTMSE Cover, Plus the PCR Reality Check

N057 · Now Omkar pulls out an export loan in Doubtful-one backed by an Export Credit Guarantee Corporation, or ECGC, guarantee, and asks whether to apply the fifty per cent cover to the full loan balance.

> S: Omkar holding ECGC guarantee policy beside Vaishali

N058 · Pause on the third major exam trap: under Reserve Bank rules for ECGC and CGTMSE guaranteed Doubtful loans, you never apply the guarantee percentage to the whole loan balance.

> C: ECGC / CGTMSE Waterfall (Doubtful Assets) | Step 1: Balance − Realisable Security = Unsecured Balance · Step 2: Unsecured × Cover % = Guaranteed (0% provision) · Step 3: Net Unsecured × 100% + Security × Secured Rate

N059 · First deduct the realisable value of tangible security from the outstanding balance to find the unsecured shortfall; only then apply the ECGC or CGTMSE cover percentage to that unsecured shortfall.

> G: Deduct Security FIRST, then apply Cover % to Unsecured Shortfall

N060 · Let us work one Doubtful-one ECGC sum together: outstanding balance is one hundred lakh rupees, realisable security is forty lakh rupees, and ECGC cover is fifty per cent.

> C: Teacher Sum — D1 with 50% ECGC | O/S: ₹100L · Security: ₹40L · D1 (25% secured) · ECGC: 50%

N061 · One hundred minus forty leaves sixty lakh unsecured; fifty per cent ECGC covers thirty lakh at zero provision, leaving thirty lakh net uncovered; forty lakh security at twenty-five per cent is ten lakh, plus thirty lakh uncovered equals forty lakh rupees total.

> B: 100 − 40 = 60L · 60 × 50% = 30L (ECGC) · Net Unsecured = 30L · Provision = (40 × 25%) + 30 = 10 + 30 = ₹40 lakh (Check: 40 + 30 + 30 = 100L)

N062 · Keep that waterfall in one clean line: security off first, cover on the shortfall, hundred on what remains.

> N: Memory Hook 4 — "Security off first, cover on the shortfall, hundred on what remains"

N063 · Notice one detail on CGTMSE: if a question gives a cap such as seventy-five per cent of outstanding, seventy-five per cent of unsecured, or a rupee ceiling, whichever is least, apply the same security-first order and deduct the lowest eligible cover from the unsecured balance.

> N: CGTMSE uses the exact same security-first order

N064 · Now try one ECGC sum yourself on your calculator.

> C: Learner Sum — D2 with 50% ECGC | O/S: ₹60L · Security: ₹20L · Category: Doubtful-2 (40% secured) · ECGC Cover: 50% · Find total provision

N065 · A Doubtful-two loan has sixty lakh rupees outstanding, twenty lakh rupees of realisable security, and fifty per cent ECGC cover — what is the total provision?

> B: Learner ECGC Prompt · H: 10 s

N066 · Check each step: sixty minus twenty leaves forty lakh rupees unsecured; fifty per cent ECGC cover takes off twenty lakh, leaving twenty lakh net uncovered; secured provision is twenty times forty divided by one hundred equals eight lakh, plus twenty lakh net uncovered equals twenty-eight lakh rupees total provision.

> B: 60 − 20 = 40L · 50% ECGC = 20L · Net Unsecured = 20L · Provision = (20 × 40%) + 20 = 8 + 20 = ₹28 lakh (Check: 20 + 20 + 20 = 60L)

N067 · Before we leave Kolhapur, clear up one outdated claim that still floats around old exam notes about the Provisioning Coverage Ratio, or PCR.

> C: Provisioning Coverage Ratio (PCR) | Formula: Provisions ÷ Gross NPAs · Today's RBI Rule: NO regulatory minimum PCR (left to bank discretion) · Historical Context: 70% was a one-time requirement as on 30 Sep 2010

N068 · PCR is the ratio of provisions to Gross NPAs, showing how much cushion a bank holds against bad loans.

> G: PCR = Provisions / Gross NPAs

N069 · Older notes still call seventy per cent a mandatory Reserve Bank rule today, so verify the live text: the Reserve Bank explicitly states that it has not prescribed any regulatory minimum PCR today and leaves the level to each bank's discretion.

> B: Live RBI Rule — No mandatory minimum PCR today

N070 · Seventy per cent was a one-time historical benchmark measured against Gross NPAs as on the thirtieth of September two thousand and ten, with any surplus parked in a countercyclical provisioning buffer.

> G: 70% was historical Sep 2010 benchmark only

## Part 5 — Case Study: Purna Commercial Bank, Akola

N071 · Step into a fresh five-question exam case at Purna Commercial Bank's Akola branch, where Branch Manager Shrikant and Credit Officer Supriya are closing the books on the thirty-first of March.

> S: Purna Commercial Bank, Akola · Shrikant and Supriya reviewing borrower files

N072 · A corporate borrower, Vidarbha Cotton Spinning Private Limited, run by Gajanan, holds two facilities: a Term Loan of eighty lakh rupees that turned NPA eighteen months ago, backed by fifty lakh rupees of realisable security and fifty per cent ECGC cover, plus a regular Cash Credit limit of twenty lakh rupees.

> C: Akola Case Data | Borrower: Vidarbha Cotton Spinning Pvt Ltd · Term Loan: ₹80L (NPA 18 months → D1; Security ₹50L; ECGC 50%) · Cash Credit: ₹20L (regular) · Separate ₹50L NPA: Security dropped to ₹4L

N073 · On the same desk sits a separate fifty lakh rupee NPA whose latest valuation shows realisable security has dropped to four lakh rupees.

> G: Highlight both borrower profiles on card

N074 · Question one: what is the asset classification of both the Term Loan and the regular Cash Credit account of Vidarbha Cotton Spinning tonight?

> B: Case Q1 · H: 5 s

N075 · Both accounts are Doubtful-one — eighteen months as NPA means twelve months in Substandard plus six months in Doubtful, and because classification is borrower-wise, the regular Cash Credit turns Doubtful-one alongside the Term Loan.

> G: Confirmed — Both Doubtful-1 (borrower-wise)

N076 · Question two: on the eighty lakh rupee Term Loan, what is the unsecured balance and how much ECGC cover is deducted before computing provision?

> B: Case Q2 · H: 7 s

N077 · Deduct fifty lakh security first from eighty lakh to get thirty lakh rupees unsecured, then take fifty per cent of thirty lakh to get fifteen lakh rupees of ECGC cover, leaving fifteen lakh rupees net uncovered.

> B: 80 − 50 = 30L unsecured · 50% × 30 = 15L ECGC · Net unsecured = 15L

N078 · Question three: what is the total provision required on the eighty lakh rupee Term Loan?

> B: Case Q3 · H: 7 s

N079 · Secured provision in Doubtful-one is fifty times twenty-five divided by one hundred equals twelve point five zero lakh rupees, plus fifteen lakh net uncovered at one hundred per cent equals twenty-seven point five zero lakh rupees.

> B: (50 × 25%) + 15 = 12.50 + 15 = ₹27.50 lakh

N080 · Question four: if Gajanan deposits six months' worth of overdue instalments tomorrow, can Shrikant upgrade the accounts back to Standard?

> B: Case Q4 · H: 5 s

N081 · No — upgradation to Standard requires full payment of entire arrears of interest and principal across all facilities of the borrower.

> G: Confirmed — Full arrears across all facilities required

N082 · Question five: on the separate fifty lakh rupee NPA whose realisable security fell to four lakh rupees, what is its asset category and required provision?

> B: Case Q5 · H: 7 s

N083 · Four lakh is eight per cent of fifty lakh — below the ten per cent threshold — so security is ignored and the loan moves straight to Loss asset with one hundred per cent provision, or fifty lakh rupees.

> B: 4 ÷ 50 = 8% (< 10%) → Loss asset · Provision = ₹50 lakh (100%)

## Part 6 — Quick-Fire Check, Closing Recall, and Homework

N084 · Five quick-fire checks: how many crop seasons trigger NPA for a short-duration crop, what is the standard Commercial Real Estate rate, what is the unsecured infrastructure substandard rate, what class applies when security falls below fifty per cent of assessed value, and is seventy per cent PCR mandatory today?

> C: Quick-Fire Round (5 Checks) | 1. Short-duration crop NPA? · 2. Standard CRE rate? · 3. Unsecured infra Substandard rate? · 4. Security <50% of assessed value? · 5. Is 70% PCR mandatory today? · H: 10 s

N085 · Check your five answers: two crop seasons; one point zero zero per cent; twenty per cent; straightaway Doubtful; and no — RBI prescribes no regulatory minimum PCR today, as seventy per cent was a one-time September two thousand and ten benchmark.

> C: Quick-Fire Answers | 1. 2 crop seasons · 2. 1.00% · 3. 20% · 4. Doubtful · 5. No (2010 historical benchmark only)

N086 · Before Vaishali switches off the Kolhapur branch lights, recall four core rules in your own words: SMA buckets and why cash credit skips SMA-zero, borrower-wise classification and full-arrears upgradation, the fifteen-twenty-five-forty-hundred provisioning ladder with hundred per cent on unsecured doubtful, and security off first before ECGC or CGTMSE cover.

> C: Four-Point Closing Recall | 1. SMA-0/1/2 (CC/OD skips SMA-0) · 2. Borrower-wise + 100% arrears to upgrade · 3. 15/25/40/100 + 100% unsecured Doubtful · 4. Security off first, then ECGC/CGTMSE · H: 8 s

N087 · Carry one sharp question into our next class: what if a borrower is not just unlucky in business — what if they have the money to pay and deliberately siphon funds away, or refuse to let bank auditors inspect the factory?

> C: Homework for Class C26 | "What if a borrower isn't just unlucky in business — what if they have the money to pay and deliberately siphon funds away, or refuse to let bank auditors inspect the factory?" · H: 5 s

N088 · Close the thirty-first of March closing register for tonight, and next time we step into wilful defaulters and recovery tools.

> S: Vaishali switching off desk lamp in Kolhapur; fade-out
