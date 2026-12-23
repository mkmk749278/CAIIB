# CAIIB ABM — Past Question Audit (Classes A11, A12, A13, A14, A15)

| No. | Verdict | Your answer, worked out from the classes only (at most 20 words; a sum: show it) | Exact spoken words that gave it to you |
| :---- | :---- | :---- | :---- |
| 1 | YES | Poisson: P(x)=(e^-lambda * lambda^x)/x!; for large lambda, 95% interval is lambda +/- 1.96*sqrt(lambda). | Ninety-five per cent of days lie within one point nine six times ten: from about eighty to about one hundred twenty visitors. |
| 2 | YES | Discrete distribution for fixed n independent trials, each with two outcomes (success/failure) and constant probability p. | B stands for Binary: every single trial has exactly two mutually exclusive outcomes: either success or failure |
| 3 | YES | Recalled 4.5 is wrong; m=(8+1)*0.5=4.5, drop decimal -> unique mode is 4. | Eight plus one is nine, times zero point five zero equals four point five: never pick four point five as the mode. |
| 4 | YES | A11 covers Poisson formula, mean=variance=lambda, SD=sqrt(lambda), recurrence, time scaling, Binomial approximation, skewness, kurtosis. | e raised to the power minus lambda, times lambda raised to the power x, all divided by x factorial. |
| 5 | YES | P(x)=(e^-lambda * lambda^x)/x!; scale lambda first when time window changes; Mean=Variance=lambda. | in a Poisson distribution, Mean equals Variance equals lambda, and Standard Deviation equals the square root of lambda. |
| 6 | YES | m=(8+1)*0.5=4.5, drop decimal -> unique mode is 4 (never 4.5). | Eight plus one is nine, times zero point five zero equals four point five: never pick four point five as the mode. |
| 7 | YES | If e^-lambda is omitted, compute 1 / (2.718 multiplied by itself lambda times) on a basic calculator. | compute e to the minus lambda on a basic calculator by dividing one by two point seven one eight multiplied by itself lambda times. |
| 8 | YES | p=50/150=1/3, q=2/3; SD = sqrt(150*(1/3)*(2/3)) = sqrt(33.33) = 5.77. | Mean equals n times p, Variance equals n times p times q, and Standard Deviation equals the square root of n times p times q. |
| 9 | YES | z=(50-65)/12=-1.25; 50-65 area = 39.44% (below-50 tail = 0.5-0.3944 = 10.56% ~ 11%). | sketch the bell first: half minus centre for a tail, add across zero, subtract on one side. |
| 10 | YES | 95% for z = +/-1.96; 99% for z = +/-2.58. | Plus and minus one point nine six for ninety-five per cent, and plus and minus two point five eight for ninety-nine per cent. |
| 11 | YES | Convert 400 and 520 via z=(x-500)/sigma; since they straddle mean 500, add both centre-to-z areas. | take your raw value x, subtract the mean mu, and divide that gap by the standard deviation sigma. |
| 12 | NO | A12 covers Normal Distribution, but Arithmetic Mean (A03) and Linear Programming/LPP (A22/A22b) are not in A11-A15. |  |
| 13 | YES | All of the above: correlation/parametric method uses holding period, confidence level, sensitivities, volatilities, correlations, no random simulation. | Some papers call it the correlation method. It takes how sensitive each part of the portfolio is, and joins them with volatilities |
| 14 | YES | VaR is maximum expected loss over a holding period at a one-tailed confidence level under normal markets. | Value at Risk is the maximum expected loss a portfolio could suffer over a chosen holding period at a chosen confidence level |
| 15 | YES | European exercised only at expiry; American any day up to expiry; Call=right to buy, Put=right to sell. | A European option can be exercised only on its expiry date: the word European describes the exercise rule, not the continent. |
| 16 | YES | A13 covers parametric/historical/Monte Carlo VaR, 1-day/10-day/monthly-to-daily scaling, and mean-adjusted VaR. | Value at Risk is the maximum expected loss a portfolio could suffer over a chosen holding period at a chosen confidence level |
| 17 | YES | 1-day VaR = Position * z * daily vol; T-day VaR = 1-day VaR * sqrt(T). | one-day parametric Value at Risk is simply three numbers multiplied together: Position value, times the one-tailed z value, times the daily volatility |
| 18 | YES | One-tailed z: 1.645/1.65 (95%), 2.33 (99%); 10-day VaR = 1-day VaR * sqrt(10). | VaR guards one tail, and time grows by its square root. |
| 19 | NO | Exclusive sampling is not taught in A11-A15. |  |
| 20 | NO | Garbled/non-standard term ('exclusive sampling') not taught in A11-A15. |  |
| 21 | NO | A14 covers sampling methods, but compound interest and controlling/monitoring are not in A11-A15. |  |
| 22 | NO | A14 teaches sampling error, non-sampling error, and Standard Error, but does not define 'population error'. |  |
| 23 | NO | A14 covers Standard Error, but class intervals belong to A02 (not in A11-A15). |  |
| 24 | YES | Infinite: sigma/sqrt(n); finite (without replacement, n/N > 5%): (sigma/sqrt(n)) * sqrt((N-n)/(N-1)). | an infinite population needs no correction, a finite one may. |
| 25 | NO | A11/A14 give SD=2.26 and SE=0.0565, but 90%/95% CI construction for a proportion belongs to A17. |  |
| 26 | NO | A14 covers sampling, but estimation (A16-A17) and correlation (A18) are not in A11-A15. |  |
| 27 | YES | Standard Error is the SD of a sampling distribution: sigma/sqrt(n) for mean, sqrt(pq/n) for proportion. | The standard deviation of that sampling distribution of a statistic has a special name: the Standard Error, written as SE. |
| 28 | NO | A14 covers sampling, but linear regression belongs to A19 (not in A11-A15). |  |
| 29 | YES | SE = sigma/sqrt(n) (mean) or sqrt(pq/n) (proportion); quadrupling n halves SE. | the Standard Error of the sample mean equals the population standard deviation sigma divided by the square root of the sample size |
| 30 | YES | Statement 1 is correct; Statement 2 is false because SD of sample means is sigma/sqrt(n), not sigma. | the standard deviation of the sample means does not equal the population standard deviation sigma. |
| 31 | YES | SE = (sigma/sqrt(n)) * sqrt((N-n)/(N-1)), applied when sampling without replacement and n/N > 5%. | Finite Population Multiplier equals the square root of capital N minus small n over capital N minus one |
| 32 | NO | A15 covers finite population multiplier, but seasonal variation (A21) and least squares (A19-A20) are not in A11-A15. |  |

## 1. What to add

- **Q12, Q21, Q23, Q25, Q26, Q28, Q32 (multi-topic recalls)**: The non-A11–A15 parts belong to other ABM classes already on the subject list (`A02` class intervals, `A03` mean, `A16–A17` estimation and confidence intervals for a proportion \$\hat{p} \pm z\sqrt{\hat{p}\hat{q}/n}\$, `A18` correlation, `A19–A20` linear regression/least squares, `A21` seasonal variation, `A22/A22b` LPP). **NO SOURCE** (cross-class recalls).
- **Q19, Q20 (A14)**: Garbled recall ('exclusive sampling'; teacher noted not in standard textbook). **NO SOURCE**.
- **Q22 (A14)**: Clarify whether 'population error' refers to **sampling error** (gap between sample statistic and population parameter) vs **non-sampling error** (already taught in A14). **NO SOURCE**.

## 2. Contradictions

None found. No two spoken lines in A11, A12, A13, A14, or A15 contradict each other or standard statistical formulas.
