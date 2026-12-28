Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
40,"VaR estimates the loss threshold exceeded only on the worst tail of days (e.g. 2.33 SD cuts off the worst 1% of days) at a chosen confidence level (usually 95%-99%); it is back-tested and supplemented by stress testing because it relies on past history",B09 N002-N004; N045; N051; N061,HALF,"Class defers the three VaR calculation methods (variance-covariance, historical simulation, Monte Carlo) and BCBS 1996 VaR rules to the next class (N004, N097)"
157,"An oil price surge hits two market-risk factors at once: inflation fears push yields up and bond prices down (interest rate risk), and a higher oil import bill weakens the rupee (FX risk). Treasury mitigates by shortening bond duration or hedging with IRS, hedging FX with forwards/options, and diversifying holdings",B09 N072-N075; N080,SURE,
292,"VaR measures potential worst-day loss at a confidence level (95%-99%), is set bank-wide by top management, back-tested against actual outcomes, liquidity-adjusted if needed, and supplemented by stress testing",B09 N002-N004; N045; N051; N061,HALF,"Class defers the three VaR methodologies and formal VaR parameters/assumptions to the next class"
806,"1-day VaR = portfolio value x daily volatility x z-score (2.33 for 99%); PVBP/BPV = portfolio loss for a 0.01% (1 bp) interest-rate move",B09 N003-N004; N033; N042,HALF,"Class does not teach the price volatility formula itself"
949,"",B09,NOT TAUGHT,"Class does not mention CreditMetrics, its developer, or what it measures"
1004,"Market risk",B09 N063-N064a,SURE,
1037,"Mentions using the square-root-of-time rule from statistics to scale 1-day VaR to 10-day VaR",B09 N096,HALF,"Class only poses 10-day VaR scaling as a closing homework teaser without stating the formula (VaR_1 x sqrt(T)) or working an example, and does not teach volatility calculation"
1114,"",B09,NOT TAUGHT,"Class mentions general 95%-99% VaR confidence (N045) and 10-day VaR as homework (N096), but never states the BCBS 1996 Market Risk Amendment standard (99% one-tailed confidence, 10-day holding period)"
1257,"Price risk",B09 N009-N010a,SURE,
1381,"",B09,NOT TAUGHT,"Class defers the three VaR calculation methods (correlation/variance-covariance, historical simulation, Monte Carlo) and their normality assumptions to the next class (N004, N097)"
1439,"",B09,NOT TAUGHT,"Class defers all three VaR approaches (correlation/variance-covariance, historical simulation, Monte Carlo) to the next class (N004, N097)"
1488,"Price risk",B09 N009-N010a,SURE,
1522,"",B09,NOT TAUGHT,"Class defers all three VaR calculation methods to the next class (N004, N097)"
1574,"Price risk",B09 N009-N010a,SURE,
1595,"VaR estimates the worst-day loss threshold at a confidence level (typically 95%-99%), is back-tested, and is supplemented by stress testing because it relies on past history",B09 N002-N004; N045; N051,HALF,"Class does not teach the three VaR calculation methods or multi-day VaR formulas"
1656,"References the square-root-of-time rule to scale 1-day VaR to 10-day VaR",B09 N096,HALF,"Class does not state the explicit formula (daily volatility or 1-day VaR x sqrt(days)) or work a numerical example"
1828,"Covers 4 market-risk factors (rates, FX, equity, commodities), price risk, 4 governance tiers (Board, RMC, ALCO, middle office), front/middle/back office segregation, FEDAI/FIMMDA codes, PTM, mandatory daily sensitivity & VaR limits, stop-loss escalation, independent model validation, quarterly stress tests, market vs funding liquidity, and factor hedging",B09 N007-N068,SURE,
1861,"At 95% confidence, there is a 95% chance the overnight loss on USD/INR will not exceed 45 paise (i.e. only a 5% chance, or roughly 1 trading day in 20, of losing more than 45 paise overnight)",B09 N004; N045,SURE,
1950,"",B09,NOT TAUGHT,"Class defers the correlation (variance-covariance) VaR approach to the next class (N004, N097)"
1988,"",B09,NOT TAUGHT,"Class defers all three VaR approaches (correlation, historical simulation, Monte Carlo) to the next class (N004, N097)"
2024,"VaR is the estimated worst-day loss threshold a portfolio could lose over a given period at a chosen confidence level (e.g. 2.33 SD cuts off the worst 1% of days at 99% confidence)",B09 N002-N004; N045,SURE,
2356,"VaR estimates worst-case loss over a holding period at a confidence level (typically 95%-99%), using portfolio value, volatility, and optional liquidity adjustment",B09 N003-N004; N045; N061; N096,HALF,"Class does not formally list the standard VaR measurement parameters (confidence level, holding period, base currency/historical window) or the 3 VaR calculation methods"
2374,"VaR relies on past market history and can miss extreme shocks (tail events), so it must be supplemented by stress testing",B09 N051,SURE,
```

### Five questions where the class could mislead me
1. **Q1114 (BCBS 1996 VaR confidence & holding period)**: `B09 N045` says bank-wide VaR limits are set "usually at ninety-five to ninety-nine percent confidence"; a student relying on B09 alone might pick "95% to 99%" instead of the exact BCBS 1996 Market Risk Amendment requirement (99% one-tailed, 10-day holding period).
2. **Q1828 (Mandatory leave duration & report ranking — 2002 vs 2025 RBI note)**: `B09 N031` and `N053` warn that RBI's November 2025 Guidance Note repealed the 2002 note, dropping the "14 days continuous leave" rule and the ranking of the 5 risk-report qualities; older CAIIB question banks may still expect the 2002 wording.
3. **Q1828 (Derivative credit risk MTM sign)**: `B09 N015-N016` flags an old textbook error claiming derivative credit risk arises when MTM is negative, whereas RBI rules measure current credit exposure on **positive** MTM values.
4. **Q1828 (Fourth governance tier name)**: `B09 N025` notes the fourth tier is the **market risk group / middle office** under the 2025 Market Risk Guidance Note, but is called the **ALM support group** under the 2025 ALM Directions for liquidity risk — mixing the two in an MCQ could cost a mark.
5. **Q1004 / Q1828 (Market liquidity vs funding liquidity vs market risk)**: `B09 N058-N064a` separates market risk (price falls), market liquidity risk (cannot exit a position at prevailing price), and funding liquidity risk (cannot meet cash outflows); misreading a security-price-drop scenario as market liquidity risk would pick the wrong option.

### Three topics where I would lose most marks
1. **The three VaR calculation methods (Correlation/Variance-Covariance, Historical Simulation, Monte Carlo)** (`Q40, Q292, Q1381, Q1439, Q1522, Q1950, Q1988`): 7 of the 23 questions attached to B09 test these three methods and their normality assumptions, which B09 explicitly defers to the next class (`N004, N097`).
2. **BCBS 1996 Market Risk Amendment VaR standards & multi-day square-root-of-time scaling / price volatility formula** (`Q806, Q1037, Q1114, Q1656`): B09 never states the 99% one-tailed / 10-day BCBS 1996 rule, omits the price volatility formula, and only mentions square-root-of-time scaling as an unworked homework teaser (`N096`).
3. **CreditMetrics credit risk model** (`Q949`): completely absent from B09 (belongs to a credit-risk class, not B09).
