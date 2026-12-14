# B06 · Numericals (c1, 2026-11-26)
All names, amounts, rates, and dates are illustrative. Checked by check_b06.py (two independent ways: Python Decimal and 12-digit basic 8-function calculator key presses + − × ÷ % √); all answers match to 4 decimals. Rules as at 31 December 2026 (B06_fact_sheet.md, rows cited as [F#]).
Warm-up · Previous class homework check (N002–N003)
* Data: Minimum CET1 = 5.5%, CCB = 2.5%, Minimum Total Capital = 9.0% [F1].
* Method 1 (Calculator key presses):
   * CET1 + CCB: 5.5 + 2.5 = → 8.0%
   * Total Capital + CCB: 9 + 2.5 = → 11.5%
* Method 2 (Independent check): 11.5 − 8.0 = 3.5% (equals max AT1 1.5% + max Tier 2 2.0%). Both match.
Sum 1 · Opening corporate customer: loan + trade LC + financial guarantee (Full worked, N079–N084)
* Data: Kaveri Cables (illustrative), domestic corporate rated A (risk weight 50% [F12]).
   1. Drawn term loan: ₹100 crore (on-balance sheet).
   2. Short-term self-liquidating documentary trade LC: ₹50 crore (CCF 20% [F30]).
   3. Financial guarantee for a credit facility: ₹40 crore (CCF 100% [F28]).
* Method 1 (Calculator key presses — item by item):
   * Term loan RWA: 100 × 50 % = → ₹50.00 crore
   * Trade LC CEA then RWA: 50 × 20 % = 10 × 50 % = → ₹5.00 crore
   * Financial guarantee CEA then RWA: 40 × 100 % = 40 × 50 % = → ₹20.00 crore
   * Total Credit RWA: 50 + 5 + 20 = → ₹75.00 crore
   * Minimum Pillar 1 capital (9% [F1]): 75 × 9 % = → ₹6.75 crore
   * Capital with CCB (11.5% [F1]): 75 × 11.5 % = → ₹8.625 crore (₹8.63 crore rounded to 2 decimals)
* Method 2 (Independent check — aggregate credit equivalent first):
   * Total exposure / CEA = 100 + (50 × 0.20) + (40 × 1.00) = 100 + 10 + 40 = ₹150.00 crore.
   * Since all three are on the same A-rated borrower (50% RW): 150 × 50 % = ₹75.00 crore.
   * Capital at 9%: 75 × 0.09 = ₹6.75 crore; at 11.5%: 75 × 0.115 = ₹8.625 crore. Both match.
* Commonest wrong answer: Applying 50% RW directly to the ₹50 crore LC without the 20% CCF (50 × 50 % = ₹25 crore), giving ₹95 crore RWA instead of ₹75 crore.
Sum 2 · Individual housing loan by LTV (Faded, N085–N087)
* Data: Individual housing loan sanctioned in 2025 (post-7 June 2017 table [F18]):
   * Part A: Loan amount ₹45 lakh, realisable property value ₹60 lakh.
   * Part B (twist): Loan amount ₹80 lakh, realisable property value ₹110 lakh.
* Method 1 (Calculator key presses):
   * Part A LTV: 45 ÷ 60 × 100 = → 75.00% (slab: above ₹30 lakh up to ₹75 lakh, LTV ≤ 80% → 35% RW [F18]).
   * Part A Credit RWA: 45 × 35 % = → ₹15.75 lakh.
   * Part B LTV: 80 ÷ 110 × 100 = → 72.7273% (slab: above ₹75 lakh, LTV ≤ 75% → 50% RW [F18]).
   * Part B Credit RWA: 80 × 50 % = → ₹40.00 lakh.
* Method 2 (Independent check — decimal multipliers):
   * Part A: 45 / 60 = 0.75 ≤ 0.80; 45 × 0.35 = 15.75 lakh.
   * Part B: 80 / 110 = 0.7273 ≤ 0.75; 80 × 0.50 = 40.00 lakh. Both match.
Sum 3 · CRM Comprehensive Approach with two collaterals and all three haircuts (Full + Your turn, N088–N093)
* Data: Repo-style securities lending transaction with a BBB-rated domestic corporate (RW 100% [F12]), assuming 10-business-day standard supervisory haircuts [F41, F43]:
   * Exposure E: ₹100 crore of 3-year GoI securities lent (He = 2% for GoI >1 to ≤5 yrs [F43]).
   * Collateral 1 (C1): ₹40 crore INR cash deposit with the bank (Hc1 = 0%, Hfx1 = 0% [F43]).
   * Collateral 2 (C2): ₹50 crore equivalent of USD-denominated 4-year AAA foreign corporate bonds (Hc2 = 4% [F43], Hfx2 = 8% currency mismatch [F41]).
* Method 1 (Calculator key presses — adjust exposure and each collateral separately):
   * Adjusted exposure E × (1 + He): 100 × 1.02 = → ₹102.00 crore
   * Adjusted Collateral 1: 40 × 1 = → ₹40.00 crore
   * Collateral 2 combined haircut: 4 + 8 = 12% → factor 1 − 0.12 = 0.88
   * Adjusted Collateral 2: 50 × 0.88 = → ₹44.00 crore
   * Total adjusted collateral: 40 + 44 = → ₹84.00 crore
   * Net exposure E*: 102 − 84 = → ₹18.00 crore (since 18 > 0)
   * Credit RWA: 18 × 100 % = → ₹18.00 crore
* Method 2 (Independent check — basket weighted-average haircut [F44]):
   * Total raw collateral C = 40 + 50 = ₹90 crore.
   * Weights: a1 = 40 / 90 = 0.4444, a2 = 50 / 90 = 0.5556.
   * Basket haircut H = (40/90 × 0%) + (50/90 × 12%) = 6.6667%.
   * Adjusted basket collateral: 90 × (1 − 6/90) = 90 − 6 = ₹84.00 crore.
   * E* = 102 − 84 = ₹18.00 crore; RWA = 18 × 1.00 = ₹18.00 crore. Both match.
* Commonest wrong answer: Forgetting Hfx = 8% (50 × 0.96 = ₹48 crore, giving E* = ₹14 crore), or forgetting He = 2% (100 − 84 = ₹16 crore).
Sum 4 · Small bank book with 2025–2026 rules (Your turn, N094–N097)
* Data: Four exposures in a commercial bank's book as on 31 December 2026:
   1. ₹50 crore term loan to an AA-rated NBFC (post-1 Apr 2025 reversal [F15]: 30% RW, no +25 pp add-on).
   2. ₹20 crore regulatory-retail MSME loan (75% RW [F16]) fully guaranteed under ECLGS 5.0 (16 Jun 2026 [F7]: 0% RW on 75% of guaranteed portion; remaining 25% at 75% RW).
   3. ₹100 crore own-account trade exposure as clearing member to a QCCP (2% RW [F36]).
   4. ₹10 crore CME portion of an IPC issued to a clearing corporation (100% CCF, 125% RW [F35]).
* Method 1 (Calculator key presses):
   * AA NBFC: 50 × 30 % = → ₹15.00 crore
   * ECLGS 5.0 MSME: 20 × 75 % = 15 (at 0% = 0); remaining 20 − 15 = 5; 5 × 75 % = → ₹3.75 crore
   * QCCP trade exposure: 100 × 2 % = → ₹2.00 crore
   * IPC (CME portion): 10 × 100 % = 10 × 125 % = → ₹12.50 crore
   * Total Credit RWA: 15 + 3.75 + 2 + 12.50 = → ₹33.25 crore
* Method 2 (Independent check — direct decimal expressions):
   * (50 × 0.30) + (20 × 0.25 × 0.75) + (100 × 0.02) + (10 × 1.00 × 1.25) = 15.00 + 3.75 + 2.00 + 12.50 = ₹33.25 crore. Both match.
Homework sum (Close, N107)
* Data: Domestic corporate rated BBB (100% RW [F12]), ₹60 crore performance guarantee (CCF 50% [F29]) + ₹40 crore drawn loan backed by ₹20 crore INR fixed deposit with the bank (He = 0%, Hc = 0%, Hfx = 0% [F42, F43]).
* Method 1 (Calculator key presses):
   * Performance guarantee: 60 × 50 % = 30 × 100 % = ₹30.00 crore
   * Loan net of FD: 40 − 20 = 20 × 100 % = ₹20.00 crore
   * Total Credit RWA: 30 + 20 = ₹50.00 crore
* Method 2 (Independent check): CEA_pg = 30, E*_loan = 20, total (30 + 20) × 1.00 = ₹50.00 crore. Both match.