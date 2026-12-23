# C29 · "Who Sits in the Chair? The Insolvency Code, Its People, and the 2026 Law" · CLASS EDITION (r1, with cue sheet)

- Status: c1 (23 Dec 2026) · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_B05.md + model_script_A02.md + story_C.md + C_status.md + C9_status.md + gemini_ABM_PLAN_C_r2.md §C29

- Plan: gemini_ABM_PLAN_C_r2.md §C29 + C_status.md + C9_status.md + bank.csv rows C9.1–C9.4. Course order: C28 → C29 → C30.

- Syllabus: C9.1 (Insolvency vs Bankruptcy vs Liquidation; IBC 2016 scope — Corporate Persons Part II, Individuals/Partnerships/Personal Guarantors Part III; Financial Service Providers excluded unless notified; ₹1 crore minimum default under s. 4 & S.O. 1205(E) dated 24 Mar 2020; s. 238 overriding effect; Creditor-in-Control paradigm shift), C9.2 (Four Institutional Pillars as people in a story — Information Utility NeSL, Insolvency Professionals & IPAs, IBBI 10-member regulator, Adjudicating & Appellate Authorities), C9.3 (NCLT for Corporate Persons & Personal Guarantors s. 60(2); DRT for other individuals/firms; NCLAT appeal 30+15 days & 3-month disposal under 2026 s. 61(6); Supreme Court 45+15 days on question of law), C9.4 (26 May 2026 IBC Amendment Act 6 of 2026 via S.O. 2625(E): NO interim moratorium for Personal Guarantors ss. 96(4) & 124(4); RP report 21 days s. 99(1); fast-track omitted; CIIRP / group / cross-border / IB Fund not yet in force).

- Facts & Proof: from_gemini_ABM_SCRIPT_C29_r1_part2.md, rows cited as [F1]–[F12]. Sums: NCLAT appeal-window date sum (teacher) and Supreme Court appeal-window date sum (learner) verified by two independent methods in Python.

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · IBC Foundations & 2026 Law (IBC 2016 as amended by Act 6 of 2026 w.e.f. 26 May 2026 via S.O. 2625(E); S.O. 1205(E) ₹1 cr threshold · in force to 31 Dec 2026) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_latest.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), continuing from C28. Vaishali (Branch Manager), Omkar (Credit Officer), and Faizan (Field Officer) sit across from Vasantrao, promoter of Ichalkaranji Spinning Mills Private Limited (a stressed Kolhapur borrower — Sarang Pumps remains completely regular and untouched), who protests that his factory is worth ₹20 crore so he cannot be "bankrupt", while his personal guarantee stands behind a ₹2.5 crore default. Case study near the end uses fresh faces at Penganga Commercial Bank, Nanded: Chandrakant (Branch Manager), Smita (Credit Officer), and Raghavendra of Nanded Dal and Oil Mills Private Limited. All names and situations illustrative.

- Confusion points (spoon-fed): (a) Insolvency (inability to pay debts as they fall due) vs Bankruptcy (legal declaration for individuals/firms) vs Liquidation (winding up a company) (N007–N013); (b) NCLT is the Adjudicating Authority, NOT the Appellate Authority — NCLAT is Appellate (N033–N038); (c) Under IBC, the promoter does NOT stay in the owner's chair — creditor-in-control suspends the Board and hands management to the Resolution Professional (N045–N048); (d) Under the 26 May 2026 law, there is NO automatic interim moratorium for a Personal Guarantor to a Corporate Debtor, and the RP report window is 21 days (not 10 days) (N051–N058).

- Memory hooks (4, all original to this lesson): (1) "Insolvency is empty cash; bankruptcy is a court stamp on a person; liquidation sells the company" (N013); (2) "One crore opens the NCLT door; creditor-in-control moves the promoter out of the chair" (N048); (3) "NCLT hears first, NCLAT hears appeals in three months, Supreme Court hears law" (N038); (4) "Personal guarantor goes to NCLT, gets no interim stop, and waits twenty-one days for the report" (N058).

- Holds: single-item checks 5 s; two-part checks 7 s; date sums 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (IBC, NCLT, NCLAT, DRT, IBBI, IPA, IP, IU, RP, CIRP, LLP, NBFC, SARFAESI); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: Step-by-step CIRP timeline Day 1 to Day 330, CoC voting, s. 12A withdrawal, s. 30(2)(ba) dissenting creditor floor (taught in C30); Liquidation waterfall & MSME Pre-Pack (taught in C31).

- Length: ~2,750 spoken words, 86 lines, ~22 min with holds.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Insolvency vs Bankruptcy vs Liquidation Trio · IBC Scope & ₹1 Crore Gate · Five-Person Story Map (IU, NCLT, IP/IPA, NCLAT/SC, IBBI) · Appeal Clock (30+15d / 3m / 45+15d) · 2026 Personal Guarantor Law Badge.

## Warm-up

N001 · Walk into Vaishali's cabin in Kolhapur just as Vasantrao, promoter of Ichalkaranji Spinning Mills Private Limited, slaps a valuation report onto the glass table.

> S: Bhima Bank Kolhapur branch; Vasantrao across desk from Vaishali, Omkar, and Faizan · C: Opening Edition Card ("CAIIB ABM · Module C · IBC Foundations & 2026 Law · In force from 26 May 2026 · May/June 2027")

N002 · First, let us answer the question we carried out of our last class on stressed-asset transfers and ARCs.

> N: Bridge from C28 homework

N003 · We asked what insolvency and bankruptcy actually mean when restructuring fails, and what major shift India's Insolvency and Bankruptcy Code brought — as it stands in force from May twenty-six, two thousand and twenty-six.

> C: C28 Homework Answer | Insolvency = inability to pay debts as due · Bankruptcy = legal court status (individuals/firms) · IBC Shift: Creditor-in-Control, time-bound, unified Code

N004 · Insolvency is the real-world cash crunch of failing to pay debts when due, bankruptcy is a formal legal declaration for an individual or partnership, and the Code replaced years of promoter-controlled delay with a unified, time-bound, creditor-in-control regime.

> G: Highlight Creditor-in-Control shift

N005 · Now hear Vasantrao's exact protest across Vaishali's desk: we are not bankrupt, he says, our spinning factory is worth twenty crore rupees.

> S: Vasantrao pointing at ₹20 cr valuation sheet while ₹2.5 cr bank loan sits overdue

N006 · He is right about his factory's bricks and looms, yet Omkar quickly sees that Vasantrao is using the wrong word — and today we trace how the Code deals with both his company and his personal guarantee.

> M: Today's Roadmap | 1. Three Words · 2. Scope & ₹1 Crore Gate · 3. The Five People of IBC · 4. Appeal Day Sums · 5. Creditor-in-Control & 2026 Guarantor Rules · 6. Nanded Case

## Part 1 — Three Words Through Three Real People

N007 · Separate three words that people mix up every single day, each through one plain picture.

> C: Three Words, Three Meanings | Insolvency: Cash-flow state (cannot pay dues today, even with a ₹20 cr factory) · Bankruptcy: Legal declaration by tribunal for an individual/firm · Liquidation: Selling off a company's assets when revival fails

N008 · First, insolvency: Vasantrao's mill owns a twenty crore rupee factory, yet its bank account is empty and it defaulted on two point five crore rupees of bank instalments.

> G: Highlight Insolvency — cash-flow inability to pay

N009 · That state of being unable to pay debts as they fall due is insolvency — a company can be asset-rich on paper and still be insolvent today.

> N: Vasantrao is right about the factory, wrong about the word

N010 · Second, bankruptcy: imagine a sole trader in Kolhapur whose unpaid personal debts go before a tribunal, and the tribunal formally declares him legally unable to pay and appoints a trustee to settle his estate — that legal stamp on an individual or partnership firm is bankruptcy.

> G: Highlight Bankruptcy — formal legal status for individuals/firms

N011 · Third, liquidation: if Vasantrao's company cannot be revived by any buyer or resolution plan, the tribunal orders the company shut down, its machines sold off, and the proceeds distributed — that final wind-up of a company is liquidation.

> G: Highlight Liquidation — winding up a company

N012 · Quick desk check: a company owns land worth thirty crore rupees, yet misses a two crore rupee loan instalment because its buyers have not paid — is it insolvent, bankrupt, or in liquidation?

> B: Check 1 · H: 5 s

N013 · It is insolvent — hold all three together in one line: insolvency is empty cash, bankruptcy is a court stamp on a person, and liquidation sells the company.

> N: Memory Hook 1 — "Insolvency is empty cash; bankruptcy is a court stamp on a person; liquidation sells the company"

## Part 2 — Whom the Code Covers, and the One-Crore Gate

N014 · Before Omkar reaches for the Insolvency and Bankruptcy Code, or IBC, Vaishali asks who actually falls inside its walls.

> C: IBC Scope & ₹1 Crore Threshold | Covered: Companies & LLPs (Part II); Individuals, Partnership Firms & Personal Guarantors (Part III) · Excluded: Financial Service Providers (banks, insurers, NBFCs) unless notified · Min CIRP Default: ₹1 crore (S.O. 1205(E)) · s. 238: Overrides inconsistent laws

N015 · The Code covers corporate persons — meaning companies and Limited Liability Partnerships — as well as partnership firms, individuals, and personal guarantors to corporate debtors.

> G: Highlight Corporate Persons (Part II) and Personal Guarantors/Individuals (Part III)

N016 · Who stays outside?

> N: Exclusion rule

N017 · Financial service providers — such as banks, insurance companies, and non-banking financial companies — are excluded from regular IBC proceedings unless the Central Government specifically notifies a category for special resolution.

> G: Highlight Financial Service Providers excluded unless notified

N018 · Next, how big must a company's default be before a bank can knock on the tribunal's door for a Corporate Insolvency Resolution Process, or CIRP?

> B: Minimum Default Gate = ₹1 crore (raised from ₹1 lakh in March 2020)

N019 · Under the Central Government's notification, the minimum amount of default for corporate insolvency is one crore rupees — raised from the original one lakh rupees so small disputes do not flood the tribunal.

> G: Highlight ₹1 crore minimum default

N020 · And what if a state tax authority or an older recovery statute clashes with an IBC order?

> N: Overriding effect

N021 · The Code carries an overriding clause stating that its provisions prevail over anything inconsistent in any other law — including older recovery or state tax statutes.

> G: Highlight Overriding Effect (s. 238)

N022 · Quick check: a private company defaults on seventy-five lakh rupees to Bhima Bank — can the bank initiate a regular Corporate Insolvency Resolution Process under the Code today?

> B: Check 2 · H: 5 s

N023 · No — seventy-five lakh is below the one crore rupee minimum default threshold, so the bank must use other recovery tools such as SARFAESI or the Debt Recovery Tribunal.

> G: Confirmed — Below ₹1 crore cannot trigger CIRP

## Part 3 — Five People in the Story, Not a Dry List

N024 · Instead of memorising four dry abbreviations, watch five real roles walk onto the stage the moment Bhima Bank files against Ichalkaranji Spinning Mills.

> C: Five Roles in One Story | 1. Information Utility (NeSL) = Digital Witness · 2. NCLT / DRT = First Judge (Adjudicating Authority) · 3. IP (under IPA) = New Manager · 4. NCLAT / SC = Appeal Judges · 5. IBBI = Umpire-Regulator

N025 · First enters the digital witness: the Information Utility, such as National E-Governance Services Limited, or NeSL.

> G: Role 1 — Information Utility (IU) stores authenticated debt & default records

N026 · An Information Utility stores authenticated records of loans, security, and defaults electronically, so when Bhima Bank walks into court, Vasantrao cannot waste months arguing over whether the debt exists.

> N: Contrast with CICs (C24): CICs score borrowers; IUs store court-ready authenticated default evidence

N027 · Second enters the first judge — called the Adjudicating Authority — who examines the default evidence and decides whether to admit the case.

> G: Role 2 — Adjudicating Authority: NCLT (Companies, LLPs & Personal Guarantors) · DRT (Other Individuals & Partnerships)

N028 · For companies, Limited Liability Partnerships, and personal guarantors to corporate debtors, that first judge is the National Company Law Tribunal, or NCLT; for other individuals and partnership firms, the first judge is the Debt Recovery Tribunal, or DRT.

> B: NCLT = Companies + LLPs + Personal Guarantors · DRT = Other Individuals & Firms

N029 · Third enters the licensed professional who actually steps inside the factory gate the day the case is admitted: the Insolvency Professional, or IP.

> G: Role 3 — Insolvency Professional (IP) runs the company; enrolled with an Insolvency Professional Agency (IPA)

N030 · An Insolvency Professional acts as the Interim Resolution Professional, Resolution Professional, or Liquidator, and is enrolled with and monitored on the front line by an Insolvency Professional Agency, or IPA.

> N: IPA = front-line self-regulator for IPs

N031 · Fourth, if Vasantrao disagrees with the NCLT's admission order, he cannot ask the same tribunal to hear his appeal — he must climb one floor up to the National Company Law Appellate Tribunal, or NCLAT.

> G: Role 4 — Appellate Authority: NCLAT (appeals from NCLT) → Supreme Court (appeals from NCLAT on question of law)

N032 · And if either side still disputes a pure question of law after the Appellate Tribunal rules, the final climb goes to the Supreme Court of India.

> N: NCLT → NCLAT → Supreme Court

N033 · Fifth sits the overall umpire-regulator watching every single participant: the Insolvency and Bankruptcy Board of India, or IBBI, a ten-member statutory board that frames regulations and oversees professionals, agencies, and information utilities.

> G: Role 5 — IBBI (10-member regulator)

N034 · Pause on the first classic exam trap: NCLT is the Adjudicating Authority — never the Appellate Authority — while NCLAT is the Appellate Authority.

> B: Trap Check — NCLT = Adjudicating · NCLAT = Appellate

## Part 4 — Counting Appeal Days (Teacher Sum and Learner Sum)

N035 · Now let us count the exact appeal windows on the calendar, including a clear deadline added by the twenty-twenty-six amendment law.

> C: Appeal Windows (2026 Law) | NCLT → NCLAT: 30 days (+15 days condonable = 45 max) · NCLAT Disposal (2026): Within 3 months · NCLAT → Supreme Court: 45 days (+15 days condonable = 60 max)

N036 · Any party aggrieved by an NCLT order has thirty days to appeal to NCLAT, and NCLAT may condone up to fifteen extra days for sufficient cause — a hard outer ceiling of forty-five days.

> B: NCLAT filing: 30 days + 15 days condonable = 45 days max

N037 · Under the amended law in force from May twenty-six, two thousand and twenty-six, NCLAT must dispose of the appeal within three months from the date it receives the appeal.

> G: Highlight 2026 Law — NCLAT shall dispose of appeal within 3 months

N038 · Hold the court ladder in one line: NCLT hears first, NCLAT hears appeals in three months, and the Supreme Court hears questions of law.

> N: Memory Hook 3 — "NCLT hears first, NCLAT hears appeals in three months, Supreme Court hears law"

N039 · Let us work one appeal-date sum together: suppose NCLT passes an admission order on the tenth of June.

> C: Teacher Date Sum — NCLAT Appeal | Order Date: 10 June (June has 30 days) · Normal 30 days: 10 July · Hard ceiling (+15 condonable = 45 days): 25 July

N040 · June has thirty days, so twenty days remain in June plus ten days in July equals thirty days — the normal filing deadline is the tenth of July.

> B: 20 (Jun) + 10 (Jul) = 30 days → 10 July

N041 · Add fifteen condonable days to the tenth of July: ten plus fifteen equals the twenty-fifth of July, which is the absolute outer ceiling; check a second way — twenty days left in June plus twenty-five days in July equals forty-five days.

> B: 10 Jul + 15d = 25 July · Check: 20 + 25 = 45 days

N042 · Now your turn on the Supreme Court appeal clock, where the normal window is forty-five days plus fifteen condonable days — sixty days maximum.

> C: Learner Date Sum — Supreme Court Appeal | NCLAT Order Date: 1 August (August has 31 days) · Normal 45 days + 15 condonable = 60 max · Find both exact dates

N043 · Suppose NCLAT passes its final order on the first of August: on which exact date does the normal forty-five-day window end, and on which exact date does the sixty-day hard ceiling end?

> B: Learner Date Prompt · H: 10 s

N044 · Check both dates: August has thirty-one days, so thirty days remain in August plus fifteen days in September equals forty-five days — the fifteenth of September is the normal deadline; add fifteen more days to land on the thirtieth of September as the sixty-day hard ceiling, verified by thirty plus thirty equals sixty days.

> B: 30 (Aug) + 15 (Sep) = 15 Sep (normal) · 15 Sep + 15d = 30 Sep (max) · Check: 30 + 30 = 60 days

## Part 5 — Who Sits in the Owner's Chair, and the 2026 Personal Guarantor Rules

N045 · Now watch the second major exam trap right at Vaishali's desk: Vasantrao assumes that even if NCLT admits his company, he will continue sitting in the managing director's chair while negotiating with Bhima Bank.

> S: Vaishali shaking head calmly across desk from Vasantrao

N046 · Before the Code, India ran a debtor-in-possession system where defaulting promoters kept running the factory for years while assets eroded.

> C: Before IBC vs After IBC | Old Regime: Debtor-in-Possession (promoter stays in control) · IBC Regime: Creditor-in-Control (Board suspended; RP runs company; CoC decides fate)

N047 · The Code flipped the chair completely into a creditor-in-control model: the moment NCLT admits the company, the Board of Directors is suspended, the Resolution Professional takes charge of daily operations, and the Committee of Creditors decides whether to revive or liquidate.

> G: Trap Check — Promoter does NOT keep running the company

N048 · Pair the gate and the chair in one line: one crore opens the NCLT door, and creditor-in-control moves the promoter out of the chair.

> N: Memory Hook 2 — "One crore opens the NCLT door; creditor-in-control moves the promoter out of the chair"

N049 · Now comes the sharpest update from the twenty-twenty-six amendment law, directly affecting Vasantrao's personal guarantee on his Kolhapur bungalow.

> C: Personal Guarantors — 26 May 2026 Law | 1. Forum: Same NCLT handling the company (NOT DRT) · 2. NO Interim Moratorium for Personal Guarantors (ss. 96(4), 124(4)) · 3. RP Report Window: Raised from 10 days to 21 days (s. 99(1))

N050 · First, where does a bank file against a personal guarantor of a corporate debtor?

> N: Jurisdiction rule

N051 · When insolvency or liquidation of the company is pending before an NCLT bench, the personal guarantor's case goes to that same NCLT bench — never to the Debt Recovery Tribunal.

> G: Personal Guarantor → Same NCLT (not DRT)

N052 · Second, watch the third major exam trap — a huge change effective May twenty-six, two thousand and twenty-six.

> B: Trap Check — NO automatic interim moratorium for Personal Guarantors!

N053 · Under the older pre-twenty-twenty-six text, promoters routinely filed a voluntary personal insolvency petition just to trigger an automatic interim moratorium that froze banks from auctioning their personal bungalows under SARFAESI.

> N: Why Parliament closed the loophole

N054 · The twenty-twenty-six amendment shut that loophole completely: no automatic interim moratorium applies when an insolvency resolution or bankruptcy application is filed in respect of a personal guarantor to a corporate debtor.

> G: Highlight 2026 ss. 96(4) & 124(4) — No interim moratorium for PG

N055 · Third, the twenty-twenty-six law also gave the Resolution Professional realistic breathing room: the time to examine a Part Three application and submit the report to the tribunal was raised from the old ten days to twenty-one days.

> G: Highlight 2026 s. 99(1) — RP report = 21 days (old rule was 10 days)

N056 · Add two quick awareness notes on the twenty-twenty-six commencement notification: the old Fast-Track corporate insolvency chapter has been omitted, while newer chapters passed in twenty-twenty-six — creditor-initiated insolvency, group insolvency, cross-border insolvency, the electronic portal, and the insolvency fund — are not yet in force as of December two thousand and twenty-six.

> C: 2026 Commencement Status (S.O. 2625(E)) | Omitted: Fast-Track CIRP · Enacted but NOT yet in force (as of Dec 2026): Creditor-Initiated Process, Group Insolvency, Cross-Border & Portal, Insolvency Fund

N057 · Quick desk check: under the law in force from May two thousand and twenty-six, if Vasantrao files a personal insolvency petition tomorrow, does an automatic interim moratorium stop Bhima Bank from enforcing his mortgaged bungalow?

> B: Check 3 · H: 5 s

N058 · No — hold all three guarantor rules together: a personal guarantor goes to NCLT, gets no interim stop, and waits twenty-one days for the report.

> N: Memory Hook 4 — "Personal guarantor goes to NCLT, gets no interim stop, and waits twenty-one days for the report"

## Part 6 — Case Study: Penganga Commercial Bank, Nanded

N059 · Step out of Kolhapur into a fresh five-question exam case at Penganga Commercial Bank's Nanded branch, where Branch Manager Chandrakant and Credit Officer Smita are handling a default by Nanded Dal and Oil Mills Private Limited.

> S: Penganga Commercial Bank, Nanded · Chandrakant and Smita reviewing legal file

N060 · The company defaulted on one point five zero crore rupees and NCLT admitted it on the fifth of October; guarantor Raghavendra immediately files a personal insolvency petition in the Debt Recovery Tribunal claiming an automatic interim moratorium on his Nanded bungalow, and threatens an NCLAT appeal.

> C: Nanded Case Data | Default: ₹1.50 cr · NCLT Admission: 5 Oct · Promoter Raghavendra (Personal Guarantor) files in DRT claiming interim moratorium · Plans appeal to NCLAT

N061 · Question one: can Raghavendra's personal guarantor petition be heard by the Debt Recovery Tribunal while his company's insolvency is running at NCLT?

> B: Case Q1 · H: 5 s

N062 · No — a personal guarantor to a corporate debtor must be heard by the same NCLT bench handling the corporate debtor, not by the Debt Recovery Tribunal.

> G: Confirmed — NCLT, not DRT

N063 · Question two: does Raghavendra's filing trigger an automatic interim moratorium stopping Penganga Commercial Bank from proceeding against his Nanded bungalow?

> B: Case Q2 · H: 5 s

N064 · No — under the law in force from May twenty-six, two thousand and twenty-six, the automatic interim moratorium does not apply to a personal guarantor to a corporate debtor.

> G: Confirmed — No interim moratorium for PG

N065 · Question three: once a Resolution Professional is appointed for Raghavendra's personal guarantor application, how many days does the Resolution Professional get to submit the examination report?

> B: Case Q3 · H: 5 s

N066 · Twenty-one days — increased from the old ten-day limit by the twenty-twenty-six amendment.

> G: Confirmed — 21 days

N067 · Question four: if Raghavendra appeals NCLT's fifth-of-October order to NCLAT, by what normal date must he file, and within how many months must NCLAT dispose of the appeal under the twenty-twenty-six law?

> B: Case Q4 · H: 7 s

N068 · October has thirty-one days, so twenty-six days left in October plus four days in November equals thirty days — the normal deadline is the fourth of November; and under the twenty-twenty-six law, NCLAT must dispose of the appeal within three months from receipt.

> B: 26 (Oct) + 4 (Nov) = 4 Nov (30d) · NCLAT disposal: 3 months

N069 · Question five: while the company's insolvency is running at NCLT, can Raghavendra continue signing factory cheques and running Nanded Dal and Oil Mills as Managing Director?

> B: Case Q5 · H: 5 s

N070 · No — under IBC's creditor-in-control model, the Board of Directors is suspended upon admission and the Resolution Professional runs the company.

> G: Confirmed — Creditor-in-control; Board suspended

## Part 7 — Quick-Fire Check, Closing Recall, and Homework

N071 · Five quick-fire checks on points not tested in the Nanded case: is NCLT the Adjudicating Authority or Appellate Authority, which body is the ten-member statutory regulator under IBC, what is the role of an Information Utility like NeSL, are banks and insurers normally covered under regular IBC proceedings, and which statute prevails if a state tax law conflicts with IBC?

> C: Quick-Fire Round (5 Checks) | 1. NCLT role? · 2. 10-member regulator? · 3. IU (NeSL) role? · 4. Banks/insurers in regular IBC? · 5. IBC vs State tax law? · H: 10 s

N072 · Check your five answers: NCLT is the Adjudicating Authority; IBBI is the ten-member regulator; an Information Utility stores authenticated electronic debt and default records; Financial Service Providers like banks and insurers are excluded unless notified; and IBC prevails under its overriding clause.

> C: Quick-Fire Answers | 1. Adjudicating Authority · 2. IBBI · 3. Authenticated debt/default records · 4. Excluded unless notified · 5. IBC prevails (s. 238)

N073 · Before we close our Kolhapur file, recall four anchors in your own words: insolvency versus bankruptcy versus liquidation, the one crore rupee gate and creditor-in-control chair, the five IBC roles and appeal clocks, and the three twenty-twenty-six personal guarantor rules.

> C: Four-Point Closing Recall | 1. Insolvency / Bankruptcy / Liquidation · 2. ₹1 cr + Creditor-in-Control · 3. IU → NCLT → IP → NCLAT (3m) → SC / IBBI · 4. PG: NCLT, no interim stop, 21-day report · H: 8 s

N074 · Carry one sharp question into our next class: once NCLT admits a corporate debtor into Corporate Insolvency Resolution Process, what happens step by step from day one to day three hundred and thirty — who sits on the Committee of Creditors, when can a case be withdrawn, and what protects dissenting banks?

> C: Homework for Class C30 | "Once NCLT admits a corporate debtor into CIRP, what happens step by step from Day 1 to Day 330 — who sits on the Committee of Creditors, when can a case be withdrawn, and what protects dissenting banks?" · H: 5 s

N075 · Close Vasantrao's Kolhapur file for today, and next time we walk inside the Committee of Creditors room from day one to day three hundred and thirty.

> S: Vaishali closing Ichalkaranji Spinning Mills folder; Kolhapur branch fade-out
