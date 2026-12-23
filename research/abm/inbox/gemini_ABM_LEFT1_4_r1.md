# CAIIB ABM — Past-Question Audit (Classes A16, A17, A18, A19, A20)

| No. | Verdict | Your answer, worked out from the classes only (at most 20 words; a sum: show it) | Exact spoken words that gave it to you |
| :---- | :---- | :---- | :---- |
| 1 | YES | A16 works numerical point estimates for mean (sum/n), unbiased variance (n-1), and proportion, plus estimator comparisons. | An estimator is the statistical rule or formula you apply to a random sample: |
| 2 | YES | A16 covers estimator vs estimate, point vs interval estimation, all four qualities (unbiased, efficient, consistent, sufficient), and worked cases. | Every standard textbook tests four qualities of a good estimator: Unbiasedness, Efficiency, Consistency, and Sufficiency. |
| 3 | YES | Sample mean = (20+25+30+25+20+30+25)/7 = 175/7 = 25 customers. | such as the sample mean formula, sum of x divided by small n. |
| 4 | YES | Sample mean (sum of x divided by n) is an unbiased, efficient, consistent, sufficient point estimator of population mean. | For example, the sample mean x-bar is an unbiased estimator of the population mean mu, |
| 5 | YES | Sample mean x-bar is the best (unbiased, minimum-variance) point estimate of the unknown population mean mu. | Because the sample mean has the smaller sampling variance, the sample mean is more efficient than the sample median. |
| 6 | YES | Point estimation produces one single best-guess numerical value for an unknown population parameter, without a margin-of-error range. | A point estimate gives a single best-guess number, like twenty-nine lakh rupees, to stand in for the unknown population parameter mu. |
| 7 | YES | SE = 615/sqrt(125) = 55.01; 68.3% CI (z=1) = 3250 +/- 55.01 = Rs 3195 to Rs 3305. | plus or minus one Standard Error covers sixty-eight point three per cent, |
| 8 | YES | A17 teaches confidence intervals for mean (Z and t) and proportion, critical values, interpretation, and required sample size. | That Margin of Error is simply the critical Z value multiplied by the Standard Error. |
| 9 | NO | A18 teaches SE of r = sqrt((1-r^2)/(n-2)) and probable error, but never gives the z/t test-statistic formula for H0: rho=0. |  |
| 10 | YES | A19 works numerical X-on-Y regression lines; A20 works numerical least-squares time-series trend lines Yc = a + bX. | That second line is the regression line of X on Y, where predicted X equals a new intercept |
| 11 | YES | Slope b = Cov(X,Y) / Var(X) = Cov(X,Y) / SD_x^2; intercept a = mean Y - b * mean X. | So the intercept equals mean Y minus the slope of Y on X times mean X. |
| 12 | YES | Trend percentage = (current - base) / base * 100; A20 also teaches trend methods (least squares, moving/semi-averages). | A trend percentage against a base year has no trend line in it. |

## What to add

1. **Q9 — Class A18**: Add the test-statistic formula for testing whether population correlation equals zero (\$H_0: \rho = 0\$) right after introducing \$\text{SE}_r = \sqrt{(1 - r^2)/(n - 2)}\$:
   - Exact t-test statistic (df = \$n - 2\$): \$t = \frac{r}{\text{SE}_r} = r \sqrt{\frac{n - 2}{1 - r^2}}\$.
   - Large-sample z-approximation sometimes asked in exams: \$z = \frac{r}{\text{SE}_r}\$ (or \$z = r\sqrt{n - 1}\$ under \$H_0: \rho = 0\$).
   - Worked example: if \$r = 0.80\$ and \$n = 52\$, \$\text{SE}_r = \sqrt{0.36 / 50} = 0.08485\$, so \$t = 0.80 / 0.08485 = 9.43\$.
   - Source: Worked statistical formula (standard hypothesis test for Pearson correlation; no statutory/RBI rule applies).

## Contradictions

None found across A16, A17, A18, A19, and A20.
