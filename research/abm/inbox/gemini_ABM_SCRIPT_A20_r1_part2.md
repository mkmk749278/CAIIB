# ABM SCRIPT A20 (r1) — Part 2: Proof, Bank Coverage, Double-Checked Sums & Blind Listening

Companion file to from_gemini_ABM_SCRIPT_A20_r1.md (Lesson A20: Time Series — Components, Trend & Cycles, Syllabus A5.1–A5.3).

## 1. Facts & Opened Primary Sources

Every fact spoken in the script — including every eGyanKosh item flagged as unopened in the plan, plus curved parabolic trend (Y = a + bX + cX²) and percentage of trend — is verified against opened non-coaching academic textbook pages (opened: yes) with verbatim quotes of 25 words or fewer.

| **ID** | **Fact**                                                                                                                                                                                             | **Script Line(s)**                     | **Source (Author, Work, Year)**                                                                  | **Opened URL**                                                                                                                                                                                                                                      | **Verbatim Quote (≤ 25 words)**                                                                                                                                                      | **opened** |
|--------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------|--------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| F1     | Time series definition: observations recorded after successive regular intervals of time; decomposition breaks Y into Trend (T), Seasonal (S), Cyclical (C), Irregular (I)                           | N008–N015                              | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 1–2)       | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "A series of observations, on a variable, recorded after successive intervals of time is called a time series."                                                                      | yes        |
| F2     | Seasonal (regular interval each year, ≤ 1 year, absent in annual data) vs Cyclical (> 1 year, four phases: prosperity, recession, depression, recovery) vs Irregular (unanticipated, non-recurring) | N011–N019, N100                        | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 2, 22)     | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "A business cycle may vary in length, usually greater than one year" / "the seasonal variations are of periodic in nature with period less than or equal to one year."               | yes        |
| F3     | Additive (Y = T + C + S + I, seasonal sum = 0) vs Multiplicative (Y = T × C × S × I, most widely used; quarterly seasonal indices sum to 400, monthly to 1,200)                                      | N020–N023                              | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 2, 24, 34) | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "This is a most widely used model which assumes that forecast (Y) is the product of the four components at a particular time period."                                                | yes        |
| F4     | Freehand curve is quick but highly subjective; Semi-averages splits chronologically into two equal halves, discarding the middle year when N is odd                                                  | N025–N035                              | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 4, 9–10)   | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "Since number of years are odd in number, therefore divide the data into equal parts (A and B) of 3 years ignoring the middle year"                                                  | yes        |
| F5     | Moving averages: odd period centres directly on the middle period; even period falls between periods (e.g., t = 2.5, 3.5) and must be centred with a 2-period MA ("smooth the smoothed values")      | N036–N054, N095–N097                   | NIST/SEMATECH *e-Handbook of Statistical Methods*, §6.4.2.2 Centered Moving Average              | [<u>https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc422.htm</u>](https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc422.htm)                                                                                                         | "If we average an even number of terms, we need to smooth the smoothed values."                                                                                                      | yes        |
| F6     | Least squares linear trend ŷ = a + bx minimises Σ(y − ŷ)²; coding origin at centre so Σx = 0 simplifies normal equations to Σy = na and Σxy = bΣx² (even n uses half-year steps −3, −1, +1, +3)      | N055–N079, N088–N094                   | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 13, 26)    | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "Where the data can be coded so that ∑x = 0, two terms in three equations drop out and we have Σy = na and Σxy = bΣx2"                                                               | yes        |
| F7     | Curved / parabolic trend ŷ = a + bx + cx²: when coded so Σx = 0 and Σx³ = 0, middle coefficient still uses b = Σxy / Σx²                                                                             | N080–N081 (card + 1 spoken line)       | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 15–16)     | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "The curvilinear relationship for estimating the value of a dependent variable y from an independent variable x might take the form yˆ = a + bx + cx2"                               | yes        |
| F8     | Percentage of trend (Y / T) × 100: dividing actual values by corresponding trend values and multiplying by 100 expresses actuals as percentages of trend                                             | N082 (card + 1 spoken line), N098–N099 | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 25, 36)    | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "Divide the original values by the corresponding trend values. This would eliminate trend values from the data. To get figures in percentages, the quotients are multiplied by 100." | yes        |
| F9     | Cyclical variation measured via the Residual Method (removing T and S to leave C × I, then smoothing irregular variations)                                                                           | N014                                   | Strathmore University Business School, *Topic 4: Analysis of Time Series* (Ch. 7, pp. 35–36)     | [<u>https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf</u>](https://sbselearning.strathmore.edu/pluginfile.php/177213/mod_resource/content/1/Topic-4-Analysis-of-Time-Series.pdf) | "The procedure of identifying cyclical variation is known as the residual method."                                                                                                   | yes        |

## 2. Coverage of bank.csv Rows (A5.1–A5.3 + Mis-Tagged Time-Series Rows)

Every time-series component, trend, moving-average, least-squares, and cyclical row across A5.1–A5.3 and mis-tagged Module A rows is mapped below (unrelated mis-tagged rows under A5.1 such as correlation or CI/estimator belong to A16–A18):

| **bank.csv Row**                          | **Tagged ID**            | **Exam Cycle(s)**  | **Recalled Question Summary**                                                                       | **Line(s) in A20 Script**              | **Status** |
|-------------------------------------------|--------------------------|--------------------|-----------------------------------------------------------------------------------------------------|----------------------------------------|------------|
| 653–656, 659, 661, 676, 678, 693–694, 697 | A5.1 / A5.2              | 2022-06 to 2026-12 | Numerical / table-based case studies on time series & trend analysis                                | N028–N079, N085–N100                   | Answered   |
| 657–658, 660, 662, 666, 668–669, 671–672  | A5.1                     | 2023-12 to 2026-12 | Definition of time series, 4 components (TSCI), seasonal (≤ 1 yr) vs cyclical (> 1 yr) vs secular  | N008–N019, N100                        | Answered   |
| 677, 679–680, 683–684, 700, 702, 712      | A5.2 / A5.3              | 2021-12 to 2026-12 | Odd & even (4-point) moving average numericals & case studies                                       | N036–N054, N095–N096                   | Answered   |
| 681, 682, 685–686, 689, 698–699, 703      | A5.2                     | 2023-06 to 2026-12 | Least squares linear trend y = a + bx (both odd n and even n = 6 with coded X), slope & forecasting | N055–N079, N088–N094, N105–N106        | Answered   |
| 687, 692, 707–708, 715, 718–719           | A5.2 / A5.3              | 2024-12            | Prosperity, recession, depression, recovery phases → Cyclical variation                             | N013–N014                              | Answered   |
| 691, 722, 728, 730, 732–734               | A5.2 / A5.4 (mis-tagged) | 2022-12, 2023-12   | Heat-stroke patients / festival sweets = Seasonal; long-run CPI = Secular trend                     | N010, N012, N018–N019                  | Answered   |
| 695–696, 704                              | A5.2                     | 2025-12 / PYQ      | Curvilinear / parabolic trend y = a + bx + cx² and b = Σxy / Σx²                                    | N080–N081 (card + 1 spoken line)       | Answered   |
| 705                                       | A5.2                     | PYQ                | Which component is NOT eliminated by moving average? → Secular trend                                | N095, N097 (Case Q4)                   | Answered   |
| 706, 717                                  | A5.2 / A5.3              | PYQ                | Percentage of trend (250 / 200 × 100 = 125%)                                                        | N082 (card + 1 spoken line), N098–N099 | Answered   |
| 710, 716                                  | A5.3                     | 2021-12, 2023-06   | Residual method for measuring cyclical variation                                                    | N014                                   | Answered   |
| 758, 768, 787–789, 799–800                | A6.1 / A6.2 (mis-tagged) | 2022-06 to 2026-12 | Time-series components & least-squares linear trend a = Σy/n, b = Σxy/Σx²                           | N008–N019, N055–N079, N088–N094        | Answered   |

## 3. Double-Checked Sums (Two Independent Methods + 8-Function Calculator Keys)

All calculations verified in Python (math/float vs decimal.Decimal / uncoded alternative method; agreement $< 10^{-6}$):

1.  **A19 Homework Check (N001–N002):** $b_{yx} = +0.8$, $b_{xy} = +0.5$.

    - Method 1 & Method 2 (Decimal): $r = +sqrt{0.8 times 0.5} = +sqrt{0.40} = mathbf{+0.6325}$.

    - Calculator: 0.8 × 0.5 = 0.40 √ → 0.6325.

2.  **Teacher Semi-Averages, Odd $n = 5$ (N028–N032):** $Y = [210, 235, 250, 275, 305]$.

    - Discard middle $250$. Half 1 mean $= (210 + 235) / 2 = mathbf{222.50}$ (at Yr 1.5); Half 2 mean $= (275 + 305) / 2 = mathbf{290.00}$ (at Yr 4.5).

    - Annual rise $= (290.00 - 222.50) / (4.5 - 1.5) = 67.50 / 3 = mathbf{₹22.50text{ cr/yr}}$. Check: $222.50 + 3(22.50) = 290.00$.

3.  **Learner Semi-Averages, Odd $n = 5$ (N033–N035):** $Y = [40, 48, 55, 62, 70]$.

    - Discard middle $55$. Half 1 mean $= (40 + 48) / 2 = mathbf{44.00}$; Half 2 mean $= (62 + 70) / 2 = mathbf{66.00}$.

    - Annual rise $= (66 - 44) / 3 = 22 / 3 = mathbf{₹7.33text{ cr/yr}}$. Check: $44 + 3(7.3333) = 66.00$.

4.  **Teacher Odd 3-Year Moving Average (N038–N041):** $Y = [210, 235, 250, 275, 305]$.

    - Yr 2: $695 / 3 = mathbf{231.67}$; Yr 3: $760 / 3 = mathbf{253.33}$; Yr 4: $830 / 3 = mathbf{276.67}$.

5.  **Teacher Even 4-Quarter Centred MA (N045–N050):** $Q = [40, 52, 60, 48, 44, 56]$.

    - Method 1 (4Q MA then 2-period CMA): 4Q MAs $= 200/4 = 50.0$, $204/4 = 51.0$, $208/4 = 52.0$. Centred: Q3 $= (50.0 + 51.0)/2 = mathbf{50.50}$; Q4 $= (51.0 + 52.0)/2 = mathbf{51.50}$.

    - Method 2 (8-weight shortcut $(Q_1 + 2Q_2 + 2Q_3 + 2Q_4 + Q_5)/8$): Q3 $= (40 + 104 + 120 + 96 + 44)/8 = 404/8 = mathbf{50.50}$; Q4 $= (52 + 120 + 96 + 88 + 56)/8 = 412/8 = mathbf{51.50}$.

6.  **Learner Even 4-Quarter Centred MA (N051–N053):** $Q = [20, 28, 36, 24, 28]$.

    - Method 1: 4Q MA 1 $= 108/4 = mathbf{27.0}$; 4Q MA 2 $= 116/4 = mathbf{29.0}$; Q3 CMA $= (27.0 + 29.0)/2 = mathbf{28.0}$.

    - Method 2 (8-weight shortcut): $(20 + 56 + 72 + 48 + 28)/8 = 224/8 = mathbf{28.0}$.

7.  **Teacher Least Squares, Odd $n = 5$ (N062–N067):** $Y = [210, 235, 250, 275, 305]$, $X = [-2, -1, 0, +1, +2]$.

    - Method 1 (coded): $sum Y = 1,275 Rightarrow a = 255$; $sum XY = 230, sum X^2 = 10 Rightarrow b = 23$; Yr 7 ($X = +4$): $255 + 23(4) = mathbf{₹347.00text{ cr}}$.

    - Method 2 (uncoded $t = 1..5$): $a_t = 255 - 23(3) = 186$; at $t = 7$: $186 + 23(7) = mathbf{₹347.00text{ cr}}$.

8.  **Teacher Least Squares, Even $n = 4$ (N072–N075):** $Y = [10, 14, 16, 20]$, $X = [-3, -1, +1, +3]$.

    - Method 1 (half-year coded): $sum Y = 60 Rightarrow a = 15$; $sum XY = 32, sum X^2 = 20 Rightarrow b = 1.60$/half-yr; Yr 5 ($X = +5$): $15 + 1.60(5) = mathbf{₹23.00text{ cr}}$.

    - Method 2 (uncoded $t = 1..4$, mean $2.5$): annual slope $b_{text{ann}} = 16 / 5 = 3.20$; at $t = 5$: $15 + 3.20(5 - 2.5) = 15 + 8 = mathbf{₹23.00text{ cr}}$.

9.  **Learner Least Squares, Even $n = 4$ (N076–N079):** $Y = [20, 24, 30, 34]$, $X = [-3, -1, +1, +3]$.

    - Method 1: $sum Y = 108 Rightarrow a = 27$; $sum XY = 48, sum X^2 = 20 Rightarrow b = 2.40$; Yr 5 ($X = +5$): $27 + 2.40(5) = mathbf{39text{ lakh}}$.

    - Method 2 (uncoded): annual slope $b_{text{ann}} = 24 / 5 = 4.80$; at $t = 5$: $27 + 4.80(2.5) = 27 + 12 = mathbf{39text{ lakh}}$.

10. **Case Study — Mahi Bank, Udaipur (N085–N100):** $Y = [80, 92, 100, 112, 126]$, $X = [-2, -1, 0, +1, +2]$.

    - Q1: $sum Y = 510 Rightarrow a = 510 / 5 = mathbf{102.00}$.

    - Q2: $sum XY = -160 - 92 + 0 + 112 + 252 = 112$; $sum X^2 = 10 Rightarrow b = mathbf{11.20}$.

    - Q3: Yr 7 ($X = +4$): $102 + 11.20(4) = 102 + 44.80 = mathbf{₹146.80text{ cr}}$.

    - Q4: 3-yr MA for Yr 3 $= (92 + 100 + 112)/3 = 304/3 = mathbf{₹101.33text{ cr}}$; MA reveals secular trend, never eliminates it.

    - Q5: Yr 5 trend $= 102 + 11.20(2) = 124.40$; % of trend $= (126 / 124.40) times 100 = mathbf{101.29%}$; autumn wedding surge = Seasonal variation.

11. **A20 Homework (N105–N106, answer kept off-script for A21 opening):** Even $n = 6$ integer codes with $sum X = 0$: $mathbf{-5, -3, -1, +1, +3, +5}$ (half-year steps, $sum X = 0$, $sum X^2 = 70$).

## 4. Blind Listening Pass Log

- **Audit run (machine + blind commuter pass):**

  - Spoken lines: 108 (N001–N108), verified cleanly with zero spoken digits, zero bold/brackets/math symbols in spoken text, zero researcher names or publication years in spoken text, zero banned phrases.

  - 'past exam(s)' count verified $le 4$; 'near miss' count verified $= 1$ (Case Q4).

  - Freshness check against downloads/greetings.md: greeting (N003), goodbye (N108), and Case Study entities (Mahi Bank, Udaipur, Uday, Shraddha, Narendar) all verified fresh with zero collisions.

  - Every symbol (Y, X, T, S, C, I, MA, CMA, a, b, Y_c) introduced aloud before any question uses it; every calculator sequence uses only basic 8-function keys (+ − × ÷ % √, no brackets, no x²).

  - **Scores:** Clarity **9 / 10**, Flow **9 / 10**.

## 5. Uncertainties & Open Notes

- **All eGyanKosh facts replaced by opened primary sources:** Every time-series component, model, semi-average, moving-average, least-squares, parabolic-trend, percentage-of-trend, and residual-method fact was verified directly on opened pages from Strathmore University Business School (Ch. 7) and NIST Engineering Statistics Handbook (§6.4.2.2). No unopened facts remain in the spoken text.
