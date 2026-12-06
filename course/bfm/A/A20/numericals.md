# A20 · Numericals (c2, 2026-12-06: exposure sums replaced by RDRR sums per review c1; the 5 % / 10 % IBU exposure limits ended in 2021)
All bank names, client names, capital figures, and deposit amounts are illustrative. Every calculation uses only the IIBF basic 8-function calculator (+ − × ÷ % √, 12 digits, no scientific keys) and has been verified two independent ways in Python (Decimal); all pairs match exactly.
Rules (from `research/bfm/facts/A9.1-A9.6_A20.md`): - Retail Deposit Reserve Ratio (RDRR): 3% daily of deposits raised from individuals (retail or professional clients) outstanding as at the end of the previous working day [F27]. Corporate/non-individual liabilities of an IBU are exempt from CRR, SLR, and RDRR [F26]. - IBU exposure limits: the old 5 % / 10 % of parent Tier 1 (reg 7 to 6 Jul 2021) is no longer in force; no sum uses it [F29]. - Warm-up (Last class's LSF formula): ₹7,500 + (0.025% × A × n), rounded upwards to the nearest ₹100, capped at 100% of A [F42].
________________
Warm-up · Previous class homework (N002–N003)
* Data: Delayed Form FC-GPR for equity allotment A = ₹8,00,00,000 (₹8 crore); delay = 9 months (n = 9 ÷ 12 = 0.75 years) [F42].
* Method 1 (IIBF calculator % key):
* 80000000 × 0.025 % = → 20000
* 20000 × 0.75 = → 15000
* 15000 + 7500 = → ₹22,500 (exact multiple of ₹100; below 100% of A).
* Method 2 (equivalent divisor 0.025% = 1 ÷ 4000):
* 80000000 ÷ 4000 = → 20000
* 20000 × 9 ÷ 12 = → 15000
* 15000 + 7500 = → ₹22,500.
* Both methods match: ₹22,500.
________________
Sum 1 · Worked in Full: Daily Retail Deposit Reserve Ratio (RDRR) (N064–N065)
* Data: Deccan Commercial Bank's IBU (illustrative) holds USD 12,000,000 in corporate deposits and USD 4,500,000 in individual deposits outstanding at the end of the previous working day. Calculate today's mandatory daily RDRR [F26, F27].
* Method 1 (IIBF calculator % key):
* Exclude corporate deposits (exempt from CRR/SLR/RDRR).
* 4500000 × 3 % = → USD 135,000.
* Method 2 (decimal multiplier 0.03):
* 4500000 × 0.03 = → USD 135,000.
* Commonest wrong answer (trap): Applying 3% to total deposits (16500000 × 3 % = USD 495,000) — wrong because corporate/non-individual liabilities are exempt from RDRR.
* Both methods match: USD 135,000.
________________
Sum 2 · Faded Check: RDRR with NRI deposits (N066–N067)
* Data: individual deposits USD 2,500,000 plus USD 1,500,000 from NRIs (also individuals) [F27].
* Method 1: 2500000 + 1500000 = → 4000000; 4000000 × 3 % = → USD 120,000.
* Method 2: 2500000 × 0.03 = 75000; 1500000 × 0.03 = 45000; 75000 + 45000 = → USD 120,000.
* Both methods match: USD 120,000.
________________
Sum 3 · "Your Turn": RDRR with corporate deposits (N068–N069)
* Data: individual deposits USD 8,000,000; corporate USD 20,000,000 (exempt) [F26, F27].
* Method 1: 8000000 × 3 % = → USD 240,000.
* Method 2: 8000000 ÷ 100 × 3 = → USD 240,000.
* Trap: 3 % of 28,000,000 = USD 840,000 (corporate deposits wrongly included).
* Both methods match: USD 240,000.
________________
Homework Sum (N103)
* Data: individual deposits USD 6,200,000 [F27].
* Method 1: 6200000 × 3 % = → USD 186,000.
* Method 2: 6200000 × 0.03 = → USD 186,000.
* Both methods match: USD 186,000.
________________
Practice Sum 1 · Daily RDRR with Mixed Deposits (Practice Q7)
* Data: An IBU holds USD 15,000,000 in corporate term deposits, USD 3,500,000 in NRI individual savings deposits, and USD 2,500,000 in resident individual LRS term deposits at the end of the previous working day. Calculate today's mandatory daily RDRR [F26, F27].
* Method 1 (sum individuals, then % key):
* Individual deposits = 3500000 + 2500000 = → 6000000 (exclude corporate USD 15M).
* RDRR = 6000000 × 3 % = → USD 180,000.
* Method 2 (separate 3% then sum):
* 3500000 × 0.03 = 105000; 2500000 × 0.03 = 75000; 105000 + 75000 = → USD 180,000.
* Both methods match: USD 180,000.
________________
Practice Sum 2 · Daily RDRR (Practice Q8)
* Data: individual deposits USD 9,000,000; company deposits USD 30,000,000 (exempt) [F27].
* Method 1: 9000000 × 3 % = → USD 270,000.
* Method 2: 9000000 ÷ 100 × 3 = → USD 270,000.
* Both methods match: USD 270,000.
