# Blind Listening Review: ABM Lesson A20 ("Four Forces in One Ledger: Time Series Components and Trend")

## Part 1: The Student

### 1. What I actually remember (and what is fuzzy)
After listening once on my phone after office, here is what stuck clearly:
- A time series has four components (TSCI): **Trend (T)** is the smooth long-term direction over many years; **Seasonal (S)** repeats inside one calendar year (festivals, quarters, summer); **Cyclical (C)** is a multi-year business wave (prosperity, recession, depression, recovery — isolated by the residual method); and **Irregular (I)** is a one-off shock like a flood or strike. Quick clock rule: inside one year is seasonal; past one year is cyclical.
- Two decomposition models: **Additive** (`Y = T + S + C + I`, fixed rupee swings, seasonal effects sum to 0) and **Multiplicative** (`Y = T × S × C × I`, default in banking, proportional swings, 4 quarterly seasonal indices sum to 400 and 12 monthly indices sum to 1,200).
- Four methods to measure trend:
  1. **Freehand curve:** quick by eye, subjective.
  2. **Semi-averages:** split into two equal halves, average each half, join them. If the number of years is odd, discard the middle year completely.
  3. **Moving averages (MA):** slide a window across the table. Odd windows (3-year, 5-year) land directly on a middle year; even windows (4-quarter) fall between quarters, so you take a 2-period average of consecutive MAs (**Centred Moving Average, CMA**) to align back on actual quarters. Moving averages smooth out noise to *reveal* trend (they never eliminate trend), and they lose periods at both ends.
  4. **Method of Least Squares (`Yc = a + bX`):** when you code time `X` so `sum of X = 0`, the shortcuts work (`a = sum Y / n`, `b = sum XY / sum X^2`). For odd years, put 0 on the middle year (`-2, -1, 0, +1, +2`). For even years, step by twos (`-3, -1, +1, +3`) so there are no decimals — and remember the next forecast year jumps by 2 (e.g., Year 5 is `+5`, not `+4`).
- **Percentage of Trend** is `(actual Y / trend Yc) × 100`. **Relative Cyclical Residual** is `((actual - trend) / trend) × 100`, which always differs from Percentage of Trend by 100.

What is fuzzy:
- The second-degree parabola equations (`100 = 5a + 10c` and `214 = 10a + 34c`). The voice rattled off four raw sums and jumped straight into those two equations without ever stating the two general normal equations they came from.
- The rapid-fire five-topic cluster right before the Udaipur case study (parabola -> Percentage of Trend -> base-year trend percentage -> back to Percentage of Trend & relative cyclical residual -> outliers -> back to parabola). On a phone it felt like a blur of bounced topics.

### 2. Does it feel like one connected class, or separate points stuck together?
The first three-quarters of the class (Lucknow's deposit chart -> TSCI -> Additive vs Multiplicative -> all four trend methods) and the Udaipur gold-loan case study at the end flow really well. **However, one big late-added block right before Udaipur breaks the flow badly:**
1. **Ping-ponging across five topics right after promising "two quick extra rules":**
   > "Before our case study, keep two quick extra rules in your pocket — both have appeared as direct one-mark questions in past exams. ... Take care, a similar name means another sum. A trend percentage against a base year has no trend line in it. ... Now come back to Percentage of Trend. It has a second version with a small change... These two figures also show you an outlier... Now come back to the second-degree parabola for a moment."
   We were promised two quick one-mark rules, and instead we bounced from parabola -> Percentage of Trend -> base-year trend percentage -> back to Percentage of Trend -> relative cyclical residual -> outliers -> back to parabola! That whole section feels visibly stitched in late and breaks the clean build-up to Udaipur.

### 3. Where would I get lost or confused?
I would definitely **stop or rewind** at two places (which caps Clarity at 7):
1. **Missing data points in Kalpana's even-year practice question (makes no sense without the screen):**
   > "Look at Kalpana's four-year digital transactions in lakh on the board, from twenty up to thirty-four, with the even-year X codes beside them. Find a and b, then forecast Year five at X equal to plus five. (pause 25 seconds)"
   The voice never speaks the middle two numbers (`twenty-four` and `thirty`)! Listening on a phone, I literally cannot do the sum until the answer starts reading `"twenty plus twenty-four plus thirty plus thirty-four"`.
2. **Parabola equations appear out of thin air:**
   > "Five years: ten, thirteen, eighteen, twenty-five, thirty-four. The sum of Y is one hundred. The sum of X squared times Y is two hundred fourteen. X squared adds to ten, and X to the power four adds to thirty-four. So one hundred is five a plus ten c. And two hundred fourteen is ten a plus thirty-four c."
   Because the teacher never stated the two general normal equations first, I had no idea why `100` turned into `5a + 10c` and `214` turned into `10a + 34c`. I would have to stop and rewind here.
3. **Missing `"times one hundred"` in the relative cyclical residual formula:**
   > "It has a second version with a small change: take actual minus trend and divide by the trend. This is the relative cyclical residual."
   It never says `"and multiply by one hundred"`, yet the answer right after is `"minus ten per cent"` (not `-0.10`).

### 4. Where does it feel clumsy, robotic, choppy or repetitive when heard aloud?
- **Choppy, telegraphic voice in the late-added pre-Udaipur block** compared to the smooth, warm narration in the rest of the class:
  > "Take care, a similar name means another sum. A trend percentage against a base year has no trend line in it."
  > "Five years: ten, thirteen, eighteen, twenty-five, thirty-four. ... So one hundred is five a plus ten c. And two hundred fourteen is ten a plus thirty-four c. Double the first one and take it away from the second. What is left?"
  > "Fourteen is fourteen c. So c is one. Put it back in the first equation: five a is ninety, and a is eighteen."
  The clipped sentence fragments stand out immediately against the teacher's natural voice everywhere else.

### 5. Questions and pauses: do they help or break the flow?
Most of the pauses are **very helpful** — especially the `20` and `25` second pauses on semi-averages, centred moving averages, and Udaipur Q2, plus the `"pause the video if you need a moment"` cues.
- **Keep:** All questions are worth keeping (once Kalpana's four numbers are spoken aloud).
- **Adjust timing only:** Four pauses are too short on a basic calculator — the relative cyclical residual check (`8 seconds` -> `12 seconds`), Udaipur Q3 (`7 seconds` -> `12 seconds`), Udaipur Q4 (`10 seconds` -> `15 seconds`), and Udaipur Q5 (`10 seconds` -> `15 seconds`).

### 6. How the teacher could say it better
See the four concrete spoken edits in **Part 2** below — reading Kalpana's four numbers aloud, fixing the missing `"multiply by one hundred"`, stating the two general parabola equations before plugging in numbers, and setting up the extra topics cleanly.

### 7. Scores out of 10 & Would I pay for this course?
- **Clarity:** 7/10 (capped at 7 because Kalpana's practice problem omits two of its four numbers aloud and the parabola equations jump straight to numbers without stating the formulas)
- **Flow between topics:** 7/10 (the core class and Udaipur case are an 8.5, pulled down by the bounced five-topic block right before Udaipur)
- **Exam preparation:** 9/10 (excellent coverage of every CAIIB time-series staple: TSCI, additive vs multiplicative, odd semi-averages, 4-quarter CMA, odd/even least squares, and Percentage of Trend)
- **Likelihood to keep watching:** 8/10 (practical branch examples, memorable one-line hooks, clear calculator steps)

**Would I pay for a course of lessons like this?**
Yes — once Kalpana's four numbers are spoken aloud and the late-added parabola/residual block is smoothed out. The core teaching on time-series decomposition and least squares is genuinely clear and exam-focused.

---

## Part 2: The Fixes

1. **Missing numbers in Kalpana's even-year least-squares practice**
   - OLD: "Look at Kalpana's four-year digital transactions in lakh on the board, from twenty up to thirty-four, with the even-year X codes beside them."
   - NEW: "Look at Kalpana's four-year digital transactions in lakh on the board: twenty, twenty-four, thirty, and thirty-four, with the even-year X codes beside them."
   - Why: Speaks all four numbers aloud so a phone listener can actually solve the problem during the pause without squinting at the screen.

2. **Misleading "two quick extra rules" intro before the longer extra-topics block**
   - OLD: "Before our case study, keep two quick extra rules in your pocket — both have appeared as direct one-mark questions in past exams."
   - NEW: "Before our case study, keep two quick extra topics in your pocket, the second-degree parabola and trend percentages, both of which have appeared in past exams."
   - Why: Sets the right expectation upfront instead of promising two quick one-mark rules and then running through five sub-topics.

3. **Missing "multiply by one hundred" in the relative cyclical residual formula**
   - OLD: "Now come back to Percentage of Trend. It has a second version with a small change: take actual minus trend and divide by the trend. This is the relative cyclical residual."
   - NEW: "Returning to Percentage of Trend, there is one close cousin called the relative cyclical residual: take actual minus trend, divide by the trend, and multiply by one hundred."
   - Why: Completes the formula so it produces a percentage matching the spoken answer, and smooths the return from base-year trend percentage. Also increase the pause on the branch residual question from 8 seconds to 12 seconds.

4. **Second-degree parabola jumps straight to numbers without stating the two normal equations**
   - OLD: "Now come back to the second-degree parabola for a moment. Its middle number, b, was easy. To find a and c, the paper gives two equations. Five years: ten, thirteen, eighteen, twenty-five, thirty-four. The sum of Y is one hundred. The sum of X squared times Y is two hundred fourteen. X squared adds to ten, and X to the power four adds to thirty-four. So one hundred is five a plus ten c. And two hundred fourteen is ten a plus thirty-four c."
   - NEW: "One last check on the second-degree parabola before our case study. Its middle coefficient b was easy, and to find a and c we plug our table sums into two standard equations: sum of Y equals n times a plus c times sum of X squared, and sum of X squared times Y equals a times sum of X squared plus c times sum of X to the power four. For five years with values ten, thirteen, eighteen, twenty-five, and thirty-four, sum of Y is one hundred, sum of X squared times Y is two hundred fourteen, sum of X squared is ten, and sum of X to the power four is thirty-four. Plugging those in gives one hundred equals five a plus ten c, and two hundred fourteen equals ten a plus thirty-four c."
   - Why: Gives the listener the two general normal equations first so they know how `five a plus ten c` and `ten a plus thirty-four c` are formed.

**Additional pause increases needed (no wording rewrite required):**
- Udaipur Case Question 3 (forecast Year 7 gold-loan book): increase from 7 seconds to 12 seconds.
- Udaipur Case Question 4 (three-year moving average for Year 3 and whether Narendar is right): increase from 10 seconds to 15 seconds.
- Udaipur Case Question 5 (Percentage of Trend for Year 5 and autumn wedding demand component): increase from 10 seconds to 15 seconds.

---

## Part 3: The Pauses (Faults Only)

1. **Percentage of trend and relative cyclical residual: 225 crore against trend 250 (`(pause 8 seconds)`)** — Too short to calculate both `225 / 250 × 100 = 90%` and `(225 - 250) / 250 × 100 = -10%` immediately after hearing a brand-new formula. Needs **12 seconds**.
2. **Udaipur Case Question 3: forecast gold-loan book for Year 7 (`(pause 7 seconds)`)** — Too short to determine `X = +4`, key `11.20 × 4 = 44.80`, and add `102` on a basic calculator. Needs **12 seconds**.
3. **Udaipur Case Question 4: Year 3 moving average and Narendar's claim (`(pause 10 seconds)`)** — Too short to sum `92 + 100 + 112 = 304`, divide by 3 (`101.33`), and evaluate whether Narendar is right. Needs **15 seconds**.
4. **Udaipur Case Question 5: Year 5 Percentage of Trend and autumn wedding demand (`(pause 10 seconds)`)** — Too short to key `126 / 124.40 × 100 = 101.29%` on a basic calculator and answer Part b. Needs **15 seconds**.
