# Numericals · B13 Liquidity Risk 1 (Flow Approach)
All numbers below are illustrative and verified by two independent methods to 4 decimal places.
IIBF calculator keys used: + - x ÷ % √.
Numerical 1 · Net Funding Requirement (NFR) Across Three Scenarios (14-Day Ladder)
Problem (Illustrative):
A bank's ALM Support Group compiles a 14-day cash-flow projection (₹ crore) under three scenarios:


* Going-concern: Expected inflows = ₹900.0000 cr, Expected outflows = ₹840.0000 cr
* Bank-specific crisis: Expected inflows = ₹720.0000 cr, Expected outflows = ₹1,050.0000 cr
* General market crisis: Expected inflows = ₹680.0000 cr, Expected outflows = ₹960.0000 cr


Compute the Net Funding Requirement (NFR) (Outflows - Inflows, where positive = funding deficit / gap to fund, negative = surplus) under each scenario.
Scenario Breakdown
Scenario
	Expected Inflows (₹ cr)
	Expected Outflows (₹ cr)
	NFR (Outflows - Inflows)
	Status
	Going-concern
	900.0000
	840.0000
	-60.0000 cr
	₹60.0000 cr Surplus
	Bank-specific crisis
	720.0000
	1,050.0000
	+330.0000 cr
	₹330.0000 cr Deficit
	General market crisis
	680.0000
	960.0000
	+280.0000 cr
	₹280.0000 cr Deficit
	Method 1 · Direct Subtraction (Outflows - Inflows)
* Going-concern: 840.0000 - 900.0000 = -60.0000 crore (₹60.0000 cr surplus)
* Bank-specific crisis: 1050.0000 - 720.0000 = +330.0000 crore (₹330.0000 cr deficit)
* General market crisis: 960.0000 - 680.0000 = +280.0000 crore (₹280.0000 cr deficit)
Method 2 · Bucket-by-Bucket Netting Check (Inflows - Outflows, flip sign)
* Going-concern: 900.0000 - 840.0000 = +60.0000 net inflow $\rightarrow$ NFR = -60.0000 cr (matches Method 1)
* Bank-specific crisis: 720.0000 - 1050.0000 = -330.0000 net outflow $\rightarrow$ NFR = +330.0000 cr (matches Method 1)
* General market crisis: 680.0000 - 960.0000 = -280.0000 net outflow $\rightarrow$ NFR = +280.0000 cr (matches Method 1)


Aggregate Stress NFR Check:
(330.0000 + 280.0000) = 610.0000 cr
(1050.0000 + 960.0000) - (720.0000 + 680.0000) = 2010.0000 - 1400.0000 = 610.0000 cr. Verified.


________________


Numerical 2 · Practice Problem (7-Day Ladder)
Problem (Illustrative):
Over the next 7 days, a bank projects total inflows of ₹650.0000 cr and total outflows of ₹910.0000 cr.


Metric
	Calculation
	Result
	Position
	Method 1
	910.0000 - 650.0000
	+260.0000 cr
	Funding Deficit
	Method 2
	650.0000 - 910.0000
	-260.0000 cr
	Net Cash Position $\rightarrow$ 260.0000 cr NFR