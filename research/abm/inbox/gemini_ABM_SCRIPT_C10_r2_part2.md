# C10 (r2) · Part 2: Verification, Facts & Proof, Sums, and Blind Listening Log

## 0. Machine Checker Output (script_check.py)

$ python3 downloads/script_check.py from_gemini_ABM_SCRIPT_C10_r2.md

72 lines, 1930 spoken words, average 27 a line, 0 lines over 60 words

PASS



## 1. Facts & Proof Table

| **ID** | **Fact taught in script**                                                                                                                                                                                                  | **Exact Source & Reference**                                                                                           | **Official URL**                                                                                                        | **Opened**        | **Verbatim quote (≤25 words)**                                                                                                      |
|--------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------|-------------------|-------------------------------------------------------------------------------------------------------------------------------------|
| [F1] | Gross WC = Current Assets; Net WC = CA − CL; Permanent vs. Temporary (Seasonal) WC                                                                                                                                         | ICAI Board of Studies (BoS) Financial Management — Management of Working Capital, pp. 2, 47 (verified in C10 r1 part2) | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Management_of_Working_Capital_1649403401.pdf | yes (r1 verified) | "Working Capital (WC) = Current Assets (CA) – Current Liabilities (CL)" / "Permanent WC – always required irrespective of sales"    |
| [F2] | Operating / Working Capital Cycle = RM + WIP + FG + Debtors − Creditors; shorter cycle requires less working capital                                                                                                       | ICAI BoS Management of Working Capital, p. 10                                                                          | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Management_of_Working_Capital_1649403401.pdf | yes (r1 verified) | "Longer the Operating cycle, more working capital is required & vice versa"                                                         |
| [F3] | Cycles per year = 360 (or 365) ÷ Net Operating Cycle; Working Capital required = Annual Operating Outlay ÷ Cycles                                                                                                          | ICAI BoS Management of Working Capital, pp. 30, 33                                                                     | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Management_of_Working_Capital_1649403401.pdf | yes (r1 verified) | "Minimum operating cash = Total operating annual outlay/cash turnover"                                                              |
| [F4] | 25% NWC cushion in Current Assets corresponds to Current Ratio 1.33:1 (100 ÷ 75 = 1.33) — practical banking yardstick                                                                                                      | ICAI BoS Management of Working Capital, p. 47 (Tandon Committee)                                                       | https://live.icai.org/bos/vcc/pdf/08042022_Board_of_Studies__Academic__Management_of_Working_Capital_1649403401.pdf | yes (r1 verified) | "Suggests 25% of either working capital or current assets should be funded by long term funds"                                      |
| [F5] | Sarang Pumps unified module accounts (CA ₹400L, CL ₹320L, NWC ₹80L, LT Sources ₹970L − LT Uses ₹890L = ₹80L; RM 20d, WIP 10d, FG 16d, Dealers 41d, Suppliers 27d → Net 60d; Cash operating cost ₹1,650L → 6 cycles, ₹275L) | story_C.md (updated 23 Dec 2026)                                                                                       | Project internal canonical file (CAIIB/_gemini/abm_inputs/story_C.md)                                                  | yes               | raw material 20, work in progress 10, finished pumps 16 (46 together), dealers 41: gross cycle 87; suppliers 27: net cycle 60 days. |

## 2. bank.csv Coverage Table (C3.1, C3.2, C3.3)

| **Exam Skill (bank.csv C3.1–C3.3)**                                                              | **Covered in C10 r2?**                                               | **Where**            |
|--------------------------------------------------------------------------------------------------|----------------------------------------------------------------------|----------------------|
| Exact manufacturing operating cycle sequence (Cash → RM → WIP → FG → Debtors → Cash)             | Yes                                                                  | N003–N012            |
| Gross & Net Operating Cycle (subtracting Creditors) and rupee WC requirement (360-day & 365-day) | Yes (Sarang Pumps + 15-day saving + Sangli Mill + Wardha Case Q1–Q2) | N005–N037, N052–N057 |
| Gross WC vs. Net WC (CA − CL = LT Sources − LT Uses) and NWC Ratio (80 ÷ 400 = 20%)              | Yes (recalled NWC 80L + LT origin + 20% ratio)                       | N038–N044            |
| Permanent vs. Seasonal/Temporary WC and funding source (long-term vs. short-term)                | Yes (Faizan Shiroli scene + check)                                   | N045–N048            |
| 25% NWC cushion → Current Ratio 1.33:1 yardstick                                                 | Yes (2 calm lines)                                                   | N049–N050            |
| Dead/slow stock inflating Current Ratio & max additional short-term borrowing for target CR      | Yes (Wardha Case Q4–Q5)                                              | N060–N063            |

## 3. Double-Checked Sums (Two Independent Methods + Basic 8-Function Calculator)

| **Sum**                              | **Data**                                                                                     | **Method 1 (Basic 8-Function Calc)**                                                        | **Method 2 (Independent Check)** | **Script Lines** |
|--------------------------------------|----------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------|----------------------------------|------------------|
| **1. Sarang Pumps Cycle & WC**       | RM 20, WIP 10, FG 16, Dealers 41, Suppliers 27; Cost ₹1,400L + ₹250L = ₹1,650L; 360-day year | 20 + 10 + 16 + 41 = 87; 87 − 27 = 60; 360 ÷ 60 = 6; 1650 ÷ 6 = 275 → **₹275 lakh**          | 1650 × 60 ÷ 360 = 275            | N006–N024        |
| **2. Tejal 15-Day Dealer Saving**    | Dealers pay 15 days earlier → Net 45 days; ₹1,650L; 360-day year                             | 60 − 15 = 45; 360 ÷ 45 = 8; 1650 ÷ 8 = 206.25; 275 − 206.25 = 68.75 → **₹68.75 lakh saved** | 1650 × 15 ÷ 360 = 68.75          | N025–N030        |
| **3. Sangli Mill (Learner Sum)**     | RM 40, WIP 15, FG 20, Debtors 35, Creditors 37; Cost ₹500L; 365-day year                     | 40 + 15 + 20 + 35 = 110; 110 − 37 = 73; 365 ÷ 73 = 5; 500 ÷ 5 = 100 → **₹100 lakh**         | 500 × 73 ÷ 365 = 100             | N031–N037        |
| **4. Sarang Pumps NWC & Ratio**      | CA ₹400L, CL ₹320L (LT Sources ₹970L − LT Uses ₹890L)                                        | 400 − 320 = 80; 80 ÷ 400 × 100 = 20%                                                        | 970 − 890 = 80                   | N040–N044        |
| **5. Wardha Case Q2 (Extra WC)**     | Gross 120d, Creditors cut 30d → 15d (Net 90d → 105d); Cost ₹720L; 360-day year               | 120 − 15 = 105; 720 × 105 ÷ 360 = 210; 210 − 180 = 30 → **₹30 lakh extra**                  | 720 × 15 ÷ 360 = 30              | N056–N057        |
| **6. Wardha Case Q5 (Max Extra CL)** | CA ₹250L, CL ₹150L, min CR 1.25:1                                                            | 250 ÷ 1.25 = 200; 200 − 150 = 50 → **₹50 lakh extra**                                       | 250 ÷ (150 + 50) = 1.25          | N062–N063        |

## 4. Blind Listening Pass Log

- **Clarity:** 9 / 10

- **Flow & Pace:** 9 / 10

- **Key improvements over r1:**

  1.  Cut total spoken density cleanly to 1,930 words across 72 short lines (average 27 words/line, 0 lines over 60 words) around the single spine (*money leaves Mr. Mohite's pocket and comes back — how many days, and what does each day cost?*).

  2.  Aligned all Sarang Pumps figures strictly to story_C.md (20/10/16/41 − 27 = 60 days, ₹1,650L cost, 6 cycles = ₹275L; 15-day dealer reduction saves ₹68.75L).

  3.  Replaced Jalgaon (C01's town) with fresh **Wardha Commercial Bank, Wardha** (Nandkishore, Sunanda, Abhijit) and replaced the redundant case questions with all five requested angles (which stage to attack first, suppliers cutting credit, longer cycle vs. industry nature, dead stock inflating 2:1 CR, and permissible extra short-term borrowing at 1.25:1 CR).

  4.  Removed all banned/dramatic phrases ("near miss", "vital trap", "stop right here", "golden meaning"), dropped the jaggery sum, and kept the 1.33 bridge to two calm lines.
