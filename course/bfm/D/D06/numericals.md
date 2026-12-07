# D06 · Numericals (c2, 2026-12-07)
All bank names, amounts and spreads are illustrative (South Bank, Coastal Bank, Mrs. Nalini, Shanthi Textiles); the repo figures are real (MPC 4 Dec 2026: 5.50 % → 6.00 %, fact sheet F31). Every sum is solved two independent ways, and both match. Keys are for the IIBF-allowed basic calculator (8 functions: + − × ÷ % √ Tax+ Tax−, 12 digits). "1.85 × 10000 × 2 %" means key 1.85, ×, 10000, ×, 2, % : the % key completes the multiplication; do not press = after it (on some models = repeats the operation). 1 basis point = 0.01 %, so 200 bps = 2 %. Fact rows: research/bfm/facts/D5.2_D06.md.

## Rules used
* MDG = MDA − W × MDL, W = RSL ÷ RSA (W can be above one) [F5, F34].
* Change in equity ΔE = −MDG × RSA × Δi (Δi signed; rise +, fall −) [F6]. The calculator has no sign memory: key the size, then fix the sign: the formula's minus × sign of MDG × sign of Δi [F37].
* MDOE = MDG × leverage, leverage = RSA ÷ net worth; % change in MVE = −MDOE × Δi [F7].
* MCLR = MCF + negative carry on CRR + operating costs + tenor premium; MCF = 0.92 × cost of borrowings + 0.08 × return on net worth; negative carry = CRR × MCF ÷ (1 − CRR) [F16–F19].
* EBLR loan rate = external benchmark + spread, reset at least once in three months [F24, F25].

## Warm-up · D05 homework (N002–N005)
* Data: RSA ₹3,200 crore, RSL ₹4,000 crore, rates fall 1 % (D05 fact sheet F20).
* Method 1 (keys): 3200 − 4000 = → −800; 800 × 1 % → 8; signs (−)(−) = + → ΔNII +₹8 crore
* Method 2: interest earned falls 3200 × 1 % = 32; interest paid falls 4000 × 1 % = 40; NII change = −32 + 40 = +8
* Match: gap −₹800 crore; NII **+₹8.00 crore**.

## Sum 1 (worked in full) · South Bank's MDG (N025–N029) [F5]
* Data: RSA ₹10,000 crore, MDA 3.20 years; RSL ₹9,000 crore, MDL 1.50 years; net worth ₹1,000 crore.
* Method 1 (keys): 9000 ÷ 10000 × 1.5 = → 1.35; 3.2 − 1.35 = → 1.85
* Method 2 (rupee durations): 3.20 × 10000 = 32,000; 1.50 × 9000 = 13,500; (32000 − 13500) ÷ 10000 = → 1.85
* Match: **MDG 1.85 years**. Trap: 3.20 − 1.50 = 1.70 (W dropped).

## Sum 2 (your turn) · Coastal Bank's MDG (N030–N032) [F5]
* Data: RSA ₹8,000 crore, MDA 2.80; RSL ₹7,200 crore, MDL 1.20.
* Method 1 (keys): 7200 ÷ 8000 × 1.2 = → 1.08; 2.8 − 1.08 = → 1.72
* Method 2: (2.8 × 8000 − 1.2 × 7200) ÷ 8000 = (22400 − 8640) ÷ 8000 = 13760 ÷ 8000 = → 1.72
* Match: **1.72 years**. Trap: 2.80 − 1.20 = 1.60.

## W above one (N032a) [F34]
* RSL ₹11,000 crore, RSA ₹10,000 crore: 11000 ÷ 10000 = → 1.1. Check: 1 + 1000 ÷ 10000 = 1.1. With MDA 3.2, MDL 1.5: 3.2 − 1.1 × 1.5 = 3.2 − 1.65 = 1.55 (Method 2: (32000 − 16500) ÷ 10000 = 1.55). Formula unchanged.

## Sum 3 · Change in equity, +200 bps, South Bank (N040a–N046) [F6, F7, F10]
* Data: MDG 1.85, RSA ₹10,000 crore, net worth ₹1,000 crore, Δi +2 %.
* Method 1 (ΔE formula, keys): 1.85 × 10000 × 2 % → 370; sign −(+)(+) = − → **ΔE −₹370 crore**; 370 ÷ 1000 × 100 = → 37 → MVE −37 %
* Method 2 (MDOE): leverage 10000 ÷ 1000 = 10; MDOE 1.85 × 10 = 18.5; 18.5 × 2 = 37 % ; 1000 × 37 % → 370
* Match: −₹370 crore, −37 % (> 20 %: outlier on the banking book [F10]).

## Sum 4 · December's real +50 bps (N046a) [F6, F31]
* Method 1 (keys): 1.85 × 10000 × 0.5 % → 92.5 → ΔE −₹92.50 crore
* Method 2: MDOE 18.5 × 0.5 = 9.25 % of 1,000 = 92.5
* Match: **−₹92.50 crore (−9.25 %)**.

## Signs (N046b, N051–N053, N088–N089) [F37]
* +MDG, rates ↑: −(+)(+) = − → MVE falls. +MDG, rates ↓: −(+)(−) = + → rises.
* −MDG, rates ↑: −(−)(+) = + → rises (Coastal "say" case). Example: MDG −0.5, RSA 8,000, +1 %: 0.5 × 8000 × 1 % → 40 → +₹40 crore; check: −(−0.5) × 8000 × 0.01 = +40.
* MDG 0: ΔE ≈ 0.

## Sum 5 · EBLR reset after the hike, Mrs. Nalini (N078–N080) [F24, F25, F31]
* Data: repo 5.50 % → 6.00 % (MPC 4 Dec 2026); spread 2.65 % (illustrative).
* Method 1 (keys): 6 + 2.65 = → 8.65
* Method 2: old rate 5.5 + 2.65 = 8.15; 8.15 + 0.5 = → 8.65
* Match: **8.15 % → 8.65 %**, applied from her next reset, within three months.

## Sum 6 · One year MCLR, South Bank; Shanthi Textiles' rate (N081–N086) [F16–F19, F32]
* Data: cost of new borrowings 6.20 %; return on net worth 12 %; CRR 3 %; operating costs 0.55 %; one year tenor premium 0.30 %; spread 1.28 % (illustrative).
* MCF. Method 1: 0.92 × 6.2 = → 5.704; 0.08 × 12 = → 0.96; 5.704 + 0.96 = → 6.664. Method 2: (92 × 6.2 + 8 × 12) ÷ 100 = (570.4 + 96) ÷ 100 = → 6.664
* Negative carry. Method 1: 3 × 6.664 ÷ 97 = → 0.20610 (97 = 100 − 3). Method 2: 0.03 × 6.664 ÷ 0.97 = 0.19992 ÷ 0.97 = → 0.20610
* MCLR: 6.664 + 0.2061 + 0.55 + 0.3 = → 7.7201 → 7.72 %. Check: 6.664 + 1.0561 = 7.7201.
* Loan: 7.72 + 1.28 = → 9.00 %, set at the April reset; unchanged till the next April reset even if MCLR moves in January [F22].

## Homework (N096) · feeds D06b's warm-up [F5, F6]
* Data: RSA ₹5,000 crore, RSL ₹4,000 crore, MDA 3, MDL 1; rates +1 %.
* MDG. Method 1: 4000 ÷ 5000 × 1 = → 0.8; 3 − 0.8 = → 2.2. Method 2: (3 × 5000 − 1 × 4000) ÷ 5000 = 11000 ÷ 5000 = → 2.2
* ΔE. Method 1: 2.2 × 5000 × 1 % → 110 → −₹110 crore. Method 2: rupee durations 11000 × 1 % → 110 → −110
* Answer: **MDG 2.20 years; ΔE −₹110 crore** (trap without W: 3 − 1 = 2.0 → −₹100 crore).

## Practice A1 · Macaulay to modified (practice.md A1) [F3, F5, F6]
* Data: RSA ₹5,000 crore (Macaulay 3.24), RSL ₹4,500 crore (Macaulay 1.62), y = 8 %, Δi +1 %.
* Method 1: MDA 3.24 ÷ 1.08 = 3.00; MDL 1.62 ÷ 1.08 = 1.50; W 4500 ÷ 5000 = 0.9; MDG 3 − 0.9 × 1.5 = 1.65; ΔE 1.65 × 5000 × 1 % → 82.5 → −₹82.50 crore
* Method 2: Macaulay gap 3.24 − 0.9 × 1.62 = 1.782; ÷ 1.08 = 1.65; same ΔE
* Match: **MDG 1.65; ΔE −₹82.50 crore**.

## Practice A2 · MCLR build: as Sum 6 with cost of borrowings 7.00 %, return on net worth 14 %, CRR 3 %, operating costs 0.50 %, tenor premium 0.25 %
* MCF: 0.92 × 7 = 6.44; 0.08 × 14 = 1.12; 6.44 + 1.12 = 7.56. Check (92 × 7 + 8 × 14) ÷ 100 = (644 + 112) ÷ 100 = 7.56
* Negative carry: 3 × 7.56 ÷ 97 = 22.68 ÷ 97 = 0.23381. Check 0.03 × 7.56 ÷ 0.97 = 0.2268 ÷ 0.97 = 0.23381
* MCLR: 7.56 + 0.2338 + 0.5 + 0.25 = 8.5438 → 8.54 %
