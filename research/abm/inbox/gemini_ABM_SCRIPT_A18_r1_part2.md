# ABM_SCRIPT_A18 r1 — Part 2: Facts, Bank Coverage, Double-Checked Sums, Blind Listening Pass & Uncertainties

- **Companion script:** from_gemini_ABM_SCRIPT_A18_r1.md (111 spoken lines, 4,730 spoken words, 0 lint issues)

- **Syllabus:** A4.1 (Scatter Diagrams), A4.2 (Correlation — Pearson r, raw totals & covariance forms, Spearman ρ without ties and with ties, Coefficient of Determination r², Standard Error SE(r) vs Probable Error PE)

- **Date:** 23 December 2026 (IST) · Author: Gemini 3

## 1. Verified Facts Table (Opened Primary Sources, Verbatim ≤ 25-Word Quotes)

Every URL below was opened and verified directly in this session. Note: facts_ab_r1.md row A4.1 #1 cited an unopened eGyanKosh PDF (Unit-14.pdf); it is replaced here with the opened OpenStax 2e §12.2 primary page ([F1]–[F2]).

| **ID** | **Fact / Formula**                                                                                                                                                                                                                                                                   | **Script Lines**           | **Opened Primary Source URL**                                                                                                                                                                                                                               | **Verbatim Quote (≤ 25 words)**                                                                                                                         |
|--------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| [F1] | Scatter plots display the relation between paired x and y variables and show direction (high with high / high with low).                                                                                                                                                             | N011–N015                  | [<u>https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots</u>](https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots)                                                                                     | "A scatter plot shows the direction of a relationship between the variables."                                                                           |
| [F2] | Linear strength depends on closeness to a straight line, except a flat horizontal line which shows no relationship.                                                                                                                                                                  | N016–N017                  | [<u>https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots</u>](https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots)                                                                                     | "The linear relationship is strong if the points are close to a straight line, except in the case of a horizontal line where there is no relationship." |
| [F3] | Pearson r measures strength and direction of linear association, strictly bounded by −1 ≤ r ≤ 1; r = 0 can still hide a curved pattern.                                                                                                                                              | N018–N020, N025–N027       | [<u>https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation</u>](https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation)                                                                       | "The value of r is always between –1 and +1: –1 ≤ r ≤ 1."                                                                                               |
| [F4] | Pearson r raw-totals formula r = [nΣ(xy) − (Σx)(Σy)] / √([nΣx² − (Σx)²][nΣy² − (Σy)²]) and sign matches regression slope b.                                                                                                                                                    | N028, N050–N054, N093–N096 | [<u>https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation</u>](https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation)                                                                       | "The sign of r is the same as the sign of the slope, b, of the best-fit line."                                                                          |
| [F5] | Correlation is symmetric (r_xy = r_yx) and invariant to shifting or rescaling either variable (+, −, ×, ÷).                                                                                                                                                                          | N028                       | [<u>https://people.richland.edu/james/lecture/m170/ch11-cor.html</u>](https://people.richland.edu/james/lecture/m170/ch11-cor.html)                                                                                                                         | "r does not change if the scale on either variable is changed."                                                                                         |
| [F6] | Strong correlation does not imply causation (lurking/third variable, reverse causation, or coincidence).                                                                                                                                                                             | N029, N098–N099            | [<u>https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation</u>](https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation)                                                                       | "Strong correlation does not suggest that x causes y or y causes x."                                                                                    |
| [F7] | Spearman rank correlation ρ_s = 1 − 6Σd² / (n(n² − 1)) measures monotonic relationships on ranked data; curved non-monotonic (quadratic) data can yield ρ ≈ 0.                                                                                                                       | N055–N067                  | [<u>https://library.virginia.edu/data/articles/correlation-pearson-spearman-and-kendalls-tau</u>](https://library.virginia.edu/data/articles/correlation-pearson-spearman-and-kendalls-tau)                                                                 | "Spearman correlation measures the strength and direction of monotonic relationships, where both variables consistently move in the same direction."    |
| [F8] | Coefficient of determination r² (as a %) is variation in y explained by x; 1 − r² is unexplained variation.                                                                                                                                                                          | N068–N072, N098–N100       | [<u>https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation</u>](https://openstax.org/books/introductory-statistics/pages/12-3-the-regression-equation)                                                                       | "The variable r2 is called the coefficient of determination and is the square of the correlation coefficient, but is usually stated as a percent"       |
| [F9] | Testing significance of r uses t = r √((n − 2)/(1 − r²)) with df = n − 2, giving SE(r) = √((1 − r²)/(n − 2)) (A_status.md governing rule). Classic Probable Error PE = 0.6745 × (1 − r²)/√n is kept distinct on the same card (facts_ab_r1.md A4.2 / eGyanKosh Unit 17 0.6745 × SE). | N073–N084, N101–N104       | [<u>https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient</u>](https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient) | "The p-value is calculated using a t-distribution with n - 2 degrees of freedom."                                                                       |

## 2. Full bank.csv Coverage Table (A4.1, A4.2 & Cross-Tagged Correlation Rows)

Total matching rows scanned in downloads/bank.csv: **92 rows** (20 tagged A4.1, 50 tagged A4.2, 22 cross-tagged under other syllabus IDs).

| **Bank Tag / Row(s)**                                                                | **Question Pattern in bank.csv**                                                                                                                                         | **Covered in A18?**                                     | **Script Lines / Routing Note**                          |
|--------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|----------------------------------------------------------|
| A4.1 (20 rows; e.g., Rows 537, 559, 593–594; note Row 536 is mis-tagged probability) | Scatter plot reading (direction, linear vs curved, outliers) & paired-observation correlation caselets                                                                   | **Yes** (mis-tagged probability rows belong to A09/A11) | N011–N023, N030–N043, N087–N089                          |
| A4.2 (50 rows; e.g., Rows 556, 557, 560, 561, 563)                                   | Direct Pearson r formula, r = Cov(X,Y)/(SD_X·SD_Y), interpreting r = −0.96 / r = 0.85, 5-pair numericals, r², Spearman rank correlation (no ties & ties), Probable Error | **Yes (100%)**                                          | N024–N084, N087–N104                                     |
| A3.1 Row 311 (audit Row 10)                                                          | Cov(X,Y) = 24, SD_X = 4, SD_Y = 5 → impossible r = 1.20                                                                                                                  | **Yes — explicitly taught & trapped**                   | N027, N047, N090–N092 (Case Q2: 28 / 25 = 1.12 rejected) |
| A3.2 Rows 330–331                                                                    | Interpreting r = −0.96 (strong negative linear correlation)                                                                                                              | **Yes**                                                 | N027, N043, N098–N099                                    |
| A5.1 Row 663 (3 rows)                                                                | Range of correlation coefficient −1 ≤ r ≤ +1                                                                                                                             | **Yes**                                                 | N027, N047, N090–N092                                    |
| A6.2 Row 790 (4 rows)                                                                | 5-question correlation case study                                                                                                                                        | **Yes**                                                 | N085–N105 (Wainganga Bank, Amravati)                     |
| A6.6 Row 837                                                                         | Correlation from covariance and standard deviations                                                                                                                      | **Yes**                                                 | N045–N049                                                |
| A7.2 Row 919 / audit Row 22 (SE(r))                                                  | Standard error of correlation SE(r) = √((1 − r²) ÷ (n − 2))                                                                                                              | **Yes (per A_status.md)**                               | N073–N084                                                |
| A4.3 (3 rows) & A4.4 (2 rows)                                                        | Regression line y = a + bx & r = ±√(b_yx · b_xy)                                                                                                                         | Deferred to **A19**                                     | Noted in header "Not in this video" & preview N110       |
| C7.1 Row 2978 / C8.6 Row 3250                                                        | Credit VaR correlation / corporate resolution (Module C)                                                                                                                 | Out of Module A scope                                   | Module C                                                 |

## 3. Double-Checked Sums (Two Independent Methods + Basic 8-Function Calculator Steps)

1.  **Warm-up (A17 Homework, N003–N005):** 95% CI [₹38 lakh, ₹46 lakh].

    - *Method 1 (Midpoint & half-width):* x̄ = (38 + 46) ÷ 2 = 84 ÷ 2 = ₹42 lakh; E = (46 − 38) ÷ 2 = 8 ÷ 2 = ₹4 lakh.

    - *Method 2 (Reconstruct CI):* 42 − 4 = 38, 42 + 4 = 46 (exact match).

2.  **Teacher Sum 1 — Pearson r & r² from 5 pairs (Lucknow, N030–N038, N072):** X = [2, 4, 6, 8, 10], Y = [10, 13, 18, 21, 28].

    - *Method 1 (Deviations):* x̄ = 6, ȳ = 18; dx = [−4, −2, 0, +2, +4], dy = [−8, −5, 0, +3, +10]; Σdx² = 40, Σdy² = 198, Σ(dx·dy) = 88.

      - Calculator: 40 × 198 = 7920 → √ = 88.9944 → 88 ÷ 88.9944 = +0.9888. r² = 0.9888² = 0.9778 (97.78% explained, 2.22% unexplained).

    - *Method 2 (Raw sums):* ΣX = 30, ΣY = 90, ΣX² = 220, ΣY² = 1818, ΣXY = 628. Num = 5(628) − 30(90) = 440; Den = √[(1100 − 900)(9090 − 8100)] = √(200 × 990) = √198000 = 444.9719; r = 440 ÷ 444.9719 = +0.9888 (exact match).

3.  **Learner Sum 1 — Pearson r from 5 pairs (Training vs Complaints, N039–N043):** X = [1, 2, 3, 4, 5], Y = [10, 9, 6, 4, 1].

    - *Method 1 (Deviations):* x̄ = 3, ȳ = 6; dx = [−2, −1, 0, +1, +2], dy = [+4, +3, 0, −2, −5]; Σdx² = 10, Σdy² = 54, Σ(dx·dy) = −23.

      - Calculator: 10 × 54 = 540 → √ = 23.2379 → −23 ÷ 23.2379 = −0.9898.

    - *Method 2 (Raw sums):* ΣX = 15, ΣY = 30, ΣX² = 55, ΣY² = 234, ΣXY = 67. Num = 5(67) − 450 = −115; Den = √[(275 − 225)(1170 − 900)] = √(50 × 270) = √13500 = 116.1895; r = −115 ÷ 116.1895 = −0.9898 (exact match).

4.  **Teacher Sum 2 — Covariance & SDs (N046):** Cov(X,Y) = 18, SD_X = 5, SD_Y = 4.5.

    - *Method 1:* 5 × 4.5 = 22.5 → 18 ÷ 22.5 = +0.80.

    - *Method 2:* (18 ÷ 5) ÷ 4.5 = 3.6 ÷ 4.5 = +0.80 (exact match).

5.  **Learner Sum 2 — Covariance & SDs (N048–N049):** Cov(X,Y) = −12.6, SD_X = 3.5, SD_Y = 6.

    - *Method 1:* 3.5 × 6 = 21 → −12.6 ÷ 21 = −0.60.

    - *Method 2:* (−12.6 ÷ 6) ÷ 3.5 = −2.1 ÷ 3.5 = −0.60 (exact match).

6.  **Teacher Sum 3 — Raw Totals (N051–N054):** n = 5, ΣX = 20, ΣY = 30, ΣX² = 90, ΣY² = 200, ΣXY = 134 (underlying pairs X = [2,3,4,5,6], Y = [3,5,6,7,9]).

    - *Method 1 (Raw totals):* Num = 5(134) − 20(30) = 670 − 600 = 70; X-piece = 450 − 400 = 50; Y-piece = 1000 − 900 = 100; 50 × 100 = 5000 → √ = 70.7107 → 70 ÷ 70.7107 = +0.9899.

    - *Method 2 (Deviations on underlying pairs):* Σdx² = 10, Σdy² = 20, Σdx·dy = 14; 14 ÷ √200 = 14 ÷ 14.1421 = +0.9899 (exact match).

7.  **Teacher Sum 4 — Spearman ρ No Ties (N057–N059):** R_x = [1, 2, 3, 4, 5], R_y = [1, 3, 2, 5, 4].

    - *Method 1 (Rank formula):* d = [0, −1, +1, −1, +1], Σd² = 4; 6 × 4 = 24; 5 × 24 = 120; 24 ÷ 120 = 0.20; ρ = 1 − 0.20 = +0.80.

    - *Method 2 (Pearson r on ranks):* Σ(R_x − 3)² = 10, Σ(R_y − 3)² = 10, Σ(R_x − 3)(R_y − 3) = 8; r = 8 ÷ 10 = +0.80 (exact match).

8.  **Teacher Sum 5 — Spearman ρ With Tie m = 2 (N062–N064):** R_x = [1, 2.5, 2.5, 4, 5], R_y = [1, 2, 3, 5, 4].

    - *Method 1 (Standard tie-adjusted formula):* d = [0, +0.5, −0.5, −1, +1], Σd² = 2.5; tie adjustment (2³ − 2)/12 = 0.5; 2.5 + 0.5 = 3; 6 × 3 = 18; 18 ÷ 120 = 0.15; ρ = 1 − 0.15 = +0.85.

    - *Method 2 (Algebraic expansion):* 1 − (6 × 2.5 + 3)/120 = 1 − 18/120 = 102/120 = +0.85 (exact match).

9.  **Learner Sum 3 — Spearman ρ With Tie m = 2 (N065–N067):** R_x = [1, 2.5, 2.5, 4, 5], R_y = [1, 4, 2, 5, 3].

    - *Method 1:* d = [0, −1.5, +0.5, −1, +2], Σd² = 7.5; + 0.5 = 8; 6 × 8 = 48; 48 ÷ 120 = 0.40; ρ = 1 − 0.40 = +0.60.

    - *Method 2:* 1 − (45 + 3)/120 = 72/120 = +0.60 (exact match).

10. **Teacher Sum 6 — SE(r) & PE (N077–N080):** n = 52, r = 0.80.

    - *Method 1:* 1 − r² = 0.36. SE(r) = √(0.36 ÷ 50) = √0.0072 = 0.0849. PE = 0.6745 × 0.36 ÷ √52 = 0.24282 ÷ 7.21110 = 0.0337; 6 × PE = 0.2020 < 0.80 (significant).

    - *Method 2:* SE(r) = 0.6 ÷ √50 = 0.6 ÷ 7.07107 = 0.0849 (exact match). PE = 0.6745 × (0.36 ÷ 7.21110) = 0.6745 × 0.04992 = 0.0337 (exact match).

11. **Learner Sum 4 — r² & SE(r) (N082–N084):** n = 38, r = −0.60.

    - *Method 1:* r² = 0.36 (36%); 1 − r² = 0.64; n − 2 = 36; 0.64 ÷ 36 = 0.017778 → √ = 0.1333.

    - *Method 2:* √0.64 ÷ √36 = 0.8 ÷ 6 = 2/15 = 0.1333 (exact match).

12. **Case Q3 — Raw Totals (N093–N096):** n = 5, ΣX = 15, ΣY = 50, ΣX² = 55, ΣY² = 540, ΣXY = 134 (underlying pairs X = [1,2,3,4,5], Y = [12,14,10,6,8]).

    - *Method 1 (Raw totals):* Num = 5(134) − 15(50) = 670 − 750 = −80; X-piece = 275 − 225 = 50; Y-piece = 2700 − 2500 = 200; √(50 × 200) = √10000 = 100; r = −80 ÷ 100 = −0.80.

    - *Method 2 (Deviations on underlying pairs):* Σdx² = 10, Σdy² = 40, Σdx·dy = −16; r = −16 ÷ √400 = −16 ÷ 20 = −0.80 (exact match).

13. **Case Q5 — PE & 6×PE Rule (N101–N103):** n = 25, r = +0.60.

    - *Method 1:* 1 − r² = 0.64; √25 = 5; 0.6745 × 0.64 = 0.43168; 0.43168 ÷ 5 = 0.0863; 6 × 0.086336 = 0.5180 < 0.60 (significant).

    - *Method 2:* (0.6745 ÷ 5) × 0.64 = 0.1349 × 0.64 = 0.0863 (exact match).

14. **A18 Homework (N109, answered in A19):** r = −0.60 → r² = 0.36 (36% explained), unexplained = 1 − 0.36 = 0.64 (64%).

## 4. Blind Listening Pass Log

- **Simulated listener check (audio-only, zero screen reliance):**

  - **Clarity: 9/10** — Every symbol (X, Y, r, dx, dy, n, d, m, ρ, SE, PE) is named aloud before any question uses it; every multi-number sum explicitly states it stands on the board with a 15 s hold and tells the listener to pause the video if needed; ear-only sums use at most 3 numbers (Cov = −12.6, SD_X = 3.5, SD_Y = 6; n = 38, r = −0.60; n = 25, r = +0.60).

  - **Flow: 9/10** — Smooth narrative progression from A17 homework → Lucknow five-month marketing/deposits puzzle → scatter diagram → Pearson r (pairs, covariance, totals) → Spearman ρ (no ties & tie) → r², SE(r) & PE → fresh Wainganga Bank Amravati 5-question case → 4-item recall & A19 regression handoff.

  - **Exam prep: 9/10** — Hits every high-frequency bank.csv pattern and all five documented exam traps (r vs r², |r| > 1, r ≈ 0 U-curve, Spearman tie term, SE(r) vs PE), with zero repeated answers between chapter checks and case questions.

- **Pre-upload lint edits applied (7 → 0 issues):**

  1.  Replaced banned word crisp in N019 with clean.

  2.  Replaced spoken underscores R_x / R_y in N058, N062, N063, N065, N066 with rank of X / rank of Y.

  3.  Replaced seconds in N093 with moments (never telling the listener a count of seconds).

  4.  Confirmed final automated lint: 111 spoken lines, 111 paired cues, 4,730 spoken words, 0 digits, 0 symbols/bold/inline tags/lesson codes/banned words, "The near miss is" count = 1, "past exam" count = 2.

## 5. Uncertainties & Governing Rules Noted

1.  **Standard Error of r vs Probable Error (A_status.md wins):** Indian banking guides sometimes print (1 − r²)/√n as the standard error of r (matching the older large-sample approximation behind PE = 0.6745 × (1 − r²)/√n). Per A_status.md, this script teaches SE(r) = √((1 − r²) ÷ (n − 2)) as the primary standard error and keeps PE = 0.6745 × (1 − r²) ÷ √n clearly separated on the same comparison card as a second, older measure.

2.  **Spearman tied-rank formula:** For small n with ties, the standard Indian textbook tie-adjusted shortcut ρ = 1 − 6(Σd² + Σ(m³ − m)/12) ÷ (n(n² − 1)) yields +0.8500 on the Lucknow tied example (N062–N064), whereas computing exact Pearson r directly on midranks yields +0.8721 (small-n discrepancy when only one column has ties). The script teaches the standard textbook (m³ − m)/12 formula tested in CAIIB ABM exams.
