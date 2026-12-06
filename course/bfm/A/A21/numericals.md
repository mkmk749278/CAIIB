# A21 · Numericals (c4, 2026-12-06: Sum 4 FEDAI Rule 4.6 added; c2: homework replaced, typo fixed, per review c1)
All names, amounts, and dates are illustrative. Every calculation uses only the IIBF basic 8-function calculator (+ − × ÷ % √, 12 digits, no scientific keys) and has been verified two independent ways in Python (Decimal); all pairs match exactly. Rupees to 2 decimals where applicable.


Rules (from A21_fact_sheet):


* FEMA s. 13(1) penalty: up to 3× sum involved (if quantifiable) or ₹2,00,000 (if not quantifiable), plus up to ₹5,000/day for continuing contravention after the first day [F12].
* FEMA s. 11(3) AP penalty: up to ₹10,000, plus up to ₹2,000/day for continuing contravention [F11].
* AD Category-II turnover eligibility (FEMA 401/2026-RB, Reg. 4(3)): FFMC/FxC functioning ≥ 2 years with average annual forex turnover ≥ ₹50 crore over the previous 2 financial years (plus min positive net worth ₹10 crore) [F21].
Sum 1 (Worked) · FEMA s. 13(1) Maximum Penalty on Quantifiable Contravention (N068–N071)
* Data: An Indian firm (illustrative) commits a quantifiable FEMA contravention of ₹40,00,000 (₹40 lakh) that continues for 10 days after the first day. Find the maximum statutory penalty under FEMA s. 13(1) [F12].
* Method 1 (IIBF calculator key presses):
   * Principal penalty: 4000000 × 3 = → ₹1,20,00,000
   * Continuing penalty: 10 × 5000 = → ₹50,000
   * Total maximum penalty: 12000000 + 50000 = → ₹1,20,50,000
* Method 2 (In ₹ lakh):
   * 40 × 3 = 120 lakh; 10 × 0.05 = 0.50 lakh; 120 + 0.50 = ₹120.50 lakh (= ₹1,20,50,000). Both methods match.
* Common wrong answer (trap): Applying the ₹2,00,000 ceiling (wrong — ₹2 lakh applies only when the contravention amount is not quantifiable).
Sum 2 (Faded) · FEMA s. 11(3) Maximum Penalty on an Authorised Person (N072–N073)
* Data: An Authorised Person fails to comply with an RBI direction and continues the default for 15 days after the first day. Find the maximum penalty RBI may impose under FEMA s. 11(3) [F11].
* Method 1 (IIBF calculator key presses):
   * Continuing component: 15 × 2000 = → ₹30,000
   * Add base component: 30000 + 10000 = → ₹40,000
* Method 2 (Base first, then add 15 increments of ₹2,000):
   * Base ₹10,000 + 10 days (₹20,000) + 5 days (₹10,000) = 10000 + 20000 + 10000 = ₹40,000. Both methods match.
* Common wrong answer (trap): Using the s. 13(1) continuing rate of ₹5,000/day (10000 + 75000 = ₹85,000) instead of s. 11(3)'s ₹2,000/day.
Sum 3 (Your Turn) · AD Category-II Average Annual Forex Turnover Check (N074–N075)
* Data: An FFMC functioning for 3 years posts annual forex turnover of ₹44 crore in Year 1 and ₹58 crore in Year 2 (excluding inward remittances processed). Does it meet the 2026 turnover threshold to apply for AD Category-II? [F21]
* Method 1 (IIBF calculator key presses):
   * 44 + 58 = 102 ÷ 2 = → ₹51.00 crore (≥ ₹50 crore → Eligible on turnover, subject to ₹10 crore minimum positive net worth).
* Method 2 (Deviation from ₹50 crore target):
   * Year 1 shortfall: 44 − 50 = −6 crore; Year 2 surplus: 58 − 50 = +8 crore; Net surplus = +2 crore → Average = 50 + (2 ÷ 2) = ₹51.00 crore (≥ ₹50 crore → Eligible). Both methods match.
Sum 4 (Quick) · FEDAI Rule 4.6 Form A3 delay penalty (N088i–N088j)
* Rule: penalty ₹1,000 per day for the period in excess of 5 days from the date of transfer of funds, till Form A3 reaches the beneficiary bank; a claim lodged after 15 days from the transfer is capped at ₹10,000 [F45].
* Data (a): Form A3 reaches the beneficiary bank 12 days after the Vostro-to-Vostro transfer (illustrative); the claim was lodged within 15 days. Penalty?
   * Method 1 (key presses): 12 − 5 = → 7; × 1000 = → ₹7,000
   * Method 2 (day by day): days 6, 7, 8, 9, 10, 11, 12 are in excess of 5 = 7 days; 7 × 1000 = ₹7,000. Both methods match.
* Data (b, card only): A3 reaches on day 20; the claim was lodged on day 18 (after 15 days). Penalty?
   * Method 1: 20 − 5 = → 15; × 1000 = → 15,000; claim late → capped at ₹10,000.
   * Method 2: 15,000 − 10,000 = 5,000 > 0, so the cap binds: ₹10,000. Both methods match.
* Traps: 12 × 1000 = ₹12,000 (counting from day 1, not beyond day 5); ₹10,000 cap applied to a claim made in time (the cap is only for claims lodged after 15 days).
Homework Sum · FEMA s. 13(1) maximum penalty (N108)
* Data: a quantifiable contravention of ₹25,00,000 (illustrative) continues for 6 more days. Maximum penalty? [F12]
* Method 1 (key presses): 2500000 × 3 = → 7,500,000; 6 × 5000 = → 30,000; 7500000 + 30000 = → ₹75,30,000
* Method 2 (in lakh): 25 × 3 = 75 lakh; 6 × 0.05 = 0.3 lakh; 75 + 0.3 = 75.3 lakh = ₹75,30,000. Both methods match.
* Trap: ₹2 lakh + ₹30,000 = ₹2,30,000 (the ₹2 lakh limb applies only when the sum is not quantifiable).
Practice Numericals (Practice Q7 & Q8)
* Practice Q7 (Compounding 300% Statutory Cap): Contravention sum = ₹85,00,000 (₹85 lakh). Maximum compounding ceiling under RBI MD 04/2025-26 Para 5.4.II.(i) [F16]:
   * Method 1: 8500000 × 300 % = → ₹2,55,00,000 (₹2.55 crore).
   * Method 2: 85 × 3 = ₹255 lakh (= ₹2,55,00,000). Both methods match.
* Practice Q8 (Compounding Application Fee with 18% GST): Application fee ₹10,000 + 18% GST [F14]:
   * Method 1: 10000 × 18 % = 1800; 10000 + 1800 = → ₹11,800.
   * Method 2: 10000 × 1.18 = → ₹11,800. Both methods match.