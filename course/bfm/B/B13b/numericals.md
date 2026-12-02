# Numericals · B13b Liquidity Risk 2: RBI's Rules
All numbers below are illustrative and verified by two independent methods to 4 decimal places.
IIBF calculator keys used: + - x ÷ % √.
Numerical 1 · Stock Ratios from a Bank Balance Sheet
Problem Statement
A bank reports the following figures (₹ crore):


Metric
	Amount (₹ cr)
	Total Assets
	₹1,000.0000
	Core Deposits
	₹600.0000
	Volatile Liabilities
	₹250.0000
	Temporary Assets
	₹200.0000
	Earning Assets
	₹850.0000
	Loans + Mandatory SLR + Mandatory CRR + Fixed Assets
	₹760.0000
	

Compute key stock ratios and state whether a higher or lower value indicates a safer liquidity posture.
Method 1 · Direct Ratio Formulae
1. Volatile-liability dependence
(250 - 200) / (850 - 200) = 50 / 650 = 0.0769 (7.6923%) — Lower is safer
2. Core deposits / Total Assets
600 / 1000 = 0.6000 (60.0000%) — Higher is safer
3. Illiquid assets / Total Assets
760 / 1000 = 0.7600 (76.0000%) — Lower is safer
4. Illiquid assets / Core Deposits
760 / 600 = 1.2667 (126.6667%) — Lower is safer
5. Temporary Assets / Total Assets
200 / 1000 = 0.2000 (20.0000%) — Higher = more liquid
6. Temporary Assets / Volatile Liabilities
200 / 250 = 0.8000 (80.0000%) — Higher is safer (< 1 warns of strain)
7. Volatile Liabilities / Total Assets
250 / 1000 = 0.2500 (25.0000%) — Lower is safer
Method 2 · Complementary / Cross-Check Identity
   * Check Ratio 5 / Ratio 7: (Temp/Total) ÷ (Vol/Total) = 0.2000 / 0.2500 = 0.8000 (Matches Ratio 6)
   * Check Ratio 3 / Ratio 2: (Illiquid/Total) ÷ (Core/Total) = 0.7600 / 0.6000 = 1.2667 (Matches Ratio 4)


________________


Numerical 2 · SLS Cumulative Negative Mismatch vs Tolerance Limit
Problem Statement
In a bank's Part A1 SLS, cumulative cash outflows up to the 8–14 days bucket are ₹2,000.0000 cr, and cumulative inflows are ₹1,660.0000 cr. Check compliance against the 15% tolerance limit.
Calculations & Verification
   * Method 1 (Gap / Outflows):
(2000 - 1660) / 2000 = 340 / 2000 = 17.0000% (Breach of 15% limit by 2.0000%)
   * Method 2 (1 - Inflows / Outflows):
1 - (1660 / 2000) = 1 - 0.8300 = 0.1700 = 17.0000% (Verified)
Practice Q2 Check (15–30 Days Bucket)
Cumulative outflows = ₹3,000.0000 cr, Inflows = ₹2,340.0000 cr (Limit = 20%).


      * Method 1:
(3000 - 2340) / 3000 = 660 / 3000 = 22.0000% (Breaches 20% cap by 2.0000%)
      * Method 2:
1 - (2340 / 3000) = 1 - 0.7800 = 0.2200 = 22.0000% (Verified)