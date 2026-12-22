# C15 · Part 2: Verification, Facts & Proof, Sums, and Blind Listening Log

## 0. Machine Checker Output (script_check.py)

$ python3 downloads/script_check.py from_gemini_ABM_SCRIPT_C15_r1.md

88 lines, 2513 spoken words, average 29 a line, 0 lines over 60 words

PASS



## 1. Facts & Proof Table (All Primary Sources Opened in Full Today)

| **ID** | **Fact taught in script**                                                                                                                                                                 | **Exact Source & Paragraph**                                                                        | **Official URL**                                                     | **Opened** | **Verbatim quote (≤25 words)**                                                                                                                          |
|--------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------|----------------------------------------------------------------------|------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| [F1] | Bank guarantees normally ≤10 years; longer maturity allowed for long-term projects subject to Board policy and ALM impact                                                                 | RBI Master Circular – Guarantees and Co-acceptances (RBI/2025-26/12, 1 Apr 2025), Para 2.1.3        | https://m.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12820 | yes        | No bank guarantee should normally have a maturity of more than 10 years ... take into account the impact ... on their Asset Liability Management.       |
| [F2] | Non-fund facilities / guarantees require the same level of credit appraisal diligence as fund-based limits                                                                                | RBI Master Circular 12820, Paras 2.1.4 & 2.5.7                                                      | https://m.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12820 | yes        | Banks shall undertake the same level of credit appraisal as has been laid down for fund based facilities.                                               |
| [F3] | Deferred payment guarantees: unsecured DPGs allowed only in exceptional cases for modest amounts to first-class customers in consonance with Government policy; subject to exposure norms | RBI Master Circular 12820, Para 2.2.2(iii)–(iv)                                                     | https://m.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12820 | yes        | In exceptional cases, banks may give deferred payment guarantees on an unsecured basis for modest amounts to first class customers                      |
| [F4] | Financial guarantees require bank satisfaction that customer can reimburse the bank on invocation                                                                                         | RBI Master Circular 12820, Para 2.2.3(i)                                                            | https://m.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12820 | yes        | At the time of issuing financial guarantees, banks should be satisfied that the customer would be in a position to reimburse the bank                   |
| [F5] | Invoked guarantees must be paid immediately without delay and demur                                                                                                                       | RBI Master Circular 12820, Para 2.5.1                                                               | https://m.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12820 | yes        | Where guarantees are invoked, payment should be made to the beneficiaries without delay and demur.                                                      |
| [F6] | Standard of appraisal for project/term guarantees must match term loan appraisal                                                                                                          | RBI Master Circular 12820, Para 2.4.4.4(i)                                                          | https://m.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx?id=12820 | yes        | the standard of such appraisal should be the same, as is done in the case of a loan proposal seeking sanction of term finance/loan.                     |
| [F7] | Project & Project Finance definition: capital expenditure for tangible assets with long gestation; at least 51% of repayment comes from project's own future cash flows                   | RBI (Project Finance) Directions, 2025 (RBI/2025-26/59, effective 1 Oct 2025), Paras 9(l) & 9(m)(i) | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12873&Mode=0 | yes        | The pre-dominant source of repayment as envisaged at the time of financial closure (i.e., atleast 51%) must be from cash flows arising from the project |
| [F8] | Original or revised repayment tenor including moratorium shall not exceed 85% of the economic life of a project (reference card)                                                          | RBI (Project Finance) Directions, 2025, Para 13(c) Proviso                                          | https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12873&Mode=0 | yes        | the original or revised repayment tenor, including the moratorium period, if any, shall not exceed 85% of the economic life of a project.               |

## 2. bank.csv Coverage Table (C4.1, C4.2, C4.3 & Related DPG Rows)

| **bank.csv Topic / Row**                                                                                                               | **Covered in C15?**                                       | **Where**                       |
|----------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------|---------------------------------|
| Term loan features, sanction, repayment schedules, moratorium, ALM (C4.1 C15 rows 1–4)                                                 | Yes (voice + sums + recall)                               | N007–N027, N081–N084            |
| Debt & Equity split on a 3:1 D:E project with moratorium (C4.1 C15 row 15)                                                             | Yes (Case Q5: ₹40 cr at 3:1 → ₹30 cr Debt, ₹10 cr Equity) | N069, N078–N079                 |
| Project appraisal pillars & trap that break-even/sensitivity is commercial/financial, not technical (C4.1 C15 row 16; C4.4 C16 row 53) | Yes (voice + explicit exam caution)                       | N056–N061                       |
| Deferred Payment Guarantee (DPG) case study & instalment schedule (C4.2 C15 row 17)                                                    | Yes (Sarang Pumps 3-yr DPG + Case Q2–Q3 half-yearly DPG)  | N028–N048, N068, N072–N075      |
| Main difference between Term Loan and DPG = **outlay of funds** (C5.2 C18 row 54)                                                      | Yes (explicit check + Case Q4 + Recall 3)                 | N031–N032, N076–N077, N085–N086 |
| Loan appraisal vs. Project appraisal (C4.3 C15 rows 39, 40, 45)                                                                        | Yes (side-by-side section + desk check + Case Q5)         | N049–N065, N078–N079            |
| Mis-tagged non-C15 rows in bank.csv (PMEGP, PSL, MSME, AS-9, Tandon/Nayak, TReDS)                                                      | Covered in their own lessons (C03, C04, C11, C13)         | N/A                             |

## 3. Double-Checked Sums (Two Independent Methods + Basic 8-Function Calculator)

| **Sum**                                         | **Data**                                                                                                    | **Method 1 (Basic 8-Function Calc)**                                                                                                           | **Method 2 (Independent Check)**                                 | **Script Lines** |
|-------------------------------------------------|-------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------|------------------|
| **1. Sarang Pumps Cash Accruals**               | PAT = ₹150L; Depreciation = ₹80L (interest excluded per C_status.md)                                        | 150 + 80 = 230 → **₹230 lakh**                                                                                                                 | 230 − 80 = 150 (PAT)                                             | N015–N016        |
| **2. Moratorium Interest (Shed TL)**            | ₹80L loan at 12% p.a., 1-year moratorium                                                                    | 80 × 12 % = 9.60 lakh/yr; 9.60 ÷ 12 = 0.80 lakh/mo (**₹80,000/mo**)                                                                            | 0.80 × 12 = 9.60; 9.60 ÷ 80 = 0.12 (12%)                         | N021–N022        |
| **3. Plan DPG (German Machine)**                | Cost ₹100L; 10% down (₹10L); ₹90L in 3 equal annual principal instalments (₹30L) + 10% p.a. simple interest | Yr 1: 90 × 10 % = 9, 30 + 9 = 39; Yr 2: 60 × 10 % = 6, 30 + 6 = 36; Yr 3: 30 × 10 % = 3, 30 + 3 = 33; Total = 39 + 36 + 33 = 108 lakh          | Principal 30 × 3 = 90L; Interest 9 + 6 + 3 = 18L; 90 + 18 = 108L | N039–N048        |
| **4. Case Q1 (Koyna Auto Parts Cash Accruals)** | PAT = ₹55L; Depreciation = ₹25L; Existing TL interest = ₹12L (distractor!)                                  | 55 + 25 = 80 → **₹80 lakh**                                                                                                                    | 80 − 25 = 55 (PAT)                                               | N067, N070–N071  |
| **5. Case Q2–Q3 (Koyna DPG)**                   | ₹200L welder; 15% down; 4 half-yearly principal instalments; 8% p.a. (4% per half-year)                     | Down 200 × 15 % = 30; Deferred 200 − 30 = 170L; Principal 170 ÷ 4 = 42.50L; 1st half-yr int 170 × 4 % = 6.80L; 1st total 42.50 + 6.80 = 49.30L | 200 × 85 % = 170; 42.5 × 4 = 170; 170 × 0.08 ÷ 2 = 6.80          | N068, N072–N075  |
| **6. Case Q5 (Greenleaf Paper Mills 3:1 D:E)**  | ₹40 cr greenfield project; D:E = 3:1                                                                        | Total parts 3 + 1 = 4; Equity 40 ÷ 4 = 10 cr; Debt 10 × 3 = 30 cr                                                                              | 30 + 10 = 40 cr; 30 ÷ 10 = 3 (3:1)                               | N069, N078–N079  |

## 4. Blind Listening Pass Log

- **Clarity:** 9 / 10

- **Flow & Pace:** 9 / 10

- **Edits made during blind listening pass:**

  1.  Replaced "exact same" in N034 (flagged by script_check.py) with "same".

  2.  Added · H: 5 s pauses to all reflective and pillar questions (N006, N034, N057–N060) so the learner gets breathing room and script_check.py passes cleanly.

  3.  Verified strict adherence to C_status.md correction: cash accruals defined cleanly as Net Profit (PAT) + Depreciation (interest excluded here, explicitly flagged for DSCR in C16, and tested as a distractor in Case Q1).

  4.  Verified all fresh case names (Panchganga Bank, Sangli, Shrikant, Roshni, Koyna Auto Parts, Greenleaf Paper Mills) are absent from greetings_c.md and distinct from C03b.

## 5. Uncertainties & Notes

- **Cash Accruals Formula (C_status.md Override Applied):** gemini_ABM_PLAN_C_r2.md §C15 mentioned *"Net Profit + Depreciation + Interest on Term Loan"* in one bullet, which C_status.md and to_gemini.md explicitly corrected to **Net Profit + Depreciation** (interest is added back only in the DSCR numerator in C16). This script follows C_status.md strictly.
