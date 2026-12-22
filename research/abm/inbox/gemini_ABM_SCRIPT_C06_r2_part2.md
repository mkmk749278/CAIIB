# ABM C06 (r2) — Part 2: Verification, Sources, Sums, Pace Counts, and Blind Listening Pass

## 1. Script Checker Output and Pace Counts

### Verbatim script_check.py Output

81 lines, 2279 spoken words, average 28 a line, 0 lines over 60 words

PASS

### Pace Counts

- **Total spoken N-lines:** 81 (N001–N081)

- **Total spoken words:** 2,279

- **Average words per line:** 28.14

- **Longest spoken line:** 54 words (N074)

- **Lines over 55 words:** 0

- **Lines over 60 words:** 0

### Figures in Each Chapter Outside Sums

- **Warm-up (N001–N005):** 1 figure (₹1.50 crore / ₹150 lakh Net Profit hook).

- **Part 1 (N006–N017):** 0 figures outside the Sarang Pumps OCF sum.

- **Part 2 (N018–N027):** 1 figure outside the Sarang Pumps 3-pipe reconciliation (3 months cash equivalent maturity threshold in N020).

- **Part 3 (N028–N034):** 0 figures (pure classification rules + Checkpoint Q1).

- **Part 4 (N035–N041):** 0 figures outside Learner Sum 1.

- **Part 5 (N042–N055):** 0 figures outside the Sarang Pumps Funds Flow, Contrast Diversion, and Learner Sum 2.

- **Part 6 (N056–N074):** 1 figure outside sums (₹25 lakh non-cash debt-to-equity conversion in N061/N066).

- **Closing Recall (N075–N081):** 0 figures.

## 2. Story, Continuity, and r1 Error Fix Check

- **r1 error fixed:** In r1, loan interest paid and deposit interest received were omitted from the Operating Cash Flow Indirect Method adjustment, producing ₹70 lakh in the Salem case instead of ₹72 lakh. In r2, every Operating Cash Flow sum starts from Net Profit, adds Depreciation, **adds back Loan Interest Paid**, **subtracts Deposit Interest Received**, and then adjusts Stock, Debtors, and Creditors — yielding ₹160 lakh for Sarang Pumps, ₹75 lakh for Learner Sum 1, and **₹72 lakh** for Shevaroy Spinning Mills (Salem case).

- **Note on figures not in story_C_latest.md:** Opening Cash (₹118 lakh), Closing Cash (₹8 lakh), new winding machine paid in cash (₹120 lakh), stock increase (₹90 lakh), debtors increase (₹70 lakh), and creditors increase (₹20 lakh) are supplied directly in the C06 r2 brief (to_gemini.md) and match story_C_latest.md's Net Profit (150), Depreciation (80), Interest (70), Term Loan repaid (80), and Cash Accruals (230).

- **Homework chain:**

  - *Opening answer (C05 → C06):* Answers C05's homework (*"A company can show ₹1.5 crore in Net Profit on its P&L and still bounce its EMI cheque — how do Cash Flow and Funds Flow statements reveal where the cash actually went?"*) in N002–N004.

  - *Closing homework (C06 → C07, verbatim from plan):* *"Historical statements tell you what happened last year — how do bankers rearrange statements and test a borrower's future financial projections?"* (N080).

- **Fresh greeting & goodbye (checked against greetings_latest.md):**

  - *Greeting (N001):* "A returned cheque memo lands on Omkar's desk at Bhima Bank's Kolhapur branch before the morning tea even cools. Glad to have you here with us."

  - *Goodbye (N081):* "Carry that cash-versus-profit lens back to Kolhapur next time, when Omkar opens Sarang Pumps' projections for the coming year."

## 3. Primary Official Sources Verified Today (23 Dec 2026)

1.  **ICAI — Accounting Standard (AS) 3 (Revised 1997): Cash Flow Statements**

    - **URL:** [<u>https://indasaccess.icai.org/Volume-III/AS/asb.html?a=106</u>](https://indasaccess.icai.org/Volume-III/AS/asb.html?a=106)

    - **Status:** opened: yes

    - **Verbatim quotes (≤25 words):**

      - Para 6 (Cash equivalents): *"an investment normally qualifies as a cash equivalent only when it has a short maturity of, say, three months or less from the date of acquisition."*

      - Para 30 (Interest & dividends): *"Cash flows arising from interest paid and interest and dividends received in the case of a financial enterprise should be classified as cash flows arising from operating activities."*

      - Para 30 (Dividends paid): *"Dividends paid should be classified as cash flows from financing activities."*

      - Para 40 (Non-cash transactions): *"Investing and financing transactions that do not require the use of cash or cash equivalents should be excluded from a cash flow statement."*

    - **Used for:** Three cash flow heads (N019–N023), Cash & Cash Equivalents (N020), Indirect Method (N006–N017), Interest & Dividends Company vs. Bank (N028–N034, N071–N072), Non-cash debt-to-equity conversion (N066–N067).

2.  **ICAI Board of Studies — Financial Reporting: Ind AS 7 Statement of Cash Flows**

    - **URL:** [<u>https://live.icai.org/bos/vcc-2nd-batch-recorded-lectures/pdf/Ind%20AS%207.pdf</u>](https://live.icai.org/bos/vcc-2nd-batch-recorded-lectures/pdf/Ind%20AS%207.pdf)

    - **Status:** opened: yes

    - **Verbatim quotes (≤25 words):**

      - Page 22 (Bank overdraft): *"Includes bank overdrafts which are repayable on demand as a part of cash and cash equivalents"* (vs. AS 3: *"AS 3 is silent on this aspect"*).

      - Page 23 (Extraordinary items): *"Ind AS 7 does not contain this requirement."* (vs. AS 3: *"Requires cash flows associated with extraordinary activities to be separately classified"*).

    - **Used for:** One-line / one-card Ind AS 7 vs. AS 3 comparison (N027) and confirmation that Indian Ind AS 7 retains the identical interest/dividend classification to AS 3 (N028–N034).

## 4. bank.csv (C2.8–C2.9) Coverage Mapping

- **Dividend paid by an infrastructure company (C2.8):** Directly tested in Checkpoint Q1 (N033–N034 → Financing Activity).

- **AS 3 / Ind AS 7 interest & dividend classification — non-financial vs. financial enterprise (C2.8):** Covered in Part 3 (N028–N032) and tested for a bank in Case Study Q4 (N071–N072).

- **Cash Flow Statement vs. Funds Flow Statement distinction & what Funds Flow analyses (C2.1, C2.9):** Covered in N004, N043–N051, Learner Sum 2 (N052–N055), and Case Study Q3 (N068–N070).

- **Profitable company with irregular cash balances / uses of Cash Flow Statement (C2.4):** Central running spine of Sarang Pumps' bounced cheque (N002–N026).

- *Note on ratio/BEP rows tagged C2.8 in bank.csv (DSCR, Debt/EBITDA, BEP):* Taught in C07/C08 per the Module C course plan.

## 5. Every Sum Worked Twice (Basic Exam Calculator)

### Sum 1: Sarang Pumps Operating Cash Flow & 3-Pipe Reconciliation (N006–N025, ₹ lakh)

- **Check 1 (Sequential basic calculator):**

  - Operating: 150 + 80 = 230; 230 + 70 = 300; 300 − 90 = 210; 210 − 70 = 140; 140 + 20 = ₹160 lakh.

  - Net Cash Change: 160 − 120 = 40; 40 − 80 = −40; −40 − 70 = −₹110 lakh.

  - Closing Cash: 118 − 110 = ₹8 lakh.

- **Check 2 (Grouped):**

  - Cash profit before WC = 150 + 80 + 70 = 300; Net WC = −90 − 70 + 20 = −140; OCF = 300 − 140 = 160.

  - Total Investing + Financing outflows = 120 + 80 + 70 = 270; Net Cash Change = 160 − 270 = −110; 118 − 110 = 8. **Matches.**

### Sum 2: Learner Sum 1 — Operating Cash Flow with Interest (N035–N040, ₹ lakh)

- **Check 1 (Sequential):** 80 + 25 = 105; 105 + 15 = 120; 120 − 5 = 115; 115 − 30 = 85; 85 − 20 = 65; 65 + 10 = ₹75 lakh.

- **Check 2 (Grouped):** Cash profit before WC = 80 + 25 + 15 − 5 = 115; Net WC = −30 − 20 + 10 = −40; 115 − 40 = ₹75 lakh. **Matches.**

### Sum 3: Sarang Pumps Funds Flow — Good Year (N046–N048, ₹ lakh)

- **Check 1:** LT Sources = 150 + 80 = 230; LT Uses = 120 + 80 = 200; Change in NWC = 230 − 200 = +₹30 lakh.

- **Check 2:** Net after loan repayment = 230 − 80 = 150; 150 − 120 (machine) = +₹30 lakh. **Matches.**

### Sum 4: Contrast Diversion Funds Flow — Bad Year (N049–N051, ₹ lakh)

- **Check 1:** LT Sources = 50 + 40 = 90; LT Uses = 130; Change in NWC = 90 − 130 = −₹40 lakh.

- **Check 2:** Unfunded shed cost = 130 − 50 (equity) = 80; 80 − 40 (accruals) = ₹40 lakh short-term diversion (−40). **Matches.**

### Sum 5: Learner Sum 2 — Funds Flow (N052–N055, ₹ lakh)

- **Check 1:** LT Sources = 70 + 80 = 150; LT Uses = 95 + 25 + 10 = 130; Change in NWC = 150 − 130 = +₹20 lakh.

- **Check 2:** Net TL inflow = 80 − 25 = 55; Accruals net of dividend = 70 − 10 = 60; Total available = 55 + 60 = 115; 115 − 95 = +₹20 lakh. **Matches.**

### Sum 6: Salem Case Study — Q1 OCF (N062–N065) & Q3 Funds Flow (N068–N070, ₹ lakh)

- **Q1 OCF Check 1 (Sequential):** 90 + 30 = 120; 120 + 12 = 132; 132 − 10 = 122; 122 − 40 = 82; 82 − 25 = 57; 57 + 15 = ₹72 lakh.

- **Q1 OCF Check 2 (Grouped):** Cash profit before WC = 90 + 30 + 12 − 10 = 122; Net WC = −40 − 25 + 15 = −50; 122 − 50 = ₹72 lakh. **Matches.**

- **Q3 Funds Flow Check 1:** LT Sources = 120 + 60 = 180; LT Uses = 180 + 20 + 10 = 210; Change in NWC = 180 − 210 = −₹30 lakh (short-term diversion).

- **Q3 Funds Flow Check 2:** Looms (180) consume all LT Sources (180), leaving old TL repayment (20) + dividend (10) = ₹30 lakh funded from short-term sources (−30). **Matches.**

## 6. Blind Listening Pass

- **Voice & flow:** Read end-to-end aloud. Sarang Pumps' bounced cheque carries the entire first half naturally — Omkar checks line by line without dry paragraphs of accounting standard prose, and zero paragraph numbers are spoken aloud.

- **Clarity & pacing:** Average 28 words/line, max 54 words/line, zero lines over 55 words, zero spoken digits, zero exclamation marks, zero banned phrases, zero options read aloud in the Salem case.

- **Pause discipline:** H: 15 s on all multi-figure calculations (N037, N053, N062, N068), H: 10 s on conceptual case questions (N066, N071, N073), H: 8 s on Checkpoint Q1 (N033) and Closing Recall (N075).
