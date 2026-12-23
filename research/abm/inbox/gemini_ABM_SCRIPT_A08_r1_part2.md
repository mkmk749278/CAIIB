# ABM Lesson A08 — Part 2: Opened Sources, Bank Row Coverage, Double-Checked Sums & Blind Listening Audit

## 1. Facts with Opened Primary Sources

Every named formula, definition, bound, and classification in from_gemini_ABM_SCRIPT_A08_r1.md is verified against the following opened primary academic textbook sources:

1.  **Skewness definition & Mean–Median–Mode ordering** (Symmetrical: $text{Mean} = text{Median} = text{Mode}$; Positively/right skewed: $text{Mean} > text{Median} > text{Mode}$, extreme observations on right tail, bulk on left; Negatively/left skewed: $text{Mean} < text{Median} < text{Mode}$, extreme observations on left tail, bulk on right)

    - Source: IGNOU, *Unit 4: Measures of Skewness and Kurtosis*, §4.2, pp. 85–86 — [<u>https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf)

    - Corroboration: IGNOU, *Unit 16: Measures of Skewness*, §§16.2–16.3, pp. 2–4 & §16.6, p. 6 — [<u>https://egyankosh.ac.in/bitstream/123456789/13544/1/Unit-16.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/13544/1/Unit-16.pdf)

2.  **Karl Pearson's Coefficient of Skewness (Mode & Median forms, and bounds $pm 3$)**

    - $text{Sk}_1 = frac{text{Mean} - text{Mode}}{text{SD}}$; when mode is ill-defined, using $text{Mean} - text{Mode} approx 3(text{Mean} - text{Median})$, $text{Sk}_2 = frac{3(text{Mean} - text{Median})}{text{SD}}$; practical limits $pm 3$.

    - Source: IGNOU, *Unit 4: Measures of Skewness and Kurtosis*, §4.2.1, pp. 86–87 — [<u>https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf)

    - Corroboration: IGNOU, *Unit 16: Measures of Skewness*, §16.6, p. 7 & §16.9, p. 20 — [<u>https://egyankosh.ac.in/bitstream/123456789/13544/1/Unit-16.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/13544/1/Unit-16.pdf)

3.  **Bowley's Quartile Coefficient of Skewness (formula, bounds $pm 1$, open-ended applicability, middle 50% trade-off)**

    - $text{Sk}_B = frac{(Q_3 - M_d) - (M_d - Q_1)}{(Q_3 - M_d) + (M_d - Q_1)} = frac{Q_3 + Q_1 - 2M_d}{Q_3 - Q_1}$; range of variation $pm 1$; works for open-ended classes and unequal widths; uses middle 50% of data (ignores 25% at each extreme).

    - Source: IGNOU, *Unit 4: Measures of Skewness and Kurtosis*, §4.2.2, p. 88 — [<u>https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf)

    - Corroboration: IGNOU, *Unit 16: Measures of Skewness*, §16.6, p. 8 & Illustration 8/11, pp. 13–17 — [<u>https://egyankosh.ac.in/bitstream/123456789/13544/1/Unit-16.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/13544/1/Unit-16.pdf)

4.  **Central Moments ($mu_1 = 0, mu_2 = sigma^2, mu_3, mu_4$) & Moment Coefficient of Skewness ($beta_1, gamma_1$)**

    - $mu_r = frac{1}{N}sum f(X - bar{X})^r$; all odd central moments are zero for a symmetrical distribution; $beta_1 = frac{mu_3^2}{mu_2^3}$ is always non-negative (a square), so direction of skewness comes strictly from the sign of $mu_3$ (carried by $gamma_1 = pmsqrt{beta_1} = frac{mu_3}{sigma^3}$).

    - Source: IGNOU, *Unit 4: Measures of Skewness and Kurtosis*, §4.3, pp. 90–92 — [<u>https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf)

5.  **Kurtosis ($beta_2 = mu_4 / mu_2^2 = mu_4 / sigma^4$) and Three Peak Shapes**

    - Karl Pearson's coefficient of kurtosis $beta_2 = frac{mu_4}{mu_2^2}$; **Mesokurtic** ($beta_2 = 3$, normal curve), **Leptokurtic** ($beta_2 > 3$, more peaked than normal), **Platykurtic** ($beta_2 < 3$, less peaked / flatter than normal); Excess kurtosis $gamma_2 = beta_2 - 3$ (normal $= 0$).

    - Source: IGNOU, *Unit 4: Measures of Skewness and Kurtosis*, §4.4, pp. 94–95 — [<u>https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/73730/1/Unit-4.pdf)

## 2. Coverage of bank.csv Rows (A3.11 & Cross-Tagged Skewness/Kurtosis Rows — 28 Rows)

| **Bank Row** | **Syllabus Tag** | **Exam Topic / Pattern**                                                                  | **Where Covered in A08 Script**                         |
|--------------|------------------|-------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Row 44       | A1.3             | Karl Pearson skewness from Mean, Mode, SD (back-solving Mode)                             | N015–N021 (Mode formula, worked + learner + back-check) |
| Row 62       | A1.4             | Swapped statements on skewness vs kurtosis (bell curve distortion vs peakedness/flatness) | N005, N073–N074 (Quick Q1)                              |
| Row 214      | A2.4             | Empirical relation for moderately skewed distribution                                     | N022 (bridge to Pearson median formula)                 |
| Row 220      | A2.5             | Positive skewness order: Mean > Median > Mode                                           | N008–N010, N075–N076 (Quick Q2)                         |
| Row 221      | A2.5             | Formula for kurtosis ($mu_4 / sigma^4$)                                               | N051, N077–N078 (Quick Q3)                              |
| Row 331      | A3.2             | Classify distribution when Mean > Median > Mode                                         | N009, N075–N076                                         |
| Row 471      | A3.8             | Bulk observations sit on left side of mean in positive skew                               | N008–N010, N063–N064 (Case Q1)                          |
| Row 476      | A3.9             | Mean < Median → Negatively skewed                                                        | N011–N014                                               |
| Row 477      | A3.9             | Positive skewness Mean > Median > Mode                                                  | N009, N075–N076                                         |
| Row 478      | A3.9             | Skewness and kurtosis Shift 1 general                                                     | N004–N087                                               |
| Row 479      | A3.9             | Kurtosis statements (mesokurtic, leptokurtic, platykurtic)                                | N052–N055, N079–N080                                    |
| Rows 520–525 | A3.11            | General skewness, kurtosis, relationship, positive skew, kurtosis formula                 | N004–N060, N073–N084                                    |
| Row 526      | A3.11            | Pearson's kurtosis formula $beta_2 = mu_4 / sigma^4$                                 | N051, N077–N078                                         |
| Row 527      | A3.11            | Kurtosis peak type and $beta_2$ value                                                  | N053–N060, N067–N070, N079–N080                         |
| Row 528      | A3.11            | Skewness formula question                                                                 | N015, N022, N032, N041                                  |
| Row 529      | A3.11            | Kurtosis diagram/image identification                                                     | N053–N055 (3 separate peak pictures on board)           |
| Row 530      | A3.11            | Mode < Median < Mean & bulk on left in positive skewness                                | N008–N010, N063–N064                                    |
| Row 531      | A3.11            | Moment skewness & kurtosis ($beta_1, beta_2, mu_2, mu_4$)                           | N039–N060, N081–N082                                    |
| Row 532      | A3.11            | Correct $beta_2 = mu_4 / mu_2^2$ formula (June 2026)                                 | N051–N052, N077–N078                                    |
| Row 533      | A3.11            | Compute $beta_2$ from $mu_2$ and $mu_4$ and classify (fresh numbers used)        | N056–N060, N067–N070                                    |
| Row 534      | A3.11            | Back-solve Mean from Pearson $text{Sk}_2$, Median, SD (fresh numbers used)            | N025–N029                                               |
| Row 535      | A3.11            | Three swapped statements on skewness vs kurtosis → None of the above                      | N073–N074 (Quick Q1)                                    |
| Row 867      | A6.8             | Three swapped statements on skewness/kurtosis (June 2024)                                 | N073–N074 (Quick Q1)                                    |

*(Zero bank.csv numerical sets were repeated verbatim; every worked sum, learner check, case sum, and homework uses fresh banking numbers.)*

## 3. Every Sum Worked Twice (Verified in Python, Basic 8-Function Calculator)

1.  **A07 Homework Check (N001)**

    - Given: $text{CV} = 25%$; Fund 1 Mean $= 12%$, Fund 2 Mean $= 16%$.

    - Method 1: $12 times 25 div 100 = 3%$; $16 times 25 div 100 = 4%$.

    - Method 2: $3 div 12 times 100 = 25%$; $4 div 16 times 100 = 25%$. ✓

2.  **Worked Pearson Mode Skewness (N017–N019)**

    - Given: Mean $= 36$, Mode $= 30$, SD $= 8$.

    - Method 1: 36 − 30 = 6, ÷ 8 = +0.75 (Positively skewed).

    - Method 2: 30 + (0.75 × 8) = 30 + 6 = 36 = Mean. ✓

3.  **Learner Pearson Mode Skewness (N020–N021)**

    - Given: Mean $= 40$, Mode $= 46$, SD $= 12$.

    - Method 1: 40 − 46 = −6, ÷ 12 = −0.50 (Negatively skewed).

    - Method 2: 46 + (−0.50 × 12) = 46 − 6 = 40 = Mean. ✓

4.  **Worked Pearson Median Skewness — Forward (N024)**

    - Given: Mean $= 54$, Median $= 51$, SD $= 9$.

    - Method 1: 54 − 51 = 3, × 3 = 9, ÷ 9 = +1.00.

    - Method 2: 51 + (1.00 × 9 ÷ 3) = 51 + 3 = 54 = Mean. ✓

5.  **Worked Pearson Median Skewness — Back-Solve Mean (N025–N027)**

    - Given: $text{Sk}_2 = +0.5$, Median $= 64$, SD $= 12$.

    - Method 1: 0.5 × 12 = 6, ÷ 3 = 2, + 64 = 66.

    - Method 2: 3 × (66 − 64) ÷ 12 = 6 ÷ 12 = +0.5. ✓

6.  **Learner Pearson Median Skewness — Back-Solve Mean (N028–N029)**

    - Given: $text{Sk}_2 = -0.6$, Median $= 50$, SD $= 10$.

    - Method 1: −0.6 × 10 = −6, ÷ 3 = −2, 50 − 2 = 48.

    - Method 2: 3 × (48 − 50) ÷ 10 = −6 ÷ 10 = −0.6. ✓

7.  **Worked Bowley Quartile Skewness (N034–N036)**

    - Given: $Q_1 = 20$, $Q_2 = 26$, $Q_3 = 40$.

    - Method 1 (two gaps): Upper $= 40 - 26 = 14$, Lower $= 26 - 20 = 6$; $(14 - 6) div (40 - 20) = 8 div 20 = +0.40$.

    - Method 2 (direct): $(40 + 20 - 2times 26) div 20 = (60 - 52) div 20 = 8 div 20 = +0.40$. ✓

8.  **Learner Bowley Quartile Skewness (N037–N038)**

    - Given: $Q_1 = 15$, $Q_2 = 27$, $Q_3 = 35$.

    - Method 1 (two gaps): Upper $= 35 - 27 = 8$, Lower $= 27 - 15 = 12$; $(8 - 12) div (35 - 15) = -4 div 20 = -0.20$.

    - Method 2 (direct): $(35 + 15 - 2times 27) div 20 = (50 - 54) div 20 = -4 div 20 = -0.20$. ✓

9.  **Worked Moment Skewness (N044–N047)**

    - Given: $mu_2 = 4$, $mu_3 = -16$.

    - Method 1: 16 × 16 = 256; 4 × 4 × 4 = 64; 256 ÷ 64 = 4.00 ($beta_1 = 4.00$); $mu_3 < 0 Rightarrow$ Negatively skewed, $gamma_1 = -sqrt{4} = -2.00$.

    - Method 2 (via SD): $sigma = sqrt{4} = 2$; $sigma^3 = 8$; $gamma_1 = -16 div 8 = -2.00$; $beta_1 = (-2)^2 = 4.00$. ✓

10. **Learner Moment Skewness (N048–N049)**

    - Given: $mu_2 = 9$, $mu_3 = -27$.

    - Method 1: 27 × 27 = 729; 9 × 9 × 9 = 729; 729 ÷ 729 = 1.00 ($beta_1 = 1.00$); $mu_3 < 0 Rightarrow$ Negatively skewed, $gamma_1 = -1.00$.

    - Method 2 (via SD): $sigma = sqrt{9} = 3$; $sigma^3 = 27$; $gamma_1 = -27 div 27 = -1.00$. ✓

11. **Worked Kurtosis (N056–N058)**

    - Given: $mu_2 = 5$, $mu_4 = 95$.

    - Method 1: 5 × 5 = 25; 95 ÷ 25 = 3.80 ($beta_2$); Excess $= 3.80 - 3 = +0.80 Rightarrow$ **Leptokurtic**.

    - Method 2: 3.80 × 25 = 95 = μ₄. ✓

12. **Learner Kurtosis (N059–N060)**

    - Given: $mu_2 = 6$, $mu_4 = 90$.

    - Method 1: 6 × 6 = 36; 90 ÷ 36 = 2.50 ($beta_2$); Excess $= 2.50 - 3 = -0.50 Rightarrow$ **Platykurtic**.

    - Method 2: 2.50 × 36 = 90 = μ₄. ✓

13. **Guwahati Case Q2 — Fund Alpha $text{Sk}_2$ (N065–N066)**

    - Given: Mean $= 20$, Median $= 18$, SD $= 6$.

    - Method 1: 20 − 18 = 2, × 3 = 6, ÷ 6 = +1.00.

    - Method 2: 18 + (1.00 × 6 ÷ 3) = 20 = Mean. ✓

14. **Guwahati Case Q3 & Q4 — Fund Alpha & Fund Beta $beta_2$ (N067–N070)**

    - Fund Alpha: $mu_2 = 36$, $mu_4 = 4,536$. Method 1: 36 × 36 = 1,296, 4,536 ÷ 1,296 = 3.50, Excess $= +0.50$ (**Leptokurtic**). Method 2: $sigma^4 = 6^4 = 1,296$; $3.50 times 1,296 = 4,536$. ✓

    - Fund Beta: $mu_2 = 36$, $mu_4 = 3,240$. Method 1: 3,240 ÷ 1,296 = 2.50, Excess $= -0.50$ (**Platykurtic**). Method 2: $2.50 times 1,296 = 3,240$. ✓

15. **Homework Sum (N088)**

    - Given: $sigma = 5$ ($mu_2 = 25$), $mu_4 = 1,875$.

    - Method 1: 25 × 25 = 625; 1,875 ÷ 625 = 3.00, Excess $= 0 Rightarrow$ **Mesokurtic**.

    - Method 2: 5 × 5 × 5 × 5 = 625; 3 × 625 = 1,875. ✓

## 4. Self Blind-Listening Audit (First-Time CAIIB Student, Evening on Phone)

- **Clarity: 9 / 10** — Every concept (skewness, Pearson mode/median, Bowley, moments $beta_1/gamma_1$, kurtosis $beta_2$/excess) starts with plain words and a concrete Lucknow banking picture before any formula appears. Every basic-calculator sequence is strictly left-to-right with zero x² or bracket assumptions.

- **Flow between topics: 9 / 10** — Clean arc from A07 homework → identical-mean/SD Lucknow portfolios → 3 tilt pictures → Pearson (mode & median) → open-ended table trigger for Bowley → moments & $beta_1$ sign trap → 3 peak pictures & $beta_2$ → Guwahati 5-question case → 6 rapid checks → bridge to A09 probability.

- **Pause check:** All 18 holds (H: 5 s to 15 s) have at most 3 spoken numbers by ear (or a compact 5-row table on the board in Guwahati), zero spoilers before any pause, and comfortable calculation times.

- **Machine-lint check:** 90 spoken lines (N001–N090), 90 cues, 4,425 spoken words, 18 holds, 0 spoken digits, 0 bold in spoken lines, 0 banned phrases (caught and replaced "biggest trap" in N042 during pre-upload lint), "The near miss is" = 1, "past exam" = 2, fresh greeting/goodbye and fresh Guwahati case names (none in greetings.md).
