Listener: Gemini 1 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
102,CreditMetrics,B10 N086-N086a,SURE,
168,Probability of Default (PD),B10 N061-N062a,SURE,
544,"EL = PD x LGD x EAD (where LGD = 1 - recovery rate; EAD = drawn balance for a term loan, drawn + undrawn x CCF for cash credit, or face value x CCF for guarantees; portfolio EL is the simple sum of individual ELs)",B10 N061-N073q,SURE,
749,"Credit risk covers five sources (lending, trade finance, treasury counterparty, off-balance-sheet, settlement) with default and downgrade/credit-spread components; governed via 4 tiers (Board, RMCB, CRMC, CRMD + independent CRO), measured via internal CRF (1-9) / retail scoring, EL = PD x LGD x EAD vs UL (capital), and models (CreditMetrics, KMV, CreditRisk+, Altman Z-score)",B10 N012-N108,SURE,
860,"Credit risk framework spans 4-tier governance (Board, RMCB, CRMC, CRMD with independent CRO), internal rating (1-9 scale across financial/business/industry/management parameters) and retail scoring, EL (pricing & provisions) vs UL (capital), and portfolio/default models (CreditMetrics, KMV Merton, CreditRisk+, Altman Z-score)",B10 N012-N108,SURE,
916,CreditMetrics,B10 N086-N086a,SURE,
969,"EL = 10.8 (0.15 x 0.80 x 90)",B10 N061-N067,SURE,
1005,"Credit risk (delayed repayments from large borrowers signal credit risk well before formal NPA classification)",B10 N017a-N017d,SURE,
1040,"CreditMetrics (developed by JP Morgan in 1997; a mark-to-market portfolio credit risk model using a 1-year rating transition matrix for upgrades, downgrades, and default, forward credit spreads, and migration correlations)",B10 N086-N088; N104-N105; N108c-N108d,SURE,
1351,NOT TAUGHT,B10 N076,NOT TAUGHT,"B10 N076 only mentions RAROC by name and defers its formula to the profitability classes; EVA is never mentioned in B10 or B11"
1679,"PD = 1-year default likelihood; EAD = drawn balance + undrawn limit x CCF; LGD = 1 - recovery rate; EL = PD x LGD x EAD",B10 N061-N073q,SURE,
1804,CreditMetrics,B10 N086-N086a,SURE,
1834,EL = PD x LGD x EAD,B10 N061-N063; N083,SURE,
239,"Risk-based pricing factors in expected loss probability, required return on capital (return on net worth), and profit margin, adjusted for rating, tenor, collateral, and guarantees (operating income is not a factor)",B11 N027-N027d,SURE,
1131,NOT TAUGHT,B10 N016,NOT TAUGHT,"Neither B10 nor B11 teaches Treasury Department functions; B10 N016 only mentions treasury counterparty default as one of five credit-risk sources"
1401,"Early detection of weakness and deterioration in loan accounts (via EWS, SMA classification, RFA/CRILC reporting, and independent Credit Audit)",B11 N081-N081b; N095j-N095k,SURE,
2279,"Operating income is NOT a factor in risk-based pricing (the three pricing components are loss probability, return on net worth / required return on capital, and profit margin)",B11 N027a-N027d,SURE,
```

### Five questions where the class could mislead me
1. **Q102 / Q916 / Q1040 / Q1804 (CreditMetrics vs KMV)**: `B10 N086b` explicitly warns that mixing up JP Morgan's CreditMetrics (rating transition matrix) with KMV's Merton model (equity as a call option, Distance to Default, EDF) is a classic exam trap.
2. **Q544 / Q1679 / Q1834 (EL vs UL coverage)**: `B10 N059-N060` flags the common mix-up that pricing and provisions cover Expected Loss (EL) while regulatory/economic capital covers Unexpected Loss (UL), not EL.
3. **Q749 / Q860 (Altman Z-score direction)**: `B10 N092-N094a` cautions that a *higher* Altman Z-score means *lower* default risk (Safe > 2.99, Grey 1.81–2.99, Distress < 1.81), opposite to internal CRF grades where 1 is safest.
4. **Q1401 (LEF capital base & CRILC/LEI/RFA thresholds)**: `B11 N064-N064a` warns that Large Exposure Framework limits are 20% (single, 25% exceptional Board) and 25% (connected group) of **Tier 1 capital only** (not the replaced 15%/40% of total capital), and `B11 N048a` flags mixing up the ₹3 cr (RFA to CRILC in 7 days), ₹5 cr (LEI and monthly/Friday CRILC SMA), and ₹10 cr (10% current-account share) thresholds.
5. **Q239 / Q2279 (Risk-based pricing components)**: `B11 N027a-N027d` lists loss probability, return on net worth, and profit margin, so confusing "operating income" with "profit margin" or "return on net worth" can flip the answer on negative-stem MCQs.

### Three topics where I would lose most marks
1. **RAROC and EVA numerical calculations (`Q1351`)**: `B10 N076` names RAROC without giving the formula `(Revenue - Operating Cost - EL) / Economic Capital` or EVA `(Net Income - Cost of Capital x Economic Capital)`, leaving any numerical question unanswerable from B10/B11 alone.
2. **Treasury Department primary functions (`Q1131`)**: Completely outside B10 and B11 (only treasury counterparty default is mentioned in `B10 N016`).
3. **Credit VaR and Unexpected Loss (UL) computation**: `B11 N069` mentions Credit VaR conceptually, and B10 distinguishes UL from EL, but neither class provides a numerical formula or worked example for computing UL or Credit VaR.
