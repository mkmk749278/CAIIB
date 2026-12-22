# A03 · Proof & Audit Companion (from_gemini_ABM_SCRIPT_A03_r1_part2.md)

Accompanies from_gemini_ABM_SCRIPT_A03_r1.md (CAIIB ABM Module A · Lesson A03: Arithmetic Mean — Simple, Grouped, and Combined).

## 1. Verified Facts Table (Opened Primary Textbook Sources)

Every fact, definition, formula, and algebraic property taught in A03 is verified directly against opened primary textbook pages (no coaching sites, no Wikipedia, no unverified memory):

| **ID** | **Fact / Rule**                                                                                                                                                                 | **Script Lines**                                    | **Primary Source**                                                                                                              | **URL Opened**                                                                                                                                                                                                  | **Exact Verbatim Quote (≤ 25 words)**                                                                                       | **Opened** |
|--------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------|------------|
| [F1] | Central tendency summarises data in a single representative value; arithmetic mean is sum of all observations divided by number of observations.                                | N005, N007                                          | NCERT, *Statistics for Economics* (Class XI), Ch. 5 "Measures of Central Tendency" (Reprint 2026–27), pp. 59–60                 | [<u>https://ncert.nic.in/textbook/pdf/kest105.pdf</u>](https://ncert.nic.in/textbook/pdf/kest105.pdf)                                                                                                           | "The measuring of central tendency is a way of summarising the data in the form of a typical or representative value."      | yes        |
| [F2] | Direct arithmetic mean (ungrouped ΣX/N, discrete ΣfX/Σf, continuous Σfm/Σf); sum of deviations from AM equals zero; AM affected by extreme values.                              | N007, N011–N012, N018, N026, N028, N049, N103, N111 | NCERT, *Statistics for Economics* (Class XI), Ch. 5 (Reprint 2026–27), pp. 59–63                                                | [<u>https://ncert.nic.in/textbook/pdf/kest105.pdf</u>](https://ncert.nic.in/textbook/pdf/kest105.pdf)                                                                                                           | "the sum of deviations of items about arithmetic mean is always equal to zero."                                             | yes        |
| [F3] | Sample mean x̄, population mean μ, grouped frequency table mean Σfm / Σf using interval midpoints, and sensitivity to outliers.                                                  | N007, N018, N026, N028                              | Barbara Illowsky & Susan Dean, *Introductory Statistics 2e* (OpenStax, Dec 2023), §2.5 "Measures of the Center of the Data"     | [<u>https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data</u>](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data) | "The median is generally a better measure of the center when there are extreme values or outliers"                          | yes        |
| [F4] | Step-deviation formula x̄ = A + (Σfd / N) × i and Combined Arithmetic Mean x̄₁₂ = (N₁x̄₁ + N₂x̄₂) / (N₁ + N₂) extended to k groups.                                                 | N037, N042, N074–N075, N107                         | IGNOU eGyanKosh, *MMPC-005 Quantitative Analysis for Managerial Applications*, Unit 3 "Measures of Central Tendency", pp. 39–40 | [<u>https://egyankosh.ac.in/bitstream/123456789/79289/3/Unit-3.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/79289/3/Unit-3.pdf)                                                                         | "The arithmetic means of several sets of data may be combined into a single arithmetic mean for the combined sets of data." | yes        |
| [F5] | Arithmetic mean as the point of balance / centre of gravity where positive deviations equal negative deviations.                                                                | N012, N103                                          | IGNOU eGyanKosh, *Statistical Analysis*, Unit 7 "Measures of Location", §7.3.3, p. 23                                           | [<u>https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf)                                                                       | "The Sum of the deviations of the values of a data set from its mean is always zero"                                        | yes        |
| [F6] | Arithmetic mean is affected by both change of origin (adding/subtracting constant) and change of scale (multiplying/dividing by constant); reverse combined mean & group ratio. | N020–N022, N024, N074, N086, N100, N105             | IGNOU eGyanKosh, *Statistical Analysis*, Unit 7 "Measures of Location", §7.3.1 & §7.3.3, pp. 16, 24–25                          | [<u>https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf)                                                                       | "We see that the Mean is affected by change of origin and scale both"                                                       | yes        |
| [F7] | Demerit of arithmetic mean: cannot be calculated for frequency distributions with open-ended class intervals (no fixed midpoint).                                               | N043, N109                                          | IGNOU eGyanKosh, *Statistical Analysis*, Unit 7 "Measures of Location", §7.3.3–7.3.4, pp. 23, 26                                | [<u>https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf)                                                                       | "Mean cannot be calculated if in a frequency distribution, there are some open-ended class intervals"                       | yes        |
| [F8] | Corrected arithmetic mean after a misread entry: Correct Σx = Incorrect Σx − Misread + Correct, then divide by n.                                                               | N063, N071                                          | IGNOU eGyanKosh, *Statistical Analysis*, Unit 7 "Measures of Location", Example 10, pp. 25–26                                   | [<u>https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/116896/3/Unit-7.pdf)                                                                       | "The correct Σx = Incorrect Σx - Misread observation + Correct observation"                                                 | yes        |

## 2. Double-Checked Sums (Basic 8-Function Calculator: + − × ÷ % √)

Every numerical in from_gemini_ABM_SCRIPT_A03_r1.md was verified in Python by two independent methods with exact left-to-right basic calculator key presses:

1.  **A02 Homework Check (N002)**: N = 50, <10 = 14, <30 = 38. Method 1: f = 38 − 14 = 24, RF = 24 ÷ 50 = 0.48, FD = 24 ÷ 20 = 1.2. Method 2: 0.48 × 50 = 24; 1.2 × 20 = 24. Exact.

2.  **Teacher Raw Mean (N006–N011)**: 12, 18, 24, 26. Method 1: 12 + 18 + 24 + 26 = 80 ÷ 4 = 20. Method 2 (deviations from 20): (−8) + (−2) + 4 + 6 = 0. Exact.

3.  **Learner Raw Mean (N014–N015)**: 15, 21, 27, 33. Method 1: 15 + 21 + 27 + 33 = 96 ÷ 4 = 24. Method 2 (symmetric AP midpoint): (15 + 33) ÷ 2 = 24. Exact.

4.  **Outlier Illustration (N016–N018)**: Add 120 to {12, 18, 24, 26}. Method 1: (80 + 120) ÷ 5 = 40. Method 2: 20 + (120 − 20) ÷ 5 = 40. Exact.

5.  **Origin & Scale (N019–N024)**: +2 to each → (14+20+26+28) ÷ 4 = 22 = 20 + 2; ×2 → 40. Check: 32,000 + 3,000 = 35,000. Exact.

6.  **Discrete Series Illustration (N026–N027)**: 3@10, 5@20, 2@30. Method 1: (30 + 100 + 60) ÷ 10 = 19. Method 2 (deviations from 20): (3×(−10) + 0 + 2×10) ÷ 10 = −1 → 20 − 1 = 19. Exact.

7.  **Teacher Grouped Continuous Mean (N029–N041)**: 10–20 (4), 20–30 (8), 30–40 (14), 40–50 (10), 50–60 (4). Method 1 (Direct): (60+200+490+450+220) ÷ 40 = 1420 ÷ 40 = 35.50. Method 2 (Step-deviation A = 35, i = 10): Σfd = −8 − 8 + 0 + 10 + 8 = +2; 2 ÷ 40 = 0.05 × 10 = 0.5 + 35 = 35.50. Exact.

8.  **Learner Grouped Continuous Mean (N044–N047)**: 10–20 (4), 20–30 (10), 30–40 (6). Method 1: (60+250+210) ÷ 20 = 520 ÷ 20 = 26. Method 2 (A = 25, i = 10): 25 + ((−4+0+6) ÷ 20) × 10 = 25 + 1 = 26. Exact.

9.  **Teacher Missing Frequency (N050–N057)**: 10–20 (5), 20–30 (x), 30–40 (8), 40–50 (7), Mean = 30. Method 1: 30(20+x) = 670 + 25x → 5x = 70 → x = 14. Method 2 (plug-back): (670 + 14×25) ÷ (20+14) = 1020 ÷ 34 = 30. Exact.

10. **Learner Missing Frequency (N058–N061)**: 0–10 (3), 10–20 (7), 20–30 (x), 30–40 (8), Mean = 23. Method 1: 23(18+x) = 400 + 25x → 2x = 14 → x = 7. Method 2 (plug-back): (400 + 7×25) ÷ (18+7) = 575 ÷ 25 = 23. Exact.

11. **Teacher Corrected Mean (N062–N066)**: N = 25, wrong mean 42, 35 entered as 85. Method 1: 25 × 42 = 1050 − 85 = 965 + 35 = 1000 ÷ 25 = 40. Method 2: 42 − (85 − 35) ÷ 25 = 42 − 2 = 40. Exact.

12. **Learner Corrected Mean (N068–N070)**: N = 20, wrong mean 50, 72 entered as 32. Method 1: 20 × 50 = 1000 − 32 = 968 + 72 = 1040 ÷ 20 = 52. Method 2: 50 + (72 − 32) ÷ 20 = 50 + 2 = 52. Exact.

13. **Teacher Combined Mean (N072–N078)**: 25@40, 35@60, 20@90. Method 1: (1000 + 2100 + 1800) ÷ 80 = 4900 ÷ 80 = 61.25. Method 2 (deviations from 60): (−500 + 0 + 600) ÷ 80 = +1.25 → 60 + 1.25 = 61.25. Exact.

14. **Teacher Reverse Combined Mean (N081–N085)**: 50@30, first 30@26. Method 1: (1500 − 780) ÷ (50 − 30) = 720 ÷ 20 = 36. Method 2 (rebuild): (30×26 + 20×36) ÷ 50 = 1500 ÷ 50 = 30. Exact.

15. **Learner Reverse Combined Mean (N087–N089)**: 40@15, first 25@12. Method 1: (600 − 300) ÷ (40 − 25) = 300 ÷ 15 = 20. Method 2 (rebuild): (25×12 + 15×20) ÷ 40 = 600 ÷ 40 = 15. Exact.

16. **Case Study — Sabarmati Bank, Surat (N091–N100)**:

    - Q1: 60@45k, 20@1.05L (=105k) → (2700+2100) ÷ 80 = 60k. Exact.

    - Q2: 40@45k, 40@105k → (45+105) ÷ 2 = 75k. Exact.

    - Q3: 10@80, 64→44 & 90→100 → (800−44+64−100+90) ÷ 10 = 810 ÷ 10 = 81. Exact.

    - Q4: 5@12 cr, target 6@14 cr → 84 − 60 = 24 cr. Exact.

    - Q5: Home 50, Vehicle 10, Combined 20 → (20−10):(50−20) = 10:30 = 1:3. Check: (1×50 + 3×10) ÷ 4 = 20. Exact.

17. **Exam Round (N104–N111)**:

    - Q2: 15 × 2 = 30. Q3: 45 + (−15 ÷ 50) × 10 = 42. Q5: (3000 + 10000 + 6000) ÷ 20 = 950. Exact.

18. **Homework for A04 (N115)**: 15@20, 45 misread as 15 → (300 − 15 + 45) ÷ 15 = 330 ÷ 15 = 22 lakh. Exact.

## 3. Zero-Repeat Audit (Chapter Checks vs. Case Study vs. Exam Round)

| **Assessment Slot**      | **Exact Concept / Skill Tested**              | **Unique Angle (Zero Overlap)**        |
|--------------------------|-----------------------------------------------|----------------------------------------|
| Ch. 1 Learner Sum (N014) | Simple arithmetic mean of 4 raw numbers       | Basic ungrouped mean                   |
| Ch. 1 Check (N023)       | Change of origin (+₹3,000 added to each)      | Additive shift                         |
| Ch. 2 Learner Sum (N044) | Continuous grouped mean (3-row board table)   | Direct Σfm/N + step-deviation check    |
| Ch. 3 Learner Sum (N058) | Missing frequency x from grouped mean         | Back-solving unknown f                 |
| Ch. 4 Learner Sum (N068) | Corrected mean (single understated entry)     | Single-entry correction                |
| Ch. 5 Learner Sum (N087) | Reverse combined mean (remaining subgroup)    | Subtracting totals & counts            |
| Case Q1 (N091)           | Combined mean with mixed units (₹k vs ₹L)     | Unit conversion trap + unequal weights |
| Case Q2 (N093)           | When unweighted average equals combined mean  | Equal headcount condition (N₁ = N₂)    |
| Case Q3 (N095)           | Corrected mean with TWO simultaneous errors   | Multi-entry net adjustment             |
| Case Q4 (N097)           | Target 6th-month deposit for new 6-month mean | Forward target total (6×new − 5×old)   |
| Case Q5 (N099)           | Ratio of group sizes from combined mean       | Reverse weighting ratio (1:3)          |
| Exam Round Q1 (N102)     | Algebraic sum of deviations Σ(x − x̄)          | Fundamental zero-sum property          |
| Exam Round Q2 (N104)     | Change of scale (×2 on each load)             | Multiplicative scaling                 |
| Exam Round Q3 (N106)     | Step-deviation formula with negative Σfd      | Direct formula plugging & × i guard    |
| Exam Round Q4 (N108)     | Open-ended class limitation                   | Why AM fails without upper bound       |
| Exam Round Q5 (N110)     | Discrete frequency series mean                | Σfx/Σf on discrete fee tiers           |

## 4. Complete bank.csv Coverage Table (All 90 Rows of A3.1 & A3.2)

| **Row** | **Syllabus ID** | **Cycles**                                      | **Question Summary**                                                                                           | **Script Line(s) / Disposition**                                                         |
|---------|-----------------|-------------------------------------------------|----------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------|
| Row 245 | A3.1            | 2023-06 2024-06 2024-12 2025-06 2025-12 2026-06 | Conceptual question on arithmetic mean                                                                         | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 246 | A3.1            | 2023-06 2026-12                                 | Question on Central Tendency                                                                                   | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 247 | A3.1            | 2023-12 2026-12                                 | Calculation of arithmetic mean from raw data and frequency distribution                                        | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 248 | A3.1            | 2021-12 2023-06 2026-12                         | Numerical problem on arithmetic mean (201 / 347)                                                               | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 249 | A3.1            | 2023-12 2024-12                                 | A cricketer's average score in 25 matches is 50, and the average score in the first 20 matches is 40. What is  | N080–N089 (Reverse Combined Mean: teacher sum + learner sum + subtract-both-counts trap) |
| Row 250 | A3.1            | 2023-06 2026-12                                 | Finding a missing frequency given the arithmetic mean                                                          | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 251 | A3.1            | 2023-12 2025-06 2025-12 2026-06                 | Question on mean                                                                                               | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 252 | A3.1            | 2023-06 2024-06                                 | Find the missing frequency x in a grouped frequency table with class intervals given the arithmetic mean       | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 253 | A3.1            | 2025-12                                         | Mean, median, and mode question                                                                                | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 254 | A3.1            | 2026-12                                         | Numerical problem to find a missing frequency                                                                  | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 255 | A3.1            | 2023-06                                         | Three to four numerical problems on calculating arithmetic mean                                                | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 256 | A3.1            | 2023-06 2023-12                                 | Case study on Arithmetic Mean (AM)                                                                             | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 257 | A3.1            | 2025-12                                         | Two questions on arithmetic mean                                                                               | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 258 | A3.1            | 2023-12                                         | Multiple questions on mean and median                                                                          | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 259 | A3.1            | 2023-12                                         | Calculation of arithmetic mean of a discrete variable                                                          | N026–N027, N110–N111 (Discrete grouped mean + Exam Round Q5)                             |
| Row 260 | A3.1            | 2025-12 2026-12                                 | Arithmetic mean of grouped data                                                                                | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 261 | A3.1            | 2024-06                                         | Overall weighted average salary of branch staff                                                                | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |
| Row 262 | A3.1            | —                                               | Calculate the arithmetic mean from the given grouped age distribution data.                                    | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 263 | A3.1            | 2026-06                                         | Question on missing terms in a series                                                                          | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 264 | A3.1            | 2025-12                                         | Question on arithmetic mean (listed separately)                                                                | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 265 | A3.1            | 2024-06                                         | Four to five questions on arithmetic mean (AM)                                                                 | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 266 | A3.1            | 2024-06                                         | Calculation of arithmetic mean for ungrouped data                                                              | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 267 | A3.1            | 2026-06                                         | Question on missing term in a series                                                                           | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 268 | A3.1            | 2024-12                                         | Question on average                                                                                            | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 269 | A3.1            | 2023-12                                         | Two numerical problems based on averages                                                                       | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 270 | A3.1            | 2023-12                                         | Case study on mean using cricket match data                                                                    | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 271 | A3.1            | 2023-12                                         | What is the sum of deviations from the arithmetic mean always equal to                                         | N010–N013, N102–N103 (Property 1: Σ(x−x̄)=0 + Exam Round Q1)                              |
| Row 272 | A3.1            | 2025-06                                         | Question on mean (grouped recall)                                                                              | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 273 | A3.1            | 2026-12                                         | Numerical questions on finding missing frequency                                                               | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 274 | A3.1            | 2026-06                                         | Case study / equation-based question on Mean, Median, and Mode                                                 | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 275 | A3.1            | 2024-06                                         | Basic questions on Mean, Median, and Mode                                                                      | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 276 | A3.1            | 2024-12                                         | Arithmetic mean (2-3 questions asked)                                                                          | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 277 | A3.1            | 2024-12                                         | Average calculation involving missing/wrong data (2-3 questions)                                               | N062–N071, N095–N096 (Corrected Mean chapter + Case Q3 two-error sum)                    |
| Row 278 | A3.1            | 2024-12                                         | Arithmetic mean (6 questions reported)                                                                         | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 279 | A3.1            | 2026-12                                         | Mean and median numerical/formula                                                                              | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 280 | A3.1            | 2022-12                                         | Question on probability.                                                                                       | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 281 | A3.1            | 2024-12                                         | Two questions on probability.                                                                                  | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 282 | A3.1            | 2026-06                                         | Question on calculating mean                                                                                   | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 283 | A3.1            | 2026-06                                         | Theory question on mean and frequency                                                                          | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 284 | A3.1            | 2026-12                                         | Missing frequency in a mean table                                                                              | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 285 | A3.1            | 2025-12                                         | Question on arithmetic mean of grouped frequency data                                                          | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 286 | A3.1            | 2023-06                                         | Arithmetic mean of 5 student exam scores summing to 395                                                        | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 287 | A3.1            | 2026-12                                         | Find missing frequency in grouped data when arithmetic mean is given.                                          | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 288 | A3.1            | 2026-12                                         | Grouped arithmetic mean with one missing frequency                                                             | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 289 | A3.1            | 2025-06                                         | Mean calculation (exact type not recalled)                                                                     | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 290 | A3.1            | 2024-12                                         | Average runs in 50 matches is 25; average in 20 matches is 40; find average in remaining matches               | N080–N089 (Reverse Combined Mean: teacher sum + learner sum + subtract-both-counts trap) |
| Row 291 | A3.1            | 2024-12                                         | Relationship questions on AM vs GM and mean-median-mode in Shift 1                                             | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 292 | A3.1            | 2021-12                                         | Numericals on mean, normal distribution, and LPP (one term unclear in auto-caption)                            | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 293 | A3.1            | 2024-12                                         | A retail store had average monthly sales of $6000 over 5 consecutive months. How much must it sell in the 6th | N097–N098 (Case Q4: target value to lift multi-month mean)                               |
| Row 294 | A3.1            | —                                               | Find the missing frequency in a distribution given the mean.                                                   | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 295 | A3.1            | —                                               | Theory question on arithmetic mean (grouped vs ungrouped data).                                                | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 296 | A3.1            | 2024-06                                         | Calculate the arithmetic mean (ungrouped data) of scores obtained by 7 students.                               | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 297 | A3.1            | 2024-12                                         | Out of 10 bulbs (6 defective, 4 working), 3 are installed in lamps; find probability all 3 are working         | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 298 | A3.1            | 2024-12                                         | Two cards are drawn randomly from a 52-card deck; find probability that exactly one card is an ace             | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 299 | A3.1            | 2024-12                                         | Box has 10 bulbs (4 working, 6 defective); each day 3 are tested and defective ones replaced with working bulb | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 300 | A3.1            | —                                               | Find the geometric mean of 6, 8, 12, and 18.                                                                   | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 301 | A3.1            | —                                               | If the geometric mean of two numbers is 9 and one number is 27, find the other number.                         | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 302 | A3.1            | —                                               | Average age of 40 students is 15; 20 boys average 12 and 20 girls average 18. Find the combined average age of | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |
| Row 303 | A3.1            | —                                               | Retail loans case (80 loans): Find the median ticket size.                                                     | not answered (mis-tagged in bank.csv; taught in Median & Mode A05)                       |
| Row 304 | A3.1            | —                                               | Retail loans case (80 loans): Find the mean ticket size.                                                       | N025–N047, N106–N109 (Grouped Continuous Mean + Step-Deviation Card + Exam Round Q3/Q4)  |
| Row 305 | A3.1            | —                                               | Retail loans case: Estimate the mode using the empirical relation from mean and median.                        | not answered (empirical mode relation taught in A05)                                     |
| Row 306 | A3.1            | —                                               | Treasury bond case: Find the average annual compounded return (GM) over 3 years.                               | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 307 | A3.1            | —                                               | Treasury bond case: What does Rs 1 lakh invested at the start of Year 1 become at the end of Year 3?           | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 308 | A3.1            | —                                               | SIP case: Find the average purchase cost per unit (harmonic mean) for NAVs 20, 30, and 60.                     | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 309 | A3.1            | —                                               | If AM=25 and GM=20 for two positive numbers, find the harmonic mean.                                           | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 310 | A3.1            | —                                               | For positive values not all equal, what is the correct relationship among AM, GM, and HM?                      | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 311 | A3.1            | —                                               | Given covariance between X and Y is 24 and standard deviations of X and Y are 4 and 5, find the correlation co | not answered (mis-tagged in bank.csv; taught in Correlation/Regression A18–A19)          |
| Row 312 | A3.1            | —                                               | The mean of 5 numbers is 4; if 1 is added to each number, what is the new mean?                                | N019–N024 (Change of Origin property + Chapter 1 Check)                                  |
| Row 313 | A3.2            | 2023-12 2024-12                                 | Without-option numerical on average runs: 50 matches avg 25, first 20 matches avg 10, find remaining average ( | N080–N089 (Reverse Combined Mean: teacher sum + learner sum + subtract-both-counts trap) |
| Row 314 | A3.2            | 2024-12 2025-12                                 | Median calculation (ungrouped/grouped data)                                                                    | not answered (mis-tagged in bank.csv; taught in Median & Mode A05)                       |
| Row 315 | A3.2            | 2024-06                                         | A branch has 80 officers (avg salary 600,000), 50 clerks (avg salary 40,000), and 20 sub-staff (avg salary 200 | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |
| Row 316 | A3.2            | 2026-12                                         | Calculate the median under measures of central tendency                                                        | not answered (mis-tagged in bank.csv; taught in Median & Mode A05)                       |
| Row 317 | A3.2            | 2025-12                                         | Numerical question on mean and median (without options / virtual keyboard)                                     | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 318 | A3.2            | 2022-12                                         | A company disposes unsold goods whose price changed from 12 to 18; find the mean                               | N062–N071, N095–N096 (Corrected Mean chapter + Case Q3 two-error sum)                    |
| Row 319 | A3.2            | 2026-06                                         | Missing series/value question on arithmetic mean                                                               | N048–N061 (Missing Frequency chapter: teacher sum + learner sum)                         |
| Row 320 | A3.2            | 2025-06                                         | Question on mean                                                                                               | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 321 | A3.2            | 2023-06                                         | Questions (3 to 4) on mean (arithmetic, geometric, harmonic)                                                   | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 322 | A3.2            | 2023-06                                         | What is the sampling technique that allows each possible sample to have an equal probability of being picked c | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 323 | A3.2            | 2024-12                                         | Calculate geometric mean given arithmetic mean and harmonic mean                                               | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 324 | A3.2            | 2024-12                                         | Calculate harmonic mean given arithmetic/logarithmic mean of 7.6                                               | not answered (mis-tagged in bank.csv; taught in next class A04 — previewed at N116)      |
| Row 325 | A3.2            | 2023-12                                         | Case study on Poisson distribution involving mobile phone calls.                                               | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 326 | A3.2            | 2026-06                                         | Question on binomial distribution.                                                                             | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 327 | A3.2            | 2026-06                                         | Questions on probability.                                                                                      | not answered (mis-tagged in bank.csv; taught in Probability/Distributions A09–A11)       |
| Row 328 | A3.2            | 2024-12                                         | Numerical to calculate combined arithmetic mean from two datasets                                              | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |
| Row 329 | A3.2            | 2024-06                                         | Find the combined arithmetic mean of average marks for two schools A and B.                                    | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |
| Row 330 | A3.2            | 2024-06                                         | Which relationship describes two variables with a correlation coefficient of -0.96?                            | not answered (mis-tagged in bank.csv; taught in Correlation/Regression A18–A19)          |
| Row 331 | A3.2            | —                                               | Since mean > median > mode, how is the distribution classified?                                              | N005–N024, N025–N047 (Simple & Grouped Arithmetic Mean core concepts and numericals)     |
| Row 332 | A3.2            | —                                               | Given r = 0.5, sum of squares of error = 75 and n = 10, find the coefficient of determination (speaker notes i | not answered (mis-tagged in bank.csv; taught in Correlation/Regression A18–A19)          |
| Row 333 | A3.2            | —                                               | A branch has 90 officers, 60 clerks, and 30 sub-staff with given average salaries. What is the combined averag | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |
| Row 334 | A3.2            | —                                               | Calculate the combined average (arithmetic mean) salary of officers, clerks, and sub-staff.                    | N072–N079, N091–N094, N099–N100 (Combined Mean + Mixed-Units Trap + Case Q1/Q2/Q5)       |

## 5. Blind Listening Pass Log (Spoken Lines Only, as a First-Time Student)

- **Pass 1 (Raw draft, 117 lines, 4,764 words)**:

  - *Clarity*: 8.5 / 9 — Every formula introduced from a Lucknow branch problem first; every basic calculator key sequence spoken left-to-right; board tables clearly announced with 15 s holds when >4 numbers appear.

  - *Flow*: 8 / 9 — Caught three blemishes on ear-read:

    1.  **N080** used the banned phrasing "past exams love to ask" → replaced with "has come up in past exams without options".

    2.  **N090** contained meta-commentary ("Every question tests a fresh angle from what we just learned") → replaced with story-driven transition ("and five figures need checking before the zonal call").

    3.  **N101** contained syllabus meta-talk ("test the remaining points from our syllabus") → replaced with natural classroom cue ("Five quick exam-style questions now before we close the desk").

- **Pass 2 (After fixes, 117 lines, 4,760 words)**:

  - Automated lint: **0 spoken digits**, **0 bold/markdown markers**, **0 banned phrases**, **117/117 cue pairs**, **1** "The near miss is", **4** "past exam" mentions, all holds strictly inside cues.

  - *Clarity*: **9 / 9** · *Flow*: **9 / 9**.

## 6. Uncertainties / Notes for Review

- **Bank-answer error flags** (from gemini_ABM_PLAN_A_r1.md & bank.csv): Row 296 truncates 370/7 to 52.8 (true 52.86); Row 313 divides remaining total by 5 instead of 30; Rows 333–334 mix ₹ lakh and ₹ thousands / miscalculate 7,35,00,000 / 180 (true ₹4,08,333.33). Our script explicitly teaches the mixed-units trap (N079, Case Q1) and the subtract-both-counts trap (N086) so officers never repeat those slips.

- **Mis-tagged bank.csv rows**: 25 rows tagged A3.1/A3.2 actually belong to Probability/Distributions (A09–A11), Sampling (A14), Correlation/Regression (A18–A19), GM/HM (A04), or Median/Mode/Skewness (A05/A08); all are cleanly accounted for in Section 4 above.
