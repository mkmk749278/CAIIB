# Numericals · B14b NSFR & Liquidity Monitoring Tools
All numbers below are illustrative and verified by two independent methods to 4 decimal places.
IIBF calculator keys used: + - x ÷ % √.
Numerical 1 · NSFR from a Bank Balance Sheet (incl. Off-Balance Sheet)
Problem (Illustrative):
A bank reports (₹ crore):


* Liabilities & Capital: Regulatory Capital = ₹200.0000 cr (100%), Stable Retail Deposits (<1 yr) = ₹500.0000 cr (95%), Non-financial Corporate Deposits (<1 yr) = ₹300.0000 cr (50%), Short-term Inter-bank Borrowing (<6 m) = ₹100.0000 cr (0%). Total = ₹1,100.0000 cr.
* Assets: Cash = ₹100.0000 cr (0%), Unencumbered Level 1 G-secs (non-SLR) = ₹200.0000 cr (5%), Unencumbered Residential Mortgages (>=1 yr, RW <=35%) = ₹600.0000 cr (65%), Fixed Assets = ₹200.0000 cr (100%).
* Off-Balance Sheet: Irrevocable Credit Facilities = ₹200.0000 cr (5%).
Method 1 · Component Sum (ASF / RSF)
Available Stable Funding (ASF) Breakdown


Component
	Amount (₹ cr)
	Factor
	Weighted ASF (₹ cr)
	Regulatory Capital
	200.0000
	100%
	200.0000
	Stable Retail Deposits (<1 yr)
	500.0000
	95%
	475.0000
	Non-financial Corporate Deposits (<1 yr)
	300.0000
	50%
	150.0000
	Short-term Inter-bank Borrowing (<6 m)
	100.0000
	0%
	0.0000
	Total ASF
	

	

	825.0000
	Required Stable Funding (RSF) Breakdown
Component
	Amount (₹ cr)
	Factor
	Weighted RSF (₹ cr)
	Cash
	100.0000
	0%
	0.0000
	Unencumbered Level 1 G-secs (non-SLR)
	200.0000
	5%
	10.0000
	Unencumbered Residential Mortgages (>=1 yr, RW <=35%)
	600.0000
	65%
	390.0000
	Fixed Assets
	200.0000
	100%
	200.0000
	Irrevocable Credit Facilities (Off-Balance Sheet)
	200.0000
	5%
	10.0000
	Total RSF
	

	

	610.0000
	

* ASF: (200 × 100%) + (500 × 95%) + (300 × 50%) + (100 × 0%) = 200.0000 + 475.0000 + 150.0000 + 0.0000 = 825.0000 cr
* RSF: (100 × 0%) + (200 × 5%) + (600 × 65%) + (200 × 100%) + (200 × 5%) = 0 + 10.0000 + 390.0000 + 200.0000 + 10.0000 = 610.0000 cr
* NSFR Ratio: (825.0000 / 610.0000) × 100 = 135.2459% (Complies with >= 100%).
Method 2 · Margin Surplus Check
* Excess Stable Funding: 825.0000 - 610.0000 = 215.0000 cr
* NSFR Calculation: 1 + (215.0000 / 610.0000) = 1 + 0.352459 = 1.3525 (135.2459%). Verified.
Numerical 2 · Practice Q1 Check
Problem (Illustrative):
Stable retail deposits (<1 yr) = ₹400.0000 cr (95%), Regulatory capital = ₹100.0000 cr (100%), Total RSF = ₹450.0000 cr.
Verification Methods
Parameter
	Method 1 (Component Sum)
	Method 2 (Margin Surplus)
	Calculation
	ASF = (400 × 0.95) + (100 × 1.00) = 480.0000 crNSFR = (480.0000 / 450.0000) × 100
	Excess ASF = 480.0000 - 450.0000 = 30.0000 crNSFR = 1 + (30.0000 / 450.0000)
	Result
	106.6667%
	1.066667 (106.6667%)
	Status
	Verified
	Verified