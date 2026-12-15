# B09b · Practice (c1, 2026-11-26)
Eight original questions (5 MCQs + 3 keyed-in numericals), written from B09b_fact_sheet. All figures illustrative; options use real exam traps (never silly distractors). Answers and one-line reasons citing [F#] at the end.


1. A trading desk reports a 1-day 99% VaR of ₹2.50 crore. Which statement is correct?
(a) The desk cannot lose more than ₹2.50 crore in any single trading day
(b) On 99% of trading days, the loss is expected not to exceed ₹2.50 crore, while the remaining 1% tail can exceed it by an unspecified amount
(c) The average loss on the worst 1% of trading days is exactly ₹2.50 crore
(d) The desk will earn at least ₹2.50 crore on 99% of trading days
2. Which VaR methodology makes no assumption of a normal return distribution and captures non-linear option payoffs by replaying actual past market movements on today's portfolio?
(a) Variance–covariance (parametric) method
(b) Standardised duration method
(c) Historical simulation method
(d) Simplified standardised approach
3. Under the Basel 1996 / MAR99 supervisory back-testing framework (250 trading days, 99% 1-day VaR), a bank records 7 exceptions. Which zone and plus factor apply?
(a) Green zone, plus factor 0.00
(b) Yellow zone, plus factor 0.50
(c) Yellow zone, plus factor 0.65
(d) Red zone, plus factor 1.00
4. Which of the following is a recognised limitation of stress testing compared with VaR?
(a) Stress testing relies strictly on normal distributions and cannot handle options
(b) Stress testing attaches no probabilities to the severe outcomes it estimates
(c) Stress testing cannot examine correlation breakdowns during market crises
(d) Stress testing is forbidden for trading-book portfolios under RBI guidelines
5. As at 31 December 2026, how does an Indian commercial bank compute its regulatory Pillar 1 market risk capital charge under RBI norms?
(a) Using its internal 10-day 99% VaR model multiplied by 3, with RBI approval
(b) Using Expected Shortfall at 97.5% confidence under FRTB internal models
(c) Using the Standardised Duration Method (moving to the Simplified Standardised Approach on 1 April 2027, still without internal VaR models)
(d) Using Historical Simulation VaR validated quarterly by ALCO
6. Keyed-in numerical: An illustrative treasury desk holds ₹200 crore of bonds with a daily volatility of 0.50%. Using one-tailed z = 1.65 (95% confidence), calculate the 9-day VaR (in ₹ crore, to 2 decimals).
7. Keyed-in numerical: A bank has two independent trading books (ρ = 0): Book A has a 1-day VaR of ₹6 crore and Book B has a 1-day VaR of ₹8 crore. Calculate (i) the combined portfolio VaR and (ii) the diversification benefit (in ₹ crore, to 2 decimals).
8. Keyed-in numerical: A desk's 1-day VaR at 95% confidence (z = 1.65) is ₹4.95 crore. Calculate its 1-day VaR at 99% confidence (z = 2.33), in ₹ crore to 2 decimals.
Answers and reasons
   1. (b) — VaR is a probabilistic exceedance cut-off (Prob[Loss > VaR] = 1%), never the maximum possible loss, and does not measure tail severity (that is Expected Shortfall) [F2, F3, F9, F14].
   2. (c) — Historical simulation revalues today's portfolio using observed past daily market changes without assuming normality or a correlation matrix [F17].
   3. (c) — Over 250 trading days at 99% 1-day VaR, 5–9 exceptions fall in the Yellow zone, and 7 exceptions carry a plus factor of 0.65 [F29].
   4. (b) — Stress tests answer "how much could be lost?" under severe-but-plausible shocks, but attach no probabilities to outcomes (except EVT) [F34, F35].
   5. (c) — RBI does not allow internal VaR models (IMA) for commercial bank market risk regulatory capital: Standardised Duration Method applies as at 31 Dec 2026, and SSA applies from 1 Apr 2027 [F12, F13].
   6. ₹4.95 crore — 1-day VaR = 200 × 0.5% × 1.65 = ₹1.65 crore; 9-day VaR = 1.65 × √9 = 1.65 × 3 = ₹4.95 crore [F20, F21, F22].
   7. (i) ₹10.00 crore; (ii) ₹4.00 crore — At ρ = 0, VaR_p = √(6² + 8²) = √100 = ₹10.00 crore; diversification benefit = (6 + 8) − 10 = ₹4.00 crore [F24].
   8. ₹6.99 crore — Scale by z-scores, not percentages: 4.95 ÷ 1.65 × 2.33 = 3.00 × 2.33 = ₹6.99 crore (trap: 4.95 × 99 ÷ 95 = ₹5.16 crore) [F23].