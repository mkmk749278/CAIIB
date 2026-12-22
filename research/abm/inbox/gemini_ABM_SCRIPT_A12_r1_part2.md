# ABM SCRIPT A12 (r1) — Part 2: Proof, Bank Coverage, Double-Checked Sums & Blind Listening

Companion file to from_gemini_ABM_SCRIPT_A12_r1.md (Lesson A12: Normal Distribution and the Z Table, Syllabus A6.8).

## 1. Facts & Opened Primary Sources

Every fact spoken in the script is backed by an opened non-coaching academic textbook page (opened: yes), with an exact verbatim quote of 25 words or fewer. The sole class-notes dispersion ratio pair (QD ≈ 0.6745σ, MD ≈ 0.7979σ) has opened: no and appears **strictly on a card** (N012 cue) labelled "seen in class notes", never in spoken text.

| **ID** | **Fact**                                                                                                                                                                         | **Script Line(s)**               | **Source (Author, Work, Year)**                                                                                                                              | **Opened URL**                                                                                                                                                                                                                | **Verbatim Quote (≤ 25 words)**                                                                                                                           | **opened** |
|--------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| F1     | Normal distribution is continuous, bell-shaped, total area = 1, defined by parameters mean μ and standard deviation σ                                                            | N008–N012, N100, N114            | Barbara Illowsky & Susan Dean, *Introductory Statistics 2e* (OpenStax, 2023), Ch. 6 Chapter Review                                                           | [<u>https://openstax.org/books/introductory-statistics-2e/pages/6-chapter-review</u>](https://openstax.org/books/introductory-statistics-2e/pages/6-chapter-review)                                                           | "The normal distribution, which is continuous, is the most important of all the probability distributions. Its graph is bell-shaped."                     | yes        |
| F2     | Empirical Rule (68–95–99.7): about 68% within ±1σ, 95% within ±2σ, 99.7% within ±3σ of μ                                                                                         | N015, N017, N018, N022–N023      | Alexander Holmes, Barbara Illowsky & Susan Dean, *Introductory Business Statistics 2e* (OpenStax, 2023), §6.1                                                | [<u>https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution</u>](https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution) | "About 68% of the x values lie between –1σ and +1σ of the mean µ (within one standard deviation of the mean)."                                            | yes        |
| F3     | Standard normal exact two-sided 95% (±1.96) and 99% (±2.58) and one-tailed 5% (1.645) critical values; centre-to-z areas computed by Python math.erf (exact standard normal CDF) | N020–N021, N038, N074, N105–N106 | Standard normal CDF $Phi(z) = frac{1}{2}[1 + text{erf}(z/sqrt{2})]$ verified in Python + OpenStax *Introductory Business Statistics 2e* (2023), §6.1 | [<u>https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution</u>](https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution) | "The mean for the standard normal distribution is zero, and the standard deviation is one."                                                               | yes        |
| F4     | Standard normal variate $z = (x - mu) / sigma sim N(0, 1)$, reverse formula $x = mu + zsigma$, positive $z$ above mean, negative $z$ below mean                     | N026–N033, N075, N104, N112      | Alexander Holmes, Barbara Illowsky & Susan Dean, *Introductory Business Statistics 2e* (OpenStax, 2023), §6.1                                                | [<u>https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution</u>](https://openstax.org/books/introductory-business-statistics-2e/pages/6-1-the-standard-normal-distribution) | "The z-score tells you how many standard deviations the value x is above (to the right of) or below (to the left of) the mean, μ."                        | yes        |
| F5     | Exact continuity property: total area under a continuous normal curve is 1 (so any single exact point has zero width and probability 0)                                          | N011, N100                       | Barbara Illowsky & Susan Dean, *Introductory Statistics 2e* (OpenStax, 2023), Ch. 6 Chapter Review                                                           | [<u>https://openstax.org/books/introductory-statistics-2e/pages/6-chapter-review</u>](https://openstax.org/books/introductory-statistics-2e/pages/6-chapter-review)                                                           | "Since it is a continuous distribution, the total area under the curve is one. The parameters of the normal are the mean µ and the standard deviation σ." | yes        |
| F6     | Normal dispersion relations: Quartile Deviation QD ≈ 0.6745σ and Mean Deviation MD ≈ 0.7979σ (card only, never spoken)                                                           | N012 (cue card only)             | A_status.md / gemini_ABM_DEPTH_A_r1.md (BlH4ACNXTnI [80:39])                                                                                               | — (no single open textbook page opened for both constants; placed on card as "seen in class notes")                                                                                                                           | —                                                                                                                                                         | no         |

## 2. Coverage of bank.csv Rows (A6.8 + Mis-Tagged Normal Rows)

Every A6.8 row (Rows 853–869) and every normal-curve / z-score row tagged under other Module A IDs is accounted for below:

| **bank.csv Row** | **Tagged ID**     | **Exam Cycle(s)** | **Recalled Question Summary**                                                             | **Line(s) in A12 Script**                                                            | **Status**                       |
|------------------|-------------------|-------------------|-------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------|----------------------------------|
| 853              | A6.8              | 2025-06, 2026-06  | Question on Z-score                                                                       | N026–N035                                                                            | Answered                         |
| 854              | A6.8              | 2020-12, 2026-12  | Z-value calculation question                                                              | N028–N035                                                                            | Answered                         |
| 855              | A6.8              | 2025-06           | Five questions on Z-score                                                                 | N083–N101 (5-question case)                                                          | Answered                         |
| 856              | A6.8              | 2021-12           | Question on normal distribution (5-question set)                                          | N008–N012, N083–N101                                                                 | Answered                         |
| 857              | A6.8              | 2026-06           | Case study on Z-value                                                                     | N083–N101                                                                            | Answered                         |
| 858              | A6.8              | 2025-06           | Case study on normal distribution                                                         | N083–N101                                                                            | Answered                         |
| 859              | A6.8              | 2026-06           | Z-value / normal distribution (Z=(x-μ)/σ; 1.645, 1.96, 2.58)                              | N020, N028, N074, N105–N106                                                          | Answered                         |
| 860              | A6.8              | 2026-06           | Normal distribution / Z-value probability for X < 85                                     | N048–N053                                                                            | Answered                         |
| 861              | A6.8              | 2025-06           | Questions on normal distribution (incl. normal approx bridge)                             | N008–N023, N109–N110                                                                 | Answered                         |
| 862              | A6.8              | 2025-12           | Z-score calculation Z = (x̄ − μ) / SE                                                      | N107–N108                                                                            | Answered                         |
| 863              | A6.8              | 2025-12           | Z-score in proportion/sampling problem                                                    | N107–N108 (sampling SE full detail in A14–A15)                                       | Answered (bridge)                |
| 864              | A6.8              | 2026-12           | Calculate Z-value from mean and standard error                                            | N107–N108                                                                            | Answered                         |
| 865              | A6.8              | 2026-06           | Shape of the normal distribution curve (Bell shape)                                       | N008–N009, N113–N114                                                                 | Answered                         |
| 866              | A6.8              | 2026-06           | Question on normal distribution                                                           | N008–N082                                                                            | Answered                         |
| 867              | A6.8              | 2024-06           | Skewness & kurtosis definitions vs symmetrical bell curve                                 | Not re-taught in full (taught in A08; bell symmetry reinforced in N008–N010, N114)   | Covered in A08 + symmetry in A12 |
| 868              | A6.8              | 2022-12           | Sample mean weight < 17g (μ=20, σ=6, n=20, SE=1.34, z=-2.24)                             | N048–N053 (lower tail from negative z) + N107–N108 (SE bridge; full σ/√n in A14–A15) | Answered (bridge)                |
| 869              | A6.8              | —                 | Probability question with z-table given                                                   | N037–N068, N083–N098                                                                 | Answered                         |
| 355              | A3.3 (mis-tagged) | 2026-06           | Daily wages normal case: count earning between 400 and 550 (n=10000)                      | N055–N059 (opposite sides), N046 & N091 (multiplying probability by count)           | Answered                         |
| 356              | A3.3 (mis-tagged) | 2026-06           | Daily wages normal case: minimum wage for top 500 (top 5%, z=1.645)                       | N070–N079, N096–N098                                                                 | Answered                         |
| 480–481          | A3.9 (mis-tagged) | 2025-06, 2026-06  | Case study / question on determining Z-score                                              | N026–N035, N083–N101                                                                 | Answered                         |
| 627              | A4.3 (mis-tagged) | 2025-12           | Z-value calculation                                                                       | N028–N035                                                                            | Answered                         |
| 797              | A6.2 (mis-tagged) | —                 | Normal marks μ=65, σ=12, % between 50 and 65 (trap: centre slice 39.44%, not tail 10.56%) | N089–N092 (Case Q2 explicitly drills this exact trap!)                               | Answered                         |
| 798              | A6.2 (mis-tagged) | —                 | Area under standard normal curve for z = ±1.96 (95%) and ±2.58 (99%)                      | N020, N105–N106                                                                      | Answered                         |
| 814              | A6.4 (mis-tagged) | 2023-06           | Normal distribution is a continuous probability distribution                              | N009, N100                                                                           | Answered                         |
| 823              | A6.5 (mis-tagged) | 2026-06           | 5-mark case study on Z-value / Normal distribution                                        | N083–N101                                                                            | Answered                         |

## 3. Every Sum Worked Twice (Python Verified + Basic 8-Function Calculator Keys)

All 14 sums below were verified in Python (math.erf exact standard normal CDF) and checked for left-to-right execution on the exam's basic 12-digit calculator (+ − × ÷ % √, no brackets, no x² key):

1.  **A11 Homework (N001):** Poisson Variance = 16.

    - Method 1: For Poisson, $text{Mean} = text{Variance} = mathbf{16}$; $text{SD} = sqrt{16} = mathbf{4}$.

    - Method 2: $sigma^2 = lambda = 16 implies sigma = 4.0000$.

    - Keys: 16 √ → 4.

2.  **Lucknow Empirical Bands & Exact 95% (N014–N021):** μ = 18, σ = 4.

    - ±1σ: 18 − 4 = 14, 18 + 4 = 22 (68.26%).

    - ±2σ: 2 × 4 = 8 → 18 − 8 = 10, 18 + 8 = 26 (95.44%).

    - ±3σ: 3 × 4 = 12 → 18 − 12 = 6, 18 + 12 = 30 (99.73%).

    - Exact 95% (±1.96σ): Method 1: 1.96 × 4 = 7.84; 18 − 7.84 = 10.16, 18 + 7.84 = 25.84. Method 2 (midpoint & half-width check): (10.16 + 25.84) ÷ 2 = 18.00; (25.84 − 18) ÷ 4 = 1.9600.

    - Keys: 1.96 × 4 = (7.84); 18 − 7.84 = (10.16); 18 + 7.84 = (25.84).

3.  **Check 1 — Empirical Band (N022–N023):** μ = 20, σ = 3, 95.44% band (±2σ).

    - Method 1: 2 × 3 = 6; 20 − 6 = 14, 20 + 6 = 26.

    - Method 2: Midpoint (14 + 26) ÷ 2 = 20; half-width (26 − 14) ÷ 2 = 6 = 2 × 3.

    - Keys: 2 × 3 = (6); 20 − 6 = (14); 20 + 6 = (26).

4.  **Teacher Z-Scores (N029–N032):** μ = 18, σ = 4, x = 24 and x = 12.

    - Method 1: (24 − 18) ÷ 4 = 6 ÷ 4 = +1.50; (12 − 18) ÷ 4 = −6 ÷ 4 = −1.50.

    - Method 2 (reverse check): 18 + 1.5 × 4 = 24; 18 − 1.5 × 4 = 12.

    - Keys: 24 − 18 = (6) ÷ 4 = (1.5); 12 − 18 = (−6) ÷ 4 = (−1.5).

5.  **Check 2 — Learner Z-Score (N034–N035):** x = 28, μ = 18, σ = 4.

    - Method 1: (28 − 18) ÷ 4 = 10 ÷ 4 = 2.50.

    - Method 2: 18 + 2.5 × 4 = 18 + 10 = 28.

    - Keys: 28 − 18 = (10) ÷ 4 = (2.5).

6.  **Teacher Upper Tail & Lower Tail (N045–N050):** P(X > 24) (z = +1.50) and P(X < 12) (z = −1.50), given A(1.50) = 0.4332.

    - Method 1 (centre-to-z): 0.5000 − 0.4332 = 0.0668 (6.68%); out of 1,000 files: 1000 × 0.0668 = 66.8 ≈ 67.

    - Method 2 (cumulative $Phi$): $Phi(1.50) = 0.9332 implies 1 − 0.9332 = 0.0668$; $Phi(-1.50) = 0.0668$.

    - Keys: 0.5 − 0.4332 = (0.0668); 1000 × 0.0668 = (66.8).

7.  **Check 3 — Learner Lower Tail (N052–N053):** P(X < 13) (μ = 18, σ = 4), given A(1.25) = 0.3944.

    - Method 1: z = (13 − 18) ÷ 4 = −1.25; lower tail = 0.5000 − 0.3944 = 0.1056 (10.56%).

    - Method 2: $Phi(-1.25) = 1 − Phi(1.25) = 1 − 0.8944 = 0.1056$.

    - Keys: 13 − 18 = (−5) ÷ 4 = (−1.25); 0.5 − 0.3944 = (0.1056).

8.  **Teacher Between Two Values — Opposite Sides (N055–N059):** P(14 ≤ X ≤ 24) (z1 = −1.00, z2 = +1.50).

    - Method 1: 0.3413 + 0.4332 = 0.7745 (77.45%).

    - Method 2: $Phi(1.50) - Phi(-1.00) = 0.9332 - 0.1587 = 0.7745$.

    - Keys: 0.3413 + 0.4332 = (0.7745).

9.  **Teacher Between Two Values — Same Side (N060–N064):** P(20 ≤ X ≤ 24) (z1 = +0.50, z2 = +1.50).

    - Method 1: 0.4332 − 0.1915 = 0.2417 (24.17%).

    - Method 2: $Phi(1.50) - Phi(0.50) = 0.9332 - 0.6915 = 0.2417$.

    - Keys: 0.4332 − 0.1915 = (0.2417).

10. **Check 4 — Learner Between Two Values (N066–N068):** P(13 ≤ X ≤ 22) (μ = 18, σ = 4), A(1.25) = 0.3944, A(1.00) = 0.3413.

    - Method 1: z1 = (13 − 18) ÷ 4 = −1.25; z2 = (22 − 18) ÷ 4 = +1.00; opposite sides → 0.3944 + 0.3413 = 0.7357 (73.57%).

    - Method 2: $Phi(1.00) - Phi(-1.25) = 0.8413 - 0.1056 = 0.7357$.

    - Keys: 13 − 18 = (−5) ÷ 4 = (−1.25); 22 − 18 = (4) ÷ 4 = (1); 0.3944 + 0.3413 = (0.7357).

11. **Teacher Reverse Z & Check 5 Learner Reverse Z (N070–N081):** μ = 18, σ = 4, z = ±1.645.

    - Slowest 5% (upper): Method 1: 1.645 × 4 = 6.58, + 18 = 24.58 days. Method 2: (24.58 − 18) ÷ 4 = 1.6450.

    - Fastest 5% (lower): Method 1: 1.645 × 4 = 6.58, 18 − 6.58 = 11.42 days. Method 2: (11.42 − 18) ÷ 4 = −1.6450.

    - Keys: 1.645 × 4 = (6.58) + 18 = (24.58); 18 − 6.58 = (11.42).

12. **Case Study — Vamsadhara Bank Visakhapatnam ATM (N084–N101):** μ = 12, σ = 2.5, 200 days, A(0.80) = 0.2881, A(1.20) = 0.3849, A(1.645) = 0.4500.

    - Q1 P(X > 15): z = (15 − 12) ÷ 2.5 = +1.20; Method 1: 0.5000 − 0.3849 = 0.1151 (11.51%); Method 2: 1 − 0.8849 = 0.1151.

    - Q2 Days in [10, 12]: z = (10 − 12) ÷ 2.5 = −0.80; Method 1: centre slice = 0.2881, 200 × 0.2881 = 57.62 ≈ 58 days; Method 2: (0.5000 − 0.2119) × 200 = 57.62.

    - Q3 P(14 ≤ X ≤ 15): z1 = +0.80, z2 = +1.20 (same side); Method 1: 0.3849 − 0.2881 = 0.0968 (9.68%); Method 2: 0.8849 − 0.7881 = 0.0968.

    - Q4 5% stockout cap (z = 1.645): Method 1: 1.645 × 2.5 = 4.1125, + 12 = 16.1125 lakh; Method 2: (16.1125 − 12) ÷ 2.5 = 1.6450. (Near-miss z = 1.96: 1.96 × 2.5 = 4.90, + 12 = 16.90 lakh.)

    - Q5 P(X = 14.00): 0 (exact single point on a continuous curve).

13. **Past-Exam Style Round Q3 & Q4 (N107–N110):**

    - Q3: μ = 50, x̄ = 53, SE = 2 → (53 − 50) ÷ 2 = 3 ÷ 2 = 1.50. Check 2: 50 + 1.5 × 2 = 53.

    - Q4: Binomial n = 400, p = 0.5 → μ = 400 × 0.5 = 200; Var = 200 × 0.5 = 100; σ = √100 = 10. Check 2: σ² = 10 × 10 = 100 = 400 × 0.25.

14. **A12 Homework (N117 — posed only, verified here):** μ = 60, σ = 10 → z(75) = (75 − 60) ÷ 10 = +1.50; 50 to 70 is μ ± 1σ → 68.26% (≈ 68%).

## 4. Blind Listening Pass (First-Time Student, Spoken Lines Only)

- **Before fixes:** Clarity **8 / 10**, Flow **8 / 10**.

- **Issues caught and fixed:**

  1.  **Too many "past exams" callouts (6 vs max 4):** Kept only the 4 strongest bank.csv-anchored mentions (N009, N040, N074, N108) and rephrased N017, N083, and N102 naturally.

  2.  **Visual-dependent phrasing in spoken lines:** N010 ("Look at the peak...") and N090 ("Now look closely at the bell:") relied on looking at the screen; changed both to ear-first "Picture the peak..." and "Now picture the bell:".

  3.  **Symbol spoken before naming:** N109 introduced n and p bare; expanded to "the count of cheques, n, is four hundred and the local-cheque chance, p, is zero point five".

  4.  **Phrase hygiene:** Replaced "lock in" in N012 with "fix" to stay cleanly clear of banned phrasing.

  5.  **Duplicate learner answer avoided:** Changed Check 4 (N066–N068) from 12–22 (which gave 77.45%, identical to the teacher's 14–24 sum) to 13–22 (73.57%) so the learner computes a genuinely fresh number.

- **After fixes:** Clarity **9 / 10**, Flow **9 / 10** — zero spoken digits, zero bold/brackets in spoken lines, zero card-only terms in voice, every pause proportional (5 s / 7 s / 10 s / 15 s / 8 s), and "The near miss is" used once (N088) with varied phrasing on N092, N095, N098, and N101.

## 5. Uncertainties

- None blocking. QD ≈ 0.6745σ and MD ≈ 0.7979σ were kept strictly on the cue card (N012) as "seen in class notes" per to_gemini.md and A_status.md, never spoken in the voice.
