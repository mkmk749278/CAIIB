# JAIIB RBWM Class Plans — Part 2 (B21, B22)

## Input Pack Verification (All 5 Classes Checked)
- `B18\_facts.csv`: **35 rows**, last id `N18-21` (matches expected 35, `N18-21`)
- `B18\_questions.csv`: **48 rows**, last id `RBWM-1451` (matches expected 48, `RBWM-1451`)
- `B19\_facts.csv`: **33 rows**, last id `N14-5` (matches expected 33, `N14-5`)
- `B19\_questions.csv`: **33 rows**, last id `RBWM-1471` (matches expected 33, `RBWM-1471`)
- `B20\_facts.csv`: **17 rows**, last id `N14-1` (matches expected 17, `N14-1`)
- `B20\_questions.csv`: **30 rows**, last id `RBWM-1464` (matches expected 30, `RBWM-1464`)
- `B21\_facts.csv`: **22 rows**, last id `N18-23` (matches expected 22, `N18-23`)
- `B21\_questions.csv`: **13 rows**, last id `RBWM-0566` (matches expected 13, `RBWM-0566`)
- `B22\_facts.csv`: **26 rows**, last id `N18-24` (matches expected 26, `N18-24`)
- `B22\_questions.csv`: **22 rows**, last id `RBWM-1487` (matches expected 22, `RBWM-1487`)

*(Part 2 covers **B21, B22**. Part 1 covers **B18, B19, B20**.)*

---

# B21: Management Information Systems (MIS) in Banking (B11.1–B11.7)

## 1. Goal & Opening
- **Goal:** Understand what an IT-enabled bank MIS is, how it serves all three management levels and Herbert Simon's decision phases, why bank MIS fails, and how governance (an MIS committee, EDW, and validation) fixes it.
- **Opening:** Answering B20's homework at Bhadra Bank, Davanagere: every Friday evening, Chethan spends three hours copying overdue accounts from CBS into a manual Excel sheet and emailing it to Regional Office—only to get a furious call because two columns didn't match the Loan Management System. Poornima prints a 40-page ledger dump and drops it on the table: *"This stack of paper is raw data, not information. I don't need 2,000 rows—I need the 12 accounts that crossed SMA-2 today, and I need them before 10 a.m."* Rahmath smiles: *"That's why a bank builds an MIS—and why half of them break when nobody owns them."*

## 2. Steps (7 Steps)
1. **What MIS is: 3 words, 5 elements, and 6 quality tests (`F3-178`, `F3-179`, `F3-180`)**
   - *Link from opening:* Poornima's 40-page dump separates raw data from processed, decision-ready information.
   - Plain-word breakdown of **MIS**: **Management** (planning, organising, directing, controlling) + **Information** (processed, meaningful data—never confuse raw transaction slips with information!) + **System** (integrated user-machine parts working toward one goal).
   - **5 elements of an IT-enabled MIS** (memory hook: **"H-S-D-P-P"**): **Hardware**, **Software**, **Data/Databases**, **Procedures/Business Rules**, and **People** (users, analysts, managers). *(Exam trap: manually printing cash deposit slips is NOT an MIS element.)*
   - **6 quality attributes:** Accuracy, Timeliness, Relevance, Completeness, Conciseness, and Reliability.
2. **Who uses MIS & what it does: 3 levels, 4 roles, and exception reporting (`F3-181`, `F3-182`, `F3-183`)**
   - *Link:* Chethan asks whether MIS is only for the Chairman—Rahmath shows how every desk gets a different screen.
   - **3 management levels:**
     - **Operational control** (branch/clerical): daily transaction reports.
     - **Tactical / middle management** (regional/branch manager): variance and budget reports.
     - **Strategic / top management** (executives/Board): long-term trend and policy reports *(primary strategic decision-making user)*.
   - **4 primary roles:** Data collection/capturing → Data processing/storage → Information dissemination/reporting → Performance monitoring/feedback (summarised in exams as **decision-making support** + **management aid for planning/control**).
   - **Exception reporting (`F3-183`):** Stops information overload by flagging **only deviations outside pre-set tolerance limits** (like Poornima's 12 SMA-2 accounts instead of 2,000 healthy ones).
3. **MIS & Decision-Making: Herbert Simon's 4 phases and structured vs. unstructured choices (`F3-184`, `F3-185`, `F3-186`)**
   - *Link:* Now that the right manager has the right alert, how does MIS actually turn that alert into a better decision?
   - **Herbert Simon's 4 phases** (story order & hook: **"I-D-C-I"** — *Spot it, Sketch it, Pick it, Check it*): **Intelligence** (problem identification) → **Design** (developing alternatives) → **Choice** (selecting best option) → **Implementation/Review**.
   - **Structured vs. Unstructured (`F3-185`):** **Structured/programmed** decisions (e.g., daily limit checks) are automated via rules; **semi-structured/unstructured** decisions rely on MIS summaries, sensitivity/what-if analysis, and executive judgment.
   - **Value (`F3-186`):** Lowers decision uncertainty and powers **scenario / what-if analysis** for pricing, credit limits, and resource allocation (alongside sibling tools like Marketing Information Systems and Computer Information Systems).
4. **Banking MIS in action: RBI returns, ALM/profitability, and retail dashboards (`F3-187`, `F3-188`, `F3-189`)**
   - *Link:* Poornima opens Bhadra Bank's three live dashboards to show where CBS data actually flows.
   - **Statutory & regulatory reporting to RBI (`F3-187`):** CRR/SLR, NPA/IRACP, priority sector, and Basel capital adequacy pulled directly from **Core Banking Solution (CBS)** data.
   - **Treasury & branch profitability (`F3-188`):** **ALM** (Asset-Liability Management), liquidity gap, interest-rate risk, and branch performance ratios (**ROA, ROE, cost-to-income**).
   - **Retail banking (`F3-189`):** Credit monitoring (**SMA/NPA dashboards**), fraud detection, customer segmentation, and cross-selling analytics.
5. **Designing a bank MIS: lifecycle & controls (`F3-190`, `F3-191`, `F3-192`)** *(Never-asked syllabus sub-topic B11.5 — crisp 1-card coverage)*
   - *Link:* Chethan asks how Head Office builds a new MIS without repeating Friday's spreadsheet chaos.
   - Start by defining clear **business objectives and stakeholder requirements** (branch, regional, head office, Board, regulator).
   - **Lifecycle:** Requirements analysis → Data architecture/warehouse → Prototyping → Development & testing → Parallel run/pilot → Rollout → Ongoing audit/maintenance.
   - **Must-have controls:** **Role-Based Access Control (RBAC)**, **data lineage/audit trails**, and clean alignment across **CBS, LOS, LMS, and CRM**.
6. **Why bank MIS breaks: Silos, Excel errors, and the 3 issue categories (`F3-193`, `F3-194`, `F3-195`)**
   - *Link:* Rahmath points back to Chethan's mismatched Friday Excel sheet—every bank hits the same three walls.
   - **Organisational & Data issues (`F3-193`, `F3-194`):** **Data silos** across legacy/acquired systems, poor data quality (incomplete/duplicate KYC or collateral fields), no **single source of truth**, reporting delays/latency, manual **Excel** reconciliation errors, and rigid non-actionable reports causing overload.
   - **Environmental & Humanistic issues (`F3-195`):** Security/privacy risks, high cost, rapid regulatory changes (**Environmental**), and **staff resistance to adoption**—especially when managers and users are left out of system design (**Humanistic**).
7. **Fixing a broken MIS: MIS Committee, EDW/ETL, BI dashboards, and audits (`N18-23`, `F3-196`, `F3-197`, `F3-198`)**
   - *Link:* Poornima asks: *"When our MIS keeps failing, do we open an 'MIS institute' or just hire new clerks?"* Rahmath shakes her head: *"Neither—you fix governance first."*
   - **Top exam governance fix (`N18-23`):** Form a cross-functional **MIS Committee** to diagnose gaps, align requirements, and oversee fixes (trap: never pick *"MIS institute"*, *"hire new talented employees"*, or *"stabilize existing employees"*).
   - **Technical & operational fixes:** Build an **Enterprise Data Warehouse (EDW)** with automated **ETL** pipelines and data governance (kills silos → single source of truth); add **point-of-entry validation** in CBS/LOS; replace manual Excel with role-based **self-service BI dashboards** with exception alerts; enforce cybersecurity, encryption, periodic **IS/data audits**, continuous user training, and executive sponsorship.

## 3. Depth Guide
- **Taught slowly with examples (asked often):** Step 1 (5 elements & raw data vs. info — 12+ recalls), Step 2 (3 levels & exception reporting), Step 3 (Herbert Simon's 4 phases), Step 6 (Humanistic/Environmental/Organisational issues — 4 recalls), Step 7 (**MIS Committee** governance fix & EDW/ETL).
- **One clear line each:** Step 4 (RBI statutory returns, ALM, ROA/ROE, retail SMA/fraud/CRM).
- **Never asked syllabus card:** Step 5 (`B11.5` Designing MIS — lifecycle, RBAC, data lineage).

## 4. Confusions (4 Pairs)
1. **Raw Data vs. Information (`F3-178`):** *Test:* A 40-page CBS dump is **data**; a 12-account SMA-2 alert ready for a manager's call is **information**.
2. **MIS Committee vs. "MIS Institute" / Hiring Staff (`N18-23`):** *Test:* When bank MIS fails, form a cross-functional **MIS Committee** (governance), never an "MIS institute" or mere hiring.
3. **Humanistic vs. Organisational vs. Environmental MIS factors (`F3-193`–`F3-195`):** *Test:* Lack of manager/user participation & staff resistance = **Humanistic**; silos/governance/costs = **Organisational**; rapid regulatory/external changes = **Environmental**.
4. **Structured vs. Unstructured decisions (`F3-185`):** *Test:* Daily limit check = **Structured** (rule-automated); new product pricing/strategy = **Unstructured** (MIS summaries + what-if + executive judgment).

## 5. Mind Map
- **Centre:** Banking MIS
  - **Core & Elements**
    - Processed data = Info
    - H/W, S/W, Data, Rules, People
    - 6 quality attributes
  - **Levels & Decisions**
    - Operational, Tactical, Strategic
    - Exception reporting cuts noise
    - Simon: Intelligence-Design-Choice-Review
    - Structured vs. Unstructured
  - **Bank Uses & Design**
    - RBI CRR/SLR/NPA returns
    - ALM, ROA/ROE, SMA/Fraud
    - Lifecycle + RBAC + Lineage
  - **Issues & Fixes**
    - Silos, Excel, latency
    - Humanistic, Environmental, Organisational
    - Form an MIS Committee
    - EDW, ETL, BI, IS audit

## 6. Sums
- *No numerical calculation sums in B21 (conceptual/governance/classification unit).*

## 7. Case (5 Marks) & 5 Past-Exam Style Questions
- **5-Mark Case (Godavari Bank, Nagpur Zone):** Godavari Bank recently merged with a smaller regional bank. Its branch managers complain that loan numbers in CBS, LOS, and CRM never match, forcing clerks to spend weekends stitching manual Excel sheets. Senior executives receive 200-page weekly printouts with no variance alerts, and branch staff refuse to use the new reporting portal because nobody consulted them during design.
  1. Which two organisational/operational MIS failures are visible in the CBS–LOS–CRM mismatch and weekend Excel stitching? *(Ans: **Data silos / lack of single source of truth** and **manual Excel intervention / reporting latency**.)*
  2. Which MIS reporting feature should replace the 200-page weekly printout for senior executives? *(Ans: **Exception reporting** — flagging only deviations outside tolerance limits.)*
  3. Branch staff refusing to use the portal because they were left out of design belongs to which broad category of MIS issues? *(Ans: **Humanistic factor** — lack of participation of managers and users in system design.)*
  4. What is the recommended **governance corrective step** Godavari Bank should take first—opening an MIS institute, hiring new clerks, or forming an MIS committee? *(Ans: Forming a cross-functional **MIS Committee**.)*
  5. What architectural fix eliminates silos across CBS, LOS, and CRM to create a single source of truth? *(Ans: An **Enterprise Data Warehouse (EDW)** with automated **ETL** pipelines and point-of-entry data validation.)*
- **5 Past-Exam Style Questions:**
  1. *(Incorrect-statement)* Which of the following is NOT one of the five main elements of an IT-enabled MIS? (A) Hardware; (B) Procedures/business rules; (C) People; (D) Manual cash-deposit slip printing. *(Ans: **(D)**.)*
  2. *(Order)* Arrange Herbert Simon's decision-making phases supported by MIS in correct sequence: (1) Choice; (2) Intelligence; (3) Implementation/Review; (4) Design. *(Ans: **2 → 4 → 1 → 3** — Intelligence, Design, Choice, Implementation/Review.)*
  3. *(Define)* Which level of bank management primarily uses MIS for strategic policy and long-term trend decisions, and what reports do operational and middle levels use? *(Ans: **Senior/top management** uses strategic trend/policy reports; operational uses daily transaction reports; middle/tactical uses budget/variance reports.)*
  4. *(Define)* In bank MIS design, what do **RBAC** and **data lineage** ensure? *(Ans: **Role-Based Access Control** restricts data access by role; **data lineage/audit trails** track data origin and transformations across CBS/LOS/LMS/CRM.)*
  5. *(Define)* Which banking MIS outputs help monitor branch profitability and retail credit health? *(Ans: **ROA, ROE, and cost-to-income** for branch profitability; **SMA/NPA dashboards** and fraud analytics for retail credit.)*

## 8. Homework
- *Question:* Now that Poornima's MIS dashboard cleanly flags ₹100 crore of healthy, on-time Davanagere home and auto loans, can Bhadra Bank bundle those healthy loans, sell them off its balance sheet for fresh cash to lend again—and how much "skin in the game" must the bank keep? *(Answered in B22's opening.)*

## Machine-Checked Mapping Table (B21)
```csv
lesson,step,fids,qids
B21,1,F3-178 F3-179 F3-180,RBWM-0560 RBWM-0561 RBWM-1477
B21,2,F3-181 F3-182 F3-183,RBWM-0562 RBWM-1478 RBWM-1480
B21,3,F3-184 F3-185 F3-186,RBWM-0563 RBWM-1479
B21,4,F3-187 F3-188 F3-189,
B21,5,F3-190 F3-191 F3-192,
B21,6,F3-193 F3-194 F3-195,RBWM-0565 RBWM-1481
B21,7,F3-196 F3-197 F3-198 N18-23,RBWM-0566
B21,CHECK,,RBWM-0564 RBWM-1408
```
- **CHECK note (`RBWM-0564`, `RBWM-1408`):** `RBWM-0564` asks about the "Index Monitoring System", a term not named in `F3-187` (which covers RBI statutory returns like CRR/SLR); `RBWM-1408`'s answer cites the textbook line "little emphasis on implementation and control", which does not appear verbatim in `F3-193`–`F3-195`. Add one sentence each to `F3-187` and `F3-194` if scripting those exact recall phrases.

---

# B22: Securitisation of Standard Assets (B12.1)

## 1. Goal & Opening
- **Goal:** Master how a bank pools standard retail loans into a bankruptcy-remote SPE, applies RBI's eligibility, MHP, and MRR (5% / 10% / 20% cap) rules, and structures tranches and credit enhancement.
- **Opening:** Answering B21's homework at Bhadra Bank, Davanagere: Poornima's MIS dashboard shows ₹120 crore of spotless, regular home loans and auto loans—zero overdue—yet the branch is short of fresh funds for next month's festival lending. Chethan asks: *"Can we sell these healthy loans like a bundle of bonds and recycle the cash?"* Rahmath nods: *"That's **securitisation**—turning illiquid loans into tradeable securities. But RBI won't let a bank dump bad loans and walk away: you must hold them long enough first (MHP) and keep your own skin in the game (MRR)."*

## 2. Steps (7 Steps)
1. **What securitisation is & who the players are (`F3-199`, `N5-1`, `F3-202`, `N18-24`)**
   - *Link from opening:* Before pooling a single loan, Chethan learns the exact two-tranche test and the two "O" words students always mix up.
   - **Securitisation (`F3-199`, `N5-1`):** Transferring a single eligible asset or homogeneous pool of standard assets from a bank's balance sheet to an **SPE**, repackaging them into tradeable **securities** (never deposits, cash, or insurance) servicing **at least two tranches** of differing credit risk *(trap: a single-tranche pass-through sale is NOT securitisation)*.
   - **Originator vs. Obligor (side by side):**
     - **Originator (`F3-202`):** The **lender** (bank/FI) that transfers the loan pool off its balance sheet to the SPE.
     - **Obligor (`N18-24`):** The **original borrower/debtor** whose EMI repayments generate the pool's cash flows.
2. **The Special Purpose Entity (SPE / SPV): bankruptcy remoteness & strict separation (`N5-6`, `F3-200`, `F3-211`, `N5-7`, `N5-8`)**
   - *Link:* Investors ask: *"If Bhadra Bank runs into trouble tomorrow, can Bhadra Bank's creditors seize our securitised home-loan pool?"*
   - **SPE (`N5-6`):** RBI's 2025 Directions call the SPV a **Special Purpose Entity (SPE)**—a company, trust, or entity set up solely to isolate the asset pool from the originator's credit risk.
   - **Bankruptcy remote (`F3-200`):** Unlikely to face voluntary or involuntary bankruptcy proceedings, including by the originator or its creditors.
   - **Arm's-length wall (`F3-211`):** Strictly arm's-length dealings; **no resembling name**; **no originator share capital**; at most **1 non-veto originator representative** on a board of **≥ 4** (majority independent).
   - **Trustee & investor warning (`N5-7`, `N5-8`):** A trust SPE's trustee may perform **only trusteeship functions** (no other business with the SPE); SPE must disclose clearly that notes are **not insured** and are **not deposit liabilities** of the originator, servicer, or trustees.
3. **What can and cannot be securitised: banned structures & ineligible assets (`F3-203`, `F3-204`, `N5-9`)**
   - *Link:* Chethan tries to toss Davanagere's credit-card dues and restructured loans into the pool—Rahmath pulls them right back out.
   - **3 Prohibited structures (`F3-203`):** **Re-securitisation**, **synthetic securitisation**, and structures issuing **periodically rolled-over short-term paper (e.g., CP)** against long-term SPE assets.
   - **Ineligible underlying assets (`F3-204`):** **Revolving credit** (credit cards, cash credit), **restructured loans** in specified period, exposures to **other lending institutions**, **AIFI refinance**, and loans with **residual maturity < 365 days**. *(Eligible retail classes: standard auto, personal, and housing loans.)*
   - **Bullet-loan exception (`N5-9`):** Bullet-repayment loans are generally ineligible, **except** agricultural loans to individuals with tenor **up to 24 months** where the borrower repaid the last two loans (one if maturity >1 yr) within 90 days of due date.
4. **Gate 1 — Minimum Holding Period (MHP) (`F3-205`, `N5-10`)**
   - *Link:* Even eligible loans cannot be securitised on Day 1—RBI makes the bank season them first.
   - **MHP (`F3-205`, `N5-10`):** Applies to **each individual loan** in the pool. For **commercial or residential real estate mortgages**, MHP runs from **full disbursement OR CERSAI registration, whichever is later** (trap: never from sanction date!).
   - **MHP exemption (`N5-10`):** Does **not** apply to eligible bullet agricultural loans and trade receivables under the Paragraph 5 proviso.
5. **Gate 2 — Minimum Retention Requirement (MRR): 5%, 10%, 20% cap & retention order (`N5-2`, `F3-206`, `F3-207`, `F3-208`, `F3-209`, `N5-3`, `N5-4`)**
   - *Link:* This is the examiner's favourite table in B22—Rahmath writes the exact percentages on the board.
   - **Purpose (`N5-2`):** Keeps the originator's continuing stake in pool performance so it does honest due diligence.
   - **The 3 MRR rates** (memory hook: **"RMBS & Short (≤24m) = 5%; Long (>24m) & Bullet = 10%"**):
     - **5% of book value:** Non-RMBS loans with original maturity **≤ 24 months** (`F3-206`).
     - **5% flat of book value:** **RMBS** (Residential Mortgage-Backed Securities), **irrespective of original maturity** (`F3-208` — trap: even 20-year home loans are 5%, NOT 10%!).
     - **10% of book value:** Non-RMBS loans with original maturity **> 24 months** OR **eligible bullet-repayment loans** regardless of maturity (`F3-207`).
   - **Retention order for MRR up to 5% (`N5-4`):** **First Loss Facility (FLF) first → Equity tranche → balance pari passu** in remaining tranches *(trap: overcollateralisation does NOT count as FLF)*.
   - **Exclusions & 20% ceiling (`N5-3`, `F3-209`):** **Interest-Only (I-O) Strip** representing Excess Interest Spread (EIS) / Future Margin Income (subordinated or not) **never counts** toward MRR. Originator's **total retained exposure** cannot exceed **20%** of total securitisation exposures created (excluding credit-enhancing I-O strip and swaps).
6. **Issuance, credit enhancement, clean-up call, and STC (`F3-210`, `N5-5`, `F3-212`, `F3-201`, `F3-213`)**
   - *Link:* With the pool seasoned and MRR locked in, Bhadra Bank prices and sells the notes to investors.
   - **Minimum ticket size (`F3-210`):** **₹1 crore** per investor under RBI's 2025 Directions.
   - **Listing (`N5-5`):** Recommended (not mandatory), **except** any offer to **50 or more persons** must be listed under SEBI regulations.
   - **Credit enhancement (`F3-212`):** Internal or external loss-absorption support in adverse conditions.
   - **Clean-up call (`F3-201`):** Option allowing the originator to call back remaining exposures once outstanding value drops below a pre-defined threshold.
   - **STC (`F3-213`):** **Simple, Transparent and Comparable** securitisations meet Basel criteria and earn alternative regulatory capital treatment.

## 3. Depth Guide
- **Taught slowly with worked examples (asked almost every cycle — 17+ recalls):** Step 5 (MRR 5% / 10% / 5% RMBS / 20% cap / I-O strip exclusion / FLF order), Step 2 (SPE bankruptcy-remote, arm's-length rules — 9 recalls), Step 1 (Securitisation stages, ≥2 tranches, Originator vs. Obligor), Step 3 (Ineligible assets & banned structures), Step 4 (MHP start date).
- **One clear line each:** Step 6 (₹1 crore ticket, ≥50 offerees listing, clean-up call, credit enhancement, STC).

## 4. Confusions (5 Pairs)
1. **RMBS (5% flat) vs. Non-RMBS >24 months (10%) (`F3-208` vs `F3-207`):** *Test:* A 15-year residential home loan in **RMBS = 5%**; a 30-month commercial mortgage or auto loan (**non-RMBS >24m**) = **10%**.
2. **Originator vs. Obligor (`F3-202` vs `N18-24`):** *Test:* **Originator** = lending bank selling the pool; **Obligor** = original borrower paying the EMIs.
3. **MHP start date: Full disbursement / CERSAI (later) vs. Sanction date (`F3-205`):** *Test:* For real estate mortgages, count MHP from **full disbursement OR CERSAI registration, whichever is later**—never sanction date.
4. **EIS / I-O Strip & Overcollateralisation vs. MRR (`N5-3`, `N5-4`):** *Test:* Neither an **Interest-Only Strip (EIS)** nor **overcollateralisation (as FLF)** counts toward MRR.
5. **Single-tranche pass-through vs. Securitisation (`N5-1`):** *Test:* Securitisation requires **at least two tranches** of differing credit risk.

## 5. Mind Map
- **Centre:** Securitisation (B12.1)
  - **Core & Players**
    - Pool → ≥2 risk tranches
    - Originator (bank) vs. Obligor (borrower)
    - SPE: bankruptcy remote
    - No bank capital/name
  - **Eligibility & MHP**
    - Auto, personal, home loans
    - Barred: cards, CC, <365d
    - Banned: synthetic, re-securitisation, CP
    - MHP: disbursement/CERSAI later
    - Exempt: agri bullet ≤24m
  - **MRR & Caps**
    - ≤24m non-RMBS: 5%
    - >24m or bullet: 10%
    - RMBS any tenor: 5%
    - FLF → Equity → Pari passu
    - No EIS; max 20% cap
  - **Notes & Extras**
    - Min ticket: ₹1 crore
    - List if ≥50 offerees
    - Credit enhancement; Clean-up call
    - STC: Basel capital relief

## 6. Sums (4-Function Calculator: + − × ÷ % √)
- **What the examiner leaves out on purpose:** He mixes RMBS, short non-RMBS (≤24m), long non-RMBS (>24m), and bullet loans in one case—expecting you to pick 5% vs. 10% yourself without stating the rate.
- **Sum — Multi-Pool MRR Calculation:** A bank securitises three eligible pools:
  - Pool A: 18-month agricultural loans (non-bullet), book value **₹12 crore**
  - Pool B: 36-month auto loans, book value **₹15 crore**
  - Pool C: 180-month residential home loans (RMBS), book value **₹40 crore**
  - Pool D: 18-month eligible bullet agricultural loans, book value **₹6 crore**
  - *Slow:*
    - Pool A (≤24m non-RMBS → **5%**): `12 × 5 % = ₹0.60 crore` (₹60 lakh)
    - Pool B (>24m non-RMBS → **10%**): `15 × 10 % = ₹1.50 crore`
    - Pool C (RMBS, flat **5%** despite 180m): `40 × 5 % = ₹2.00 crore`
    - Pool D (Bullet → **10%** despite 18m): `6 × 10 % = ₹0.60 crore` (₹60 lakh)
    - Total MRR = `0.60 + 1.50 + 2.00 + 0.60 =` **₹4.70 crore**.
  - *Fast:* `(12 + 40) × 0.05 = 2.60`; `(15 + 6) × 0.10 = 2.10`; `2.60 + 2.10 = 4.70 crore`.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions
- **5-Mark Case (Mahanadi Bank, Raipur Head Office):** Mahanadi Bank plans to securitise three standard retail pools through an independent trust SPE named "Apex Asset Trust": (i) **₹20 crore** of 15-year residential home loans (RMBS) disbursed on 1 April 2025 with CERSAI registration completed on 15 June 2025; (ii) **₹10 crore** of 30-month commercial vehicle loans; and (iii) **₹5 crore** of credit card receivables. The bank also wants to count its subordinated Excess Interest Spread (I-O strip) toward MRR and offer the ₹1 crore notes privately to **60 institutional investors** without listing.
  1. Which of the three pools is **ineligible** for securitisation under RBI Directions? *(Ans: **Credit card receivables** — revolving credit facilities are ineligible.)*
  2. For the RMBS home-loan pool, from which date does the **Minimum Holding Period (MHP)** start? *(Ans: **15 June 2025** — full disbursement or CERSAI registration, whichever is later.)*
  3. Calculate the exact **MRR amount** required for (a) the ₹20 crore RMBS pool and (b) the ₹10 crore 30-month commercial vehicle pool. *(Ans: (a) RMBS flat **5%** = **₹1.00 crore**; (b) >24m non-RMBS **10%** = **₹1.00 crore**.)*
  4. Can Mahanadi Bank count its subordinated **I-O strip (EIS)** toward MRR? *(Ans: **No** — EIS/I-O strips never count toward MRR, whether subordinated or not.)*
  5. Can Apex Asset Trust skip stock-exchange listing while offering notes to **60 investors**? *(Ans: **No** — any offer to **50 or more persons** must be listed under SEBI regulations.)*
- **5 Past-Exam Style Questions:**
  1. *(Incorrect-statement)* Which statement about an SPE under RBI's 2025 Securitisation Directions is **incorrect**? (A) The originator cannot hold share capital in the SPE; (B) The SPE board must have ≥4 directors with majority independent; (C) The originator may appoint 1 representative with veto power; (D) Securitisation notes are not insured deposit liabilities. *(Ans: **(C)** — max 1 representative with **no veto power**.)*
  2. *(Figure)* What is the maximum total retained exposure an originator may hold in a securitisation structure, and what is the minimum note ticket size? *(Ans: Max **20%** of total securitisation exposures created; min ticket size **₹1 crore**.)*
  3. *(Order)* For MRR up to 5% of book value, in what mandatory order must the originator retain it? *(Ans: **First Loss Facility (FLF) first → Equity tranche → balance pari passu**; overcollateralisation does not count as FLF.)*
  4. *(Define)* What is a **clean-up call**, and what does **STC** stand for in securitisation? *(Ans: Option for originator to call remaining exposures when outstanding falls below a pre-defined threshold; **Simple, Transparent and Comparable**.)*
  5. *(Incorrect-statement)* Which of the following is **eligible** for securitisation under RBI Directions? (A) Re-securitisation exposure; (B) Synthetic securitisation; (C) Loan with 200 days residual maturity; (D) Eligible 18-month bullet agricultural loan to an individual meeting prior repayment norms. *(Ans: **(D)** — (A)/(B) are prohibited structures and (C) fails the ≥365 days residual maturity rule.)*

## 8. Homework
- *Question:* Module B is complete—from opening a savings account to securitising healthy loans! Next, in Module C, Chethan has to actually market Bhadra Bank's products across Davanagere: what makes marketing a banking **service** completely different from selling soap or cloth? *(Bridges to C1.)*

## Machine-Checked Mapping Table (B22)
```csv
lesson,step,fids,qids
B22,1,F3-199 F3-202 N5-1 N18-24,RBWM-0568 RBWM-0573 RBWM-0578 RBWM-0579 RBWM-0580 RBWM-1482 RBWM-1483 RBWM-1484
B22,2,F3-200 F3-211 N5-6 N5-7 N5-8,RBWM-0581 RBWM-1487
B22,3,F3-203 F3-204 N5-9,RBWM-0582 RBWM-1485 RBWM-1486
B22,4,F3-205 N5-10,
B22,5,F3-206 F3-207 F3-208 F3-209 N5-2 N5-3 N5-4,RBWM-0567 RBWM-0569 RBWM-0570 RBWM-0571 RBWM-0572 RBWM-0574 RBWM-0575 RBWM-0576 RBWM-0577
B22,6,F3-210 F3-212 F3-213 F3-201 N5-5,
```

---

## End-of-Part Review (Dependencies & Class Sizing — B21, B22)
- **Does any class need something taught later?** Neither B21 nor B22 needs any later class; B22 naturally builds on B20's CERSAI registration (`F3-156` → `F3-205`) and B18's bullet-repayment definition (`N13-14` → `N5-9`).
- **Too full or too thin?** **B21 is slightly thin on past questions** (22 facts, 13 questions, 2 `CHECK` items — keep it crisp and focused on elements, Simon's phases, humanistic/organisational issues, and the MIS Committee fix); **B22 is right-sized and high-yield** (26 facts, 22 questions, dominated by MRR/SPE/eligibility).
