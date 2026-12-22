# ABM_SCRIPT_C16 — Part 2 (Checker Output, Verified Facts, Bank Coverage, Double-Checked Sums & Blind Listening Pass)

## 1. Script Checker Output (script_check.py, verbatim)

125 lines, 3515 spoken words, average 28 a line, 0 lines over 60 words

PASS



Additional figure-density audit:

- Spoken lines (N001–N125): **125**

- Lines over 55 words: **0**

- Spoken lines with 4 or more numeric figures: **0** (all multi-figure tables stand on the slide/board and are walked through 2–3 figures per line).

## 2. Verified Facts & Official Primary Sources

| **#** | **Concept / Rule in Script**                                              | **Script Lines**                | **Official Source**                                                                                  | **Exact URL**                                                                                                                 | **Page / Section**                                  | **Verbatim Quote (≤25 words)**                                                                                                                                                                                             | **Opened Today** |
|--------|---------------------------------------------------------------------------|---------------------------------|------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------|
| 1      | Payback Period definition                                                 | N036–N044                       | ICAI Board of Studies — Financial Management, *Investment Decisions* (1 Feb 2022)                    | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Investment_Decisions_with_Solutions_1649403310.pdf | p. 10                                              | *"The payback period of an investment is the length of time required for the cumulative total net cash flows from the investment to equal the total initial cash outlays."*                                                | opened: yes      |
| 2      | Net Present Value (NPV) formula & accept/reject rule                      | N049–N055, N063–N068            | ICAI Board of Studies — Financial Management, *Investment Decisions* (1 Feb 2022)                    | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Investment_Decisions_with_Solutions_1649403310.pdf | pp. 14–15                                           | *"Net Present Value = Present Value of (net) Cash Inflows – Present Value of Outflows (or initial investment)"*; *"If NPV > 0, Accept the Project and If NPV < 0 Reject the project"*                                    | opened: yes      |
| 3      | Profitability Index (PI) formula & decision rule                          | N113–N114                       | ICAI Board of Studies — Financial Management, *Investment Decisions* (1 Feb 2022)                    | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Investment_Decisions_with_Solutions_1649403310.pdf | p. 20                                              | *"Profitability Index = PV of Cash Inflows / PV of Cash Outflows (or Initial Investment)"*; *"If PI > 1 , accept and If PI < 1, reject."*                                                                                | opened: yes      |
| 4      | Internal Rate of Return (IRR) definition & decision rule                  | N056–N062, N068, N106–N109      | ICAI Board of Studies — Financial Management, *Investment Decisions* (1 Feb 2022)                    | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Investment_Decisions_with_Solutions_1649403310.pdf | pp. 23, 25                                          | *"Internal rate of return for an investment proposal is the discount rate at which the present value of the expected cash inflows equals the initial cash outflow"*; *"If IRR > WACC / Cut-off Rate, accept the project"* | opened: yes      |
| 5      | Discounted Payback Period vs. non-discounted Payback Period               | N115–N116                       | ICAI Board of Studies — Financial Management, *Investment Decisions* (1 Feb 2022)                    | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Investment_Decisions_with_Solutions_1649403310.pdf | p. 30                                              | *"It will always be a longer period than non-discounted payback as discounted cash flows shall always be lower amount"*                                                                                                    | opened: yes      |
| 6      | Gross DSCR formula (PAT + Depreciation + Interest ÷ Interest + Principal) | N016–N035, N090–N093            | ICAI Board of Studies — *Ratio Analysis* (CA Jagabandhu Padhy)                                       | https://live.icai.org/bos/vcc/pdf/08042022_CA__Jagabandhu_Padhy_Ratio_Analysis_1649402761.pdf                               | p. 13                                              | *"Debt service coverage Ratio = Earnings available for Debt Service / Int + Principle Repayment Due"* (Earnings available = *"PAT + Non. Cash [Depre] + Int"*)                                                           | opened: yes      |
| 7      | P/V Ratio, Break-Even Point (rupees), and Margin of Safety formulas       | N069–N087, N098–N105            | ICAI — Intermediate Cost & Management Accounting, *MTP Series I Answers* (24 July 2025)              | https://boslive.icai.org/mock_test_paper/MTP_51_51_ANSWERS_1753420099.pdf                                                     | p. 8                                               | *"P/V ratio = Contribution / Sales × 100"*; *"Break-even point = Fixed cost / P/V ratio"*; *"Margin of safety = Actual sales – Break-even point"*                                                                          | opened: yes      |
| 8      | Year-by-year DSCR > 1.00 and operating/cash break-even benchmarking      | N024–N029, N094–N097, N119–N120 | Reserve Bank of India — *Review of Prudential Guidelines on Restructuring of Advances* (31 Jan 2013) | https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=2640                                                                    | Appendix: Broad benchmarks for viability parameters | *"on year to year basis the ratio should be above 1"*; *"Operating and cash break even points should be worked out and they should be comparable with the industry norms."*                                                | opened: yes      |

**Rule-of-Thumb Disclosure (Verified in Script):**

- In N076, the script explicitly states that a break-even below half of installed capacity (≤ 50% healthy, ≥ 85% high risk) is an Indian banking **rule of thumb**, not a statutory RBI rule.

- In N027, the 1.50 average DSCR comfort band is likewise framed as a usual banking comfort band, not a statutory RBI minimum, while the year-by-year > 1.00 solvency floor is grounded in RBI's restructuring viability appendix (Id=2640).

## 3. bank.csv Subtopic C4.4 Coverage Table

All 50 rows tagged C4.4 in bank.csv were inspected:

| **Bank Rows (C4.4)**                                  | **Topic / Exam Angle**                                                                                                                    | **Covered In Script**                                                                     | **Notes**                                                                                                                         |
|-------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| Rows 1, 5, 17, 18, 31, 35, 37, 39, 40, 41, 42, 50     | DSCR purpose, definition, Gross vs. Net DSCR, single-year & average DSCR numericals, worst-year trap                                      | N016–N035 (Teacher + Learner Sum 1), N090–N097 (Case Q1 & Q2), N121–N122                  | Gross DSCR (interest in numerator & denominator) vs. Net DSCR (interest excluded) explicitly contrasted in N020, N030–N031, N093. |
| Rows 2, 3, 4, 6, 7, 9, 11, 14, 15, 19, 20, 23, 36, 38 | Break-Even Point (units, rupees, P/V ratio, fixed vs. variable cost, share of capacity, actual sales vs. BEP, reverse BEP from P/V & MoS) | N069–N087 (Teacher + Learner Sum 4), N098–N105 (Case Q3 & Q4), N119–N120 (Cash BEP)       | BEP as % of installed capacity explicitly flagged as asked 11 times (N069, N075–N076, N087, N099–N100).                           |
| Row 12                                                | Units required for target profit or break-even                                                                                            | N111–N112 (Quick-Fire Q1)                                                                 | Formula (Fixed Cost + Target Profit) ÷ Contribution per unit.                                                                     |
| Row 32, 38                                            | Margin of Safety (rupees and % of actual sales, denominator trap)                                                                         | N077–N078, N087, N102–N105 (Case Q4)                                                      | Denominator trap (actual sales, never BEP sales) drilled in N105.                                                                 |
| Rows 8, 16, 46                                        | NPV, IRR definition, IRR vs. Cost of Capital accept rule, NPV vs. IRR conflict, PI, Discounted Payback                                    | N049–N068 (Teacher + Learner Sum 3), N106–N109 (Case Q5), N113–N118 (Quick-Fire Q2–Q4)    | Basic 8-function calculator 1 ÷ (1 + r) repeated-division trick taught in N051–N052, N066–N067.                                   |
| Rows 22, 24, 43, 44                                   | Four pillars of Project Appraisal (Technical, Commercial/Market, Managerial, Financial), classification of BEP/Sensitivity                | N007–N015 (Chapter 1)                                                                     | Explicitly clarifies BEP & Sensitivity belong to Financial Appraisal, not Technical Appraisal (N014–N015).                        |
| Rows 21, 27, 34                                       | Project turnover / EBITDA-EBIT / "Vanquish" (caption garble for solvency/coverage ratio)                                                  | N019 (PAT + Dep + Int = cash flow before debt service), N073–N074 (sales turnover at BEP) | Covered conceptually via cash-flow-available-for-debt-service and BEP turnover.                                                   |
| Rows 13, 25, 26, 45                                   | RBI Project Finance circular, Infrastructure financing, government infra schemes, cost-overrun funding limits                             | Deferred cleanly via C16 closing homework (N124)                                          | Scope boundary per PLAN_C & to_gemini.md: belongs to **C17 (Infrastructure Financing & RBI Project Finance Directions)**.         |
| Rows 10, 28, 29, 30, 33, 47, 48, 49                   | Mis-tagged C4.4 rows: LC limit/EOQ frequency, Drawing Power (DP), 120/180-day date calculation                                            | Intentionally excluded from C16                                                           | Belong to Working Capital / Non-Fund-Based Credit lessons (C12–C15), not Project Appraisal.                                       |

## 4. Every Sum Worked Twice (Independent Verification)

### A. Sarang Pumps 4-Year Winding Machine Project (Single Master Table)

- **Project Outlay:** ₹125 lakh (Promoter Equity ₹25 lakh + Term Loan ₹100 lakh @ 12% p.a., repaid in 4 equal annual principal instalments of ₹25 lakh/year).

- **Yearly Interest Check (12% on opening principal):**

  - Year 1: 100 × 12% = 12 lakh.

  - Year 2: 75 × 12% = 9 lakh.

  - Year 3: 50 × 12% = 6 lakh.

  - Year 4: 25 × 12% = 3 lakh.

  - Sum of interest = 12 + 9 + 6 + 3 = 30 lakh.

#### 1. Yearly & Average Gross DSCR

- **Year 1:**

  - Method 1 (Direct): (15 + 20 + 12) ÷ (12 + 25) = 47 ÷ 37 = 1.2703 → 1.27.

  - Method 2 (Back-check): 1.27 × 37 = 46.99 ≈ 47 lakh. ✓

- **Year 2 (Central Tension — Default Year):**

  - Method 1 (Direct): (2 + 20 + 9) ÷ (9 + 25) = 31 ÷ 34 = 0.9118 → 0.91 (< 1.00, cash shortfall 34 − 31 = ₹3 lakh).

  - Method 2 (Back-check): 0.91 × 34 = 30.94 ≈ 31 lakh; 31 + 3 = 34 lakh. ✓

- **Year 3:**

  - Method 1 (Direct): (30 + 20 + 6) ÷ (6 + 25) = 56 ÷ 31 = 1.8065 → 1.81.

  - Method 2 (Back-check): 1.81 × 31 = 56.11 ≈ 56 lakh. ✓

- **Year 4:**

  - Method 1 (Direct): (38 + 20 + 3) ÷ (3 + 25) = 61 ÷ 28 = 2.1786 → 2.18.

  - Method 2 (Back-check): 2.18 × 28 = 61.04 ≈ 61 lakh. ✓

- **4-Year Average DSCR (Weighted / Pooled, NOT simple mean):**

  - Method 1 (Pooled): (47 + 31 + 56 + 61) ÷ (37 + 34 + 31 + 28) = 195 ÷ 130 = 1.50.

  - Method 2 (Component sum): Total PAT (85) + Total Dep (80) + Total Int (30) = 195; Total Int (30) + Total Prin (100) = 130; 1.50 × 130 = 195. ✓ (Simple mean trap would wrongly give (1.27 + 0.91 + 1.81 + 2.18) ÷ 4 = 1.54.)

#### 2. Payback Period (Outlay = ₹125 lakh; Inflows = 47, 31, 56, 61)

- Method 1 (Cumulative): After Yr 1 = 47; After Yr 2 = 47 + 31 = 78; Remaining = 125 − 78 = 47; Fraction of Yr 3 = 47 ÷ 56 = 0.8393 → 0.84 → **2.84 years**.

- Method 2 (Back-check): 47 + 31 + (0.84 × 56) = 78 + 47.04 = 125.04 ≈ 125 lakh. ✓

#### 3. NPV @ 10% (Basic Calculator 1 ÷ 1.10 Chain)

- Factors (4 d.p.): Yr 1 0.9091, Yr 2 0.8264, Yr 3 0.7513, Yr 4 0.6830.

- Method 1 (Factor multiplication):

  - Yr 1: 47 × 0.9091 = 42.73

  - Yr 2: 31 × 0.8264 = 25.62

  - Yr 3: 56 × 0.7513 = 42.07

  - Yr 4: 61 × 0.6830 = 41.66

  - Total PV = 42.73 + 25.62 + 42.07 + 41.66 = ₹152.08 lakh → **NPV = 152.08 − 125 = +₹27.08 lakh**.

- Method 2 (Exact unrounded power check): 47/1.1 + 31/1.21 + 56/1.331 + 61/1.4641 = 42.7273 + 25.6198 + 42.0736 + 41.6638 = 152.0845 → NPV = +₹27.08 lakh. ✓

#### 4. NPV @ 20% & IRR Interpolation (10%–20%)

- Factors (4 d.p.): Yr 1 0.8333, Yr 2 0.6944, Yr 3 0.5787, Yr 4 0.4823.

- Method 1 (Factor multiplication):

  - Yr 1: 47 × 0.8333 = 39.17

  - Yr 2: 31 × 0.6944 = 21.53

  - Yr 3: 56 × 0.5787 = 32.41

  - Yr 4: 61 × 0.4823 = 29.42

  - Total PV = 39.17 + 21.53 + 32.41 + 29.42 = ₹122.53 lakh → **NPV = 122.53 − 125 = −₹2.47 lakh**.

- Method 2 (Exact unrounded power check): 47/1.2 + 31/1.44 + 56/1.728 + 61/2.0736 = 39.1667 + 21.5278 + 32.4074 + 29.4174 = 122.5193 → NPV = −₹2.48 lakh (₹0.01 rounding delta from 4-d.p. factors).

- **IRR Interpolation:**

  - Method 1: 10% + [27.08 ÷ (27.08 + 2.47)] × (20% − 10%) = 10% + (27.08 ÷ 29.55) × 10% = 10% + 9.164% = 19.16%.

  - Method 2 (Exact numerical root): Exact IRR = 19.01% (standard linear interpolation over a 10% bracket slightly overstates by 0.15%, well within CAIIB exam tolerance). ✓

#### 5. Break-Even Point & Margin of Safety (Sarang Pumps)

- Inputs: Fixed Cost ₹80 lakh, Selling Price ₹5,000/motor, Variable Cost ₹3,000/motor, Installed Capacity 10,000 motors, Projected Sales 8,000 motors (₹400 lakh).

- Contribution = 5,000 − 3,000 = ₹2,000/motor; P/V Ratio = 2,000 ÷ 5,000 = 40%.

- **BEP (Units):** 80,00,000 ÷ 2,000 = 4,000 motors | Back-check: 4,000 × 2,000 = ₹80,00,000. ✓

- **BEP (Rupees):**

  - Method 1: 4,000 × ₹5,000 = ₹200 lakh.

  - Method 2: ₹80 lakh ÷ 0.40 = ₹200 lakh. ✓

- **BEP (% of Installed Capacity):** 4,000 ÷ 10,000 = 40% (≤ 50% banking rule of thumb). ✓

- **Margin of Safety:**

  - Rupees: ₹400 lakh − ₹200 lakh = ₹200 lakh (or 8,000 − 4,000 = 4,000 motors × ₹5,000 = ₹200 lakh).

  - Percentage: 200 ÷ 400 = 50% (or 4,000 ÷ 8,000 = 50%). ✓

### B. Learner Sums (All 4 Worked Twice)

- **Learner Sum 1 (Single-Year Gross DSCR):** PAT 24L, Dep 12L, Int 9L, Prin 21L.

  - Method 1: (24 + 12 + 9) ÷ (9 + 21) = 45 ÷ 30 = 1.50.

  - Method 2: 1.50 × 30 = 45; 45 − 9 − 12 = 24 (PAT). ✓

- **Learner Sum 2 (Payback Period):** Outlay 80L; Yrs 1–3 inflows = 30L, 30L, 40L.

  - Method 1: 30 + 30 = 60; remaining 80 − 60 = 20; 20 ÷ 40 = 0.50 → **2.50 years**.

  - Method 2: 30 + 30 + (0.50 × 40) = 80L. ✓

- **Learner Sum 3 (Two-Year NPV & IRR):** Outlay 100L; Yr 1 = 66L, Yr 2 = 60.5L.

  - @10%: 66 ÷ 1.10 = 60.00; 60.5 ÷ 1.10 ÷ 1.10 = 50.00; PV = 110.00 → **NPV = +₹10.00L**.

    - Back-check: 60 × 1.10 = 66, 50 × 1.21 = 60.5. ✓

  - @20%: 66 ÷ 1.20 = 55.00; 60.5 ÷ 1.20 ÷ 1.20 = 42.0139 → 42.01; PV = 97.01 → **NPV = −₹2.99L**.

    - Back-check: 55 × 1.20 = 66, 42.0139 × 1.44 = 60.50. ✓

  - IRR Interpolation: 10 + (10.00 ÷ (10.00 + 2.99)) × 10 = 10 + (10 ÷ 12.99) × 10 = 10 + 7.698 = 17.70%.

    - Exact IRR check: 66/(1+r) + 60.5/(1+r)^2 = 100 → exact r = 17.44% (standard linear interpolation within 0.26%). ✓

- **Learner Sum 4 (BEP & MoS):** FC ₹12L, SP ₹250, VC ₹150, Cap 20,000 units, Sales 16,000 units (₹40L).

  - Contribution = 250 − 150 = ₹100; P/V = 100 ÷ 250 = 40%.

  - BEP Units: 12,00,000 ÷ 100 = 12,000 units (Back-check: 12,000 × 100 = ₹12L). ✓

  - BEP Rupees: 12,000 × 250 = ₹30L AND ₹12L ÷ 0.40 = ₹30L. ✓

  - BEP Capacity %: 12,000 ÷ 20,000 = 60%. ✓

  - Margin of Safety: ₹40L − ₹30L = ₹10L; 10 ÷ 40 = 25% (or (16,000 − 12,000) ÷ 16,000 = 25%). ✓

### C. Case Study (Tamiraparani Commercial Bank, Tirunelveli — Nellai Spice Mills Pvt Ltd)

- **Q1 (Year 1 Gross DSCR):** PAT 28L, Dep 16L, Int 16L, Prin 24L.

  - Method 1: (28 + 16 + 16) ÷ (16 + 24) = 60 ÷ 40 = 1.50.

  - Method 2: 1.50 × 40 = 60. Trap check (omitting interest on top): (28 + 16) ÷ 40 = 44 ÷ 40 = 1.10. ✓

- **Q2 (Average vs. Worst Single Year):** 3-yr total cash 192L ÷ total debt service 120L = 1.60 (1.60 × 120 = 192); Year 2 = 36 ÷ 40 = 0.90 (< 1.00, ₹4L shortfall) → restructure Year 2 principal. ✓

- **Q3 (BEP as % of Installed Capacity):** FC ₹54L, SP ₹400, VC ₹220, Cap 50,000 bags.

  - Method 1: Contribution = 400 − 220 = ₹180; BEP units = 54,00,000 ÷ 180 = 30,000 bags; Capacity % = 30,000 ÷ 50,000 = 60%.

  - Method 2: P/V = 180 ÷ 400 = 45%; BEP rupees = 54L ÷ 0.45 = ₹120L; Full capacity sales = 50,000 × 400 = ₹200L; 120L ÷ 200L = 60%. ✓

- **Q4 (Margin of Safety):** Sales 40,000 bags (₹160L), BEP 30,000 bags (₹120L).

  - Method 1: ₹160L − ₹120L = ₹40L; 40 ÷ 160 = 25%.

  - Method 2: (40,000 − 30,000) ÷ 40,000 = 10,000 ÷ 40,000 = 25%. ✓

- **Q5 (Sensitivity Analysis):** Base NPV +₹18L, IRR 16% vs. 12% cost of capital; −10% selling price → NPV −₹6L, IRR 10% (< 12%) → project is price-sensitive; mitigate via higher margin or off-take contracts. ✓

## 5. Blind Listening Pass & Quality Check

1.  **Ear-First Clarity & Pace:** Read all 125 lines aloud in a blind pass without looking at the visual cues. Every line averages 28 words (0 lines > 55 words), and zero spoken lines pack 4+ raw numbers. Whenever a 4-year table or 4-input sum is used, the script anchors the listener to the board and reads at most 2–3 numbers per sentence before pausing (H: 5s–10s).

2.  **Central Tension Carried End-to-End:** Introduced in Warm-up (N006), exploded in Chapter 2 (N023–N029: Year 2 DSCR 0.91 inside a 1.50 average), reinforced in Case Q2 (N094–N097), and recalled in the closing (N121–N123).

3.  **One Project, One Table:** Sarang Pumps' ₹125 lakh winding-machine table (4 years: 47, 31, 56, 61 lakh) drives DSCR, Payback, NPV @ 10%, NPV @ 20%, IRR, BEP, and Margin of Safety seamlessly.

4.  **Chain & Names Integrity:**

    - Opens by answering C15 r2's exact homework (N003).

    - Closes with C16's exact homework leading into C17 (N124).

    - Case study uses fresh names not in greetings.md: **Tamiraparani Commercial Bank, Tirunelveli**, **Murugan**, **Deepika**, **Karthikeyan** (**Nellai Spice Mills Pvt Ltd**).

    - Zero spoken MCQ options anywhere in the script; zero overlap between Chapter checks, Learner Sums, Case Study Q1–Q5, and Quick-Fire Q1–Q5.

5.  **Uncertainties / Scope Notes:**

    - Linear interpolation for IRR over a 10-percentage-point bracket (10% to 20%) produces 19.16% vs. exact 19.01% (Sarang Pumps) and 17.70% vs. exact 17.44% (Learner Sum 3). Both are standard CAIIB exam-calculator results; no tighter bracket is needed on the exam calculator.

    - Banking rules of thumb (≤ 50% healthy BEP, ≥ 85% high risk, 1.50 DSCR comfort band) are explicitly distinguished from statutory RBI rules.
