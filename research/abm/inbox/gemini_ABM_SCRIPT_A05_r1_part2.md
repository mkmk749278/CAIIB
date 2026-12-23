# A05 · Facts, Coverage, Double-Checked Sums, Blind Listening Pass & Uncertainties (r1, Part 2)

Accompanies from_gemini_ABM_SCRIPT_A05_r1.md (CAIIB ABM Module A · Lesson A05 · Median, Quartiles, and Mode · Issue 352).

## 1. Verified Facts Table (All Primary Textbook Sources Opened)

| **ID** | **Fact**                                                                                                                                         | **Script Line(s)**              | **Source (Author, Work, Edition/Section)**                                                                     | **Opened URL**                                                                                                                                                                                                                                  | **Verbatim Quote (≤ 25 words)**                                                                                                                                                         | **Opened** |
|--------|--------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------|----------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| [F1] | Quartiles divide ordered data into quarters; Q1 is the 25th percentile and Q3 is the 75th percentile.                                            | N022, N024                      | OpenStax, *Statistics* (Illowsky & Dean), §2.3 Measures of the Location of the Data                            | [<u>https://openstax.org/books/statistics/pages/2-3-measures-of-the-location-of-the-data</u>](https://openstax.org/books/statistics/pages/2-3-measures-of-the-location-of-the-data)                                                             | "The first quartile, Q1, is the same as the 25th percentile, and the third quartile, Q3, is the same as the 75th percentile."                                                           | yes        |
| [F2] | For even N, raw median is the average of the two middle values after ordering the data.                                                          | N013–N020                       | OpenStax, *Introductory Statistics 2e* (Illowsky & Dean), §2.5 Measures of the Center of the Data              | [<u>https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data</u>](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)                                 | "If n is an even number, the median is equal to the two middle values added together and divided by two after the data has been ordered."                                               | yes        |
| [F3] | Median is a better measure of center when outliers or extreme values exist because it is unaffected by their exact magnitudes.                   | N003–N005, N011–N012, N100–N101 | OpenStax, *Introductory Statistics 2e* (Illowsky & Dean), §2.5 Measures of the Center of the Data              | [<u>https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data</u>](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)                                 | "The median is generally a better measure of the center when there are extreme values or outliers because it is not affected by the precise numerical values of the outliers."          | yes        |
| [F4] | Mode is the most frequent value; tied top frequencies yield multiple modes (two modes = bimodal), never averaged.                                | N027–N030, N107–N108            | OpenStax, *Introductory Statistics 2e* (Illowsky & Dean), §2.5 Measures of the Center of the Data              | [<u>https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data</u>](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)                                 | "The mode is the most frequent value. There can be more than one mode in a data set as long as those values have the same frequency"                                                    | yes        |
| [F5] | There are three quartiles dividing ordered data into four equal parts.                                                                           | N022–N025, N103–N104            | NCERT, *Statistics for Economics* (Class XI), Ch. 5 Measures of Central Tendency, p. 67 (Reprint 2026–27)      | [<u>https://ncert.nic.in/textbook/pdf/kest105.pdf</u>](https://ncert.nic.in/textbook/pdf/kest105.pdf)                                                                                                                                           | "Quartiles are the measures which divide the data into four equal parts, each portion contains equal number of observations. There are three quartiles."                                | yes        |
| [F6] | Continuous grouped median locates N/2 (not (N+1)/2), and cf is the cumulative frequency of the class preceding the median class.                 | N034–N042                       | NCERT, *Statistics for Economics*, Ch. 5 p. 66; IGNOU eGyanKosh, *Unit 8: Measures of Central Tendency*, p. 69 | [<u>https://ncert.nic.in/textbook/pdf/kest105.pdf</u>](https://ncert.nic.in/textbook/pdf/kest105.pdf) ; [<u>https://egyankosh.ac.in/bitstream/123456789/12274/1/Unit-8.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/12274/1/Unit-8.pdf) | "In case of continuous series you have to locate the median class where N/2th item [not (N+1)/2th item] lies."                                                                        | yes        |
| [F7] | Modal class is the class with largest frequency; grouped mode formula requires equal class widths and exclusive classes.                         | N054–N058                       | NCERT, *Statistics for Economics*, Ch. 5 p. 69 (Reprint 2026–27)                                               | [<u>https://ncert.nic.in/textbook/pdf/kest105.pdf</u>](https://ncert.nic.in/textbook/pdf/kest105.pdf)                                                                                                                                           | "in case of continuous series, class intervals should be equal and series should be exclusive to calculate the mode."                                                                   | yes        |
| [F8] | Empirical relation for moderately skewed distributions: Mean − Mode ≈ 3(Mean − Median), i.e., Mode ≈ 3 Median − 2 Mean (an estimate, not a law). | N081–N089                       | IGNOU eGyanKosh, *Unit 8: Measures of Central Tendency*, p. 72                                                 | [<u>https://egyankosh.ac.in/bitstream/123456789/12274/1/Unit-8.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/12274/1/Unit-8.pdf)                                                                                                         | "For a moderately skewed distribution, it has been empirically observed that the difference between Mean and Mode is approximately three times the difference between Mean and Median." | yes        |
| [F9] | Mode is unaffected by extreme values, can be determined in open-ended classes, and works for qualitative (nominal and ordinal) variables.        | N027, N058, N109–N110           | IGNOU eGyanKosh, *Unit 8: Measures of Central Tendency*, pp. 70, 72                                            | [<u>https://egyankosh.ac.in/bitstream/123456789/12274/1/Unit-8.pdf</u>](https://egyankosh.ac.in/bitstream/123456789/12274/1/Unit-8.pdf)                                                                                                         | "Extreme values of observations do not affect the mode and its value can be determined in open-ended classes."                                                                          | yes        |

## 2. Full bank.csv Coverage Table (All A3.5 & A3.6 Rows + Key Mis-Tagged Rows)

Every row tagged A3.5 or A3.6 in bank.csv (Rows 397–460) is audited below:

| **Bank Row** | **Syllabus ID** | **Question Summary**                                                                                           | **Script Coverage**                                                   |
|--------------|-----------------|----------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------|
| Row 397      | A3.5            | Question on median                                                                                             | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 398      | A3.5            | A bank received monthly calls (amounts in Rs lakh) over 6 months: 15, 26, 32, 21, 17, 24. What is the median?  | N007–N020, N111–N112 (raw odd & even median after sorting)            |
| Row 399      | A3.5            | Formula-based questions on median                                                                              | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 400      | A3.5            | Grouped-data calculation of median and mode                                                                    | N031–N044, N053–N062, N090–N097                                       |
| Row 401      | A3.5            | In a dataset, mode is 5 and mean is 6. Using the empirical relation Mode = 3 Median - 2 Mean, find the median. | N080–N089, N098–N099, N113–N114                                       |
| Row 402      | A3.5            | Find the median of the dataset: 57, 60, 0, 6, 10, 25, 78, 89, 102, 1                                           | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 403      | A3.5            | Numerical problem on median                                                                                    | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 404      | A3.5            | Definition of quartiles                                                                                        | N021–N025, N045–N052 (Q1, Q2, Q3 raw & grouped)                       |
| Row 405      | A3.5            | Multiple questions on median                                                                                   | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 406      | A3.5            | Definition-based question on Quartiles                                                                         | N021–N025, N045–N052 (Q1, Q2, Q3 raw & grouped)                       |
| Row 407      | A3.5            | Standard deviation (3 theory and numerical questions)                                                          | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 408      | A3.5            | Standard deviation formula                                                                                     | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 409      | A3.5            | Calculate coefficient of mean deviation from grouped frequency table                                           | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 410      | A3.5            | Median calculation on grouped/ungrouped data                                                                   | N031–N044, N092–N095                                                  |
| Row 411      | A3.5            | Quartiles question (which quartile equals the median)                                                          | N024, N105–N106 (Q2 = Median)                                         |
| Row 412      | A3.5            | One-liner question on median of ungrouped data                                                                 | N031–N044, N092–N095                                                  |
| Row 413      | A3.5            | Find the median of the given 12 values                                                                         | N007–N020, N111–N112 (raw odd & even median after sorting)            |
| Row 414      | A3.5            | Median calculation from a given set of numbers                                                                 | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 415      | A3.5            | Numerical on quartiles (Q1, Q2, Q3)                                                                            | N021–N025, N045–N052 (Q1, Q2, Q3 raw & grouped)                       |
| Row 416      | A3.5            | Question on quartile (Q1 specifically mentioned at [20:42])                                                  | N021–N025, N045–N052 (Q1, Q2, Q3 raw & grouped)                       |
| Row 417      | A3.5            | Numerical to calculate the median from a plain set of numbers                                                  | N007–N020, N111–N112 (raw odd & even median after sorting)            |
| Row 418      | A3.5            | How many quartiles are used to divide a data set into four equal parts?                                        | N022–N025, N103–N104 (3 quartiles divide into 4 equal parts)          |
| Row 419      | A3.5            | Find the median of a given dataset containing 10 observations.                                                 | N007–N020, N111–N112 (raw odd & even median after sorting)            |
| Row 420      | A3.5            | Question on the empirical relationship between mean, median, and mode.                                         | N080–N089, N098–N099, N113–N114                                       |
| Row 421      | A3.5            | Which statement defines an outlier in a frequency table?                                                       | N003–N005, N011–N012, N100–N101 (also taught in A01)                  |
| Row 422      | A3.5            | Question on mean, mode, and median.                                                                            | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 423      | A3.5            | Calculate the median of the given 10-value dataset.                                                            | N007–N020, N111–N112 (raw odd & even median after sorting)            |
| Row 424      | A3.6            | Question on mode                                                                                               | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 425      | A3.6            | Calculation of mode from grouped frequency data                                                                | N053–N062, N096–N097                                                  |
| Row 426      | A3.6            | Calculation of mode for a continuous series                                                                    | N053–N062, N096–N097                                                  |
| Row 427      | A3.6            | Question on identifying the frequency of the modal class                                                       | N031–N044, N092–N095                                                  |
| Row 428      | A3.6            | Empirical relationship formula between mean, median, and mode                                                  | N080–N089, N098–N099, N113–N114                                       |
| Row 429      | A3.6            | Calculation of mode using the grouped-data formula                                                             | N053–N062, N096–N097                                                  |
| Row 430      | A3.6            | Direct questions on mode                                                                                       | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 431      | A3.6            | Given mode = 5 and mean = 6, calculate the median using the empirical relation                                 | N080–N089, N098–N099, N113–N114                                       |
| Row 432      | A3.6            | Empirical formula for mode using mean and median                                                               | N080–N089, N098–N099, N113–N114                                       |
| Row 433      | A3.6            | Basic question on Standard Deviation                                                                           | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 434      | A3.6            | Finding a missing frequency                                                                                    | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 435      | A3.6            | Find the missing frequency when the mode is given                                                              | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 436      | A3.6            | Three to four numericals on mode                                                                               | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 437      | A3.6            | Numerical problem on mode                                                                                      | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 438      | A3.6            | Finding one missing frequency in a class-interval frequency table when the mode is given                       | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 439      | A3.6            | Finding a missing frequency in a continuous series given the mode                                              | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 440      | A3.6            | Numerical problem finding a missing frequency from a distribution when the mode is given                       | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 441      | A3.6            | Calculation question on Mean Deviation                                                                         | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 442      | A3.6            | Which measure of dispersion is most affected by extreme values?                                                | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 443      | A3.6            | Numerical question on variance                                                                                 | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 444      | A3.6            | Questions (about 5) on standard deviation and variance                                                         | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 445      | A3.6            | Variance transformation numerical: given Var(X) = 3, find Var(4X + 2)                                          | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 446      | A3.6            | Coefficient of variation formula connecting standard deviation and mean                                        | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 447      | A3.6            | Coefficient of variation                                                                                       | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 448      | A3.6            | Calculate arithmetic mean using coefficient of variation and standard deviation                                | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 449      | A3.6            | Question linking variance and probability.                                                                     | not answered — mis-tagged dispersion/SD/MD/CV row; belongs to A06–A07 |
| Row 450      | A3.6            | Find missing frequency x in a grouped frequency table given the mode value                                     | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 451      | A3.6            | Mode question in statistics                                                                                    | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 452      | A3.6            | Mode numerical where mode is given as 25                                                                       | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 453      | A3.6            | Mode of a dataset where 11 and 12 each occur twice                                                             | N028–N030, N107–N108 (explicitly bimodal, never averaged)             |
| Row 454      | A3.6            | Calculate Mode from grouped data (and missing frequency / F1 calculation asked in morning shift).              | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 455      | A3.6            | If Mode = 5 and Mean = 6, find Median using the empirical relationship                                         | N080–N089, N098–N099, N113–N114                                       |
| Row 456      | A3.6            | Numerical to find missing frequency of the modal class in a continuous frequency distribution given the mode   | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 457      | A3.6            | Questions on mean, median, and mode (including a specific numerical on mode)                                   | N007–N020, N031–N044, N075–N079 (raw, grouped, and missing-f median)  |
| Row 458      | A3.6            | Question on mode (and possibly producer/consumer? caption says 'प्रोड्यूस एंड मोड')                                | N026–N030, N053–N074, N096–N097, N107–N110                            |
| Row 459      | A3.6            | Given mode = 105 and class intervals, find the missing frequency of a class interval.                          | N063–N074 (teacher missing f1 + learner missing f2)                   |
| Row 460      | A3.6            | Find the missing frequency f (F2) in a grouped frequency distribution given that the mode is 24.               | N063–N074 (teacher missing f1 + learner missing f2)                   |

**Key Mis-Tagged Rows in Other Syllabus IDs Also Covered in A05:**

- **Row 38 (A1.3)**: How many quartiles divide a dataset into four equal parts? → N022–N025, N103–N104 (3 quartiles).

- **Rows 63, 148, 174, 177, 213, 304, 370, 383 (A1.5 / A2.1 / A2.2 / A2.4 / A3.1 / A3.4)**: Empirical relation numericals (Mode = 3 Median − 2 Mean) → N080–N089, N098–N099, N113–N114.

- **Rows 146, 173, 176, 187 (A2.1 / A2.2)**: Raw median of unsorted even dataset → N013–N020.

- **Rows 168, 169, 171, 345, 348, 350, 353, 381 (A2.2 / A3.3 / A3.4)**: Finding missing frequency from grouped Mode (including June 2026) → N063–N074.

- **Rows 302, 336, 344, 382 (A3.1 / A3.3 / A3.4)**: Grouped median and grouped mode of retail loans → N031–N062, N090–N097.

## 3. All 14 Numerical Problems Worked Twice (Basic 8-Function Calculator Keys)

1.  **Raw Odd Median (N008–N010)**: 18, 42, 21, 25, 19.

    - Method 1 (Sort & pick (N+1)/2 = 3rd): 18, 19, [21], 25, 42 → **21 lakh**.

    - Method 2 (Eliminate extremes inward): drop (18, 42), drop (19, 25) → **21 lakh**.

2.  **Raw Even Median (N013–N017)**: 18, 19, 21, 25, 30, 42.

    - Method 1 (Average 3rd & 4th): (21 + 25) ÷ 2 = 46 ÷ 2 = **23 lakh**.

    - Method 2 (Midpoint check): 21 + (25 − 21) ÷ 2 = 21 + 2 = **23 lakh**.

    - Calculator keys: 21 + 25 = ÷ 2 = (23).

3.  **Check 1 — Unsorted Raw Even Median (N019–N020)**: 32, 14, 26, 20.

    - Method 1 (Sort 14, 20, 26, 32; average 2nd & 3rd): (20 + 26) ÷ 2 = **23 lakh**.

    - Method 2 (Half-gap check): 20 + (26 − 20) ÷ 2 = 20 + 3 = **23 lakh**.

    - Calculator keys: 20 + 26 = ÷ 2 = (23).

4.  **Lucknow Grouped Median (N031–N042)**: 80 loans (0–10: 5, 10–20: 13, 20–30: 27, 30–40: 20, 40–50: 15; CF 5, 18, 45, 65, 80).

    - Method 1 (Bottom-up): 20 + [(40 − 18) ÷ 27] × 10 = 20 + 8.1481 = **28.15 lakh**.

    - Method 2 (Top-down from upper wall 30): 30 − [(45 − 40) ÷ 27] × 10 = 30 − 1.8519 = **28.15 lakh**.

    - Calculator keys: 40 − 18 = ÷ 27 = × 10 = + 20 = (28.1481).

5.  **Lucknow Grouped Q1 (N045–N047)**: N/4 = 20, class 20–30.

    - Method 1 (Bottom-up): 20 + [(20 − 18) ÷ 27] × 10 = 20 + 0.7407 = **20.74 lakh**.

    - Method 2 (Top-down): 30 − [(45 − 20) ÷ 27] × 10 = 30 − 9.2593 = **20.74 lakh**.

    - Calculator keys: 20 − 18 = ÷ 27 = × 10 = + 20 = (20.7407).

6.  **Check 2 — Lucknow Grouped Q3 (N048–N052)**: 3N/4 = 60, class 30–40.

    - Method 1 (Bottom-up): 30 + [(60 − 45) ÷ 20] × 10 = 30 + 7.50 = **37.50 lakh**.

    - Method 2 (Top-down): 40 − [(65 − 60) ÷ 20] × 10 = 40 − 2.50 = **37.50 lakh**.

    - Calculator keys: 60 − 45 = ÷ 20 = × 10 = + 30 = (37.5).

7.  **Lucknow Grouped Mode (N053–N062)**: Modal class 20–30, f1 = 27, f0 = 13, f2 = 20, h = 10.

    - Method 1 ((f1 − f0)/(2f1 − f0 − f2)): 20 + (14 ÷ 21) × 10 = **26.67 lakh**.

    - Method 2 (Δ1 / (Δ1 + Δ2) with Δ1 = 14, Δ2 = 7): 20 + (14 ÷ 21) × 10 = **26.67 lakh**.

    - Calculator keys: 14 ÷ 21 = × 10 = + 20 = (26.6667).

8.  **Missing Modal Frequency f1 from Mode (N063–N069 — June 2026 pattern)**: Mode = 116, class 110–120, f0 = 12, f2 = 16.

    - Method 1 (Peel-off & solve): (116 − 110) ÷ 10 = 0.6 → (f1 − 12)/(2f1 − 28) = 0.6 → 0.2 f1 = 4.8 → f1 = **24**.

    - Method 2 (Forward substitution check): 110 + [(24 − 12)/(48 − 12 − 16)] × 10 = 110 + (12 ÷ 20) × 10 = 116 (exact).

    - Calculator keys: 116 − 110 = ÷ 10 = (0.6); 0.6 × 28 = − 12 = (4.8); ÷ 0.2 = (24).

9.  **Check 3 — Missing Succeeding Frequency f2 from Mode (N070–N074)**: Mode = 24, class 20–30, f1 = 20, f0 = 12.

    - Method 1 (Peel-off & solve): (24 − 20) ÷ 10 = 0.4; 8 ÷ (28 − f2) = 0.4 → 28 − f2 = 20 → f2 = **8**.

    - Method 2 (Forward substitution check): 20 + [(20 − 12)/(40 − 12 − 8)] × 10 = 20 + (8 ÷ 20) × 10 = 24 (exact).

    - Calculator keys: 24 − 20 = ÷ 10 = (0.4); 8 ÷ 0.4 = (20); 28 − 20 = (8).

10. **Missing Median Class Frequency f from Median (N075–N077)**: N = 60, Median = 26, class 20–30, cf = 18.

    - Method 1 (Peel-off & solve): 26 − 20 = 6; f = [(30 − 18) × 10] ÷ 6 = 120 ÷ 6 = **20**.

    - Method 2 (Forward check): 20 + (12 ÷ 20) × 10 = 20 + 6 = 26 (exact).

    - Calculator keys: 30 − 18 = × 10 = ÷ 6 = (20).

11. **Check 4 — Missing cf from Median (N078–N079)**: N = 80, Median = 35, class 30–40, f = 24.

    - Method 1 (Peel-off & solve): [(35 − 30) ÷ 10] × 24 = 12; cf = 40 − 12 = **28**.

    - Method 2 (Forward check): 30 + [(40 − 28) ÷ 24] × 10 = 30 + 5 = 35 (exact).

    - Calculator keys: 35 − 30 = ÷ 10 = × 24 = (12); 40 − 12 = (28).

12. **Empirical Relation Sums (N086–N089, N098–N099, N113–N114)**:

    - Teacher (Mean 30, Mode 24): Median = (24 + 60) ÷ 3 = **28**; 1:2 split check 30 − 28 = 2, 28 − 24 = 4 (exact).

    - Check 5 (Mean 18, Mode 12): Median = (12 + 36) ÷ 3 = **16**; 1:2 split check 18 − 16 = 2, 16 − 12 = 4 (exact).

    - Case Q4 (Mean 32, Median 29): Mode = 3(29) − 2(32) = 87 − 64 = **23 lakh**; gap check 32 − 23 = 9 = 3 × (32 − 29) (exact).

    - Exam Round Q6 (Median 20, Mode 14): Mean = (3 × 20 − 14) ÷ 2 = 46 ÷ 2 = **23**; gap check 23 − 14 = 9 = 3 × (23 − 20) (exact).

13. **Kota Case Q2 — Inclusive Grouped Median (N094–N095)**: N = 60, inclusive 1–10: 4, 11–20: 12, 21–30: 20, 31–40: 18, 41–50: 6 (CF 4, 16, 36, 54, 60). True class 20.5–30.5.

    - Method 1 (Bottom-up): 20.5 + [(30 − 16) ÷ 20] × 10 = 20.5 + 7 = **27.5 lakh**.

    - Method 2 (Top-down): 30.5 − [(36 − 30) ÷ 20] × 10 = 30.5 − 3 = **27.5 lakh**.

    - Calculator keys: 30 − 16 = ÷ 20 = × 10 = + 20.5 = (27.5).

14. **Kota Case Q3 — Inclusive Grouped Mode (N096–N097)**: True modal class 20.5–30.5, f1 = 20, f0 = 12, f2 = 18, h = 10.

    - Method 1 ((f1 − f0)/(2f1 − f0 − f2)): 20.5 + (8 ÷ 10) × 10 = 20.5 + 8 = **28.5 lakh**.

    - Method 2 (Δ1 / (Δ1 + Δ2) with Δ1 = 8, Δ2 = 2): 20.5 + (8 ÷ 10) × 10 = **28.5 lakh**.

    - Calculator keys: 20 − 12 = (8); 40 − 12 − 18 = (10); 8 ÷ 10 = × 10 = + 20.5 = (28.5).

## 4. Blind Listening Pass (Spoken Lines Only — First-Time Student Audit)

Every spoken line (N001–N118) was audited without looking at the visual cues:

1.  **N002**: Opening phrase "Good to have you back at the Lucknow desk" echoed A02's greeting in greetings.md. Rewritten to "Step back into Lucknow with me — take a steady breath..." for a 100% fresh greeting.

2.  **N035**: "Look down the cumulative column" assumed visual scanning. Rewritten to "Follow the cumulative column".

3.  **N054–N056**: "clearly the tallest bar", "Picture that tallest bar", and "right-hand slope" leaned on visual chart geometry. Rewritten to "clearly the largest count", "Picture that largest group", and "heavier upper neighbour above twenty-five lakh" so an audio-only listener tracks it effortlessly.

4.  **N062**: "step-down on the left ... step-down on the right" depended on left/right orientation. Rewritten to "step-down to the preceding class ... step-down to the next class".

5.  **N064**: "Look at the smudged figures now standing on the board" used "Look at". Rewritten to "The smudged figures now stand on the board".

6.  **N077**: "verified in seconds" triggered the banned-word check (seconds). Rewritten to "verified straight away".

7.  **N084**: "Look back at our own eighty-loan Lucknow table" used "Look back". Rewritten to "Recall our own eighty-loan Lucknow table".

8.  **Zero-repetition check**: Verified that every check (Check 1 raw even median, Check 2 grouped Q3, Check 3 missing f2 from mode, Check 4 missing cf from median, Check 5 empirical median), every Kota case question (Q1 inclusive L, Q2 inclusive grouped median, Q3 inclusive grouped mode, Q4 empirical mode, Q5 open-ended class choice), and every Quick Six-Question Exam Round item (Q1 count of quartiles, Q2 Q2 = median, Q3 bimodal trap, Q4 nominal qualitative mode, Q5 unsorted odd raw median, Q6 empirical mean) tests a distinct skill with zero repeats.

**Final Blind Listening Scores:** Clarity **9.5 / 10**, Flow **9.5 / 10**. Zero lint errors across all 118 lines (3,991 spoken words).

## 5. Uncertainties

- None on the formulas, textbook definitions, or numerical calculations: all four primary open-textbook sources (OpenStax *Statistics* §2.3, OpenStax *Introductory Statistics 2e* §2.5, NCERT *Statistics for Economics* Ch. 5 Reprint 2026–27, and IGNOU eGyanKosh Unit 8) were opened directly and verified verbatim.

- One minor syllabus tagging note in bank.csv: Rows 407–409, 433, and 441–449 are tagged A3.5/A3.6 in bank.csv even though they ask about standard deviation, variance, mean deviation, and coefficient of variation; these are properly deferred to Lessons A06–A07 rather than padded into A05.
