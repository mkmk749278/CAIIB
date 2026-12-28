Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
708,"Middle office handles independent market risk monitoring and measurement, watches VaR and stop-loss limits daily, runs what-if simulations, and reports independently to ALCO",B09b N021a; N021d,HALF,"Class says middle office reports to ALCO (not CRO) and does not list NOOP/AGL limits or MTM valuation as middle-office duties"
739,"Convert 25 paise to Rs 0.25 (Rs 96.75 cancels out): 1-day VaR = 0.25 x z = Rs 0.5825 (58.25 paise) at 99% (z=2.33) giving worst valuation Rs 96.17, or Rs 0.4125 (41.25 paise) at 95% (z=1.65) giving Rs 96.34",B09b N044-N045; N050a-N050d,SURE,
1036,"Five-step chain: (1) total portfolio value and mean daily return, (2) population variance = average of squared deviations from mean, (3) daily volatility = sqrt(variance), (4) 1-day VaR = value x volatility x z, (5) multi-day VaR = 1-day VaR x sqrt(days)",B09b N066a-N066m,SURE,
1104,"Rs 1,36,608.36 (5,00,000 x 2.5% x 2.33 x sqrt(22) = 29,125 x 4.690416)",B09b N043; N045; N045c; N053,SURE,
1105,"Rs 13,693.06 (50,000 x 2.5% x 2 x sqrt(30) = 2,500 x 5.477226; use printed z=2)",B09b N043; N045a-N045b; N053,SURE,
1109,"Rs 22,631.26 (1,00,000 x 2.5% x 1.93 x sqrt(22) = 4,825 x 4.690416)",B09b N043; N045a; N053,SURE,
1334,"Rs 0.8842 crore or Rs 88.42 lakh (10 cr x 1.2% x 2.33 x sqrt(10) = 0.2796 cr x 3.162278)",B09b N043; N045; N045c; N053,SURE,
1938,"Specify a statistical model with volatilities, correlations, and distributions, generate thousands of random future price paths, revalue the portfolio on each path, and read the target percentile; handles options well but needs heavy computing and carries model-specification risk",B09b N032-N033a; N105k-N105l,SURE,
2244,"99% one-tailed confidence level and 10-trading-day holding period (with at least 1 year / 250 trading days of historical data)",B09b N019a-N019d; N105i-N105j,SURE,
```

### Five questions where the class could mislead me
1. **Q708 (Middle office reporting line — ALCO vs CRO)**: `B09b N021a` states the middle office reports independently to **ALCO**, whereas Q708's recall lists "reporting to CRO" alongside NOOP/AGL/MTM valuation; a student could reject a correct option naming CRO if they treat ALCO as the only possible reporting line.
2. **Q1105 (Printed z-score 2 vs standard 1.65 for 95% confidence)**: `B09b N044-N045b` teaches `1.65` for 95% confidence and explicitly warns to override it with a printed `z = 2` when given; forgetting that rule turns `Rs 13,693.06` into `Rs 11,296.78`.
3. **Q1036 (Population variance `N` vs sample variance `N-1`)**: `B09b N066e-N066f` divides squared deviations by `N` (5, population variance); if an exam case study expects sample variance (`N-1`), the student's SD and downstream VaR answers will both differ.
4. **Q739 (Confidence level omitted in recall)**: `B09b N050a-N050d` shows how to convert paise to rupees (`0.25`) and multiply by `z` (with `96.75` cancelling out), but if a student divides `0.25` by `96.75` and forgets to multiply back or forgets to divide paise by 100, the answer is off by 100x.
5. **Q2244 (10-day regulatory VaR vs 1-day back-testing VaR)**: `B09b N019d` and `N087` contrast the `10-day` holding period for Basel internal VaR against the `1-day` horizon for back-testing; confusing the two on a multi-statement MCQ costs the mark.

### Three topics where I would lose most marks
1. **Treasury Middle-Office full checklist (NOOP, AGL, MTM valuation, CRO reporting)** (`Q708`): `B09b` only gives a 2-line recap of middle office (`N021a, N021d`) without mentioning NOOP, AGL, or CRO reporting.
2. **Sample vs population variance convention in multi-step return-to-VaR case studies** (`Q1036`): `B09b` only demonstrates population variance (`/N`, `N066e`) without clarifying when an exam question expects sample variance (`/(N-1)`).
3. **Unit conversions (crore vs lakh, paise vs rupees) in no-option VaR numericals** (`Q739, Q1104, Q1334`): any slip between `0.8842 crore` and `88.42 lakh` or forgetting to divide paise by 100 loses full marks on without-option numericals.
