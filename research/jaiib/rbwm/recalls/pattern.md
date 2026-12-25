# JAIIB RBWM Pattern Analysis (r1): How the Examiner Thinks (Target: May 2027 Paper, Rules as at 31 Dec 2026)

## 0. Input Verification & Recall-Data Caveats

All five question files and the official syllabus file in `CAIIB/JAIIB/RBWM/_pattern/` were read in full:

- `questions_part1.csv`: **432 rows** (`RBWM-0001` [`A1.1`] to `RBWM-0214` [`B4.15`])  
- `questions_part2.csv`: **486 rows** (`RBWM-0215` [`B4.16`] to `RBWM-1425` [`B10.1`])  
- `questions_part3.csv`: **486 rows** (`RBWM-1426` [`B10.1`] to `RBWM-1652` [`D2.1`])  
- `questions_part4.csv`: **470 rows** (`RBWM-1653` [`D2.1`] to `RBWM-1133` [`D8.3`])  
- `questions_part5.csv`: **45 rows** (`RBWM-1134` [`D8.3`] to `RBWM-1919` [`D8.5`])  
- **Total**: **1,919 unique `qid`s** (0 unmapped `syllabus_id`s); `syllabus_official.md` contains **278 sub-topics** across 30 units (Modules A–D).

**Where the proof is thin (recall bias caveats):**

1. **513 rows** carry `unknown` in `cycles` (excluded from per-cycle trends); **61 rows** are from `2022-02` (pre-2023 syllabus revision); **8 rows** are tagged generically `2026` (7 of 8 are topic-only stubs).  
2. **495 of 1,919 rows (25.8%)** are `topic`-only memory stubs (*"Topic only: ..."*) where the candidate remembered the topic but not the exact wording or form. In **`2024-05`** (98/155 = 63.2% topic-only), **`2024-11`** (129/240 = 53.8%), and **`2026-11`** (162/269 = 60.2%), topic stubs dominate, so form shares in those three cycles are noisy and under-report multi-statement and NOT/incorrect questions (which candidates struggle to recall verbatim).  
3. Multi-question case studies are frequently recalled as a single `Topic only: case study on ...` row (e.g., `RBWM-0258`, `RBWM-0325`, `RBWM-0497`, `RBWM-0525`, `RBWM-0773`) rather than 4–5 separate `qid`s, meaning true case-study weight in the exam is higher than raw `case` row counts suggest.

---

## 1. Per-Cycle Evolution (2023 Onward): What Grew, What Faded

Percentages below use **Non-Topic Full Questions (`N`)** as the denominator so topic-only memory stubs do not distort format shares. Note that `not_incorrect` and `statements_1234` overlap slightly with `define` where a question asks *"Which statements are correct: (1)...(2)...(3)..."* (counted under its tagged form *and* under `statements_1234`).

| Cycle | Total Rows | Non-Topic Full Qs (N) | Topic-Only Stubs | Definition (% of N) | NOT / Incorrect (% of N) | Statements 1-2-3-4 (% of N) | Match | Order | A&R | Sum (% of N) | Case (% of N) | Figure / Time / Who / Compare |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | :---- |
| 2023-05 | 338 | 246 | 92 | 133 (54.1%) | 22 (8.9%) | 10 (4.1%) | 3 | 5 | 0 | 2 (0.8%) | 13 (5.3%) | 33 / 9 / 16 / 12 |
| 2023-10 | 220 | 152 | 68 | 74 (48.7%) | 29 (19.1%) | 9 (5.9%) | 0 | 3 | 0 | 3 (2.0%) | 8 (5.3%) | 22 / 7 / 7 / 5 |
| 2023-11 | 224 | 160 | 64 | 69 (43.1%) | 16 (10.0%) | 5 (3.1%) | 0 | 2 | 0 | 7 (4.4%) | 4 (2.5%) | 35 / 14 / 9 / 4 |
| 2024-05 | 155 | 57 | 98 | 18 (31.6%) | 3 (5.3%) | 0 (0.0%) | 1 | 1 | 0 | 1 (1.8%) | 5 (8.8%) | 18 / 2 / 5 / 4 |
| 2024-06 | 218 | 133 | 85 | 61 (45.9%) | 27 (20.3%) | 4 (3.0%) | 3 | 0 | 0 | 2 (1.5%) | 2 (1.5%) | 18 / 4 / 15 / 5 |
| 2024-10 | 238 | 159 | 79 | 56 (35.2%) | 19 (11.9%) | 4 (2.5%) | 2 | 1 | 0 | 3 (1.9%) | 3 (1.9%) | 40 / 11 / 22 / 6 |
| 2024-11 | 240 | 111 | 129 | 48 (43.2%) | 4 (3.6%) | 0 (0.0%) | 0 | 1 | 0 | 5 (4.5%) | 5 (4.5%) | 28 / 3 / 12 / 6 |
| 2025-05 | 392 | 247 | 145 | 94 (38.1%) | 34 (13.8%) | 16 (6.5%) | 5 | 2 | 0 | 27 (10.9%) | 36 (14.6%) | 17 / 10 / 11 / 13 |
| 2025-11 | 319 | 191 | 128 | 64 (33.5%) | 21 (11.0%) | 10 (5.2%) | 2 | 1 | 0 | 23 (12.0%) | 32 (16.8%) | 21 / 13 / 3 / 13 |
| 2026 | 8 | 1 | 7 | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 | 0 | 0 | 0 (0.0%) | 1 (100.0%) | 0 / 0 / 0 / 0 |
| 2026-05 | 410 | 267 | 143 | 71 (26.6%) | 43 (16.1%) | 25 (9.4%) | 4 | 4 | 0 | 41 (15.4%) | 15 (5.6%) | 61 / 16 / 6 / 8 |
| 2026-11 | 269 | 107 | 162 | 32 (29.9%) | 3 (2.8%) | 0 (0.0%) | 5 | 2 | 0 | 6 (5.6%) | 10 (9.3%) | 25 / 13 / 6 / 8 |

### Key Structural Trends (2023 → 2026)

1. **Numericals (`sum`) exploded 10x–19x in 2025–2026:** From **0.8%–4.5%** of full questions in 2023–2024 (`2` in `2023-05`, `3` in `2023-10`, `7` in `2023-11`, `1–5` across 2024), numericals jumped to **10.9% (`27`) in `2025-05`**, **12.0% (`23`) in `2025-11`**, and **15.4% (`41`) in `2026-05`**. The `2026-11` dip to `6` (`5.6%`) is thin-recall noise (`N = 107`, 60% topic stubs). Proof: `RBWM-0064`, `RBWM-0940`, `RBWM-1055`, `RBWM-1131`–`RBWM-1136`, `RBWM-1320`, `RBWM-1869`, `RBWM-1878`.  
2. **Pure Definitions (`define`) cut nearly in half:** Fell steadily from **54.1%** (`2023-05`) and **48.7%** (`2023-10`) down to **38.1%** (`2025-05`), **33.5%** (`2025-11`), **26.6%** (`2026-05`), and **29.9%** (`2026-11`). The examiner stopped rewarding rote one-line glossary recall.  
3. **Multi-Statement (1-2-3-4) & Negative ("NOT / Incorrect") Questions surged in high-recall recent cycles:** `statements_1234` rose from **2.5%–5.9%** in 2023–2024 to **6.5% (`16`) in `2025-05`** and **9.4% (`25`) in `2026-05`** (e.g., `RBWM-1227`, `RBWM-1248`, `RBWM-1655`, `RBWM-1724`). `NOT / Incorrect` peaked at **16.1% (`43`) in `2026-05`** (e.g., `RBWM-1431`, `RBWM-1432`, `RBWM-1804`).  
4. **Scenario Cases (`case`) spiked in 2025 (`14.6%` in `2025-05`, `16.8%` in `2025-11`)** before partly shifting into numericals in `2026-05` (`5.6%` pure case, `15.4%` sum). Multi-question linked cases appear in recalls (e.g., `RBWM-1870`–`RBWM-1872` Mr. RK loan amortization; `RBWM-1873`–`RBWM-1876` Mr. Aniket home loan + rate reset; `RBWM-1342`/`RBWM-1343`/`RBWM-1488`/`RBWM-1512` XYZ Bank credit card entry; `RBWM-1465` Prospera Industries DRT vs civil court).  
5. **Fresh Regulatory Amendments are tested within 1–2 cycles:** `2026-05` and `2026-11` immediately tested the **Banking Laws (Amendment) Act, 2025** 4-nominee rule (`RBWM-0219`, `RBWM-0223`, `RBWM-0227`), **Deceased Depositor Claims 2025** ₹15L/₹5L & Bank Rate + 4% (`RBWM-1227`), **Current Account 10% exposure discipline** (`RBWM-1203`), **Income-tax Act, 2025** single TDS declaration replacing 15G/15H (`RBWM-1247`), and **Budget 2025** ₹12L/₹12.75L New Tax Regime rebate (`RBWM-1721`).  
6. **Single-fact `who` questions faded** (from 6.5%–13.8% in 2023–2024 down to 1.6% in `2025-11` and 2.2% in `2026-05`). **`Match` (18 rows total, 0–5/cycle)** and **`Order` (13–15 rows total, 0–5/cycle)** remain steady niche formats (`RBWM-0015`, `RBWM-0016`, `RBWM-1398`, `RBWM-1579`, `RBWM-1684`, `RBWM-1161`, `RBWM-0309`).  
7. **Assertion & Reason (`A&R`): 0 rows across all 1,919 recalls.** There is zero evidence of A&R format in JAIIB RBWM (thin-proof note: even if a rare A&R appeared and was recalled as `define` or `incorrect-statement`, it is not a recurring RBWM pattern).

---

## 2. Per-Module & Sub-Topic Distribution

### Module-Level Summary

| Module | Syllabus Sub-Topics | Asked | Never Asked | Total Rows | Non-Topic Qs | Total Recall Mentions (`times`) | Usual Non-Topic Forms |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: | :---- |
| Module A: Retail Banking | 25 | 23 | 2 | 200 | 147 | 684 | define (60), sum (40), incorrect-statement (15) |
| Module B: Retail Products and Recovery | 128 | 103 | 25 | 863 | 643 | 3054 | define (241), figure (127), incorrect-statement (89) |
| Module C: Support Services – Marketing of Banking Services/Products | 40 | 28 | 12 | 224 | 165 | 714 | define (80), incorrect-statement (28), figure (16) |
| Module D: Wealth Management | 85 | 71 | 14 | 632 | 469 | 2173 | define (187), sum (71), incorrect-statement (57) |

- **Module B** is the core weight of the exam (**45.0% of all rows**, **45.2% of non-topic questions**), driven by figure/slab, time-limit, and operational-rule questions.  
- **Module D** is the #2 weight (**32.9% of rows**) and the **#1 source of numericals** (`71` of `129` sums = 55.0%, led by TVM `D7.2`, Depreciation `D8.3`, EMI/Amortization `D7.4`, Capital Gains `D3.15`, Sinking Fund `D8.4`).  
- **Module A** has only 25 sub-topics (23 hit!) yet generates **40 sums** (31.0% of all sums), almost all inside **Unit A4 (Branch Profitability: `A4.5`, `A4.6`, `A4.9`)**.  
- **Module C** is the lightest (**11.7% of rows**, 12 of 40 sub-topics never asked) and concentrates heavily in **ATMs (`C2.3`), Unauthorised EBT Liability (`C2.7`), Ombudsman (`C5.7`), Marketing/4Ps (`C1.1`, `C1.2`), and CRM (`C4.1`)**.

### Top 60 Most Frequently Returning Sub-Topics

Ranked by distinct named exam cycles (excluding `unknown`), then non-topic full questions, total rows, and recall mentions.

| Rank | Syllabus ID | Sub-Topic | Named Cycles | Total Rows (Non-Topic) | Usual Form(s) | Proof `qid`s |
| ----: | :---- | :---- | ----: | ----: | :---- | :---- |
| 1 | `B6.1` | Credit Cards | 12 | 58 (43) | define (15), sum (7) | RBWM-0320, RBWM-0321, RBWM-0322 |
| 2 | `B1.1` | Maslow’s Theory and Customer Requirements | 12 | 36 (28) | define (12), case (7) | RBWM-0099, RBWM-0100, RBWM-0101 |
| 3 | `B10.4` | Classification of Irregular Loan Accounts | 12 | 39 (27) | define (8), figure (8) | RBWM-0497, RBWM-0498, RBWM-0499 |
| 4 | `B10.6` | Securitization and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 (SARFAESI Act) | 12 | 30 (25) | define (10), time (6) | RBWM-0522, RBWM-0523, RBWM-0524 |
| 5 | `D2.8` | Portfolio Management | 12 | 7 (6) | case (2), define (2) | RBWM-0772, RBWM-0773, RBWM-0774 |
| 6 | `D7.2` | Time Value of Money-interest and Annuities | 11 | 68 (49) | sum (32), define (8) | RBWM-0935, RBWM-0936, RBWM-0937 |
| 7 | `B7.1` | Electronic Payment Systems | 11 | 62 (44) | figure (19), define (8) | RBWM-0380, RBWM-0381, RBWM-0382 |
| 8 | `B5.1` | Home Loans | 11 | 34 (26) | figure (9), sum (5) | RBWM-0256, RBWM-0257, RBWM-0258 |
| 9 | `B5.9` | Processing of Retail Loans | 11 | 27 (24) | define (12), incorrect-statement (6) | RBWM-0307, RBWM-0308, RBWM-0309 |
| 10 | `D3.15` | Capital Gains Tax | 11 | 35 (23) | define (11), sum (4) | RBWM-0837, RBWM-0838, RBWM-0839 |
| 11 | `B4.5` | Documents required for opening various types of Current Accounts | 11 | 26 (17) | define (7), incorrect-statement (4) | RBWM-0161, RBWM-0162, RBWM-0163 |
| 12 | `A2.1` | Business Models | 11 | 23 (17) | define (10), match (2) | RBWM-0015, RBWM-0016, RBWM-0017 |
| 13 | `B5.2` | Housing Loan under Prime Minister’s Awas Yojana (PMAY) | 11 | 23 (16) | figure (9), incorrect-statement (3) | RBWM-0271, RBWM-0272, RBWM-0273 |
| 14 | `D1.1` | Wealth Management – Broad View | 11 | 15 (13) | define (7), incorrect-statement (3) | RBWM-0703, RBWM-0704, RBWM-0705 |
| 15 | `B2.1` | Product Development Process | 11 | 17 (10) | define (8), case (1) | RBWM-0115, RBWM-0116, RBWM-0117 |
| 16 | `C4.1` | Customer Relationship Management in Retail Banking | 11 | 16 (8) | define (7), case (1) | RBWM-0657, RBWM-0658, RBWM-0659 |
| 17 | `B4.17` | Services offered in Savings Bank Accounts | 11 | 15 (8) | figure (3), time (2) | RBWM-0217, RBWM-0218, RBWM-0219 |
| 18 | `A1.1` | Characteristics of Retail Banking | 11 | 15 (8) | define (4), figure (2) | RBWM-0001, RBWM-1000, RBWM-1001 |
| 19 | `B3.1` | What is a Credit Score? | 11 | 12 (7) | figure (4), define (3) | RBWM-0144, RBWM-0145, RBWM-0146 |
| 20 | `B8.1` | Technology in Retail Banking | 11 | 12 (5) | define (3), who (1) | RBWM-0456, RBWM-0457, RBWM-1386 |
| 21 | `C2.3` | Automated Teller Machines | 10 | 33 (26) | incorrect-statement (7), figure (7) | RBWM-0609, RBWM-0610, RBWM-0611 |
| 22 | `C5.7` | Customer Grievances Handling Mechanism | 10 | 27 (20) | define (11), time (3) | RBWM-0677, RBWM-0678, RBWM-0679 |
| 23 | `B5.7` | Educational Loans | 10 | 24 (19) | figure (8), define (6) | RBWM-0289, RBWM-0290, RBWM-0291 |
| 24 | `D4.3` | Insurance Business | 10 | 25 (16) | define (6), incorrect-statement (4) | RBWM-0864, RBWM-0865, RBWM-0866 |
| 25 | `C1.1` | Marketing in Retail Banking | 10 | 23 (16) | define (13), order (2) | RBWM-0583, RBWM-0584, RBWM-0585 |
| 26 | `D4.4` | Some Social Security Insurance Schemes | 10 | 21 (16) | figure (7), define (3) | RBWM-0878, RBWM-0879, RBWM-0880 |
| 27 | `D1.8` | Mutual fund | 10 | 25 (15) | define (5), case (3) | RBWM-0730, RBWM-0731, RBWM-0732 |
| 28 | `B12.1` | Securitization of Assets | 10 | 22 (15) | define (7), figure (4) | RBWM-0567, RBWM-0568, RBWM-0569 |
| 29 | `A4.7` | Profit and Profitability in the context of Banking | 10 | 19 (14) | define (9), sum (2) | RBWM-0072, RBWM-0073, RBWM-0074 |
| 30 | `B4.13` | Who Can Open a Savings Bank Account? | 10 | 17 (14) | define (10), who (2) | RBWM-0201, RBWM-0202, RBWM-0203 |
| 31 | `B2.2` | Product Life Cycle | 10 | 16 (14) | define (6), case (3) | RBWM-0123, RBWM-0124, RBWM-0125 |
| 32 | `B4.11` | Savings Bank Account: An Introduction | 10 | 20 (13) | define (7), figure (3) | RBWM-0187, RBWM-0188, RBWM-0189 |
| 33 | `C1.2` | Marketing Mix in Retail Banking | 10 | 18 (12) | define (6), incorrect-statement (5) | RBWM-0595, RBWM-0596, RBWM-0597 |
| 34 | `B10.7` | Debt Recovery Tribunal (DRT) | 10 | 13 (10) | define (3), figure (2) | RBWM-0544, RBWM-0545, RBWM-0546 |
| 35 | `D3.8` | Heads of Income for computation of the total income | 10 | 15 (9) | define (4), case (2) | RBWM-0811, RBWM-0812, RBWM-0813 |
| 36 | `A4.10` | Return on Equity (ROE) for Banks | 10 | 10 (7) | define (5), sum (2) | RBWM-0087, RBWM-0088, RBWM-0089 |
| 37 | `D4.9` | Other Agency Business by Banks | 10 | 8 (7) | define (3), incorrect-statement (3) | RBWM-0897, RBWM-0898, RBWM-0899 |
| 38 | `A3.2` | Distinction between Retail and Corporate/ Wholesale Banking | 10 | 10 (6) | compare (4), incorrect-statement (1) | RBWM-0029, RBWM-0030, RBWM-0031 |
| 39 | `B4.29` | Deposit of TDS to Income Tax Department by Banks | 10 | 10 (6) | figure (3), incorrect-statement (2) | RBWM-0249, RBWM-0250, RBWM-0251 |
| 40 | `B4.9` | Inoperative Accounts | 10 | 8 (5) | time (2), define (1) | RBWM-0182, RBWM-0183, RBWM-1207 |
| 41 | `D2.4` | Investment Banking | 10 | 7 (4) | figure (2), define (1) | RBWM-0765, RBWM-0766, RBWM-1659 |
| 42 | `D1.6` | Bond | 9 | 24 (18) | define (10), figure (2) | RBWM-0717, RBWM-0718, RBWM-0719 |
| 43 | `D7.4` | Loan Calculator and Loan Amortization Schedule | 9 | 20 (17) | sum (7), case (7) | RBWM-0970, RBWM-0971, RBWM-0972 |
| 44 | `B7.2` | National Electronic Funds Transfer (NEFT) | 9 | 18 (17) | figure (6), define (5) | RBWM-0431, RBWM-0432, RBWM-0433 |
| 45 | `A4.9` | The ROA (Return on Asset) | 9 | 17 (15) | sum (11), define (2) | RBWM-0083, RBWM-0084, RBWM-1079 |
| 46 | `B8.11` | Digital Lending | 9 | 17 (11) | define (4), match (2) | RBWM-0480, RBWM-0481, RBWM-0482 |
| 47 | `B5.5` | Auto/Vehicle Loans | 9 | 11 (9) | compare (2), time (2) | RBWM-0281, RBWM-0282, RBWM-0283 |
| 48 | `D2.1` | Element of Investment | 9 | 11 (8) | define (4), incorrect-statement (4) | RBWM-0756, RBWM-1650, RBWM-1651 |
| 49 | `B3.8` | Credit Information Companies in India | 9 | 8 (8) | define (4), incorrect-statement (2) | RBWM-0154, RBWM-0155, RBWM-1176 |
| 50 | `D5.5` | Appraisal of Loan Request | 9 | 12 (7) | define (2), figure (1) | RBWM-0903, RBWM-0904, RBWM-0905 |
| 51 | `C6.1` | Functions of MKIS | 9 | 7 (5) | define (4), incorrect-statement (1) | RBWM-0697, RBWM-1549, RBWM-1550 |
| 52 | `A4.6` | Operating Profit and Net Profit | 8 | 27 (22) | sum (15), define (7) | RBWM-0063, RBWM-0064, RBWM-0065 |
| 53 | `C2.7` | Customer’s Liability on Unauthorized Electronic Transactions | 8 | 21 (18) | define (6), figure (4) | RBWM-0636, RBWM-0637, RBWM-0638 |
| 54 | `B6.3` | Pre-paid Cards | 8 | 19 (15) | figure (9), define (3) | RBWM-0349, RBWM-0350, RBWM-0351 |
| 55 | `D3.13` | Investment Products for Tax Savings | 8 | 19 (14) | define (7), figure (7) | RBWM-0825, RBWM-0826, RBWM-0827 |
| 56 | `D6.1` | Tax Benefits in Respect of Housing Finance | 8 | 17 (14) | define (4), incorrect-statement (4) | RBWM-0928, RBWM-0929, RBWM-0930 |
| 57 | `D8.2` | Land with Building | 8 | 15 (10) | define (7), sum (1) | RBWM-1877, RBWM-1878, RBWM-1881 |
| 58 | `D4.2` | Mutual Fund Business | 8 | 12 (9) | define (5), incorrect-statement (3) | RBWM-0860, RBWM-1750, RBWM-1751 |
| 59 | `A4.5` | Gross Profit | 8 | 11 (9) | sum (6), define (3) | RBWM-0056, RBWM-0057, RBWM-0058 |
| 60 | `D5.12` | Registration of Charges with CERSAI on Security Internet | 8 | 10 (8) | define (4), time (2) | RBWM-0922, RBWM-0923, RBWM-0924 |

### All 53 Never-Asked Sub-Topics (0 Rows in All 1,919 Questions)

Out of 278 official syllabus sub-topics, **53 have never appeared in any recall** (heavy concentration in generic narrative/AI-fluff units `B9`, `C6`, `D1`, and procedural home-loan sub-headings in `D5`):

- **Module A (2)**: `A4.12` Strategies for Improving Efficiencies of Banking Operations; `A4.16` Essential Factors to Make Continuous Improvement in Profitability.  
- **Module B (25)**: `B2.3` Product Lines of a Banker; `B2.8` New Product Development; `B3.9` Issues in Credit Scoring; `B3.10` Mistakes in Credit Scoring; `B4.2` Current Deposit: An Introduction; `B4.4` Advantage of Current Deposit Account; `B4.8` Transfer of Accounts; `B4.12` Advantages and Importance of Savings Bank Deposits to Customers; `B4.22` Term Deposit accounts of minors; `B7.7` Bharat Bill Payment System (BBPS); `B8.3` Some Important User Friendly Features; `B8.10` Wealth Management Solutions; `B9.1` Dimensions of Banking Technology; `B9.2` Banking Today; `B9.3` Relationship between Banking and Technology; `B9.5` A New Era in Banking; `B9.6` Evolution of Banking Technology in India; `B9.7` Challenges towards adoption of Technology by Indian Banks; `B9.13` Artificial Intelligence Industry in India; `B9.16` Why AI in Banking Industry?; `B9.17` Benefits of Artificial Intelligence Technology in Banking and Finance; `B9.19` Artificial Intelligence in Retail Banking in India; `B9.20` The Challenges Facing India’s AI Development; `B9.21` Benefits of AI in Retail Banking; `B11.5` Designing MIS for a Bank.  
- **Module C (12)**: `C3.3` Dedicated Marketing Managers; `C4.5` Implementation Stages in CRM; `C4.7` Impact of CRM on Customer Satisfaction; `C5.2` Main Aims and Objects; `C5.4` Code of Banks Commitment to Micro and Small Enterprises; `C5.8` General Information; `C6.3` The MKIS Model; `C6.4` Observations; `C6.5` Usage of Computers in MKIS; `C6.7` Supports for Marketing Mix Decisions; `C6.10` Recommendations; `C6.11` Advantages of MKIS.  
- **Module D (14)**: `D1.11` Strategic Business Strategy; `D1.13` Private Wealth Management; `D1.15` Wealth Management Assessment; `D1.18` Importance of Wealth Management; `D2.3` Steps in Investment Management; `D3.4` Previous Year; `D5.3` Documents to be Submitted for Availing a Home Loan; `D5.4` Application Received through Agent; `D5.6` Other Relevant Issues at Pre-sanction Stage; `D5.11` Other Securities; `D5.13` Monitoring; `D5.14` Closure of Account; `D5.15` Home Loan Frauds; `D8.1` Who does Valuation?.

*(Note: 3 additional sub-topics appeared **only** in `unknown`-cycle recalls and never in a dated 2022–2026 cycle: `B3.6` Positive Side of Credit Score [`RBWM-1174`], `B4.26` Renewal of FD [`RBWM-1243`], and `B4.30` 2 in 1 Account [`RBWM-1251`].)*

---

## 3. Examiner Traps: 45 Verified Confusable Pairs

The RBWM examiner rarely invents obscure facts; instead, he **swaps one adjacent figure, threshold, authority, statutory period, or near-equal term** from a sibling rule. Below are **45 verified trap pairs** grouped by trap mechanism, each anchored in real `qid`s.

### A. Figure, Slab & Time-Limit Traps (15 Pairs)

1. **Home Loan LTV Slabs vs. Stamp Duty Inclusion Ceiling:** ≤₹30L (90%), >₹30L–₹75L (80%), >₹75L (75%) vs. stamp duty/registration included in cost *only* when property cost ≤₹10 lakh (`RBWM-0256`, `RBWM-0260`, `RBWM-0261`, `RBWM-1255`, `RBWM-1258`).  
2. **Education Loan Security & Margin Slabs:** ≤₹4L (no margin, no security), >₹4L–₹7.5L (third-party guarantee; 5% India / 15% abroad margin), >₹7.5L (tangible collateral + future income assignment) vs. **PSL ceiling ₹25 lakh** (`RBWM-0289`, `RBWM-0292`, `RBWM-0294`, `RBWM-0295`).  
3. **Inoperative Account (2 years) vs. Unclaimed Deposit / DEAF Transfer (10 years):** Both count inactivity with no customer-induced transactions, and the examiner swaps 2 years vs. 10 years (`RBWM-0182`, `RBWM-0183`).  
4. **Small Account (BSBDA-Small) Three Caps & Two-Stage Validity:** Max balance ₹50,000, max monthly withdrawals ₹10,000, max annual credits ₹1,00,000, validity 12 months + 12 months extension (24 months max, NOT 36 months) (`RBWM-0187`, `RBWM-0215`, `RBWM-1224`, `RBWM-1225`).  
5. **Periodic KYC Updation Intervals:** High Risk = 2 years, Medium Risk = 8 years, Low Risk = 10 years (candidates routinely guess 5 years for Medium Risk) (`RBWM-1194`, `RBWM-1195`, `RBWM-1226`).  
6. **TDS on FD Interest — With PAN (10%) vs. Without PAN (20%) & Age Thresholds:** Swapping 10% vs. 20%, and Senior Citizen vs. Non-Senior threshold (note Budget 2025 raised Section 194A thresholds to ₹1,00,000 senior / ₹50,000 non-senior w.e.f. Apr 1, 2025) (`RBWM-0249`, `RBWM-0250`, `RBWM-0251`, `RBWM-1248`).  
7. **Unauthorised EBT Customer Liability Matrix (4–7 Working Days):** BSBDA = ₹5,000; other SB / MSME / OD-CC ≤₹25L / CC ≤₹5L = ₹10,000; all other accounts & CC >₹5L = ₹25,000; vs. **0–3 working days = Zero liability**, **>7 working days = Board policy**; shadow credit **10 working days**, resolution **90 days** (`RBWM-0636`, `RBWM-0640`, `RBWM-0641`, `RBWM-0642`, `RBWM-1545`, `RBWM-1546`).  
8. **SARFAESI Statutory Timelines:** Demand notice Sec 13(2) = **60 days**; Bank reply to objection Sec 13(3A) = **15 days**; Possession notice newspaper publication = **7 days**; Borrower application to DRT Sec 17 = **45 days**; Appeal to DRAT Sec 18 = **30 days** (with **50%** deposit, reducible to **25%**) (`RBWM-0522`, `RBWM-0526`, `RBWM-0527`, `RBWM-0528`, `RBWM-0529`, `RBWM-0538`).  
9. **DRT vs. SARFAESI vs. Lok Adalat Pecuniary Thresholds:** DRT minimum = **₹20 lakh**; SARFAESI minimum = **>₹1 lakh** (and >20% principal+interest); Lok Adalat ceiling = **₹20 lakh** (`RBWM-0547`, `RBWM-1466`).  
10. **SMA-0 / SMA-1 / SMA-2 / NPA Days & Provisioning Rates:** SMA-1 = 31–60 days vs. NPA = >90 days; Sub-standard secured = 15% vs. unsecured = 25%; D1 secured = 25%, D2 secured = 40%, D3 = 100%; Standard CRE = 1.00% vs. Agri/SME = 0.25% (`RBWM-0500`, `RBWM-0501`, `RBWM-0502`, `RBWM-0503`, `RBWM-1435`, `RBWM-1437`, `RBWM-1440`).  
11. **Securitisation MRR Percentages:** Loans with original maturity ≤24 months = **5%**, >24 months = **10%**, RMBS (regardless of maturity) = **5%**, bullet repayment loans = **10%** (`RBWM-0567`, `RBWM-0569`, `RBWM-0570`, `RBWM-0571`, `RBWM-0572`).  
12. **UPI Channels & Limits:** General UPI / P2P = ₹1,00,000; USSD (`*99#`) = ₹5,000; UPI Lite per-txn vs. wallet cap (₹1,000 / ₹5,000 after RBI Oct 2024 hike; old ₹500 / ₹2,000); UPI 123PAY = ₹10,000 (old ₹5,000); Verified merchant special categories = ₹5 lakh/txn (`RBWM-0391`, `RBWM-0395`, `RBWM-0396`, `RBWM-0397`, `RBWM-0398`, `RBWM-0399`).  
13. **UTR & Identifier Character Lengths:** NEFT UTR = **16 characters**, RTGS UTR = **22 characters**, IFSC = **11 characters**, LEI = **20 characters** (`RBWM-0445`, `RBWM-0446`, `RBWM-1372`).  
14. **PPI Limits — Small PPI vs. Full-KYC PPI:** Small PPI = **₹10,000** monthly/outstanding cap (no cash withdrawal); Full-KYC PPI = **₹2,00,000** outstanding cap; Cash loading = **₹50,000/month** (`RBWM-0351`, `RBWM-0355`, `RBWM-0356`, `RBWM-1349`).  
15. **Home Loan Tax Deduction Caps — Purchase/Construction vs. Repairs vs. Delayed Construction:** Section 24(b) self-occupied purchase/construction = **₹2,00,000**, but **repairs/renovation** OR **construction not completed within 5 years** drops sharply to **₹30,000** (`RBWM-0929`, `RBWM-0930`, `RBWM-1818`).

### B. Sections, Statutes & Regulatory Provisions (8 Pairs)

16. **Section 80C vs. 24(b) vs. 80EE vs. 80EEA vs. 80E:** Principal repayment (80C, ₹1.5L) vs. Home loan interest (24(b), ₹2L) vs. First-time buyer extra interest (80EE ₹50,000; 80EEA ₹1.5L) vs. **Education loan interest (80E, no upper monetary cap, 8 years)** (`RBWM-0825`, `RBWM-0831`, `RBWM-0928`, `RBWM-1819`, `RBWM-1826`).  
17. **Section 80D Health Insurance vs. Preventive Health Check-up Sub-limit:** ₹25,000 (non-senior) / ₹50,000 (senior) overall cap vs. ₹5,000 preventive check-up (which is *inside*, not over and above, the overall cap) (`RBWM-0827`, `RBWM-0828`).  
18. **Form 15G vs. Form 15H (and Income-tax Act, 2025 Consolidation):** 15G = resident individuals <60 years & HUF (requires total income ≤ basic exemption); 15H = senior citizens ≥60 years (requires nil tax after rebate, even if interest exceeds basic exemption — e.g., 81-year-old with ₹4.8L FD interest) (`RBWM-0247`, `RBWM-1245`, `RBWM-1246`, `RBWM-1247`).  
19. **Equitable Mortgage (Sec 58(f) TPA) vs. Registered / Simple Mortgage:** Equitable mortgage requires *notified town* (cannot be created anywhere in India!) and deposit of original title deeds (no compulsory registration under TPA, though CERSAI registration is mandatory) (`RBWM-1800`, `RBWM-1804`, `RBWM-1806`, `RBWM-1807`).  
20. **Section 54 vs. Section 54EC Capital Gains Exemption:** Section 54 (residential house reinvested in residential house) vs. Section 54EC (land/building LTCG reinvested in specified NHAI/REC/PFC/IRFC bonds within **6 months**, capped at ₹50 lakh) (`RBWM-0837`, `RBWM-0842`).  
21. **PMJJBY Natural Death 30-Day Lien vs. Accidental Death Immediate Cover:** Natural death (e.g., dengue) within 30 days of enrolment is **NOT payable** under PMJJBY (accidental death is covered from Day 1), and PMJJBY cover terminates at age 55 vs. PMSBY at age 70 (`RBWM-0878`, `RBWM-0881`, `RBWM-0883`).  
22. **Current Account Discipline (RBI 10% Banking-System Exposure Rule):** For borrowers with banking-system exposure ≥₹5 crore (and <₹50 crore), a lending bank can open a Current Account only if its exposure is **≥10%** of the banking system's aggregate exposure (`RBWM-1203`).  
23. **PMS Operational Caps (SEBI 2020 Regulations):** Minimum client investment **₹50 lakh** (not ₹25 lakh); Portfolio Manager minimum net worth **₹5 crore** (not ₹2 crore); **0% upfront fee**; unlisted securities capped at **25%** for non-discretionary (and 0% for discretionary) (`RBWM-0795`, `RBWM-1695`, `RBWM-1696`, `RBWM-1697`, `RBWM-1701`).

### C. Who Decides / Who Regulates / Who Operates (7 Pairs)

24. **Credit Information Companies (4, RBI-licensed) vs. Credit Rating Agencies (SEBI-registered):** Mixing CIBIL/Equifax/Experian/CRIF High Mark with CRISIL/ICRA/CARE/India Ratings (`RBWM-0154`, `RBWM-0155`, `RBWM-1176`, `RBWM-1177`, `RBWM-1178`).  
25. **Deregulated SB & FD Interest Rates — Bank's Own Board vs. RBI:** After 2011 deregulation, **each bank's Board** (not RBI or IBA) fixes domestic SB and FD interest rates (`RBWM-0212`, `RBWM-1222`, `RBWM-1239`).  
26. **CKYCR Operator (CERSAI) vs. DEAF Operator (RBI) vs. NFS/UPI/NACH/RuPay Operator (NPCI):** Swapping CERSAI, RBI, NPCI, and IDRBT across infrastructure questions (`RBWM-0167`, `RBWM-1208`, `RBWM-0369`, `RBWM-0406`, `RBWM-0469`, `RBWM-0475`, `RBWM-1380`).  
27. **Regulators of Third-Party & Social Schemes:** PMS & Mutual Funds = **SEBI**; Insurance = **IRDAI**; Atal Pension Yojana (APY) & NPS = **PFRDA**; PMAY Central Nodal Agencies = **NHB & HUDCO** (`RBWM-0796`, `RBWM-0885`, `RBWM-1275`).  
28. **RB-IOS Institutional Roles:** Regulated Entity representative = **Principal Nodal Officer (PNO)**; Physical/email intake = **CRPC (RBI Chandigarh)**; Appellate Authority = **Executive Director in charge of CEPD** (`RBWM-0680`, `RBWM-1579`).  
29. **Digital Lending CIC Reporting Responsibility:** The **Regulated Entity (bank/NBFC)** — NOT the Lending Service Provider (LSP) or Digital Lending App (DLA) — must report every digital loan to CICs (`RBWM-0482`).  
30. **Joint Account/Locker Death Settlement — Survivor vs. Nominee vs. Legal Heirs:** Under *"Either or Survivor"* FDR with remaining tenure, premature payment requires consent of **survivor AND legal heirs of deceased** (not nominee alone); in a joint locker with joint-signature mandate, access goes jointly to **survivor(s) and nominee** (`RBWM-0137`, `RBWM-1240`, `RBWM-1241`).

### D. Old Rule vs. New Rule Traps (Up to 31 Dec 2026) (7 Pairs)

31. **Nomination Rules 1985 (1 Nominee, DA1/DA2/DA3) vs. Banking Laws (Amendment) Act, 2025 & Nomination Rules, 2025 (eff. Nov 1, 2025):** Up to **4 nominees** (simultaneous with %-share OR successive for deposits; **successive only** for lockers/safe custody) (`RBWM-0217`, `RBWM-0219`, `RBWM-0223`, `RBWM-0227`, `RBWM-1241`).  
32. **Deceased Depositor Settlement — Old vs. 2025 RBI Directions:** Simplified claim threshold without legal representation raised to **₹15 lakh** (commercial banks) / **₹5 lakh** (co-operative banks); **15 calendar days** TAT; **no penal charge** on premature closure due to death; delay compensation at **Bank Rate + 4% p.a.** (`RBWM-0220`, `RBWM-1227`).  
33. **Old Tax Regime vs. New Tax Regime (Sec 115BAC & Budget 2025 Sec 87A Rebate):** Rebate threshold jumped from ₹7 lakh (2024) to **₹12 lakh** (₹12.75 lakh for salaried with ₹75,000 standard deduction) w.e.f. FY 2025-26, while Section 80C/24(b) self-occupied deductions are unavailable in New Regime (`RBWM-0817`, `RBWM-1721`).  
34. **Income-tax Act, 1961 Forms 15G/15H vs. Income-tax Act, 2025 (eff. Apr 1, 2026):** Exam already began testing the 2025 Act's consolidated TDS declaration form (`RBWM-1247`) and updated section numbering.  
35. **SEBI PMS Minimums & Net Worth (Pre-2020 vs. 2020–2026):** Client corpus raised from ₹25 lakh to **₹50 lakh**, manager net worth raised from ₹2 crore to **₹5 crore**, upfront fees abolished (`RBWM-1695`, `RBWM-1696`, `RBWM-1697`).  
36. **RBI Credit Card Risk Weight (125% → 150% for SCBs) & Consumer Credit (100% → 125%):** Plus card closure TAT **7 working days** (₹500/day penalty for delay) (`RBWM-0332`, `RBWM-1320`).  
37. **Failed ATM Re-credit TAT & Penalty (Old T+7 vs. Current T+5 Calendar Days, ₹100/day):** And ATM interchange/customer fee caps beyond monthly free limit (3 metro / 5 non-metro off-us) (`RBWM-0615`, `RBWM-0618`, `RBWM-0619`, `RBWM-1515`, `RBWM-1516`).

### E. Near-Equal Terms & Concept Confusions (8 Pairs)

38. **Horizontally Organised vs. Vertically Organised vs. Predominantly Horizontal/Vertical Models (and SBU vs. Integrated vs. Departmental):** PSBs generally follow Departmental/Horizontal; new private & foreign banks follow SBU/Vertically Organised (`RBWM-0015`, `RBWM-0016`, `RBWM-0020`, `RBWM-1017`, `RBWM-1019`, `RBWM-1020`).  
39. **Credit Card vs. Charge Card vs. Debit Card:** Charge card requires **full payment on due date** (no revolving credit, no pre-set spending limit); credit card allows revolving via MAD; debit card draws immediately from account balance (`RBWM-0348`, `RBWM-0365`, `RBWM-0366`).  
40. **White Label ATM (WLA) vs. Brown Label ATM (BLA):** WLA is owned & operated by a **non-bank** (no bank branding); BLA has hardware/lease owned by a service provider while **cash management & network connectivity belong to the sponsor bank** (`RBWM-0613`, `RBWM-1518`).  
41. **Business Correspondent (BC) vs. Business Facilitator (BF):** BCs can **handle cash/transact** on behalf of the bank; BFs can **only refer/source/collect documents** and cannot transact cash (`RBWM-0649`).  
42. **Discretionary PMS vs. Non-Discretionary PMS (and Active vs. Passive):** In non-discretionary PMS, the manager **cannot execute a trade without client approval**—even during a 40% crash when the client is unreachable (`RBWM-1684`, `RBWM-1685`, `RBWM-1686`, `RBWM-1689`, `RBWM-1690`).  
43. **Technical Write-Off vs. Actual Write-Off (and Wilful Default vs. Genuine Default / Siphoning vs. Diversion):** Technical write-off removes NPA from books for balance-sheet cleanup *without* waiving legal recovery rights; waiting for a government loan waiver is wilful, not genuine, default (`RBWM-0499`, `RBWM-1429`, `RBWM-1430`, `RBWM-1431`).  
44. **Maslow's Hierarchy Retail-Product Mapping:** Core Savings = Physiological; Health Insurance/RD/Term Life/Locker = Safety; Home/Car Loan/Investment Club = Social; Home Improvement/Second Home/Premium Card = Esteem; Pension/Wealth/Philanthropy = Self-Actualisation (`RBWM-0099`, `RBWM-0100`, `RBWM-1105`, `RBWM-1106`, `RBWM-1107`, `RBWM-1113`).  
45. **Wealth Management vs. Portfolio Management & Front/Middle/Back Office of Investment Banks:** Wealth management is holistic (tax, estate, insurance, retirement + investments); Portfolio management is strictly securities selection; Risk management & financial control sit in **Middle Office** (not Back Office) (`RBWM-1595`, `RBWM-1598`, `RBWM-1672`).

---

## 4. Sums and Cases: Complete Taxonomy

### A. All 19 Numerical (`sum`) Types (129 Rows Total)

| # | Calculation Type | Count | Inputs Examiner Gives | What He Leaves Out / Plants as a Trap | Proof `qid`s |
| ----: | :---- | ----: | :---- | :---- | :---- |
| 1 | **TVM: Simple FV / PV (Annual, Quarterly, Monthly)** | 19 | Principal or FV, nominal annual rate $r$, tenure $n$, compounding frequency ($m=4$ or $12$); occasionally gives $(1+r)^n$ | Often omits $(1+r)^n$ so candidate must use calculator cleanly; mixes **Simple Interest** (`RBWM-1835`) into compound-interest batches; hides $n$ requiring Rule/log estimation (`RBWM-0945`, `RBWM-1834`) | `RBWM-0940`–`0945`, `RBWM-1835`–`1844` |
| 2 | **Rules of 72, 115, 144 & Doubling-Chain** | 9 | Rate $r$ (or years $t$) and multiplier (2x, 3x, 4x, or 8x); sometimes bundled into a dual loan + MF comparison | Leaves out the rule number when asking "doubles every 6 yrs → 8x" ($2^3 \Rightarrow 3\times 6 = 18$ yrs, NOT $4\times 6$); mixes loan liability vs. MF asset in one prompt | `RBWM-0935`, `RBWM-0948`, `RBWM-0949`, `RBWM-0749`–`0752`, `RBWM-1828`, `RBWM-1829`, `RBWM-1833` |
| 3 | **Opportunity-Cost / Hold-vs-Sell Comparison** | 4 | Today's property/FD value, 1-year expected sale value, alternative MF/FD rate (sometimes quarterly compounded) | Leaves out intermediate 1-year compounded value of alternative; tests whether candidate compares *same-date* values (`RBWM-1840` uses quarterly FD vs. lump-sum MF) | `RBWM-0936`, `RBWM-0937`, `RBWM-0938`, `RBWM-1840` |
| 4 | **Effective Annual Rate (EAR)** | 2 | Monthly rate (4%/month = 48% APR) or quarterly nominal rate (8% p.a.) | Leaves out compounding count $m$ explicitly (expects $m=12$ or $m=4$); traps candidates into picking nominal APR | `RBWM-1847`, `RBWM-1848` |
| 5 | **Annuities (Ordinary vs. Annuity Due) & RD Maturity** | 4 | Periodic deposit, rate $r$, years $n$, and timing ("end of year" vs. "beginning of year") | Hides the extra $(1+r)$ multiplier on **Annuity Due** (`RBWM-1860`); omits quarterly-compounding RD convention in `RBWM-1253` | `RBWM-1858`, `RBWM-1859`, `RBWM-1860`, `RBWM-1253` |
| 6 | **P&L Waterfall (GP, OP, NP & Margins) — Firm & Bank** | 22 | Sales/Revenue, COGS, OpEx/SG&A/Admin/Depreciation, Interest, Tax (and for banks: Interest Income + Non-Interest Income − Interest Expense − OpEx − Provisions − Tax%) | Plants **distractor items** (e.g., Taxes given when asking Operating Profit `RBWM-1052`; COGS given when Operating Profit is already stated `RBWM-1057`); mixes **crores and lakhs** in the same problem (`RBWM-1058`); applies bank tax% *after* provisions (`RBWM-1055`) | `RBWM-0056`, `RBWM-0057`, `RBWM-0063`–`0065`, `RBWM-1041`–`1062` |
| 7 | **Depreciation (SLM, WDV, Book Value & Years-to-Zero)** | 15 | Cost $C$, salvage $S$, useful life $N$ (or WDV rate $r%$ and years $t$); IT Act server WDV (`RBWM-1720`) | Traps candidates by asking **Year-2 depreciation** (not Year-1) or **closing book value after Year 4/5** under SLM (`RBWM-1132`, `RBWM-1133`, `RBWM-1135`, `RBWM-1894`), or gives salvage value as a distractor in WDV (`RBWM-1893`), or omits the **40% IT Act computer WDV rate** (`RBWM-1720`) | `RBWM-0980`, `RBWM-0981`, `RBWM-1131`–`1136`, `RBWM-1889`–`1894`, `RBWM-1720` |
| 8 | **Bank Profitability Ratios (ROA, ROE, NIM, Leverage)** | 15 | Net Profit (or Interest Earned − Paid + Fee − OpEx), Opening & Closing Total Assets (or Average Assets), Equity or Assets & Liabilities | Omits **Average Total Assets** (must average Opening & Closing: `RBWM-1079`, `RBWM-1083`); omits **Equity** (must compute $\text{Assets} - \text{Liabilities}$: `RBWM-0088`); requires computing Net Profit from NII + Fee − OpEx first (`RBWM-0084`, `RBWM-1080`) | `RBWM-0083`, `RBWM-0084`, `RBWM-0087`, `RBWM-0088`, `RBWM-1064`, `RBWM-1071`, `RBWM-1079`–`1087` |
| 9 | **EMI & Reverse-EMI Principal** | 7 | Principal $P$, annual rate $R$ (must divide by 12!), tenure in months $n$; or EMI + $(1+r)^n$ to solve backward for $P$ (`RBWM-1869`) | Gives annual rate $R$ expecting monthly $r = R/12$; reverses formula to solve for $P$ from EMI (`RBWM-1869`); uses non-standard $n=50$ months with given factor | `RBWM-0970`, `RBWM-0971`, `RBWM-1865`–`1869` |
| 10 | **Credit Card Interest-Free Period, Revolving Daily Interest & MAD** | 7 | Credit limit (distractor!), purchase date, billing date, due date, payment date, monthly ROI (3%–4%), 365-day year, or MAD floor (5% vs. ₹250) | **Classic date trap (`RBWM-1318`, `RBWM-1319`):** purchase *after* billing date gets 40–50 days free (so paying on day 30 = **₹0 interest**!), whereas paying even 4 days past due date triggers interest from *purchase date* on full 25 days; **Credit Limit** is a pure distractor in MAD (`RBWM-1323`); ₹500 purchase triggers ₹250 floor (`RBWM-1322`) | `RBWM-0326`, `RBWM-1318`–`1323` |
| 11 | **Home Loan LTV, Pre-EMI Interest & RWA** | 5 | Property cost, stamp duty/registration, loan amount, sanctioned vs. disbursed amount, LTV% | **Pre-EMI trap (`RBWM-0257`):** interest is on **disbursed ₹6L**, NOT sanctioned ₹15L; **LTV trap (`RBWM-1258`):** exclude stamp duty when property >₹10L; **RWA (`RBWM-1260`):** omits the 35% RBI risk-weight table | `RBWM-0257`, `RBWM-1258`–`1260`, `RBWM-1265` |
| 12 | **Capital Gains & Indexation (CII)** | 4 | Purchase/improvement cost, purchase & sale FY (or CII values), sale price | Sometimes omits CII values or tests whether candidate knows CII base year (`2001-02`) and indexed formula $C \times (\text{CII}*{\text{sale}}/\text{CII}*{\text{purchase}})$ | `RBWM-0838`, `RBWM-0839`, `RBWM-0841`, `RBWM-1737` |
| 13 | **Price Index (Simple & Aggregative)** | 3 | Base-year and current-year prices for 1 or 3 banking services | Tests interpretation of index >100 (e.g., 125 = 25% price rise) | `RBWM-1075`, `RBWM-1076`, `RBWM-1077` |
| 14 | **Sinking Fund & SFF** | 3 | Target corpus, tenure $n$ (5 or 25 yrs), rate $r$; sometimes gives SFF (`0.02095`), sometimes omits it | When SFF is omitted (`RBWM-1899`, `RBWM-1900`), candidate must compute $r / [(1+r)^n - 1]$ without confusing it with EMI factor | `RBWM-1899`, `RBWM-1900`, `RBWM-1901` |
| 15 | **Break-Even Point (BEP in Units)** | 2 | Fixed Cost, Selling Price/unit, Variable Cost/unit | Tests Contribution Margin ($SP - VC$) in denominator; easy to divide by $SP$ by mistake | `RBWM-1129`, `RBWM-1130` |
| 16 | **Auto Loan On-Road Margin & FOIR** | 2 | Ex-showroom + road tax + insurance + margin% (`RBWM-1288`); NMI + existing EMIs + proposed EMI + max FOIR 60% (`RBWM-1793`) | Tests whether on-road add-ons enter cost base and whether **applied amount vs. (on-road − margin)** caps sanction; in FOIR, must sum *all* existing + proposed EMIs | `RBWM-1288`, `RBWM-1793` |
| 17 | **House Property GAV & New-Regime Income Tax** | 2 | MV, Fair Rent, Standard Rent, Actual Rent, Municipal Tax% (`RBWM-1715`); Gross income under Sec 115BAC (`RBWM-1721`) | GAV requires the 3-step cap: $\min(\max(\text{MV}, \text{FR}), \text{SR})$ then $\max(\text{ER}, \text{Actual Rent})$; Tax requires knowing latest Budget slabs & Sec 87A rebate cliff | `RBWM-1715`, `RBWM-1721` |
| 18 | **Mutual Fund NAV & Gross Rental Yield** | 2 | Total assets, liabilities, units (`RBWM-1631`); Plot + construction cost, carpet area (distractor!), desired ROI (distractor!), monthly rent (`RBWM-1878`) | `RBWM-1878` plants **carpet area** and **desired ROI 9%** as distractors and gives **monthly** rent (must annualize $\times 12$ before dividing by ₹80L!) | `RBWM-1631`, `RBWM-1878` |
| 19 | **NPA Provisioning, Deceased Current A/c Delay Interest & Reverse Mortgage Payout** | 3 | Loan outstanding + overdue date (`RBWM-1434`); Current a/c balance + 60-day delay + SB rate 3% (`RBWM-1210`); Property value + 60% LTV + 12% p.a. quarterly for 15 yrs (`RBWM-1906`) | `RBWM-1434` omits the classification (must deduce 90-day NPA → Sub-standard → 15%); `RBWM-1210` tests that deceased current a/c earns SB rate on delay; `RBWM-1906` tests quarterly RML annuity formula on $60% \times 40\text{L} = 24\text{L}$ | `RBWM-1434`, `RBWM-1210`, `RBWM-1906` |

### B. Case Studies (`case` — 122 Rows, Multi-Question & Single-Question Patterns)

1. **Multi-Question Linked Numerical Cases (3–5 questions on one stem):**  
   - **Loan Amortization & Rate Reset (`RBWM-1870`–`1872` Mr. RK; `RBWM-1873`–`1876` Mr. Aniket):** Examiner gives applied vs. sanctioned amount (trap: use *sanctioned* ₹25L!), then chains (a) EMI → (b) Year-1/Month-1 interest vs. principal split → (c) total interest over tenure → (d) outstanding principal after 60 months → (e) revised EMI after a 2% rate hike on remaining 180 months.  
   - **Multi-Stage NPA Provisioning (`RBWM-1440`):** One ₹10L housing loan (security ₹14L) stepped across Standard (0.25%), Sub-standard (15%), D1 (25%), D2 (40%), D3 (100%).  
   - **Business Strategy / Credit Card Entry (`RBWM-1342`, `RBWM-1343`, `RBWM-1488`, `RBWM-1512`):** Single XYZ Bank narrative testing product choice, Ansoff marketing strategy, and branch vs. online channel fit across 4 linked questions.  
2. **Operational & Regulatory Decision Cases (2025–2026 Growth Core):**  
   - **Customer Lifecycle & Maslow Mapping (`RBWM-0099`, `RBWM-0100`, `RBWM-1102`, `RBWM-1106`–`1108`, `RBWM-1117`):** Multi-product customer profiles (age 30–40 + 5 products) requiring exact level mapping.  
   - **Deposit & KYC Edge Cases:** Small Account 12+12 month expiry month (`RBWM-0215`), Low-risk 10-year KYC freeze (`RBWM-1226`), Current Account 10% exposure eligibility (`RBWM-1203`), Joint E/S FDR premature claim on death (`RBWM-1240`), Multiple-nominee predeceased-nominee payout (`RBWM-1241`), Frozen FDR auto-renewal (`RBWM-1243`), Form 15G vs. 15H for age 58/62/81 (`RBWM-0247`, `RBWM-1245`).  
   - **Credit, Recovery & Mortgage Edge Cases:** Floating-rate repo hike EMI vs. tenure (`RBWM-1261`), Securitisation MRR on mixed 18m/30m/bullet pools (`RBWM-0567`), Borrower sells mortgaged house to third party under SARFAESI (`RBWM-0523`), Borrower counter-suing bank in civil court vs. DRT (`RBWM-1465`), 3 equitable mortgages priority (`RBWM-1805`), Lost sale deed certified-copy equitable mortgage (`RBWM-1807`), Mother's loan on son's property (`RBWM-1798`).  
   - **Tax, PMS & Insurance Edge Cases:** Residential status 185-day & 150-day+₹20L deemed-resident (`RBWM-0802`, `RBWM-1706`), Flat held <24 months = STCG (`RBWM-1736`/`RBWM-1863`), Section 54EC 6-month reinvestment check (`RBWM-0837`), NRI Dubai home-loan deductions (`RBWM-1820`), Section 56 Income from Other Sources basket (`RBWM-1713`), Non-discretionary PMS during 40% crash (`RBWM-1690`), PMJJBY 30-day natural death lien (`RBWM-0878`), Senior citizen health floater vs. individual (`RBWM-0864`).

---

## 5. The Next Paper (May 2027, Rules as at 31 Dec 2026): 12 Forms a Definition-Learner Will Fail

Each item below represents a high-probability May 2027 question form that breaks rote definition study, paired with an original exam-ready question and worked answer (reflecting rules as at **31 December 2026**).

### Form 1: Banking Laws (Amendment) Act, 2025 — Simultaneous vs. Successive Nomination Trap

- **Example Question:** Mr. Rao holds (i) a ₹20 lakh Fixed Deposit and (ii) a Safe Deposit Locker in a commercial bank. Under the Banking Companies (Nomination) Rules, 2025 (effective Nov 1, 2025), he wants to appoint 4 nominees with percentage shares (40%, 30%, 20%, 10%) for *both* the FD and the locker. Which statement is correct?  
  - (A) Allowed for both FD and locker  
  - (B) Allowed for the FD; for the locker, up to 4 nominees can only be appointed *successively* (no percentage share)  
  - (C) Maximum 2 nominees for locker and 4 for FD  
  - (D) Percentage-share nomination is barred for both  
- **Answer:** **(B)**. Under the Banking Companies (Nomination) Rules, 2025, deposits allow up to 4 nominees either simultaneously (with %-share totalling 100%) or successively, whereas safe custody articles and safety lockers allow up to 4 nominees **successively only**.

### Form 2: Multi-Statement (1-2-3-4) Audit of 2025–2026 Regulatory Amendments

- **Example Question:** Consider the following statements regarding settlement of deceased depositor claims under RBI's 2025 Directions: (1) Simplified settlement without legal representation applies up to ₹15 lakh for commercial banks and ₹5 lakh for co-operative banks; (2) Banks must settle claims within 15 calendar days of receiving complete documents; (3) Penal interest of 1% applies on premature FD closure triggered by the depositor's death; (4) For bank-caused delay beyond 15 days, compensation is payable at Bank Rate + 4% p.a. Which statements are **correct**?  
  - (A) 1, 2 and 3 only  (B) 1, 2 and 4 only  (C) 2, 3 and 4 only  (D) 1, 2, 3 and 4  
- **Answer:** **(B)**. Statement (3) is false: no premature-withdrawal penalty is levied when an FD is closed due to the depositor's death.

### Form 3: Credit Card Billing-Cycle & Interest-Free Period Date Calculation

- **Example Question:** A credit card has a credit limit of ₹4,00,000, statement generation date on the 12th of every month, payment due date 20 days later (2nd of next month), and interest at 3.5% per month (42% p.a., 365-day year). The cardholder makes a ₹1,00,000 purchase on **15 June** and pays the full ₹1,00,000 on **28 July**. How much interest is payable?  
  - (A) ₹0  (B) ₹4,948  (C) ₹3,500  (D) ₹1,151  
- **Answer:** **(A) ₹0**. Because 15 June falls *after* the 12 June billing date, the purchase appears on the **12 July** statement, whose due date is **1 August** (20 days later). Paying in full on 28 July is *before* the due date, so the entire 43-day stretch is interest-free. (A definition-learner blindly counts 43 − 20 = 23 days and picks a distractor.)

### Form 4: Bank-Specific P&L Margin Calculation (With Provisions & Tax%)

- **Example Question:** A commercial bank reports Interest Earned ₹60,000 cr, Non-Interest Income ₹10,000 cr, Interest Expended ₹34,000 cr, Operating Expenses ₹16,000 cr, Provisions & Contingencies ₹8,000 cr, and an effective tax rate of 25%. What is its Net Profit Margin (on Total Income)?  
  - (A) 17.14%  (B) 12.86%  (C) 15.00%  (D) 21.43%  
- **Answer:** **(B) 12.86%**. Total Income = $60,000 + 10,000 = ₹70,000\text{ cr}$. Profit Before Tax = $70,000 - 34,000 - 16,000 - 8,000 = ₹12,000\text{ cr}$. Tax (25%) = ₹3,000 cr → Net Profit = ₹9,000 cr. Net Profit Margin = $9,000 / 70,000 = \mathbf{12.86%}$.

### Form 5: WDV vs. SLM Multi-Year Depreciation With Distractor Inputs

- **Example Question:** A bank buys an ATM machine for ₹20,00,000 with an estimated salvage value of ₹2,00,000 and a 5-year life, depreciated at **20% p.a. under the Written Down Value (WDV) method**. What is the **Year 3 depreciation** (ignoring salvage in WDV)?  
  - (A) ₹4,00,000  (B) ₹3,20,000  (C) ₹2,56,000  (D) ₹10,24,000  
- **Answer:** **(C) ₹2,56,000**. Year 1 dep = $20% \times 20\text{L} = 4\text{L}$ (BV = 16L); Year 2 dep = $20% \times 16\text{L} = 3.2\text{L}$ (BV = 12.8L); Year 3 dep = $20% \times 12.8\text{L} = \mathbf{₹2.56\text{ lakh}}$ (BV = ₹10.24L). Salvage value is a planted SLM distractor.

### Form 6: Reverse-Formula Loan / TVM Problem

- **Example Question:** A retail borrower pays a monthly EMI of ₹15,000 at 12% p.a. (1% per month) for 36 months. Given $(1.01)^{36} = 1.4308$, what is the approximate principal loan amount sanctioned?  
  - (A) ₹4,51,613  (B) ₹5,40,000  (C) ₹3,77,411  (D) ₹4,85,200  
- **Answer:** **(A) ₹4,51,613**. $P = \text{EMI} \times \frac{(1+r)^n - 1}{r(1+r)^n} = 15,000 \times \frac{0.4308}{0.01 \times 1.4308} = 15,000 \times 30.109 \approx \mathbf{₹4,51,635}$ (closest option ₹4,51,613).

### Form 7: Current Account Opening Discipline (10% Exposure Math Case)

- **Example Question:** Alpha Traders has aggregate banking-system credit exposure of ₹12 crore across three banks (Bank A: ₹6 cr, Bank B: ₹4.5 cr, Bank C: ₹1.5 cr). Bank D sanctions a fresh working-capital limit of ₹1 crore (bringing aggregate exposure to ₹13 crore). Can Bank D open a regular Current Account for Alpha Traders?  
  - (A) Yes, because total exposure is below ₹50 crore  
  - (B) Yes, because Bank D is a lending bank  
  - (C) No, because Bank D's exposure share is 7.69% (<10%); it may open only a Collection Account  
  - (D) No, only Bank A (highest exposure) can open a Current Account  
- **Answer:** **(C)**. For aggregate exposure ≥₹5 crore and <₹50 crore, a lending bank must hold **≥10%** of aggregate exposure to open a Current Account ($1 / 13 = 7.69% < 10%$); otherwise only a Collection Account is permitted.

### Form 8: Unauthorised EBT Liability Matrix (Including 2026 RBC 3rd Amendment)

- **Example Question:** A customer holding a regular Savings Account and a Credit Card (limit ₹8 lakh) suffers a ₹60,000 third-party breach fraud on his **credit card** (no customer or bank negligence) and reports it on the **5th working day** after receiving the SMS alert. What is the customer's maximum liability, and within how many working days must the bank give shadow credit?  
  - (A) ₹10,000; 10 working days  (B) ₹25,000; 10 working days  (C) ₹60,000; 90 days  (D) ₹0; 7 working days  
- **Answer:** **(B) ₹25,000; 10 working days**. Reporting within 4–7 working days caps liability at **₹25,000** for credit cards with limit >₹5 lakh (vs. ₹10,000 for SB/CC ≤₹5L), and shadow reversal is due within **10 working days**.

### Form 9: Income Tax Scenario — Residential Status + New Regime / Section 24(b) Trap

- **Example Question:** Ms. Priya, an Indian citizen, stayed in India for **140 days** in FY 2025-26 and **410 days** across the preceding 4 financial years. Her total Indian-source income is ₹22 lakh (she is not liable to tax in any other country). What is her residential status, and if she opts for the **New Tax Regime**, can she claim ₹2 lakh self-occupied home loan interest under Section 24(b)?  
  - (A) Non-Resident; Yes  (B) Resident and Ordinarily Resident (ROR); Yes  (C) Resident but Not Ordinarily Resident (RNOR); No  (D) Non-Resident; No  
- **Answer:** **(C) RNOR; No**. Under the 120-day rule for Indian citizens with Indian income >₹15 lakh (stay ≥120 days + ≥365 days in preceding 4 years), she is **RNOR**; and self-occupied Section 24(b) interest deduction is **not allowed** under the New Tax Regime.

### Form 10: "Which Statement is INCORRECT" on 2026 Regulatory Thresholds (LAS ₹1 Cr / Prepayment / UPI)

- **Example Question:** Which of the following statements regarding RBI/NPCI rules in force as of December 2026 is **INCORRECT**?  
  - (A) Effective April 1, 2026, RBI raised the individual cap on loans against eligible securities (other than G-Secs/listed debt) to ₹1 crore (₹25 lakh secondary-market sub-limit)  
  - (B) Under RBI's 2025 Responsible Business Conduct Directions, no prepayment charges apply on floating-rate loans up to ₹50 lakh sanctioned to individuals/MSEs  
  - (C) Under NPCI's OC 185B (effective Sep 15, 2025), verified-merchant UPI per-transaction limits were raised to ₹5 lakh for capital markets and insurance  
  - (D) RBI's April 2026 Draft PPI Directions reduced Full-KYC PPI cash loading from ₹50,000/month to ₹10,000/month with immediate effect  
- **Answer:** **(D)**. RBI's April 22, 2026 Draft PPI Directions remain a **draft** (not final as of Dec 2026); the ₹50,000/month cash-loading cap under Para 7.6 of the 2021 PPI Master Direction remains in force.

### Form 11: Match-the-Following Across Regulatory Authorities / Infrastructure / Tax Sections

- **Example Question:** Match List I with List II: (1) CKYCR Registry — (2) RB-IOS Appellate Authority — (3) Atal Pension Yojana Regulator — (4) PMS Regulator. List II: (P) PFRDA, (Q) CERSAI, (R) SEBI, (S) Executive Director-in-charge of CEPD, RBI.  
  - (A) 1-Q, 2-S, 3-P, 4-R  (B) 1-P, 2-S, 3-Q, 4-R  (C) 1-Q, 2-R, 3-P, 4-S  (D) 1-R, 2-S, 3-P, 4-Q  
- **Answer:** **(A) 1-Q, 2-S, 3-P, 4-R**.

### Form 12: Operational-Priority / Legal-Conflict Case (SARFAESI, Equitable Mortgage, PMS)

- **Example Question:** A borrower creates three successive equitable mortgages over the *same* residential plot in a notified town in favour of Bank X (Jan 2025), Bank Y (Mar 2025), and Bank Z (May 2025) using duplicate/fabricated deeds; only Bank Y registered its charge on CERSAI immediately, while Bank X never registered on CERSAI. Under SARFAESI Section 26E, which bank gets statutory priority for recovery?  
  - (A) Bank X, because its mortgage was created first  
  - (B) Bank Y, because prior CERSAI registration confers statutory priority under Section 26E  
  - (C) All three share *pari passu*  
  - (D) None, because equitable mortgages cannot be registered on CERSAI  
- **Answer:** **(B)**. Section 26E of SARFAESI grants statutory priority to the secured creditor whose security interest is registered with CERSAI.

---

## 6. What This Means for Teaching a Beginner (New Bank Officer, No Commerce Background)

A new bank officer with no commerce background does **not** fail RBWM because the concepts are mathematically hard—they fail because (a) they memorize definitions while the exam tests **decision trees, slab boundaries, and distractors**, and (b) they have never seen a P&L, depreciation schedule, or tax computation before.

### What Every RBWM Class Must Do (Instead of Reading Definitions)

1. **Start every numerical topic with a 3-line "Non-Commerce Mental Model" + Distractor Audit:** Before showing any formula in Unit `A4` (P&L/ROA/ROE) or `D8.3` (SLM/WDV), teach the **staircase** visually:  
   - *Sales − COGS = Gross Profit − OpEx/Depreciation = Operating Profit − Interest − Tax = Net Profit* (and for banks: *Interest Earned + Fee/Other Income − Interest Paid − OpEx − Provisions − Tax*).  
   - Then immediately run a **distractor drill** where 1–2 extra numbers (e.g., Taxes when asking Operating Profit, Salvage Value in WDV, Credit Limit in MAD, Carpet Area in Rental Yield) must be *crossed out* before touching the calculator.  
2. **Teach Rules as Decision Matrices, Never Prose Paragraphs:** Every high-frequency Module B/C/D rule should be taught as a **1-page boundary table** with explicit edge cases tested on the boundary value itself (e.g., property = ₹30L vs. ₹30.01L; reporting on Day 3 vs. Day 4 vs. Day 8; FD interest = ₹4.8L at age 58 vs. age 62 vs. age 81; purchase on 9 June vs. 15 June around a 10th billing date).  
3. **Force "Two-Way" Practice on Every Formula:** Since `2025–2026` introduced reverse-formula questions (`RBWM-1869` EMI→Principal, `RBWM-1134` SLM→Years to Zero, `RBWM-0088` Assets/Liabilities→ROE), every formula class must include 1 forward calculation and 1 backward/missing-input calculation.  
4. **Separate "2026 Live Rule" from "Old Textbook Figure" Visually:** Because legacy IIBF study material still prints pre-2025 numbers (1 nominee, DA1–DA3, ₹20L LAS cap, ₹7L tax rebate, ₹25L PMS, 2016 KYC MD), every class covering a changed rule must show a **2-column "Old Trap vs. Dec 2026 Live Law" box** so beginners do not get confused by old YouTube recalls.  
5. **Skip/Compress the 53 Never-Asked Narrative Sub-Topics:** Spend minimal time (10-minute overview) on `B9.1`–`B9.21` (AI/Tech essays), `C6.3`–`C6.11` (MKIS essays), and `D1.11`–`D1.18` (WM essays) — reallocate that classroom time to the **Top 25 returning sub-topics** and live numerical workshops (`D7.2`, `D7.4`, `A4.5`–`A4.10`, `D8.3`–`D8.4`, `B6.1`).

### Sub-Topics That MUST Be Taught Together in One Class (Because the Examiner Mixes Them)

| Combined Class | Syllabus IDs to Merge | Why the Examiner Mixes Them |
| :---- | :---- | :---- |
| **1. Bank P&L, Ratios & Break-Even Workshop** | `A4.4`, `A4.5`, `A4.6`, `A4.7`, `A4.9`, `A4.10`, `B2.2` (BEP) | All share the same income-statement & balance-sheet vocabulary; beginners confuse Operating Profit, Net Profit, ROA, ROE, NIM, and Contribution Margin (`RBWM-0064`, `RBWM-1079`, `RBWM-1082`, `RBWM-1129`). |
| **2. Accounts, KYC, Small Accounts, Inoperative/DEAF & Nomination** | `B4.5`, `B4.6`, `B4.9`, `B4.11`, `B4.13`, `B4.16`, `B4.17`, `B2.6` (Lockers) | Single branch-operations cluster: OVD/periodic KYC, Small Account 12+12 caps, 2-yr inoperative vs. 10-yr DEAF, 2025 4-nominee & ₹15L deceased-claim rules, and 10% Current Account discipline (`RBWM-0215`, `RBWM-0219`, `RBWM-1203`, `RBWM-1227`). |
| **3. Retail Loans Master Matrix (Home, PMAY, Auto, Education, Reverse Mortgage)** | `B5.1`, `B5.2`, `B5.3`, `B5.5`, `B5.7`, `B5.9`, `D5.5`, `D8.5` | Examiner directly compares moratoriums, margins, LTVs, FOIR/EMI-NMI, and collateral slabs across loan types (`RBWM-0281`, `RBWM-0289`, `RBWM-1258`, `RBWM-1288`, `RBWM-1793`). |
| **4. Cards, PPIs, Payment Rails & Unauthorised EBT Liability** | `B6.1`, `B6.2`, `B6.3`, `B6.4`, `B6.6`, `B7.1`, `B7.2`, `B7.3`, `B8.8`, `C2.3`, `C2.7` | Examiner cross-tests Credit vs. Charge vs. Debit vs. PPI, NEFT/RTGS/IMPS/UPI/USSD limits & UTRs, WLA/BLA & T+5 ATM penalty, and 0–3 / 4–7 / >7 day EBT liability (`RBWM-0348`, `RBWM-0444`, `RBWM-0641`, `RBWM-1318`). |
| **5. Stressed Assets, NPA Provisioning, SARFAESI, DRT, CERSAI & Securitisation** | `B10.2`, `B10.4`, `B10.5`, `B10.6`, `B10.7`, `B12.1`, `D5.8`, `D5.12` | One continuous recovery timeline: SMA → NPA provisioning → Wilful default → Equitable mortgage & CERSAI priority → SARFAESI (60/15/7/45/30 days) → DRT/DRAT/Lok Adalat → ARC/MRR (`RBWM-0522`, `RBWM-0547`, `RBWM-0567`, `RBWM-1440`, `RBWM-1805`). |
| **6. TVM, EMI Amortization, Sinking Fund & Property Valuation/Depreciation** | `D7.2`, `D7.4`, `D8.2`, `D8.3`, `D8.4` | All use the same compounding/discounting calculator engine ($(1+r)^n$); teaching EMI alongside Sinking Fund and WDV prevents formula confusion (`RBWM-0935`, `RBWM-1135`, `RBWM-1869`, `RBWM-1873`–`1876`, `RBWM-1901`). |
| **7. Personal Income Tax, TDS (15G/15H), Housing Tax & Capital Gains** | `B4.28`, `B4.29`, `D3.6`, `D3.8`, `D3.9`, `D3.13`, `D3.15`, `D6.1` | Spread across Modules B and D in the syllabus, yet tested together in real tax cases (age, residential status, 15G/15H, 194A, New vs. Old Regime, 80C/24(b)/80EE/80E, LTCG/54EC) (`RBWM-0247`, `RBWM-0837`, `RBWM-1706`, `RBWM-1721`, `RBWM-1820`). |
| **8. Wealth, Investment Banking, PMS, Mutual Funds, Bonds & Insurance** | `D1.1`, `D1.6`, `D1.7`, `D1.8`, `D2.4`, `D2.5`, `D2.6`, `D2.8`, `D2.14`, `D2.18`, `D4.2`, `D4.3`, `D4.4` | Examiner mixes Wealth vs. Portfolio Management, Discretionary vs. Non-Discretionary PMS, SGB vs. Convertible Bonds, Term/Endowment/Money-Back, and PMJJBY/PMSBY/APY (`RBWM-0878`, `RBWM-1595`, `RBWM-1625`, `RBWM-1684`, `RBWM-1690`). |
| **9. Retail Models, Maslow, PLC, NPD, 4Ps, CRM & Ombudsman** | `A2.1`, `A3.2`, `B1.1`, `B2.1`, `B2.2`, `B2.9`, `C1.1`, `C1.2`, `C3.1`, `C4.1`, `C5.7` | Conceptual/behavioral half of the paper: taught via 4–5 rich customer/bank mini-cases (`Match` and `Order` drills on SBU/Horizontal, Maslow, Levitt's 4 levels, 7-stage NPD, 4Ps, BC vs. BF, and RB-IOS 2026) (`RBWM-0015`, `RBWM-0099`, `RBWM-1143`, `RBWM-1161`, `RBWM-1579`). |

