repo: CAIIB id: B09b rows: 9 covered_before: 4 partly_before: 4 missing_before: 1 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. PARTLY — N009, N020–N021 cover daily MTM and independent rates, but omit full Mid-Office functions (NOOP/AGL/stop-loss checks, CRO reporting).
2. PARTLY — N043–N050 teach percentage-volatility VaR, but miss paise/rupee unit-volatility VaR and VaR-adjusted valuation.
3. PARTLY — N043–N066 cover VaR, while deriving Mean, Variance, and Standard Deviation from raw returns first is missing.
4. COVERED — N043–N055 cover multi-day 99% VaR with Z=2.33 and square-root-of-time scaling.
5. PARTLY — N043–N055 use one-tailed Z=1.65 for 95%, without advising to follow an exam-supplied Z=2.
6. COVERED — N043–N055 cover multi-day VaR using Position, daily volatility, given Z-score, and square root of days.
7. COVERED — N043–N055 cover 10-day 99% VaR with Z=2.33 and square root of 10.
8. COVERED — N032–N033 define Monte Carlo simulation using randomly generated price paths and portfolio revaluation.
9. MISSING — BCBS Market Risk Amendment quantitative standards (99% one-tailed, 10-day holding period, 1-year history) are not stated.

```
N019 + | Under the Basel Committee Market Risk Amendment to the 1988 Accord, internal VaR models must use a 99 percent one-tailed confidence level, a 10-day holding period, and at least 1 year, or 250 trading days, of historical data. [FACT?]
N019 + | Ten days gives a bank time to unwind illiquid positions during stress, and one full year captures an entire market cycle rather than one calm month. For example, a bank computing regulatory VaR globally cannot pick a 3-day horizon or 6 months of calm prices. [FACT?]
N019 + | This Basel quantitative rule came up in past exams, including December 2025.
N019 + | Watch the examiner trap: never mix up the 10-day holding period for Basel internal VaR with the 1-day horizon used later in back-testing, or swap 99 percent one-tailed with 95 percent.
N021 + | All of these checks sit with the Treasury Mid-Office, which handles independent risk monitoring, daily mark-to-market valuation, monitoring VaR, NOOP, AGL, and stop-loss limits, running stress tests, and reporting directly to the Chief Risk Officer. [FACT?]
N021 + | Keeping the Mid-Office separate from the dealing room ensures the people taking market bets never control the yardstick that measures their losses. For example, if bond losses hit a stop-loss limit, the Mid-Office escalates it to the CRO independently of the dealer. [FACT?]
N021 + | Treasury Mid-Office duties came up in past exams, including December 2026.
N021 + | In NOT or EXCEPT questions, the examiner often slips a Front-Office dealing duty or Back-Office settlement task into a list of Mid-Office functions to catch you out.
N026 + | Variance-covariance, or parametric VaR, plugs volatilities and correlations into a formula.
N033 + | Monte Carlo's random-scenario definition came up in past exams, including July 2024.
N033 + | Watch a subtle statement trap: the examiner sometimes attaches Monte Carlo's random-path description to the correlation method, which actually refers to variance-covariance VaR.
N045 + | Memorize 1.65 and 2.33 because no-option exam questions often omit them. However, if a question prints a specific z-score such as 2 for 95 percent or 1.93, always use the printed z-score rather than overriding it. [FACT?]
N045 + | For example, on a Rs 60,000 position with 2 percent daily volatility, one standard deviation is Rs 1,200; using a given z-score of 2 gives Rs 2,400 one-day VaR, whereas overriding with 1.65 gives Rs 1,980 and loses the mark. [FACT?]
N045 + | Watch two extra examiner twists: first, if the prompt gives share count and share price, multiply them first to get position value; second, check whether the answer is asked in crore or lakh, since 0.8842 crore equals 88.42 lakh.
N050 + | Sometimes a question gives a security's market price, say Rs 98.50, and its one-standard-deviation daily move in paise, say 30 paise, instead of a percentage. First convert paise to rupees by dividing by 100 to get Rs 0.30. [FACT?]
N050 + | Because multiplying by price and dividing by price cancel out, one-day VaR is simply Rs 0.30 times the z-score. At 99 percent confidence, 0.30 times 2.33 gives Rs 0.699, or about 70 paise. [FACT?]
N050 + | If the question asks for the VaR-adjusted worst valuation at that confidence level, subtract Rs 0.699 from Rs 98.50 to get Rs 97.80. [FACT?]
N050 + | The unit trap here is forgetting to divide paise by 100, which inflates your VaR by a hundred times.
N066 + | Now solve a multi-step branch case in today's exam style, where you derive volatility from raw returns before computing VaR. Deriving mean, variance, and standard deviation before computing VaR came up in past exams, including June 2026.
N066 + | South Bank's treasury holds 4,000 corporate bonds priced at Rs 1,000 each. Over the last 5 trading days, daily percentage returns were plus 4 percent, minus 2 percent, plus 2 percent, 0 percent, and plus 1 percent.
N066 + | Step one: find the portfolio value and the mean daily return. [hold 6s]
N066 + | Press 4,000, times, 1,000, equals Rs 40,00,000, or Rs 40 lakh. For the mean, press 4, minus, 2, plus, 2, plus, 0, plus, 1, equals 5, divided by 5, equals 1 percent.
N066 + | Step two: find the population variance of daily returns by squaring each day's deviation from the 1 percent mean and dividing the sum by 5. [hold 8s] [FACT?]
N066 + | Deviations from 1 are plus 3, minus 3, plus 1, minus 1, and 0. Their squares are 9, 9, 1, 1, and 0. Press 9, plus, 9, plus, 1, plus, 1, equals 20, divided by 5, equals 4.
N066 + | Step three: find daily volatility, which is the standard deviation, by taking the square root of variance. [hold 5s] [FACT?]
N066 + | Press 4, square root, equals 2 percent daily volatility.
N066 + | Step four: find the one-day VaR at 99 percent confidence using z-score 2.33. [hold 7s]
N066 + | Press 40,00,000, times, 2, percent, times, 2.33, equals Rs 1,86,400.
N066 + | Step five: scale that one-day VaR to a 25-day holding period and state the answer in lakh rupees. [hold 7s]
N066 + | Press 25, square root, equals 5. Press 5, times, 1,86,400, equals Rs 9,32,000, which is Rs 9.32 lakh.
N066 + | Notice how each step feeds the next; keep your calculator results clean and check crore versus lakh before typing an option-less answer.
N105 + | Exam-style practice round, seven quick questions. One, no-options numerical: a desk holds 2,000 shares at Rs 400 each, daily volatility 1.5 percent, 99 percent confidence with z 2.33. Find the 16-day VaR in rupees. [hold 10s]
N105 + | Rs 1,11,840. Position is Rs 8,00,000; times 1.5 percent is Rs 12,000; times 2.33 is Rs 27,960; times square root of 16, which is 4, gives Rs 1,11,840.
N105 + | Two, no-options numerical: a Rs 20 crore book has 1 percent daily volatility and the question gives z equal to 2 for 95 percent confidence. Find the 9-day VaR in lakh rupees. [hold 8s]
N105 + | Rs 120 lakh. Use the given z of 2: 20 crore times 1 percent times 2 times square root of 9 gives 1.20 crore, which is Rs 120 lakh.
N105 + | Three, short case: a bond is valued at Rs 102.50 with a one-standard-deviation daily move of 40 paise. Find one-day VaR at 95 percent confidence using z 1.65. [hold 8s]
N105 + | Rs 0.66, or 66 paise. Convert 40 paise to Rs 0.40 and multiply by 1.65; the Rs 102.50 price cancels out.
N105 + | Four, NOT question: which is NOT a Treasury Mid-Office function: A, monitoring VaR and stop-loss limits; B, daily mark-to-market valuation; C, executing customer forex deals; or D, reporting risk breaches to the CRO? [hold 5s]
N105 + | C, executing customer forex deals. Deal execution belongs to the Front Office, while the Mid-Office independently monitors risk. [FACT?]
N105 + | Five, statement question: One, the BCBS Market Risk Amendment specifies 99 percent one-tailed confidence, a 10-day holding period, and at least 1 year of historical data. Two, back-testing uses 10-day VaR over 250 days. Three, Indian commercial banks use internal VaR for regulatory market risk capital. Which statements are correct: only One, One and Two, One and Three, or all three? [hold 7s]
N105 + | Only One. Back-testing uses 1-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR. [FACT?]
N105 + | Six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: A, Historical simulation; B, Correlation method; C, Monte Carlo simulation; or D, Sensitivity analysis? [hold 5s]
N105 + | C, Monte Carlo simulation. The correlation method is another name for parametric variance-covariance VaR, not Monte Carlo.
N105 + | Seven, no-options numerical: two desks have standalone VaRs of Rs 6 crore and Rs 8 crore with zero correlation. Find the combined portfolio VaR in crore rupees. [hold 7s]
N105 + | Rs 10 crore. At zero correlation the cross term vanishes, so square root of 36 plus 64 gives 10 crore, saving 4 crore through diversification.
```

## Facts to add

- BCBS 1996 Market Risk Amendment (amending the 1988 Basel Accord) quantitative standards for internal VaR models: 99% one-tailed confidence interval, 10-day holding period, and minimum 1-year (250 trading days) historical observation window, plus rationale (10-day unwind horizon; 1-year market cycle).
- Treasury Mid-Office functions and Front/Mid/Back-Office segregation: independent risk monitoring, daily MTM valuation, monitoring VaR/NOOP/AGL/stop-loss limits, stress testing, and reporting directly to the CRO (Front Office executes deals; Back Office handles settlement).
- Exam convention on printed Z-scores: while one-tailed 95% Z is 1.65, some exam questions specify two-tailed rounded Z = 2 (or another custom Z), which must be used as printed.
- Unit-volatility VaR shortcut when volatility is quoted in paise/rupees per unit: convert paise to rupees (divide by 100), multiply directly by Z-score (price cancels out), and subtract VaR from current valuation for VaR-adjusted value.
- Population variance (sum of squared deviations from the mean divided by number of observations) and standard deviation (square root of variance) as prerequisite inputs to VaR.

## Facts to check

- `B09b_spoken.txt` / `B09b_lines.txt` artifact: `B09b_spoken.txt` contains a leaked line marker `] N027 ·` inside the spoken text after `N026`, and `N027` ("Variance–covariance, or parametric VaR, plugs volatilities and correlations into a formula.") is missing from `B09b_lines.txt`. Restored via `N026 + |` in edits; clean up the source script file as well.
- Row 2 recall (`https://youtu.be/tMTK8u6AxVg [3:36]`): incomplete recall—gives valuation Rs 96.75 and loss 25 paise (0.25) without specifying confidence level or whether 25 paise is a 1-SD move or 1-day VaR.
- Row 4 claimed answer (`https://youtu.be/CavhxQyVYfg [51:14]`): video claims Rs 1,36,500, whereas exact calculation with Z = 2.33 gives `5,00,000 × 2.5% × 2.33 × √22 = Rs 1,36,608.36` (or Rs 1,36,596.25 using √22 ≈ 4.69).
- Row 5 claimed answer (`https://youtu.be/CavhxQyVYfg [53:17]`): video claims Rs 13,700, which is rounded from exact `50,000 × 2.5% × 2 × √30 = Rs 13,693.06`.
- Row 6 claimed answer (`https://youtu.be/CavhxQyVYfg [57:55]`): video claims Rs 22,620, whereas exact calculation gives `1,00,000 × 2.5% × 1.93 × √22 = Rs 22,631.26` (or Rs 22,629.25 using √22 ≈ 4.69).

## Numbers checked

- N045 Z-score example:
  - Pass 1: `60,000 × 2% = 1,200`; `1,200 × 2 = Rs 2,400`; `1,200 × 1.65 = Rs 1,980`.
  - Pass 2: `60,000 × 0.02 × 2 = 2,400`; `60,000 × 0.02 × 1.65 = 1,980`. Verified.
- N050 paise unit-volatility example:
  - Pass 1: `30 paise / 100 = Rs 0.30`; `0.30 × 2.33 = Rs 0.699`; `98.50 - 0.699 = Rs 97.801 ≈ Rs 97.80`.
  - Pass 2: `(0.30 / 98.50) × 98.50 × 2.33 = 0.699`; `98.50 - 0.70 = 97.80`. Verified.
- N066 branch case:
  - Pass 1: Position = `4,000 × 1,000 = Rs 40,00,000` (Rs 40 lakh). Mean = `(4 - 2 + 2 + 0 + 1) / 5 = 5 / 5 = 1%`. Deviations = `+3, -3, +1, -1, 0`. Squares = `9 + 9 + 1 + 1 + 0 = 20`. Pop Variance = `20 / 5 = 4`. SD = `√4 = 2%`. 1-day 99% VaR = `40,00,000 × 2% × 2.33 = 80,000 × 2.33 = Rs 1,86,400`. 25-day 99% VaR = `1,86,400 × √25 = 1,86,400 × 5 = Rs 9,32,000` (Rs 9.32 lakh).
  - Pass 2: `40,00,000 × 0.02 × 2.33 × 5 = 40,00,000 × 0.233 = Rs 9,32,000 = Rs 9.32 lakh`. Verified.
- N105 Q1 (no-options numerical):
  - Pass 1: `2,000 × 400 = Rs 8,00,000`; `8,00,000 × 1.5% = 12,000`; `12,000 × 2.33 = 27,960`; `27,960 × √16 = 27,960 × 4 = Rs 1,11,840`.
  - Pass 2: `8,00,000 × 0.015 × 2.33 × 4 = 8,00,000 × 0.1398 = Rs 1,11,840`. Verified.
- N105 Q2 (no-options numerical, crore to lakh):
  - Pass 1: `20 cr × 1% = 0.20 cr`; `0.20 × 2 = 0.40 cr`; `0.40 × √9 = 0.40 × 3 = 1.20 cr = Rs 120 lakh`.
  - Pass 2: `2,000 lakh × 0.01 × 2 × 3 = 120 lakh`. Verified.
- N105 Q3 (paise unit volatility):
  - Pass 1: `40 / 100 = Rs 0.40`; `0.40 × 1.65 = Rs 0.66`.
  - Pass 2: `40 paise × 1.65 = 66 paise = Rs 0.66`. Verified.
- N105 Q7 (two-position zero correlation):
  - Pass 1: `√(6² + 8² + 0) = √(36 + 64) = √100 = Rs 10 crore`; saving = `(6 + 8) - 10 = Rs 4 crore`.
  - Pass 2: `10² = 100 = 36 + 64`; `14 - 10 = 4`. Verified.
- Row 7 recall verification:
  - Pass 1: `10 cr × 1.2% × 2.33 × √10 = 0.12 × 2.33 × 3.16227766 = 0.2796 × 3.16227766 = Rs 0.8842 crore` (`Rs 88.42 lakh`).
  - Pass 2: `1,000 lakh × 0.012 × 2.33 × 3.16227766 = 27.96 × 3.16227766 = Rs 88.42 lakh`. Verified.
