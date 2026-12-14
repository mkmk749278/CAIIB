# B08 · Numericals (c1, 2026-11-26)
All names, amounts, rates, and dates are illustrative. Every calculation uses only the IIBF basic 8-function calculator (+ - x / % sqrt, 12 digits, no scientific keys) and has been verified by two independent methods in Python (Decimal exact arithmetic) matching to 4 decimal places. Rates/ratios shown to 2 decimals (and 4 where intermediate), rupees in Rs crore to 2 decimals.


Rules applied (as at 31 Dec 2026):


* Total RWA = Credit RWA + Market RWA + Operational RWA; Market/Op RWA = Capital Charge x 12.5 [F1, F11, F12].
* Pillar 1 minimums: CET1 5.5%, Tier 1 7.0% (max AT1 1.5% within 7%), Total CRAR 9.0% (max Tier 2 2.0% within 9%) [F5–F8].
* CCB = 2.5% in CET1 -> CET1 + CCB = 8.0%, Total + CCB = 11.5% [F17].
* D-SIB 2026 surcharges: SBI 0.80% (B4), HDFC Bank 0.40% (B2), ICICI Bank 0.20% (B1) [F27–F28].
* 2026 Dividend Directions: Adjusted PAT = PAT - 50% of Net NPA; Table 1 CET1 buckets with z = D-SIB buffer; aggregate cap 75% of PAT [F31–F34].
* Leverage Ratio = Tier 1 / Exposure Measure x 100; minimums 4.0% (D-SIB), 3.5% (other banks) [F36–F37].
Warm-up · Previous class homework (N002–N005)
* Data: Credit RWA = Rs 6,000 cr; Market RWA = Rs 800 cr; Operational Risk Capital Charge = Rs 96 cr.
* Method 1 (Multiplier x 12.5):
   * Key presses: 96 x 12.5 = -> 1,200; 6000 + 800 + 1200 = -> Rs 8,000.00 crore.
* Method 2 (Divide by 8% reciprocal):
   * 96 / 0.08 = 1,200; 6,000 + 800 + 1,200 = Rs 8,000.00 crore. Both match.
* Trap: 96 / 0.09 = 1,066.67 (wrong factor; RBI mandates 12.5 [F12]).
Ch 1 Pause Check · Q1 (N023–N024)
* Data: Operational Risk Capital Charge = Rs 80 cr.
* Method 1: 80 x 12.5 = -> Rs 1,000.00 crore.
* Method 2: 80 / 0.08 = Rs 1,000.00 crore. Both match.
Main 5-Question Case · Deccan Commercial Bank (Non-D-SIB, N030–N055)
* Data: Credit RWA = Rs 15,000 cr; Market Risk Charge = Rs 200 cr; Operational Risk Charge = Rs 200 cr; CET1 = Rs 1,500 cr; AT1 = Rs 200 cr; Tier 2 = Rs 500 cr; PAT = Rs 300 cr; Net NPA = Rs 100 cr.
Q1 · Total RWA (N032–N034)
* Method 1:
   * Market RWA: 200 x 12.5 = -> 2,500
   * Operational RWA: 200 x 12.5 = -> 2,500
   * Total RWA: 15000 + 2500 + 2500 = -> Rs 20,000.00 crore.
* Method 2: Combined non-credit charge = 200 + 200 = 400; 400 / 0.08 = 5,000; 15,000 + 5,000 = Rs 20,000.00 crore. Both match.
Q2 · CET1, Tier 1, and Total CRAR (N035–N038)
* CET1 ratio:
   * Method 1: 1500 / 20000 x 100 = -> 7.50% (0.0750)
   * Method 2: 1500 / 200 = 7.50% (since 1% of 20,000 = 200). Both match.
* Tier 1 ratio:
   * Tier 1 = 1500 + 200 = Rs 1,700 cr.
   * Method 1: 1700 / 20000 x 100 = -> 8.50% (0.0850)
   * Method 2: 1700 / 200 = 8.50%. Both match.
* Total CRAR:
   * Total Capital = 1700 + 500 = Rs 2,200 cr.
   * Method 1: 2200 / 20000 x 100 = -> 11.00% (0.1100)
   * Method 2: 2200 / 200 = 11.00%. Both match.
Q4 · CET1 + CCB Shortfall (N041–N044)
* Method 1 (Percentage shortfall x RWA):
   * 8 - 7.5 = 0.5%; 20000 x 0.5 % = -> Rs 100.00 crore.
* Method 2 (Required rupees - actual rupees):
   * Required CET1 + CCB = 20000 x 8 % = Rs 1,600 cr; 1600 - 1500 = Rs 100.00 crore. Both match.
* Total CRAR + CCB check: 20000 x 11.5 % = Rs 2,300 cr; 2300 - 2200 = Rs 100.00 crore.
Q5 · 2026 Dividend Directions (N048–N055)
* Adjusted PAT:
   * Method 1: 100 x 50 % = 50; 300 - 50 = -> Rs 250.00 crore.
   * Method 2: 300 - (100 / 2) = Rs 250.00 crore. Both match.
* At actual CET1 = 7.50% (non-D-SIB, z = 0):
   * Bucket B1 (<= 8.0%) -> 0% -> Rs 0.00 crore [F32, F33].
* What-if CET1 = 11.00% (non-D-SIB, z = 0):
   * Bucket B3 (>10% to 12%) -> 30% of Adjusted PAT.
   * Method 1: 250 x 30 % = -> Rs 75.00 crore.
   * Method 2: 250 x 0.30 = Rs 75.00 crore. Both match.
   * Aggregate cap check: 300 x 75 % = Rs 225.00 crore (75 <= 225 -> Rs 75.00 crore allowed) [F34].
Chapter 3 · Variants (N063–N077)
Variant 1 · RWA grows 25% (N063–N065)
* New RWA:
   * Method 1: 20000 x 1.25 = -> Rs 25,000.00 crore.
   * Method 2: 20000 x 25 % = 5,000; 20000 + 5000 = Rs 25,000.00 crore. Both match.
* New CRAR:
   * Method 1: 2200 / 25000 x 100 = -> 8.80% (breaches 9.0% Pillar 1 minimum [F7]).
   * Method 2: 11.00 / 1.25 = 8.80%. Both match.
* New CET1:
   * Method 1: 1500 / 25000 x 100 = -> 6.00% (in 5.5%–6.125% -> 100% conservation [F20]).
   * Method 2: 7.50 / 1.25 = 6.00%. Both match.
Variant 2 · Pillar 2 Add-on (+1.0%) (N066–N067)
* Minimum CRAR = 9 + 1 = 10.00%; with CCB = 10 + 2.5 = 12.50% [F17, F22].
Variant 4 · D-SIB Total CET1 & CRAR (N072–N077)
* SBI (Bucket 4, 0.80%):
   * Method 1: 5.5 + 2.5 + 0.8 = -> 8.80% CET1; 9 + 2.5 + 0.8 = -> 12.30% CRAR [F27, F28].
   * Method 2: 8.0 + 0.8 = 8.80%; 11.5 + 0.8 = 12.30%. Both match.
* HDFC Bank (Bucket 2, 0.40%):
   * Method 1: 5.5 + 2.5 + 0.4 = -> 8.40% CET1; 9 + 2.5 + 0.4 = -> 11.90% CRAR [F27, F28].
   * Method 2: 8.0 + 0.4 = 8.40%; 11.5 + 0.4 = 11.90%. Both match.
Chapter 4 · Leverage Ratio Both Ways (N086–N091)
Way 1 · Find the Leverage Ratio (N086–N088)
* Data: Non-D-SIB (min 3.5%); Tier 1 = Rs 1,700 cr; Total Exposure Measure = Rs 40,000 cr.
* Method 1: 1700 / 40000 x 100 = -> 4.25% (>= 3.5% -> compliant [F36, F37]).
* Method 2: 1700 / 400 = 4.25% (since 1% of 40,000 = 400). Both match.
Way 2 · Find Maximum Exposure Allowed (Your Turn, N089–N091)
* Data: D-SIB (min 4.0%); Tier 1 = Rs 3,200 cr.
* Method 1: 3200 / 0.04 = -> Rs 80,000.00 crore.
* Method 2: 3200 x 25 = Rs 80,000.00 crore (since 1 / 0.04 = 25). Both match.
* Commonest wrong answer: 3200 / 0.035 = Rs 91,428.57 crore (using the non-D-SIB 3.5% floor instead of 4.0% [F37]).
Closing Homework (N103–N104)
* HW1 (Non-D-SIB max leverage exposure): Tier 1 = Rs 2,100 cr; min = 3.5%.
   * Method 1: 2100 / 0.035 = -> Rs 60,000.00 crore.
   * Method 2: 2100 / 3.5 x 100 = Rs 60,000.00 crore. Both match.
* HW2 (Bucket 1 D-SIB dividend under 2026 Directions): z = 0.20%; previous-FY CET1 = 10.5%; Adjusted PAT = Rs 400 cr; PAT = Rs 500 cr.
   * Band check: B3 is >(10 + 0.20)% to (12 + 0.20)% = >10.20% to 12.20% -> 30% of Adjusted PAT [F32, F33].
   * Method 1: 400 x 30 % = -> Rs 120.00 crore.
   * Method 2: 400 x 0.30 = Rs 120.00 crore. Both match.
   * Aggregate cap check: 500 x 75 % = Rs 375.00 crore (120 <= 375 -> Rs 120.00 crore allowed) [F34].