# BRBL_PATTERN r1 — How the CAIIB BRBL Examiner Thinks

## Rows Read & Data-Quality Boundaries (Confirmed to Last Row)
All 5 input files in `CAIIB/_gemini/handoff/BRBL_RESEARCH/recall_parts/` were read in full to their last row:

| File | Rows Read | Last Row (`syllabus_id`, `cycle`) |
|---|---:|---|
| `recalls_A1.csv` | 303 | `A2.5`, `2023-06` |
| `recalls_B1.csv` | 257 | `B3.5`, `2023-06` |
| `recalls_C1.csv` | 450 | `C12.3`, `2023-06` |
| `recalls_C2.csv` | 18 | `C18.1`, `2023-06` |
| `recalls_D1.csv` | 397 | `D27.6`, `2023-06` |
| **Total** | **1,425** | *(Note: the prompt header states 1,426; exact sum of the 5 files is 303+257+450+18+397 = **1,425** rows.)* |

**Critical evidence limits (where proof is thin):**
1. **Excluded `unknown` rows:** **161 rows** (11.3% of 1,425) have `cycle = unknown` and are **excluded from all trend calculations** (leaving **1,264 dated rows** across **7 dated cycles**: `2023-06`, `2023-12`, `2024-12`, `2025-06`, `2025-12`, `2026-06`, `2026-12`).
2. **Missing exam cycle:** **`2024-06` / `2024-07` has zero rows** in these 5 files. Do not treat the `2023-12 -> 2024-12` jump as a single-cycle shift.
3. **Uneven recall density:** `2023-12` has only **47 rows** (vs 334 in `2026-06`), so single-percentage swings in `2023-12` have wide noise.
4. **Recall-source compression bias (the biggest distortion):** Post-exam blogs and YouTube recaps collapse complex live questions into 4–7 word topic tags (e.g., `"Question on Small Finance Banks"`, `"Question on the SARFAESI Act"` — **288 rows, 22.8% of dated recalls**). Conversely, when full memory-based PDFs are transcribed (notably `2025-12` and `unknown`), **4-statement scenario MCQs jump from 0% to 20%–26%**. Zero counts in `statements 1-2-3-4` in `2026-06`/`2026-12` reflect blog-summary compression, **not** the disappearance of multi-statement questions from the live exam.

---

## 1. Per-Cycle Breakdown of Question Forms (2023–2026)

Each row is assigned to one primary mutually exclusive structural bucket (prioritising the most complex/specific form present so shares sum to 100% per cycle). `*Topic-Only` separates vague blog tags (`"Question on X"`) from true `Plain Def` and `Direct Rule/Fact` so definition shares are not artificially inflated.

| Cycle | Rows | Plain Def | Direct Rule/Fact | Topic-Only* | Which is NOT | Stmts 1-2-3-4 | Match | Order/Waterfall | Assertion-Reason | Typed (No Opt) | Sum | Case (Multi-Q) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **2023-06** | 98 | 16 (16.3%) | 59 (60.2%) | 4 (4.1%) | 1 (1.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 18 (18.4%) |
| **2023-12** | 47 | 5 (10.6%) | 36 (76.6%) | 0 (0.0%) | 2 (4.3%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 2 (4.3%) | 0 (0.0%) | 2 (4.3%) |
| **2024-12** | 191 | 12 (6.3%) | 89 (46.6%) | 60 (31.4%) | 3 (1.6%) | 0 (0.0%) | 0 (0.0%) | 2 (1.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 25 (13.1%) |
| **2025-06** | 191 | 15 (7.9%) | 112 (58.6%) | 50 (26.2%) | 1 (0.5%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 13 (6.8%) |
| **2025-12** | 266 | 19 (7.1%) | 121 (45.5%) | 45 (16.9%) | 0 (0.0%) | 53 (19.9%) | 0 (0.0%) | 7 (2.6%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 21 (7.9%) |
| **2026-06** | 334 | 27 (8.1%) | 162 (48.5%) | 93 (27.8%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 12 (3.6%) | 40 (12.0%) |
| **2026-12** | 137 | 3 (2.2%) | 77 (56.2%) | 28 (20.4%) | 1 (0.7%) | 0 (0.0%) | 0 (0.0%) | 6 (4.4%) | 0 (0.0%) | 0 (0.0%) | 3 (2.2%) | 19 (13.9%) |
| **Dated Total** | **1264** | 97 (7.7%) | 656 (51.9%) | 280 (22.2%) | 8 (0.6%) | 53 (4.2%) | 0 (0.0%) | 15 (1.2%) | 0 (0.0%) | 2 (0.2%) | 15 (1.2%) | 138 (10.9%) |
| *unknown (excl.)* | *161* | 9 (5.6%) | 79 (49.1%) | 8 (5.0%) | 4 (2.5%) | 42 (26.1%) | 1 (0.6%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 1 (0.6%) | 17 (10.6%) |

**Non-exclusive overlaps worth noting:**
- In `2025-12`, **54 rows (20.3%)** are multi-statement (`statements 1-2-3-4`), of which **7** also test a negative/`which is NOT` frame inside the 4 statements, and **1** (`C16.15`, `"A company in CIRP realises Rs 100 crore..."`) combines `order/waterfall` + `statements 1-2-3-4`.
- In `2026-06`, **13 rows (3.9%)** involve a numerical `sum`, including **1** (`C21.1` senior-citizen income tax) that is both a `case` and a `sum`.
- In `unknown`, **43 rows (26.7%)** are `statements 1-2-3-4` and **12 rows (7.5%)** carry a `which is NOT` / `incorrect` / `false` / `barred` stem.

### What Grew Since 2023 (with Real Proof Rows)
1. **Numerical sums in a law paper (0% in 2023–2025 → 3.9% in 2026-06, 2.2% in 2026-12):** Zero numerical calculations appear in `2023-06` through `2025-12` dated recalls, then **16 dated numerical rows** arrive in 2026:
   - `[2026-06] A2.2`: `"Numerical calculation of paid-up capital"` / `"Numerical question on authorised capital"` (7 recalls).
   - `[2026-06] A6.7`: `"Calculation on the maximum loan amount an NBFC can provide to a single borrower"`.
   - `[2026-06] B6.1`: `"Numerical on appropriation: Loan A Rs. 20,000 (time-barred), Loan B Rs. 30,000, Loan C Rs. 10,000 (time-barred), Loan D Rs. 50,000 (due date present), Loan E Rs. 20,000 (due date present); what amount is to be appropriated for Loan D?"`.
   - `[2026-06] C21.1`: `"Income tax case study calculating tax for a 63-year-old pensioner with Rs 12 lakh annual income"` (4 recalls).
   - `[2026-12] B3.5`: `"Numerical on FEMA/forex penalty: amount remitted Rs. 7,00,000, value of goods Rs. 75,000; how much will be the penalty?"`.
   - `[2026-12] C2.7`: `"Numerical on MSME delayed payment penalty interest rate calculation"`.
2. **Priority / Waterfall ordering questions (0% in 2023 → 2.6% in 2025-12, 4.4% in 2026-12):**
   - `[2025-12] C16.15`: `"A company in CIRP realises Rs 100 crore from asset sales. Which statements on the IBC waterfall are correct..."` (and 6 additional waterfall recalls in `2025-12`).
   - `[2026-12] C6.1`: `"Question on standard distribution order (priority of appropriation/waterfall) under SARFAESI Act"` and `[2026-12] C16.15`: `"Waterfall mechanism for priority of payment of debts under IBC"`.
3. **Scenario-wrapped 4-statement MCQs (`statements 1-2-3-4`)**: Where full wording survives (`2025-12` = 54 rows / 20.3%; `unknown` = 43 rows / 26.7%), the examiner's signature modern format is a **1-sentence practical banking trigger followed by 4 statutory statements where 1 or 2 contain a surgical number/authority/scope poison pill**:
   - `[2025-12] A3.8`: `"A corporate wants to issue Commercial Paper for short-term funds. Which statements are correct (Rs 5 lakh multiples, 7 days to 3 years maturity, Rs 100 crore minimum tangible net worth, only NBFCs allowed)?"`
   - `[2025-12] D22.1`: `"A private company is incorporated under the Companies Act, 2013. Which statements are correct (mandatory woman director regardless of size, minimum 2 directors under Sec 149, max 15 extendable by special resolution, at least 1 director resident in India >=182 days in a financial year)?"`
4. **Multi-question Case Studies remain a permanent 12%–18% backbone:** `2023-06` (18.4%), `2024-12` (13.1%), `2026-06` (12.0%), `2026-12` (13.9%), shifting from generic textbook cases (`Mohori Bibee` in 2023–2024) toward **regulatory-compliance & threshold cases** (`NBFC Scale-Based layers`, `promoter shareholding %`, `Payments Banks`, `Udyam Registration`, `unclaimed deposits/DEAF`, `SARFAESI`, `CIRP/IBC`, `PMLA suspicious Rs 5 cr cheque`, `Senior Citizen Income Tax`).

### What Faded Since 2023 (and Where Proof Is Thin)
1. **Plain standalone definitions faded sharply:** Down from **16.3%** (`2023-06`) and **10.6%** (`2023-12`) to **6.3%–8.1%** (`2024-12` to `2026-06`) and **2.2%** (`2026-12`). Even combined with direct rule/fact recalls, straight recall dropped from **76.5%–87.2%** (2023) to **52.6%–58.4%** (2025–2026).
2. **Typed answers without options (`typed_no_options`) — thin proof:** Only **2 rows** in the entire dataset explicitly note `(Without option)` — both in `2023-12` (`B4.1` `"Payment and Settlement Act was enacted in? (Without option)"` → `2007`; `C20.5` `"Limitation period for mortgaged property (without option)"` → `12 years`). Because IIBF's official CAIIB syllabus still states *"some numerical questions have no options"*, the absence of the tag in 2026 recalls likely reflects recall-note omission rather than total removal; candidates must still expect 2–5 optionless numerical/year/period questions.
3. **Assertion–Reason (0 rows) and Column-A/Column-B Match (1 row in `unknown`):** Zero Assertion–Reason recalls exist across all 1,425 rows, and only **1** pairing row (`[unknown] A1.2`: `"Which pairing of bank category with its founding legislation is incorrect?"`). Proof is thin only because blogs rarely transcribe matching grids, but the dominance of 4-statement MCQs in full-text PDFs shows IIBF BRBL strongly prefers multi-statement combinations over Assertion–Reason.

---

## 2. Per Module & Sub-Topic Coverage, Top 40 Returning Sub-Topics, and Never-Asked Sub-Topics

### Module-Level Summary (443 Official Syllabus Sub-Topics)
| Module | Total Rows | Dated Rows | Sub-topics Asked / Total | Never Asked | Top Forms (Primary) |
|---|---:|---:|---:|---:|---|
| **Module A** | 303 | 234 | 45 / 68 (66.2%) | 23 | direct rule/fact: 164, topic-only: 49, stmts 1-2-3-4: 31, case: 28 |
| **Module B** | 257 | 235 | 31 / 46 (67.4%) | 15 | direct rule/fact: 136, topic-only: 42, case: 34, plain def: 28 |
| **Module C** | 468 | 435 | 80 / 168 (47.6%) | 88 | direct rule/fact: 236, topic-only: 112, case: 54, stmts 1-2-3-4: 28 |
| **Module D** | 397 | 360 | 70 / 161 (43.5%) | 91 | direct rule/fact: 199, topic-only: 85, plain def: 47, case: 39 |

**Key concentration insight:** Across all 443 official sub-topics, **226 (51.0%)** appear at least once (`202` in dated cycles + `24` only in `unknown`), while **217 (49.0%) were never asked**. Distribution of distinct dated cycles across the 226 asked sub-topics: **7/7 cycles:** 2 | **6/7:** 13 | **5/7:** 15 | **4/7:** 23 | **3/7:** 36 | **2/7:** 44 | **1/7:** 69 | **0/7 (unknown only):** 24. Just **53 sub-topics (12% of the syllabus)** that appeared in 4+ cycles account for the core recurring paper.

### The 40 Sub-Topics That Return Almost Every Cycle
Ranked by distinct dated cycles (out of 7), then dated rows, then total rows:

| Rank | Sub-topic | Title (Official Syllabus) | Dated Cycles (/7) | Dated Rows | Total Rows | Dominant Forms |
|---:|---|---|---:|---:|---:|---|
| 1 | `B2.4` | Payment of Cheques – Protection to Bankers’ /Customers’ | **7/7** (2023-06, 2023-12, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 34 | 38 | direct rule/fact (18), case (13), topic-only (3) |
| 2 | `C3.1` | Constitutional Validity of the Act | **7/7** (2023-06, 2023-12, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 18 | 20 | topic-only (16), direct rule/fact (4) |
| 3 | `D24.3` | Types of Mortgage | **6/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 33 | 35 | direct rule/fact (13), plain def (12), topic-only (7) |
| 4 | `C2.1` | Coverage and Definitions | **6/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 32 | 32 | direct rule/fact (13), topic-only (8), case (6) |
| 5 | `C6.1` | Enforcement of Security Interest | **6/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 26 | 27 | case (13), direct rule/fact (9), order/waterfall (2) |
| 6 | `C1.1` | Coverage and Definitions | **6/7** (2023-06, 2023-12, 2024-12, 2025-12, 2026-06, 2026-12) | 25 | 25 | direct rule/fact (12), topic-only (12), stmts 1-2-3-4 (1) |
| 7 | `C16.5` | Corporate Insolvency Resolution Process (CIRP) | **6/7** (2023-06, 2023-12, 2024-12, 2025-06, 2026-06, 2026-12) | 23 | 24 | direct rule/fact (12), case (8), topic-only (3) |
| 8 | `D2.1` | Rights of Indemnity Holder | **6/7** (2023-06, 2023-12, 2024-12, 2025-06, 2025-12, 2026-06) | 20 | 22 | direct rule/fact (11), topic-only (7), stmts 1-2-3-4 (3) |
| 9 | `B3.2` | Regulation and Management of Foreign Exchange | **6/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 20 | 21 | direct rule/fact (10), topic-only (5), case (5) |
| 10 | `D1.2` | Key Components to Form a Contract Essentials of a Valid Contract | **6/7** (2023-06, 2023-12, 2024-12, 2025-06, 2025-12, 2026-06) | 17 | 18 | direct rule/fact (14), case (3), plain def (1) |
| 11 | `A5.8` | Differentiated Banks | **6/7** (2023-12, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 16 | 17 | topic-only (10), case (4), direct rule/fact (3) |
| 12 | `D4.1` | Meaning of Bailment | **6/7** (2023-06, 2023-12, 2024-12, 2025-06, 2025-12, 2026-06) | 14 | 14 | topic-only (7), direct rule/fact (5), plain def (2) |
| 13 | `B4.1` | Definitions | **6/7** (2023-12, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 12 | 13 | direct rule/fact (7), topic-only (3), case (1) |
| 14 | `B2.1` | Negotiable Instruments | **6/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 11 | 13 | direct rule/fact (9), topic-only (2), case (1) |
| 15 | `D5.1` | Ingredients of Pledge | **6/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 7 | 9 | direct rule/fact (4), topic-only (3), plain def (2) |
| 16 | `D24.2` | Mortgage of Immoveable Property | **5/7** (2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 23 | 23 | topic-only (14), case (6), direct rule/fact (2) |
| 17 | `B2.2` | Types and Characteristics | **5/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06) | 19 | 20 | direct rule/fact (9), plain def (8), topic-only (2) |
| 18 | `D3.1` | Parties to the Contract | **5/7** (2023-06, 2023-12, 2024-12, 2025-12, 2026-06) | 19 | 19 | direct rule/fact (8), case (6), plain def (2) |
| 19 | `A6.4` | Revised Scale Based Regulatory Structure | **5/7** (2023-06, 2023-12, 2024-12, 2026-06, 2026-12) | 18 | 21 | case (7), topic-only (7), direct rule/fact (4) |
| 20 | `C12.1` | Establishment of Tribunal | **5/7** (2023-06, 2024-12, 2025-06, 2026-06, 2026-12) | 17 | 18 | topic-only (9), direct rule/fact (9) |
| 21 | `A2.1` | Licensing of Banking Companies including RBI Licencing Policy for Universal Banks and Small Finance Banks/Branch Licensing | **5/7** (2023-06, 2024-12, 2025-06, 2026-06, 2026-12) | 16 | 21 | direct rule/fact (14), topic-only (2), stmts 1-2-3-4 (2) |
| 22 | `C5.1` | Registration of Asset Reconstruction Company | **5/7** (2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 16 | 17 | direct rule/fact (10), topic-only (5), case (1) |
| 23 | `B3.5` | Penalties, Adjudication and Appeals | **5/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-12) | 15 | 16 | direct rule/fact (14), topic-only (1), sum (1) |
| 24 | `D10.1` | Meaning and Definition of Partnership | **5/7** (2023-06, 2023-12, 2024-12, 2025-12, 2026-12) | 14 | 14 | topic-only (5), case (5), direct rule/fact (4) |
| 25 | `C18.1` | Organization of Lok Adalats | **5/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-06) | 12 | 12 | topic-only (8), direct rule/fact (4) |
| 26 | `A5.2` | Regional Rural Banks | **5/7** (2023-06, 2024-12, 2025-06, 2025-12, 2026-12) | 11 | 15 | direct rule/fact (9), stmts 1-2-3-4 (3), topic-only (2) |
| 27 | `C20.5` | Certain Important Provisions in Schedule to the Limitation Act | **5/7** (2023-06, 2023-12, 2025-06, 2026-06, 2026-12) | 11 | 14 | direct rule/fact (11), topic-only (1), plain def (1) |
| 28 | `A1.4` | Banking Regulation Act, 1949 | **5/7** (2024-12, 2025-06, 2025-12, 2026-06, 2026-12) | 10 | 13 | direct rule/fact (6), topic-only (4), which-is-NOT (1) |
| 29 | `B3.1` | Meaning of Certain Important Terms Used in FEMA | **5/7** (2023-06, 2023-12, 2024-12, 2025-06, 2026-12) | 10 | 11 | topic-only (6), direct rule/fact (3), which-is-NOT (1) |
| 30 | `D1.1` | Meaning of Contract | **5/7** (2023-06, 2023-12, 2024-12, 2025-12, 2026-06) | 8 | 8 | topic-only (4), direct rule/fact (4) |
| 31 | `D22.1` | Minimum Number of Directors | **4/7** (2024-12, 2025-06, 2025-12, 2026-06) | 28 | 30 | direct rule/fact (26), plain def (2), stmts 1-2-3-4 (2) |
| 32 | `A2.2` | Paid-up Capital and Reserves | **4/7** (2024-12, 2025-06, 2025-12, 2026-06) | 22 | 27 | direct rule/fact (14), sum (7), plain def (3) |
| 33 | `D17.3` | Classifications of Companies on the basis of Public Interest | **4/7** (2024-12, 2025-06, 2025-12, 2026-06) | 20 | 22 | direct rule/fact (10), plain def (7), topic-only (4) |
| 34 | `A4.1` | Annual Accounts and Balance Sheet | **4/7** (2023-06, 2024-12, 2025-12, 2026-06) | 18 | 19 | direct rule/fact (15), topic-only (2), stmts 1-2-3-4 (1) |
| 35 | `C12.3` | Qualification for Appointment as Presiding Officer and Term of Office | **4/7** (2023-06, 2024-12, 2025-12, 2026-06) | 15 | 15 | direct rule/fact (12), topic-only (2), stmts 1-2-3-4 (1) |
| 36 | `A3.2` | Acceptance of Deposits | **4/7** (2023-06, 2024-12, 2025-12, 2026-12) | 13 | 16 | direct rule/fact (9), case (3), stmts 1-2-3-4 (2) |
| 37 | `C21.1` | Income Tax | **4/7** (2025-06, 2025-12, 2026-06, 2026-12) | 13 | 14 | direct rule/fact (5), topic-only (3), sum (3) |
| 38 | `B1.1` | Offence of Money Laundering | **4/7** (2023-06, 2023-12, 2024-12, 2025-12) | 11 | 11 | topic-only (5), direct rule/fact (4), case (2) |
| 39 | `B7.2` | Procedure for Registration of Charge | **4/7** (2024-12, 2025-12, 2026-06, 2026-12) | 10 | 10 | direct rule/fact (9), stmts 1-2-3-4 (1) |
| 40 | `C20.2` | Limitation and Its Computation | **4/7** (2024-12, 2025-06, 2026-06, 2026-12) | 10 | 10 | topic-only (5), direct rule/fact (5) |

*(Notable rapid riser inside the Top 40: `C21.1 Income Tax` appeared in **4 consecutive recent cycles** — `2025-06`, `2025-12`, `2026-06`, `2026-12` — after zero mentions in 2023–2024, evolving into full senior-citizen tax numericals in 2026.)*

### Sub-Topics Never Asked (217 of 443 Official Sub-Topics)
Only **1 of 63 units** was 100% unasked (`D15 Effect of Non-Registration`), but **217 sub-topics** have zero recall rows across all 1,425 entries. *(Caveat: recall datasets under-report niche one-off questions, so "never asked" means zero appearances in 1,425 recalled items, not a guarantee IIBF will never touch them.)*

### Module A — 23 of 68 sub-topics never asked
- **A1 Legal Framework of Regulation of Banks** (1/8 unasked): `A1.5` Reserve Bank as a Central Bank and Regulator of Non-Banking Financial Institutions/Banks
- **A2 Control over Organisation of Banks** (3/11 unasked): `A2.7` Appointment of Additional Directors; `A2.8` Restrictions on Employment; `A2.11` Directors and Corporate Governance
- **A3 Regulation of Banking Business** (1/10 unasked): `A3.6` Regulation of Payment Systems
- **A4 Returns, Inspection, Winding Up, Mergers & Acquisitions** (4/11 unasked): `A4.4` Preservation of Records and Return of Paid Instruments; `A4.5` Special Audit; `A4.7` Board for Financial Supervision; `A4.8` Acquisition of Undertakings
- **A5 Public Sector Banks, Private Sector Banks, Regional Rural Banks, Differentiated Banks and Co-operative Banks, Local Area Banks** (5/9 unasked): `A5.1` State Bank of India; `A5.3` Other Public Sector Banks; `A5.4` Application of Banking Regulation Act to Public Sector Banks; `A5.5` Disinvestment of Shares by Government; `A5.7` Private Sector Banks
- **A6 Non-Banking Financial Companies (NBFCs)** (4/11 unasked): `A6.2` Role of NBFC in promoting Inclusive Growth; `A6.8` Corporate Governance; `A6.9` Fair Practices Code for applicable NBFC; `A6.10` Bank Finance to NBFCs registered/not requiring registration with RBI
- **A7 Financial Sector Legislative Reforms and Financial Stability and Development Council** (5/8 unasked): `A7.3` Reforms in Monetary Policy; `A7.4` Reforms in Financial Markets; `A7.5` Reforms in Forex Market; `A7.7` Function of the FSDC; `A7.8` Wings of FSDC
### Module B — 15 of 46 sub-topics never asked
- **B1 The Prevention of Money Laundering Act, 2002** (6/13 unasked): `B1.4` Financial Institutions and Intermediaries; `B1.6` Rules Framed; `B1.8` Information Contained in the Records; `B1.9` Procedure for Maintaining Information; `B1.11` Verification of Records of the Identity of Clients; `B1.13` Some Cases pertaining to the Act
- **B2 Negotiable Instruments Act, 1881** (1/7 unasked): `B2.6` Where Alteration is not apparent
- **B3 Foreign Exchange Management Act, 1999** (2/7 unasked): `B3.4` Contravention; `B3.6` Directorate of Enforcement
- **B4 Payment & Settlement Systems Act, 2007** (2/5 unasked): `B4.2` Designated Authority/Authorization; `B4.5` Power of RBI to make regulations
- **B5 Law Relating to Securities and Modes of Charge – I** (2/3 unasked): `B5.2` Document of Title to Immoveable Property – Meaning; `B5.3` Copy of Document of Title to Immoveable Property Where Acceptable
- **B7 Creation/Registration and Satisfaction of Charges** (2/5 unasked): `B7.3` Effect of Registration of Charges; `B7.4` Effect of Non- registration of Charges
### Module C — 88 of 168 sub-topics never asked
- **C1 Reserve Bank – Integrated Ombudsman Scheme, 2021** (1/6 unasked): `C1.6` Suspension of the Scheme
- **C2 The Micro, Small and Medium Enterprises Development Act, 2006** (4/9 unasked): `C2.3` National Board for Micro; `C2.4` Small and Medium Enterprises (NBMSME)/Advisory Committee; `C2.6` Small and Medium Enterprises; `C2.9` Disclosures and Penalty for Contravention of the Provisions of the Statute
- **C4 Definitions Under SARFAESI Act, 2002** (21/27 unasked): `C4.1` Preamble; `C4.2` Appellate Tribunal; `C4.4` Bank; `C4.5` Board; `C4.7` Central Registry; `C4.8` Debt Recovery Tribunal; `C4.9` Default; `C4.10` Financial Assistance; `C4.12` Financial Institution; `C4.13` Hypothecation; `C4.15` Originator; `C4.16` Obligor; `C4.17` Property; `C4.18` Qualified Institutional Buyer; `C4.19` Scheme; `C4.20` Securitization; `C4.21` Security Agreement; `C4.22` Secured Asset; `C4.23` Secured Creditor; `C4.24` Secured Debt; `C4.25` Security Interest
- **C5 Regulation of Securitisation and Reconstruction of Financial Assets of Banks and Financial Institutions** (5/10 unasked): `C5.3` Acquisition of Rights of Interest in Financial Assets; `C5.4` Notices to Obligor and Discharge of Obligation of Such Obligor; `C5.6` Exemption from Registration of Security Receipt; `C5.8` Other Functions of the Securitization Company or Reconstruction Company; `C5.10` Powers Available with RBI
- **C6 Enforcement of Security Interest** (4/7 unasked): `C6.2` Chief Metropolitan Magistrate or District Magistrate’s Assistance for Taking Possession of Secured Asset; `C6.3` Manner and Effect of Takeover of Management; `C6.4` No Compensation to Directors for Loss of Office; `C6.7` Right of the Borrower for Compensation and Costs
- **C7 Central Registry** (7/10 unasked): `C7.3` Register of Securitization; `C7.4` Reconstruction and Security Interest Transactions; `C7.6` Reconstruction and Creation of Security Interest; `C7.7` Modification of Security Interest Registered; `C7.8` Satisfaction of Security Interest; `C7.9` Right to Inspect Particulars of Securitization; `C7.10` Reconstruction of Security Interest Transactions
- **C8 Offences and Penalties** (3/5 unasked): `C8.2` Penalties for Non-compliance of Directions of Reserve Bank of India; `C8.3` Offences; `C8.5` Power of Adjudicating Authority to Impose Penalty/Appeals against Penalty and Adjudicating Appellate Authority
- **C9 Miscellaneous Provisions** (8/9 unasked): `C9.2` Exemption of Certain Classes of Banks /Financial Institutions; `C9.3` Protection of Action Taken in Good Faith; `C9.4` Offences by Companies; `C9.5` Civil Court not to have Jurisdiction; `C9.6` Overriding Effect on Other Laws; `C9.7` Limitation; `C9.8` Power of the Central Government to Make Rules; `C9.9` Amendments to Certain Other Enactments
- **C10 Registration of Security Interest by Secured Creditors and Other Creditors/ Rectification by Central Government in Some Cases** (3/4 unasked): `C10.1` Registration by Secured Creditors and Other Creditors; `C10.2` Rectification by Central Government in Matters of Registration; `C10.3` Effect of the Registration of Transactions
- **C11 The Recovery of Debts and Bankruptcy Act, 1993** (2/4 unasked): `C11.1` Constitutional Validity of the Act; `C11.2` Extent
- **C12 Establishment of Tribunal and Appellate Tribunal** (3/8 unasked): `C12.2` Composition of Tribunal; `C12.4` Staff of Tribunal; `C12.8` Finality of Orders Constituting Tribunal or an Appellate Tribunal
- **C13 Jurisdiction, Powers & Authority of Tribunals** (2/3 unasked): `C13.2` Powers and Authority of Tribunals; `C13.3` Bar of Jurisdiction of Civil Courts
- **C14 Procedure of Tribunals** (1/5 unasked): `C14.5` Limitation
- **C15 Recovery of Debts Determined by Tribunal and Miscellaneous Provisions** (10/13 unasked): `C15.2` Validity of Recovery Certificate and Amendment Thereof; `C15.3` Stay and Amendment for Recovery Proceeding and Certificate; `C15.4` Other Modes of Recovery; `C15.5` Application of Certain Provisions of the Income Tax Act; `C15.8` Power of Tribunal to Issue Certificate of Recovery in Case of Decree or Order; `C15.9` Chairperson; `C15.10` Presiding Officer and Staff of Appellate Tribunal and Tribunal Public Servants; `C15.11` Protection of Action Taken in Good Faith; `C15.12` Overriding Effect of the Act; `C15.13` Powers to Make Rule
- **C16 Introduction to the Insolvency and Bankruptcy Code, 2016** (5/17 unasked): `C16.7` Suspension of Initiation of CIRP; `C16.8` Persons not Entitled to Make Application; `C16.11` Appointment/Tenure of the Interim Resolution Professional; `C16.16` Fast Track Insolvency Resolution Process; `C16.17` Voluntary Liquidation of Corporate Person
- **C17 The Bankers’ Books Evidence Act, 1891** (3/6 unasked): `C17.2` Conditions in the Printout; `C17.4` Case in which Officer of Bank not Compellable to Produce Books; `C17.6` Costs of Application
- **C18 The Legal Services Authorities Act, 1987: Lok Adalats** (1/5 unasked): `C18.4` Disposal of Cases by Lok Adalats
- **C19 The Consumer Protection Act, 2019** (3/11 unasked): `C19.2` Unfair Contract and Unfair Trade Practice; `C19.9` Food and Public Distribution (Department of Consumer Affairs) Notification dated 30th December, 2021; `C19.11` Consumer Mediation Cell
- **C21 Tax Laws** (2/3 unasked): `C21.2` Commodity Transaction Tax; `C21.3` Goods and Services Tax
### Module D — 91 of 161 sub-topics never asked
- **D1 Meaning and Essentials of a Contract** (1/3 unasked): `D1.3` Contract Act and Banking
- **D2 Contracts of Indemnity** (1/3 unasked): `D2.3` Enforceability of Contract of Indemnity
- **D3 Contracts of Guarantee** (13/16 unasked): `D3.2` Basic Principles of Contract to be complied; `D3.3` Consideration; `D3.5` Continuing Guarantee; `D3.6` Death of Surety; `D3.7` Variance in Terms of the Contract; `D3.8` Discharge of Principal Debtor; `D3.9` Forbearance to Sue; `D3.10` Release of One Co-surety does not Discharge Other; `D3.11` Surety can Claim His Dues from the Principal Debtor; `D3.12` Security; `D3.13` Misrepresentation made by the Creditor; `D3.14` Implied Promise by the Principal Debtor to Indemnify the Surety; `D3.15` Co-sureties for the Same Debt
- **D4 Contract of Bailment** (3/7 unasked): `D4.3` Bailor Bound to Disclose to the Bailee; `D4.4` Bailee to take care of Goods; `D4.6` Duties of the Bailee with regard to Goods
- **D5 Contract of Pledge** (2/4 unasked): `D5.3` Pledge by Way of Hypothecation; `D5.4` Pledge by Pledgee
- **D6 Contract of Agency** (2/6 unasked): `D6.3` Essential Characteristics of a Contract of Agency; `D6.4` Rules of Agency
- **D7 Meaning and Essentials of a Contract of Sale** (3/5 unasked): `D7.3` Features of Contract of Sale of Goods; `D7.4` Sale and Agreement to Sell; `D7.5` Distinction between a Sale and an Agreement to Sell
- **D10 Definition, Meaning and Nature of a Partnership** (1/4 unasked): `D10.3` Types of Partnership
- **D11 Relations of Partners to One Another** (5/8 unasked): `D11.3` Determination of Rights and Duties of Partners by Contract between the Partners; `D11.4` The Conduct of the Business; `D11.6` The Property of the Firm; `D11.7` Profits Earned by Partners; `D11.8` Rights and Duties of Partners
- **D12 Relations of Partners to Third Parties** (7/10 unasked): `D12.2` Implied Authority of Partner as Agent of the Firm; `D12.3` Extension and Restriction of Partner’s Implied Authority; `D12.4` Partner’s Authority in an Emergency; `D12.5` Mode of Action to Bind Firm; `D12.7` Liability of the Firm for Wrongful Acts of a Partner; `D12.8` Liability of Firm for Misapplication by Partners; `D12.10` Rights of Transferee of a Partner’s Interest
- **D13 Minor Admitted to the Benefit of a Partnership** (1/4 unasked): `D13.3` Retirement of a Partner
- **D14 Dissolution of a Firm** (5/6 unasked): `D14.2` Dissolution by Agreement; `D14.3` Compulsory Dissolution; `D14.4` Dissolution on the Happening of Certain Contingencies; `D14.5` Dissolution by the Court; `D14.6` Liability for Acts of Partners Done after Dissolution
- **D15 Effect of Non-Registration** *(100% UNASKED UNIT)*: `D15.1` Registration
- **D17 Types of Companies** (3/4 unasked): `D17.1` Classifications of Companies on the basis of mode of Incorporation; `D17.2` Classifications of Companies on the basis of Liability; `D17.4` Holding and Subsidiary Companies
- **D18 Memorandum of Association and Articles of Association** (2/4 unasked): `D18.3` Effect of Memorandum and Articles; `D18.4` Distinction between the Memorandum of Association and Articles of Association
- **D19 Doctrines of Ultra Vires/ Constructive Notice/ Indoor Management** (3/5 unasked): `D19.2` Effects of Ultra Vires Transaction; `D19.3` Constructive Notice of Memorandum of Association and Articles of Association; `D19.4` Effect of the Doctrine of Constructive Notice
- **D20 Membership of Company** (6/7 unasked): `D20.1` Who is a Member of a Company? Various Modes of Becoming Member of a Company; `D20.3` Cessation of Membership in a Company; `D20.4` Register of Members; `D20.5` Place of Keeping and Inspection of Register of Members; `D20.6` Rights and Duties (Liabilities) of Members of a Company; `D20.7` Rights of Members
- **D21 Prospectus** (1/2 unasked): `D21.2` Mis-statements in a Prospectus and Remedies
- **D22 Directors** (16/18 unasked): `D22.3` Ascertainment of Directors Retiring by Rotation and Filing of Vacancies; `D22.4` Right of Persons other than Retiring Directors to stand for Directorship; `D22.5` Additional Directors; `D22.6` Filling of Casual Vacancies among Directors; `D22.7` Consent to the Company; `D22.8` Consent to be filed with Registrar of Companies; `D22.9` Whole-time Director; `D22.10` Qualification Shares; `D22.11` Maximum Number of Directorships; `D22.12` Vacation of Office by Directors; `D22.13` Certain Powers can be exercised only at Meetings of the Board; `D22.14` Restrictions on Powers of Board; `D22.15` Loan to Director; `D22.16` Contracts in which Directors are Interested; `D22.17` Alternate Director; `D22.18` Compensation for Loss of Office
- **D23 Limited Liability Partnership Act, 2008** (3/7 unasked): `D23.5` Incorporation of a Limited Liability Partnership; `D23.6` Partners and their Relations; `D23.7` Conversion
- **D24 Transfer of Property Act, 1882** (3/7 unasked): `D24.4` Sale without Court Intervention; `D24.5` Enforcement of Mortgages through Court; `D24.6` Leases of Immoveable Property
- **D26 Right to Information and Obligations of Public Authorities** (1/6 unasked): `D26.5` Orders in Appeal
- **D27 Information Technology Act, 2000** (2/9 unasked): `D27.3` Certifying Authorities; `D27.7` Investigation
- **D28 Prevention of Corruption Act, 1988** (6/7 unasked): `D28.1` Definitions; `D28.2` Special Judges; `D28.4` Fixing of Fine; `D28.5` Persons authorized to investigate; `D28.6` Powers to inspect ‘Bankers Books’; `D28.7` Appeal and Revision

---

## 3. Examiner Trap Catalog (Pairs Mixed Up in Real Questions)

Every trap pair below is extracted directly from real recall rows in the 1,425-row corpus.

### A. Numbers, Time Limits & Threshold Traps
| Confused Pair (Correct vs Examiner Decoy) | Proof Row(s) |
|---|---|
| **RTI First Appeal:** `30 days` (Sec 19(1)) vs decoy **`60 days`** (and Second Appeal `90 days`, Info `30 days`) | `[2025-12] D26.4` (`first appeal within 60 days, second appeal within 90 days, information within 30 days`) |
| **DRT → DRAT Appeal Limit:** `30 days` (RDB Act Sec 20 & SARFAESI Sec 18) vs decoy **`45 days`** (`45 days` is Borrower → DRT u/s 17 SARFAESI!) | `[2025-12] C14.2` (`appeal to DRAT within 45 days, 50% debt deposit required`) |
| **Commercial Paper Maturity:** `7 days to 1 year` vs decoy **`7 days to 3 years`** | `[2025-12] A3.8` (`Rs 5 lakh multiples, 7 days to 3 years maturity, Rs 100 crore minimum tangible net worth`) |
| **Private Bank MD & CEO Max Age:** `70 years` (RBI Governance Circular) vs decoy **`65 years`** (and Promoter MD tenure `12 yrs` vs Non-promoter `15 yrs`) | `[2025-12] A2.9` (`RBI sets max age 65 for MD/CEO`); `[unknown] A2.6` (`10, 12, 15 years`) |
| **IBC CoC Voting Thresholds:** `66%` for extension, resolution plan, AND liquidation (post-2018) vs decoy **`75%` for liquidation** & **`51%` for CIRP initiation** | `[2025-12] C16.12` (`66% CoC vote for extension, 75% vote for liquidation, 66% resolution plan, 51% CIRP initiation`) |
| **SARFAESI DRAT Pre-deposit:** `50%` reducible to **`not less than 25%`** (Sec 18(1) Proviso) vs decoy **`no deposit required`** | `[2025-12] C6.6` (`requires 50% debt deposit, reducible to not less than 25%... requires no deposit`) |
| **NI Act Sec 143A / 148 Timelines:** `60 days` (+30 extendable) and `max 20%` interim compensation / `min 20%` appeal deposit vs decoys **`30 days` / `45 days`** | `[unknown] B2.4` (`Section 143/148A; 30 days; 45 days; 20% deposit`) |
| **Companies Act Min Directors:** Public = **`3`**, Private = **`2`**, OPC = **`1`**, Max = **`15`** (SR for >15) vs decoy Public = **`5`** | `[2025-12] D22.1` (`minimum 3 directors, maximum 15... minimum 5 directors`) |
| **DRT Debt Threshold:** **`Rs 20 lakh`** (since Sep 2018) vs old `Rs 10 lakh` / decoy `Rs 1 crore` (IBC threshold!) | `[2025-06] C11.4` (`Rs. 20 lacs`); `[unknown] C11.4` (`Rs. 1 crore option`) |
| **SARFAESI Debt Floor:** **Above `Rs 1 lakh`** (Sec 31(h)) and **>20% of principal + interest remaining** (Sec 31(j)) | `[2023-06] C9.1` (`above Rs. 1 lakh`) |
| **RB-IOS Compensation Caps:** **`Rs 1 lakh`** for mental agony/harassment vs **`Rs 20 lakh`** (old RB-IOS 2021) / **`Rs 30 lakh`** (2026) consequential loss | `[unknown] C1.5` (`options: Rs. 1 lakh; Rs. 2 lakh; Rs. 3 lakh; Rs. 5 lakh`) |
| **RRB Shareholding Split:** Central Govt **`50%`** : State Govt **`15%`** : Sponsor Bank **`35%`** (swapping 35% and 50%!) | `[2025-12] A5.2` (`35%/50%/15% paid-up share capital split`) |
| **FEMA Quantifiable vs Non-quantifiable Penalty (Sec 13):** Up to **`3x` sum involved** (quantifiable) vs up to **`Rs 2 lakh`** (non-quantifiable, + `Rs 5,000/day` continuing) | `[2025-12] B3.5` (`Rs.10,000; Rs.1,00,000; Rs.5,00,000; Rs.2,00,000`); `[unknown] B3.5` (`twice` vs `thrice`) |
| **Local Area Bank (LAB) Min Capital:** **`Rs 5 crore`** (and max `3 contiguous districts`) vs decoy **`Rs 25 crore`** | `[unknown] A5.9` (`Rs. 25 crore capital stated in option` vs `Rs. 5 crore paid-up capital`) |
| **DEAF Unclaimed Deposit Transfer:** **`10 years`** of inactivity → RBI DEAF (still claimable via bank anytime!) vs decoy **forfeited after 10 years** | `[2025-12] A3.2` (`12 years; 10 years; forfeited after 10 years`) |

### B. Sections, Schedules & Statutes Mixed Up
| Confused Pair | Proof Row(s) |
|---|---|
| **CERSAI Governing Act:** **`SARFAESI Act, 2002`** (Ch. IV) vs decoy **`Companies Act, 2013`** (which governs RoC charge registration u/s 77!) | `[2025-12] C7.1` (`governed by Companies Act 2013, governed by SARFAESI Act 2002`) |
| **TPA Mortgage Sections:** `Sec 58` (definition), `Sec 59` (registration >= Rs 100), `Sec 60` (right of redemption) vs fake decoy **`Sec 61 abolishes mortgage rights`** (Sec 61 is right to redeem separately/simultaneously!) | `[2025-12] D24.2` (`Sec 58... Sec 60... Sec 61 abolishes mortgage rights... Sec 59`) |
| **NI Act 2018 Sections:** **`Sec 143A` & `Sec 148`** vs mangled decoy **`Sec 143 / 148A`** | `[unknown] B2.4` (`Section 143/148A; Section 138`) |
| **RBI Act Sec 3 vs Chapter IIIF:** **`Sec 3`** (establishment/incorporation of RBI) vs **`Sec 45ZB–45ZO`** (Monetary Policy Committee) | `[unknown] A1.3` (`Section 3 RBI Act` vs MPC) |
| **Local Area Bank Governing Act:** **`Companies Act` + `BR Act Sec 22`** vs decoy **`NABARD Act, 1981`** | `[unknown] A5.9` (`NABARD Act 1981 option`) |
| **Bank Founding Statutes:** SBI Act 1955 / Nationalisation Acts 1970 & 1980 / RRB Act 1976 vs **repealed `SBI (Subsidiary Banks) Act, 1959`** (repealed 2018) | `[unknown] A1.2` (`Which pairing of bank category with its founding legislation is incorrect?`) |
| **BR Act Sec 5(b) vs RBI Act 1934:** Printing `"Section 5(b) of RBI Act 1934"` instead of **`BR Act, 1949`** | `[unknown] A1.1` (`Section 5(b) (text mistakenly prints 1934)`) |

### C. "Who Decides?" — Regulator, Appointing & Appellate Authority Traps
| Confused Pair (Correct Authority vs Decoy) | Proof Row(s) |
|---|---|
| **DEAF Manager:** **`RBI`** (Sec 26A BR Act) vs decoy **`SEBI`** | `[2025-12] A3.2` (`SEBI manages DEAF` vs `RBI manages DEAF`) |
| **DRT Presiding Officer Appointer:** **`Central Government`** vs decoy **`RBI`** | `[2025-12] C12.3` (`Central Govt appoints... RBI appoints`) |
| **DRAT Appeal Chain:** DRT → DRAT → **High Court (writ Art. 226/227)** (NO direct statutory appeal from DRAT to Supreme Court!) vs decoy **`direct appeal from DRAT to Supreme Court`** | `[2025-12] C14.2` (`direct appeal from DRAT to Supreme Court`) |
| **Bank vs ARC Dispute Resolution:** **`Arbitration & Conciliation Act, 1996`** (Sec 11 SARFAESI) vs decoys **`SEBI`** / **`Supreme Court directly`** | `[2025-12] C5.9` (`SEBI issues dispute resolution guidelines... Supreme Court directly settles`) |
| **Income Tax Penalty Appeal:** CIT(A) → **`ITAT`** → **`High Court`** (substantial question of law) vs decoys **`DRAT`** / **`CBDT`** | `[2025-12] C21.1` (`appeal lies to ITAT... CBDT issues circulars... DRAT is the appellate authority`) |
| **Lok Adalat Award Appeal:** **`NO appeal lies`** (final & binding like civil court decree, Sec 21(2) LSA Act) vs decoy **`appeal lies to DRAT`** | `[2025-12] C18.5` (`no appeal lies... appeal lies to DRAT`) |
| **Recovery Officer Powers (RDB Act):** **Executes DRT Recovery Certificates only** vs decoy **`can independently adjudicate disputes`** | `[2025-12] C15.1` (`executes DRT orders... can independently adjudicate disputes`) |
| **SARFAESI Possession (Sec 13(4)):** **Direct bank action without civil court intervention** (appeal to DRT u/s 17) vs decoy **`mandatory civil court order`** | `[2025-12] C6.1` (`60-day notice without court approval... mandatory civil court order`) |
| **Co-operative Bank Regulation:** **Dual control** (RBI banking u/s 56 BR Act + State RCS incorporation/management) vs decoy **`State Govt has no control`** / **`RBI solely regulates all aspects`** | `[2025-12] A1.6` (`RBI solely regulating all bank business... State Govt having no control over cooperative banks`) |
| **NRI Partner / Capital in LLP:** **FEMA automatic route (where permitted) + MCA filing** vs decoy **`mandatory RBI approval for every NRI appointment/contribution`** | `[2025-12] B3.2` & `[2025-12] D23.3` (`mandatory RBI approval for every NRI LLP contribution/appointment`) |
| **MSME Delayed Payment Interim Relief:** **MSEFC** (Sec 18 MSMED Act) vs decoy **`RBI decides interim compensation`** | `[2025-12] C2.7` (`RBI decides interim compensation`) |
| **Cheque Drawee (Sec 6 NI Act):** **Always a specified banker** vs decoy **`drawee is always RBI`** | `[2025-12] B2.2` (`drawee is always RBI`) |
| **SARFAESI Sec 30 Criminal Complaint:** **Officer authorised by Central Registry or RBI** (NOT borrower or private party) | `[unknown] C8.4` (`complaint filed before a Metropolitan Magistrate u/s 30: identify who filed`) |

### D. Old Law vs New Law Traps (Critical for 31 Dec 2026 Cutoff)
| Old Rule (Textbook / Decoy) | Current Law (in force on 31 Dec 2026) | Proof Row(s) |
|---|---|---|
| **OPC mandatory conversion** if paid-up capital > Rs 50 lakh or turnover > Rs 2 crore | **ABOLISHED w.e.f. 1 Apr 2021** (Companies (Incorporation) 2nd Amendment Rules, 2021); voluntary conversion allowed anytime | `[2025-12] D17.3` (2 recalls still testing the Rs 50L / Rs 2Cr trap!) |
| **MSME 2020 thresholds** (Micro 1/5, Small 10/50, Medium 50/250 cr) | **Revised w.e.f. 1 Apr 2025** (Micro **2.5/10 cr**, Small **25/100 cr**, Medium **125/500 cr**) | `[2025-12] C2.1`, `[2026-12] C2.1` |
| **Bank Deposit Nominations:** Max 1 nominee (old BR Act Sec 45ZA) | **Up to 4 nominees** (simultaneous or successive) under **Banking Laws (Amendment) Act, 2025** | `[2026-12] A3.3` (`Maximum number of nominations permitted for a bank account/deposit`) |
| **ARC Minimum NOF:** Rs 2 cr (bare Act Sec 3(1)(b)) / Rs 100 cr (2017) | **Rs 300 crore** (RBI Oct 2022 Master Direction; glide path completed 31 Mar 2026) | `[2025-12] C5.1`, `[unknown] C5.1` |
| **IBC CoC Voting:** 75% (original 2016 Code) | **66%** for major decisions, **51%** for routine decisions (2018 Amendment) | `[2025-12] C16.12` |
| **RTI Sec 8(1)(j):** Conditional personal info exemption (public interest override) | **Blanket personal information exemption** w.e.f. 13 Nov 2025 (DPDP Act 2023 Sec 44(3), G.S.R. 843(E)) | High-risk next-paper trap alongside `[2025-12] D26.4` |
| **Income Tax New Regime Rebate (Sec 87A):** Rs 7 lakh (FY 2023–25) | **Rs 12 lakh** (plus Rs 75,000 standard deduction for salaried/pensioners = Rs 12.75 lakh effective zero tax, Finance Act 2025) | `[2026-06] C21.1` (62/63-yr pensioner with Rs 12 lakh income!) |
| **Small Company Thresholds (Sec 2(85)):** Rs 4 cr / Rs 40 cr (2022) | **Rs 10 cr paid-up capital / Rs 100 cr turnover** w.e.f. 1 Dec 2025 (G.S.R. 880(E)) | `[2025-12]` / `[2026-06] D17.3` |

### E. Near-Equal Terms & Scope-Limitation Traps
| Confused Pair | Proof Row(s) |
|---|---|
| **Bailment vs Sale / Pledge:** Bailment transfers **possession only** (NOT ownership); **gratuitous bailment IS valid** without consideration; **bailor must disclose known defects** (gratuitous) vs all defects (for hire) | `[2025-12] D4.2` (2 recalls); `[2026-12] D5.2` |
| **Indemnity (Sec 124) vs Guarantee (Sec 126):** 2 parties, primary liability, promisor or third-party conduct vs 3 parties, secondary liability | `[2025-12] D2.1` (3 recalls) & `D3.1` |
| **SARFAESI "Borrower" (Sec 2(1)(f)):** **INCLUDES guarantor and mortgagor** (NOT excluded!) | `[2025-12] C4.6` (`excludes guarantor, includes mortgagor`) |
| **Equitable Mortgage vs Registered Mortgage Priority:** **Earlier-in-time prevails (Sec 48 TPA)** — an earlier valid equitable mortgage prevails over a later registered mortgage (unless fraud/gross neglect) | `[2025-12] B5.1`, `C10.4`, `D24.3` |
| **Bankers' Books Evidence Act Scope:** Applies to **ALL banks** (not only nationalised banks) AND **includes electronic/computer printouts** | `[2025-12] C17.1`, `C17.3` |
| **Consumer Protection Act 2019 Scope:** Covers **e-commerce & digital transactions** and all sectors (NOT only banking) | `[2025-12] C19.5` (2 recalls) |
| **Woman Director (Sec 149(1) Proviso):** Mandatory **ONLY for listed & prescribed public companies** (paid-up >= Rs 100 cr or turnover >= Rs 300 cr), NOT every private company! | `[2025-12] D22.1` (`mandatory woman director regardless of size`) |
| **Attempt to Bribe (PC Act):** **Attempt IS punishable** (Sec 15 PC Act: 2 to 5 years + fine), NOT unpunishable | `[2025-12] D28.3` (`attempt not punishable`) |
| **Actionable Claim Transfer (Sec 130 TPA):** Unsecured debts transferred by **signed written instrument**; **NO court approval** or registration required | `[2025-12] D24.7` (`requires court approval`) |
| **Limitation Act Sec 19 "Debt":** **EXCLUDES money payable under a court decree or order** | `[unknown] C20.4` |

---

## 4. Sums and Cases: Archetypes, Inputs Given, and Deliberate Omissions

### A. Numerical Sum Archetypes (7 Types Observed in Recalls)
| # | Sum Type & Proof Row(s) | Exact Inputs the Examiner Gives | What the Examiner Leaves Out on Purpose |
|---|---|---|---|
| 1 | **BR Act Sec 11 Minimum Capital by Geography** (`[unknown] A2.2`, `[2026-06] A2.2`) | HQ city (e.g., Lucknow), number & location of extra branches (2 UP districts outside Mumbai/Kolkata); sometimes base slabs (Rs 1L / 10K / 25K) | Whether Mumbai/Kolkata triggers the Rs 5L/10L jump, the overall statutory cap (Rs 5 lakh for single-state outside Mumbai/Kolkata), and whether the bank is Indian vs foreign (`Sec 11(2)` Rs 15L/20L + 20% annual profit). |
| 2 | **BR Act Sec 12(1) Authorised → Subscribed → Paid-up Capital** (`[2026-06] A2.2`, 7 recalls) | Authorised capital (or paid-up capital) of a banking company | The **4:2:1 statutory ratio** (`Subscribed >= 50% of Authorised`; `Paid-up >= 50% of Subscribed`, so `Paid-up >= 25% of Authorised`). |
| 3 | **Appropriation of Payments / Clayton's Rule (ICA Secs 59–61)** (`[2026-06] B6.1`, 3 recalls) | 3–5 loans with rupee amounts, marking some `time-barred`, some `demand loan`, some `due date present`, plus a lump-sum payment (e.g., Rs 25,000) | Which section applies (`Sec 59` debtor directs → must obey; `Sec 60` no direction → creditor may apply even to **time-barred** debt; `Sec 61` neither directs → chronological order including time-barred, or pro-rata if same date). |
| 4 | **Senior Citizen Income Tax Calculation** (`[2026-06] C21.1`, 4 recalls) | Age (`62` or `63` years = Senior Citizen, NOT Super Senior 80+), status (`pensioner`), annual income (`Rs 12 lakh`), regime (`old` or `new`) | Basic exemption limit (`Rs 3 lakh` old vs `Rs 4 lakh` new FY25-26), standard deduction (`Rs 50,000` old vs `Rs 75,000` new), `Sec 87A` rebate (`Rs 12 lakh` new regime = Rs 0 tax!), and `4%` Health & Education Cess. |
| 5 | **FEMA Sec 13 Quantifiable Penalty** (`[2026-12] B3.5`) | Amount remitted (`Rs 7,00,000`) and actual value of goods imported (`Rs 75,000`) | The `up to 3x` multiplier under `Sec 13(1)` AND that the contravention quantum is the **excess/unaccounted remittance** (`7,00,000 - 75,000 = Rs 6,25,000` → max penalty `3 x 6,25,000 = Rs 18,75,000`, NOT `3 x 7,00,000`). |
| 6 | **MSME Delayed Payment Compound Interest** (`[2026-12] C2.7`) | Invoice amount, delay period beyond 45 days (or agreed date), RBI Bank Rate (sometimes omitted!) | The `Sec 16` MSMED Act statutory rate: **compound interest with monthly rests at 3 times the RBI Bank Rate**. |
| 7 | **NBFC Single-Borrower Exposure Ceiling** (`[2026-06] A6.7`) | NBFC's Tier 1 Capital / Owned Fund (and layer: Middle/Upper) | RBI SBR exposure cap (**25% of Tier 1 capital** for single borrower in NBFC-UL/ML, +5% for infrastructure) — candidates confuse it with bank LEF (20% Tier 1). |

### B. Multi-Question Case Study Archetypes (Top Recurring Patterns)
| # | Case Archetype & Proof Rows | Typical Inputs Given | What Is Deliberately Omitted |
|---|---|---|---|
| 1 | **NI Act Cheque Payment / Collection / Dishonour** (`B2.4`, 13 cases across **7/7 cycles**; `B2.7`) | Drawer, payee, crossing type (general/special/A/c Payee), forged signature or stolen cheque, cheque bounce reason, dishonour date | Whether paying bank meets **payment in due course (Sec 10)**, whether **forged drawer signature strips ALL Sec 85 protection**, whether collecting bank acted **in good faith and without negligence (Sec 131)**, and Sec 138 timelines (`30d` notice, `15d` pay, `30d` complaint). |
| 2 | **SARFAESI Enforcement & Appeals** (`C6.1`, 13 cases across 5 cycles; `C6.6`, `C8.4`) | Loan default/NPA status, Sec 13(2) notice date, borrower objection, asset type (agricultural land / Rs 80k loan / pledge), DRT appeal | The **60-day** Sec 13(2) waiting period, **15-day** bank reply to borrower objection (Sec 13(3A)), **Sec 31 exclusions** (agri land, <=Rs 1L, <=20% remaining), **45-day** Sec 17 DRT appeal, **30-day** Sec 18 DRAT appeal + 50%/25% deposit. |
| 3 | **IBC CIRP, CoC Voting & Waterfall** (`C16.5`, 8 cases; `C16.12`, `C16.15`) | Default amount, initiation date, realised liquidation pool (e.g. Rs 100 cr), list of claimants (workmen, secured creditors, govt tax dues, unsecured, equity) | **Rs 1 crore** default floor, **180 + 90 (max 330) days** timeline, **66%** CoC supermajority, and **Sec 53 exact rank order** (IRP/liquidation costs → workmen 24m + secured pari passu → employees 12m → unsecured → govt dues + remaining secured → preference → equity). |
| 4 | **NBFC Scale-Based Regulation (SBR)** (`A6.4`, 7 cases across 4 cycles) | Asset size (e.g., Rs 1,200 cr), deposit-taking status, NBFC category (P2P / AA / CIC / HFC / IFC) | The **Rs 1,000 crore** Base→Middle Layer cutoff, automatic Middle Layer categories (deposit-taking, CIC, IFC, HFC, IDF), and Top-10 Upper Layer rule. |
| 5 | **MSME Classification, Udyam & Delayed Payment** (`C2.1` 6 cases; `C2.5`, `C2.8`) | Plant & machinery investment + annual turnover (sometimes with export turnover included!), payment delay >45 days | **Export turnover is EXCLUDED** from turnover calculation; **revised 1 Apr 2025 limits** (2.5/10, 25/100, 125/500 cr); **75% pre-deposit** to challenge MSEFC award (Sec 19). |
| 6 | **PMLA Suspicious Transaction / KYC** (`B1.3`, 5 cases across 4 cycles; `B1.1`) | Customer deposits Rs 5 cr cheque without source of funds / minor's account shows unusual high-value credits | Bank must file **STR promptly** (7-working-day limit removed Oct 2023) to **FIU-IND**, must **NOT tip off** the customer (Sec 12(2)), and must retain records **5 years** after transaction/account closure. |
| 7 | **RB-IOS Ombudsman & Compensation** (`C1.3`, 5 cases; `C1.5`) | Bank/UCB/NBFC type, complaint date, 30-day wait status, loss claimed + mental agony claimed | **Rs 50 cr** deposit threshold for non-scheduled UCBs, **30-day** bank reply window, **1-year** filing window, **Rs 1 lakh** mental agony cap, and **Executive Director, RBI** as Appellate Authority (`30 days`). |
| 8 | **Bank Governance: Dividend Payout & MD/CEO Tenure** (`A3.10`, `A2.6`, `A2.3`) | 3 years of CRAR & Net NPA (`8.7%, 9.2%, 9.3%`; NNPA `4.6%`), proposed dividend `45%`; or MD/CEO promoter status & cooling-off | **3-year CRAR >= 9%** gate (fails because FY1 was 8.7%!), **NNPA < 7%**, promoter MD **12-yr** cap, and **3-year cooling-off** bar on *any* advisory/group role. |
| 9 | **Contract of Guarantee, Bailment, Mortgage & Partnership/LLP** (`D3.1` 6 cases, `D24.2` 6 cases, `D10.1` 5 cases, `D1.2` 3 cases, `D10.4` 3 cases, `D23.1` 2 cases) | Facts on minor's loan (`Mohori Bibee`), surety discharge on variance (`Sec 133`), conditional sale default (`Sec 58(c)`), partner holding out (`Sec 28`), LLP designated partner vacancy (`Sec 9`) | Statutory exceptions: minor's contract is **void ab initio** (no restitution), **6-month** window for minor partner on majority (`Sec 30(5)`), **30-day** LLP designated partner vacancy fill window (`Sec 9` → all partners deemed designated if missed). |
| 10 | **Differentiated Banks & Unclaimed Deposits** (`A5.8` 4 cases, `A3.2` 3 cases) | Payments Bank / SFB product scenario (deposit Rs 2.5L? issue credit card? lend?) or 12-year dormant FD | Payments Bank **Rs 2 lakh** per-customer deposit cap, **no lending / no credit cards**, **75% SLR in G-Secs**; SFB **75% PSL** & **50% loans <= Rs 25 lakh**; DEAF **10-year** transfer is **not forfeiture**. |

---

## 5. The Next Paper: 10 High-Probability Forms a Definition-Learner Will Fail

Each question below reflects a confirmed 2025–2026 BRBL examiner pattern under rules in force on **31 December 2026**.

### Form 1 — Scenario-Wrapped 4-Statement MCQ with an Old-vs-New Law Trap (MSME + Export Exclusion)
**Question:** *A manufacturing enterprise has ₹22 crore investment in plant and machinery and ₹118 crore total annual turnover, of which ₹25 crore is export turnover. It files a delayed-payment claim before MSEFC. Which of the following statements are correct as on 31 December 2026?*
1. Its net turnover for MSME classification is ₹93 crore, so it qualifies as a **Small Enterprise**.
2. Under the revised MSME thresholds effective 1 April 2025, a Small Enterprise ceiling is ₹25 crore investment and ₹100 crore turnover.
3. If the buyer challenges the MSEFC award in court, the buyer must deposit at least 50% of the awarded amount.
4. Delayed-payment interest is payable at 3 times the RBI Bank Rate compounded with monthly rests.
- A) 1, 2 and 4 only  |  B) 1 and 2 only  |  C) 2, 3 and 4 only  |  D) 1, 2, 3 and 4

**Answer:** **A) 1, 2 and 4 only.** Export turnover is excluded (`118 - 25 = ₹93 cr <= ₹100 cr`; investment `₹22 cr <= ₹25 cr` → Small Enterprise under the 1 Apr 2025 limits). Statement 3 is false: Section 19 MSMED Act requires a **75%** pre-deposit (not 50% — the SARFAESI/DRAT decoy).

### Form 2 — Multi-Step Statutory Arithmetic Without Formula Given (BR Act Sec 12(1) 4:2:1 Rule)
**Question:** *A newly licensed private-sector banking company has an Authorised Capital of ₹1,200 crore. Under Section 12(1) of the Banking Regulation Act, 1949, what is the minimum Paid-up Capital it must hold (in ₹ crore)?* *(Typed / optionless or 4-option numerical)*

**Answer:** **₹300 crore.** Under Section 12(1)(i) BR Act, Subscribed Capital must be at least 50% of Authorised Capital (`50% of ₹1,200 cr = ₹600 cr`), and Paid-up Capital must be at least 50% of Subscribed Capital (`50% of ₹600 cr = ₹300 cr`).

### Form 3 — Clayton's Rule / ICA Sec 59–61 Appropriation Numerical with Time-Barred Debts
**Question:** *A borrower owes a bank four debts: Loan 1 ₹20,000 (due 1 Jan 2020, time-barred), Loan 2 ₹30,000 (due 1 Jan 2021, time-barred), Loan 3 ₹50,000 (due 1 Jan 2025), and Loan 4 ₹40,000 (due 1 Jan 2026). The borrower remits ₹45,000 without giving any instruction, and the bank also omits to make any appropriation. Under the Indian Contract Act, 1872, how much of the ₹45,000 is appropriated to Loan 2?*
- A) ₹0 (time-barred debts are skipped)  |  B) ₹25,000  |  C) ₹30,000  |  D) ₹15,000

**Answer:** **B) ₹25,000.** When neither debtor (Sec 59) nor creditor (Sec 60) appropriates, **Section 61** applies payment strictly in **chronological order of time, whether or not barred by limitation**: ₹20,000 fully discharges Loan 1 (2020), leaving **₹25,000** for Loan 2 (2021).

### Form 4 — Priority / Waterfall Ordering with a Numerical Pool (IBC Sec 53)
**Question:** *In liquidation under IBC 2016, a corporate debtor's assets realise ₹100 crore. Claims are: Liquidation & CIRP costs ₹10 cr; Workmen's dues (last 24 months) ₹30 cr; Secured creditors relinquishing security ₹60 cr; Employee dues (last 12 months) ₹15 cr; Central Government GST dues ₹20 cr. How much do the Secured Creditors receive under Section 53?*
- A) ₹60 crore  |  B) ₹54 crore  |  C) ₹90 crore  |  D) ₹45 crore

**Answer:** **A) ₹60 crore.** Tier 1 (`Sec 53(1)(a)`) pays CIRP & liquidation costs first (`₹10 cr`), leaving `₹90 cr`. Tier 2 (`Sec 53(1)(b)`) pays Workmen's dues (24m) `₹30 cr` and relinquishing Secured Creditors `₹60 cr` *pari passu*; total Tier 2 claims = `₹90 cr`, exactly covered by the remaining `₹90 cr` (so Secured Creditors get `₹60 cr`, Workmen `₹30 cr`, and Employees/GST get `₹0`). *(If realisation had been ₹70 cr, remaining ₹60 cr would split 2:1 = ₹40 cr Secured / ₹20 cr Workmen.)*

### Form 5 — FEMA Sec 13 Quantifiable Penalty Numerical (Excess Remittance Trap)
**Question:** *An importer remits ₹9,00,000 abroad against an import invoice, but actual customs-assessed value of goods imported is only ₹1,50,000 and the balance ₹7,50,000 is unsubstantiated. Under Section 13(1) of FEMA, 1999, what is the maximum monetary penalty the Adjudicating Authority can impose?*
- A) ₹2,00,000  |  B) ₹15,00,000  |  C) ₹22,50,000  |  D) ₹27,00,000

**Answer:** **C) ₹22,50,000.** Because the contravention amount is quantifiable (`₹9,00,000 - ₹1,50,000 = ₹7,50,000`), Section 13(1) caps the penalty at **up to thrice (3x)** the sum involved in the contravention (`3 × ₹7,50,000 = ₹22,50,000`). A definition-learner either picks ₹2,00,000 (the non-quantifiable cap) or multiplies the gross ₹9,00,000 (`₹27,00,000`).

### Form 6 — Multi-Condition Regulatory Eligibility Gate Case (RBI Dividend Matrix / Bank Governance)
**Question:** *Alpha Bank reports CRAR of 8.8% (FY 2023–24), 10.2% (FY 2024–25), and 11.4% (FY 2025–26), with Net NPA of 2.1% in FY 2025–26. Its Board proposes a 25% dividend payout ratio. Under RBI's dividend declaration guidelines, can Alpha Bank declare this dividend without prior RBI approval?*
- A) Yes, because FY 2025–26 CRAR exceeds 11% and Net NPA is below 3%.
- B) Yes, up to a 40% payout ceiling.
- C) No, because CRAR was below 9% in one of the two preceding completed financial years.
- D) No, because Net NPA must be 0% for dividend declaration.

**Answer:** **C).** RBI requires `CRAR >= 9%` for **at least the preceding two completed years AND the accounting year** for which dividend is proposed (plus `Net NPA < 7%`). Failing the 9% gate in FY 2023–24 (`8.8%`) disqualifies automatic dividend declaration regardless of the strong FY 2025–26 numbers.

### Form 7 — Cross-Act Authority & Appeal-Chain Elimination ("Which is NOT / False")
**Question:** *Which of the following pairings of statutory dispute and appellate/resolution forum is INCORRECT?*
- A) Dispute between a bank and an ARC on NPA acquisition → Arbitration under the Arbitration and Conciliation Act, 1996 (Sec 11 SARFAESI)
- B) Appeal against a DRT order under SARFAESI Sec 17 → DRAT within 30 days with 50% pre-deposit (reducible to 25%)
- C) Appeal against a Lok Adalat award in a ₹15 lakh bank recovery matter → DRAT within 30 days
- D) Appeal against an RBI Integrated Ombudsman award → Executive Director-in-charge, Consumer Education and Protection Department, RBI within 30 days

**Answer:** **C).** Under Section 21(2) of the Legal Services Authorities Act, 1987, every Lok Adalat award is final and binding on all parties, and **no appeal lies to any court or tribunal** against it.

### Form 8 — 2025–2026 Law Amendment Trap (Banking Laws Amendment Act 2025 + DPDP Amendment to RTI)
**Question:** *Which of the following statements accurately reflect Indian banking and information laws in force on 31 December 2026?*
1. A bank deposit account holder may nominate up to 4 persons (simultaneously or successively) under the amended Banking Regulation Act, 1949.
2. Under RTI Act Section 8(1)(j) as amended by DPDP Act 2023 Section 44(3) (effective 13 November 2025), personal information is exempt from disclosure without the earlier public-interest/unwarranted-invasion qualifier.
3. A One Person Company must mandatorily convert into a private company if its paid-up capital exceeds ₹50 lakh.
4. Under the amended RBI Act Section 42 (effective 15 December 2025), a CRR "fortnight" runs from the 1st–15th and 16th–last day of each calendar month.
- A) 1 and 4 only  |  B) 1, 2 and 4 only  |  C) 2 and 3 only  |  D) 1, 2, 3 and 4

**Answer:** **B) 1, 2 and 4 only.** Statement 3 is repealed law (OPC mandatory conversion thresholds were abolished w.e.f. 1 April 2021). Statements 1, 2, and 4 all reflect amendments in force on 31 December 2026.

### Form 9 — Senior Citizen Income Tax Case Numerical (Old vs New Regime, FY 2025–26 / AY 2026–27)
**Question:** *Mr. Verma, a 63-year-old retired bank officer, has a gross annual pension of ₹12,50,000 for FY 2025–26 (AY 2026–27) and opts for the default New Tax Regime under Section 115BAC. What is his total income tax payable (including 4% Health & Education Cess)?*
- A) ₹0  |  B) ₹62,400  |  C) ₹78,000  |  D) ₹85,800

**Answer:** **A) ₹0.** Under the New Tax Regime for FY 2025–26 (Finance Act 2025), pensioners receive a **₹75,000 standard deduction**, reducing taxable income from ₹12,50,000 to **₹11,75,000**. Because taxable income does not exceed **₹12,00,000**, full **Section 87A rebate** applies, making tax payable **₹0** (even before cess).

### Form 10 — Statutory Scope & Exception Caselet (SARFAESI Sec 31 + Equitable vs Registered Mortgage Priority)
**Question:** *A bank holds an earlier valid equitable mortgage (deposit of title deeds in a notified town) dated 10 March 2024 for a ₹15 lakh loan, and registers it with CERSAI. A second lender takes a registered simple mortgage over the same property on 5 June 2024 without notice. Meanwhile, the borrower defaults on a separate ₹90,000 agricultural land loan. Which statement is correct?*
- A) The second lender's registered mortgage prevails automatically over the bank's earlier equitable mortgage.
- B) The bank's earlier equitable mortgage prevails under Section 48 TPA, and the ₹90,000 agricultural loan is doubly barred from SARFAESI under Section 31(h) and Section 31(i).
- C) The bank can enforce SARFAESI against the ₹90,000 agricultural loan if it serves a 60-day Sec 13(2) notice.
- D) Equitable mortgages require compulsory registration under Section 59 TPA to be valid.

**Answer:** **B).** Under Section 48 TPA, priority follows order of creation (earlier equitable mortgage prevails over later registered mortgage, and Sec 59 expressly exempts mortgage by deposit of title deeds from registration). Meanwhile, SARFAESI Section 31 bars enforcement both for debts **<= ₹1 lakh** (`Sec 31(h)`) and **agricultural land** (`Sec 31(i)`).

---

## 6. What This Means for a BRBL Teacher (Course-Design Rules Specific to This Paper)

Generic advice ("revise well, solve mocks") fails on BRBL. Based on the 1,425 recalls above, a class must do six specific things so a learner can solve an *unseen* question on the same statutory point:

1. **Teach every statutory rule as a 4-field decision matrix, never as a paragraph definition.** Because the examiner's signature weapon is the 4-statement scenario MCQ (`20%–27%` of full-text papers) with 1–2 poisoned clauses, every unit must lock four fields side-by-side: **(a) Trigger / Eligibility Floor**, **(b) Exact Number / Days / %**, **(c) Who Decides / Appellate Chain**, and **(d) Statutory Exclusions (`does NOT apply to`)**. For example, never teach SARFAESI Sec 13 without immediately pairing `Sec 31` exclusions, `45d` (Sec 17 DRT) vs `30d` (Sec 18 DRAT), and `50% / 25%` pre-deposit on the same slide.
2. **Pair every "Decoy Twin" explicitly on screen.** Learners miss BRBL questions because two similar rules live in different chapters. Teach them as **side-by-side contrast pairs**: CERSAI (`SARFAESI Ch. IV`) vs RoC charge (`Companies Act Sec 77`); RTI first appeal (`30d`) vs second appeal (`90d`) vs DRT (`45d`) vs DRAT (`30d`); Lok Adalat (`no appeal`) vs MSEFC (`75% pre-deposit`) vs DRAT (`50%->25%`); Indemnity (`Sec 124`, 2 parties) vs Guarantee (`Sec 126`, 3 parties); Equitable vs Registered Mortgage priority (`Sec 48 TPA`).
3. **Run an explicit "Old Law vs 31 Dec 2026 Law" red-box in every amended unit.** The examiner actively plants repealed rules as distractors (OPC ₹50L/₹2Cr conversion, IBC 75% CoC vote, MSME 2020 limits, 1-nominee cap, old Saturday-to-Friday CRR fortnight, pre-DPDP RTI Sec 8(1)(j), pre-2025 ₹7L tax rebate). If a class only teaches the new rule without naming the repealed decoy, a candidate who remembers the old rule from bank work or older PDFs gets trapped.
4. **Drill the 7 BRBL numericals with "missing-formula" problems.** Since numericals surged from 0% (2023–2025) to 3.9% in `2026-06`, dedicate a worked-sum drill to the exact 7 formulas the examiner omits on purpose: `BR Act Sec 12(1) 4:2:1 capital`, `Sec 11 geographic capital`, `ICA Sec 59–61 appropriation with time-barred debts`, `FEMA Sec 13(1) 3x excess remittance`, `IBC Sec 53 pari passu waterfall split`, `Senior Citizen Old vs New Tax Regime`, and `MSMED Sec 16 3x Bank Rate monthly compounding`.
5. **Force "Gate-First" reading on every case study.** In BRBL case studies (`A3.10` dividend CRAR, `C1.5` UCB ₹50 cr RB-IOS floor, `C6.1` SARFAESI Sec 31, `B2.4` forged drawer signature), the answer turns on a **threshold gate** buried in one line of the stem. Train learners to check the statutory gate *before* computing or picking a rule (e.g., *"Is any of the 3 CRAR years < 9%? Is it agricultural land? Is the drawer's signature forged? Is export turnover inside the MSME turnover figure?"*).
6. **Allocate ~70% of class time to the 53 four-plus-cycle sub-topics, and compress the 217 never-asked sub-topics into rapid-scan reference sheets.** Almost half of the 443 official sub-topics (`217`) have zero recalls across 7 cycles, while just 15 sub-topics appear in 6–7 of 7 cycles (`B2.4`, `C3.1`, `D24.3`, `C2.1`, `C6.1`, `C1.1`, `C16.5`, `D2.1`, `B3.2`, `D1.2`, `A5.8`, `D4.1`, `B4.1`, `B2.1`, `D5.1`). Spend deep case-study and trap-drill time on the Top 40–53 recurring sub-topics (including the fast-rising `C21.1 Income Tax`), while covering the 217 zero-recall sub-topics concisely so no syllabus gap exists without starving the high-yield core.
