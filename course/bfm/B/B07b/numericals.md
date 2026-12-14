# B07b · Numericals (c1, 2026-11-26)
All names, amounts, and figures are illustrative (Deccan Commercial Bank). Every sum has been verified two independent ways in Python (Decimal exact arithmetic and IIBF 8-function basic calculator key presses: + − × ÷ % √, 12 digits, no scientific keys); both methods match exactly. Rupees to 2 decimals where fractional, ratios to 2 decimals.
________________
Warm-up Recall · Last Class Homework (N003–N004)
* Data: Market Risk Capital Charge = ₹32 crore. Find Market Risk RWA.
* Method 1 (Calculator key presses): 32 × 12.5 = → ₹400.00 crore [F12].
* Method 2 (Independent check — divide by 8%): 32 ÷ 0.08 = → ₹400.00 crore. Both match.
________________
Sum 1 (Worked, Full) · Gross Income from Net Profit (N016–N020)
* Data (illustrative P&L of Deccan Commercial Bank, ₹ crore):
* Net Profit = 140
* Provisions & Contingencies (including tax) = 90
* Operating Expenses (Schedule 16, including ₹12 cr outsourcing fees paid) = 170
* Realised profit on sale of HTM (banking-book) securities = 25
* Insurance claim received by the bank = 15
* Reversal of prior-year provisions = 10
* Note on trap: Outsourcing fees paid (₹12 cr) are already inside Operating Expenses and must stay added back (GI is gross of operating expenses including outsourcing fees) [F6]. The three excluded items (HTM realised profit ₹25 cr, insurance claim ₹15 cr, prior-year provision reversal ₹10 cr) must be subtracted [F7, F8].
* Method 1 (From Net Profit — calculator key presses): 140 + 90 + 170 − 25 − 15 − 10 = → ₹350.00 crore.
* Method 2 (Independent check — NII + Net Non-Interest Income): Underlying NII (₹240 cr) + Net Non-Interest Income before exclusions (₹160 cr) = ₹400 cr; total exclusions = 25 + 15 + 10 = 50; 400 − 50 = → ₹350.00 crore. Both match.
________________
Sum 2 (Worked, Full → Faded) · BIA Capital Charge & Operational Risk RWA with a Negative Year (N029–N034)
* Data: Three completed financial years' Gross Income:
* Year 1 = ₹350 crore
* Year 2 = −₹60 crore (negative — drop from BOTH numerator and denominator!) [F10]
* Year 3 = ₹450 crore
* Method 1 (Average positive GI first — calculator key presses): 1. Positive years:  (Year 1 and Year 3). 2. Average positive GI: 350 + 450 = 800 ÷ 2 = → ₹400.00 crore. 3. BIA Capital Charge ($\alpha = 15\%$): 400 × 15 % = → ₹60.00 crore [F9]. 4. Operational Risk RWA (): 60 × 12.5 = → ₹750.00 crore [F12].
* Method 2 (Independent check — apply 15% to each positive year, then average, then ÷ 0.08):
* Year 1 charge = 350 × 0.15 = 52.50; Year 3 charge = 450 × 0.15 = 67.50.
*  ₹60.00 crore.
* Operational Risk RWA = 60 ÷ 0.08 = ₹750.00 crore. Both match.
* Commonest wrong answers named in class:
* Dividing positive sum by 3 instead of 2: (350 + 450) ÷ 3 × 15% = ₹40.00 cr (wrong — forgot to drop negative year from denominator).
* Including −₹60 cr in numerator and dividing by 3: (350 − 60 + 450) ÷ 3 × 15% = ₹37.00 cr (wrong — negative year must be excluded from both).
* Multiplying ₹60 cr by 100 ÷ 9 (11.11): 60 × 100 ÷ 9 = ₹666.67 cr (wrong — RBI/Basel multiplier is 12.5, not 100/9).
________________
Sum 3 (Worked, Faded) · TSA Single-Year Capital Charge with Negative Business Line (N045–N048)
   * Data (illustrative 4-line extract for one year, ₹ crore):
   * Retail Banking: GI = 200 ($\beta = 12\%$) [F16]
   * Commercial Banking: GI = 120 ($\beta = 15\%$) [F15]
   * Trading & Sales: GI = 100 ($\beta = 18\%$) [F14]
   * Corporate Finance: GI = −50 ($\beta = 18\%$) [F14, F17]
   * Method 1 (Line-by-line — calculator key presses):
   * Retail Banking: 200 × 12 % = 24.00
   * Commercial Banking: 120 × 15 % = 18.00
   * Trading & Sales: 100 × 18 % = 18.00
   * Corporate Finance: 50 × 18 % = −9.00 (offsets positive lines in the same year) [F17]
   * Year total charge: 24 + 18 + 18 − 9 = → ₹51.00 crore (RWA if needed: 51 × 12.5 = ₹637.50 crore).
   * Method 2 (Independent check — group by beta):
   * 12% group: 200 × 0.12 = 24.00
   * 15% group: 120 × 0.15 = 18.00
   * 18% group: (100 − 50) × 0.18 = 50 × 0.18 = 9.00
   * Total: 24 + 18 + 9 = ₹51.00 crore; RWA = 51 ÷ 0.08 = ₹637.50 crore. Both match.
________________
Sum 4 ("Your Turn", H: 15 s) · Full CRAR & Capital Adequacy Check (N062–N068)
   * Data (illustrative Deccan Commercial Bank, ₹ crore):
   * Credit Risk RWA = 7,850; Market Risk RWA = 1,400; Operational Risk RWA = 750 (from Sum 2).
   * CET1 Capital = 820; AT1 Capital = 130; Eligible Tier 2 Capital = 220.
   * (Trap item on screen: Investment Fluctuation Reserve of ₹20 crore — excluded from Tier 2 since 18 May 2026!) [F30]
   * Method 1 (Step-by-step — calculator key presses): 1. Total RWA: 7850 + 1400 + 750 = → ₹10,000.00 crore [F24]. 2. CET1 Ratio: 820 ÷ 10000 × 100 = → 8.20% (required with CCB: ≥ 8.00% → PASS) [F27]. 3. Tier 1 Capital & Ratio: 820 + 130 = 950; 950 ÷ 10000 × 100 = → 9.50% (required with CCB: ≥ 9.50% → PASS) [F27]. 4. Total Capital & CRAR: 950 + 220 = 1170; 1170 ÷ 10000 × 100 = → 11.70% (required with CCB: ≥ 11.50% → PASS) [F27]. 5. Required Total Capital with CCB (11.5%): 10000 × 11.5 % = → ₹1,150.00 crore. 6. Surplus: 1170 − 1150 = → ₹20.00 crore (Adequately capitalised).
   * Method 2 (Independent check — component ratios & percentage surplus):
   * CET1 8.20% + AT1 1.30% (= 9.50% Tier 1) + Tier 2 2.20% = 11.70% CRAR.
   * Surplus % = 11.70 − 11.50 = 0.20%; Surplus ₹ = 10000 × 0.20 % = ₹20.00 crore. Both match.
________________
Homework (Checked in Next Class Warm-up) (N078)
   * Data: Three-year annual Gross Income: ₹240 crore, ₹0 crore, and ₹360 crore. Compute BIA capital charge and Operational Risk RWA.
   * Method 1 (Calculator key presses):
   * Drop ₹0 crore year (n = 2) [F10].
   * Average positive GI: 240 + 360 = 600 ÷ 2 = ₹300.00 crore.
   * : 300 × 15 % = ₹45.00 crore [F9].
   * Operational Risk RWA: 45 × 12.5 = ₹562.50 crore [F12].
   * Method 2 (Independent check):
   * (240 × 0.15 + 360 × 0.15) ÷ 2 = (36 + 54) ÷ 2 = 45.00; 45 ÷ 0.08 = ₹562.50 crore. Both match.
________________
Practice Question 6 Numerical (Coming 1 Apr 2027 BIC Illustration)
      * Data: Bank's Business Indicator (BI) = ₹10,000 crore (Bucket 2: ₹8,000 cr at 12% + ₹2,000 cr at 15%) [F22].
      * Method 1: 8000 × 12 % = 960; 10000 − 8000 = 2000 × 15 % = 300; 960 + 300 = ₹1,260.00 crore.
      * Method 2: 10000 × 15 % = 1500; 8000 × 3 % = 240; 1500 − 240 = ₹1,260.00 crore. Both match.