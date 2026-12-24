# JAIIB_PPB_PATTERN r1 — How the JAIIB PPB Examiner Thinks (Target: May 2027, Rules as at 31 Dec 2026\)

_Written by Gemini from our 2,379 bank rows (24 Dec 2026). Use it for how the examiner asks. Its own example answers and figures are not checked against the rules: facts live in `facts/facts_all.csv`._

## Input Confirmation & Data-Quality Boundaries

All 5 question CSV files and `syllabus_official.md` in `CAIIB/JAIIB/PPB/_pattern/` were read to their last row:

| File | Rows Read | First Row | Last Row |
| :---- | ----: | :---- | :---- |
| `questions_part1.csv` | 469 | `PPB-0001` (`A1.1`) | `PPB-0239` (`A8.1`) |
| `questions_part2.csv` | 475 | `PPB-0240` (`A8.1`) | `PPB-0457` (`B1.3`) |
| `questions_part3.csv` | 502 | `PPB-0458` (`B1.3`) | `PPB-0685` (`B10.17`) |
| `questions_part4.csv` | 478 | `PPB-0686` (`B10.17`) | `PPB-0910` (`C3.2`) |
| `questions_part5.csv` | 455 | `PPB-0911` (`C3.2`) | `PPB-2379` (`D5.5`) |
| **Total** | **2,379** | `PPB-0001` | `PPB-2379` |

- `syllabus_official.md`: **55 units, 417 sub-topics** (all 2,379 rows map cleanly to these 417 IDs with zero unmatched IDs).  
- **Dated vs `unknown` split:** Of 2,379 unique rows, **382 rows** have `cycles = unknown` only (excluded from all trend tables), **51 rows** appear only in pre-2023 cycles (`2020-11`, `2020-12`, `2022-05`, `2022-11`), and **1,946 rows** appear in at least one 2023–2026 session.  
- **Session grouping:** Adjacent exam-window months (`2023-05`/`2023-06`, `2023-10`/`2023-11`, `2024-05`/`2024-06`, `2024-10`/`2024-11`, `2025-05`/`2025-06`) belong to the same semi-annual JAIIB exam cycle and are grouped into **8 semi-annual sessions (2023–2026)** so multi-shift dates are not double-counted as separate cycles.  
- **Where proof is thin (critical bias warning):**  
  1. **Recall-compression (`topic` tags):** In 2026, short post-exam recap tags (`form = topic`, e.g., "Question on X") rose to **47.3%** in 2026-May and **50.1%** in 2026-Nov (vs 29.3% in 2025-May/Jun). That artificially depresses raw `statements 1-2-3-4` and `incorrect-statement` shares in 2026-Nov because blogs summarize a 4-statement MCQ as a 5-word topic tag. Both raw shares and **non-topic shares** are shown below.  
  2. **Small-N forms:** `Assertion & Reason` (`n = 3` total), `order` (`n = 14`), and `match` (`n = 19`) have tiny counts — treat their cycle-to-cycle swings as directional signals, not precise percentages.  
  3. **Module D thinness:** Module D has only **133 rows (5.6%)** across all years; single-cycle percentages in Module D carry wide noise.

---

## 1. Per-Cycle Form Breakdown (2023–2026)

### A. All Recalled Rows per Session (Non-Exclusive Form Flags)

*(A single question can be both `statements 1-2-3-4` and `incorrect-statement`; `topic` is separated so compressed tags do not masquerade as definitions.)*

| Session | N | `define` | NOT / Incorrect | Stmts 1-2-3-4 | `match` | `order` | A&R | `sum` | `case` | `topic` (tag) | `figure` | `who` | `time` |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: |
| **2023-May/Jun** | 328 | 60 (18.3%) | 33 (10.1%) | 8 (2.4%) | 0 (0.0%) | 0 (0.0%) | 3 (0.9%) | 17 (5.2%) | 22 (6.7%) | 144 (43.9%) | 26 | 12 | 9 |
| **2023-Oct/Nov** | 395 | 103 (26.1%) | 52 (13.2%) | 25 (6.3%) | 2 (0.5%) | 6 (1.5%) | 0 (0.0%) | 11 (2.8%) | 8 (2.0%) | 162 (41.0%) | 31 | 15 | 7 |
| **2024-May/Jun** | 285 | 84 (29.5%) | 22 (7.7%) | 10 (3.5%) | 0 (0.0%) | 2 (0.7%) | 0 (0.0%) | 6 (2.1%) | 8 (2.8%) | 119 (41.8%) | 18 | 20 | 4 |
| **2024-Oct/Nov** | 318 | 66 (20.8%) | 24 (7.5%) | 12 (3.8%) | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 3 (0.9%) | 5 (1.6%) | 150 (47.2%) | 32 | 23 | 9 |
| **2025-May/Jun** | 440 | 120 (27.3%) | 58 (13.2%) | 29 (6.6%) | 1 (0.2%) | 3 (0.7%) | 0 (0.0%) | 17 (3.9%) | 35 (8.0%) | 129 (29.3%) | 44 | 15 | 14 |
| **2025-Nov** | 480 | 102 (21.2%) | 44 (9.2%) | 37 (7.7%) | 3 (0.6%) | 3 (0.6%) | 0 (0.0%) | 10 (2.1%) | 44 (9.2%) | 170 (35.4%) | 54 | 29 | 21 |
| **2026-May** | 372 | 51 (13.7%) | 20 (5.4%) | 14 (3.8%) | 4 (1.1%) | 2 (0.5%) | 0 (0.0%) | 20 (5.4%) | 24 (6.5%) | 176 (47.3%) | 38 | 17 | 11 |
| **2026-Nov** | 373 | 42 (11.3%) | 10 (2.7%) | 2 (0.5%) | 1 (0.3%) | 1 (0.3%) | 0 (0.0%) | 23 (6.2%) | 19 (5.1%) | 187 (50.1%) | 51 | 14 | 11 |

### B. True Form Mix Excluding Compressed `topic` Tags (2023–2026)

| Session | Non-Topic N | `define` | `incorrect-statement` | `figure` | `case` | `sum` | `who` | `time` |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: |
| **2023-May/Jun** | 184 | 32.6% | 15.8% | 14.1% | 12.0% | 9.2% | 6.5% | 4.9% |
| **2023-Oct/Nov** | 233 | 44.2% | 19.7% | 13.3% | 3.4% | 4.7% | 6.4% | 3.0% |
| **2024-May/Jun** | 166 | 50.6% | 12.0% | 10.8% | 4.8% | 3.6% | 12.0% | 2.4% |
| **2024-Oct/Nov** | 168 | 39.3% | 13.7% | 19.0% | 3.0% | 1.8% | 13.7% | 5.4% |
| **2025-May/Jun** | 311 | 38.6% | 17.4% | 14.1% | 11.3% | 5.5% | 4.8% | 4.5% |
| **2025-Nov** | 310 | 32.9% | 13.2% | 17.4% | 14.2% | 3.2% | 9.4% | 6.8% |
| **2026-May** | 196 | 26.0% | 10.2% | 19.4% | 12.2% | 10.2% | 8.7% | 5.6% |
| **2026-Nov** | 186 | 22.6% | 4.8% | 27.4% | 10.2% | 12.4% | 7.5% | 5.9% |

### What Grew, What Faded (with Proof `qid`s)

- **Clearly grew:**  
  - **Exact figures & updated thresholds (`figure`)**: more than doubled in non-topic share from **10.8%** (2024-May/Jun) to **27.4%** (2026-Nov) — driven by revised April 2025 MSME & PSL ceilings (`PPB-0758`, `PPB-2174`), UCB PSL targets (`PPB-2114`), NPA provisioning rates (`PPB-0635`), and payment limits (`PPB-0987`, `PPB-1822`).  
  - **Numerical sums (`sum`)**: tripled from **1.8%–3.6%** (2024) to **10.2%** (2026-May) and **12.4%** (2026-Nov) — working capital/NWC/Tandon/Nayak (`PPB-0479`, `PPB-0494`), NPA provisioning with ECGC/CGTMSE (`PPB-2065`, `PPB-2071`), UCB PSL sub-targets (`PPB-2114`–`PPB-2116`), KCC 1st/5th year (`PPB-0771`, `PPB-2150`), RTGS/CTS net clearing (`PPB-1526`, `PPB-1348`), and NRO FX repatriation (`PPB-1434`).  
  - **Multi-question operational cases (`case`)**: jumped from **3.0%–4.8%** (2024) to **10.2%–14.2%** across all four 2025–2026 cycles — Garnishee/Attachment (`PPB-0418`, `PPB-1586`), Joint Accounts (`PPB-1320`, `PPB-1321`), Lockers (`PPB-0381`, `PPB-1535`), NPA/SMA (`PPB-0629`, `PPB-2058`), and MSME classification (`PPB-2171`, `PPB-2181`).  
  - **Statutory/operational timelines (`time`)**: rose from **2.4%** (2024-May/Jun) to **5.6%–6.8%** in 2025-Nov to 2026-Nov (`PPB-0339`, `PPB-0617`, `PPB-0668`).  
  - **Match-the-following (`match`)**: returned in 2025–2026 (`PPB-1391`, `PPB-0586`, `PPB-0588`, `PPB-2012`, `PPB-2001`), especially pairing Contract Act sections and security charges.  
- **Clearly faded:**  
  - **Plain definitions (`define`)**: fell steadily from **50.6%** (2024-May/Jun) down to **22.6%** (2026-Nov).  
  - **Assertion & Reason (`A&R`)**: appeared **only 3 times in the entire 2,379-row bank** — all 3 in `2023-05` on IMPS (`PPB-0981`, `PPB-0982`, `PPB-0983`) — and **0 times in the 7 cycles since**.  
- **Artifact to watch (do NOT misread as fading):** `statements 1-2-3-4` peaked in 2025 (`29` in 2025-May/Jun, `37` in 2025-Nov: `PPB-0003`, `PPB-0102`, `PPB-0105`, `PPB-1231`) when full memory-based PDFs were available, and dipped in 2026-Nov only because half the 2026-Nov recalls were 5-word `topic` tags. Expect 4-statement MCQs to remain heavy in May 2027.

---

## 2. Per Module & Sub-Topic Analysis

### A. Module Summary (All 417 Official Sub-Topics)

| Module | Title | Total Rows | Dated Rows | Sub-Topics Asked / Total | Never Asked | Dominant Forms |
| :---- | :---- | ----: | ----: | ----: | ----: | :---- |
| **A** | General Banking Operations | 926 (38.9%) | 775 | 119 / 159 (74.8%) | 40 | `topic` (257), `define` (213), `case` (103), `incorrect-statement` (101), `figure` (92) |
| **B** | Functions of Banks | 868 (36.5%) | 707 | 114 / 150 (76.0%) | 36 | `topic` (241), `define` (192), `figure` (122), `incorrect-statement` (76), `sum` (75) |
| **C** | Banking Technology | 452 (19.0%) | 395 | 49 / 58 (84.5%) | 9 | `define` (169), `topic` (144), `incorrect-statement` (62), `figure` (27), `who` (17) |
| **D** | Ethics in Banks & FIs | 133 (5.6%) | 120 | 36 / 50 (72.0%) | 14 | `define` (63), `topic` (36), `case` (13), `incorrect-statement` (7), `compare` (5) |
| **Total** | **All 4 Modules** | **2,379** | **1,997** | **318 / 417 (76.3%)** | **99** | **Module B holds 90.4% of all `sum` rows (75/83); Module A holds 58.2% of all `case` rows (103/177)** |

### B. Top 60 Most-Returning Sub-Topics (Ranked by 2023–2026 Distinct Cycles, then All Cycles & Rows)

| # | Sub-topic | Title | 2023–26 Cycles (of 8\) | All Cycles | Rows | Usual Form(s) | Proof qid |
| ----: | :---- | :---- | ----: | ----: | ----: | :---- | :---- |
| 1 | `B2.4` | Assessment of Working Capital | 8 | 11 | 81 | sum (27), topic (20), define (18) | `PPB-0477` |
| 2 | `B5.4` | Types of Charges | 8 | 11 | 53 | define (22), topic (9), case (6) | `PPB-0582` |
| 3 | `B15.2` | Targets/Sub-Targets for Priority Sector | 8 | 11 | 41 | figure (17), topic (10), sum (5) | `PPB-0740` |
| 4 | `B7.7` | Provisioning Norms | 8 | 11 | 40 | figure (13), sum (11), topic (9) | `PPB-0633` |
| 5 | `A4.2` | Accounts of Other Customers | 8 | 10 | 64 | topic (18), incorrect-statement (13), define (13) | `PPB-0099` |
| 6 | `C1.2` | Networking Technologies in Banks | 8 | 10 | 52 | topic (20), define (18), incorrect-statement (10) | `PPB-0841` |
| 7 | `C3.2` | Automated Teller Machines (ATMs) | 8 | 10 | 50 | define (19), topic (13), incorrect-statement (7) | `PPB-0890` |
| 8 | `A6.3` | Cash and its Custody | 8 | 10 | 24 | topic (7), figure (5), define (5) | `PPB-0209` |
| 9 | `D1.1` | Values and Ethics | 8 | 10 | 8 | topic (4), define (3), compare (1) | `PPB-1087` |
| 10 | `C5.2` | National Payment Corporation of India (NPCI) | 8 | 9 | 56 | topic (15), define (13), figure (10) | `PPB-0981` |
| 11 | `A9.1` | Permitted Accounts in India for NRIs and PIOs | 8 | 9 | 29 | define (9), topic (9), incorrect-statement (3) | `PPB-0256` |
| 12 | `A15.10` | Safe Deposit Lockers | 8 | 9 | 18 | topic (7), case (5), incorrect-statement (1) | `PPB-0381` |
| 13 | `A3.1` | Know Your Customers (KYC) Norms | 8 | 8 | 43 | incorrect-statement (10), topic (8), figure (6) | `PPB-0061` |
| 14 | `A6.1` | Cheque Truncation System (CTS) | 8 | 8 | 35 | incorrect-statement (8), topic (7), time (6) | `PPB-0190` |
| 15 | `C1.5` | Data Warehousing and Data Mining | 8 | 8 | 20 | define (8), topic (5), incorrect-statement (3) | `PPB-0877` |
| 16 | `C7.2` | Different Types of Threats | 8 | 8 | 18 | define (7), topic (7), incorrect-statement (4) | `PPB-1045` |
| 17 | `A8.5` | Outward Remittances | 8 | 8 | 16 | topic (4), incorrect-statement (3), figure (2) | `PPB-0246` |
| 18 | `B20.5` | SHG-Bank Linkage Programme | 8 | 8 | 8 | figure (2), incorrect-statement (2), topic (2) | `PPB-0833` |
| 19 | `C4.1` | Data Communication Networks | 7 | 9 | 30 | define (17), topic (9), incorrect-statement (2) | `PPB-0937` |
| 20 | `A18.3` | Garnishee or Attachment Order | 7 | 9 | 28 | define (9), case (8), topic (6) | `PPB-0418` |
| 21 | `A12.1` | Negotiable Instruments Act | 7 | 9 | 27 | topic (10), define (5), who (3) | `PPB-0296` |
| 22 | `B1.4` | Fund Based Working Capital Facilities | 7 | 9 | 18 | topic (8), case (3), incorrect-statement (3) | `PPB-0459` |
| 23 | `A19.3` | The RBI - Integrated Ombudsman Scheme | 7 | 9 | 11 | figure (3), topic (2), time (2) | `PPB-0427` |
| 24 | `B11.1` | Letters of Credit – General Consideration | 7 | 9 | 11 | topic (4), define (2), figure (2) | `PPB-0689` |
| 25 | `D1.3` | Business Ethics – Definition | 7 | 9 | 9 | define (4), topic (3), incorrect-statement (1) | `PPB-1097` |
| 26 | `A5.1` | Salient Feature of Deposit Accounts | 7 | 8 | 29 | topic (13), figure (5), define (4) | `PPB-0144` |
| 27 | `A16.1` | Financial Inclusion by Extension of Banking Services | 7 | 8 | 25 | topic (9), define (7), who (5) | `PPB-0403` |
| 28 | `C3.3` | Electromagnetic Cards | 7 | 8 | 25 | topic (10), define (9), incorrect-statement (2) | `PPB-0915` |
| 29 | `A15.2` | Demand Drafts (DD) and Banker’s Cheques (BC) | 7 | 8 | 19 | topic (6), define (4), time (3) | `PPB-0336` |
| 30 | `A15.6` | Real Time Gross Settlement System (RTGS) | 7 | 8 | 14 | define (5), topic (5), figure (3) | `PPB-0358` |
| 31 | `A1.2` | Banker-Customer Relationship | 7 | 8 | 13 | incorrect-statement (5), define (4), topic (3) | `PPB-0010` |
| 32 | `B16.7` | Prime Minister Fasal Bima Yojana (PMFBY) | 7 | 8 | 8 | incorrect-statement (3), figure (2), topic (2) | `PPB-0779` |
| 33 | `A8.1` | Evolution of FEMA | 7 | 8 | 6 | topic (2), define (2), who (1) | `PPB-0238` |
| 34 | `C1.4` | Core Banking | 7 | 8 | 6 | topic (3), incorrect-statement (2), define (1) | `PPB-0872` |
| 35 | `B7.1` | Definition | 7 | 7 | 16 | define (5), topic (5), time (3) | `PPB-0613` |
| 36 | `B3.10` | Operational Aspects of a Few Common Loan Products | 7 | 7 | 13 | define (3), incorrect-statement (3), figure (2) | `PPB-0541` |
| 37 | `A2.3` | Know Your Customer Policy | 7 | 7 | 9 | incorrect-statement (4), topic (3), define (1) | `PPB-0040` |
| 38 | `A4.5` | Legal Entity Identifier | 7 | 7 | 9 | define (4), figure (2), topic (2) | `PPB-0137` |
| 39 | `A20.1` | Purpose of The Act | 7 | 7 | 3 | topic (2), incorrect-statement (1) | `PPB-0431` |
| 40 | `C6.5` | Some emerging technology trends in Banking | 6 | 8 | 34 | topic (14), define (13), incorrect-statement (7) | `PPB-1017` |
| 41 | `A4.1` | Personal Accounts | 6 | 8 | 25 | who (10), define (6), topic (3) | `PPB-0087` |
| 42 | `B3.1` | Interest Rates on Loans | 6 | 8 | 18 | topic (6), incorrect-statement (5), define (4) | `PPB-0526` |
| 43 | `A5.5` | Operational Instructions in Joint Accounts | 6 | 8 | 15 | case (6), define (4), who (2) | `PPB-0171` |
| 44 | `B1.7` | Other Credit Facilities | 6 | 8 | 12 | define (5), topic (3), case (1) | `PPB-0470` |
| 45 | `A15.5` | National Electronic Funds Transfer System (NEFT) | 6 | 8 | 11 | topic (10), figure (1) | `PPB-0348` |
| 46 | `C7.6` | Information System Security (IS Security) | 6 | 8 | 9 | topic (5), define (4) | `PPB-1061` |
| 47 | `B11.3` | Types of Letters of Credit | 6 | 7 | 17 | define (9), topic (4), case (2) | `PPB-0697` |
| 48 | `B4.6` | Documents of Title to Goods | 6 | 7 | 14 | define (7), topic (4), incorrect-statement (2) | `PPB-0553` |
| 49 | `B7.6` | Asset Classification | 6 | 7 | 14 | case (5), topic (5), time (3) | `PPB-0628` |
| 50 | `A14.1` | Statutory Protection to Collecting Bank | 6 | 7 | 10 | topic (5), who (3), case (1) | `PPB-0328` |
| 51 | `A15.8` | Mobile Banking in India | 6 | 7 | 9 | define (3), figure (2), topic (2) | `PPB-0371` |
| 52 | `B4.7` | Advances against Life Insurance Policies | 6 | 7 | 9 | define (4), topic (3), who (1) | `PPB-0562` |
| 53 | `A7.5` | Right of Appropriation | 6 | 7 | 7 | topic (3), define (2), order (1) | `PPB-0234` |
| 54 | `D1.2` | Ethics and Business Values | 6 | 7 | 6 | define (3), topic (2), compare (1) | `PPB-1093` |
| 55 | `B10.17` | Bank Guarantees | 6 | 7 | 5 | compare (1), case (1), define (1) | `PPB-0684` |
| 56 | `B20.3` | Forming SHGs | 6 | 7 | 4 | figure (3), incorrect-statement (1) | `PPB-0828` |
| 57 | `B15.3` | Categories of Priority Sector | 6 | 6 | 19 | figure (10), topic (5), define (3) | `PPB-0758` |
| 58 | `B14.1` | Credit Card | 6 | 6 | 17 | topic (5), who (4), define (4) | `PPB-0723` |
| 59 | `B16.4` | Revised Scheme for Issue of Kisan Credit Card (KCC) | 6 | 6 | 16 | define (6), sum (4), topic (3) | `PPB-0771` |
| 60 | `A5.6` | Nomination Facility | 6 | 6 | 14 | topic (4), define (4), case (2) | `PPB-0177` |

### C. All 99 Sub-Topics Never Asked (Complete List from `syllabus_official.md`)

### Module A — General Banking Operations (40 never asked)

- `A2.6` — Risk Management  
- `A2.8` — FATF Identified Jurisdictions  
- `A2.9` — Correspondent Banks  
- `A2.10` — Reporting Under FATCA/ CRS  
- `A3.3` — Other Operations - Regulations  
- `A3.5` — Monitoring of Transactions  
- `A9.5` — Acquisition and Transfer of Immovable Property in India by a Non-Resident Indian (NRI)  
- `A9.7` — Repatriation of Income and Sale Proceeds of Assets Held Abroad by NRIs  
- `A10.4` — Remittance of Assets by Foreign Nationals not Being PIOs  
- `A10.5` — Modes of Acquiring Property Outside India by a Resident  
- `A11.4` — Challenges and Issues  
- `A13.5` — Payment by Bank Under Mistake Whether Recoverable  
- `A13.6` — Cheque Truncation  
- `A15.4` — Telegraphic Transfer (TT)  
- `A15.14` — Levying of Service Charges  
- `A16.2` — Use of Mobiles/Tablets in Financial Inclusion Drive  
- `A16.3` — Financial Literacy  
- `A17.2` — Policy for General Management of the Branches  
- `A17.4` — Security Issues and Risk Mitigation Measures  
- `A17.5` — Service at the Counters  
- `A17.6` — Information to the Customers  
- `A18.2` — Duty of Reasonable Care  
- `A18.5` — Customer Awareness  
- `A18.6` — Banking Codes and Standards Board of India  
- `A18.7` — Obligations on the Customer  
- `A20.2` — Preamble and Extent  
- `A20.3` — Act not Overriding on Any Other Law  
- `A20.6` — Various Fora  
- `A20.7` — Consumer Protection Councils  
- `A20.9` — Consumer Disputes Redressal Commissions  
- `A20.13` — Appeals Against Orders of District/ State Commission  
- `A20.14` — Other Aspects  
- `A20.15` — Mediation Process  
- `A20.17` — Unfair Contracts  
- `A20.18` — Data Protection  
- `A21.6` — Procedure for Obtaining Information  
- `A21.9` — Orders in Appeal  
- `A21.11` — State Information Commission  
- `A21.12` — Penalties  
- `A21.13` — Act to Have Overriding Effect

### Module B — Functions of Banks (36 never asked)

- `B2.3` — Methods of Assessment of Loans  
- `B3.7` — Basic Operating Instructions on Loan Products  
- `B3.8` — Operating Manual for Loans and Advances  
- `B3.9` — Sample Operating Instructions  
- `B3.11` — Guidelines on Recovery Agents Engaged by Banks  
- `B4.9` — Advance Against Debentures  
- `B7.8` — Writing Off of NPAs  
- `B10.2` — Basic Principles of Contract to be Complied  
- `B10.5` — Continuing Guarantee  
- `B10.6` — Revocation of a Continuing Guarantee  
- `B10.7` — Death of Surety  
- `B10.8` — Variance in Terms of the Contract  
- `B10.9` — Discharge of Principal Debtor  
- `B10.10` — Forbearance to Sue  
- `B10.11` — Surety can Claim His Dues from the Principal Debtor  
- `B10.12` — Security  
- `B10.13` — Implied Promise by the Principal Debtor to Indemnify the Surety  
- `B10.14` — Misrepresentation Made by the Creditor  
- `B10.15` — Co-sureties for the Same Debt  
- `B10.16` — Release of One Co-surety does not Discharge Other  
- `B10.20` — Issuance of Bank Guarantee – Precautions to be Taken  
- `B10.21` — Payment Under Bank Guarantee – Precautions to be Taken  
- `B12.2` — Method of Payment  
- `B13.4` — Bill Finance and Legal Position of a Banker  
- `B15.5` — Common guidelines for Priority Sector Loans  
- `B15.7` — Other Aspects Related to Priority Sector Lending  
- `B16.6` — Minimum Support Prices Scheme  
- `B17.2` — Bank Borrowings - Source of Finance for NBFC’s  
- `B17.6` — NBFC-MFI – Channelising Agent for Special Government Schemes  
- `B18.5` — Measures for Promotion  
- `B18.6` — Development and Enhancement of Competitiveness of Micro  
- `B18.7` — Small and Medium Enterprises  
- `B18.10` — Performance and Credit Rating Scheme  
- `B18.12` — Cluster Based Approach in Financing MSMEs  
- `B18.13` — Common Guidelines / Instructions for Lending to MSME Sector  
- `B20.2` — Need for SHGs

### Module C — Banking Technology (9 never asked)

- `C2.2` — Flow of Transactions in CBS  
- `C2.3` — The Accounting of Transactions in CBS  
- `C2.6` — Password Control  
- `C2.9` — Operational Aspects of Security Control in CBS  
- `C2.10` — Role and Responsibilities of the Bank Under CBS  
- `C4.7` — Two-Level Funds Transfer System  
- `C6.3` — Global Trends in Banking Systems  
- `C7.8` — IT Resources Evaluation Requirements  
- `C7.13` — Integrated Ombudsman Scheme, 2021 by RBI

### Module D — Ethics in Banks and Financial Institutions (14 never asked)

- `D1.7` — Ethical Foundation of Being a Professional  
- `D1.11` — An Indian Bank Case Study  
- `D2.10` — Ethical Reasoning and Real-World Application  
- `D3.3` — Bribes, etc  
- `D3.4` — Obligations to Third Parties  
- `D3.5` — Job Discrimination  
- `D3.6` — Sexual Harassment  
- `D3.10` — Principles of Representation and Work Environment  
- `D3.11` — Employees as Ethics Ambassadors & Managers as Ethical Leaders  
- `D4.2` — Something Bigger Than the Self  
- `D4.3` — Ethical Behaviour at The Workplace: Benefits  
- `D4.6` — Conducting Personal Business During Office Time  
- `D4.7` — Taking Credit for Others’ Work  
- `D4.11` — Whistleblowing Law in India

---

## 3. Examiner Traps — 45 Verified Pairs (Each with Proof `qid`s)

### A. Figures, Thresholds & Limits (12 pairs)

1. **MSME old limits (2020) vs revised 1 April 2025 limits** (Micro ≤ Rs 2.5 cr inv / Rs 10 cr TO; Small ≤ Rs 25 cr / Rs 100 cr; Medium ≤ Rs 125 cr / Rs 500 cr; plus export turnover excluded & same-PAN aggregation) — `PPB-2170`, `PPB-2172`, `PPB-2174`, `PPB-2181`.  
2. **PSL targets by bank type** (SCB 40% vs RRB/SFB 75% vs UCB 60% revised April 2025; sub-targets for SMF, Micro, Weaker Sections) — `PPB-0740`, `PPB-0742`, `PPB-0743`, `PPB-2100`, `PPB-2114`.  
3. **PSL housing loan limits** (old limits vs revised 1 April 2025 population-tier ceilings) — `PPB-0758`, `PPB-0760`.  
4. **NPA provisioning: Sub-standard secured (15%) vs unsecured (25%) vs unsecured infra (20%), and D1 (25%) vs D2 (40%) vs D3 (100%) on secured portion (100% on unsecured)** — `PPB-0635`, `PPB-0636`, `PPB-2066`, `PPB-2083`.  
5. **ECGC/CGTMSE deduction order in NPA provisioning** (realisable security deducted first, then ECGC/CGTMSE cover applied ONLY to the shortfall/unsecured portion, NOT on total loan) — `PPB-2064`, `PPB-2065`, `PPB-2071`.  
6. **PMFBY farmer premium caps** (Kharif 2% vs Rabi 1.5% vs Commercial/Horticultural 5%) — `PPB-0780`.  
7. **Bulk deposit threshold** (SCBs vs RRBs — different threshold\!) — `PPB-0148`.  
8. **Locker bank liability cap** (100× annual locker rent for bank negligence/fraud/burglary vs **zero** liability for natural calamities/Act of God) — `PPB-0382`, `PPB-0384`, `PPB-1534`.  
9. **Code lengths mixed up** (LEI \= 20 chars, MICR \= 9 digits, MMID \= 7 digits, RTGS UTR \= 22 chars vs NEFT UTR \= 16 chars) — `PPB-0137`, `PPB-0190`, `PPB-0984`, `PPB-1524`, `PPB-0358`.  
10. **Payment limits mixed up** (RTGS min Rs 2 lakh/no max vs NEFT no min/max vs IMPS daily limit vs UPI limit vs NFC contactless without PIN Rs 5,000 vs POS cash withdrawal Tier 1/2 vs smaller centres) — `PPB-1527`, `PPB-0987`, `PPB-0988`, `PPB-1822`, `PPB-0916`.  
11. **LRS USD 2,50,000/FY (resident individuals incl. minors, NOT firms/companies) vs NRO repatriation USD 1 million/FY** — `PPB-0246`, `PPB-0248`, `PPB-1434`, `PPB-1435`.  
12. **SHG norms** (unregistered SHG max 20 members; max APL proportion under NRLM; savings-to-loan ratio; cluster size) — `PPB-0829`, `PPB-2218`, `PPB-0833`, `PPB-0834`.

### B. Sections, Statutes & Governing Laws (8 pairs)

13. **Indian Contract Act sections** (s. 124 Indemnity vs s. 126 Guarantee vs s. 128 Surety co-extensive liability vs s. 148 Bailment vs s. 171 General Lien vs s. 172 Pledge) — `PPB-2001`, `PPB-0588`, `PPB-1385`.  
14. **Governing statute by charge type** (Pledge \= Contract Act s. 172; Hypothecation \= SARFAESI s. 2(1)(n); Mortgage \= Transfer of Property Act s. 58; Assignment of actionable claims \= TPA s. 130\) — `PPB-0595`, `PPB-0600`, `PPB-2031`.  
15. **Negotiable Instruments Act sections** (s. 4 Promissory Note, s. 5 Bill of Exchange, s. 6 Cheque, s. 131 Collecting Bank protection — vs Paying Bank protection) — `PPB-1469`, `PPB-0330`, `PPB-1508`.  
16. **Banking Regulation Act nomination sections** (s. 45ZA deposits, s. 45ZC safe custody, s. 45ZE lockers — and max nominees) — `PPB-0177`, `PPB-0178`.  
17. **Statutory limitation periods mixed across Acts** (Limitation Act 1963 mortgage enforcement 12 yrs vs foreclosure 30 yrs vs general debt 3 yrs vs COPRA 2019 complaint 2 yrs) — `PPB-1704`.  
18. **Customer definition trap** ("Customer" is NOT formally defined in the Banking Regulation Act or RBI Act; derived from KYC Master Direction / case law) — `PPB-1183`.  
19. **Minor's majority age Act** (Indian Majority Act, 1875 \= 18 years; RBI self-operated minor savings account \= 10+ years, NOT 18\) — `PPB-0088`, `PPB-0092`, `PPB-1265`.  
20. **NI Act unspecified interest rate & grace days** (18% p.a. when no rate specified on a bill of exchange u/s 80; 3 days of grace on usance bills) — `PPB-1461`, `PPB-1462`.

### C. Who Decides, Who Is Eligible & Who Gets Paid (10 pairs)

21. **Joint account survivor vs Nominee** (In E or S / F or S, surviving joint holder gets balance first; nominee is triggered only after ALL joint holders die; nominee is a trustee for legal heirs, not owner) — `PPB-0174`, `PPB-1324`, `PPB-1336`.  
22. **Who can be a nominee** (Only an individual, NEVER a trust/temple/company/society) — `PPB-1513`, `PPB-1329`.  
23. **Who can open RFC vs EEFC vs NRE/NRO joint accounts** (RFC \= returning NRI; EEFC \= resident foreign-exchange earner; resident Indian joint with NRI only on "Former or Survivor" basis with close relative) — `PPB-1445`, `PPB-1446`, `PPB-0256`, `PPB-0260`.  
24. **Who can be Karta of HUF & liability split** (Female coparcener CAN be Karta post-2005 amendment; Karta has **unlimited** liability, coparceners have **limited** liability to their share) — `PPB-0100`, `PPB-1270`.  
25. **Garnishee Order vs Individual/Joint/Proprietorship accounts** (Order against individual A attaches A's personal & sole-proprietorship accounts, NOT joint account of A & B; order against joint debtors A & B attaches joint AND individual accounts; bank's right of set-off takes priority over garnishee order; subsequent deposits after service are NOT attached by Garnishee Order, unlike IT Attachment Order\!) — `PPB-0232`, `PPB-1582`, `PPB-1586`, `PPB-1587`, `PPB-1588`, `PPB-1337`.  
26. **IBC Adjudicating Authority** (NCLT for corporate debtors vs DRT for individuals/partnership firms) — `PPB-0669`.  
27. **Who appoints Business Correspondents & who is eligible** (NGOs, post offices, kirana/petrol pump owners, etc. vs ineligible entities) — `PPB-0404`, `PPB-1563`.  
28. **RTI Act applicability** (Applies to public sector banks / public authorities, NOT private sector banks like ICICI or private firms like Infosys) — `PPB-1632`.  
29. **Who can issue credit cards** (RBI-permitted banks/NBFCs meeting minimum net worth Rs 100 crore, NOT RRBs independently without tie-up) — `PPB-0723`, `PPB-0726`.  
30. **Partnership stop-payment vs revocation** (Any single/sleeping partner can stop payment of a firm cheque; revocation requires ALL partners / authorised signatories as per mandate) — `PPB-1272`.

### D. Old Rule vs New Rule (as at 31 Dec 2026\) (6 pairs)

31. **BPLR vs Base Rate vs MCLR (5 mandatory tenors: O/N, 1M, 3M, 6M, 1Y) vs EBLR (Repo/T-Bill/FBIL)** — `PPB-1672`, `PPB-1674`, `PPB-1940`.  
32. **Old batch CTS clearing vs CTS Continuous Clearing** (cheque presented at 11 AM cleared same-day in continuous clearing) — `PPB-1342`, `PPB-0193`.  
33. **Beneficial Owner (BO) threshold in companies** (lowered from 25% to **10%** under 2023 PMLR amendment — critical in shareholder 60%/25%/15% case\!) — `PPB-0068`, `PPB-0063`, `PPB-1223`.  
34. **Counterfeit currency FIR threshold** (up to 4 notes in a single transaction \= consolidated monthly report to police; 5 or more notes \= immediate FIR) — `PPB-0210`, `PPB-0212`.  
35. **Duplicate Demand Draft timeline** (must be issued within a **fortnight / 14 days**; delay attracts FD-rate interest compensation) — `PPB-0337`, `PPB-0339`, `PPB-0340`.  
36. **NPA trigger timelines** (Term loan \> 90 days; CC/OD non-renewal/non-review \= **180 days**; short-duration crop \= 2 crop seasons vs long-duration crop \= 1 crop season; SMA-0/1/2 \= 1–30 / 31–60 / 61–90 days) — `PPB-0617`, `PPB-2047`, `PPB-2048`, `PPB-2055`.

### E. Near-Equal Terms & Concepts (9 pairs)

37. **BSBDA vs BSBDA Small Account** (Small Account has no OVD, max balance Rs 50,000, max annual credits Rs 1 lakh, max monthly withdrawals Rs 10,000, valid 12+12 months) — `PPB-0069`, `PPB-0145`, `PPB-0061`.  
38. **Mandate vs Power of Attorney (PoA)** (Mandate \= unstamped simple letter; PoA \= stamped deed, general/special) — `PPB-0220`, `PPB-0221`.  
39. **Indemnity (2 parties, primary liability) vs Guarantee (3 parties, secondary/co-extensive liability)** — `PPB-0677`, `PPB-1709`.  
40. **Bank Guarantee (BG — triggered on default) vs Letter of Credit (LC — primary payment mechanism on compliant documents)**; plus **Red Clause LC** (pre-shipment packing credit advance) vs **Green Clause LC** (also covers warehousing/storage) — `PPB-0684`, `PPB-1729`.  
41. **Bill Purchasing (demand/sight bills) vs Bill Discounting (usance bills)** — `PPB-0712`, `PPB-1762`.  
42. **Tandon Method I (25% of WCG; min CR 1.17:1) vs Method II (25% of TCA; min CR 1.33:1)** and **Gross WC (= TCA) vs Net WC (= TCA − TCL)** — `PPB-0483`, `PPB-1913`, `PPB-1927`.  
43. **Router (Layer 3, packet forwarding) vs Switch (Layer 2, MAC unicast) vs Hub (Layer 1, broadcast)**; **White Label ATM (non-bank, no bank logo) vs Brown Label ATM (outsourced hardware, sponsor bank logo)**; **RPO (data loss tolerance) vs RTO (downtime tolerance)** — `PPB-0841`, `PPB-2240`, `PPB-1805`, `PPB-1071`.  
44. **Data Warehouse vs Data Lake vs Data Mart**; **Authentication (who you are) vs Authorization (what you may do)**; **FinTech vs RegTech vs SupTech** — `PPB-2260`, `PPB-0886`, `PPB-2320`.  
45. **Ethics vs Values vs Morals**, **Terminal Values vs Instrumental Values**, and **Code of Ethics vs Code of Conduct** — `PPB-2330`, `PPB-1094`, `PPB-2335`, `PPB-2341`, `PPB-2343`.

---

## 4. Sums & Cases — Every Type, Inputs Given, What He Leaves Out, Proof `qid`s

### A. All 13 Sum Families (83 `sum` rows; 75 in Module B, 8 in Module A)

| # | Sum Type | Inputs Usually Given | What the Examiner Leaves Out on Purpose | Proof `qid`s |
| ----: | :---- | :---- | :---- | :---- |
| 1 | **Net Working Capital & Current Ratio** | List of CA & CL items (or CR \+ NWC to back-solve CL) | Mixes fixed assets/long-term debt into list as distractors; omits TCA so you must solve algebraically (`CR = 1.2, NWC = 12L -> CL = 60L`) | `PPB-0477`, `PPB-0479`, `PPB-0480`, `PPB-1896` |
| 2 | **Nayak Committee Turnover Method** | Prior-year turnover \+ % growth (or projected turnover), optional existing NWC | Omits the **25% TWC / 5% borrower margin / 20% bank finance** ratios; tests whether higher existing NWC reduces bank limit | `PPB-0478`, `PPB-1902`, `PPB-1905`, `PPB-1907`, `PPB-1908`, `PPB-1926` |
| 3 | **Tandon Committee MPBF (Methods I & II)** | TCA and OCL (other current liabilities excl. bank borrowing) | Omits the **25% of WCG (Method I)** vs **25% of TCA (Method II)** formula and minimum CR (1.17 vs 1.33) | `PPB-1910`, `PPB-1916`, `PPB-0494` |
| 4 | **Operating Cycle & Holding Period** | Annual operating expenses/sales \+ operating cycle days (or RM/FG holding days) | Omits **365-day** (or 360-day) convention and whether to subtract creditor payment period | `PPB-0481`, `PPB-0482`, `PPB-0490`, `PPB-0492`, `PPB-0493`, `PPB-0495` |
| 5 | **Cash Budget Method** | 3-month projected cash inflows & outflows | Requires spotting peak monthly cash deficit rather than end-of-quarter net cash | `PPB-1897`, `PPB-1898` |
| 6 | **NPA Provisioning (Standard/Sub-std/D1/D2/D3 \+ ECGC/CGTMSE)** | Outstanding balance, NPA date/category, realisable security, ECGC/CGTMSE % | Omits the statutory % table (15%/25%/40%/100%) and the **order of deduction** (security first, guarantee % only on balance shortfall, 100% on residual unsecured) | `PPB-0633`, `PPB-2063`, `PPB-2064`, `PPB-2065`, `PPB-2066`, `PPB-2067`, `PPB-2069`, `PPB-2071`, `PPB-2077`, `PPB-2083` |
| 7 | **Drawing Power (DP) & CC Turnover Ratio** | Sanctioned CC limit, stock value, margin %, unpaid creditors (or CC limit & turnover) | Omits that **DP is capped at Sanctioned Limit** (if computed DP \> CC limit, answer \= CC limit\!) and that unpaid creditors are deducted before applying margin | `PPB-0534`, `PPB-0535`, `PPB-0536`, `PPB-0537`, `PPB-1957` |
| 8 | **ANBC & PSL Targets / Sub-Targets** | ANBC (e.g., 5,200 for a UCB) | Omits the revised **60% UCB overall PSL target**, MSE 7.5%, and Weaker Sections sub-target % | `PPB-0741`, `PPB-2099`, `PPB-2114`, `PPB-2115`, `PPB-2116` |
| 9 | **Kisan Credit Card (KCC) 1st-Year & 5th-Year Limit** | Acreage/hectares of 2 crops \+ Scale of Finance per acre/ha | Omits the **\+10% post-harvest/household** \+ **\+20% farm maintenance** add-ons and the **\+10% annual escalation** for Years 2–5 | `PPB-0771`, `PPB-0772`, `PPB-2149`, `PPB-2150` |
| 10 | **Term Loan Project Finance & DSCR** | Project cost, promoter contribution, co-lender share (or fixed capital items) | Tests residual bank term-loan gap and DSCR formula `(PAT + Dep + Int) / (Int + Principal)` | `PPB-0523`, `PPB-0524`, `PPB-1931`, `PPB-1938` |
| 11 | **Garnishee / IT Attachment \+ Set-off / Lien** | Account balance at time of service, subsequent deposit, loan against FD with lien, order amount | Tests exact **time-of-service cutoff** (subsequent deposits excluded in Garnishee, included in IT Attachment) and **prior bank lien/set-off** deducted first | `PPB-1582`, `PPB-1583`, `PPB-1584`, `PPB-1335`, `PPB-1337` |
| 12 | **LTV (Housing / Gold Loan) & CRAR / Single-Borrower Exposure** | Property value & loan applied; or Capital funds & existing exposure; or Tier 1/2 & RWA | Omits RBI LTV slab (90% ≤ Rs 30L, 80% \> 30L–75L, 75% \> 75L) and LEF single-borrower 20% Tier-1 cap | `PPB-0732`, `PPB-1772`, `PPB-0573`, `PPB-1951`, `PPB-1955`, `PPB-2168` |
| 13 | **Net Clearing (CTS/RTGS) & NRO Repatriation FX Cap** | Inward/outward clearing \+ rejects/failures; or NRO balance in INR \+ USD/INR rate | Omits the **USD 1 million/FY** NRO cap (`1M × 93 = Rs 9.3 cr < Rs 10.5 cr`) and sign direction of inward vs outward net settlement | `PPB-1526`, `PPB-1348`, `PPB-1434`, `PPB-0526` |

### B. All 14 Case Families (177 `case` rows)

1. **Garnishee & Attachment Orders** (`PPB-0418`, `PPB-1586`–`PPB-1588`, `PPB-1339`, `PPB-1341`): Individual vs joint vs sole-prop account matching; accidental debit after service; priority of set-off.  
2. **Joint Accounts & Survivorship / Death** (`PPB-0171`, `PPB-1320`, `PPB-1321`, `PPB-1336`): "Any two jointly" when 1 of 3 dies; "Anyone or Survivor"; death notice before payment; nominee vs survivor.  
3. **Partnership, LLP, HUF & Company Death/Mandates** (`PPB-0103`, `PPB-0112`, `PPB-1272`, `PPB-1273`, `PPB-1477`, `PPB-0455`): Death of partner (stops firm account vs company director death does NOT stop company cheque\!); single partner stop-payment; LLP as partner; HUF coparcener succession.  
4. **KYC, Small Accounts & Beneficial Ownership** (`PPB-0061`, `PPB-0066`, `PPB-0068`, `PPB-1223`): Violated Small Account cap; Aadhaar consent/redaction; computing BOs from shareholding/partnership percentages (10% company vs 15% partnership).  
5. **FIU-IND Threshold Aggregation (CTR/NTR/CCR/CBWTR)** (`PPB-0051`, `PPB-1215`, `PPB-1220`): Splitting cash deposits across one month (e.g., Rs 4L \+ 3L \+ 4L \= Rs 11L \> Rs 10L triggers CTR; NGO receiving Rs 6L \+ 5L \= Rs 11L triggers NTR\!).  
6. **Safe Deposit Lockers** (`PPB-0381`, `PPB-1534`, `PPB-1535`, `PPB-1540`): Flood/earthquake (no bank liability) vs burglary/negligence (100× rent); E or S death; joint locker nomination.  
7. **Cheques, Endorsements, Dishonour & CTS** (`PPB-1460`, `PPB-1473`, `PPB-1478`, `PPB-1494`, `PPB-1495`, `PPB-0191`, `PPB-1342`, `PPB-1518`): Bearer cheque endorsed to minor; words vs figures (s. 18 NI Act \= words prevail); closing account same day \= dishonour u/s 138; lost DD duplicate formalities.  
8. **Counterfeit Currency & Secrecy/RTI** (`PPB-0212`, `PPB-1225`, `PPB-1577`, `PPB-1580`): Impounding fake notes (never return to customer; ≤4 vs ≥5 notes); court compulsion overrides secrecy, third-party RTI does not.  
9. **Security Charges & Lien** (`PPB-0583`, `PPB-2014`, `PPB-2016`, `PPB-0226`, `PPB-1384`): Pledge vs safe-custody goods (no general lien on safe-custody/specific-purpose items); unauthorized sale of hypothecated stock.  
10. **NPA, SMA, Upgrades & Govt-Guaranteed Loans** (`PPB-0628`, `PPB-0629`, `PPB-2054`, `PPB-2058`): Central Govt guarantee (NPA only if repudiated, though income recognition stops\!) vs State Govt guarantee (normal 90-day NPA); full arrear clearance upgrades account immediately; SMA-0/1/2 date counting.  
11. **MSME Classification & CGTMSE** (`PPB-2170`–`PPB-2172`, `PPB-2180`, `PPB-2181`, `PPB-2191`, `PPB-2192`): Applying revised 1 April 2025 limits, deducting export turnover, clubbing two firms under one PAN, composite criterion (if either investment OR turnover breaches slab, moves up\!).  
12. **Trade Finance — Letters of Credit & Overdraft** (`PPB-1728`, `PPB-1734`, `PPB-1656`, `PPB-1884`): Back-to-Back LC; Sight vs D/A bill purchase; checking available OD headroom (`80,000 − 18,000 = 62,000 >= 60,000` → honour\!).  
13. **Foreign Exchange (LRS & NRE Loans) & COPRA** (`PPB-1411`, `PPB-1413`, `PPB-0261`, `PPB-0434`, `PPB-1625`): Unutilised forex return timeline; rupee loan against NRE FD cannot be repatriated outside India; beneficiary/giftee eligibility under COPRA 2019.  
14. **Workplace Ethical Dilemmas (Module D)** (`PPB-1134`, `PPB-1135`, `PPB-2348`): Supervisor pressuring junior to clear ineligible friend's loan, ignore regulatory breach, or accept bribe for tax evasion.

---

## 5. The Next Paper (May 2027, Rules as at 31 Dec 2026\) — 12 Forms a Definition Learner Would Fail

1. **Multi-step NPA Provisioning with Security \+ ECGC/CGTMSE Deduction Order**  
   - *Q:* A Rs 20 lakh loan is in Doubtful-2 (2 years) with Rs 8 lakh realisable security and 50% CGTMSE cover on the shortfall. What total provision is required?  
   - *Ans:* Secured \= Rs 8L × 40% \= Rs 3.20L. Shortfall \= `20L − 8L = 12L`. CGTMSE covers 50% of 12L \= Rs 6L (zero provision). Net unsecured \= `12L − 6L = Rs 6L` × 100% \= Rs 6.00L. Total \= **Rs 9.20 lakh**.  
2. **Revised 1 April 2025 MSME Composite Classification \+ Export Exclusion \+ Same-PAN Clubbing**  
   - *Q:* Under one PAN, a proprietor runs two units with combined plant & machinery investment of Rs 20 crore and total turnover of Rs 120 crore (including Rs 30 crore exports). Classify the enterprise under rules effective 1 April 2025.  
   - *Ans:* Same PAN → clubbed. Net turnover \= `120 − 30 = Rs 90 crore` (≤ Rs 100 crore Small cap); Investment \= Rs 20 crore (≤ Rs 25 crore Small cap). Classified as **Small Enterprise**.  
3. **Time-of-Service Garnishee Order \+ Prior Set-Off \+ Subsequent Deposit**  
   - *Q:* At 11:30 AM, a savings account has Rs 2,00,000; the customer owes Rs 50,000 on an overdue personal loan. A Garnishee Order for Rs 1,80,000 arrives at 11:35 AM, and Rs 40,000 is deposited at 2:00 PM. How much is attached?  
   - *Ans:* Bank exercises prior right of set-off (Rs 50,000), leaving Rs 1,50,000 at service time. Subsequent deposit (Rs 40,000) is NOT covered by a Garnishee Order. Amount attached \= **Rs 1,50,000**.  
4. **Beneficial Owner (BO) Identification Under Amended PMLR (10% Company vs 15% Partnership)**  
   - *Q:* In a private limited company, four individuals hold 55%, 22%, 14%, and 9% shares. Who are the Beneficial Owners?  
   - *Ans:* Under the amended PMLR (10% threshold for companies), the three holders with **55%, 22%, and 14%** are Beneficial Owners (the 9% holder is not).  
5. **FIU-IND Monthly Aggregation (CTR vs NTR)**  
   - *Q:* A registered charitable NGO deposits Rs 4 lakh cash on 3 May, Rs 3.5 lakh on 14 May, and Rs 3.5 lakh on 27 May. Which FIU-IND report(s) must the bank file?  
   - *Ans:* Aggregate cash in one month \= Rs 11 lakh (\> Rs 10 lakh) → triggers **CTR** AND because it is a Non-Profit Organisation receiving \> Rs 10 lakh in a month, triggers **NTR** (Non-Profit Organisation Transaction Report).  
6. **Central vs State Government-Guaranteed NPA Dual-Treatment Case**  
   - *Q:* Two term loans are 180 days overdue: Loan X has a Central Government guarantee (not invoked/repudiated); Loan Y has a State Government guarantee (not invoked). Classify both for asset classification and income recognition.  
   - *Ans:* **Loan X (Central Govt):** remains **Standard** for asset classification (until repudiated), but **interest cannot be recognised on accrual basis**. **Loan Y (State Govt):** classified as **NPA** after 90 days (no asset-classification exemption).  
7. **Reverse-Engineered Working Capital (Current Ratio \+ NWC → Current Liabilities & Tandon MPBF)**  
   - *Q:* A firm has Current Ratio \= 1.25 and Net Working Capital \= Rs 15 lakh. Find its Current Liabilities and Current Assets.  
   - *Ans:* `CA − CL = 15L` and `CA = 1.25 CL` → `0.25 CL = 15L` → `CL = Rs 60 lakh`, `CA = Rs 75 lakh`.  
8. **Drawing Power Cap Against Sanctioned Limit \+ Unpaid Creditors**  
   - *Q:* Sanctioned CC limit \= Rs 40 lakh; stock \= Rs 70 lakh; unpaid trade creditors \= Rs 10 lakh; margin \= 25%. What is the usable Drawing Power?  
   - *Ans:* Paid stock \= `70 − 10 = Rs 60 lakh`. After 25% margin \= `60 × 0.75 = Rs 45 lakh`. Capped at sanctioned limit → **Rs 40 lakh**.  
9. **KCC 1st-Year vs 5th-Year Compounded Escalation Limit**  
   - *Q:* A farmer's Year-1 short-term crop cost (Area × Scale of Finance) is Rs 1,00,000. Adding 10% post-harvest/household and 20% farm maintenance gives Year-1 limit \= Rs 1,30,000. With 10% annual cost escalation for Years 2–5, what is the Year-2 limit?  
   - *Ans:* Year-2 limit \= `1,30,000 × 1.10` \= **Rs 1,43,000** (and continues compounding 10% each year through Year 5).  
10. **4-Statement Mixed-Law Trap (Company Director Death vs Partner Death \+ Joint Account Death)**  
    - *Q:* Which statements are correct? (1) Death of a company director who signed a cheque revokes the cheque. (2) Death of a partner who signed a firm cheque does not revoke it if presented in good faith, though firm account operations stop. (3) In a 3-holder "Any Two Jointly" account, if one dies, the surviving two can keep operating without fresh mandate. (4) In an "Either or Survivor" account with a nominee, the survivor beats the nominee.  
    - *Ans:* **(2) and (4) only** (company is a perpetual legal person so director's death does NOT revoke a valid company cheque; in "Any Two Jointly" death of one holder stops operation until settled with legal heirs).  
11. **4-Item Statute / Charge Matching Grid**  
    - *Q:* Match: (A) Gold loan, (B) Car loan, (C) LIC policy loan, (D) Housing loan — with (1) Assignment (TPA s. 130), (2) Mortgage (TPA s. 58), (3) Pledge (Contract Act s. 172), (4) Hypothecation (SARFAESI s. 2(1)(n)).  
    - *Ans:* **A-3, B-4, C-1, D-2**.  
12. **NRO FX Repatriation Cap & UCB Revised PSL Sub-Target Sum**  
    - *Q:* An UCB has ANBC of Rs 4,000 crore under revised April 2025 RBI PSL norms. Calculate its overall PSL target (60%) and Micro Enterprises sub-target (7.5%).  
    - *Ans:* Overall PSL \= `4,000 × 60% = Rs 2,400 crore`; Micro Enterprises \= `4,000 × 7.5% = Rs 300 crore`.

---

## 6. What This Means for the Teacher (Beginner Bank Officer, No Commerce Background)

### A. Five Non-Negotiable Teaching Rules for PPB

1. **Never teach a definition without its operational trigger and boundary test:** Plain definitions dropped from 50.6% to 22.6% of non-topic questions. Every concept (e.g., Banker's Lien, Small Account, BO, SMA-2) must immediately be tested on a 2-line branch counter scenario ("A customer walks in with X — do you pay, freeze, or report?").  
2. **Teach the exact April 2025 / Dec 2026 numbers side-by-side with the old numbers marked "OLD":** Over 27% of 2026-Nov non-topic questions test exact figures. Learners using 2023 notes fail on revised MSME slabs (1 Apr 2025), revised PSL housing/UCB limits (1 Apr 2025), 10% company BO threshold, and CTS continuous clearing.  
3. **Drill the 6 recurring Module B calculator recipes twice per class:** Working capital (NWC/CR, Nayak 25/5/20, Tandon I vs II), Drawing Power (deduct creditors → apply margin → cap at CC limit), NPA provisioning (security first → ECGC/CGTMSE on shortfall → residual 100%), KCC (+10% \+20%, then \+10%/yr), ANBC/PSL %, and LTV/NRO FX cap account for almost every Module B sum. Beginners without commerce backgrounds need basic `+ − × ÷ %` keystrokes, not accounting jargon.  
4. **Teach "death / attachment / stop-payment" as one unified branch-desk decision tree:** Module A cases repeatedly test who gets paid when someone dies, divorces, defaults, or is served a court/tax order. Teaching these as isolated textbook chapters causes fatal mix-ups between Garnishee vs IT Attachment, Survivor vs Nominee, and Partner vs Director death.  
5. **Respect the 99 never-asked sub-topics:** Cover them as crisp 1-line cards (especially statutory ones like B10.5–B10.16 guarantee discharge rules or A20.13–A20.17 COPRA appeals) rather than spending full lectures on them — spend deep class time on the Top 60 returning sub-topics.

### B. Sub-Topics That Belong in One Class Because the Examiner Mixes Them

1. **`A1.2`–`A1.7` \+ `A7.3`–`A7.5` \+ `A18.3` \+ `A5.8` (Relationships, Lien, Set-Off, Appropriation, Garnishee & IT Attachment):** Mixed directly in `PPB-0232`, `PPB-1335`, `PPB-1337`, `PPB-1385`, `PPB-1391`, `PPB-1583`.  
2. **`A2.1` \+ `A2.3` \+ `A2.11` \+ `A3.1` (Money Laundering Stages, KYC/CAP, Small Accounts, BO % & FIU-IND CTR/NTR/STR):** Mixed in `PPB-0040`, `PPB-0051`, `PPB-0061`, `PPB-0068`, `PPB-1215`, `PPB-1231`.  
3. **`A4.1` \+ `A4.2` \+ `A5.5` \+ `A5.6` \+ `A15.10` (Minors, HUF/Firm/LLP/Company Death, Joint Mandates, Nomination & Lockers):** Mixed in `PPB-0174`, `PPB-1272`, `PPB-1320`, `PPB-1324`, `PPB-1513`, `PPB-1535`.  
4. **`A8.5` \+ `A9.1` \+ `A9.4` \+ `A10.1` (LRS, NRE/NRO/FCNR(B), Repatriation Caps, RFC & EEFC):** Mixed in `PPB-0257`, `PPB-1434`, `PPB-1435`, `PPB-1445`.  
5. **`A15.5` \+ `A15.6` \+ `C5.2` \+ `C3.2` \+ `C3.3` (NEFT, RTGS, IMPS, UPI, NFS, ATMs & Cards/NFC/POS):** Mixed in `PPB-0981`, `PPB-1524`, `PPB-1527`, `PPB-1800`, `PPB-1822`.  
6. **`B1.4` \+ `B2.4` \+ `B3.4` (CC/OD, Working Capital — NWC/Nayak/Tandon/Operating Cycle — and Drawing Power):** Mixed in `PPB-0479`, `PPB-0483`, `PPB-0535`, `PPB-1907`, `PPB-1910`.  
7. **`B5.4` \+ `B9.2` \+ `B10.17` \+ `B11.1` \+ `B11.3` \+ `B13.2`–`B13.3` (Charges, Indemnity vs Guarantee, BG vs LC, LC Types, Bill Purchase vs Discounting):** Mixed in `PPB-0586`, `PPB-0588`, `PPB-0684`, `PPB-1709`, `PPB-1729`, `PPB-1762`, `PPB-2001`, `PPB-2012`.  
8. **`B7.1` \+ `B7.6` \+ `B7.7` \+ `B18.11` (NPA Triggers, SMA/Govt-Guarantee Classification, Provisioning & ECGC/CGTMSE Cover):** Mixed in `PPB-0629`, `PPB-2058`, `PPB-2065`, `PPB-2071`, `PPB-2191`.  
9. **`B15.2` \+ `B15.3` \+ `B16.4` \+ `B16.7` \+ `B18.2` \+ `B20.3`–`B20.5` (PSL Targets/Housing, KCC, PMFBY, Revised MSME & SHG-Bank Linkage):** Mixed in `PPB-0742`, `PPB-0758`, `PPB-2114`–`PPB-2116`, `PPB-2172`, `PPB-2181`.  
10. **`C1.2` \+ `C1.5` \+ `C4.1` \+ `C6.5` \+ `C7.2` \+ `C7.9` (Networks/OSI, Data Warehouse/Lake/Mart, Cyber Threats, AI/CBDC & RPO/RTO):** Mixed in `PPB-0841`, `PPB-0851`, `PPB-1017`, `PPB-1045`, `PPB-1071`, `PPB-2260`.  
11. **`D1.1` \+ `D1.2` \+ `D1.4` \+ `D2.1` \+ `D2.4` \+ `D2.11` (Values/Ethics/Morals, Codes & Workplace Ethical Dilemmas):** Mixed in `PPB-1094`, `PPB-1134`, `PPB-2330`, `PPB-2335`, `PPB-2341`, `PPB-2343`.