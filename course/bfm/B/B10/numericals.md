# B10 · Numericals (c1, 2026-11-26)
All names, amounts, rates, and ratios are illustrative. Checked programmatically two independent ways (exact Decimal arithmetic and 12-digit IIBF basic calculator key presses: + − × ÷ % √); all match to 4 decimals. Rates to 4 decimals where applicable; rupee amounts to 2 decimals.


Rules used:


* Expected Loss (currency): EL = PD × LGD × EAD [F27].
* Loss Given Default: LGD = 1 − Recovery Rate [F25].
* Portfolio Expected Loss: Total EL = sum of individual exposures' ELs [F27].
* Altman Z-score (1968 / 2000 decimal form): Z = 1.2 X1 + 1.4 X2 + 3.3 X3 + 0.6 X4 + 1.0 X5 (original 1968 X5 weight = 0.999; zones: > 2.99 Safe, 1.81–2.99 Grey, < 1.81 Distress) [F35, F36, F37].
Sum 1a · Single-loan Expected Loss — Hosur Precision Tools (N064–N065)
* Data: EAD = ₹20 crore, PD = 1%, LGD = 40% (illustrative).
* Method 1 (direct on basic calculator): Keys: 20 × 1 % × 40 % = → 0.08 → ₹0.08 crore (₹8.00 lakh).
* Method 2 (EL rate first, then apply to EAD): EL rate = 1 × 40 ÷ 100 = 0.40%; EL = 20 × 0.40 % = ₹0.08 crore (₹8.00 lakh).
* Match: Both methods give ₹0.08 crore (₹8.00 lakh).
Sum 1b · Single-loan Expected Loss — Krishnapatnam Infra Builders (N066–N067)
* Data: EAD = ₹20 crore, PD = 5%, LGD = 60% (illustrative).
* Method 1 (direct on basic calculator): Keys: 20 × 5 % × 60 % = → 0.60 → ₹0.60 crore (₹60.00 lakh).
* Method 2 (EL rate first): EL rate = 5 × 60 ÷ 100 = 3.00%; EL = 20 × 3 % = ₹0.60 crore (₹60.00 lakh).
* Match: Both methods give ₹0.60 crore (₹60.00 lakh).
Sum 1c · Your Turn (Recovery Rate Trap) (N068–N070)
* Data: EAD = ₹50 crore, PD = 2%, Recovery Rate = 65% (illustrative).
* Step 1 (convert Recovery Rate to LGD): 100 − 65 = 35% (0.35).
* Method 1 (direct on basic calculator): Keys: 50 × 2 % × 35 % = → 0.35 → ₹0.35 crore (₹35.00 lakh).
* Method 2 (in lakhs): EAD = ₹5,000 lakh; EL rate = 2 × 35 ÷ 100 = 0.70%; 5000 × 0.70 % = ₹35.00 lakh (₹0.35 crore).
* Commonest wrong answer: Using Recovery Rate (65%) instead of LGD (35%): 50 × 2 % × 65 % = ₹0.65 crore (wrong).
* Match: Both methods give ₹0.35 crore (₹35.00 lakh).
Sum 2 · Small Portfolio Expected Loss (N071–N073)
* Data (illustrative 3-loan portfolio, total EAD = ₹90 crore):
   * Loan 1 (Manufacturing): EAD = ₹40 crore, PD = 1.5%, LGD = 40%
   * Loan 2 (Textiles): EAD = ₹30 crore, PD = 3%, LGD = 50%
   * Loan 3 (Logistics): EAD = ₹20 crore, PD = 4%, LGD = 45%
* Method 1 (loan by loan in ₹ crore, then sum):
   * Loan 1: 40 × 1.5 % × 40 % = ₹0.24 crore
   * Loan 2: 30 × 3 % × 50 % = ₹0.45 crore
   * Loan 3: 20 × 4 % × 45 % = ₹0.36 crore
   * Total Portfolio EL: 0.24 + 0.45 + 0.36 = ₹1.05 crore (portfolio EL rate = 1.05 ÷ 90 × 100 = 1.1667%).
* Method 2 (convert to ₹ lakh first):
   * Loan 1: 4000 × 1.5 % × 40 % = ₹24.00 lakh
   * Loan 2: 3000 × 3 % × 50 % = ₹45.00 lakh
   * Loan 3: 2000 × 4 % × 45 % = ₹36.00 lakh
   * Total: 24 + 45 + 36 = ₹105.00 lakh = ₹1.05 crore.
* Match: Both methods give ₹1.05 crore (₹105.00 lakh).
Ch. 3 Pause Check Q2 (N080–N081)
* Data: EAD = ₹10 crore, PD = 3%, LGD = 50%.
* Method 1: 10 × 3 % × 50 % = ₹0.15 crore (₹15.00 lakh).
* Method 2: EL rate = 3 × 50 ÷ 100 = 1.50%; 10 × 1.5 % = ₹0.15 crore (₹15.00 lakh).
* Match: Both match.
Sum 3 · Altman Z-Score Case — Southern Gears Ltd (N098–N103)
* Data (listed manufacturing company, illustrative):
   * Total Assets = ₹100 crore
   * Working Capital = ₹15 crore → X1 = 15 ÷ 100 = 0.1500
   * Retained Earnings = ₹20 crore → X2 = 20 ÷ 100 = 0.2000
   * EBIT = ₹10 crore → X3 = 10 ÷ 100 = 0.1000
   * Market Value of Equity = ₹60 crore, Book Value of Total Liabilities = ₹50 crore → X4 = 60 ÷ 50 = 1.2000
   * Sales = ₹110 crore → X5 = 110 ÷ 100 = 1.1000
* Method 1 (Altman 2000 decimal form, 1.0 × X5, basic calculator):
   * 1.2 × 0.15 = 0.1800
   * 1.4 × 0.20 = 0.2800
   * 3.3 × 0.10 = 0.3300
   * 0.6 × 1.20 = 0.7200
   * 1.0 × 1.10 = 1.1000
   * Sum: 0.18 + 0.28 + 0.33 + 0.72 + 1.10 = 2.6100 → 2.61 (Grey Zone, 1.81–2.99).
* Method 2 (Altman 1968 original percentage-entry form, 0.012 X1% + 0.014 X2% + 0.033 X3% + 0.006 X4% + 0.999 X5):
   * 0.012 × 15 = 0.1800; 0.014 × 20 = 0.2800; 0.033 × 10 = 0.3300; 0.006 × 120 = 0.7200; 0.999 × 1.10 = 1.0989.
   * Sum: 0.18 + 0.28 + 0.33 + 0.72 + 1.0989 = 2.6089 (rounds to 2.61; identical Grey Zone).
* Commonest wrong answer: Entering X1–X4 as whole percentages (15, 20, 10, 120) with the decimal weights (1.2, 1.4, 3.3, 0.6), yielding a score over 150.
* Match: Both methods yield 2.61 (Grey Zone).
Homework · Altman Z-Score Distress Case (N115)
* Data: X1 = 0.05, X2 = 0.10, X3 = 0.05, X4 = 0.50, X5 = 0.90 (illustrative).
* Method 1 (decimal form): 1.2 × 0.05 = 0.0600; 1.4 × 0.10 = 0.1400; 3.3 × 0.05 = 0.1650; 0.6 × 0.50 = 0.3000; 1.0 × 0.90 = 0.9000; Sum = 1.5650 (Distress Zone, < 1.81).
* Method 2 (percentage-entry form with 1.0 × X5): 0.012 × 5 + 0.014 × 10 + 0.033 × 5 + 0.006 × 50 + 1.0 × 0.90 = 1.5650.
* Match: Both methods give 1.5650 (Distress Zone).