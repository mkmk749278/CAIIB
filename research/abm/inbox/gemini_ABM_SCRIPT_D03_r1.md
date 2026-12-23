# D03 · "Audit Where the Risk Lives: Risk-Based Internal Audit, Concurrent Audit, and Supervisory Returns" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md (incl. Pace, 23 Dec) + model_script_B05.md + model_script_A02.md + story_D.md + D_status.md + gemini_ABM_PLAN_D_r1.md §D03

- Plan: gemini_ABM_PLAN_D_r1.md §D03 + D_status.md (wins over plan: 12 May 2027 is a Wednesday, and the audited-return sum explicitly states which Saturdays count) + gemini_ABM_DEPTH_BD_r1.md + bank.csv D2.1 and D2.2 rows. Course order: D02 → D03 → D04.

- Syllabus: D2.1 (Risk-Based Internal Audit — concept, Board vs ACB governance, 3×3 risk matrix & Cell C 100% transaction testing, independence & non-outsourcing rule, Head of Internal Audit tenure, reporting, appraisal, quarterly private ACB meeting; Concurrent Audit — early warning purpose, scope & CPC coverage, Board Director partner conflict, cancellation reporting to ACB/RBI/ICAI, 5-year bank / 3-year branch / 70-year age caps, fraud reporting excluding involved Branch Manager; CAMELS 'S' in India vs US), D2.2 (Supervisory Returns — CIMS online-only rule, maker-checker via Super User Credential, CRILC ₹5 crore monthly, FINCON quarterly, default deadline ladder from 5 working days Audited to 21 days Qtr/HY/Yearly, key exceptions).

- Facts & Proof: from_gemini_ABM_SCRIPT_D03_r1_part2.md, all rules opened fresh on 23 Dec 2026 in official RBI texts: Master Directions 13640 (Internal Audit Function, 2026), 13644 (Concurrent Audit, 2026), 13638 (Supervisory Returns, 2026), and RBI HLSC Report ID=663 (2012) for CAMELS. Sums verified twice by independent methods with basic 8-function exam calculator steps.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module D · Risk-Based Internal Audit, Concurrent Audit & Supervisory Returns (RBI Master Directions 13640, 13644 & 13638 of 2026 · in force to 31 Dec 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Teesta Bank, head office in Siliguri (private commercial bank, listed, illustrative). Sunanda (Chief Compliance Officer, calm, exact), Tenzin (two months in Compliance after nine years in branches; asks learner questions), and Zubin (Internal Auditor; finds things, never fixes them). Five-question case near the end uses fresh faces at Mandovi Bank in Panaji: Abhijit (Managing Director), Deepika (Head of Internal Audit), and Gaurang (Concurrent Auditor). All names and situations illustrative.

- Confusion points (spoon-fed): (a) RBIA is an audit of risk management and internal controls, not an audit of risk itself (N012–N016); (b) Internal Audit function can never be outsourced, though individual contractual experts may be hired if regular IAD staff own the report (N042–N045); (c) External concurrent auditor tenure is max 5 continuous years with the bank and max 3 continuous years at one branch, while retired staff concurrent auditor age cap is 70 years (N056–N061); (d) Fraud found in concurrent audit is reported to HO IAD, CVO, and Branch Manager only if the Branch Manager is not involved (N063–N065); (e) Return deadlines are 5 working days (Audited), next Wednesday (Weekly), 7 days (Fortnightly), 15 days (Monthly), and 21 days (Quarterly/HY/Yearly), and 12 May 2027 is a Wednesday where Saturday rules must be stated explicitly (N073–N087).

- Memory hooks (4, all original to this lesson): (1) "Audit the guard, not the robber" — RBIA audits risk management, not risk itself (N013); (2) "Five with the bank, three at one branch, seventy for retired hands" — concurrent audit caps (N060); (3) "Seven, fifteen, twenty-one — and five working days after the auditor signs" — the return ladder (N079); (4) "Hire a specialist hand, never sell the audit chair" — outsourcing boundary (N044).

- Holds: single-item checks 5 s; two-part checks 7 s; sums 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, RBIA, ACB, HIA, CPC, CVO, ICAI, CIMS, CRILC, FINCON, CAMELS); every short form expanded on first spoken use. All numbers and years in words (zero spoken digits).

- Not in this video: public financial disclosures, Pillar Three and SEBI listing disclosures (taught next class, D04).

- Length: ~4,200 spoken words, ~122 lines, ~32 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_D03_r1_part2.md) accompanies this script with script_check.py PASS output, verified Facts table with verbatim quotes, bank.csv coverage table, double-checked sums, and Blind Listening Pass log.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Teesta Bank Branch Audit Schedule · Three by Three RBIA Risk Matrix · HIA Reporting & Appraisal Ladder · Concurrent Audit Rules Card · RBI Supervisory Return Deadline Ladder.

## Warm-up

N001 · Good morning from Siliguri, where Teesta Bank's yearly audit wall chart is pinned across the glass wall.

> S Siliguri HO glass wall · C Title: D03 · RBIA, Concurrent Audit & Supervisory Returns · RBI Directions 2026 · May/June 2027

N002 · Before we pick up Zubin's red marker, let us settle the question we left on your desk last time.

> N Homework link from D02

N003 · If the Chief Compliance Officer cannot audit the bank's own compliance and operations, who independently audits even the Risk Management and Compliance departments?

> C D02 Homework Question · H: 5 s

N004 · That job belongs to the Internal Audit Department, led by the Head of Internal Audit, working through Risk-Based Internal Audit.

> B Answer appears: Internal Audit Department (HIA) via RBIA

N005 · Now walk into Sunanda's room at Teesta Bank, where Zubin has just pinned up the old branch audit calendar.

> S Sunanda's desk, Teesta Bank Siliguri · Zubin holds a red marker

N006 · Tenzin squints at the chart and notices something odd right away.

> S Tenzin points at two rows on the chart

N007 · Teesta Bank's biggest, busiest city branch, which has weak file checks and frequent cash slips, is audited only once every eighteen months.

> C Row 1: Big careless city branch → audited every 18 months

N008 · Meanwhile, a quiet, careful rural branch with clean registers gets a full audit team every single year.

> C Row 2: Quiet careful rural branch → audited every 12 months

N009 · Tenzin asks whether every branch deserves equal rotation, and Zubin taps the board with his red marker to turn that schedule round.

> M Two bubbles: "Equal rotation for all" vs "Audit where risk is highest"

N010 · Today we follow Zubin and Sunanda through four connected pieces: Risk-Based Internal Audit, the Head of Internal Audit, Concurrent Audit, and the supervisory returns ladder to RBI.

> C 4-part roadmap: 1 RBIA & 3×3 Matrix · 2 HIA & Outsourcing · 3 Concurrent Audit · 4 RBI Returns Ladder

## Chapter 1 · Why Audit Goes Where Risk Is, and the Three by Three Matrix

N011 · Under the Reserve Bank of India's Internal Audit Function Directions of two thousand and twenty-six, banks cannot run internal audit like a blind train timetable.

> C RBI Master Direction: Internal Audit Function Directions, 2026

N012 · First, let us clear up a phrase that trips up many officers in the exam hall.

> N Concept check

N013 · Risk-Based Internal Audit, or RBIA, is not an audit of risk itself; it is an audit of how well the bank manages risk and runs its internal controls.

> B Hook: "Audit the guard, not the robber" · RBIA = audit of risk management & internal controls

N014 · Its primary job is to give reasonable assurance to the Board and senior management that the bank's risk management and control framework actually works.

> N Primary focus: reasonable assurance to Board & senior management

N015 · Why must the Internal Audit Department stay separate from daily banking work?

> S Tenzin asks from his chair

N016 · Because if an auditor approves a loan or posts an accounting entry today, he cannot honestly judge his own work tomorrow.

> B Rule: IAD independent · no accounting or operational duties

N017 · For the same reason, internal audit staff pay can never be linked to the financial performance of the business lines they audit.

> C Pay rule: IAD remuneration never linked to audited business lines

N018 · And RBIA spares no department: it even audits the Risk Management Department itself, because a risk team can also miss blind spots.

> B RBIA audits every activity — including Risk Management itself

N019 · Sunanda tells Tenzin to pause and test what we just heard on Teesta Bank's floor.

> S Desk check

N020 · Suppose a branch manager suggests giving Zubin's audit team a bonus whenever the Siliguri zone hits its loan target, and asks if RBIA means auditing risk itself. What are the two errors here?

> C Quick Check 1 (2 parts) · H: 7 s

N021 · First, internal audit pay can never be tied to business performance; second, RBIA is an audit of risk management and controls, not an audit of risk itself.

> B Answers revealed cleanly

N022 · Next, look at who owns the RBIA blueprint at the top of Teesta Bank.

> N Governance of RBIA

N023 · The Board of Directors approves four pillars: the RBIA policy, the risk assessment methodology, the Annual Audit Plan, and the policy for engaging the bank's own retired staff in specialised areas.

> C Board approves: 1 RBIA Policy · 2 Risk Assessment Methodology · 3 Annual Audit Plan · 4 Retired Staff Policy (max 3 yrs)

N024 · That retired staff engagement in specialised areas where internal skills are missing is capped at a maximum tenure of three years.

> G Glow: Retired staff in specialised IA → max 3 years

N025 · To save Board time, the Board may delegate two of those four items — the risk assessment methodology and the Annual Audit Plan — to the Audit Committee of the Board, or ACB.

> B Board may delegate Methodology & Annual Audit Plan → ACB

N026 · Now consider how often Zubin's team must re-score the risk of Teesta Bank's branches.

> N Frequency rule

N027 · The risk assessment must be done at least once a year and updated whenever conditions shift, and the policy must set a ceiling so even low-risk branches never stay unaudited forever.

> C Risk assessment: at least annually · max interval ceiling even for low-risk branches

N028 · Now Zubin wipes the glass wall and draws the three by three RBIA risk matrix from just two plain questions.

> S Zubin draws 3×3 grid on glass wall

N029 · Question one runs down the left side: Inherent Business Risk, meaning how much trouble a branch's volume and products can carry — High, Medium, or Low.

> M Rows: Inherent Business Risk (High / Medium / Low)

N030 · Question two runs across the top: Control Risk, meaning how weak the branch's own checks are — Low, Medium, or High.

> M Columns: Control Risk (Low / Medium / High)

N031 · Put those two answers together and nine cells appear, lettered A through I.

> C 3×3 Matrix drawn: Row 1 (A High, B Very High, C Extremely High) · Row 2 (D Medium, E High, F Very High) · Row 3 (G Low, H Medium, I High)

N032 · In the top right corner sits Cell C, where High Inherent Business Risk meets High Control Risk — that is our big careless city branch.

> G Cell C lights red: High Inherent + High Control = Extremely High Risk

N033 · Cell C is rated Extremely High Risk, so it gets immediate audit attention, maximum audit resources, ongoing top management monitoring, and one hundred per cent transaction testing.

> B Cell C actions: immediate attention · max resources · top mgmt monitoring · 100% transaction testing

N034 · What about its two neighbours, Cell B and Cell F, which are rated Very High Risk?

> S Tenzin points to Cells B and F

N035 · If either Cell B or Cell F shows an increasing risk trend, Zubin treats it just like Cell C, including considering one hundred per cent transaction testing.

> G Trend rule: Cell B or F with increasing trend → treat like Cell C

N036 · Before we leave the matrix, check two quick points that come straight from past exam papers.

> N Quick check

N037 · Which cell of the RBIA matrix mandates one hundred per cent transaction testing, and at what minimum frequency must the bank conduct its risk assessment?

> C Quick Check 2 · H: 5 s

N038 · Cell C — High Inherent Risk paired with High Control Risk — mandates one hundred per cent transaction testing, and risk assessment happens at least once every year.

> B Answer: Cell C (100% testing) · At least annually

N039 · One short supervisory note belongs right here because exams love mixing two countries' letters in the CAMELS rating framework.

> C Supervisory side-note: CAMELS (RBI HLSC Report, 2012)

N040 · In India's RBI supervisory rating for domestic banks, CAMELS stands for Capital Adequacy, Asset Quality, Management, Earnings, Liquidity, and Systems and Controls.

> B India CAMELS: S = Systems and Controls (Foreign banks: CALCS)

N041 · Internationally in the United States, that same final letter S stands for Sensitivity to Market Risk — so always check whether the question asks for India or the international model.

> G Exam distinction: India S = Systems & Controls · US/Global S = Sensitivity to Market Risk

## Chapter 2 · The Head of Internal Audit and the Outsourcing Line

N042 · Now Tenzin asks a blunt question: Teesta Bank's IT team is short of cybersecurity hands, so why not outsource the whole Internal Audit Department to a big firm?

> S Tenzin asks at Sunanda's desk

N043 · Sunanda shakes her head immediately, because RBI draws a hard line right there.

> B Hard rule: Bank shall NOT outsource the Internal Audit Function

N044 · A bank can never outsource its Internal Audit Function; you may hire individual contractual experts for missing skills, never sell the audit chair itself.

> C Hook: "Hire a specialist hand, never sell the audit chair"

N045 · Even when an outside expert or retired officer is brought in under close supervision, the ownership of every audit report always stays with regular internal audit staff.

> B Report ownership always rests with regular IAD staff · supervisors get full access

N046 · Now let us look at the person sitting in that audit chair: the Head of Internal Audit, or HIA.

> C Head of Internal Audit (HIA) — Independence & Tenure

N047 · Why does RBI forbid the Head of Internal Audit from carrying any business targets or reporting to a business vertical?

> N Why before what

N048 · Because an auditor chasing deposit or loan targets cannot stay fearless when a big branch cuts corners.

> B HIA: no reporting to business verticals · no business targets

N049 · To give the HIA room to stand firm, RBI prescribes a minimum tenure of preferably three years, except in banks that run a dedicated career internal auditor cadre.

> G HIA Tenure: preferably minimum 3 years

N050 · Now trace the HIA's reporting and appraisal ladder carefully, because it mirrors what we learnt for the Chief Compliance Officer.

> M HIA Reporting & Appraisal Ladder

N051 · In an Indian bank, the HIA reports directly either to the Audit Committee of the Board, or to the Managing Director and Chief Executive Officer, or to a Whole-Time Director.

> C Direct reporting: ACB, or MD & CEO, or WTD (Foreign bank branches → Controlling/HO IA)

N052 · Whenever the MD and CEO or a Whole-Time Director is the reporting authority, two safeguards kick in automatically so management cannot silence the auditor.

> N Safeguard trigger

N053 · First, for the HIA's annual appraisal, the ACB is the reviewing authority and the full Board is the accepting authority.

> B Appraisal ladder: MD/WTD reports → ACB reviews → Board accepts

N054 · Second, the ACB must meet the HIA at least once every quarter without senior management present, including without the MD and CEO or Whole-Time Director.

> G Private meeting: ACB meets HIA at least once a quarter without senior management

N055 · Test yourself before we move to concurrent audit: what is the recommended minimum tenure for a Head of Internal Audit in a bank without career auditors, and if the bank hires a contractual specialist, who owns the final audit report?

> C Quick Check 3 · H: 7 s

N056 · The recommended minimum tenure is preferably three years, and the ownership of every audit report always stays with regular internal audit staff.

> B Preferably min 3 yrs · Report ownership stays with regular IAD staff

## Chapter 3 · Concurrent Audit — Catching Trouble While the Ink Is Wet

N057 · RBIA checks a branch on a planned cycle, maybe once a year — so Tenzin asks what stops a bad voucher or fake loan from bleeding the bank for ten months before Zubin arrives.

> S Tenzin asks about real-time leaks

N058 · That is why RBI's Concurrent Audit Directions of two thousand and twenty-six exist: concurrent audit shortens the gap between a transaction and its independent check, acting as an early warning system.

> C RBI Concurrent Audit Directions, 2026 · Early warning & preventive vigilance

N059 · The Audit Committee of the Board approves the detailed scope of concurrent audit and reviews its effectiveness and auditor performance once every year.

> B ACB approves scope · Annual review of effectiveness & performance

N060 · The Head of Internal Audit decides which branches are covered with prior ACB approval, and must cover risk-sensitive areas plus every Centralised Processing Centre, or CPC.

> C Coverage: risk-sensitive branches + ALL CPCs · 14 minimum areas on card (cash, loans, KYC/AML, forex, treasury, SWIFT, housekeeping, conduct)

N061 · Those fourteen minimum areas on your screen share one theme: places where big money moves fast or quiet parking accounts can hide mistakes.

> N Summary of 14 minimum areas

N062 · Who can Teesta Bank appoint as a concurrent auditor? Three choices: its own experienced independent staff, an external audit firm, or its own retired officers.

> C Who: Own independent staff · External firm (Proprietorship/Partnership/LLP) · Own retired staff

N063 · One strict conflict rule blocks favouritism: if any partner of a chartered accountant firm sits as a Director on the bank's Board, no partner of that firm can be a concurrent auditor in that bank.

> G Conflict rule: Any partner on bank's Board → entire CA firm barred

N064 · And if an external concurrent auditor commits a serious omission or lapse, the bank gives a reasonable hearing, cancels the appointment, and reports it to three bodies: the ACB, RBI, and ICAI, the Institute of Chartered Accountants of India.

> B Serious lapse → hearing → cancel → report to ACB, RBI, and ICAI

N065 · Now watch the three numbers that exams mix up every single cycle — hold them together in one line: five with the bank, three at one branch, seventy for retired hands.

> C Hook: "Five with the bank, three at one branch, seventy for retired hands"

N066 · An external concurrent auditor's maximum continuous tenure is five years with the bank overall, and three years at any single branch or business unit.

> G External firm caps: max 5 years with bank · max 3 years at one branch

N067 · And if the bank engages its own retired officer as a concurrent auditor, the maximum age limit is seventy years.

> G Retired staff concurrent auditor: max age 70 years

N068 · Finally, trace what happens the moment a concurrent auditor spots trouble at a branch counter.

> S Desk scene: finding a mistake vs finding a fraud

N069 · Minor slips are fixed on the spot, major deficiencies go immediately to Head Office or the Controlling Office, and zone-wise findings go to the ACB every quarter.

> C Minor: on the spot · Major: immediately to HO/CO · Zone-wise to ACB: quarterly

N070 · Careful here on fraud: if the concurrent auditor suspects a fraud, he reports it immediately to Head Office Internal Audit, the Chief Vigilance Officer, and the Branch Manager — unless the Branch Manager is involved.

> G Fraud reporting: HO IAD + CVO + Branch Manager (ONLY if BM not involved)

N071 · Let us run a quick check on the desk: besides risk-sensitive branches, which processing centres must concurrent audit cover, and how often does the Audit Committee of the Board review concurrent audit effectiveness?

> C Quick Check 4 · H: 7 s

N072 · Concurrent audit must cover all Centralised Processing Centres, and the Audit Committee of the Board reviews its effectiveness and auditor performance once every year.

> B All CPCs covered · Annual ACB review

## Chapter 4 · Supervisory Returns to RBI — One Deadline Ladder

N073 · Audit catches mistakes inside Teesta Bank; supervisory returns carry the bank's clean numbers to RBI under the Supervisory Returns Directions of two thousand and twenty-six.

> C RBI Supervisory Returns Directions, 2026

N074 · RBI's online portal for filing returns is CIMS, which stands for Centralised Information Management System.

> B CIMS = Centralised Information Management System

N075 · Every supervisory return must be filed online; hard copies by post or soft copies by email do not count as submitted, unless RBI itself prescribes them or the portal is down as a temporary contingency.

> C Strict online rule · Hard copy / email NOT accepted · Maker-checker via Super User Credential

N076 · Even when an email contingency is allowed during portal downtime, the bank must re-submit the return online as soon as the portal comes back up.

> N Re-submit online once portal restores

N077 · Two named returns show up often in exam questions, so meet both cleanly.

> C Key named returns

N078 · First, CRILC, the Central Repository of Information on Large Credits, is filed monthly for every borrower whose aggregate fund-based and non-fund-based exposure is five crore rupees and above — and a nil return if there are none.

> G CRILC: Monthly · Aggregate exposure ≥ ₹5 crore (fund + non-fund) · NIL if none

N079 · Second, FINCON, the Report on Financial Conglomerates, is filed quarterly by conglomerates where RBI is the principal regulator, with an exception deadline of forty-five days.

> C FINCON: Quarterly · RBI-led Financial Conglomerates · Exception: 45 days

N080 · Now step onto the default return deadline ladder — remember it as one rhythm: seven, fifteen, twenty-one, and five working days after the auditor signs.

> M Return Deadline Ladder: Audited 5 working days · Weekly next Wed · Fortnightly 7d · Monthly 15d · Qtr/HY/Yr 21d

N081 · Start at the top of the ladder: all audited returns must be filed within five working days from the date the statutory auditor signs the report under Section one hundred and thirty-four of the Companies Act, two thousand and thirteen.

> B Audited returns: within 5 working days of signing Auditor's report (Sec 134, Companies Act 2013)

N082 · Weekly returns, anchored to every Friday, are due on or before Wednesday of the following week.

> B Weekly (ref Friday) → on or before following Wednesday

N083 · Fortnightly returns, anchored to the fifteenth of the month, are due within seven days.

> B Fortnightly (ref 15th) → within 7 days

N084 · Monthly returns, anchored to the last day of the month, are due within fifteen days.

> B Monthly (ref month-end) → within 15 days

N085 · And quarterly, half-yearly, and yearly unaudited returns are all due within twenty-one days from the end of the period.

> B Quarterly / Half-yearly / Yearly → within 21 days · Card notes exceptions: RFA 7d, FMR-SCBs 14d, FUA Immediate, FINCON 45d

N086 · Let us work two quick date sums with Tenzin using your basic exam calculator, one step at a time.

> S Tenzin opens his desk calendar and calculator

N087 · Sum one: Teesta Bank's third quarter ends on thirty-first December two thousand and twenty-six. On what date is an unaudited quarterly return due, and on what date is the monthly CRILC return for thirty-first March two thousand and twenty-seven due?

> C Sum 1 · Q3 end: 31 Dec 2026 (+21d) · Monthly CRILC: 31 Mar 2027 (+15d) · H: 10 s

N088 · Take the quarterly return first: thirty-one minus thirty-one leaves zero days in December, plus twenty-one equals twenty-first January two thousand and twenty-seven.

> B Step: 31 − 31 = 0 → 0 + 21 = 21 Jan 2027 (Check: Dec ends 31, 21 days into Jan = 21 Jan)

N089 · Now take the monthly CRILC return for thirty-first March two thousand and twenty-seven: zero days left in March plus fifteen equals fifteenth April two thousand and twenty-seven.

> B Step: 31 − 31 = 0 → 0 + 15 = 15 Apr 2027

N090 · Now watch Sum two carefully, because calendar days and working days behave differently.

> N Sum 2 setup (D_status.md verified date)

N091 · Teesta Bank's statutory auditor signs the audited report on Wednesday, twelfth May two thousand and twenty-seven. At Siliguri head office, Saturdays and Sundays are closed, and there is no public holiday that week. What is the last date to file the audited return?

> C Sum 2 · Signed: Wed 12 May 2027 · 5 working days (Sat & Sun closed, no holidays) · H: 10 s

N092 · Count one working day at a time from Wednesday the twelfth: day one is Thursday thirteen, and day two is Friday fourteen.

> B Running count: 12 + 1 = Thu 13 (Day 1) · + 1 = Fri 14 (Day 2)

N093 · Skip Saturday fifteen and Sunday sixteen because head office is closed; day three is Monday seventeen, day four is Tuesday eighteen, and day five is Wednesday, nineteenth May two thousand and twenty-seven.

> B Skip Sat 15 & Sun 16 · Mon 17 (Day 3) · Tue 18 (Day 4) · Wed 19 May 2027 (Day 5)

N094 · Watch the Saturday trap: fifteenth May two thousand and twenty-seven is the third Saturday of the month, so if a problem explicitly says the office treats first, third, and fifth Saturdays as working days, day five would land one day earlier on Tuesday, eighteenth May.

> G Saturday note: If 3rd Sat (15 May) counts as working → Thu 13, Fri 14, Sat 15, Mon 17, Tue 18 May 2027

## Chapter 5 · Five-Question Case Study — Mandovi Bank, Panaji

N095 · Now leave Siliguri for a fresh exam case: step into Mandovi Bank in Panaji, where five real audit decisions sit on the table.

> S Mandovi Bank, Panaji · Abhijit (MD), Deepika (HIA), Gaurang (Concurrent Auditor)

N096 · Listen to the full scene first, then answer one question at a time.

> C Case facts card builds as spoken

N097 · Mandovi Bank's Board plans to outsource its entire Internal Audit Department to a consulting firm while keeping one clerk to sign the cover sheets; meanwhile, its current Head of Internal Audit, Deepika, reports directly to Managing Director Abhijit.

> C Fact 1: Full IA outsourcing plan · Fact 2: Deepika (HIA) reports to Abhijit (MD)

N098 · On the concurrent audit side, Mandovi Bank wants to hire a chartered accountant firm whose senior partner sits on Mandovi Bank's Board, while its current external concurrent auditor, Gaurang's firm, has finished three continuous years at Panaji Main Branch and wants a fourth year there.

> C Fact 3: CA firm partner on Board · Fact 4: Gaurang's firm asks for year 4 at same branch

N098b · And while closing his branch register, Gaurang discovers a suspected cash fraud in which the Branch Manager appears to be involved.

> C Fact 5: Suspected cash fraud involving Branch Manager

N099 · Question one: can Mandovi Bank outsource its entire Internal Audit Department while keeping one clerk to sign cover sheets?

> C Case Q1 · H: 7 s

N100 · No — RBI strictly prohibits outsourcing the Internal Audit Function; a bank may only hire individual contractual experts for missing skills under close supervision, with report ownership staying with regular internal audit staff.

> B Q1 Answer: Not allowed · Function cannot be outsourced

N101 · Question two: because Deepika reports to Managing Director Abhijit, who must be her reviewing authority, who must be her accepting authority, and how often must the ACB meet her without Abhijit?

> C Case Q2 · H: 7 s

N102 · The Audit Committee of the Board is her reviewing authority, the full Board is her accepting authority, and the ACB must meet Deepika at least once every quarter without senior management.

> B Q2 Answer: ACB reviews · Board accepts · Quarterly private ACB meeting

N103 · Question three: can Mandovi Bank appoint that chartered accountant firm as concurrent auditor when one of its partners sits on the bank's Board?

> C Case Q3 · H: 5 s

N104 · No — if any partner of a chartered accountant firm is a Director on the bank's Board, no partner of that firm can serve as concurrent auditor in the same bank.

> B Q3 Answer: Disqualified due to Board Director partner conflict

N105 · Question four: can Gaurang's external firm take a fourth continuous year as concurrent auditor at Panaji Main Branch?

> C Case Q4 · H: 5 s

N106 · No — an external concurrent auditor can stay at the same branch for at most three continuous years, though it may rotate to another branch of Mandovi Bank within the five-year overall bank limit.

> B Q4 Answer: No at same branch (max 3 yrs) · May rotate within 5-yr bank cap

N107 · Question five: whom must Gaurang report the suspected Branch Manager fraud to immediately?

> C Case Q5 · H: 5 s

N108 · Immediately to the Head Office Internal Audit Department and the Chief Vigilance Officer — and definitely not to the Branch Manager, because the Branch Manager is involved.

> B Q5 Answer: HO IAD + CVO only (exclude involved Branch Manager)

## Chapter 6 · Quick Round and Closing

N109 · Before we wrap up at Siliguri, answer five quick questions from memory — none of them repeated from our checks or the Panaji case.

> C Quick Round: 5 fresh recall items

N110 · One: what is the maximum tenure for engaging a bank's own retired staff in a specialised internal audit area under RBIA?

> C Recall 1 · H: 5 s

N111 · Three years.

> B Max 3 years

N112 · Two: what is the maximum age limit for a retired bank officer engaged as a concurrent auditor?

> C Recall 2 · H: 5 s

N113 · Seventy years.

> B Max 70 years

N114 · Three: if an external concurrent audit firm commits a serious lapse and the bank cancels its appointment after a hearing, which three bodies must be informed?

> C Recall 3 · H: 5 s

N115 · The Audit Committee of the Board, RBI, and ICAI.

> B ACB · RBI · ICAI

N116 · Four: what is the borrower aggregate exposure threshold for filing the monthly CRILC return to RBI?

> C Recall 4 · H: 5 s

N117 · Five crore rupees and above, combining fund-based and non-fund-based exposure.

> B ₹5 crore and above (fund + non-fund)

N118 · Five: in India's RBI CAMELS rating for domestic banks, what does the letter S stand for?

> C Recall 5 · H: 5 s

N119 · Systems and Controls.

> B S = Systems and Controls (India)

N120 · Zubin caps his red marker at Teesta Bank — the careless city branch is now at the top of next month's audit list, where it belonged all along.

> S Siliguri glass wall updated: high-risk branch moved to top

N121 · For your homework before our next class, place the reporting and appraisal rules of the Chief Compliance Officer and the Head of Internal Audit side by side in two columns, and ask yourself this: once internal auditors finish checking the books, what must the bank disclose to the public and stock exchanges?

> C Homework for D04: Compare CCO vs HIA · Preview question on public & stock exchange disclosures · H: 8 s

N122 · Keep your red marker aimed at the riskiest corner of the board, and we will open Teesta Bank's public disclosure file together next time.

> S End card · D03 complete → Next: D04
