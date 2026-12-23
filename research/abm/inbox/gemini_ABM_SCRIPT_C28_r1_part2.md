# ABM Script C28 (r1) — Part 2: Proof, Sources, Bank Coverage, Double-Checked Sums & Blind Listening

## 0. script_check.py Output (PASS)

78 lines, 2880 spoken words, average 37 a line, 0 lines over 60 words

PASS



## 1. Verified Facts Table (All Opened Live Today on rbi.org.in)

Primary source opened live on 23 Dec 2026: **Reserve Bank of India (Commercial Banks – Transfer and Distribution of Credit Risk) Directions, 2025 (Updated as on October 01, 2026)** (RBI/DOR/2025-26/159, DOR.STR.REC.No.78/21.04.048/2025-26, Nov 28, 2025) — https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151

| **ID**  | **Fact**                                                                                                                                                                      | **Script Line(s)**              | **Source & Paragraph**                                | **URL Opened**                                                                                                                            | **Exact Quote (≤ 25 words)**                                                                                                                                                                                                                      | **Opened** |
|---------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------|-------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| [F1]  | Stressed loans = NPAs or SMAs                                                                                                                                                 | N007                            | RBI Directions 13151, Para 13(11)                     | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | "stressed loans" mean loan exposures that are classified as non-performing assets (NPA) or as special mention accounts (SMA);                                                                                                                     | yes        |
| [F2]  | Net Book Value (NBV) = funded outstanding minus specific provisions                                                                                                           | N025–N026                       | RBI Directions 13151, Para 13(7)                      | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | "net book value (NBV)" means the funded outstanding in a loan exposure reduced by the specific provisions made against such exposure;                                                                                                             | yes        |
| [F3]  | Eligible buyers: ARCs and permitted transferees (SCBs, AIFIs, SFBs, NBFCs/HFCs); not IBC s. 29A disqualified                                                                  | N008–N009                       | RBI Directions 13151, Paras 13(8), 13(14), 60         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | In general, bank shall transfer stressed loans, including through bilateral sales, only to permitted transferees and ARCs. / a transferee shall not be a person disqualified in terms of Section 29A of the Insolvency and Bankruptcy Code, 2016; | yes        |
| [F4]  | Fraud accounts may be transferred to ARCs; staff accountability stays with transferor                                                                                         | N010                            | RBI Directions 13151, Para 79                         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | This shall include loan exposures classified as fraud as on the date of transfer... does not absolve the transferor from fixing the staff accountability                                                                                          | yes        |
| [F5]  | Stressed loans transferred via assignment or novation only; loan participation barred                                                                                         | N011–N012, N018–N019            | RBI Directions 13151, Para 56                         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | The transfer of stressed loans must be done through assignment or novation only; loan participation is not permitted in the case of stressed loans.                                                                                               | yes        |
| [F6]  | True sale: immediate separation of risks/rewards, no recourse, no buyback obligation, no contingent price, ≥12-month cooling period                                           | N013–N017, N071–N072            | RBI Directions 13151, Paras 18, 19, 20(1), 21, 63, 67 | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | A loan transfer should result in immediate separation of the transferor from the risks and rewards / no obligation to re-acquire / not be less than 12 months                                                                                     | yes        |
| [F7]  | Ongoing SR valuation by transferor: lower of NAV-based redemption value and loan's NBV at transfer; unredeemed after 5/8 yrs = loss asset (100%)                              | N022–N024                       | RBI Directions 13151, Paras 83, 86                    | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | carry the investment in their books... at lower of the redemption value of SRs arrived based on the NAV as above, and the NBV / treated as loss asset                                                                                             | yes        |
| [F8]  | Shortfall on sale to ARC (Price < NBV): debit to P&L in year of transfer; countercyclical/floating provisions permitted                                                      | N027–N031                       | RBI Directions 13151, Para 81                         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | debit the shortfall to the profit and loss account for the year in which the transfer has taken place. A bank is permitted to use countercyclical or floating provisions                                                                          | yes        |
| [F9]  | Excess on sale to ARC (Price > NBV): reverse ONLY when total cash received > NBV, limited to Cash − NBV                                                                     | N032–N040, N042–N044, N065–N068 | RBI Directions 13151, Para 82                         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | only when the sum of cash received... is higher than the NBV... limited to the extent to which cash received exceeds the NBV                                                                                                                      | yes        |
| [F10] | Sale to non-ARC transferees must be on 100% cash basis                                                                                                                        | N041                            | RBI Directions 13151, Para 68                         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | The transferor shall transfer the stressed loans to transferee(s) other than ARCs only on cash basis.                                                                                                                                             | yes        |
| [F11] | GoI-guaranteed SRs exception: entire excess (Sale Price − NBV) reversed to P&L; non-cash part (Excess − Cash) deducted from CET 1 and no dividend paid from it                | N045–N049, N069–N070            | RBI Directions 13151, Para 82(1)                      | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | reverse the entire excess provision [viz. sale consideration (-) NBV]... non-cash component... deducted from CET 1 capital, and no dividends shall be paid                                                                                      | yes        |
| [F12] | Swiss Challenge Trigger 1: bilateral negotiation with aggregate exposure (incl. investment exposure) of ALL lenders ≥ ₹100 crore                                              | N050–N052, N063–N064            | RBI Directions 13151, Para 62                         | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | must necessarily be followed by an auction through Swiss Challenge method if the aggregate exposure (including investment exposure) of lenders to the borrower/s... is ₹100 crore or more.                                                        | yes        |
| [F13] | Swiss Challenge Trigger 2: ICA resolution-plan exit (75% by value fund+non-fund, 60% by number) → mandatory at ANY exposure                                                   | N053, N058–N059                 | RBI Directions 13151, Para 62 Proviso                 | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | approval of signatories to the intercreditor agreement (ICA) representing 75 per cent by value... and 60 per cent of signatories by number... mandatory irrespective of the above exposure threshold.                                             | yes        |
| [F14] | Two external valuation reports at gross exposure ≥ ₹100 crore; Swiss Challenge min mark-up 5%–15%; refusal to sell triggers higher of challenger discount or extant provision | N054–N056                       | RBI Directions 13151, Paras 59, 90(2), 93(4)–(5)      | [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13151) | exposure being transferred (without netting for provisions)... is ₹100 crore or more, the transferor shall obtain two external valuation reports. / not be less than five per cent and shall not be more than 15 per cent.                        | yes        |

## 2. bank.csv and Depth Check Coverage

- **bank.csv rows for C8.7:** 0 rows are tagged C8.7. One ARC row exists under C9.4 (Row 3292, Dec 2026: *"Asset Reconstruction Companies (ARCs) statement-based question"*) — covered directly by N008, N010, N022–N024, N035–N049, and N051–N056.

- **gemini_ABM_DEPTH_C_r1.md (C8.7 & Part 3 Trap 7):**

  - Sale to ARCs/permitted transferees, Swiss Challenge price discovery, valuation reports, and SRs: taught in full (N006–N059).

  - **Part 3 Trap 7 broken explicitly:** Two external valuation reports required at **₹100 crore or more** (not ₹50 crore — N054); ICA exit threshold is **75% by value and 60% by number** (not 75%/75% — N053, N058–N059). *(Note: Para 75 6-month MHP for a bank purchasing a stressed loan from another lender — vs 12 months in old coaching notes — is omitted from voice to preserve Pace rule #4 and focus on ARC sales.)*

## 3. Every Sum Worked Twice (Basic 8-Function Exam Calculator: + − × ÷ % √)

1.  **Panhala Forgings NBV & Shortfall (N025–N028):**

    - Method 1 (calculator): 120 − 70 = 50 (NBV ₹50 cr); 50 − 42 = 8 (Shortfall ₹8 cr debited to P&L).

    - Method 2 (reverse check): 50 + 70 = 120 (gross); 42 + 8 = 50 (NBV). Exact.

2.  **Panhala Forgings Nil Write-Back & GoI-SR Comparison (N032–N036, N046–N049):**

    - Ordinary SRs (Para 82): NBV ₹50 cr, Price ₹60 cr (₹9 cr cash + ₹51 cr SRs). Cash 9 ≤ 50 → Write-back = **NIL (₹0)**.

    - GoI-Guaranteed SRs (Para 82(1)): Method 1: 60 − 50 = 10 (₹10 cr to P&L); 10 − 9 = 1 (₹1 cr non-cash deducted from CET 1, no dividend). Method 2: 9 (cash) + 1 (non-cash CET 1) = 10 (total excess). Exact.

3.  **Panhala Forgings Cash-Above-NBV Write-Back (N038–N040):**

    - Method 1 (calculator): Bid ₹70 cr (₹56 cr cash + ₹14 cr SRs) vs NBV ₹50 cr. 56 > 50 → 56 − 50 = 6 (₹6 cr to P&L; ₹14 cr SRs unbooked).

    - Method 2 (reverse check): 50 (NBV) + 6 (write-back) = 56 (cash); 56 + 14 = 70 (bid). Exact.

4.  **Learner Calculator Sum — Paper Mill Loan (N042–N044):**

    - Method 1 (calculator): 90 − 45 = 45 (NBV ₹45 cr); Cash ₹52 cr > ₹45 cr → 52 − 45 = 7 (₹7 cr to P&L).

    - Method 2 (reverse check): 45 + 7 = 52 (cash); 52 + 13 = 65 (offer). Exact.

5.  **Solapur Case Study — Siddheshwar Looms (N060–N070):**

    - Base NBV: 40 − 20 = 20 (check: 20 + 20 = 40).

    - Q2 (Bid 1, ordinary SRs): Cash 12 ≤ 20 → **NIL (₹0)**.

    - Q3 (Bid 2, ordinary SRs): Cash 23 > 20 → 23 − 20 = 3 (₹3 cr to P&L; check: 20 + 3 = 23).

    - Q4 (Bid 1 with GoI-guaranteed SRs): Excess 28 − 20 = 8 (₹8 cr to P&L); Non-cash CET 1 deduction = max(0, 8 − 12) = ₹0 (since ₹12 cr cash already exceeds ₹8 cr excess). Exact.

## 4. Blind-Listening Self-Audit (Spoken Lines Only)

- **Pass 1 findings & fixes:**

  1.  N073 (closing recall answer) packed all 4 answers into one 81-word, 7-comma line (script_check.py FAIL). Split into two crisp lines (N074 for items 1–2 and N075 for items 3–4).

  2.  N042 (learner calculator sum) ran 63 words in one breath. Split into N042 (setup data) and N043 (cash/SR split + question with H: 15 s) so a tired listener can jot down 90 − 45 = 45 before hearing the ₹52 cr cash figure.

  3.  Turned three character narrative questions (N006, N011, N021) into natural indirect speech so the ear never confuses a character's setup line with a learner pause question.

  4.  Tightened N004 and N058 so zero lines exceed 60 words (average 37 words/line, PASS).

- **Final blind-listening scores:** Clarity **9 / 10**, Flow **9 / 10**, Exam prep **9.5 / 10**, Keep watching **9 / 10**.

## 5. Uncertainties

None — every governing paragraph of RBI Directions 13151 (13(7), 13(8), 13(11), 13(14), 18–21, 56, 59–63, 67–68, 79, 81–83, 86, 90(2), 93) was opened live on rbi.org.in today and matches C_status.md and gemini_ABM_PLAN_C_r2.md §C28.
