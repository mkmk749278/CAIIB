# B05 · Numericals (c1, 2026-11-26)
All bank names, amounts, and rates are illustrative. Every calculation works on the IIBF-permitted basic 8-function calculator (+ − × ÷ % √, 12 digits) and is solved two independent ways; both methods match to 4 decimal places (rupee amounts shown to 2 decimals or exact crore figures). Verified programmatically via verify_b05.py.
Q1 · D-SIB total CET1 and total capital requirement (N069–N070)
Data: State Bank of India is in D-SIB Bucket 4 (surcharge 0.80% CET1, RBI 2026 D-SIB list dated 23 Nov 2026 [F21]). Minimum CET1 = 5.50%, Minimum CRAR = 9.00%, CCB = 2.50% [F10, F12].


Method 1 (direct addition on calculator):


* Total CET1 + CCB + D-SIB: 5.5 + 2.5 + 0.8 = → 8.80%
* Total CRAR + CCB + D-SIB: 9 + 2.5 + 0.8 = → 12.30%


Method 2 (starting from pre-computed CET1+CCB / CRAR+CCB totals):


* Minimum CET1 + CCB = 8.00%; 8.0 + 0.8 = → 8.80% (matches Method 1)
* Minimum CRAR + CCB = 11.50%; 11.5 + 0.8 = → 12.30% (matches Method 1)


Companion figures cited in N070:


* HDFC Bank (Bucket 2, 0.40%): CET1 + buffers = 8.0 + 0.4 = 8.40%; Total + buffers = 11.5 + 0.4 = 11.90%.
* ICICI Bank (Bucket 1, 0.20%): CET1 + buffers = 8.0 + 0.2 = 8.20%; Total + buffers = 11.5 + 0.2 = 11.70%.
Q2 · Leverage Ratio — forward calculation (N081–N082)
Data: A non-D-SIB commercial bank has Tier 1 capital = ₹4,200 crore and Total Exposure Measure = ₹1,00,000 crore. Minimum leverage ratio for a non-D-SIB = 3.50% [F23, F24].


Method 1 (ratio formula on calculator):


* Key presses: 4200 ÷ 100000 × 100 = → 4.20%
* Compliance check: 4.20% ≥ 3.50% → Compliant (headroom = 4.2 − 3.5 = 0.70%).


Method 2 (minimum Tier 1 required vs actual Tier 1):


* Minimum Tier 1 required at 3.50%: 100000 × 3.5 % = → ₹3,500 crore.
* Actual Tier 1 (₹4,200 crore) exceeds required ₹3,500 crore by ₹700 crore (700 ÷ 100000 × 100 = 0.70% headroom → 3.50% + 0.70% = 4.20%, matches Method 1).
Q3 · Leverage Ratio — reverse calculation / Your Turn (N083–N084)
Data: A D-SIB has Tier 1 capital = ₹12,000 crore. Minimum leverage ratio for a D-SIB = 4.00% [F24]. Find the maximum Total Exposure Measure it may carry.


Method 1 (divide by decimal ratio):


* Key presses: 12000 ÷ 0.04 = → ₹3,00,000 crore


Method 2 (multiply by leverage multiplier 100 ÷ 4 = 25):


* Key presses: 100 ÷ 4 = 25, then 12000 × 25 = → ₹3,00,000 crore (matches Method 1).
* Verification back-check: 12000 ÷ 300000 × 100 = 4.00%.
* Commonest wrong answer: Multiplying 12000 × 0.04 = ₹480 crore instead of dividing.
Q4 · Homework sum — non-D-SIB maximum exposure (N110)
Data: A non-D-SIB commercial bank has Tier 1 capital = ₹5,250 crore. Minimum leverage ratio = 3.50% [F24]. Find its maximum Total Exposure Measure.


Method 1 (divide by decimal ratio):


* Key presses: 5250 ÷ 0.035 = → ₹1,50,000 crore


Method 2 (using × 100 ÷ 3.5):


* Key presses: 5250 × 100 = 525000 ÷ 3.5 = → ₹1,50,000 crore (matches Method 1).
* Verification back-check: 5250 ÷ 150000 × 100 = 3.50%.
Q5 · Practice sum — Quarterly profit eligible for CET1 (Practice Q6)
Data: A commercial bank's financial statements undergo quarterly limited review. Cumulative net profit up to Q2 (t = 2) is ₹800 crore. Average annual dividend paid during the last 3 financial years (D) is ₹200 crore. Compute eligible quarterly profit (EP2) for CET1 under RBI's Fifth Amendment Directions (8 May 2026) [F26].


Method 1 (direct formula EPt = NPt − 0.25 × D × t):


* Dividend deduction for 2 quarters: 0.25 × 200 × 2 = ₹100 crore.
* Eligible profit: 800 − 100 = ₹700 crore.


Method 2 (pro-rata half-year dividend):


* t = 2 quarters = half a year (2 ÷ 4 = 0.5). Half of annual average dividend = 200 × 0.5 = ₹100 crore.
* Eligible profit = 800 − 100 = ₹700 crore (matches Method 1).
Q6 · Practice sum — 2026 Dividend Direction ceiling (Practice Q8)
Data: A non-D-SIB commercial bank (z = 0) has previous-FY CET1 ratio of 11.20%, current-FY PAT of ₹1,000 crore, and Net NPA as on 31 March of ₹400 crore. Compute the maximum equity dividend payable under RBI's March 2026 Dividend Directions [F29].


Method 1 (Adjusted PAT × bucket rate, then check 75% PAT cap):


* Adjusted PAT = 1000 − (400 × 50 %) = 1000 − 200 = ₹800 crore.
* Previous-FY CET1 of 11.20% falls in Bucket B3 (>10% to 12%) → allowed payout = 30% of Adjusted PAT.
* Dividend allowed = 800 × 30 % = ₹240 crore.
* Check aggregate cap: 1000 × 75 % = ₹750 crore. Since ₹240 crore ≤ ₹750 crore, maximum dividend = ₹240 crore.


Method 2 (decimal multiplication):


* 0.5 × 400 = 200; 1000 − 200 = 800; 800 × 0.30 = ₹240 crore (matches Method 1).