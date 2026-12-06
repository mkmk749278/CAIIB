# C04b · Numericals (c3, 2026-12-06)
All names, amounts, rates, and dates are illustrative. Every calculation uses only the IIBF basic 8-function calculator (+ − × ÷ % √ Tax+ Tax−, 12 digits, no scientific keys) and is solved two independent ways with matching results. Rates shown to 4 decimals where applicable; rupee amounts to 2 decimals.
Warm-up · C04 homework (N002–N004a)
* NDTL ₹50,000 cr → CRR 50000 × 3 % = ₹1,500 cr; 90 % daily floor 1500 × 90 % = ₹1,350 cr (check 1500 − 150); SLR 50000 × 18 % = ₹9,000 cr (check 50000 ÷ 100 × 18).

Sum 1 · DvP-III Net Settlement on NDS-OM via CCIL (Chapter 3, Worked Example)
Scenario (illustrative): On a single settlement day on NDS-OM, South Bank buys ₹300 crore (face value) of the 10-year G-sec at par (₹300.00 crore) in the morning, and sells ₹180 crore (face value) of the same 10-year G-sec at ₹101.00 per ₹100 face value in the afternoon. Both trades settle on DvP-III (net securities, net funds) through CCIL [F23].


Find:


1. Net securities delivered or received by South Bank.
2. Net funds paid or received by South Bank.
Method 1 (Leg-by-leg gross then net)
* Securities leg: Buy face value = ₹300.00 crore; Sell face value = ₹180.00 crore. Keys: 300 − 180 = → ₹120.00 crore (net securities received by South Bank).
* Funds leg:
   * Morning outflow (buy at ₹100.00): 300 × 100 ÷ 100 = → ₹300.00 crore payable.
   * Afternoon inflow (sell at ₹101.00): 180 × 101 ÷ 100 = → ₹181.80 crore receivable.
   * Net funds: 300 − 181.8 = → ₹118.20 crore (net funds paid by South Bank).
Method 2 (Price-difference decomposition check)
* South Bank's net purchase of ₹120 crore at par costs ₹120.00 crore.
* On the matched ₹180 crore bought at ₹100 and sold at ₹101, South Bank earns a ₹1.00 gain per ₹100 face value: 180 × 1 ÷ 100 = → ₹1.80 crore net trading inflow.
* Net cash outflow = 120 − 1.8 = → ₹118.20 crore payable.
* Check: Method 1 (₹118.20 crore) = Method 2 (₹118.20 crore). Exact match.


Commonest wrong answer (trap): Paying ₹300.00 crore gross and waiting for ₹181.80 crore (that would be DvP-I gross-gross, not DvP-III net-net).
Sum 2 · RTGS Delayed-Return Compensation (Chapter 1, Your Turn)
Scenario (illustrative): A corporate customer sends ₹50,00,000 via RTGS. The beneficiary account is closed, and the receiving bank delays returning the funds by 2 days beyond the permitted 1-hour / EOD return window. The RBI Repo Rate is 6.00% (MPC 4 Dec 2026). Under RBI RTGS rules, compensation is paid automatically at Repo Rate + 2% [F6].


Find: The compensation payable to the originating customer (using a 365-day year).
Method 1 (Direct rate multiplication)
* Applicable compensation rate = 6 + 2 = 8.00% p.a. (0.0800).
* Annual interest on ₹50,00,000: 5000000 × 8 % = → ₹4,00,000.00.
* For 2 days: 400000 × 2 ÷ 365 = → ₹2,191.78 (2191.7808...).
Method 2 (Per-day rate factor first)
* Daily factor: 8 ÷ 365 = 0.0219178082 % per day.
* For 2 days: 0.0219178082 × 2 = 0.0438356164 %.
* Apply to principal: 5000000 × 0.0438356164 ÷ 100 = → ₹2,191.78 (2191.7808...).
* Check: Method 1 (₹2,191.78) = Method 2 (₹2,191.78). Exact match. Dated trap: at October's repo 5.50 % the answer was ₹2,054.79.



Commonest wrong answer (trap): Using Bank Rate + 3% (that is CRR penal interest from last class, not RTGS delay compensation, which is Repo Rate + 2%).