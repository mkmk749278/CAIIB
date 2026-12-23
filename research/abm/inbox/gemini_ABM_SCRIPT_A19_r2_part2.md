# ABM Lesson A19 · Round 2 Part 2 — Machine Check, Round 2 Changes, Verified Sums & Listening Pass

## 0. script_check.py Output

131 lines, 4514 spoken words, average 34 a line, 0 lines over 60 words

PASS



## 1. Round 2 Changes (All 9 Points Addressed)

| **#** | **Round 2 Requirement**                                                                             | **What Changed in r2**                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|--------|-----------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1      | Story around Gomti Bank, Lucknow (Alka, Dheeraj, Farooq, Kalpana); remove lecture clichés           | Rebuilt end to end around Gomti Bank, Lucknow: Dheeraj settles A18 homework (r = -0.60), Kalpana asks what ₹12L of marketing brings, and every step grows out of a desk question or Dheeraj's natural mistake (σ_x vs σ_x², inverting Y on X, dividing SSE by n, Farooq's ₹50L extrapolation joke). Removed all lecture phrases ("Welcome back, officers", "part two of our class", "three iron rules", "twist one", "past exam papers test relentlessly"). |
| 2      | Pauses inside cues (· H: N s), never "take a quiet moment and run the keys"                         | Every learner check, case question, rapid exam check, and closing recall now carries its hold strictly inside the cue (H: 5 s for 1-item checks, 7 s for 2-item/test checks, 10–15 s for sums, 8 s for closing recall; 17 holds total). Removed "take a quiet moment and run the keys".                                                                                                                                                                     |
| 3      | Model cue form (> <num> S/C/B/N/G/M: ...) under every spoken line                                | Reformatted all 131 cue lines to match model_script_A02.md / model_script_A05.md (> 1 S: ..., > 2 C: ..., > 4 B: ..., etc.) with 0 malformed cues.                                                                                                                                                                                                                                                                                                       |
| 4      | Make case study mathematically consistent (SSE = 972, S_e = 9.86%)                                  | Updated the 12-branch case (σ_x = 5, σ_y = 15, Cov = 60 → r = 0.80, r² = 0.64, 1 − r² = 0.36) to SSE = 12 × 225 × 0.36 = 972 and S_e = √(972 ÷ 10) = √97.2 = 9.86% (N097, N111–N113).                                                                                                                                                                                                                                                                       |
| 5      | Check once, not three times                                                                         | Removed all repetitive "let us verify once more from scratch" loops; kept a second check only where it teaches a mathematical identity (verifying r via √(b_yx × b_xy) in Lucknow N069 and Warangal Q4 N109).                                                                                                                                                                                                                                               |
| 6      | First line of every sum tells why the banker wants it; last line tells what it means for the branch | Applied to every worked sum, learner sum, and all 5 case questions (e.g., Alka's ₹12L budget reply to Kalpana, regional fee-income forecast, retail desk increment push, Farooq's 16-hour staffing roster, queue wait-time teller decision, recovery follow-up, and Warangal provisioning buffer).                                                                                                                                                          |
| 7      | Fresh case bank, town, people (not Tungabhadra/Raghavendra) + fresh greeting/goodbye                | Moved case to **Indravati Bank, Warangal** — **Srinath** (Branch Manager), **Padmaja** (Credit Officer), **Tushar** (Audit Officer) — verified absent from greetings.md. Fresh time-neutral greeting (N002) and goodbye (N131), verified unused in greetings.md.                                                                                                                                                                                            |
| 8      | "per cent" in two words; say b y x / b x y once in words, then keep to plain words                  | Replaced all 22 spoken instances with two-word per cent (0 instances of percent). Introduced b y x once (N009) and b x y once (N049), then used plain words ("the slope of Y on X", "the slope of X on Y", "the standard error of estimate") throughout.                                                                                                                                                                                                    |
| 9      | Add 6 short exam-style questions at the end                                                         | Added **Six Quick Exam-Style Questions** (N114–N126) testing 6 distinct points untouched by earlier checks or the Warangal case: (1) unlabeled regression lines b_yx · b_xy ≤ 1, (2) solving intersection for (x̄, ȳ), (3) angle at r = 0 vs r = ±1, (4) unit independence, (5) impossible mixed-sign slopes, (6) OLS minimizing squared vs plain vertical errors.                                                                                           |

## 2. Double-Checked Sum Sheet (Python-Verified, 8-Function Calculator Only)

| **#** | **Sum**                                           | **Inputs**                                         | **Verified Result**                                                                                                                                                 |
|--------|---------------------------------------------------|----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| HW-in  | A18 Homework Check (N001)                         | r = -0.60                                          | r² = +0.36 (36% explained, 64% unexplained)                                                                                                                         |
| T1     | Lucknow Y on X + Forecast (N019–N025)             | n=5, x̄=6, ȳ=18, Σdx²=40, Σdy²=198, Σdx·dy=88       | b_yx = 88 ÷ 40 = 2.20, a = 18 − 13.20 = 4.80, ŷ = 4.80 + 2.20x, ŷ(12) = 31.20 crore                                                                                 |
| L1     | Learner Sum 1 (Y on X from Cov, N026–N034)        | Cov=108, σ_x=6, x̄=10, ȳ=45                         | σ_x²=36, b_yx=3.0, a=15, ŷ = 15 + 3x, ŷ(14) = 57 lakh                                                                                                               |
| T2     | Rearrange + Increment (N035–N039)                 | 5Y − 20X − 100 = 0, ΔY = 28                        | Y = 20 + 4X, b_yx = 4, ΔX = 28 ÷ 4 = 7                                                                                                                              |
| L2     | Learner Increment (N040–N042)                     | Y = 80 + 8X, ΔY = 20                               | ΔX = 20 ÷ 8 = 2.5                                                                                                                                                   |
| T3     | Lucknow X on Y (N052–N055)                        | Σdx·dy=88, Σdy²=198, x̄=6, ȳ=18                     | b_xy = 88 ÷ 198 = 0.4444, a' = 6 − 8 = −2.00, x̂ = −2.00 + 0.4444y                                                                                                   |
| L3     | Learner Sum 2 (X on Y from Cov, N059–N066)        | x̄=12, ȳ=30, Cov=20, σ_y=5                          | σ_y²=25, b_xy=0.80, a'=−12, x̂ = −12 + 0.80y, x̂(35) = 16 hours                                                                                                       |
| T4     | Lucknow r cross-check & Queue r (N069, N074–N076) | (a) 2.20, 0.4444; (b) -1.60, -0.40               | (a) r = +0.9888; (b) r = −√0.64 = −0.80                                                                                                                           |
| L4     | Learner Negative r (N077–N079)                    | b_yx = −1.25, b_xy = −0.20                         | r = −√0.25 = −0.50                                                                                                                                                  |
| T5     | Lucknow S_e (N085–N089)                           | n=5, Σdy²=198, b_yx=2.20, Σdx·dy=88                | SSE = 198 − 193.60 = 4.40, S_e = √(4.40 ÷ 3) = 1.2111 crore                                                                                                         |
| L5     | Learner Sum 3 (S_e, N090–N092)                    | n=6, SSE=16                                        | S_e = √(16 ÷ 4) = √4 = 2.00                                                                                                                                         |
| C1–C5  | **Indravati Bank, Warangal** (N096–N113)          | n=12, x̄=14%, ȳ=40%, Cov=60, σ_x=5, σ_y=15, SSE=972 | Q1: ŷ = 6.40 + 2.40x; Q2: ŷ(18) = 49.60% (50% = extrapolation); Q3: r = +0.80; Q4: b_xy = 0.2667 (2.40 × 0.2667 = 0.64 = r²); Q5: S_e = √(972 ÷ 10) = √97.2 = 9.86% |
| R1–R2  | Six Quick Checks Q1 & Q2 (N115–N118)              | Q1: Y=4+2X, X=1+0.3Y; Q2: Y=2+2X, Y=20−X           | Q1: 2 × 0.3 = 0.60 ≤ 1 (keep); Q2: 3x = 18 → x̄ = 6, ȳ = 14                                                                                                          |
| HW-out | A19 Homework (unchanged, N130)                    | Y = 10 + 0.8X, X = 5 + 0.5Y                        | r = +√(0.8 × 0.5) = +√0.40 = +0.6325                                                                                                                                |

## 3. Opened Primary Sources (Verified Verbatim in r1)

1.  **OpenStax — *Introductory Business Statistics 2e*, Section 13.4: The Regression Equation** (https://openstax.org/books/introductory-business-statistics-2e/pages/13-4-the-regression-equation, opened: yes): OLS minimizes squared residuals; line passes through (x̄, ȳ); degrees of freedom n - k = n - 2 for simple linear regression.

2.  **IGNOU eGyanKosh — *Statistical Methods-I*, Unit 14: Correlation and Regression Analysis** (https://egyankosh.ac.in/bitstream/123456789/22984/1/Unit-14.pdf, opened: yes): lines intersect at (x̄, ȳ); b_yx × b_xy = r²; common sign of r, b_yx, b_xy; angle 90° at r = 0 and coincide at r = ±1; rejecting unlabeled line assignment when b_yx · b_xy > 1.

## 4. Blind Listening Pass (First-Time Student on Phone)

- **Scores after fixes**: **Clarity: 9 / 10 · Flow: 9 / 10**

- **Issues caught and fixed during listening & machine check**:

  1.  **N004 (spoken list overload)**: Originally read all ten Lucknow figures aloud (9 commas). Fixed so the full 5-branch table stays on the board while the voice gives the smooth range ("two lakh up to ten lakh", "ten crore up to twenty-eight crore").

  2.  **N051, N068, N124 (filler phrase)**: Removed three instances of "exact same" caught by script_check.py.

  3.  **N102, N104 (line length > 60 words)**: Tightened both Warangal Q2 lines below 60 words so every spoken line averages 34 words with zero over-long breaths.

  4.  **Symbol fatigue**: Replaced repeated spoken letters (b y x, b x y, S e) with plain words ("the slope of Y on X", "the slope of X on Y", "the standard error of estimate") after a single first-use mention.

  5.  **Calculator pacing**: Every multi-step sum sits on a 12–15 s hold in its cue, and the two longer sums calmly remind the learner to pause the video if they want extra time.

## 5. Uncertainties

- **Denominator of S_e (n − 2 vs n)**: As noted in r1, IGNOU Unit 14 §14.5 prints descriptive √(SSE / n), while OpenStax §13.4 and CAIIB/IIBF exam convention use unbiased √(SSE / (n − 2)). This script teaches n − 2 consistently throughout.
