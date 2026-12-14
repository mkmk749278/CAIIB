# B07 · Numericals (c1, 2026-11-26)
All names, banks, bonds, limits, and amounts are illustrative. Every sum is designed strictly for the IIBF basic 8-function calculator (+ − × ÷ % √, 12 digits, no scientific or statistical keys), solved two independent ways in Python Decimal, and verified to match to 4 decimal places. Rates/percentages are shown to 4 decimals where non-terminating (2 decimals in speech); rupee amounts are shown to 2 decimals.


Rules & Formulas Used (from B07_fact_sheet, grounded in RBI Handbook on Regulations at a Glance and RBI Market Risk Directions, 2026):


* Duration-Weighted Position: Market Value × Modified Duration × Assumed Change in Yield (Δy) [F15, F16]
* Vertical Disallowance (Standardised Duration Method): min(|Weighted Long|, |Weighted Short|) × 5% [F17]
|---|---|---|Disallowances: Within Zone 1 = 40%, Zone 2 = 30%, Zone 3 = 30%; Adjacent Zones (1–2, 2–3) = 40%; Far Zones (1–3) = 100% [F19]
* Equity Base Charge (31 Dec 2026): Gross Equity × (11.25% Specific + 9% General) = 20.25% [F21]
* Forex & Gold Charge (31 Dec 2026): max(NOP Limit, Actual NOP) × 9% [F22]
* Market Risk RWA Conversion: Total Market Risk Capital Charge × 12.5 (NOT × 100 ÷ 9) [F24]
Warm-up Recall · Previous Class Homework (Credit RWA)
Data (illustrative)
   * Corporate Term Loan (A-rated, 50% RW) = ₹80.00 crore
   * Performance Bank Guarantee (50% CCF, A-rated counterparty 50% RW) = ₹40.00 crore
Method 1 · Separate Trays (IIBF Basic Calculator)
   1. On-balance loan RWA: 80 × 50 % = → ₹40.00 crore
   2. Off-balance guarantee RWA: 40 × 50 % × 50 % = → ₹10.00 crore
   3. Total Credit RWA: 40 + 10 = → ₹50.00 crore
Method 2 · Total Credit Equivalent × Risk Weight
   1. Credit Equivalent Amount: 80 + (40 × 0.50) = ₹100.00 crore
   2. Credit RWA: 100 × 50 % = → ₹50.00 crore


Verification: Method 1 (50.0000) = Method 2 (50.0000). Exact match.
Sum 1 · Duration-Weighted Position & Vertical Disallowance (Chapter 3, Worked in Full)
Data (illustrative — Officer Priya at Deccan Commercial Bank)
   * Time band in Zone 2 (> 1.9 to 2.8 years), prescribed assumed yield change Δy = 0.80% [F16]
   * Long bond (trading book): Market Value = ₹500.00 crore, Modified Duration = 2.50
   * Short Central Government bond (trading book): Market Value = ₹300.00 crore, Modified Duration = 2.50
Method 1 · Step-by-Step Key Presses (IIBF Basic Calculator)
   1. Weighted Long position: 500 × 2.5 × 0.8 % = → ₹10.00 crore
   2. Weighted Short position: 300 × 2.5 × 0.8 % = → ₹6.00 crore
   3. Matched position in band: min(10.00, 6.00) = ₹6.00 crore
   4. Vertical Disallowance (5% under Duration Method): 6 × 5 % = → ₹0.30 crore
   5. Net unmatched position carried forward: 10 − 6 = → +₹4.00 crore (Long)
Method 2 · Fractional / Divisor Check
   1. Weighted Long: 500 × 2.5 × 0.008 = 10.0000 crore
   2. Weighted Short: 300 × 2.5 × 0.008 = 6.0000 crore
   3. Vertical Disallowance (5% = 1/20): 6.0000 ÷ 20 = ₹0.3000 crore (₹0.30 crore)
   4. Net unmatched: 10.0000 − 6.0000 = +₹4.0000 crore


Verification: Method 1 (0.3000, +4.0000) = Method 2 (0.3000, +4.0000). Exact match.


Commonest Wrong Answers:


   * Netting to +₹4.00 crore with ₹0 vertical disallowance (ignoring basis risk [F17]).
   * Using 10% (Maturity Method rate) instead of 5% → 6 × 10 % = ₹0.60 crore [F17].
Sum 2 · Horizontal Disallowance Across Three Zones (Chapter 3, Faded → Worked)
Data (illustrative)
After vertical offsetting inside every band, the bank's net zone positions are:


   * Zone 1 (0–1 year): +₹20.00 crore (Long)
   * Zone 2 (>1.0–3.6 years): −₹12.00 crore (Short)
   * Zone 3 (>3.6 years): −₹10.00 crore (Short)
Method 1 · Sequential Zone-Matching Key Presses (IIBF Basic Calculator)
   1. Adjacent Zones 1 & 2 (40%): Matched = min(20, 12) = ₹12.00 crore
   * Key presses: 12 × 40 % = → ₹4.80 crore
   * Residual in Zone 1: 20 − 12 = +₹8.00 crore (Zone 2 is now 0)
   2. Far Zones 1 & 3 (100%): Matched = min(8, 10) = ₹8.00 crore
   * Key presses: 8 × 100 % = → ₹8.00 crore
   * Overall net open position remaining in Zone 3: 10 − 8 = −₹2.00 crore (absolute charge ₹2.00 crore)
   3. Total Horizontal Disallowance: 4.80 + 8.00 = → ₹12.80 crore
   4. Total General Market Risk Charge (before vertical): 12.80 + 2.00 = → ₹14.80 crore
Method 2 · Direct Formula Verification
   * Total GMR (ex vertical) = (0.40 × 12) + (1.00 × 8) + |20 − 12 − 10| = 4.8000 + 8.0000 + 2.0000 = ₹14.8000 crore (Horizontal Disallowance = ₹12.8000 crore).


Verification: Method 1 (12.8000, 14.8000) = Method 2 (12.8000, 14.8000). Exact match.


Commonest Wrong Answer: Applying 40% instead of 100% between Zone 1 and Zone 3 (8 × 40% = ₹3.20 cr, giving ₹8.00 cr horizontal disallowance instead of ₹12.80 cr) [F19].
Sum 3 · Equity, Forex & Conversion to Market Risk RWA (Chapter 4, Your Turn · 15 s Hold)
Data (illustrative)
   * Interest-rate risk capital charge (already computed) = ₹10.50 crore
   * Trading-book gross equity position = ₹40.00 crore (base rates: 11.25% specific + 9% general [F21])
   * Forex Net Open Position: Board NOP Limit = ₹60.00 crore, Actual NOP = ₹50.00 crore (9% on higher [F22])
Method 1 · Component-by-Component Key Presses (IIBF Basic Calculator)
   1. Equity Specific Risk: 40 × 11.25 % = → ₹4.50 crore
   2. Equity General Risk: 40 × 9 % = → ₹3.60 crore → Total Equity = 4.50 + 3.60 = ₹8.10 crore
   3. Forex Charge (higher of ₹60 cr limit or ₹50 cr actual = ₹60 cr): 60 × 9 % = → ₹5.40 crore
   4. Total Market Risk Capital Charge: 10.50 + 8.10 + 5.40 = → ₹24.00 crore
   5. Market Risk RWA: 24 × 12.5 = → ₹300.00 crore
Method 2 · Combined Equity Rate & Reciprocal-of-8% Check
   1. Equity combined base rate (11.25% + 9% = 20.25%): 40 × 0.2025 = 8.1000 crore
   2. Forex: 60 × 0.09 = 5.4000 crore
   3. Total Charge: 10.50 + 8.10 + 5.40 = 24.0000 crore
   4. Market Risk RWA (÷ 8%): 24.0000 ÷ 0.08 = ₹300.0000 crore


Verification: Method 1 (300.0000) = Method 2 (300.0000). Exact match.


Commonest Wrong Answers:


   * Using the outdated 100/9 (11.11) multiplier: 24 × 100 ÷ 9 = ₹266.67 crore [F24].
   * Charging FX on actual NOP (₹50 cr → ₹4.50 cr) instead of the higher NOP limit (₹60 cr → ₹5.40 cr) as at 31 Dec 2026 [F22].
Homework (Checked in Next Class Warm-up)
Data (illustrative)
   * Total Market Risk Capital Charge = ₹36.00 crore
Method 1 · Key Presses
   * 36 × 12.5 = → ₹450.00 crore
Method 2 · Reciprocal Check (÷ 0.08)
   * 36 ÷ 0.08 = → ₹450.0000 crore


Verification: Method 1 (450.0000) = Method 2 (450.0000). Exact match.
Practice Numericals (From B07_practice Part B)
Practice Q6 · Vertical Disallowance (Duration Method)
   * Data: Weighted Long = ₹90.00 crore, Weighted Short = ₹60.00 crore in one time band.
   * Method 1: Matched = ₹60.00 cr; Vertical Disallowance = 60 × 5 % = ₹3.00 crore; Net unmatched = 90 − 60 = +₹30.00 crore.
   * Method 2: 60 ÷ 20 = 3.0000 crore; 90 − 60 = +30.0000 crore. Exact match.
Practice Q7 · Within-Zone + Adjacent-Zone Horizontal Disallowance
   * Data: Zone 1 has Band A = +₹15.00 cr, Band B = −₹5.00 cr; Zone 2 net = −₹6.00 cr.
   * Method 1:
   1. Within Zone 1 (40%): Matched = min(15, 5) = ₹5.00 cr → 5 × 40 % = ₹2.00 cr; Residual Zone 1 = 15 − 5 = +₹10.00 cr.
   2. Adjacent Zones 1–2 (40%): Matched = min(10, 6) = ₹6.00 cr → 6 × 40 % = ₹2.40 cr; Overall net open = 10 − 6 = +₹4.00 cr.
   3. Total Horizontal Disallowance = 2.00 + 2.40 = ₹4.40 crore; Total GMR (ex vertical) = 4.40 + 4.00 = ₹8.40 crore.
   * Method 2: (5 × 0.40) + (6 × 0.40) + |15 − 5 − 6| = 2.0000 + 2.4000 + 4.0000 = ₹8.4000 crore. Exact match.
Practice Q8 · Market Risk Capital Charge → RWA
   * Data: Total Market Risk Capital Charge = ₹18.40 crore.
   * Method 1: 18.4 × 12.5 = ₹230.00 crore.
   * Method 2: 18.40 ÷ 0.08 = ₹230.0000 crore. Exact match.