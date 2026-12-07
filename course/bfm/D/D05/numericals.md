# D05 · Numericals (c2, 2026-12-07)
All names, amounts and rates are illustrative (South Bank and Coastal Bank, ten thousand crore each). Every sum is solved two independent ways, and both match. Keys are for the IIBF-allowed basic calculator (8 functions: + − × ÷ % √ Tax+ Tax−, 12 digits); "600 × 0.75 %" means key 600, ×, 0.75, % (the % key completes the multiplication). 1 basis point (bp) = 0.01 %, so 75 bps = 0.75 % and 100 bps = 1 %. Fact rows: research/bfm/facts/D5.1-D5.2_D05.md.

## Rules used
* Repricing gap = RSA − RSL, counting only what reprices inside the period; cash, fixed assets, current deposits, capital and reserves are non-sensitive and stay out [F15, F17].
* Change in NII = gap × change in rate (both signed). The calculator has no sign memory: work the size with the keys, then fix the sign: (+)(+) = +, (+)(−) = −, (−)(+) = −, (−)(−) = + [F20].
* NII = interest earned (after reversing unrealised interest on loans that turned NPA) − interest paid [F22, F25].
* NIM = NII ÷ average total assets × 100, average total assets = (opening + closing) ÷ 2 (RBI statistics) [F23]. Use average earning assets only if the question names them or gives only them; that base is smaller, so NIM comes out higher [F24, F36].

## Warm-up · D04 homework: NARCL's 15 / 85 (N002–N004)
* Data: NARCL buys a pool of bad loans for ₹600 crore; 15 % in cash, 85 % in security receipts guaranteed by the Government (D04 fact sheet F33).
* Method 1 (keys): 600 × 15 % = → 90; 600 − 90 = → 510
* Method 2: 600 × 85 % = → 510; 90 + 510 = 600 ✓
* Match: ₹90 crore cash · ₹510 crore security receipts (paid as recoveries come in).

## Sum 1 (worked in full) · Cumulative gap up to one year, South Bank (N048–N056)
* Data: assets: floating loans resetting in 3 months ₹4,200 cr; 6-month Treasury Bills ₹1,100 cr; call money lent ₹500 cr; cash ₹300 cr and fixed assets ₹400 cr (non-sensitive). Liabilities: one-year term deposits ₹3,600 cr; 6-month floating borrowings ₹900 cr; rate-moving part of savings deposits (per the bank's behavioural study) ₹700 cr; current deposits ₹600 cr and capital ₹800 cr (non-sensitive).
* Method 1 (totals): 4200 + 1100 + 500 = → 5800 (RSA); 3600 + 900 + 700 = → 5200 (RSL); 5800 − 5200 = → 600
* Method 2 (pairs): 4200 − 3600 = 600; 1100 − 900 = 200; 500 − 700 = −200; 600 + 200 − 200 = 600
* Match: gap +₹600 crore, asset-sensitive.
* Common wrong answers: current deposits in RSL: 5800 − 5800 = 0 (looks "matched"); cash in RSA: 6100 − 5200 = +₹900 crore.

## Bucket placement · next reset decides (N061–N062a)
* A 5-year floating loan, next reset in 5 months → over 3 to 6 months. Next reset in 2 months → 29 days to 3 months. (Earlier of residual maturity and next repricing [F13, F39].)
* Check: the maturity (5 years) is later than either reset, so the reset date decides both times.

## Sum 2A (faded) · Positive gap, rates up 75 bps, South Bank (N070–N073)
* Data: gap +₹600 crore; change in rate +0.75 %.
* Method 1 (keys): 600 × 0.75 % = → 4.5; (+)(+) → +4.5
* Method 2: 75 ÷ 10000 = 0.0075; 600 × 0.0075 = → 4.5
* Match: NII rises ₹4.50 crore (₹4 crore 50 lakh).

## Sum 2B (your turn, 15 s) · Negative gap, rates up 50 bps, Coastal Bank (N074–N077)
* Data: RSA ₹4,100 cr; RSL ₹4,900 cr; change in rate +0.50 %.
* Method 1 (keys): 4100 − 4900 = → −800; 800 × 0.5 % = → 4; (−)(+) → −4
* Method 2 (each side): 4100 × 0.5 % = 20.5 more earned; 4900 × 0.5 % = 24.5 more paid; 20.5 − 24.5 = −4
* Match: NII falls ₹4.00 crore.
* Common wrong answers: +₹4 crore (sign dropped); ₹400 crore (keyed 800 × 50 % instead of 0.5 %).

## Sum 3 (worked in full) · NII and NIM with an NPA reversal, South Bank (N082–N091)
* Data: advances ₹6,000 cr at 9.5 %; investments ₹2,500 cr at 7.2 %; non-earning assets (cash, buildings) ₹1,500 cr; average total assets ₹10,000 cr (given as the year's average); earning assets ₹8,500 cr. Unrealised interest reversed on a loan that turned NPA: ₹30 cr [F25]. Deposits ₹7,500 cr at 5.4 %; borrowings ₹1,000 cr at 6.5 %.
* Method 1 (keys): 6000 × 9.5 % = → 570; 2500 × 7.2 % = → 180; 570 + 180 = → 750; 750 − 30 = → 720; 7500 × 5.4 % = → 405; 1000 × 6.5 % = → 65; 405 + 65 = → 470; 720 − 470 = → 250; 250 ÷ 10000 × 100 = → 2.5
* Method 2 (ratios): 720 ÷ 10000 × 100 = 7.2 (earned as % of assets); 470 ÷ 10000 × 100 = 4.7 (paid as % of assets); 7.2 − 4.7 = 2.5
* Match: NII ₹250 crore; NIM 2.50 %.
* Traps: no reversal: 750 − 470 = 280; 280 ÷ 10000 × 100 = 2.80 % ✗. Earning assets: 250 ÷ 8500 × 100 = 2.9411… → 2.94 % ✗.

## Quick question · Positive gap, rates down 25 bps (N093–N094)
* Method 1 (keys): 1000 × 0.25 % = → 2.5; (+)(−) → −2.5
* Method 2: 1000 × 0.0025 = 2.5, sign minus
* Match: NII falls ₹2.50 crore (₹2 crore 50 lakh).

## Basis-risk sum (N102a–N102f; review_c1 M3; own numbers) [F38]
* Data: RSA ₹500 cr; RSL ₹600 cr; rates "fall 1 %", but loan (asset) rates fall 1.00 % and deposit (liability) rates fall only 0.50 %.
* Gap view (assumes equal moves): 500 − 600 = → −100; 100 × 1 % = → 1; (−)(−) → +1: gap predicts NII up ₹1 crore.
* Method 1 (each side, keys): 500 × 1 % = → 5 (interest earned falls 5); 600 × 0.5 % = → 3 (interest paid falls 3); 5 − 3 = → 2: NII falls ₹2 crore.
* Method 2 (signed change): change in earned = −5; change in paid = −3; change in NII = (−5) − (−3) = −2
* Match: NII falls ₹2.00 crore, where the gap said +₹1 crore. Same gap, unequal moves: basis risk.

## Homework (N124; answer at D06's warm-up)
* Data: RSA ₹3,200 cr; RSL ₹4,000 cr; rates fall 1 % (100 bps).
* Method 1 (keys): 3200 − 4000 = → −800; 800 × 1 % = → 8; (−)(−) → +8
* Method 2 (each side): 3200 × 1 % = 32 less earned; 4000 × 1 % = 40 less paid; −32 − (−40) = +8
* Match: gap −₹800 crore; NII rises ₹8.00 crore (a negative gap gains when rates fall).

## Practice checks (practice.md)
* A1: gap +₹1,200 cr, rates −40 bps. Method 1: 1200 × 0.4 % = → 4.8; (+)(−) → −4.8. Method 2: 1200 × 0.004 = 4.8. NII falls ₹4.80 crore.
* A2: opening total assets ₹11,500 cr, closing ₹12,500 cr; interest earned ₹1,020 cr; unrealised NPA interest ₹45 cr; interest paid ₹675 cr. Method 1: 11500 + 12500 = 24000; 24000 ÷ 2 = 12000; 1020 − 45 = 975; 975 − 675 = 300; 300 ÷ 12000 × 100 = 2.5. Method 2: 975 ÷ 12000 × 100 = 8.125; 675 ÷ 12000 × 100 = 5.625; 8.125 − 5.625 = 2.5. NIM 2.50 %.
* A3: 1–28 days RSA 1,450 / RSL 1,900; 29 days–3 months RSA 2,300 / RSL 1,650; cash 250 and current deposits 400 out. Method 1: 1450 − 1900 = −450; 2300 − 1650 = 650; −450 + 650 = 200. Method 2: 1450 + 2300 = 3750; 1900 + 1650 = 3550; 3750 − 3550 = 200. Cumulative gap +₹200 crore.
* A4 (basis): RSA ₹800 cr, RSL ₹700 cr (gap +100); rates "rise 1 %": loan rates +0.50 %, deposit rates +1.00 %. Gap view: 100 × 1 % = 1 → +₹1 cr. Method 1: 800 × 0.5 % = 4 (more earned); 700 × 1 % = 7 (more paid); 4 − 7 = −3. Method 2: (+4) − (+7) = −3. NII falls ₹3.00 crore, not +₹1 crore.
