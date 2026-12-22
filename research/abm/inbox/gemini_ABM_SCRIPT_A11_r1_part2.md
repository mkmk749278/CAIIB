# A11 · Part 2: Verified Facts, bank.csv Coverage, Double-Checked Sums, Blind Listening Pass & Uncertainties

- **Companion to:** from_gemini_ABM_SCRIPT_A11_r1.md (ABM_SCRIPT_A11, r1, 23 Dec 2026)

- **Syllabus scope:** Module A · A6.6 (Binomial Distribution) and A6.7 (Poisson Distribution), following A_status.md and gemini_ABM_PLAN_A_r1_part2.md §A11.

## 1. Verified Facts Table ([F1]–[F10])

Every fact below was verified by opening the primary source URL directly (opened: yes). All verbatim quotes are ≤25 words.

| **ID**  | **Fact / Formula**                                                                                                                                                | **Primary Source & Opened URL**                                                                                                                                                                                                                                                      | **Verbatim Quote (≤25 words)**                                                                                                               | **Opened** |
|---------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|------------|
| [F1]  | Binomial distribution requires fixed n independent trials, two mutually exclusive outcomes (success/failure), constant p.                                         | OpenStax *Introductory Statistics 2e* §4.3 Binomial Distribution (Illowsky & Dean, Dec 2023) — [<u>https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution</u>](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) | "There are a fixed number of trials. Think of trials as repetitions of an experiment. The letter n denotes the number of trials."            | yes        |
| [F2]  | Binomial PMF P(X = r) = nCr · p^r · q^(n-r) assumes fixed p across all independent binary trials.                                                                 | NIST/SEMATECH *e-Handbook of Statistical Methods* §1.3.6.6.18 Binomial Distribution — [<u>https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm</u>](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm)                                                  | "The binomial distribution is used when there are exactly two mutually exclusive outcomes of a trial."                                       | yes        |
| [F3]  | Binomial Mean μ = np, Variance σ² = npq (< μ for 0 < p < 1), and Standard Deviation σ = √(npq).                                                                | OpenStax *Introductory Statistics 2e* §4.3 Binomial Distribution — [<u>https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution</u>](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)                             | "The mean, μ, and variance, σ2, for the binomial probability distribution are μ = np and σ2 = npq."                                          | yes        |
| [F4]  | Binomial Mode satisfies p(n + 1) − 1 ≤ x ≤ p(n + 1): non-integer (n + 1)p gives unique mode ⌊(n + 1)p⌋; integer (n + 1)p is bimodal at (n + 1)p − 1 and (n + 1)p. | NIST/SEMATECH *e-Handbook* §1.3.6.6.18 Binomial Distribution — [<u>https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm</u>](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm)                                                                         | "Mode" (p(n + 1) - 1 ≤ x ≤ p(n + 1) formula block)                                                                                           | yes        |
| [F5]  | Binomial Skewness = (1 − 2p) / √(npq) = (q − p) / √(npq) and Kurtosis β₂ = 3 − 6/n + 1/(npq) = 3 + (1 − 6pq)/(npq).                                               | NIST/SEMATECH *e-Handbook* §1.3.6.6.18 Binomial Distribution — [<u>https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm</u>](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm)                                                                         | "The binomial distribution assumes that p is fixed for all trials." (Skewness & Kurtosis formula block)                                      | yes        |
| [F6]  | Poisson distribution models counts of rare independent events occurring in a fixed interval of time or space.                                                     | OpenStax *Introductory Statistics 2e* §4.6 Poisson Distribution (Illowsky & Dean, Dec 2023) — [<u>https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution</u>](https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution)    | "The Poisson probability distribution gives the probability of a number of events occurring in a fixed interval of time or space"            | yes        |
| [F7]  | Poisson PMF P(X = x) = e^(-λ) · λ^x / x! with Euler's constant e ≈ 2.71828; Mean = λ, Variance = λ, SD = √λ.                                                      | NIST/SEMATECH *e-Handbook* §1.3.6.6.19 Poisson Distribution — [<u>https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm</u>](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm)                                                                          | "λ is the shape parameter which indicates the average number of events in the given time interval."                                          | yes        |
| [F8]  | Poisson interval scaling: scale average rate λ proportionally to the requested time or space interval before computing probabilities.                             | OpenStax *Introductory Statistics 2e* §4.6 Poisson Distribution (Examples 4.26 & 4.29) — [<u>https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution</u>](https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution)         | "If the average number of loaves put on the shelf in 30 minutes (half-hour) is 12, then" (average in 5 min is 2)                             | yes        |
| [F9]  | Poisson approximates Binomial when n is large and p is small, setting λ = np.                                                                                     | OpenStax *Introductory Statistics 2e* §4.6 Poisson Distribution — [<u>https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution</u>](https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution)                                | "The Poisson distribution may be used to approximate the binomial if the probability of success is small"                                | yes        |
| [F10] | Poisson Skewness = 1 / √λ (always positive, decreases as λ rises) and Kurtosis β₂ = 3 + 1/λ.                                                                      | NIST/SEMATECH *e-Handbook* §1.3.6.6.19 Poisson Distribution — [<u>https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm</u>](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm)                                                                          | "The Poisson distribution is used to model the number of events occurring within a given time interval." (Skewness & Kurtosis formula block) | yes        |

## 2. Full bank.csv Coverage Table (A6.6, A6.7 & Mis-Tagged Binomial/Poisson Rows)

All 27 rows tagged A6.6 or A6.7 (CSV lines L826–L852) plus all 22 mis-tagged Binomial/Poisson rows found anywhere in bank.csv (49 rows total) are accounted for below.

| **CSV Line** | **Tag (syllabus_id / lesson)** | **Question Summary**                                           | **Script Coverage (N###) / Status**                                                                               |
|--------------|--------------------------------|----------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| L826         | A6.6 / A11                     | Binomial distribution question                                 | Covered: N006–N031 (Binomial conditions, PMF, calculator workflow)                                                |
| L827         | A6.6 / A11                     | Find mode of binomial RV with n = 8, p = 1/2                   | Covered directly: N048 ((8+1)×0.5 = 4.5 → unique mode 4, classic trap)                                            |
| L828         | A6.6 / A11                     | Case study on binomial distribution                            | Covered: N092–N096 (Jabalpur case Q1–Q2) + N013–N053 (Lucknow batches)                                            |
| L829         | A6.6 / A11                     | Skewness and kurtosis numerical in binomial distribution       | Covered: N088–N090 (Skewness (q−p)/√(npq) & Kurtosis 3 + (1−6pq)/(npq) card)                                      |
| L830         | A6.6 / A11                     | Out of 150 workers, 50 are smokers; calculate SD               | Covered pattern: N033–N036, N093–N094 (Jabalpur n = 100, p = 0.40 → SD = √(npq) = 4.8990)                         |
| L831         | A6.6 / A11                     | Calculation of mode of a binomial distribution                 | Covered: N045–N053 (3 teacher examples + learner sum n = 14, p = 0.40 bimodal 5 & 6) + N095–N096                  |
| L832         | A6.6 / A11                     | Numerical problem on skewness and kurtosis of binomial         | Covered: N088–N090 (shape card + Exam Round Q5 N111–N112)                                                         |
| L833         | A6.6 / A11                     | Case study on Poisson distribution                             | Covered: N097–N102 (Jabalpur case Q3–Q5) + N061–N079                                                              |
| L834         | A6.6 / A11                     | Poisson distribution formula and 95% confidence interval       | Poisson formula covered (N057–N067); 95% CI **not answered** here (taught in Confidence Intervals lesson A15–A17) |
| L835         | A6.6 / A11                     | Regression equation of profit (X) on sales (Y), find profit    | **Not answered** — mis-filed in bank.csv under A6.6; belongs to Correlation & Regression (A18–A19)                |
| L836         | A6.6 / A11                     | Estimated regression equation Y = 110 + 9X, ΔY = 22.5, find ΔX | **Not answered** — mis-filed in bank.csv under A6.6; belongs to Correlation & Regression (A18–A19)                |
| L837         | A6.6 / A11                     | Regression/correlation numerical with covariance, SD, means    | **Not answered** — mis-filed in bank.csv under A6.6; belongs to Correlation & Regression (A18–A19)                |
| L838         | A6.6 / A11                     | Question on regression equation Y = a + bX                     | **Not answered** — mis-filed in bank.csv under A6.6; belongs to Correlation & Regression (A18–A19)                |
| L839         | A6.6 / A11                     | Binomial question involving p and sample size n                | Covered: N037–N044 (recovering q, p, n from Mean and Variance)                                                    |
| L840         | A6.6 / A11                     | Binomial distribution numerical question                       | Covered: N013–N053                                                                                                |
| L841         | A6.6 / A11                     | SD of left-handed workers (n = 200, 60/200) via binomial SD    | Covered pattern: N033–N036, N093–N094 (SD = √(npq))                                                               |
| L842         | A6.6 / A11                     | Retail branch disburses 80 loans, 60% repayment; binomial calc | Covered pattern: N032–N036, N093–N094                                                                             |
| L843         | A6.7 / A11                     | Numerical on Poisson distribution                              | Covered: N061–N079, N097–N100                                                                                     |
| L844         | A6.7 / A11                     | Case study on Poisson distribution ("Poison")                  | Covered: N097–N102 (Jabalpur case Q3–Q5)                                                                          |
| L845         | A6.7 / A11                     | Poisson λ = 6, find P(X < 3) (X = 0, 1, 2)                    | Covered pattern: N061–N066 (P(X ≤ 2) including P(0)) + N097–N098 (P(X < 2))                                      |
| L846         | A6.7 / A11                     | Five-question numerical set on Poisson distribution            | Covered: N061–N079, N097–N102                                                                                     |
| L847         | A6.7 / A11                     | Poisson mean, variance, skewness, and kurtosis                 | Covered directly: N056, N088–N090, N099–N102                                                                      |
| L848         | A6.7 / A11                     | Theory question on Poisson distribution                        | Covered: N054–N060, N103–N106                                                                                     |
| L849         | A6.7 / A11                     | Poisson P(at least 1 call) in an hour (1 − P(0))               | Covered directly: N068–N069 (P(≥1) = 1 − P(0) = 1 − e^(-λ))                                                       |
| L850         | A6.7 / A11                     | Poisson mean 100 visitors/day: P(X = 100) formula              | Covered: N057–N058 (PMF formula) + N107–N108 (λ = 100 calls/day exam round)                                       |
| L851         | A6.7 / A11                     | Same Poisson case (λ = 100): P(X = 0) = e^(-100)               | Covered: N062 (P(0) = e^(-λ)) + N107–N108                                                                         |
| L852         | A6.7 / A11                     | Same Poisson case: λ rises 100 → 120, effect on P(X = 100)     | Covered directly: N107–N108 (Exam Round Q3: probability **decreases** because peak shifts away from 100)          |
| L151         | A2.1 / A14                     | Poisson normal approximation (n = 400, p = 2%)                 | **Not answered** — Normal approximation taught next class (A12) / Sampling (A14)                                  |
| L152         | A2.1 / A14                     | Normal approximation to binomial (n = 700, p = 0.5)            | **Not answered** — Normal approximation taught next class (A12) / Sampling (A14)                                  |
| L185         | A2.2 / A14                     | Standard error of proportion SE = √(pq/n)                      | Binomial SD √(npq) covered (N033–N036); SE of proportion **not answered** (taught in A14 Sampling)                |
| L199         | A2.3 / A15                     | What does the binomial distribution describe?                  | Covered: N006–N012                                                                                                |
| L200         | A2.3 / A15                     | Binomial mode (n = 8, p = 1/2)                                 | Covered directly: N048 (4.5 → mode 4)                                                                             |
| L206         | A2.4 / A15                     | Formula for standard error of proportion                       | **Not answered** — belongs to Sampling & Estimation (A14–A15)                                                     |
| L208         | A2.4 / A15                     | Case study on Poisson distribution (5 questions)               | Covered: N097–N102 + N061–N079                                                                                    |
| L325         | A3.2 / A03                     | Case study on Poisson distribution (mobile phone calls)        | Covered: N071–N074 (calls per hour scaled to 20 min) + N107–N108                                                  |
| L326         | A3.2 / A03                     | Question on binomial distribution                              | Covered: N006–N053                                                                                                |
| L472         | A3.8 / A06                     | Question on Poisson distribution formula                       | Covered: N057–N060                                                                                                |
| L473         | A3.8 / A06                     | Question on Poisson distribution                               | Covered: N054–N079                                                                                                |
| L474         | A3.8 / A06                     | Question on Poisson PMF / probability                          | Covered: N057–N069                                                                                                |
| L565         | A4.2 / A18                     | Poisson distribution numerical                                 | Covered: N061–N079                                                                                                |
| L566         | A4.2 / A18                     | Mode of binomial distribution (n = 8, p = 1/2)                 | Covered directly: N048                                                                                            |
| L577         | A4.2 / A18                     | Poisson distribution (e value not given / calculation)         | Covered directly: N059–N060 (e ≈ 2.718, not "error"; exam provides e^(-λ) or compute via 1 ÷ 2.718^λ)             |
| L578         | A4.2 / A18                     | Binomial SD (n = 150, 50 male smokers)                         | Covered pattern: N033–N036, N093–N094                                                                             |
| L785         | A6.2 / A09                     | Question on Binomial distribution                              | Covered: N006–N053                                                                                                |
| L803         | A6.3 / A10                     | Skewness and Kurtosis of Binomial (formula)                    | Covered directly: N088–N090                                                                                       |
| L811         | A6.3 / A10                     | Binomial case: proportion, SE, population SD, 90%/95% CI       | Binomial SD covered (N033–N036); SE & CI **not answered** (taught in A14–A17)                                     |
| L819         | A6.4 / A10                     | Poisson with mean 4, find standard deviation                   | Covered directly: N099–N100 (Jabalpur case Q4: λ = 4 → Var = 4, SD = √4 = 2)                                      |
| L824         | A6.5 / A10                     | Case study on binomial distribution                            | Covered: N092–N096                                                                                                |
| L825         | A6.5 / A10                     | Mode of binomial with n = 8, p = 0.5                           | Covered directly: N048                                                                                            |

## 3. Every Sum Worked Twice (All 14 Numericals Verified)

Every numerical in from_gemini_ABM_SCRIPT_A11_r1.md was verified in Python by two independent methods (exact formula vs. basic 8-function exam calculator key presses: + − × ÷ % √, no brackets, no x²).

1.  **Warm-up (A10 Bernoulli carry-over, N001):** p = 0.05, q = 0.95.

    - Method 1: E(X) = 0.05; Var = 0.05 × 0.95 = 0.0475; SD = √0.0475 = 0.217945 → 0.2179.

    - Method 2 (8-func calc): 0.05 × 0.95 = 0.0475, press √ → 0.2179. Match.

2.  **Teacher Sum 1 (N013–N027, Binomial n = 5, p = 0.10, q = 0.90):**

    - P(2): Method 1 5C2 × 0.10² × 0.90³ = 10 × 0.01 × 0.729 = 0.0729. Method 2 (calc, reverse check): 0.9 × 0.9 × 0.9 = 0.729; 0.1 × 0.1 = 0.01; 10 × 0.01 = 0.1 × 0.729 = 0.0729. Match.

    - P(0): 0.9^5 = 0.59049. P(≥1) = 1 − 0.59049 = 0.40951 → 0.4095.

    - P(1): 5 × 0.10 × 0.9^4 = 0.5 × 0.6561 = 0.32805. P(≤1) = 0.59049 + 0.32805 = 0.91854 → 0.9185. Match.

3.  **Learner Sum 1A/1B (N028–N031, Binomial n = 4, p = 0.20, q = 0.80):**

    - P(1): 4 × 0.20 × 0.80³ = 0.80 × 0.512 = 0.4096.

    - P(0): 0.80^4 = 0.4096. P(≥1) = 1 − 0.4096 = 0.5904. P(≤1) = 0.4096 + 0.4096 = 0.8192.

    - Method 2 (calc): 0.8 × 0.8 = 0.64 × 0.8 = 0.512 × 0.8 = 0.4096; 1 − 0.4096 = 0.5904; 0.4096 + 0.4096 = 0.8192. Match.

4.  **Teacher Sum 2 (N032–N036, Binomial Mean/Var/SD n = 10, p = 0.20, q = 0.80):**

    - Method 1: Mean = 10 × 0.20 = 2.00; Var = 2.00 × 0.80 = 1.60; SD = √1.60 = 1.264911 → 1.2649.

    - Method 2 (calc): 10 × 0.2 = 2; 2 × 0.8 = 1.6; press √ → 1.2649. Match.

5.  **Teacher Sum 3 (N037–N042, Reverse Binomial Mean = 6, Var = 4.2):**

    - Method 1: q = Var / Mean = 4.2 / 6 = 0.70; p = 1 − 0.70 = 0.30; n = 6 / 0.30 = 20.

    - Method 2 (forward verify): 20 × 0.30 = 6.0, 6.0 × 0.70 = 4.2. Match.

6.  **Learner Sum 2 (N043–N044, Reverse Binomial Mean = 8, Var = 4.8):**

    - Method 1: q = 4.8 / 8 = 0.60; p = 1 − 0.60 = 0.40; n = 8 / 0.40 = 20.

    - Method 2 (forward verify): 20 × 0.40 = 8.0, 8.0 × 0.60 = 4.8. Match.

7.  **Teacher Sum 4 (N047–N050, Binomial Modes):**

    - (n = 10, p = 0.20): (10 + 1) × 0.20 = 2.2 (non-integer) → unique mode 2. Verify P(2) = 0.3020 > P(1) = 0.2684 and P(3) = 0.2013.

    - (n = 8, p = 0.50): (8 + 1) × 0.50 = 4.5 (non-integer) → unique mode 4. Verify P(4) = 70/256 = 0.2734 > P(3) = P(5) = 56/256.

    - (n = 11, p = 0.25): (11 + 1) × 0.25 = 3 (exact integer) → bimodal 2 and 3. Verify P(2) = 0.25810 = P(3) = 0.25810. Match.

8.  **Learner Sum 3 (N052–N053, Binomial Mode n = 14, p = 0.40):**

    - Method 1: (14 + 1) × 0.40 = 15 × 0.40 = 6 (exact integer) → bimodal 5 and 6.

    - Method 2 (PMF verify): P(5) = 2002 × 0.4^5 × 0.6^9 = 0.206598, P(6) = 3003 × 0.4^6 × 0.6^8 = 0.206598. Exact tie. Match.

9.  **Teacher Sum 5 (N061–N066, Poisson λ = 3, e^(-3) = 0.0498):**

    - Method 1 (PMF): P(0) = 0.0498; P(1) = 0.0498 × 3 = 0.1494; P(2) = 0.0498 × 9 / 2 = 0.2241; P(≤2) = 0.0498 + 0.1494 + 0.2241 = 0.4233; SD = √3 = 1.7321.

    - Method 2 (Recurrence on calc): 0.0498 × 3 = 0.1494; 0.1494 × 3 ÷ 2 = 0.2241; sum = 0.4233. Match.

10. **Learner Sum 4 (N068–N069, Poisson λ = 2, e^(-2) = 0.1353):**

    - Method 1: P(1) = 0.1353 × 2 = 0.2706; P(≥1) = 1 − 0.1353 = 0.8647.

    - Method 2 (calc): 0.1353 × 2 = 0.2706; 1 − 0.1353 = 0.8647. Match.

11. **Teacher Sum 6 (N071–N074, Scaling λ: 6/hr → 20 min, e^(-2) = 0.1353):**

    - Method 1: λ = 6 × (20 / 60) = 2; P(2) = 0.1353 × 2² / 2! = 0.1353 × 2 = 0.2706.

    - Method 2 (calc): 6 × 20 ÷ 60 = 2; 0.1353 × 2 = 0.2706 × 2 ÷ 2 = 0.2706. Match.

12. **Learner Sum 5 (N076–N078, Scaling λ: 1 per 2 hr → 6 hr, e^(-3) = 0.0498):**

    - Method 1: λ = 1 × (6 / 2) = 3; P(1) = 0.0498 × 3 = 0.1494.

    - Method 2 (calc): 1 × 6 ÷ 2 = 3; 0.0498 × 3 = 0.1494. Match.

13. **Teacher Sum 7 & Learner Sum 6 (N080–N087, Poisson Approximation to Binomial):**

    - Teacher (n = 200, p = 0.01, e^(-2) = 0.1353): λ = 200 × 0.01 = 2; P(0) = 0.1353, P(1) = 0.2706, P(≤1) = 0.4059, P(≥2) = 1 − 0.4059 = 0.5941. Check SDs: Binomial √(200 × 0.01 × 0.99) = √1.98 = 1.4071 vs Poisson √2 = 1.4142.

    - Learner (n = 500, p = 0.002, e^(-1) = 0.3679): λ = 500 × 0.002 = 1; P(0) = 0.3679. Match.

14. **Shape Demo & Jabalpur Case (N089–N102):**

    - Shape Demo (λ = 4): Skewness = 1 / √4 = 0.50; Kurtosis β₂ = 3 + 1/4 = 3.25.

    - Case Q1 (n = 100, p = 0.40, q = 0.60): Var = 100 × 0.40 × 0.60 = 24; SD = √24 = 4.898979 → 4.8990.

    - Case Q2 (n = 5, p = 0.50): (5 + 1) × 0.50 = 3 (integer) → bimodal 2 and 3.

    - Case Q3 (λ = 2, e^(-2) = 0.1353): P(< 2) = P(0) + P(1) = 0.1353 + 0.2706 = 0.4059.

    - Case Q4 (λ = 4): Var = 4, SD = √4 = 2.

    - Case Q5 (λ rises 4 → 6): Skewness = 1 / √λ drops from 0.50 to 0.4082 → **decreases**. Match.

## 4. Blind Listening Pass & Machine Lint Log

- **Clarity score:** 9.5 / 10 — Every spoken line is self-contained without looking at the visual cue sheet; every calculator step reads out exact key presses (+, −, ×, ÷, √) and running display values in plain spoken English.

- **Flow score:** 9.5 / 10 — Smooth Lucknow narrative arc (Alka, Dheeraj, Farooq, Kalpana) progressing cleanly from Bernoulli warm-up → Binomial vs Poisson split → Binomial PMF/Mean/Var/Reverse/Mode → Poisson PMF/Scaling/Shortcut → Shape Card → fresh Jabalpur Case (Sudhakar, Vandana, Arjun) → 5-question Exam Round → Close.

- **Concrete fixes made during the pass:**

  1.  Replaced 20 spoken occurrences of "screen" (referring to the calculator display) with "display" so the spoken text has zero visual/screen references.

  2.  Replaced "Now look at the second case:" in N049 with "Now take the second case:" for strict eyes-closed listening cleanliness.

  3.  Trimmed "past exams" from 5 occurrences down to 4 (removing the extra tag in N088) to stay within the ≤ 4 cap.

  4.  Updated the script header Length: line to the exact verified counts (5,750 spoken words, 118 lines, ~45 min with holds).

- **Final machine-lint result:** 118 spoken lines (N001–N118), 118 paired > cue lines (0 unpaired), 0 digits in spoken text, 0 markdown/bold markers in spoken text, 0 lesson codes in spoken text, 0 math symbols in spoken text, 0 banned phrases, "The near miss is" = 1 (≤ 1), "past exam(s)" = 4 (≤ 4).

## 5. Uncertainties

- **Exam-supplied e^(-λ) values (bank.csv L577):** On a basic 8-function exam calculator without an e^x key, candidates rely on e^(-λ) being supplied in the question stem. The script explicitly teaches both: use the stem's e^(-λ) when given, and know e ≈ 2.718 (never "error") so e^(-λ) can be computed as 1 ÷ (2.718 × 2.718 × ...) if omitted.

- **Mis-filed bank.csv rows L835–L838:** Four regression numericals (3Y − 5X + 110 = 0, Y = 110 + 9X, covariance/slope, Y = a + bX) are tagged A6.6 / A11 in bank.csv due to upstream tagging noise. They are intentionally excluded from Lesson A11 and flagged in Section 2 above for the Correlation & Regression lessons.
