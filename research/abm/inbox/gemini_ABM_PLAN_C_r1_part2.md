# ABM PLAN C r1 (Part 2 of 3): Module C Lesson Plans — C11 to C21

Companion file to from_gemini_ABM_PLAN_C_r1.md (C01–C10) and from_gemini_ABM_PLAN_C_r1_part3.md (C22–C31 + Audit & 70-Row Coverage Table).

## Lesson C11 — Assessing Working Capital: MPBF, Turnover, and Cash Budget

- **Sub-topics**: C3.4 (Assessment of Working Capital — Tandon Committee MPBF Methods I, II, III; Chore Committee; Nayak Committee Turnover Method; Cash Budget Method; Drawing Power)

- **Recalls**: Working Capital, NWC, and Current Ratio from C10.

1.  **Goal**: After this lesson, an officer can compute Maximum Permissible Bank Finance (MPBF) under Tandon Methods I & II, Turnover (Nayak) Method, and Cash Budget Method, and calculate monthly Drawing Power (DP) on the basic exam calculator.

2.  **Opening**: An MSE manufacturer projects ₹4 crore in annual turnover and asks for a ₹1.10 crore Cash Credit limit, while a mid-corporate submits Current Assets of ₹200 lakh and Other Current Liabilities of ₹60 lakh. How much bank finance can you legally sanction under Nayak vs. Tandon Method II?

3.  **Teaches, in order**:

    - **C3.4 — Four Assessment Methods & Drawing Power**:

      - **Tandon Committee MPBF (Working Capital Gap WCG = TCA − OCL)**:

        - **Method I**: Borrower brings **25% of WCG** from long-term NWC → MPBF = 75% of WCG (minimum Current Ratio ≥ 1.17).

        - **Method II** *(standard for larger borrowers, recommended by Chore Committee)*: Borrower brings **25% of Total Current Assets (TCA)** from long-term NWC → MPBF = WCG − 25% of TCA (minimum Current Ratio ≥ **1.33**).

        - **Method III**: Borrower funds 100% of Core Current Assets + 25% of remaining CA (not practically adopted by RBI).

      - **Nayak Committee (Turnover Method)** *(for MSEs up to ₹5 crore fund-based WC limit)*: Working Capital requirement = **25% of projected annual turnover**; Bank finance = **20%** of turnover; Borrower's margin (NWC) = **5%** of turnover. *(For digital-mode sales, RBI allowed higher 30% WC / 24% bank / 6% margin in specific MSE circulars — note as trap/update.)*

      - **Cash Budget Method**: Used for **seasonal industries** (sugar, tea, construction, software/IT) — peak monthly cash deficit determines the sanctioned limit.

      - **Drawing Power (DP)**: DP = (Paid Stock × (1 − Stock Margin)) + (Eligible Debtors × (1 − Debtor Margin)); always deduct unpaid creditors from stock first so the bank does not finance unpaid stock! Sanctioned limit vs. DP: borrower can draw the **lower** of the two.

4.  **Confusions**:

    - *Wrong belief*: Under Tandon Method II, the borrower's 25% margin is 25% of the Working Capital Gap. → *One-line test*: **Method I** = 25% of **WCG**; **Method II** = 25% of **Total Current Assets (TCA)**!

    - *Wrong belief*: Under the Nayak Committee method, the bank finances 25% of projected turnover. → *One-line test*: **25%** is the *total* WC need — split **20% Bank + 5% Borrower margin**.

    - *Wrong belief*: Drawing Power is calculated on Total Stock without subtracting Sundry Creditors. → *One-line test*: Always compute **Paid Stock = Total Stock − Unpaid Creditors** first, then apply the margin.

    - *Wrong belief*: If Drawing Power exceeds the Sanctioned Limit, the borrower can draw up to DP. → *One-line test*: Operative limit is always the **LOWER** of Sanctioned Limit and Drawing Power.

5.  **Picture**: A **3-Box Assessment Comparison** (Tandon I/II: 25% WCG vs. 25% TCA, Nayak MSE: 25% = 20% Bank + 5% Margin, Cash Budget: Peak Deficit Month) above a **Drawing Power Funnel** (Stock − Creditors → −Margin + Eligible Debtors → −Margin = DP).

6.  **Sums**:

    - **Sum 1 — Tandon Method I & II**:

      - *Data*: TCA = ₹200L, Other Current Liabilities (OCL) = ₹60L → WCG = 200 − 60 = ₹140L.

      - *Method I*: Min NWC = 25% × 140 = ₹35L; MPBF = 140 − 35 = ₹105L (or 75% × 140 = 105).

      - *Method II*: Min NWC = 25% × 200 = ₹50L; MPBF = 140 − 50 = ₹90L. Resulting Current Ratio = 200 ÷ (60 + 90) = 200 ÷ 150 = 1.33.

      - *Check 2*: 50 (NWC) + 60 (OCL) + 90 (MPBF) = 200 (TCA). Exact.

    - **Sum 2 — Nayak Turnover Method**:

      - *Data*: Projected Turnover = ₹400L → Total WC (25%) = ₹100L; Bank Limit (20%) = ₹80L; Borrower Margin (5%) = ₹20L. *Check*: 80 + 20 = 100.

    - **Sum 3 — Drawing Power**:

      - *Data*: Stock = ₹100L, Sundry Creditors = ₹20L (Stock margin 25%); Eligible Debtors = ₹60L (Debtor margin 40%).

      - *Calculation*: Paid Stock = 100 − 20 = ₹80L → Eligible (75%) = ₹60L. Eligible Debtors (60%) = ₹36L. DP = 60 + 36 = ₹96 lakh. *Check*: 80 × 0.75 = 60; 60 × 0.60 = 36; 60 + 36 = 96. Exact.

7.  **How it is asked**:

    - Compute MPBF under Tandon Method I and Method II, plus resulting Current Ratio. *(**Case study** & **without options** numerical; bank \[C3.4\], 10 cycles, **62 rows** — \#1 numerical topic in Working Capital!)*

    - Compute MSE working-capital limit under Nayak Committee (25% / 20% / 5%). *(MCQ & numerical; bank \[C3.4\])*

    - Compute Drawing Power after deducting creditors and margins. *(**Case study** & numerical; bank \[C3.4\])*

    - Match industries (sugar/tea/construction) to the Cash Budget Method. *(MCQ; bank \[C3.4\])*

8.  **Case**: *(5-mark exam style)* A borrower submits TCA = ₹300L, OCL = ₹80L, Existing NWC = ₹60L; Stock = ₹140L (Creditors ₹40L, margin 25%), Debtors = ₹100L (₹20L older than 90 days ineligible; margin 40%). Questions: (1) WCG (₹220L). (2) MPBF under Method I (₹165L). (3) MPBF under Method II (220 − 75 = ₹145L; note NWC shortfall = 75 − 60 = ₹15L must be brought in!). (4) Drawing Power ((100×0.75) + (80×0.60) = 75 + 48 = ₹123L).

9.  **Check before the script**: Per C1_status.md, C3.4 formulas sit in the Formulas table and rest on worked sums + bank questions; verify Chore Committee & Nayak MSE digital-sales circular limit before locking claims.csv.

10. **Homework**: What if the borrower is an IT/software firm with zero raw material and zero factory stock — how do banks finance its working capital? *(Answered in C12 warm-up.)*

## Lesson C12 — IT & Software Finance and Other Working-Capital Issues

- **Sub-topics**: C3.5 (Financing of IT & Software Industry), C3.10 (Loan System for Delivery of Bank Credit & Other WC Issues)

- **Recalls**: Cash Budget Method from C11.

1.  **Goal**: After this lesson, an officer can appraise asset-light IT/software borrowers using Cash Budget & receivables metrics and apply RBI's Loan System for Delivery of Bank Credit (minimum 60% WCDL for large borrowers).

2.  **Opening**: A fast-growing software exporter with ₹25 crore in receivables and zero physical inventory asks for a ₹5 crore working-capital facility, while a ₹200 crore corporate borrower wants 100% of its working capital as a flexible Cash Credit account. What rules govern both?

3.  **Teaches, in order**:

    - **C3.5 — IT & Software Finance**: Asset-light nature (manpower salaries = main cost, no raw material/inventory), assessment via **Cash Budget Method** or **Turnover/Receivables Method**, project milestones, attrition & IP risks, export receivables & ECGC cover.

    - **C3.10 — Loan System for Delivery of Bank Credit & WC Issues** *(8 verified RBI fact rows)*:

      - RBI Loan System rules (RBI/2018-19/87 / current Credit Facilities Master Direction): for borrowers with aggregate fund-based working-capital limits of **₹150 crore and above** from the banking system, at least **60%** must be delivered as a **Working Capital Demand Loan (WCDL)** (loan component) and max **40%** as Cash Credit (CC), to enforce credit discipline and reduce bank liquidity risk.

      - Ad-hoc limits, peak/non-peak season limits, commitment charges on unutilised portion.

4.  **Confusions**:

    - *Wrong belief*: IT/software firms are appraised via Tandon MPBF on raw material and WIP. → *One-line test*: Software firms have **no physical inventory** — banks use **Cash Budget** or **Receivables/Turnover** assessment.

    - *Wrong belief*: The 60% WCDL loan-component rule applies to all working-capital borrowers. → *One-line test*: RBI's mandatory **60% WCDL** floor applies to borrowers with aggregate fund-based WC limits of **₹150 crore and above**.

    - *Wrong belief*: Cash Credit is better for bank liquidity management than WCDL. → *One-line test*: **WCDL** has a fixed tenure/drawdown, improving bank ALM and preventing sudden unpredicted CC drawals.

5.  **Picture**: A **Split Bar** showing a ₹200 crore WC Limit carved into **≥60% WCDL (Fixed-Tenure Loan)** + **≤40% Cash Credit**, beside an **Asset-Light IT Borrower Card** (Salaries + Receivables + Cash Budget).

6.  **Sums**:

    - **WCDL Minimum Loan Component**:

      - *Data*: Corporate borrower has aggregate fund-based WC limits of **₹200 crore**.

      - *Calculation*: Minimum WCDL (60%) = 200 × 60 % = ₹120 crore; Maximum CC (40%) = ₹80 crore. *Check*: 120 + 80 = 200. Exact.

7.  **How it is asked**:

    - State the aggregate WC threshold (₹150 crore) and minimum loan component (60% WCDL) under RBI's Loan System. *(MCQ / **without options** numeric recall; bank \[C3.10\], 14 rows)*

    - Identify the working-capital assessment method and key risks for IT/software companies. *(MCQ; bank \[C3.5\], 8 rows)*

8.  **Case**: A borrower has ₹180 crore in aggregate fund-based WC limits across 3 banks and insists on keeping ₹100 crore in Cash Credit and ₹80 crore in WCDL. Questions: (1) Does RBI's Loan System rule apply? (2) What is the minimum WCDL required (60% × 180 = ₹108 crore)? (3) By how much must CC be cut (₹28 crore)?

9.  **Check before the script**: C3.10 RBI rows are verified in C1_status.md; C3.5 (IT/software finance) has no primary RBI circular yet — verify RBI's historical guidelines on IT/software finance before locking claims.csv.

10. **Homework**: Instead of lending against open book debts in a Cash Credit account, how do banks finance trade via Bills and RBI's TReDS platform? *(Answered in C13 warm-up.)*

## Lesson C13 — Bills, Discounting Rules, and TReDS

- **Sub-topics**: C3.6 (Bills Finance — Purchase, Discounting, Negotiation), C3.7 (RBI Rules on Bill Discounting), C3.8 (TReDS — Trade Receivables Discounting System)

- **Recalls**: Fund-based credit facilities from C02.

1.  **Goal**: After this lesson, an officer can separate Bill Purchase (demand) from Bill Discounting (usance), compute exact bill discount proceeds on the basic calculator, apply RBI's bill-finance safeguards, and state TReDS 2026 rules.

2.  **Opening**: An MSME auto-component supplier raises a 73-day ₹10 lakh invoice on a large listed automaker. Instead of waiting 73 days, it uploads the invoice on TReDS and receives immediate cash without recourse. How does TReDS work, and what stops fake "accommodation bills"?

3.  **Teaches, in order**:

    - **C3.6 — Bill Purchase vs. Bill Discounting**:

      - **Demand / Sight Bill** → **Bill Purchase** (payable on presentation).

      - **Usance / Time Bill** → **Bill Discounting** (payable after a fixed tenor, e.g., 60/90 days; interest/discount deducted upfront).

      - **Clean** (no transport documents) vs. **Documentary** bills (attached lorry receipt/BL/invoice); **DA** (Documents against Acceptance) vs. **DP** (Documents against Payment); **Factoring** vs. **Forfaiting**.

    - **C3.7 — RBI Bill Discounting Rules**: Only genuine trade bills (no **accommodation/kite bills**); bills drawn under LC; no rediscounting of bills discounted by NBFCs except specified commercial vehicle/two-wheeler/equipment exceptions; strict end-use and drawee-wise limits.

    - **C3.8 — TReDS (RBI TReDS Directions, 2026 — rbi.org.in 13526, 25 fact rows)**:

      - Electronic platform for financing/discounting trade receivables of **MSMEs** against **Corporate, PSU, and Government Department buyers**.

      - **Factoring Units (FUs)**: uploaded by MSME seller or buyer, accepted by buyer, bid on by multiple **Financiers** (banks, NBFC-Factors, other permitted financiers).

      - **Without recourse** to the MSME seller (credit risk shifts to the large buyer!).

      - Mandatory onboarding threshold for large corporate buyers (turnover threshold per MCA/RBI notifications) and **2026 TReDS updates** (insurance facilities on TReDS, secondary market trading of FUs, expanded financier pool).

4.  **Confusions**:

    - *Wrong belief*: Demand bills are "discounted" and usance bills are "purchased". → *One-line test*: **Demand (sight)** = **Purchased**; **Usance (time)** = **Discounted** (interest deducted for the usance period).

    - *Wrong belief*: On TReDS, if the large corporate buyer defaults, the bank recovers from the MSME seller. → *One-line test*: TReDS financing is strictly **without recourse to the MSME seller** — the financier takes the buyer's credit risk.

    - *Wrong belief*: Accommodation bills are eligible for bank bill discounting. → *One-line test*: **Accommodation bills** have no underlying trade movement of goods and are **prohibited** for bank discounting.

5.  **Picture**: A **TReDS 3-Party Triangle** (MSME Seller → uploads Invoice → Large Corporate Buyer accepts FU → Financiers bid → Cash paid WITHOUT RECOURSE to MSME) beside a **Demand vs. Usance Bill** split card.

6.  **Sums**:

    - **Usance Bill Discounting Proceeds**:

      - *Data*: Face Value = **₹10,00,000**, Usance = **73 days** (365-day year), Discount Rate = **12% p.a.**

      - *Calculation*: Discount = 10,00,000 × 12% × (73 ÷ 365) = 1,20,000 × 0.2 = ₹24,000. Net Proceeds = 10,00,000 − 24,000 = ₹9,76,000.

      - *Calculator keys*: 1000000 × 12 % × 73 ÷ 365 = 24000; 1000000 − 24000 = 976000. *Double-check*: 73 ÷ 365 = 1/5; 12% ÷ 5 = 2.4%; 2.4% × 10,00,000 = 24,000. Exact.

7.  **How it is asked**:

    - Distinguish Bill Purchase vs. Bill Discounting, DA vs. DP, and Accommodation Bills. *(MCQ; bank \[C3.6\] / \[C3.7\], 13 rows)*

    - State TReDS eligibility (MSME sellers, corporate/PSU buyers), without-recourse feature, and Factoring Units. *(MCQ & case; bank \[C3.8\], 13 rows)*

    - Compute net proceeds of a discounted usance bill. *(Numerical; bank \[C3.6\])*

8.  **Case**: An MSME supplies ₹15 lakh of electrical panels to a PSU on 60 days' credit and discounts the accepted Factoring Unit on TReDS with Bank X at 9% p.a. On Day 60, the PSU delays payment. Questions: (1) Can Bank X debit the MSME's account? (2) What is the electronic instrument traded on TReDS called (Factoring Unit)? (3) Can a large non-MSME company act as a *seller* on TReDS?

9.  **Check before the script**: Per C1_status.md, verify all 22 rows of **RBI TReDS Directions 2026 (rbi.org.in 13526)** directly on rbi.org.in (including current buyer turnover onboarding threshold and 2026 insurance/secondary-market clauses) before locking claims.csv.

10. **Homework**: What if a buyer doesn't want cash today, only the bank's written promise to pay if the buyer defaults — how do Bank Guarantees and Letters of Credit work? *(Answered in C14 warm-up.)*

## Lesson C14 — Non-Fund Limits: Bank Guarantees and Letters of Credit

- **Sub-topics**: C3.9 (Non-Fund-Based Credit Facilities — Bank Guarantees, Letters of Credit, Co-Acceptance, RBI Guidelines)

- **Recalls**: Fund-based vs. Non-fund-based split from C02; BFM A08–A10 cross-reference for deep UCP 600 rules.

1.  **Goal**: After this lesson, an officer can distinguish Financial, Performance, and Deferred Payment Guarantees, apply RBI's BG/LC prudential rules (no unbacked BG for non-constituents, claim-period rules, invocation payment), and assess LC working-capital limits.

2.  **Opening**: A contractor's ₹2 crore Performance Bank Guarantee is invoked by a Government department on the last day of its validity. The contractor begs the Branch Manager to hold payment because "the department's claim is unfair." Must the bank pay immediately?

3.  **Teaches, in order**:

    - **C3.9 — Bank Guarantees (BGs)** *(12 verified RBI fact rows)*:

      - **Types**: **Financial Guarantee** (guarantees payment of money, e.g., earnest money/tax), **Performance Guarantee** (guarantees contract execution), **Deferred Payment Guarantee (DPG)** (guarantees capital-goods instalments — appraised like a Term Loan, linked to C15).

      - **Independence principle**: BG is an independent contract between Bank and Beneficiary — on valid invocation within validity/claim period, bank MUST pay immediately without getting dragged into the underlying commercial dispute (barring egregious fraud / irretrievable injustice).

      - **RBI BG safeguards**: Maturity ordinarily ≤ **10 years** (exceptions for long-term infrastructure with Board policy); **claim period** ≥ 1 year (Contract Act s. 28 amendment); unsecured guarantees ceiling; no BG/LC for non-constituents without full appraisal & security.

    - **C3.9 — Letters of Credit (LCs)**:

      - **Parties**: Applicant (Buyer), Issuing Bank, Advising Bank, Confirming Bank, Beneficiary (Seller), Negotiating Bank.

      - **Types**: Revocable vs. Irrevocable (all UCP 600 LCs are irrevocable unless stated), Confirmed, Transferable, Revolving, Red Clause (packing advance), Green Clause (advance + storage), Back-to-Back, Standby LC.

      - **Credit appraisal of LC**: based on annual raw-material purchases on LC, lead time + usance period, cash margin, and **devolvement** risk (when LC devolves, non-fund converts into fund-based liability).

4.  **Confusions**:

    - *Wrong belief*: A bank can refuse to honour a valid BG invocation because the buyer says the seller supplied defective goods. → *One-line test*: Both BGs and LCs are **independent contracts** — banks deal in **documents/demand**, not underlying goods.

    - *Wrong belief*: A Red Clause LC is a warning that the borrower is an NPA. → *One-line test*: **Red Clause** authorises pre-shipment advance to the exporter; **Green Clause** adds warehousing/storage cover.

    - *Wrong belief*: A Deferred Payment Guarantee (DPG) is appraised like a short-term Cash Credit limit. → *One-line test*: A **DPG** backs multi-year machinery instalments and is appraised strictly like a **Term Loan** (DSCR & project viability).

5.  **Picture**: A **Non-Fund to Fund Flip Diagram** showing a **BG/LC Shield** (Applicant ↔ Beneficiary commercial contract separate from Bank ↔ Beneficiary independent promise) with a red lightning bolt labelled **Invocation / Devolvement → Instant Fund-Based Liability**.

6.  **Sums**:

    - **LC Limit Assessment (Simple Annual Purchase Basis)**:

      - *Data*: Annual raw-material purchases under LC = **₹240 lakh**; Lead time (shipment) = **1 month**; Usance period = **2 months** (total cycle = 3 months).

      - *Calculation*: Monthly LC purchases = 240 ÷ 12 = ₹20 lakh. Required LC Limit = 20 × (1 + 2) = ₹60 lakh.

      - *Calculator keys*: 240 ÷ 12 = 20; 20 × 3 = 60. *Double-check*: 3 ÷ 12 = 1/4; 240 ÷ 4 = ₹60 lakh. Exact.

7.  **How it is asked**:

    - Distinguish Financial, Performance, and Deferred Payment Guarantees, and RBI's BG payment/validity rules. *(MCQ & **case study**; bank \[C3.9\], 11 cycles, **48 rows**!)*

    - Identify LC types (Red Clause, Green Clause, Confirmed, Transferable, Revolving, Back-to-Back, Standby) and UCP 600 roles of banks. *(MCQ; bank \[C3.9\])*

    - Compute required LC limit from annual purchases, lead time, and usance period. *(Numerical; bank \[C3.9\])*

8.  **Case**: A borrower imports ₹360 lakh of steel annually on 60-day usance LCs with a 30-day shipping lead time (total 3 months). One ₹30 lakh LC devolves on maturity because the borrower lacks cash. Questions: (1) What LC limit should have been assessed (₹90 lakh)? (2) Does the devolved ₹30 lakh remain non-fund or become a fund-based liability? (3) Can the Issuing Bank delay payment to the Negotiating Bank if documents strictly comply with UCP 600?

9.  **Check before the script**: C3.9 RBI rows are verified in C1_status.md. Cross-reference BFM A08–A10 so UCP 600 terminology stays 100% consistent across courses.

10. **Homework**: Working capital finances day-to-day inventory and receivables — what changes when a borrower asks for a 7-year loan to build an entire factory? *(Answered in C15 warm-up.)*

## Lesson C15 — Term Loans and Deferred Payment Guarantees

- **Sub-topics**: C4.1 (Term Loans — Features & Difference from WC), C4.2 (Project Cost, Means of Finance & Promoter Margin), C4.3 (Deferred Payment Guarantees & Repayment Structuring)

- **Recalls**: DPG basics from C14; Leverage ratios from C08.

1.  **Goal**: After this lesson, an officer can contrast Term Loan vs. Working Capital appraisal, assemble a Project Cost & Means of Finance table (including IDC and WC margin), and structure moratorium, repayment instalments, and DPG schedules.

2.  **Opening**: A borrower wants a ₹10 crore Term Loan to set up a cold-storage plant that will take 18 months to build before earning a single rupee. Why must the bank include "Interest During Construction" inside Project Cost and grant an 18-month moratorium?

3.  **Teaches, in order**:

    - **C4.1 — Term Loans vs. Working Capital**: Term Loan = medium/long-term (typically 3–10+ years) for capital assets (land, building, machinery), repaid out of **future cash accruals (PAT + Depreciation)**, not asset liquidation; Working Capital = short-term revolving facility repaid from the operating cycle.

    - **C4.2 — Project Cost & Means of Finance**:

      - **Cost of Project**: Land & site development, Civil works/building, Plant & machinery, Miscellaneous fixed assets, Technical know-how, Preliminary & pre-operative expenses, **Interest During Construction (IDC)**, **Contingencies**, and **Margin Money for Working Capital** (long-term NWC margin!).

      - **Means of Finance**: Promoter Equity / Internal Accruals (margin, typically 25–33%), Term Loans, Subsidies, Debentures/Preference capital — **Cost of Project MUST equal Means of Finance**; Debt–Equity Ratio check (standard ~2:1).

    - **C4.3 — Repayment Structuring & DPGs**: **Moratorium / Holiday period** (construction + stabilisation, no principal repayment, interest serviced or funded via IDC); ballooning vs. equal principal vs. EMI schedules; **Deferred Payment Guarantee (DPG)** — guarantees instalment + interest payments to machinery supplier; appraised identically to a Term Loan.

4.  **Confusions**:

    - *Wrong belief*: Margin money for Working Capital does not belong in Project Cost. → *One-line test*: The borrower's initial 25% NWC stake is a **long-term requirement** — it MUST be budgeted inside **Project Cost**.

    - *Wrong belief*: Moratorium means interest is waived during construction. → *One-line test*: Moratorium defers **principal** repayment; **interest** is either paid during construction or capitalised as **IDC**.

    - *Wrong belief*: Term loans are repaid from Current Assets. → *One-line test*: Term loans are repaid from **Cash Accruals (PAT + Depreciation)** over the project's economic life.

5.  **Picture**: A **Project Balance Twin-Column** (Left: Cost of Project \[Land + Machinery + IDC + WC Margin\] = Right: Means of Finance \[Equity + Term Loan\]) above a **Timeline Strip** (Construction / Moratorium → Commercial Operations Date \[COD\] → Repayment Period).

6.  **Sums**:

    - **Equal-Principal Term Loan / DPG Instalment Schedule**:

      - *Data*: Term Loan / DPG Principal = **₹50 lakh**, Interest = **10% p.a.** on reducing balance, repaid in **5 equal annual principal instalments** after moratorium.

      - *Calculation*: Annual principal = 50 ÷ 5 = ₹10 lakh.

        - Year 1: Principal ₹10L + Interest (10% × 50 = ₹5L) = **₹15 lakh** (Closing balance ₹40L).

        - Year 2: Principal ₹10L + Interest (10% × 40 = ₹4L) = **₹14 lakh** (Closing balance ₹30L).

      - *Double-check*: Total interest over 5 yrs = 5 + 4 + 3 + 2 + 1 = ₹15 lakh; Total outflow = 50 + 15 = ₹65 lakh. Exact.

7.  **How it is asked**:

    - Identify items included in Cost of Project (especially IDC and Margin Money for WC) and Means of Finance. *(MCQ; bank \[C4.2\], 22 rows)*

    - Distinguish Term Loan appraisal from Working Capital appraisal, and explain DPG appraisal. *(MCQ & case; bank \[C4.1\] / \[C4.3\], 30 rows)*

    - Compute equal-principal / DPG instalment and interest schedule. *(Numerical; bank \[C4.3\])*

8.  **Case**: A food-processing unit estimates Land & Building ₹3 cr, Machinery ₹5 cr, Pre-operative & IDC ₹1 cr, and WC Margin ₹1 cr (Total Cost = ₹10 cr). Promoters bring ₹2.5 cr equity and seek a ₹7.5 cr Term Loan. Questions: (1) What is the Project Debt–Equity Ratio (7.5 ÷ 2.5 = 3:1)? (2) If the bank's policy caps D/E at 2:1, how much extra equity must promoters bring (Total Equity needed = 10 ÷ 3 = ₹3.33 cr → +₹0.83 cr)?

9.  **Check before the script**: Per C1_status.md, C4.1–C4.3 have no primary RBI circular yet — verify standard project-finance definitions before locking claims.csv.

10. **Homework**: Once Project Cost and Means of Finance balance on paper, how do you test whether the project actually generates enough cash to survive — using DSCR, NPV, IRR, and Break-Even? *(Answered in C16 warm-up.)*

## Lesson C16 — Project Appraisal: DSCR, NPV, IRR, and Break-Even

- **Sub-topics**: C4.4 (Technical, Commercial, Financial & Economic Appraisal — DSCR, Break-Even Point, Payback, NPV, IRR, Sensitivity Analysis)

- **Recalls**: Cash Accruals (PAT + Depreciation) and Term Loan schedules from C15.

1.  **Goal**: After this lesson, an officer can compute and interpret DSCR, Break-Even Point (units & rupees), Payback Period, NPV, and IRR on the basic 8-function exam calculator and run sensitivity checks.

2.  **Opening**: A ₹10 crore project promises a 22% IRR, yet in Year 2 its Debt Service Coverage Ratio drops to 0.95. Why does a bank reject a high-IRR project when DSCR falls below 1.0?

3.  **Teaches, in order**:

    - **C4.4 — Four Appraisal Pillars & Core Financial Viability Tools**:

      - Technical feasibility (technology, location, capacity), Commercial/Market viability (demand, competition), Managerial competence, and Financial viability.

      - **DSCR (Debt Service Coverage Ratio)**: (PAT + Depreciation + Interest on Term Loan) ÷ (Interest on Term Loan + Term Loan Principal Instalment). Benchmark: average DSCR ≥ **1.50 to 1.75**, and **never below 1.0** in any single year!

      - **Break-Even Point (BEP)**: Contribution per unit = Selling Price − Variable Cost; BEP (units) = Fixed Cost ÷ Contribution per unit; BEP (₹) = Fixed Cost ÷ P/V Ratio (where P/V Ratio = Contribution ÷ Sales). Lower BEP = higher Margin of Safety!

      - **Payback Period**: years to recover initial investment (ignores time value of money & post-payback cash flows).

      - **NPV (Net Present Value)**: Sum of Present Values of Cash Inflows − Initial Outflow (accept if NPV \> 0).

      - **IRR (Internal Rate of Return)**: discount rate where NPV = 0 (accept if IRR \> Cost of Capital / Hurdle Rate).

      - **Sensitivity Analysis**: testing DSCR/NPV if sales fall 10%, costs rise 5%, or COD delays by 6 months.

4.  **Confusions**:

    - *Wrong belief*: Interest on Term Loan is NOT added back in the DSCR numerator. → *One-line test*: **Interest is in BOTH numerator and denominator** of DSCR: (PAT + Dep + Int) ÷ (Int + Principal) — because PAT already deducted interest!

    - *Wrong belief*: A higher Break-Even Point is better for a project. → *One-line test*: **Lower BEP** means the factory covers fixed costs sooner and has a bigger **Margin of Safety**.

    - *Wrong belief*: Payback Period accounts for the time value of money. → *One-line test*: Simple **Payback** ignores time value of money and cash flows after payback; **NPV and IRR** discount all cash flows.

    - *Wrong belief*: Average DSCR of 1.80 is safe even if Year 1 DSCR is 0.85. → *One-line test*: A borrower defaults in Year 1 if Year 1 DSCR \< 1.0 — check **minimum annual DSCR**, not just the average!

5.  **Picture**: A **4-Gauge Project Cockpit**: Gauge 1 **DSCR** (Cash Accrual + Int ÷ Debt Service, green ≥ 1.5), Gauge 2 **BEP Cross** (Total Revenue crossing Total Cost), Gauge 3 **NPV Bar** (PV Inflows − Outflow \> 0), Gauge 4 **IRR vs. Cost of Capital**.

6.  **Sums**:

    - **Sum 1 — DSCR**:

      - *Data*: PAT = ₹30L, Depreciation = ₹10L, Term Loan Interest = ₹10L, Principal Instalment = ₹15L.

      - *Calculation*: Numerator = 30 + 10 + 10 = ₹50L; Denominator = 10 + 15 = ₹25L; DSCR = 50 ÷ 25 = 2.00. *Check*: 2.00 × 25 = 50. Exact.

    - **Sum 2 — Break-Even Point**:

      - *Data*: Fixed Cost = ₹60,00,000, Selling Price = ₹500/unit, Variable Cost = ₹300/unit.

      - *Calculation*: Contribution = 500 − 300 = ₹200/unit; BEP (units) = 60,00,000 ÷ 200 = 30,000 units; BEP (₹) = 30,000 × 500 = ₹150 lakh (or P/V = 200 ÷ 500 = 40%; 60L ÷ 0.40 = ₹150L). *Check*: 30,000 × 200 = 60,00,000. Exact.

    - **Sum 3 — NPV at 10% (2-year project)**:

      - *Data*: Initial Outflow = ₹100L; Year 1 Inflow = ₹66L; Year 2 Inflow = ₹60.5L; Discount rate = 10%.

      - *Calculation*: PV1 = 66 ÷ 1.1 = ₹60L; PV2 = 60.5 ÷ 1.1 ÷ 1.1 = ₹50L; NPV = (60 + 50) − 100 = +₹10.00 lakh (Accept!).

      - *Calculator keys*: 66 ÷ 1.1 = 60 (M+); 60.5 ÷ 1.1 ÷ 1.1 = 50 (M+); MR − 100 = 10. Exact.

7.  **How it is asked**:

    - Compute DSCR (annual & average), Break-Even Point (units/value/margin of safety), NPV, and Payback Period from project tables. *(**Case study** & **without options** numerical; bank \[C4.4\], 11 cycles, **50 rows** — top numerical topic in Term Loans!)*

    - Compare NPV vs. IRR vs. Payback Period and explain Sensitivity Analysis. *(MCQ; bank \[C4.4\])*

8.  **Case**: *(5-mark exam style)* A ₹100L machine yields PAT ₹25L, Dep ₹15L, Interest ₹10L, and Principal repayment ₹25L in Year 1; Fixed Costs = ₹40L, Price = ₹250, Variable Cost = ₹150. Questions: (1) Year 1 DSCR (50 ÷ 35 = 1.43). (2) BEP in units (40,00,000 ÷ 100 = 40,000 units) and rupees (₹100L). (3) If sales drop so PAT falls by ₹15L, what happens to DSCR (35 ÷ 35 = 1.00 — zero cushion!).

9.  **Check before the script**: Per C1_status.md, C4.4 rests on worked sums and recalled questions — double-check every formula in numericals.md via two independent Python checks before script lock.

10. **Homework**: Standard factories take 1–2 years to build; what special RBI rules govern 20-year roads, power plants, and ports? *(Answered in C17 warm-up.)*

## Lesson C17 — Infrastructure Projects and RBI Project Finance Rules

- **Sub-topics**: C4.5 (Infrastructure Financing — PPP Models, Takeout Financing, DCCO Extensions & RBI Project Finance Directions)

- **Recalls**: Project Cost, IDC, Moratorium, and DSCR from C15–C16.

1.  **Goal**: After this lesson, an officer can distinguish PPP models (BOT, BOOT, HAM, Annuity), explain Takeout Financing and 5/25 flexible structuring, and apply RBI's Project Finance / DCCO extension and provisioning norms.

2.  **Opening**: A ₹1,200 crore national highway project under HAM suffers a 14-month land-acquisition delay past its original Date of Commencement of Commercial Operations (DCCO). Does the account turn NPA immediately, or can the bank extend DCCO — and what extra provision applies?

3.  **Teaches, in order**:

    - **C4.5 — Infrastructure & Project Finance** *(29 verified RBI fact rows!)*:

      - **Unique risks**: long gestation, land/environmental clearances, tariff/off-take risk, asset-liability mismatch (ALM) for banks funding 15–20 yr assets with 3–5 yr deposits.

      - **PPP Models**: **BOT** (Build–Operate–Transfer — Toll vs. Annuity), **BOOT** (Build–Own–Operate–Transfer), **HAM** (Hybrid Annuity Model — 40% Govt grant during construction + 60% annuity over concession), **EPC** (Engineering, Procurement, Construction — pure Govt-funded contract).

      - **ALM & Structuring Tools**: **Takeout Financing** (long-term institution like NaBFID/IIFCL takes over loan post-COD), **Flexible Structuring (5/25)** (amortisation matched to 20–25 yr economic life with periodic 5-year refinancing), **Infrastructure Bonds** (exempt from CRR/SLR/PSL subject to RBI rules).

      - **DCCO (Date of Commencement of Commercial Operations) & RBI Project Finance Directions (2025–26)**: permissible DCCO deferment windows (infrastructure vs. non-infrastructure; court/litigation vs. non-litigation delays), cost-overrun funding caps, and standard-asset provisioning during construction vs. operational phase.

4.  **Confusions**:

    - *Wrong belief*: In HAM (Hybrid Annuity Model), the developer funds 100% of the highway cost. → *One-line test*: In **HAM**, Government pays **40%** during construction and the developer/bank funds **60%** repaid via semi-annual annuities.

    - *Wrong belief*: Any delay beyond original DCCO automatically keeps an infrastructure loan Standard forever. → *One-line test*: DCCO extension is strictly **time-capped** under RBI Project Finance Directions and triggers **higher standard-asset provisioning**; beyond the cap, the account downgrades to NPA.

    - *Wrong belief*: Takeout financing means the bank takes over the borrower's factory. → *One-line test*: **Takeout financing** means a long-term lender (e.g., IIFCL/NaBFID) buys out the commercial bank's infrastructure loan after construction risk ends, solving the bank's ALM mismatch.

5.  **Picture**: A **20-Year Infrastructure Bridge** showing Construction Phase (High Risk / DCCO Clock / Higher Provision) → COD Milestone → Operational Phase (Annuity/Toll Cash Flows + Takeout Refinancing).

6.  **Sums**: None (regulatory structure & DCCO-timeline lesson; provisioning sums are mastered in C25).

7.  **How it is asked**:

    - Distinguish BOT (Toll/Annuity), BOOT, HAM, and EPC models. *(MCQ; bank \[C4.5\], 8 cycles, 17 rows)*

    - State RBI's DCCO extension limits and provisioning rules for infrastructure vs. non-infrastructure projects. *(MCQ & **case study**; bank \[C4.5\])*

    - Explain Takeout Financing and 5/25 flexible structuring to address ALM mismatch. *(MCQ; bank \[C4.5\])*

8.  **Case**: A bank finances a ₹500 crore toll road (Original DCCO: 31 Mar 2027) and a ₹200 crore hotel (Non-infra). Both face a 15-month delay due to contractor disputes (non-litigation). Questions: (1) Which project has a longer permissible DCCO extension window under RBI Project Finance Directions? (2) How does Takeout Financing help the bank once the road starts collecting tolls?

9.  **Check before the script**: All 29 C4.5 RBI Project Finance rows are verified word-for-word in C1_status.md — double-check the exact effective date and construction-phase provisioning % of RBI's 2025 Project Finance Master Direction before locking claims.csv.

10. **Homework**: Once a loan is sanctioned, what exact legal documents and third-party guarantee clauses ensure the bank can actually enforce recovery in court? *(Answered in C18 warm-up.)*

## Lesson C18 — Loan Documents, Limitation, and Third-Party Guarantees

- **Sub-topics**: C5.1 (Documentation & Law of Limitation), C5.2 (Third-Party Guarantees — Indian Contract Act ss. 126–147)

- **Recalls**: Borrower legal capacity from C02.

1.  **Goal**: After this lesson, an officer can check stamping, execution, and Limitation Act deadlines (3 yrs vs. 12 yrs; s. 18 acknowledgement), and apply Indian Contract Act guarantee rules (co-extensive liability, continuing guarantee, discharge of surety).

2.  **Opening**: A borrower defaulted on a Demand Promissory Note signed 3 years and 2 months ago, and the branch never obtained a Balance Confirmation letter — while on another loan, the branch quietly extended the repayment period without informing the guarantor. Can the bank still sue either one?

3.  **Teaches, in order**:

    - **C5.1 — Documentation & Limitation Act, 1963**:

      - Essential documents: Sanction Letter, Demand Promissory Note (DPN), Loan/Hypothecation Agreement, Mortgage Deed, Board/Partnership resolutions, Letter of Continuity (for running CC accounts).

      - **Stamping** (Indian Stamp Act — before or at execution; unstamped DPN is inadmissible in evidence and cannot even be cured by penalty!), **Registration** (Registration Act — mandatory for non-equitable mortgages & leases \>1 yr).

      - **Limitation Act, 1963**: **3 years** for DPN, loan agreements, and guarantees (from date of document/default/invocation); **12 years** for enforcement of a **mortgage**; **Section 18** (written signed **Acknowledgement of Debt / Revival Letter** before expiry starts a fresh 3-year clock); **Section 19** (part-payment in writing/signed starts fresh clock); **Section 25(3) Contract Act** (fresh written promise to pay a time-barred debt).

    - **C5.2 — Third-Party Guarantees (Indian Contract Act, 1872, ss. 126–147)** *(12 fact rows)*:

      - **3 Parties** (s. 126): Surety (Guarantor), Principal Debtor, Creditor (Bank).

      - **Co-extensive liability (s. 128)**: Surety's liability is co-extensive with the principal debtor — bank can sue the guarantor **directly** without exhausting remedies against the borrower first!

      - **Continuing Guarantee (s. 129)** (covers a series of transactions like Cash Credit; revocable for *future* transactions under s. 130, NOT past dues).

      - **Discharge of Surety**: variance in contract terms without surety's consent (**s. 133**), release/discharge of principal debtor (**s. 134**), compounding/giving time (**s. 135**), losing/impairing security (**s. 141** — discharged to the extent of lost security value).

      - **Right of Subrogation (s. 140)**: upon paying the bank in full, surety steps into the bank's shoes (note 2026 IBC s. 14(3)(b) trap taught in C30: surety cannot sue CD during CIRP moratorium!).

4.  **Confusions**:

    - *Wrong belief*: A bank must sue the borrower and sell his assets first before claiming from the guarantor. → *One-line test*: Under **s. 128 Contract Act**, guarantor's liability is **co-extensive** — the bank can proceed against the guarantor immediately on default.

    - *Wrong belief*: A time-barred debt can be revived by a simple Section 18 Acknowledgement Letter. → *One-line test*: **s. 18 Limitation Act** works **ONLY BEFORE** the 3-year limit expires; after expiry, you need a fresh written promise under **s. 25(3) Contract Act**.

    - *Wrong belief*: An unstamped Demand Promissory Note can be validated later by paying a 10x penalty. → *One-line test*: Under the Indian Stamp Act (s. 35), an unstamped **DPN / Bill of Exchange** CANNOT be cured even on payment of penalty!

    - *Wrong belief*: Limitation period for a mortgage is 3 years. → *One-line test*: **3 years** for DPN/loan/guarantee; **12 years** for enforcing a **mortgage**.

5.  **Picture**: A **Limitation Clock** (3 yrs DPN/Loan/Guarantee with a green s. 18 Revival Reset button before Year 3; 12 yrs Mortgage) beside a **Contract Act Guarantee Triangle** (Bank ↔ Borrower ↔ Surety \[s. 128 Co-extensive\]) with 4 red "Discharge Triggers" (ss. 133, 134, 135, 141).

6.  **Sums**: None (legal & statutory-deadline lesson).

7.  **How it is asked**:

    - State exact limitation periods (3 yrs DPN/loan/guarantee; 12 yrs mortgage) and distinguish s. 18 Acknowledgement vs. s. 25(3) promise. *(MCQ & **without options** year recall; bank \[C5.1\], 9 cycles, 28 rows)*

    - Apply Contract Act sections on surety's co-extensive liability (s. 128), continuing guarantee (s. 129), discharge by variance/lost security (ss. 133, 141), and subrogation (s. 140). *(MCQ & **case study**; bank \[C5.2\], 20 rows)*

8.  **Case**: A bank extends a borrower's repayment tenure by 2 years without informing the guarantor and also fails to renew insurance on the hypothecated factory worth ₹40 lakh, which burns down. Questions: (1) Under which Contract Act sections can the guarantor claim discharge (ss. 133/135 and s. 141)? (2) If the bank holds a valid Equitable Mortgage, how many years does it have to enforce the mortgage (12 years)?

9.  **Check before the script**: Per C1_status.md, verify Contract Act (ss. 126–141) and Limitation Act (ss. 18, 19, Schedule Articles) directly on **India Code** before locking claims.csv.

10. **Homework**: Documents prove the debt exists — how do banks legally lock onto the borrower's gold, stock, deposits, and property via Pledge, Hypothecation, Assignment, Lien, and Mortgage? *(Answered in C19 warm-up.)*

## Lesson C19 — Charges Over Securities, CERSAI, and SARFAESI Possession

- **Sub-topics**: C5.3 (Modes of Creating Charge — Pledge, Hypothecation, Mortgage, Assignment, Lien; RoC & CERSAI Registration), C5.4 (Enforcement & Possession — SARFAESI Act, 2002)

- **Recalls**: Documentation & 12-year mortgage limitation from C18.

1.  **Goal**: After this lesson, an officer can match every asset type to its exact legal charge (Pledge, Hypothecation, Mortgage, Assignment, Lien), state RoC & CERSAI registration rules, and trace every statutory step and timeline of SARFAESI Act s. 13 enforcement.

2.  **Opening**: A borrower defaults on a ₹1.5 crore loan secured by his factory land (Equitable Mortgage) and machinery (Hypothecation). How can the bank take possession and auction the factory **without** waiting years in a civil court?

3.  **Teaches, in order**:

    - **C5.3 — Modes of Creating Charge** *(16 fact rows)*:

      - **Pledge** (Contract Act s. 172): bailment of **movable goods** with **possession transferred to bank** (e.g., gold loans, warehouse receipts).

      - **Hypothecation** (SARFAESI s. 2(1)(n)): charge on **movable assets** where **possession stays with borrower** (e.g., stock, vehicles, machinery).

      - **Mortgage** (Transfer of Property Act s. 58): transfer of interest in **immovable property** — 6 types: Simple, Conditional Sale, Usufructuary, English, **Equitable Mortgage (Deposit of Title Deeds — s. 58(f))**, Anomalous.

      - **Assignment** (TPA s. 130): actionable claims (LIC policies, book debts, government receivables).

      - **Banker's Lien** (Contract Act s. 171 — general lien = implied pledge) vs. **Right of Set-off**.

      - **Registration of Charges**: **RoC** (Companies Act s. 77 — within **30 days** of creation, extendable up to 60/120 days with additional fee); **CERSAI** (SARFAESI s. 26D — **priority of secured creditor** over subsequent/unregistered claims and precondition for Chapter III SARFAESI enforcement!).

    - **C5.4 — SARFAESI Act, 2002 Enforcement** *(10 fact rows)*:

      - **Applicability (s. 31)**: NPA secured debt \> **₹1 lakh** (and unpaid balance ≥ **20%** of principal + interest); **exempts** agricultural land, pledge, lien, vessels/aircraft, hire-purchase/conditional sale.

      - **Step-by-step timeline**:

        1.  **s. 13(2) Demand Notice**: **60 days** to pay in full.

        2.  **s. 13(3A) Borrower Representation**: bank must reply with reasons within **15 days**.

        3.  **s. 13(4) Possession**: symbolic/physical possession (DM/CMM assistance under **s. 14** — order within **30 days**, extendable to 60 days).

        4.  **Sale Notice**: **30 days** public notice for first auction (**15 days** for subsequent sale).

        5.  **s. 13(9) Consortium/Multiple Lenders**: needs consent of secured creditors holding **≥ 60% in value** of outstanding debt!

        6.  **s. 17 DRT Appeal**: borrower can apply to DRT within **45 days** of s. 13(4) measures; **s. 18 DRAT Appeal**: within **30 days** (with **50%** pre-deposit, reducible to **25%**).

4.  **Confusions**:

    - *Wrong belief*: Hypothecation transfers physical possession of stock to the bank. → *One-line test*: **Pledge** = possession with **Bank**; **Hypothecation** = possession with **Borrower**.

    - *Wrong belief*: SARFAESI applies to agricultural land if the loan is over ₹1 lakh. → *One-line test*: **Section 31(i)** strictly **exempts agricultural land** from SARFAESI enforcement.

    - *Wrong belief*: Consortium SARFAESI action needs 75% lender consent. → *One-line test*: The old 75% threshold was lowered to **60% in value** under **s. 13(9)**!

    - *Wrong belief*: A bank can enforce under SARFAESI without registering the security interest with CERSAI. → *One-line test*: Under **s. 26D SARFAESI**, **CERSAI registration is mandatory** before exercising Chapter III enforcement powers.

5.  **Picture**: A **Charge-to-Asset Grid** (Gold→Pledge, Stock/Car→Hypothecation, Land/Building→Mortgage, LIC→Assignment) above a **SARFAESI Timeline Track** (s. 13(2) 60d → s. 13(3A) 15d reply → s. 13(4) Possession / s. 14 30d → 30d Sale Notice → s. 17 DRT 45d → s. 18 DRAT 30d).

6.  **Sums**: None (statutory timeline & threshold lesson).

7.  **How it is asked**:

    - Match asset types (gold, stock, LIC policy, immovable property) to Pledge, Hypothecation, Assignment, and Mortgage types. *(MCQ; bank \[C5.3\], 7 cycles, 22 rows)*

    - State exact SARFAESI timelines (60d notice, 15d reply, 45d DRT, 30d DRAT, 60% consortium consent) and s. 31 exemptions (agricultural land, ≤₹1 lakh, \<20% dues). *(MCQ & **without options** day/% recall; bank \[C5.4\], 16 rows)*

    - State RoC charge registration (30 days under s. 77) and CERSAI s. 26D requirement. *(MCQ; bank \[C5.3\])*

8.  **Case**: A borrower defaults on a ₹80 lakh term loan secured by a residential house (registered with CERSAI) and a ₹15 lakh tractor loan secured by agricultural land. Three consortium banks hold ₹50L, ₹20L, and ₹10L of the house loan. Questions: (1) Can SARFAESI be used on the agricultural land? (2) If the ₹50L bank alone wants SARFAESI action, does it meet the 60% threshold (50 ÷ 80 = 62.5% ≥ 60% → YES!)? (3) Within how many days must the bank reply to a s. 13(3A) objection (15 days)?

9.  **Check before the script**: Per C1_status.md, verify Contract Act (s. 172), TPA (ss. 58, 130), Companies Act (s. 77), and SARFAESI Act (ss. 13, 14, 17, 18, 26D, 31) directly on **India Code** before locking claims.csv.

10. **Homework**: Once documents and charges are perfected, how do banks safely disburse funds, share large loans via Consortium/Syndication/Co-Lending, and prevent diversion? *(Answered in C20 warm-up.)*

## Lesson C20 — Disbursal, Consortium, Syndication, and Straight-Through Lending

- **Sub-topics**: C5.5 (Disbursal & Post-Sanction Compliance), C5.6 (Consortium, Multiple Banking & Syndication), C5.7 (Co-Lending & Joint Lending), C5.8 (Straight-Through / Digital Lending)

- **Recalls**: LEF ceilings from C03; Charge registration from C19.

1.  **Goal**: After this lesson, an officer can run pre-disbursal end-use checks, distinguish Multiple Banking, Consortium, Syndication, and RBI's Co-Lending Model (CLM), and explain Straight-Through Processing (STP) in digital lending.

2.  **Opening**: A ₹300 crore infrastructure borrower wants four banks to share its credit limits, while an NBFC brings 500 small MSME loans to your bank asking to co-lend 80:20 with a 15-day transfer window. Which sharing model fits each deal?

3.  **Teaches, in order**:

    - **C5.5 — Disbursal & End-Use Checks** *(11 fact rows)*: Compliance with all pre-disbursal terms, margin contribution verification, direct payment to machinery suppliers (avoiding cash release to borrower), CERSAI/RoC filing, insurance with bank's hypothecation clause, end-use certification.

    - **C5.6 — Multiple Banking vs. Consortium vs. Syndication**:

      - **Multiple Banking Arrangement (MBA)**: several banks lend independently with separate documents/assessments (higher information-asymmetry risk; mandatory RBI info-sharing).

      - **Consortium**: formal group of banks with a **Lead Bank**, joint appraisal, common documentation, **pari passu** charge, and shared monitoring.

      - **Loan Syndication**: an Arranger structures a large medium/long-term loan and places slices with participating lenders (common in large project/ECB deals).

    - **C5.7 — Co-Lending Model (CLM)** *(RBI 13151, verified in C2_status.md)*: Bank + NBFC/RE co-lending; originating lender retains minimum **20% (or 10% under updated 2025–26 RE-agnostic CLM rules — check 13151!)** share, **15-day** transfer/reconciliation window, default-loss guarantee (**DLG**) cap of **5%**!

    - **C5.8 — Straight-Through Processing (STP) / Digital Lending**: Automated KYC, bureau pull, GST/account-aggregator cash-flow scoring, instant sanction & e-sign for small-ticket retail/MSME loans (RBI Digital Lending Guidelines: direct bank-to-borrower disbursal, Key Fact Statement — KFS).

4.  **Confusions**:

    - *Wrong belief*: Multiple Banking and Consortium mean the same thing. → *One-line test*: **Consortium** has a **Lead Bank**, joint appraisal, and common documents; **Multiple Banking** has separate bilateral appraisals and documents.

    - *Wrong belief*: In digital lending, funds can be routed through a third-party Lending Service Provider's (LSP) pool account. → *One-line test*: RBI mandates **direct bank-to-borrower** disbursal and repayment — never via an LSP's pool account.

    - *Wrong belief*: Under Co-Lending, the bank can take a 25% Default Loss Guarantee (DLG) from the NBFC. → *One-line test*: RBI caps **DLG** at **5%** of the loan portfolio!

5.  **Picture**: A **4-Model Lending Comparison Strip** (Multiple Banking \[Independent\], Consortium \[Lead Bank + Pari Passu\], Syndication \[Arranger + Term Slice\], Co-Lending \[Bank + NBFC + 5% DLG Cap\]).

6.  **Sums**: None (structuring & regulatory-compliance lesson).

7.  **How it is asked**:

    - Distinguish Consortium, Multiple Banking, and Loan Syndication, and state the role of the Lead Bank. *(MCQ; bank \[C5.6\], 8 rows)*

    - Identify pre-disbursal safeguards and end-use verification steps. *(MCQ; bank \[C5.5\], 5 rows)*

    - Apply RBI Co-Lending (15-day window, 5% DLG cap) and Digital Lending (KFS, direct disbursal) rules. *(MCQ; aligned with C5.7–C5.8 & RBI 13151)*

8.  **Case**: A corporate borrower holds separate CC limits from 4 banks without a Lead Bank, hides overdue bills at Bank D, and asks Bank A to disburse a ₹2 crore machinery term loan directly into its current account. Questions: (1) Which lending arrangement is this (Multiple Banking)? (2) Why should Bank A disburse directly to the machinery vendor instead of the borrower's current account?

9.  **Check before the script**: Per C1_status.md & C2_status.md, read RBI 13151 co-lending paragraphs (exact 15-day & 5% DLG clauses) and RBI Digital Lending Directions (KFS, direct flow) directly before locking claims.csv. (C5.7–C5.8 flagged in C1_status.md.)

10. **Homework**: Disbursing the loan is only Day 1 — how do banks spot trouble months *before* a borrower misses an EMI using Credit Monitoring, Stock Audits, and EWS? *(Answered in C21 warm-up.)*

## Lesson C21 — Credit Monitoring, Supervision, and Loan Review Mechanism

- **Sub-topics**: C6.1 (Credit Monitoring & Supervision — Tools, Stock Audit, Inspection, QIS, Early Warning Signals), C6.2 (Loan Review Mechanism — LRM & Credit Audit)

- **Recalls**: Drawing Power from C11; End-use checks from C20.

1.  **Goal**: After this lesson, an officer can run post-sanction monitoring tools (unit inspection, stock audit, QIS, CRILC, EWS) and separate Credit Audit / Loan Review Mechanism (LRM) from statutory audit.

2.  **Opening**: A ₹15 crore Cash Credit account is still "Standard" with zero overdue interest — yet monthly turnover has dropped 40%, cheques are bouncing twice a week, and GST filings stopped two months ago. Which Early Warning Signals (EWS) tell you an NPA is 60 days away?

3.  **Teaches, in order**:

    - **C6.1 — Credit Monitoring & Supervision**:

      - **Objective**: ensure funds are used for sanctioned purpose, security stays intact, and stress is caught early.

      - **Core Tools**: Periodic unit/godown inspection, monthly Stock & Book-Debt statements (for DP), independent **Stock & Receivables Audit** (typically for large limits ≥ ₹5 crore), **QIS** (Quarterly Information System — Forms I, II, III for large borrowers), **Annual Review / Renewal**, **CRILC** (Central Repository of Information on Large Credits — RBI reporting for aggregate exposures **≥ ₹5 crore**), and **Early Warning Signals (EWS)** (frequent cheque returns, devolvement of LCs/BGs, delay in stock statements, sudden drop in account turnover, diversion to sister concerns, auditor resignation).

    - **C6.2 — Loan Review Mechanism (LRM) / Credit Audit** *(9 verified RBI fact rows)*:

      - Independent post-sanction quality review (distinct from routine branch audit) for large advances to evaluate credit quality, compliance with sanction terms, adequacy of documentation/security, accuracy of internal risk rating, and early identification of weaknesses.

4.  **Confusions**:

    - *Wrong belief*: Credit monitoring starts only when an account becomes SMA-1 or NPA. → *One-line test*: Monitoring starts **immediately after disbursal** to catch **EWS** *before* the first overdue day!

    - *Wrong belief*: CRILC reporting applies to all loans above ₹1 lakh. → *One-line test*: **CRILC** covers borrowers with aggregate fund + non-fund exposure of **₹5 crore and above**.

    - *Wrong belief*: Credit Audit / LRM checks only whether vouchers are arithmetically right. → *One-line test*: **LRM / Credit Audit** evaluates **asset quality, sanction compliance, risk rating accuracy, and security enforceability** on large loans.

5.  **Picture**: A **Credit Monitoring Radar** with 5 rings (Monthly Stock/DP → Quarterly QIS/Inspection → Half-Yearly Stock Audit → CRILC ≥₹5 cr / EWS Alerts → Independent LRM / Credit Audit).

6.  **Sums**: None (monitoring & governance lesson).

7.  **How it is asked**:

    - Identify Early Warning Signals (EWS) of incipient credit stress and post-sanction monitoring tools (Stock Audit, QIS, CRILC ≥₹5 cr). *(MCQ & **case study**; bank \[C6.1\], 9 cycles, 24 rows)*

    - Explain the objectives and scope of Loan Review Mechanism (LRM) / Credit Audit. *(MCQ; bank \[C6.2\], 29 rows)*

8.  **Case**: A ₹12 crore manufacturing borrower submits its monthly stock statement 45 days late, has two devolved LCs in one quarter, and routes 70% of sales proceeds through an account at another bank outside the consortium. Questions: (1) Name three Early Warning Signals present. (2) Must this borrower's exposure be reported on CRILC (≥₹5 cr → YES)? (3) Which independent post-sanction review checks whether the branch's internal credit rating is still accurate (LRM / Credit Audit)?

9.  **Check before the script**: C6.2 RBI rows are verified in C2_status.md; C6.1 is textbook/monitoring concepts (C2_status.md) — verify exact CRILC ₹5 crore reporting circular and RBI's 45-point EWS annexure before locking claims.csv.

10. **Homework**: Monitoring spots stress in one account — how do banks measure, price, and mitigate **Credit Risk** across an entire loan portfolio? *(Answered in C22 warm-up.)*
