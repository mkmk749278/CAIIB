# ABM_SCRIPT_C08 (r2) — Part 2: Checker Output, Figure Counts Outside Sums, Calculations, Bank Coverage & Blind Listening Pass

## 1. Script Checker Output (Verbatim)

$ python3 downloads/script_check_latest.py artifacts/file_generation/ttl=63d/intermediate/from_gemini_ABM_SCRIPT_C08_r2.md

98 lines, 2547 spoken words, average 26 a line, 0 lines over 60 words

PASS



## 2. Figures Spoken in Each Chapter Outside Sums (Pace Audit)

| **Chapter**                                           | **Line Range** | **Figures Spoken Outside Sums** | **Details**                                                                                                                                                    |
|-------------------------------------------------------|----------------|---------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Warm-up**                                           | N001–N005      | **2**                           | ₹1 crore net profit (opening contrast, N001); four ratio families (N004).                                                                                      |
| **Can It Pay This Month: Current and Quick Ratios**   | N006–N025      | **2**                           | 1.33 working-capital yardstick (N011–N012); a quarter / 25% long-term funds (N012). *(All Sarang Pumps & Learner Sum 1 figures sit inside their worked sums.)* |
| **Whose Money Is It: Debt-to-Equity and TOL to TNW**  | N026–N038      | **0**                           | Zero standalone figures outside Sarang Pumps & Learner Sum 2 calculations.                                                                                     |
| **Can It Pay Us: Interest Cover and DSCR**            | N039–N052      | **3**                           | Quick Check yearly DSCRs (1.2, 1.5, 2.1 in N051). *(Debt-to-EBITDA sits on the visual note card in N049.)*                                                     |
| **How Fast Does It Move: Stock and Debtors Turnover** | N053–N066      | **3**                           | Quick Check turnover rise (6x to 9x, N065) and implied collection drop (60 to 40 days on 360-day year, N066).                                                  |
| **What Does It Earn: Margin, ROCE, ROE, and DuPont**  | N067–N077      | **1**                           | Contrast illustration (20% ROE, N076). *(All Sarang Pumps margin, ROCE, ROE, and DuPont figures sit inside their worked sums.)*                                |
| **Case Study: Indrayani Bank, Solapur**               | N078–N093      | **0**                           | Every figure belongs to Q1–Q5 calculations or diagnostic prompts (N080–N093).                                                                                  |
| **Closing Recall & Homework**                         | N094–N098      | **2**                           | 1.33 yardstick recall (N095); 31st March window-dressing bridge (N097).                                                                                        |

## 3. Sources & Grounding Notes

- **Unified Sarang Pumps Accounts (story_C.md, updated 23 Dec 2026):** All Sarang Pumps balance-sheet, P&L, and ratio figures are taken verbatim from script_rules/story_C.md (CA ₹400 L [clean stock 180, clean debtors 200, cash 20], CL ₹320 L, LT Debt ₹320 L, TNW ₹650 L, Total Assets ₹1,290 L, Sales ₹2,000 L, COGS ₹1,400 L, EBIT ₹270 L, Interest ₹70 L, Depreciation ₹80 L, PAT ₹150 L, Opening Stock ₹130 L / Reported Closing Stock ₹220 L → Avg ₹175 L, Opening Debtors ₹190 L / Reported Closing Debtors ₹260 L → Avg ₹225 L).

- **Ratio Analysis (C2.13):** Standard banking & financial-analysis formulas; no statutory rate/limit changes apply. The **1.33 Current Ratio** is explicitly taught as a **working-capital yardstick from the Second Method of Lending (25% NWC)**, not a statutory RBI law (N012, N095).

- **Day-Count Conventions:** 365 days is stated aloud for Sarang Pumps (N059, N063), and 360 days (standard banking year) is stated aloud for Quick Check (N066) and Case Q4 (N089–N091).

## 4. Every Sum Worked Twice (Basic 8-Function Calculator Verification)

### A. Sarang Pumps Master Set (story_C.md, N008–N074)

1.  **Current Ratio (N008–N010):**

    - Pass 1: 400 ÷ 320 = 1.25

    - Pass 2: 1.25 × 320 = 400 ✓

2.  **Quick Ratio (N018–N020):**

    - Pass 1: 400 − 180 = 220; 220 ÷ 320 = 0.6875 ≈ 0.69

    - Pass 2: 0.6875 × 320 + 180 = 220 + 180 = 400 ✓

3.  **Debt-to-Equity (N029–N030):**

    - Pass 1: 320 ÷ 650 = 0.4923 ≈ 0.49

    - Pass 2: 0.4923 × 650 = 320 ✓

4.  **TOL / TNW (N033–N034):**

    - Pass 1: 320 + 320 = 640; 640 ÷ 650 = 0.9846 ≈ 0.98

    - Pass 2: 0.9846 × 650 = 640 ✓

5.  **Interest Coverage Ratio (N041–N042):**

    - Pass 1: 270 ÷ 70 = 3.8571 ≈ 3.86 times

    - Pass 2: 3.8571 × 70 = 270 ✓

6.  **DSCR (N045–N048):**

    - Pass 1: Cash = 150 + 80 + 70 = 300; Debt Service = 70 + 80 = 150; 300 ÷ 150 = 2.00 times

    - Pass 2: 2.00 × 150 = 300 ✓

7.  **Inventory Turnover & Days (N057–N059):**

    - Pass 1: 1,400 ÷ 175 = 8.00 times; 365 ÷ 8 = 45.625 ≈ 46 days

    - Pass 2: 8 × 175 = 1,400 ✓; 45.625 × 8 = 365 ✓

8.  **Debtors Turnover & Days (N061–N063):**

    - Pass 1: 2,000 ÷ 225 = 8.8889 ≈ 8.89 times; 365 ÷ 8.8889 = 41.06 ≈ 41 days

    - Pass 2: 8.8889 × 225 = 2,000 ✓; 41.0625 × 8.8889 = 365 ✓

9.  **Net Profit Margin (N068):**

    - Pass 1: 150 ÷ 2,000 × 100 = 7.50%

    - Pass 2: 2,000 × 0.075 = 150 ✓

10. **ROCE (N070–N071):**

    - Pass 1: Capital Employed = 650 + 320 = 970; 270 ÷ 970 × 100 = 27.835% ≈ 27.84%

    - Pass 2: 970 × 0.27835 = 270 ✓

11. **ROE & DuPont (N072–N074):**

    - Pass 1 (Direct): 150 ÷ 650 × 100 = 23.0769% ≈ 23.08%

    - Pass 2 (DuPont): (150 ÷ 2,000) × (2,000 ÷ 1,290) × (1,290 ÷ 650) = 0.075 × 1.550388 × 1.984615 = 0.230769 = 23.08% ✓

### B. Two Learner Sums (N022–N025, N035–N038)

1.  **Learner Sum 1 (CR & QR, N022–N025):**

    - Pass 1: CR = 150 ÷ 100 = 1.50; QA = 150 − 60 = 90; QR = 90 ÷ 100 = 0.90

    - Pass 2: 1.50 × 100 = 150 ✓; 0.90 × 100 + 60 = 150 ✓

2.  **Learner Sum 2 (D/E & TOL/TNW, N035–N038):**

    - Pass 1: D/E = 200 ÷ 100 = 2.00; TOL = 200 + 100 = 300; TOL/TNW = 300 ÷ 100 = 3.00

    - Pass 2: 2.00 × 100 = 200 ✓; 3.00 × 100 = 300 ✓

### C. Case Study: Indrayani Bank, Solapur — Siddheshwar Gears Pvt. Ltd. (N078–N093)

1.  **Q1 (Creditor payment from cash — above 1 vs below 1, N080–N082):**

    - Above 1: (200 − 20) ÷ (100 − 20) = 180 ÷ 80 = 2.25 (rises from 2.00). Check: 2.25 × 80 = 180 ✓.

    - Below 1: (80 − 20) ÷ (100 − 20) = 60 ÷ 80 = 0.75 (falls from 0.80). Check: 0.75 × 80 = 60 ✓.

2.  **Q2 (Gross DSCR, N083–N086):**

    - Pass 1: Cash = 40 + 20 + 20 = 80; Debt Service = 20 + 30 = 50; 80 ÷ 50 = 1.60 times.

    - Pass 2: 1.60 × 50 = 80 ✓. (Trap check without depreciation: 60 ÷ 50 = 1.20.)

3.  **Q3 (DuPont Risk Comparison, N087–N088):**

    - Firm Alpha: 10% × 1.0 × 2.0 = 20% ROE (low leverage).

    - Firm Beta: 4% × 1.0 × 5.0 = 20% ROE (heavy 5x leverage on thin 4% margin → higher risk).

4.  **Q4 (Debtors Days vs 30-Day Invoice Terms, 360-day year, N089–N091):**

    - Pass 1: 480 ÷ 60 = 8 times; 360 ÷ 8 = 45 days; 45 − 30 = 15 days slower than terms.

    - Pass 2: 8 × 60 = 480 ✓; 45 × 8 = 360 ✓.

5.  **Q5 (Renewal-Stopping Ratio, N092–N093):**

    - DSCR = 0.85 (< 1.00) → cash generated (₹0.85 per ₹1.00 due) cannot cover debt service from operations.

## 5. bank.csv (Syllabus ID C2.13) Coverage Table

Out of **52** rows under C2.13 in downloads/bank.csv:

| **bank.csv C2.13 Row Group**              | **Exam Topic**                                                                              | **Covered in C08 r2?**                                | **Exact Line IDs**              | **Notes**                                                                                                        |
|-------------------------------------------|---------------------------------------------------------------------------------------------|-------------------------------------------------------|---------------------------------|------------------------------------------------------------------------------------------------------------------|
| Rows 6, 10, 14, 23, 36, 40, 42, 45, 48    | Current Ratio & Quick (Acid-Test) Ratio + transaction impact on CR                          | Yes                                                   | N006–N025, N080–N082            | Covers CR, QR (stock out, debtors in), 1.33 yardstick, and creditor payment above/below 1.                       |
| Rows 10, 16, 46                           | Debt-to-Equity & Financial Leverage (TOL/TNW)                                               | Yes                                                   | N026–N038, N087–N088            | Covers D/E, TOL/TNW, and DuPont leverage risk.                                                                   |
| Rows 1, 4, 12, 13, 19, 22, 24, 29, 32, 33 | Debt-to-EBITDA ("Vanquish Ratio" / Debt Payback) & DSCR                                     | Yes (DSCR in voice; Debt/EBITDA on note card)         | N039–N052, N083–N086, N092–N093 | Full ICR + DSCR + whole-loan average DSCR in voice; Long-Term Debt ÷ EBITDA placed cleanly on note card in N049. |
| Rows 3, 5, 31, 36, 37, 41, 43, 44, 47     | Inventory Turnover (COGS / Avg Stock), Debtors Turnover (Credit Sales / Avg Debtors) & Days | Yes                                                   | N053–N066, N089–N091            | Explicitly teaches COGS numerator, Credit Sales numerator, turnover velocity, and days vs bill terms.            |
| Rows 2, 7, 8, 15, 21, 23, 30, 35, 36, 51  | Purpose of Ratio Analysis, Net Profit Margin, EBIT/ROCE, ROE, DuPont, 5-mark Case Study     | Yes                                                   | N001–N005, N067–N093            | Covers purpose, NPM, ROCE, ROE, DuPont 3-gear picture, and 5-question Indrayani Bank case.                       |
| Rows 11, 18, 20, 27, 28, 49, 50, 52       | Break-Even Point (BEP), P/V Ratio & Margin of Safety                                        | Not in C08 (belongs to C15/C16 Project Appraisal)     | —                               | Per ABM_PLAN_C, BEP/PV Ratio is taught in Project Appraisal (C15–C16), not C08.                                  |
| Rows 25, 26                               | Altman Z-Score                                                                              | Not in C08 (belongs to Credit Risk / Scoring C22–C24) | —                               | Taught in Credit Risk Rating & Scoring lessons.                                                                  |
| Rows 9, 38                                | Earnings Per Share (EPS)                                                                    | Not in C08 (per bank.csv note: ABFM topic)            | —                               | Bank.csv row 38 notes EPS is primarily an ABFM formula.                                                          |

## 6. Blind Listening Pass

Read aloud end-to-end as a tired counter clerk listening on a phone:

- **Length & Rhythm:** 98 lines, 2,547 spoken words, average **26 words/line**, **0 lines over 60 words**, zero exclamation marks, zero options A–D read aloud.

- **One Step per Beat:** Every calculation is split into crisp single-operation lines (e.g., N019 subtracts stock to get Quick Assets; N020 divides by CL to get 0.69), and multi-figure inputs stand on the board while the voice speaks at most 2–3 numbers per line.

- **No Duplication:** The 2 learner sums (N022–N025 CR/QR; N035–N038 D/E & TOL/TNW), 2 quick checks (N051 whole-loan DSCR averaging; N065 Debtors Turnover direction), and 5 Case questions (N080 creditor payment above/below 1; N083 Gross DSCR; N087 same-ROE DuPont risk; N089 debtors days vs 30-day bill terms; N092 renewal-stopping DSCR < 1) are 100% distinct with zero repeated tricks.

- **Fresh Case & Clean Chain:** Uses **Indrayani Bank, Solapur** (Deepali, Meghana, Siddheshwar Gears Private Limited — all verified fresh in greetings_latest.md, zero overlap with Module B's Narmada Bank). Opens by answering C07's homework and closes cleanly into C09 (window dressing & related-party red flags).

## 7. Uncertainties

1.  **Debt-to-EBITDA ("Vanquish Ratio") in bank.csv C2.13:** Several 2025–2026 memory-based rows report "Vanquish Ratio" = Total Long-Term Debt ÷ EBITDA (years required to repay debt from operating earnings). To respect C08's ear-first Pace budget without omitting an exam-recurring formula, it is placed cleanly on the visual reference card at N049. If desired in a future cut, one spoken sentence (320 ÷ 350 = 0.91 years for Sarang Pumps) can be added right after N049.
