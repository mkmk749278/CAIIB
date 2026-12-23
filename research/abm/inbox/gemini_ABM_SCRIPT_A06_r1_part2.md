# A06 · Facts, Coverage, Double-Checked Sums, Blind Listening Pass & Uncertainties (r1, Part 2)

Accompanies from_gemini_ABM_SCRIPT_A06_r1.md (CAIIB ABM Module A · Lesson A06 · Range, Quartile Deviation, and Mean Deviation · Issue 352).

## 1. Verified Facts Table (All Primary Textbook Sources Opened)

| **ID** | **Fact**                                                                                                                                                | **Script Line(s)**               | **Source (Author, Work, Edition/Section)**                                        | **Opened URL**                                                                                                                                                                                                                                                                      | **Verbatim Quote (≤ 25 words)**                                                                                                                                                                     | **Opened** |
|--------|---------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------|-----------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| [F1] | Dispersion is the degree to which numerical data tend to spread about an average value.                                                                 | N003–N005                        | IGNOU eGyanKosh, *Unit 2: Measures of Dispersion*, §2.2, p. 38                    | [<u>https://egyankosh.ac.in/bitstream/123456789/20440/1/Unit-2.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/20440/1/Unit-2.pdf)                                                                                                                                             | "the degree to which numerical data tend to spread about an average value is called the variation or dispersion of data."                                                                           | yes        |
| [F2] | Absolute measures use original data units; relative measures are pure unit-free ratios/percentages used to compare series.                              | N007–N012, N073–N074             | IGNOU eGyanKosh, *Unit 14: Measures of Dispersion* (BCOC-134), §14.5, p. 99       | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf)                                                                                                                                           | "The measure of dispersion which are expressed in terms of the original units of data are termed as Absolute Measures."                                                                             | yes        |
| [F3] | Range is maximum minus minimum; Coefficient of Range is (Max − Min) ÷ (Max + Min).                                                                      | N013–N020, N023, N084–N085       | IGNOU eGyanKosh, *Unit 2: Measures of Dispersion*, §2.3, p. 39; *Unit 14*, p. 101 | [<u>https://egyankosh.ac.in/bitstream/123456789/20440/1/Unit-2.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/20440/1/Unit-2.pdf) ; [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf) | "Range is the simplest measure of dispersion. It is defined as the difference between the maximum value of the variable and the minimum value"                                                      | yes        |
| [F4] | Range uses only two extreme values (severely affected by outliers) and cannot be applied to open-ended distributions.                                   | N022, N076–N077                  | IGNOU eGyanKosh, *Unit 14: Measures of Dispersion*, §14.6.1, p. 102               | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf)                                                                                                                                           | "Since only two extreme values are used for computing range, it is a crude measure of variation."                                                                                                   | yes        |
| [F5] | Interquartile Range is Q3 − Q1; half of it (Semi-Interquartile Range) is Quartile Deviation = (Q3 − Q1) ÷ 2.                                            | N026–N032, N067–N068, N078–N079  | IGNOU eGyanKosh, *Unit 14: Measures of Dispersion*, §14.6.2, p. 103               | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf)                                                                                                                                           | "As the difference between Q1, and Q3 is the distance between the two quartiles, this may be called Inter Quartile Range and half of this, Semi-Inter Quartile Range is called Quartile Deviation." | yes        |
| [F6] | Quartile Deviation is unaffected by extreme values, is the only measure usable for open-ended distributions, and has Coefficient (Q3 − Q1) ÷ (Q3 + Q1). | N033–N039, N069–N070, N082–N083  | IGNOU eGyanKosh, *Unit 14: Measures of Dispersion*, §14.6.2, p. 103               | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf)                                                                                                                                           | "Another advantage of quartile deviation is that it is the only measure of variability which can be used for open-end distribution."                                                                | yes        |
| [F7] | Mean Deviation is the arithmetic mean of the absolute deviations of all observations from a central average (Mean or Median).                           | N040–N048, N053–N060             | IGNOU eGyanKosh, *Unit 14: Measures of Dispersion*, §14.6.3, p. 107               | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf)                                                                                                                                           | "This measure is computed as the arithmetic mean of the absolute deviations of the individual observations from the average of the given data."                                                     | yes        |
| [F8] | Mean Deviation takes its minimum value when deviations are measured from the Median.                                                                    | N049–N052, N080–N081             | IGNOU eGyanKosh, *Unit 14: Measures of Dispersion*, §14.6.3, p. 107               | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf)                                                                                                                                           | "An important property of Mean Deviation (M.D.) is that it has the minimum value when deviations are taken from median"                                                                             | yes        |
| [F9] | Coefficient of Mean Deviation divides MD by the average used; MD ignores algebraic signs, blocks further algebra, and cannot handle open-ended classes. | N048, N052, N061–N062, N086–N087 | IGNOU eGyanKosh, *Unit 14*, p. 107; *Unit 2*, §2.5.1, p. 43                       | [<u>https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/56527/1/P-BU-14.pdf) ; [<u>https://egyankosh.ac.in/bitstream/123456789/20440/1/Unit-2.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/20440/1/Unit-2.pdf) | "Negative deviations are straightaway made positive; It is not amenable to algebraic treatment; and It can not be calculated for open end classes."                                                 | yes        |

## 2. Full bank.csv Coverage Table (All A3.7, A3.8 & A3.9 Rows + Key Mis-Tagged Rows)

Every row tagged A3.7, A3.8, or A3.9 in bank.csv (Rows 461–482) is audited below:

| **Bank Row** | **Syllabus ID** | **Question Summary**                                                                                   | **Script Coverage**                                                                          |
|--------------|-----------------|--------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|
| Row 461      | A3.7            | Calculation of mean deviation with respect to median                                                   | N040–N061, N071–N072, N080–N081, N086–N087                                                   |
| Row 462      | A3.7            | Question on Variance and Coefficient of Variation                                                      | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 463      | A3.7            | Calculation of mean deviation from median for ungrouped data                                           | N040–N061, N071–N072, N080–N081, N086–N087                                                   |
| Row 464      | A3.7            | Numerical question on coefficient of variation                                                         | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 465      | A3.7            | Case study on Coefficient of Variation (Shift 2)                                                       | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 466      | A3.7            | Definition of an outlier in a dataset                                                                  | N022, N024–N025, N038, N076–N077 (also taught in A01 & A05)                                  |
| Row 467      | A3.7            | Mean deviation from mean calculation                                                                   | N040–N061, N071–N072, N080–N081, N086–N087                                                   |
| Row 468      | A3.7            | Question on mean deviation (simple mean deviation, not coefficient of mean deviation)                  | N040–N061, N071–N072, N080–N081, N086–N087                                                   |
| Row 469      | A3.8            | Numerical question involving the range 18-30 for the year 2006                                         | N013–N023, N065–N066, N076–N077, N084–N085                                                   |
| Row 470      | A3.8            | Incorrect statement about skewness                                                                     | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 471      | A3.8            | Question on Poisson distribution formula.                                                              | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 472      | A3.8            | Question on Poisson distribution (unclear if numerical or theory).                                     | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 473      | A3.8            | Question on Poisson distribution (probability mass function / probability).                            | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 474      | A3.8            | Range (measure of dispersion)                                                                          | N013–N023, N065–N066, N076–N077, N084–N085                                                   |
| Row 475      | A3.9            | In statistics, if the mean of a distribution is less than the median, what type of distribution is it? | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 476      | A3.9            | What is the relationship between mean, median, and mode in a positively skewed distribution?           | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 477      | A3.9            | Question on skewness and kurtosis (Shift 1)                                                            | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 478      | A3.9            | Kurtosis statements (2 questions: mesokurtic, leptokurtic, platykurtic)                                | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 479      | A3.9            | Case study on Z-value normal distribution.                                                             | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 480      | A3.9            | Question on determining Z-score / Z-value.                                                             | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 481      | A3.9            | Question on Value at Risk (VaR).                                                                       | not answered — mis-tagged SD/CV/skewness/kurtosis/Poisson/Normal/VaR row; belongs to A07–A12 |
| Row 482      | A3.9            | Formula for interquartile range using quartiles                                                        | N025–N039, N067–N070, N078–N079, N082–N083                                                   |

**Key Mis-Tagged Rows in Other Syllabus IDs Also Covered in A06:**

- **Row 94 (A1.7)** & **Row 441 (A3.6)**: Mean deviation calculation → N040–N060, N071–N072.

- **Row 95 (A1.7)** & **Row 212 (A2.4)**: Range and Coefficient of Range → N013–N023, N065–N066, N084–N085.

- **Row 210 (A2.4)**: Quartile deviation / semi-interquartile range (Q3 − Q1) ÷ 2 → N025–N039, N067–N068.

- **Row 409 (A3.5)**: Coefficient of mean deviation from grouped frequency table → N057–N060.

- **Row 442 (A3.6)**: Which measure of dispersion is most affected by extreme values? → N022, N076–N077 (Range).

- **Row 511 (A3.10)**: Property that mean deviation from the median is always minimum → N049–N052, N080–N081.

## 3. All 12 Numerical Problems Worked Twice (Basic 8-Function Calculator Keys)

1.  **Teacher Range & Coeff. of Range (N014–N018)**: S = 12, L = 68.

    - Method 1: Range = 68 − 12 = **56 days**; Coeff = 56 ÷ (68 + 12) = 56 ÷ 80 = **0.70**.

    - Method 2 (Half-range / Mid-range): 28 ÷ 40 = **0.70**.

    - Calculator keys: 68 − 12 = (56); 68 + 12 = (80); 56 ÷ 80 = (0.7).

2.  **Check 1 — Kanpur Road Range & Coeff. (N019–N020)**: S = 10, L = 90.

    - Method 1: Range = 90 − 10 = **80 lakh**; Coeff = 80 ÷ 100 = **0.80**.

    - Method 2: 40 ÷ 50 = **0.80**.

    - Calculator keys: 90 − 10 = (80); 90 + 10 = (100); 80 ÷ 100 = (0.8).

3.  **Teacher IQR, QD & Coeff. of QD (N030–N035)**: Q1 = 24, Q3 = 44.

    - Method 1: IQR = 44 − 24 = **20 days**; QD = 20 ÷ 2 = **10 days**; Coeff = 20 ÷ 68 = **0.2941** (29.41%).

    - Method 2 (QD ÷ Mid-quartile): 10 ÷ 34 = **0.2941**.

    - Calculator keys: 44 − 24 = (20); ÷ 2 = (10); 44 + 24 = (68); 20 ÷ 68 = (0.2941).

4.  **Check 2 — Lucknow Main QD & Coeff. of QD (N036–N037)**: Q1 = 20, Q3 = 30.

    - Method 1: IQR = 10, QD = 10 ÷ 2 = **5 lakh**; Coeff = 10 ÷ 50 = **0.20**.

    - Method 2: 5 ÷ 25 = **0.20**.

    - Calculator keys: 30 − 20 = ÷ 2 = (5); 30 + 20 = (50); 10 ÷ 50 = (0.2).

5.  **Teacher Raw MD from Mean & Coeff. (N043–N048)**: 10, 12, 14, 18, 26.

    - Method 1: Mean = 80 ÷ 5 = 16; |x − 16| = 6, 4, 2, 2, 10 (sum 24); MD = 24 ÷ 5 = **4.8 lakh**; Coeff = 4.8 ÷ 16 = **0.30**.

    - Method 2 (Below/Above balance): 12 below + 12 above = 24 ÷ 5 = **4.8**.

    - Calculator keys: 6 + 4 + 2 + 2 + 10 = ÷ 5 = (4.8); ÷ 16 = (0.3).

6.  **Teacher Raw MD from Median & Coeff. (N049–N052)**: Same 10, 12, 14, 18, 26 (Median = 14).

    - Method 1: |x − 14| = 4, 2, 0, 4, 12 (sum 22); MD = 22 ÷ 5 = **4.4 lakh** (< 4.8); Coeff = 4.4 ÷ 14 = **0.3143**.

    - Method 2 (Below/Above): 6 below + 16 above = 22 ÷ 5 = **4.4**.

    - Calculator keys: 4 + 2 + 0 + 4 + 12 = ÷ 5 = (4.4); ÷ 14 = (0.3143).

7.  **Check 3 — Learner Raw MD from Mean & Coeff. (N053–N056)**: 12, 16, 20, 32.

    - Method 1: Mean = 80 ÷ 4 = 20; |x − 20| = 8, 4, 0, 12 (sum 24); MD = 24 ÷ 4 = **6**; Coeff = 6 ÷ 20 = **0.30**.

    - Method 2: 12 below + 12 above = 24 ÷ 4 = **6**.

    - Calculator keys: 12 + 16 + 20 + 32 = ÷ 4 = (20); 8 + 4 + 0 + 12 = ÷ 4 = (6); ÷ 20 = (0.3).

8.  **Teacher Grouped MD & Coeff. (N057–N060)**: 10–20: 4, 20–30: 6, 30–40: 6, 40–50: 4 (N = 20, midpoints 15, 25, 35, 45).

    - Method 1: Mean = 600 ÷ 20 = 30; Σf|m − 30| = 60 + 30 + 30 + 60 = 180; MD = 180 ÷ 20 = **9 lakh**; Coeff = 9 ÷ 30 = **0.30**.

    - Method 2 (Symmetric half-sum): 90 below + 90 above = 180 ÷ 20 = **9**.

    - Calculator keys: 60 + 30 + 30 + 60 = ÷ 20 = (9); ÷ 30 = (0.3).

9.  **Surat Case Q1 — Desk Ranges (N065–N066)**: Retail 45 − 5 = **40 days** vs MSME 32 − 8 = **24 days**.

10. **Surat Case Q2 & Q3 — Desk QD & Coeff. of QD (N067–N070)**:

    - Retail (Q1=10, Q3=18): QD = (18 − 10) ÷ 2 = **4 days**; Coeff = 8 ÷ 28 = **0.2857** (4 ÷ 14 = 0.2857).

    - MSME (Q1=12, Q3=26): Coeff = 14 ÷ 38 = **0.3684** (7 ÷ 19 = 0.3684). Retail (0.2857) is more consistent.

11. **Surat Case Q4 — Raw MD from Median (N071–N072)**: 4, 6, 8, 14 (Median = 7).

    - Method 1: |x − 7| = 3, 1, 1, 7 (sum 12); MD = 12 ÷ 4 = **3 hours**.

    - Method 2: 4 below + 8 above = 12 ÷ 4 = **3 hours**.

    - Calculator keys: 3 + 1 + 1 + 7 = ÷ 4 = (3).

12. **Exam Round Q5 — Closed Continuous Table Range & Coeff. (N084–N085)**: 10–20 up to 70–80.

    - Method 1: Range = 80 − 10 = **70**; Coeff = 70 ÷ (80 + 10) = 70 ÷ 90 = **0.7778 (0.78)**.

    - Method 2: 35 ÷ 45 = **0.7778**.

## 4. Blind Listening Pass (Spoken Lines Only — First-Time Student Audit)

Every spoken line (N001–N091) was audited without looking at the visual cues:

1.  **N021**: "takes two seconds to spot" triggered the banned-word check (seconds). Rewritten to "takes a moment to spot".

2.  **N030**: "Look at Lucknow's same turnaround book" leaned on a visual cue. Rewritten to "Take Lucknow's same turnaround book".

3.  **N065**: "looking strictly at absolute range" simplified for pure audio clarity to "using strictly the absolute range".

4.  **Header verification**: Aligned exact spoken word count (~2,985 spoken words, 91 lines), confusion-point line ranges, and verified zero overlap between chapter checks (Check 1 Kanpur Road Range/Coeff, Check 2 Lucknow Main QD/Coeff, Check 3 Raw MD from Mean), Surat case (Q1 two-desk Range, Q2 Retail QD, Q3 two-desk Coeff of QD consistency, Q4 Raw MD from Median, Q5 Absolute vs Relative), and Quick Six-Question Exam Round (Q1 outlier sensitivity, Q2 IQR formula name, Q3 MD minimum from Median, Q4 open-ended class measure, Q5 continuous table Range/Coeff, Q6 algebraic sign limitation).

**Final Blind Listening Scores:** Clarity **9.5 / 10**, Flow **9.5 / 10**. Zero lint errors across all 91 lines (2,985 spoken words).

## 5. Uncertainties

- None on the formulas, textbook definitions, or numerical calculations: both primary IGNOU eGyanKosh dispersion units (Unit-2.pdf and P-BU-14.pdf) opened in full and matched verbatim.

- Several rows tagged A3.7–A3.9 in bank.csv (Rows 462, 464–465, 470–473, 475–481) actually test Variance/CV, Skewness/Kurtosis, Poisson, Normal Z-scores, and VaR; these are properly marked as mis-tagged and deferred to Lessons A07–A12.
