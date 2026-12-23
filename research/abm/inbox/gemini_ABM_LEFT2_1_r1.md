# CAIIB ABM Past-Question Audit — Classes A06, A07, A09, A10, A17

| No. | Verdict | Your answer, worked out from the classes only (at most 20 words; a sum: show it) | Exact spoken words that gave it to you |
| :---- | :---- | :---- | :---- |
| 1 | YES | Find grouped mean, sum f×abs(m−mean), divide by N for MD, then divide MD by mean for coefficient. | divide by total count twenty, equals nine lakh rupees for grouped mean deviation; then nine divided by mean thirty equals zero point three zero |
| 2 | YES | Mean deviation = arithmetic mean of absolute deviations abs(x−average) from mean or median; coefficient = MD / average used. | mean deviation, also called average deviation, which takes the arithmetic mean of the absolute deviations of every item from an average |
| 3 | YES | Sort data, find median, sum abs(x−median), divide by n; MD is always least when measured from the median. | Remember both rules together: mean deviation is always least when measured from the median, and to find its coefficient, divide by the exact average |
| 4 | YES | Sort ungrouped values, find median, take positive gaps abs(x−median), sum them, and divide by observation count n. | Take the positive gaps from seven: three, one, one, and seven. Add them: three plus one plus one plus seven equals twelve |
| 5 | YES | Find arithmetic mean, take positive gaps abs(x−mean), add them, divide by n; coefficient = MD / mean. | Divide twenty-four by four to get a mean deviation of six, and divide six by the mean twenty to get a coefficient |
| 6 | YES | Pop SD = √(5/4) = 1.118, SE = 1.118/√4 = 0.559 (sample SD = √(5/3) = 1.291, SE = 0.645). | a population divides by N, a sample divides by n minus one. |
| 7 | YES | SD = √1.06 = 1.0296 (≈1.03); SE = 1.0296 / √40 = 1.0296 / 6.3246 = 0.1628 (≈0.16). | Variance one point zero six, forty values. What are the two answers? The root of one point zero six is one point zero three. |
| 8 | YES | Coeff of SD = SD / Mean = 0.55; Mean = 15 / 0.55 = 27.27. | They say coefficient of standard deviation. It is the same division, without the hundred. |
| 9 | YES | P(B given A) shrinks the sample space to A alone: favorable outcomes in A divided by total outcomes in A. | In conditional probability, written as probability of B given A, the sample space shrinks down to event A alone. |
| 10 | YES | P(B given A) = P(A and B)/P(A), so P(A and B) = P(A)×P(B given A); used in sequential picks. | In conditional probability, written as probability of B given A, the sample space shrinks down to event A alone. |
| 11 | YES | Conditional probability P(B given A) restricts the denominator to given event A; A09 works contingency tables and Bayes' theorem. | Because we are given that the borrower is self-employed, our universe shrinks from two hundred loans down to just the eighty self-employed loans. |
| 12 | YES | Taught in A09: P(B given A) shrinks the universe to condition A alone, with worked banking tables and Bayes' theorem. | You throw away every row that does not match the condition. |
| 13 | YES | SD = √1.4875 = 1.2196; SE = 1.2196/√40 = 0.1928 (recalled 1.2197/40 is wrong: must divide by √40 = 6.3246). | Divide by the root of forty. One point two one nine six by six point three two four six is zero point one nine |
| 14 | YES | Method taught in A10 (E(X), E(X²), √(E(X²)−μ²), SD/√n); note recalled f(x) sum to 0.90, not 1.00. | First check they add to one, then find E of X, Variance, and Standard Deviation. |
| 15 | NO | A17 gives SE=√(0.15×0.85/40)=0.0565, 90% CI 0.0571–0.2429, 95% CI 0.0393–0.2607, but omits binomial count SD=√(npq)=2.26 (in A11). | — |

## What to add

- **Q15 (A17 — Binomial count standard deviation alongside proportion CI):** Add one brief cross-reference line in A17's proportion section linking proportion standard error (\$\text{SE} = \sqrt{\hat{p}\hat{q}/n}\$) to the binomial count standard deviation (\$\sigma = \sqrt{n p q} = n \times \text{SE}\$; for \$n = 40, p = 0.15, q = 0.85\$: \$\text{SD} = \sqrt{40 \times 0.15 \times 0.85} = \sqrt{5.1} = 2.2583 \approx 2.26\$), which is formally derived in A11 (*Binomial and Poisson Distributions*). Worked formula only (standard probability theory). **NO SOURCE**.

## Contradictions

None found across A06, A07, A09, A10, and A17. All dispersion, variance, standard deviation, standard error, conditional probability, and confidence-interval formulas and worked sums are internally consistent.
