# C04 · Numericals (c2, 2026-12-06)
All bank names, amounts, rates, and dates are illustrative. Every calculation is verified two independent ways in Python Decimal and designed for the IIBF basic 8-function calculator (+ − × ÷ % √, 12 digits, no scientific keys). Rates rounded to 4 decimals where applicable; rupee amounts to 2 decimals.
Governing rules as at 31 Dec 2026 (MPC 4 Dec 2026 and RBI/2026-27/310, /324 applied, c2): CRR = 3.00% [F18], Daily minimum CRR = 90% of required CRR (w.e.f. 1 Dec 2026; 99% only 16 Oct–30 Nov 2026) and fortnight average ≥ 100% [F20], SLR = 18.00% [F22], Bank Rate = 6.25% [F35], Penal interest = 9.25% p.a. (Bank Rate + 3%, Day 1) and 11.25% p.a. (Bank Rate + 5%, continuing days) [F30, F32], LTB exemption = Min(EC, LB) [F14].
Warm-up · C03 homework: 146-day CD, ₹10 lakh, 7.50 % (N003–N004a)
* Method 1: 7.5 × 146 ÷ 36500 + 1 = 1.03; 100 ÷ 1.03 = 97.0874 per ₹100; × 10000 = ₹9,70,874 (exact ₹9,70,873.79).
* Method 2: 0.075 × 146 + 365 = 375.95; 36500 ÷ 375.95 = 97.0874 (exact match).
Sum 1 (Ch 1 & Ch 4 Case Q1) · Adjusted NDTL with Exclusions, Inter-Bank Netting & LTB Exemption (N022–N028, N087–N089)
* Data (Deccan Commercial Bank, illustrative, as on 30 November 2026 — governing fortnight 16–31 December 2026): Demand liabilities (others) ₹12,000 cr [F2]; Time liabilities (others) ₹28,000 cr, incl. LB ₹2,500 cr [F3]; ODTL ₹2,000 cr [F5]. Excluded traps: Capital & reserves ₹4,500 cr [F8], NABARD refinance ₹800 cr [F8], Net income-tax provision ₹200 cr [F9], DICGC pending claim ₹50 cr [F9]. Inter-bank: Liabilities ₹1,500 cr, Assets ₹2,200 cr [F7]. LTB: Outstanding LB = ₹2,500 cr, Eligible Credit EC = ₹2,000 cr [F13, F14].
* Method 1: Liabilities to others 12000 + 28000 + 2000 = ₹42,000 cr; Net inter-bank 1500 − 2200 = −700 → floored at ₹0 [F7]; LTB exemption Min(2000, 2500) = ₹2,000 cr [F14]; Adjusted NDTL: 42000 − 2000 = → ₹40,000.00 crore.
* Method 2: Demand + time liabilities (time incl. LB) 12000 + 28000 = 40000; 40000 + 2000 − 2000 = → ₹40,000.00 crore (exact match). Wrong answers to flag: ₹38,000 cr if Min(EC, LB) is deducted twice, or ₹40,500 cr if LB is added again on top of time liabilities that already hold it.
* Common wrong answer: Subtracting ₹700 cr excess inter-bank assets (₹39,300 cr), or deducting ₹2,500 cr instead of Min(EC, LB).
Sum 2 (Ch 2) · Required CRR, Daily Minimum CRR (90%), and Shortfall Penal Interest (N048–N055)
* Step A · Required CRR (3.00%): Method 1 40000 × 3 % = ₹1,200.00 crore; Method 2 40000 × 0.03 = ₹1,200.00 crore [F18].
* Step B · Daily Minimum CRR (90%): Method 1 1200 × 90 % = ₹1,080.00 crore; Method 2 1200 − (1200 × 10 %) = 1200 − 120 = ₹1,080.00 crore [F20]. (Dated trap: 99% of 16 Oct–30 Nov 2026 = ₹1,188 crore.)
* Step C · Day 1 Shortfall Penalty: Closing RBI balance ₹1,040 cr → Shortfall = 1080 − 1040 = ₹40 cr (₹40,00,00,000). Rate = 6.25% + 3% = 9.25% p.a. [F30, F35]. Method 1: 400000000 × 9.25 % ÷ 365 = ₹1,01,369.86. Method 2: 40 × 0.0925 = ₹3.70 cr/yr = 37000000 ÷ 365 = ₹1,01,369.86 (exact match).
* Step D · Day 2 Continuing Shortfall (Your Turn, H: 15 s): Same ₹40 cr shortfall continues on Day 2 → Rate jumps to 6.25% + 5% = 11.25% p.a. [F30]. Method 1: 400000000 × 11.25 % ÷ 365 = ₹1,23,287.67. Method 2: 40 × 0.1125 = ₹4.50 cr/yr = 45000000 ÷ 365 = ₹1,23,287.67 (exact match).
Sum 3 (Ch 3) · Money Multiplier & CRR Cut Liquidity Injection (N081–N083)
* Part A · 100 bps CRR cut on ₹200 lakh crore NDTL: Method 1 20000000 × 1 % = ₹2,00,000.00 crore (₹2.00 lakh crore); Method 2 800000 − 600000 = ₹2,00,000.00 crore [F37].
* Part B · Money Multiplier (M0 = ₹50 lakh cr, M3 = ₹275 lakh cr): Method 1 275 ÷ 50 = 5.50; Method 2 reverse check 50 × 5.50 = 275 [F37].
Ch 4 Case Study · Deccan Commercial Bank — 5 Linked Questions (N087–N096)
* Q1 (Adjusted NDTL): ₹40,000.00 crore [F1, F7–F9, F14].
* Q2 (Required CRR & 90% Daily Floor): CRR 3% = ₹1,200.00 crore; 90% floor = ₹1,080.00 crore (branch cash ₹150 cr excluded) [F18, F20].
* Q3 (Required SLR & Surplus): Required SLR (18%): 40000 × 18 % = ₹7,200.00 crore [F22]. Eligible SLR held: Branch cash ₹150 cr + Excess CRR ₹30 cr + SDF ₹120 cr + Bullion/gold at market ₹200 cr + Unencumbered G-secs/T-Bills ₹6,900 cr = ₹7,400.00 crore (excluding ₹400 cr encumbered G-secs & ₹300 cr dev-bank bonds) [F23–F27]. Surplus = 7400 − 7200 = ₹200.00 crore (Method 2: 7400 ÷ 40000 = 18.50%; 0.50% × 40000 = ₹200.00 cr).
* Q4 (Cost of SLR Non-Deployment): Excess ₹200 cr earns 6.80% vs 9.80% advances. Method 1: (9.80 − 6.80) = 3%; 200 × 3 % = ₹6.00 crore/year. Method 2: (200 × 9.8 %) − (200 × 6.8 %) = 19.60 − 13.60 = ₹6.00 crore/year.
* Q5 (Day 5 CRR Shortfall Penalty): RBI balance ₹1,050 cr → Shortfall = 1080 − 1050 = ₹30 cr (₹30,00,00,000). Method 1: 300000000 × 9.25 % ÷ 365 = ₹76,027.40. Method 2: 27750000 ÷ 365 = ₹76,027.40 [F30].
Homework Sum (N104) & Practice Sum (Practice Q8)
* Homework (NDTL ₹50,000 cr): CRR (3%) = ₹1,500.00 cr; Daily min (90%) = ₹1,350.00 cr; SLR (18%) = ₹9,000.00 cr.
* Practice Q8 (2-day ₹20 cr daily CRR shortfall @ Bank Rate 6.25%): Day 1 (9.25%) = 200000000 × 9.25 % ÷ 365 = ₹50,684.93; Day 2 (11.25%) = 200000000 × 11.25 % ÷ 365 = ₹61,643.84; Total = ₹1,12,328.77 (Method 2: 200000000 × 20.5 % ÷ 365 = ₹1,12,328.77).