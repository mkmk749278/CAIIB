# A16 · Part 2 — Verified Facts, Bank Coverage, Double-Checked Sums, and Blind Listening Audit

- Companion to: from_gemini_ABM_SCRIPT_A16_r1.md (CAIIB ABM · Lesson A16 · Estimators and Point Estimates · Syllabus A7.1, A7.2, A7.3)

- Date: 23 Dec 2026 · Prepared by Gemini 1

## 1. Opened Primary Sources & Verified Facts Table

Both primary university textbooks below were opened and read in full via live fetch before drafting the script:

1.  **IGNOU Unit 5: Introduction to Estimation** — [<u>https://egyankosh.ac.in/bitstream/123456789/20543/1/Unit-5.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/20543/1/Unit-5.pdf)

2.  **IGNOU Unit 30: Estimation** — [<u>https://egyankosh.ac.in/bitstream/123456789/98240/3/Unit-30.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/98240/3/Unit-30.pdf)

| **Fact ID** | **Concept / Rule**                                                       | **Verified Primary Textbook Basis**                                                                                                                                                                                                                                                                                                                                                                                             | **Script Lines**     |
|-------------|--------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------|
| **[F1]**  | Point Estimation vs Interval Estimation                                  | IGNOU Unit 5 §5.1 & Unit 30 §30.2: Point estimation gives a single statistic value to estimate an unknown parameter (no built-in precision); interval estimation gives a confidence interval (lower & upper confidence limits) containing the true parameter at a stated confidence level (e.g., 95%, 99%).                                                                                                                     | N014–N021            |
| **[F2]**  | Estimator vs Estimate                                                    | IGNOU Unit 5 §5.1–5.4 & Unit 30 §30.2: An **estimator** is the estimating function/formula of sample observations (a random variable, e.g., $bar{X} = frac{1}{n}sum X_i$); an **estimate** is the specific numerical value obtained from an observed sample.                                                                                                                                                               | N007–N013            |
| **[F3]**  | Unbiasedness & Negative Bias of Dividing Variance by $n$               | IGNOU Unit 5 §5.4 (Note 1 & Example 4) & Unit 30 §30.3.1: $T$ is unbiased for $theta$ iff $E(T) = theta$ (a fixed-$n$ property). $E(bar{X}) = mu$, $E(hat{p}) = p$, and $s^2 = frac{1}{n-1}sum(x_i - bar{x})^2$ is unbiased for $sigma^2$, whereas dividing by $n$ is negatively biased and systematically underestimates $sigma^2$.                                                              | N024–N027, N056–N061 |
| **[F4]**  | Efficiency & Minimum Variance Unbiased Estimator (MVUE)                  | IGNOU Unit 5 §5.6 (Example 7) & Unit 30 §30.3.3: Among unbiased estimators, the one with smaller sampling variance is more efficient. For a normal population, $text{Var}(bar{X}) = sigma^2/n < text{Var}(text{Median}) = frac{pisigma^2}{2n} approx 1.57sigma^2/n$, so the sample mean is more efficient than the sample median.                                                                                  | N028–N031, N088–N089 |
| **[F5]**  | Consistency vs Unbiasedness                                              | IGNOU Unit 5 §5.5 (Remark 2) & Unit 30 §30.3.2, §30.5.2: Consistency is a large-sample property ($T_n xrightarrow{p} theta$ as $n to infty$; sufficient conditions: $E(T_n) to theta$ and $text{Var}(T_n) to 0$). An unbiased estimator may not be consistent (e.g., first observation $X_1$ alone), and a consistent estimator may be biased for finite $n$ (e.g., variance divided by $n$).             | N032–N037, N043–N045 |
| **[F6]**  | Sufficiency                                                              | IGNOU Unit 5 §5.7 (Remark 3) & Unit 30 §30.3.4: A statistic $T$ is sufficient for $theta$ if it condenses the sample so that it contains **all** information about $theta$ available in the sample (no other statistic adds extra information). Sample mean $bar{x}$ is sufficient for $mu$ (normal, known $sigma^2$); averaging only first & last values wastes middle observations and violates sufficiency. | N038–N042, N090–N091 |
| **[F7]**  | Unbiased Point Estimates of $mu$, $sigma^2$, $sigma$, and $p$ | IGNOU Unit 5 §5.4 & Unit 30 §30.3.1: $bar{x} = frac{sum x}{n}$ for $mu$, $s^2 = frac{sum(x - bar{x})^2}{n - 1}$ for $sigma^2$, $s = sqrt{s^2}$ for $sigma$, and $hat{p} = frac{x}{n}$ for population proportion $p$.                                                                                                                                                                                | N046–N077            |

## 2. bank.csv Coverage Table (A7.1, A7.2, A7.3 & Mis-tagged Estimation Rows)

| **Bank Row(s)**                                              | **Past-Exam Pattern**                                                                                                                                                  | **Status in A16**           | **Where Covered / Deferred**                                         |
|--------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------|----------------------------------------------------------------------|
| Rows 674, 910, 912, 914, 915                                 | Four desirable properties of a good estimator (Unbiasedness, Efficiency, Consistency, Sufficiency)                                                                     | **Covered in full**         | N022–N045, Thanjavur Case N088–N091                                  |
| Row 913                                                      | Effect of larger sample size ($n to infty$) on estimator quality → Consistency                                                                                     | **Covered in full**         | N032–N037, N043–N045, Recall N095–N096                               |
| Rows 549–552, 629, 675, 781, 921, 923, 927–931               | Point estimator vs point estimate; point estimate of population mean from a small sample (past exam used 15, 14, 13, 11, 12 and 7-day 20, 25, 30, ...)                 | **Covered (fresh numbers)** | N007–N013, N047–N050, N063–N064, N075–N076, Thanjavur Case N080–N081 |
| Rows 883, 885–886, 889–890, 893, 900–905, 911, 918, 922, 929 | Statistical estimation case studies: point vs interval estimate, estimator vs estimate, unbiased sample variance $s^2$ ($n - 1$), SD $s$, proportion $hat{p}$ | **Covered in full**         | N014–N021, N046–N074, Thanjavur Case N078–N091                       |
| Rows 919, 924                                                | Confidence Level & 95% Confidence Interval calculation                                                                                                                 | **Deferred to A17**         | Explicitly previewed in N017–N018 and A16 Homework N101–N102         |

## 3. All 7 Numerical Problems — Verified Twice in Python (8-Function Calculator)

Every numerical problem uses fresh numbers (avoiding 15, 14, 13, 11, 12 from Row 921 and 20, 25, 30, 25, 20, 30, 25 from Row 550) and only basic 8-function calculator keys (+ − × ÷ % √, no brackets, no x²).

| **#** | **Problem & Context**                                                                                          | **Method 1 (Primary)**                                                                                                                                                                                                                                                                             | **Method 2 (Independent Check)**                                                                                                                              | **8-Function Keys**                                           |
|--------|----------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------|
| **1**  | **A15 Homework Warm-up** (N003–N004): $n = 50, N = 2{,}000$; find $n/N$ (%) & FPM need                     | $50 div 2{,}000 = 0.025 = mathbf{2.5%} le 5%$ → FPM **not** needed                                                                                                                                                                                                                            | $0.025 times 2{,}000 = 50$; $sqrt{1950/1999} = 0.9877 approx 1$                                                                                        | 50 ÷ 2000 = (0.025)                                           |
| **2**  | **Teacher Mean, $s^2$, $s$** (N047–N061): 6 vehicle loans (₹ lakh): 20, 24, 28, 30, 34, 38                 | $sum x = 174 Rightarrow bar{x} = mathbf{₹29text{ lakh}}$; deviations $-9,-5,-1,+1,+5,+9 Rightarrow text{SS} = 214$; $s^2 = 214 div 5 = mathbf{42.80}$; $s = sqrt{42.80} = mathbf{₹6.5422text{ lakh}}$ *(biased $div 6 = 35.6667$)*                                          | $sum x^2 = 5{,}260$; $6 times 29 times 29 = 5{,}046$; $text{SS} = 5{,}260 - 5{,}046 = 214$; $214 div 5 = mathbf{42.80}$                         | 174 ÷ 6 = (29); 214 ÷ 5 = (42.8); √ (6.5422)                  |
| **3**  | **Learner Mean, $s^2$, $s$** (N063–N067): 5 gold loans (₹ lakh): 10, 12, 14, 16, 18                        | $sum x = 70 Rightarrow bar{x} = mathbf{₹14text{ lakh}}$; deviations $-4,-2,0,+2,+4 Rightarrow text{SS} = 40$; $s^2 = 40 div 4 = mathbf{10.00}$; $s = sqrt{10} = mathbf{₹3.1623text{ lakh}}$ *(biased $div 5 = 8$)*                                                          | $sum x^2 = 1{,}020$; $5 times 14 times 14 = 980$; $text{SS} = 1{,}020 - 980 = 40$; $40 div 4 = mathbf{10.00}$                                   | 70 ÷ 5 = (14); 40 ÷ 4 = (10); √ (3.1623)                      |
| **4**  | **Teacher Proportion $hat{p}$** (N070–N071): $x = 18$ KYC mismatches out of $n = 150$                   | $hat{p} = 18 div 150 = mathbf{0.12}$ ($mathbf{12%}$)                                                                                                                                                                                                                                       | $150 times 0.12 = 18$                                                                                                                                      | 18 ÷ 150 = (0.12)                                             |
| **5**  | **Learner Proportion $hat{p}$** (N073–N074): $x = 35$ delayed cards out of $n = 250$                    | $hat{p} = 35 div 250 = mathbf{0.14}$ ($mathbf{14%}$)                                                                                                                                                                                                                                       | $250 times 0.14 = 35$                                                                                                                                      | 35 ÷ 250 = (0.14)                                             |
| **6**  | **Thanjavur 5-Q Case** (N078–N091): 5 loans 16, 18, 22, 24, 30; 36 of 200 insurance gaps; estimator comparison | Q1: $110 div 5 = mathbf{₹22text{ lakh}}$; Q2: $text{SS} = 120$, $s^2 = 120 div 4 = mathbf{30}$, $s = sqrt{30} approx mathbf{₹5.48text{ lakh}}$; Q3: $36 div 200 = mathbf{0.18}$ ($mathbf{18%}$); Q4: **Sample Mean $bar{x}$** (smaller variance); Q5: **Sufficiency**  | Q2 shortcut: $sum x^2 = 2{,}540$, $5 times 22 times 22 = 2{,}420$, $text{SS} = 120 Rightarrow 120 div 4 = 30$; Q3 check: $200 times 0.18 = 36$ | 110 ÷ 5 = (22); 120 ÷ 4 = (30); √ (5.4772); 36 ÷ 200 = (0.18) |
| **7**  | **A16 Homework** (N101–N102, answered in A17): $bar{x} = ₹45text{ lakh}, n = 64, sigma = ₹16text{ lakh}$ | A point estimate gives a single number with zero precision band. Here $text{SE} = 16 div sqrt{64} = 16 div 8 = mathbf{₹2text{ lakh}}$, so sampling error makes it almost certain that $mu neq 45$; the committee needs a confidence interval ($bar{x} pm text{margin of error}$). | $text{Var}(bar{x}) = (16 times 16) div 64 = 256 div 64 = 4 Rightarrow text{SE} = sqrt{4} = mathbf{₹2text{ lakh}}$                                 | 64 √ (8); 16 ÷ 8 = (2)                                        |

## 4. Machine Lint & Blind Listening Audit

- **Machine Lint Result**: **0 issues** across all 103 spoken lines (N001–N103, 3,404 spoken words).

  - Digits in spoken lines: 0

  - Bold/markdown formatting in spoken lines: 0

  - Banned phrases: 0

  - Researcher names / years in spoken lines: 0 (Bessel, Fisher, Cramér–Rao, Neyman, Chebyshev kept strictly out of spoken voice)

  - "The near miss is" count: 1 (N045, limit ≤ 1)

  - "past exam" count: 4 (N022, N034, N045, N075, limit ≤ 4)

  - Short forms expanded on first spoken use: FPM (N002), KYC (N012), SD (N051), SME (N102).

- **Blind Listening Audit**:

  - **Clarity & Flow**: 8.5 / 10 — every abstract quality (Unbiasedness, Efficiency, Consistency, Sufficiency) is anchored to a concrete desk action and paired with a sharp neighbour-separating question before any arithmetic starts.

  - **Pacing & Holds**: Every multi-row dataset (6 vehicle loans N047, 5 gold loans N063, 5 Thanjavur loans N079) sits on a compact ≤ 6-row board table with 15 s holds; single-concept checks use 5 s, two-part checks use 7 s, calculator sums use 10 s, and closing recall uses 8 s.

  - **Chain Integrity**: Opens with exact A15 homework answer (2.5% ≤ 5%, FPM not needed) and closes with verbatim A16 homework prompt (₹45 lakh, n = 64, σ = ₹16 lakh).

## 5. Uncertainties & Scope Notes

- **Confidence Intervals ($Z$ / $t$ critical values, Margin of Error, Sample Size for Intervals)** are intentionally deferred to A17 per gemini_ABM_PLAN_A_r1_part2.md.

- Note from IGNOU Unit 30 §30.3.1: while $s^2$ (with $n - 1$) is an unbiased estimator of $sigma^2$, $s = sqrt{s^2}$ is slightly biased for $sigma$ due to the non-linear square-root transformation; at CAIIB ABM level, $s = sqrt{s^2}$ is used as the standard point estimate of $sigma$ and this nuance is kept in Part 2 rather than overloading spoken voice.
