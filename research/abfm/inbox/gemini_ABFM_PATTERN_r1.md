# CAIIB · ABFM_PATTERN (r1): How the Examiner Thinks

**Dataset Audited (7 files in `ABFM_RESEARCH/recall_parts/`):**

- `recalls_A1.csv`: **417 rows** (Module A)
- `recalls_B1.csv`: **450 rows** (Module B, part 1)
- `recalls_B2.csv`: **185 rows** (Module B, part 2)
- `recalls_C1.csv`: **450 rows** (Module C, part 1)
- `recalls_C2.csv`: **97 rows** (Module C, part 2)
- `recalls_D1.csv`: **450 rows** (Module D, part 1)
- `recalls_D2.csv`: **130 rows** (Module D, part 2)
- **Total rows verified:** **2,179 data rows** (note: the prompt states 2,181; the 7 CSV files sum to exactly 2,179 data rows: **2,077** across 8 dated cycles `2023-06` through `2026-12` + **102** with `cycle = unknown` excluded from trend calculations).

**Evidence-Thinness Warning (Read First):** Recall rows are post-exam candidate memories, not official question papers. Across the 2,077 dated rows, roughly **70–80%** are short topic stubs (e.g., `"Delegation of authority"`, `"Mutual fund question"`) where the candidate remembered the *topic* but not the *question stem*. Full stems were captured heavily in `2023-06` and `2025-12` (and partially in `2025-06`), whereas `2024-06`, `2024-12`, and `2026-12` have smaller or more stub-heavy logs. Therefore:

- Small single-cycle counts for `match`, `order_steps`, `assertion_reason`, `statements_1234`, and `typed_no_opt` prove **existence and format capability**, not exact percentage prevalence in every paper.
- Conversely, the surge in `sum` and `case` mentions in `2025-12` and `2026-12` is robust because candidates consistently remember multi-mark case studies and calculations even when they forget MCQ phrasing.

---

## 1. Per-Cycle Breakdown of Question Forms (2023–2026, excl. `unknown`)

*Note: A single recalled row can carry two tags (e.g., a numerical case study is counted under both `case` and `sum`), so row percentages may sum slightly above 100%.*

| Cycle | Dated N | Plain Def / Topic Stub | Which is NOT | Statements 1-2-3-4 | Match | Order Steps | Assertion & Reason | Typed (No Options) | Sum / Numerical | Case (Multi-Q) |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: |
| **2023-06** | 387 | 310 (80.1%) | 17 (4.4%) | 3 (0.8%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 27 (7.0%) | 35 (9.0%) |
| **2023-12** | 163 | 122 (74.8%) | 4 (2.5%) | 0 (0.0%) | 2 (1.2%) | 0 (0.0%) | 0 (0.0%) | 1 (0.6%) | 15 (9.2%) | 22 (13.5%) |
| **2024-06** | 156 | 133 (85.3%) | 0 (0.0%) | 0 (0.0%) | 2 (1.3%) | 0 (0.0%) | 0 (0.0%) | 1 (0.6%) | 12 (7.7%) | 8 (5.1%) |
| **2024-12** | 102 | 81 (79.4%) | 3 (2.9%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 7 (6.9%) | 11 (10.8%) |
| **2025-06** | 311 | 250 (80.4%) | 2 (0.6%) | 0 (0.0%) | 2 (0.6%) | 0 (0.0%) | 0 (0.0%) | 3 (1.0%) | 23 (7.4%) | 35 (11.3%) |
| **2025-12** | 423 | 317 (74.9%) | 1 (0.2%) | 15 (3.5%) | 9 (2.1%) | 1 (0.2%) | 6 (1.4%) | 1 (0.2%)* | 60 (14.2%) | 22 (5.2%) |
| **2026-06** | 346 | 292 (84.4%) | 1 (0.3%) | 0 (0.0%) | 1 (0.3%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 21 (6.1%) | 31 (9.0%) |
| **2026-12** | 189 | 124 (65.6%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 32 (16.9%) | 41 (21.7%) |
| **Total Dated** | **2,077** | **1,629 (78.4%)** | **28 (1.3%)** | **18 (0.9%)** | **16 (0.8%)** | **1 (0.05%)** | **6 (0.3%)** | **6 (0.3%)** | **197 (9.5%)** | **205 (9.9%)** |

**Note on `Typed (No Options)`: 1 additional `2025-12` row (`D4.8`) said "Fill in the blanks" on AI vision/robotics but actually provided 4 MCQ options; excluding it leaves **6** verified no-option typed recalls (`2023-12`: 1, `2024-06`: 1, `2025-06`: 3, `2025-12`: 1).*

### What Grew vs What Faded Since 2023 (with Real Row Proof)

1. **Multi-question Case Studies & Linked Numericals GREW sharply (especially 2025–2026):**
   - `sum` doubled from **7.0%** (`2023-06`) and **6.9–7.7%** (`2024`) to **14.2%** (`2025-12`) and **16.9%** (`2026-12`).
   - `case` surged to **21.7%** (`41/189`) in `2026-12` — more than double its `2023-06` share (`9.0%`).
   - *Proof:* `2025-12` `C3.2`/`C3.3` `"Case study (ABC Ltd: 100 lakh shares of Rs 10 face value, trading at Rs 100, EPS Rs 20, ROE 12%, Sales Rs 500 cr, EV Rs 350 cr, EBITDA Rs 50 cr)"` spawning 5+ sequential calculations (`P/E`, `P/B`, `P/S`, `EV/EBITDA`, `EV/BV`); `2026-12` `B2.5` `"Case study on Combined Leverage (part of 7-8 mark leverage case study)"`; `2026-12` `A4.9` `"Case Study: A company conducted training for 50 employees..."`.
2. **Multi-Statement (1-2-3), Match-4, and Assertion-Reason GREW in 2025–2026 (thin proof outside `2025-12` due to stub recalls):**
   - `statements_1234` jumped from 3 rows in `2023-06` to **15 rows (3.5%)** in `2025-12`; `match` peaked at **9 rows (2.1%)** in `2025-12`; `assertion_reason` appeared for the first time with **6 rows (1.4%)** in `2025-12`.
   - *Proof:* `2025-12` `B2.3` `"Evaluate three statements: whether financial leverage rises with more equity, operating leverage is high with high fixed operating costs..."`; `2025-12` `C3.3` `"Assertion-Reason on EV/EBITDA vs P/E: whether EV/EBITDA is preferred for comparing companies with different capital structures because it is capital-structure neutral"`; `2025-12` `A1.7` `"Match four business models (Time Model, Multi-component Systems Model, Advertisement Model, Efficiency Model) with their definitions"`; `2025-12` `A2.5` `"Arrange the five steps of Management by Objectives (MBO) in practice in the correct chronological sequence"`.
3. **Typed Answers Without Options (thin counts: 6 dated rows, but official IIBF policy):**
   - Concentrated in Module B sums (`B3.9`, `B2.5`, `B6.1`) plus one `D6.2` ISO recall.
   - *Proof:* `2023-12` `B3.9` `"Mutual fund yield/return is ₹75 lakh and ROI is 20%; calculate the cost of investment (without options)"`; `2025-06` `B3.9` `"Sales = ₹40000, Variable Cost = 1500000, Fixed Cost = 400000 Debt = 500000 @ 8% ROI. Calculate Degree of Combined Leverage? (without option)"`; `2025-12` `B2.5` `"Operating financial and combined leverage without option me"`.
4. **Standalone `"Which is NOT"` FADED as a standalone stem, migrating INSIDE 3-statement questions:**
   - Dropped from **4.4%** (`17` rows in `2023-06`) and **2.5–2.9%** (`2023-12`/`2024-12`) to **0.2–0.6%** (`2025–2026`). Instead of asking `"Which is NOT a performance appraisal method?"` (`2023-06` `A4.12`), the `2025-12` examiner embeds one false claim inside a 3-statement block (`A4.12`: *"whether 360-degree feedback gathers input only from direct supervisors"*).

---

## 2. Per-Module and Per-Sub-Topic Analysis (226 Official Sub-Topics)

### Module-Level Summary

| Module | Total Rows | Dated Rows | Sub-Topics Hit / Total | Never Asked | Dominant Question Forms |
| :---- | ----: | ----: | ----: | ----: | :---- |
| **Module A** (Management Process) | 417 | 390 | 39 / 58 | 19 | Plain/Scenario (346), Case (40), Which-NOT (13), Match (8), Sum (5) |
| **Module B** (Financial Management) | 635 | 612 | 37 / 48 | 11 | Plain/Concept (474), **Sum (96)**, **Case (59)**, Statements (6), Typed No-Opt (6) |
| **Module C** (Valuation & M&A) | 547 | 520 | 35 / 50 | 15 | Plain/Concept (399), **Sum (88)**, **Case (51)**, Which-NOT (9), Match (8) |
| **Module D** (Emerging Business Solutions) | 580 | 555 | 48 / 70 | 22 | Plain/Factual (480), **Case (55)**, Sum (24), Match (9), Which-NOT (7) |
| **Total** | **2,179** | **2,077** | **159 / 226** | **67** | **Module B & C drive 90% of sums; Module D has widest sub-topic spread** |

### The 40 Sub-Topics That Return Almost Every Time (6 to 8 of 8 Cycles)

Every single one of the **Top 40** sub-topics appeared in **at least 6 out of 8 dated cycles** (9 appeared in **all 8/8**, 11 in **7/8**, and 20 in **6/8**):

| Rank | ID | Official Sub-Topic Title | Cycles (/8) | Total Rows | Dominant Forms |
| ----: | :---- | :---- | ----: | ----: | :---- |
| 1 | **B3.9** | Methods of Investment appraisal | **8/8** | 144 | Concept (93), Sum (32), Case (22), Typed (3) |
| 2 | **C2.4** | Dividend Discount Model | **8/8** | 68 | Concept (48), Sum (19), Case (2) |
| 3 | **B2.5** | Combined or Total Leverage | **8/8** | 66 | Concept (50), Case (8), Sum (7), Typed (1) |
| 4 | **C5.1** | Types of Transactions (M&A) | **8/8** | 63 | Concept (49), Case (9), Match (5) |
| 5 | **D3.1** | Characteristics of Venture Capital Investments | **8/8** | 49 | Concept (42), Case (5), Sum (2) |
| 6 | **D6.2** | Building Green Finance | **8/8** | 37 | Concept (35), Case (1), Typed (1) |
| 7 | **B2.2** | Degree of Financial Leverage and its Behaviour | **8/8** | 30 | Concept (24), Case (3), Sum (2) |
| 8 | **D2.1** | Benefits to startup under the Startup Plan | **8/8** | 26 | Concept (20), Sum (3), Case (2) |
| 9 | **D2.10** | Funding schemes and programmes | **8/8** | 23 | Concept (22), Match (1) |
| 10 | **C3.2** | Equity Valuation Multiples Model | **7/8** | 67 | Concept (51), Sum (10), Case (9) |
| 11 | **A5.5** | Motivation | **7/8** | 48 | Concept/Scenario (43), Case (4), Match (1) |
| 12 | **C2.1** | Estimating Inputs (DCF / WACC / ROIC) | **7/8** | 44 | Concept (34), Sum (9), Statements (1) |
| 13 | **A1.8** | Business Environment Analysis (PESTLE/SWOT) | **7/8** | 42 | Concept/Scenario (39), Which-NOT (1), Sum (1) |
| 14 | **C1.1** | Approaches to Corporate Valuation | **7/8** | 38 | Concept (28), Case (5), Sum (4) |
| 15 | **A1.7** | Introduction to Strategic Management | **7/8** | 35 | Concept (28), Match (4), Which-NOT (2) |
| 16 | **B2.4** | Degree of Operating Leverage and its Behaviour | **7/8** | 26 | Concept (22), Case (2), Sum (2) |
| 17 | **A3.6** | Types of Organisations (Formal/Informal/Culture) | **7/8** | 23 | Concept (18), Case (5) |
| 18 | **D3.4** | Investment in Private equity (incl. SEBI AIFs) | **7/8** | 23 | Concept (19), Case (4) |
| 19 | **B4.8** | Capital asset pricing model (CAPM) | **7/8** | 20 | Concept (13), Sum (5), Case (2) |
| 20 | **A1.5** | Management Thoughts & Approaches | **7/8** | 10 | Concept (8), Match (2) |
| 21 | **B6.1** | Decision Making using CVP Analysis | **6/8** | 53 | Concept (40), Sum (8), Case (5), Typed (1) |
| 22 | **B2.1** | Financial Leverage | **6/8** | 49 | Concept (38), Sum (8), Case (2), A&R (1) |
| 23 | **C3.3** | Enterprise value multiples Model | **6/8** | 44 | Concept (24), Sum (18), Case (7), A&R (1) |
| 24 | **D2.8** | Funding (Startup Stages & Angel Criteria) | **6/8** | 42 | Concept (39), Case (1), Match (1), A&R (1) |
| 25 | **D1.3** | Preference Share Capital (PNCPS / s. 47 / s. 55) | **6/8** | 40 | Concept (33), Sum (4), Case (2), Statements (1) |
| 26 | **A4.12** | Performance Appraisal | **6/8** | 34 | Concept (27), Which-NOT (3), Case (2), Statements (1) |
| 27 | **A2.5** | Management by Objectives (MBO) | **6/8** | 27 | Concept (23), Which-NOT (2), Case (1), Order (1) |
| 28 | **D6.1** | ISO Standards for Green Finance | **6/8** | 25 | Concept (23), Statements (1), Match (1) |
| 29 | **C3.1** | Relative valuation model | **6/8** | 24 | Concept (19), Case (4), Statements (1) |
| 30 | **C2.2** | Approaches to Discounted Cash Flow Models | **6/8** | 24 | Concept (15), Sum (7), Case (2) |
| 31 | **B2.3** | Operating Leverage | **6/8** | 19 | Concept (14), Case (3), Sum (1), Statements (1) |
| 32 | **D7.6** | Characteristics of SPACs | **6/8** | 19 | Concept (15), Case (3), Which-NOT (1) |
| 33 | **C5.4** | Costs and Benefits of a Merger (Synergy) | **6/8** | 16 | Concept (11), Case (3), Sum (3) |
| 34 | **D7.1** | Advantages of SPAC | **6/8** | 16 | Concept (13), Which-NOT (2), Case (1) |
| 35 | **D1.4** | Features of Warrants | **6/8** | 15 | Concept (12), Case (2), Sum (1) |
| 36 | **D1.5** | Features of Convertible Debentures | **6/8** | 15 | Concept (13), Statements (1), Sum (1) |
| 37 | **C5.7** | Takeovers (Defences & SEBI Takeover Code) | **6/8** | 14 | Concept (14) |
| 38 | **D2.2** | Startup definition in India (DPIIT) | **6/8** | 14 | Concept (13), Sum (1) |
| 39 | **C4.1** | Intangibles – Brand | **6/8** | 12 | Concept (10), Which-NOT (1), Case (1) |
| 40 | **A5.4** | Leadership | **6/8** | 9 | Concept/Scenario (7), Case (2) |

### Sub-Topics NEVER Asked Across All 2,179 Recalls (67 of 226)

*Caveat: Zero recalls can reflect either genuine examiner neglect (especially generic "Importance/Advantages/Challenges" filler headings) OR candidates tagging a related recall under a sibling ID (e.g., tagging cash forecasts under `B3.2` instead of `B3.7`).*

- **Module A (19 never asked):** `A1.4` Importance of Management; `A1.6` Management Challenges & Opportunities; `A2.2` Steps in Planning; `A2.3` Importance of Planning; `A3.3` Stages in Organising Process; `A3.4` The Organising Process; `A3.13` Conflict Dynamics; `A4.2` Objectives of staffing; `A4.3` Nature of staffing; `A4.4` Facets of staffing; `A4.5` Significance of staffing; `A4.6` System approach to staffing; `A5.2` Importance of directing; `A5.3` Elements of directing; `A5.7` Supervision; `A6.2` Characteristics of controlling; `A6.3` Advantages of controlling; `A6.4` Limitations of controlling; `A6.7` Relation between planning and control.
- **Module B (11 never asked):** `B3.4` Medium and long term periods; `B3.5` Relationship between sales; `B3.6` Production and other functional budgets; `B3.7` Cash Forecasts; `B4.4` International Portfolio Investment and Institutional Constraints; `B4.7` Return and Risk of Foreign Investment; `B4.11` Approaches for evaluation of overseas projects; `B4.12` Evaluation methods (APV); `B5.5` Simulation Analysis; `B5.6` Decision Tree Analysis; `B5.10` Risk Analysis in Practice.
- **Module C (15 never asked):** `C1.6` Steps involved in valuation using DCF Approach; `C2.5` Applicability of the Dividend Discount Model; `C3.6` Stock and debt approach; `C4.6` Financial Service companies; `C4.8` Valuation of cash and cross holdings; `C4.9` Warrants and convertibles (valuation); `C4.10` Cyclical & non-cyclical companies; `C4.11` Holding companies; `C4.12` E-commerce firms; `C5.3` Mechanics of a Merger; `C5.6` Purchase of a Division / Plant; `C5.9` Acquisition Financing; `C5.10` Business Alliances; `C5.13` Holding Company; `C6.6` Deal Financing.
- **Module D (22 never asked):** `D1.8` Valuation of Compulsorily Convertible Debentures; `D1.9` Objective of issuing Warrants and Convertible debentures; `D2.3` Challenges faced by Startups; `D2.4` State Startup Policy; `D2.5` Pitch Presentation; `D2.11` International challenges and bridges; `D3.5` Benefits obtained through private equity; `D3.6` Drawbacks to the practice of private equity; `D3.7` Due diligence; `D4.4` Future scope of AI; `D4.7` Rational Agents; `D4.10` AI and Morality; `D5.6` Comparing Web vs Mobile Analytics; `D5.7` Importance of Business Analytics; `D6.6` Challenges and way forward; `D6.7` Growth of Regulatory Framework; `D6.9` RBI Views on Climate Risk and Sustainable Finance; `D7.2` Disadvantages of SPAC; `D7.4` The SPAC Merger; `D7.7` Process; `D7.8` SPAC Capital Structure; `D7.11` Forward Purchase.

---

## 3. Examiner Traps: What He Mixes Up (Real Recall Pairs)

### A. Number & Threshold Swaps

- **Patent vs Trademark startup fee rebate (`D2.1`, `D2.7`):** **80% patent** vs **50% trademark** (`2023-06` & `2025-12` directly tested `80%, 50%, 30%, 100%` options).
- **Preference dividend arrears for voting rights (`D1.3`, s. 47(2)):** **2 years** vs distractors `1, 3, 5 years` (`2023-06` Q13).
- **Preference share redemption cap (`B1.3`, `D1.3`, s. 55(2)):** **20 years** general vs **30 years** infrastructure projects (annual redemption from 21st year).
- **Startup India eligibility (`D2.1`, `D2.7`):** **10 years** from incorporation & **₹100 crore** turnover cap; **3 consecutive years out of 10** for s. 80-IAC tax holiday (`2025-12` options: `3, 5, 7, 10 years`).
- **Angel investor minimum net tangible assets (`D2.8`, `D3.1`):** **₹2 crore** (under SEBI AIF Regs) vs distractors `5 cr, 7 cr, 12 cr` (`2025-12`, `2023-12`, `2025-06`).
- **ISO Green Finance codes (`D6.1`):** **ISO 14007** (determining environmental costs/benefits) vs **ISO 14008** (monetary valuation of environmental impacts) vs **ISO 14097** (climate change finance alignment) vs **ISO 32210** (sustainable finance guidance) — tested together in a single 3-statement block in `2025-12`!
- **SPAC lifespan (`D7.6`):** **2 years (24 months)** to complete de-SPAC acquisition or return trust funds (`2023-06` Q32).

### B. Statutory Section Swaps

- **Companies Act, 2013 (`B1.1`, `B1.3`, `B1.5`, `D1.3`):** `s. 2(30)` (definition of debenture) vs `s. 71(2)` (debentures carry no voting rights); `s. 43` (kinds of share capital) vs `s. 45` (distinctive numbering) vs `s. 47(2)` (preference voting after 2 yrs arrears) vs `s. 55(1)/(2)` (no irredeemable preference shares / 20-yr cap) vs `s. 62` (further issue/rights).
- **Income-tax Act (`C6.3`, `C6.4`):** `s. 47` (capital-gains exemption on amalgamation) vs `s. 72A` (carry-forward & set-off of accumulated losses in amalgamation) — recalled in `2024-12`, `2025-06`, `2025-12`.
- **SEBI AIF Regulations (`D3.1`, `D3.4`):** `Reg. 3(4)(a)` (Cat I — VC/SME/Infra/Social) vs `Reg. 3(4)(b)` (Cat II — PE/Debt, no leverage except day-to-day) vs `Reg. 3(4)(c)` (Cat III — Hedge/PIPE, complex trading & leverage) — recalled in `2023-12`.

### C. Who Decides / Regulator Swaps

- **SEBI vs RBI vs DPIIT vs IFSCA vs CCI:**
  - AIF categories, Takeover Code, BRSR Core, Buybacks → **SEBI** (`C5.7`, `C6.2`, `D3.4`, `D6.4`).
  - Green Deposits framework, Bank M&A, FEMA borrowing/lending → **RBI** (`C5.4`, `D6.2`).
  - Startup recognition (`10 yrs / ₹100 cr`) & IP fee rebates → **DPIIT** (`D2.1`, `D2.2`).
  - GIFT City IFSC listing & SPAC framework → **IFSCA** (`D7.6`).
  - Combination Deal Value Threshold (`> ₹2,000 cr` + SBO in India) → **CCI** (`C6.2`).

### D. Old vs New Law Traps (Critical for 2027 Exams under 31 Dec 2026 Cut-Off)

- **Income-tax Act, 1961 vs Income-tax Act, 2025:** Old recalls cite `s. 47`, `s. 72A`, `s. 80-IAC`; candidates must map these to the new **Income-tax Act, 2025** provisions effective FY 2026–27.
- **SEBI AIF Angel Fund Regime (2025–2026):** Old recalls (`2023-12`, `2025-06`, `2025-12`) asked the legacy ₹2 crore net tangible assets threshold for individual angel investors; SEBI's 2025–2026 AIF amendments shift Angel Funds toward an **Accredited Investor** mandate.
- **Debenture Redemption Reserve (DRR):** Bare Companies Act `s. 71(4)` text vs **MCA 2019 Rule 18(7)** (0% DRR for listed companies, banks, AIFIs, NBFCs/HFCs; 10% for unlisted companies).
- **RBI Green Deposits (`2023` circular vs `Nov 2025 / Oct 2026` Master Directions):** Superseded by *RBI (Commercial Banks – Climate Finance and Management of Climate Change Risks) Directions, 2025* (updated Oct 2026).

### E. Near-Equal Term Pairs Frequently Swapped in Options

1. **Operating Leverage (`DOL`, fixed operating cost) vs Financial Leverage (`DFL`, fixed interest/PD) vs Combined Leverage (`DCL = DOL × DFL`)** (`B2.1–B2.5`: `2025-12` flipped "financial leverage arises from fixed operating costs").
2. **NPV (reinvests at WACC) vs IRR (reinvests at IRR; multiple roots) vs MIRR (reinvests at WACC; unique root) vs ARR (accounting PAT, non-DCF)** (`B3.9`: `2025-12`, `2026-06`).
3. **CAPM (single market beta) vs APT (multi-factor macro betas)** (`B4.8`/`B4.9`: `2025-12`).
4. **EV/EBITDA (capital-structure neutral) vs P/E (distorted by debt/leverage)** (`C3.2`/`C3.3`: `2025-12` Assertion-Reason).
5. **Equity Carve-Out (IPO of subsidiary minority, raises cash) vs Spin-Off (pro-rata share distribution, no cash raised)** (`C5.12`: `2025-12`).
6. **Sunk Cost (past, irrelevant) vs Relevant/Differential & Opportunity Cost (future, relevant)** (`B6.2`: `2025-12`).
7. **PESTLE (external macro) vs SWOT/GAP/Internal audit** (`A1.7`/`A1.8`: `2023-12`, `2024-12`, `2025-12`).
8. **360-degree vs 720-degree vs BARS vs Forced Choice vs Paired Comparison** (`A4.12`: `2023-06`, `2025-12`).
9. **Herzberg Hygiene vs Motivator factors; McGregor Theory X vs Y; Senge's 5 Disciplines (Systems Thinking vs Mental Models vs Shared Vision)** (`A4.11`, `A5.5`: `2025-12`).
10. **Descriptive vs Diagnostic vs Predictive vs Prescriptive Analytics** (`D5.2`: 12 case recalls).
11. **Seed vs Series A funding; Venture Capital vs Private Equity** (`D2.8`, `D3.1`, `D3.4`).
12. **Cost to Build vs Cost to Replace; Going-Concern vs Liquidation Value** (`C1.2`, `C3.5`: `2026-06`).

---

## 4. Sums and Cases: Inputs Given vs What the Examiner Leaves Out on Purpose

| Topic / Sub-Topic | Typical Inputs Given in Recalls | What the Examiner Leaves Out on Purpose (The Hidden Step) |
| :---- | :---- | :---- |
| **Leverage & ICR Case (`B2.1–B2.5`, 5–8 marks)** | Sales (₹25L or @ ₹100/unit), VC (40% of sales), FC (₹9L–10L), Debt (₹8L @ 9%), Equity (₹10L); OR `DOL = 3.0, DFL = 2.0, ΔSales = +10%`. | Leaves out Contribution, EBIT, and Interest in ₹ — you must compute `VC = 0.40 × Sales`, `EBIT = S - VC - FC`, `Interest = Debt × Rate`, and often **omits MCQ options** (`2025-06`, `2025-12`). |
| **Investment Appraisal & Reverse ROI (`B3.9`, 8/8 cycles)** | Realization ₹50L & ROI 25%; OR Yield ₹75L & ROI 20%; OR Project A (higher NPV) vs Project B (higher IRR). | Gives **Total Realization (`Cost + Profit`)** instead of Net Profit — forcing `Cost = Realization / (1 + ROI)` rather than `Realization / ROI`. Also omits options (`2023-12`). |
| **CVP / Break-Even (`B6.1`, 6/8 cycles)** | 1,20,000 units, Sales ₹60L, VC 65%, FC ₹6L; OR FC ₹10,000, SP ₹25, VC per unit. | Gives `VC%` instead of `P/V Ratio` (`1 - VC% = 35%`), or mixes total sales with per-unit figures without options (`2025-06`). |
| **DDM & H-Model (`C2.2`, `C2.4`, 8/8 cycles)** | `D1 = ₹5` or `₹7`, `g = 4–10%`, `Ke = 10–14%`; OR H-Model: `D0 = ₹4, Ga = 20%, Gn = 10%, 2H = 6 yrs, Ke = 15%`. | **Swaps `D0` vs `D1`** (candidates forget to multiply `D0` by `(1+g)`) and gives **`2H = 6 yrs`** so you must halve it to `H = 3` in `P0 = [D0(1+Gn) + D0·H·(Ga-Gn)] / (Ke - Gn)`. |
| **Relative Valuation Multiples Case (`C3.1–C3.3`, 5+ Qs)** | `ABC Ltd`: 100L shares @ ₹10 FV, Market Price ₹100, EPS ₹20, ROE 12%, Sales ₹500 cr, EV ₹350 cr, EBITDA ₹50 cr. | **Omits Book Value per Share & Market Cap directly** — you must derive `Market Cap = 100L × ₹100 = ₹100 cr`, `BVPS = EPS / ROE = 20 / 0.12 = ₹166.67` (so `P/B = 100 / 166.67 = 0.60`), then reuse `BV ≈ ₹167 cr` to get `EV/BV = 350 / 167 ≈ 2.10`. |
| **Merger Synergy & Restructuring (`C5.4`, 6/8 cycles)** | Combined value ₹46,000 cr, Bank A ₹28,000 cr, Bank B ₹14,000 cr; OR Firm ₹2,600 cr, annual cost saving ₹80–100 cr, multiple 5x. | Leaves out standalone sum (`28,000 + 14,000 = 42,000` → synergy `₹4,000 cr`) or forces capitalising a mid-range/range annual saving by the multiple (`5 × 80` to `5 × 100 = ₹400–500 cr`). |
| **IRP Forward Rate & CAPM (`B4.3`, `B4.8`)** | US `r_f = 3%`, India `r_f = 9%`, Spot `₹83/$`, Year 2; OR `R_f`, `Beta`, `R_m`. | Tests **2-year compounding** (`83 × (1.09/1.03)^2`, not simple 1-year or linear `2×6%`) and swaps **Market Return (`R_m`) vs Market Risk Premium (`R_m - R_f`)**. |
| **Cost Efficiency (`B6.3`)** | Allocated Cost ₹48,50,000, Actual Cost ₹50,00,000 (`2026-06`). | Tests whether you put **Allocated/Actual (`97.0%`)** vs inverted **Actual/Allocated (`103.09%`)**. |
| **SPAC Redemption Value (`D7.9`)** | Trust value ₹2,500 cr, 25 cr shares, accrued interest (`2026-06`). | Leaves out base redemption (`₹100/share`) and tests adding accrued pro-rata trust interest net of permitted taxes/expenses. |
| **HR / Management Mini-Cases (`A3.6`, `A4.9`, `A5.5`)** | 50 employees, Day 1 20% absent, Day 2 further change (`2026-12`); OR branch staff bypassing hierarchy (`2025-12`). | Leaves out the named theory/label completely — gives a realistic bank-branch narrative and asks you to diagnose the missing discipline (`Systems Thinking`) or principle violated (`Deming's stop mass inspection`). |

---

## 5. The Next Paper: 10 Forms a Definition Learner Would Fail (Original Practice Questions)

### 1. Typed Answer Without Options — Reverse-Solve Leverage + Interest Derivation (`B2.5`)

**Q:** A manufacturing firm reports Sales of ₹40,00,000, Variable Cost equal to 60% of sales, and Fixed Operating Costs of ₹8,00,000. It carries 10% Debentures of ₹20,00,000 and no preference shares. Calculate the Degree of Combined Leverage (DCL) *(enter answer to two decimal places; no options)*.

- **Answer:** **2.67**
- **Solution:** Contribution = `40,00,000 × (1 − 0.60) = ₹16,00,000`; EBIT = `16,00,000 − 8,00,000 = ₹8,00,000`; Interest = `10% × 20,00,000 = ₹2,00,000`; EBT = `8,00,000 − 2,00,000 = ₹6,00,000`; `DCL = Contribution / EBT = 16,00,000 / 6,00,000 = 2.67`.
- **Why a definition learner fails:** Knows `DCL = DOL × DFL` in words, but freezes without options when required to build the income statement from percentages and interest rate.

### 2. Multi-Step Valuation Case with Hidden Intermediate Input (`C3.2` + `C3.3`)

**Q:** Zenith Ltd has 50 lakh equity shares (face value ₹10) trading at ₹120 per share, EPS of ₹15, ROE of 15%, Total Debt of ₹40 crore, and Cash & Equivalents of ₹10 crore. Compute Zenith Ltd's **EV / Book Value** multiple.

- **Answer:** **1.80x**
- **Solution:** Market Cap = `50L × ₹120 = ₹60 crore`; EV = `Market Cap + Debt − Cash = 60 + 40 − 10 = ₹90 crore`; Book Value per share = `EPS / ROE = 15 / 0.15 = ₹100`; Total Book Value = `50L × ₹100 = ₹50 crore`; `EV / BV = 90 / 50 = 1.80x`.
- **Why a definition learner fails:** Looks for "Book Value" in the stem, doesn't find it, and misses `BVPS = EPS / ROE` and subtracting cash from EV.

### 3. Three-Statement True/False with One Subtle Flipped Trap (`D6.1`)

**Q:** Consider the following statements regarding ISO standards for green and sustainable finance:

1. ISO 14007 provides guidelines for determining environmental costs and benefits.
2. ISO 14008 provides a framework for the monetary valuation of environmental impacts.
3. ISO 14097 specifies requirements for certifying green bonds and verifying use of proceeds. Which of the statements given above is/are correct? (a) 1 and 2 only  (b) 2 and 3 only  (c) 1 and 3 only  (d) 1, 2 and 3
- **Answer:** **(a) 1 and 2 only** (ISO 14097 assesses climate-change finance alignment; green bond designation/verification is **ISO 14030**).
- **Why a definition learner fails:** Recognizes all three ISO numbers as "green finance standards" and picks `(d) All`.

### 4. Assertion–Reason Testing Causal Mechanism (`C3.3`)

**Q:** **Assertion (A):** Analysts prefer EV/EBITDA over the P/E ratio when comparing two steel companies with very different debt-to-equity ratios. **Reason (R):** Both Enterprise Value and EBITDA are pre-interest measures that capture value and operating cash earnings available to all capital providers, making the multiple largely neutral to capital structure. (a) Both A and R are true, and R is the correct explanation of A. (b) Both A and R are true, but R is not the correct explanation of A. (c) A is true, R is false. (d) A is false, R is true.

- **Answer:** **(a)**
- **Why a definition learner fails:** Memorizes the formula of both ratios without understanding numerator–denominator consistency (firm-level vs equity-level).

### 5. Match-4 Restructuring / Divestiture Mechanisms (`C5.12`)

**Q:** Match the corporate restructuring action with its exact cash-flow and ownership effect:

1. Spin-off — (P) Subsidiary shares sold to public via IPO; parent retains majority control and raises cash.
2. Equity Carve-out — (Q) Parent distributes subsidiary shares pro-rata to existing shareholders; no cash raised.
3. Split-off — (R) Existing shareholders surrender parent shares in exchange for subsidiary shares.
4. Sell-off — (S) Outright sale of a division/subsidiary to a third party for cash or securities.
- **Answer:** **1–Q, 2–P, 3–R, 4–S**
- **Why a definition learner fails:** Confuses spin-off, split-off, and carve-out because all three separate a subsidiary.

### 6. Chronological Step Ordering (`A2.5` / `B6.3`)

**Q:** Arrange the five stages of Activity-Based Costing (ABC) in the correct implementation sequence: (i) Calculate activity cost-driver rates; (ii) Identify activities performed; (iii) Allocate activity costs to products; (iv) Assign overhead costs to activity cost pools; (v) Compute unit product costs.

- **Answer:** **(ii) → (iv) → (i) → (iii) → (v)**
- **Why a definition learner fails:** Knows the definition of ABC and cost drivers, but reverses pool assignment (`iv`) and rate calculation (`i`).

### 7. H-Model Valuation Trap (`D0` vs `D1` and `2H` vs `H`) (`C2.4`)

**Q:** A firm just paid a dividend of ₹5 per share (`D0`). Its dividend growth rate is currently 18% and is expected to decline linearly over the next 8 years (`2H = 8`) to a permanent growth rate of 6%. If the required return on equity is 12%, find the intrinsic value per share using the H-Model.

- **Answer:** **₹128.33**
- **Solution:** `H = 8 / 2 = 4`; `P0 = [D0(1 + Gn) + D0 × H × (Ga − Gn)] / (Ke − Gn) = [5(1.06) + 5 × 4 × (0.18 − 0.06)] / (0.12 − 0.06) = [5.30 + 2.40] / 0.06 = 7.70 / 0.06 = ₹128.33`.
- **Why a definition learner fails:** Plugs `H = 8` instead of `H = 4`, or uses `D0(1 + Ga)` in the first term.

### 8. Unlabeled Bank-Branch Scenario Diagnosis (`A4.11` / `A6.8`)

**Q:** At a regional bank, the Credit team loosens underwriting to hit loan targets, the Recovery team blames Credit for rising NPAs, and Treasury complains about sudden liquidity mismatches — each department optimising only its own KPI without seeing how its choices affect the whole bank. Which of Peter Senge's five disciplines of a learning organisation is most critically absent? (a) Personal Mastery  (b) Shared Vision  (c) Systems Thinking  (d) Mental Models

- **Answer:** **(c) Systems Thinking**
- **Why a definition learner fails:** Searches for textbook keywords like "fifth discipline" or "holistic" instead of recognizing siloed feedback loops in an applied scenario.

### 9. Old-vs-New Regulatory Trap as of 31 Dec 2026 (`B1.5` / `D1.3`)

**Q:** A listed non-finance Indian company privately places ₹200 crore of secured Non-Convertible Debentures (NCDs) in October 2026. Under Section 71(4) of the Companies Act, 2013 read with Rule 18(7) of the Companies (Share Capital and Debentures) Rules, 2014 (as amended), what is its mandatory Debenture Redemption Reserve (DRR) requirement? (a) 25% (₹50 crore)  (b) 15% (₹30 crore)  (c) 10% (₹20 crore)  (d) Nil (0% — exempt)

- **Answer:** **(d) Nil (0% — exempt)** (MCA's August 2019 amendment to Rule 18(7) exempted listed companies, banks, AIFIs, and NBFCs/HFCs from DRR; 10% applies only to other unlisted companies).
- **Why a definition learner fails:** Memorized the bare `s. 71(4)` text or pre-2019 `25%` figure from an outdated guide.

### 10. Mutually Exclusive Capital Budgeting Conflict + Reinvestment Assumption (`B3.9`)

**Q:** A bank is evaluating two mutually exclusive IT upgrade projects with the same 5-year life and 12% WACC. Project Alpha has an NPV of ₹42 lakh and IRR of 16%; Project Beta has an NPV of ₹31 lakh and IRR of 22%. Which project should be selected, and what reinvestment-rate assumption explains the ranking conflict?

- **Answer:** Select **Project Alpha** (higher NPV); NPV assumes intermediate cash flows are reinvested at the **cost of capital (12% WACC)**, whereas IRR unrealistically assumes reinvestment at the **project's own IRR (22%)**.
- **Why a definition learner fails:** Picks Beta because "higher IRR = better return", ignoring scale/timing conflicts and reinvestment assumptions.

---

## 6. What This Means for a Teacher (ABFM-Specific Course Design)

1. **Teach every Top-40 sub-topic through its *hidden intermediate step*, not its headline formula.** In Module B & C, never start a worked sum with clean pre-cooked `EBIT`, `BVPS`, `D1`, or `Net Profit`. Always give raw income-statement percentages (`VC = 40% of Sales`), `D0` instead of `D1`, `2H` instead of `H`, `Realization` instead of `Profit`, and `EPS + ROE` instead of `Book Value` — and make learners solve at least 30% of Module B/C drills **without MCQ options** so they cannot back-solve from choices.
2. **Replace single-concept slides with Side-by-Side Confusion Drills.** Because IIBF's `statements 1-2-3`, `match-4`, and `assertion-reason` questions systematically swap sibling concepts (`DOL/DFL/DCL`, `NPV/IRR/MIRR/ARR`, `EV/EBITDA vs P/E`, `Carve-out vs Spin-off`, `ISO 14007/14008/14030/14097/32210`, `s. 43/45/47(2)/55/62/71(2)`), every class should end with a 3-statement "spot the one flipped word" drill pairing those exact twins.
3. **Convert Module A and Module D theory into 3-line bank-branch caselets.** Module A (`A1.7`, `A1.8`, `A2.5`, `A3.6`, `A4.11`, `A4.12`, `A5.4`, `A5.5`) and Module D (`D5.2`, `D3.1`, `D7.6`) are increasingly tested as unlabeled scenarios (40 cases in A, 55 in D). Never teach PESTLE, Senge's 5 disciplines, Herzberg, McGregor, or the 4 analytics types as bullet lists alone — give a 3-sentence operational symptom and force learners to name the framework without keyword clues.
4. **Build a dedicated "2026–2027 Statutory & Threshold Delta" table into every Module B/C/D revision.** Explicitly contrast the old textbook rule with the live rule in force on 31 December 2026 (`Income-tax Act, 2025` vs 1961 `s. 47/72A/80-IAC`, `Rule 18(7)` DRR exemptions, `SEBI AIF 2025–2026` Accredited Investor shift for Angel Funds, `RBI Climate Finance Directions 2025/2026`), and drill the 8 high-frequency numbers (`80%/50%`, `2 yrs`, `20/30 yrs`, `10 yrs/₹100 cr`, `3 of 10 yrs`, `₹2 cr`, `24 months`, ISO codes) as a single recall sheet.
5. **Reallocate teaching time using the 8-cycle recurrence curve.** Spend **~75% of class time and 100% of multi-part case labs** on the **Top 40 returning sub-topics** (especially the 9 "every-single-exam" anchors: `B3.9`, `C2.4`, `B2.5`, `C5.1`, `D3.1`, `D6.2`, `B2.2`, `D2.1`, `D2.10`), while compressing the 67 never-asked filler headings (e.g., `Importance/Nature/Facets` of management/staffing/controlling) into 2-minute overview summaries rather than full lectures.
