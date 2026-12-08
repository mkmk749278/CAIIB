# C07 · Numericals (c6, 2026-12-08)
c6: line ids follow script c6. The vertical, horizontal and HTM sums moved to `course/bfm/C/C07b/numericals.md` with the capital and bucket chapters (C07 review_c6 L, C07b review_c2 M3). Sum 2's card is now ₹6,000 cr → ₹300 cr; Sum 3's VaR is ₹1 cr → ₹3.16 cr.
All names, amounts, rates, and dates are illustrative. Every sum works on the IIBF basic 8-function calculator (+ − × ÷ % √ Tax+ Tax−, 12 digits, no scientific keys) and is solved two independent ways. Rates rounded to 4 decimals where needed; rupees to 2 decimals.

## Sum 1 · Warm-up: C06 homework, BPV and loss (N015–N016a)
* Data: Bond value = ₹10 crore (₹10,00,00,000), Modified Duration (MD) = 4.5, yield rises by 10 bps (+0.10%).
* Method 1 (Direct percentage formula): ΔP = −Value × MD × Δy. Key presses: 100000000 × 4.5 × 0.1 % = → ₹4,50,000 (₹4.50 lakh fall).
* Method 2 (Via BPV / PV01): Price change for 1 bp (0.01%): 100000000 × 4.5 × 0.01 % = → ₹45,000 per bp. For 10 bps: 45000 × 10 = → ₹4,50,000 (₹4.50 lakh fall).
* Desk shortcut: BPV = ₹1,000 per crore × MD × crores = 1000 × 4.5 × 10 = ₹45,000 per bp.
* Check: Both methods match exactly (BPV ₹45,000; loss ₹4,50,000).

## Sum 1b · Ch 3: Stop-loss trigger in basis points (N063–N067b)
* Data: Meera's book ₹100 crore, MD 5, stop-loss ₹2 crore [F37].
* Method 1: BPV = 1000 × 5 × 100 = ₹5,00,000; trigger = 20000000 ÷ 500000 = 40 bps.
* Method 2: ₹2 crore = 2 % of ₹100 crore; 2 % ÷ MD 5 = 0.40 % = 40 bps. Both match.
* Wrong answer to flag: 4 bps (20000000 ÷ 5000000: BPV taken as ₹50,00,000, i.e. 1 bp keyed as 0.1 % instead of 0.01 %). Forgetting × 100 crore gives BPV ₹5,000 and an absurd 4,000 bps.

## Sum 1c · Ch 3: second stop-loss trigger (N068–N069)
* BPV ₹4,00,000 · stop-loss ₹1,00,00,000. Keys: 10000000 ÷ 400000 = 25 → **25 bps**. Check: 400000 × 25 = 10000000 ✓.

## Sum 2 · Ch 3: broker 5 % cap (card on N095) and homework (N155–N155a; answered in C07b's warm-up)
* Card: ₹6,000 crore brokered → 6000 × 5 % = **₹300 crore** per ordinary broker. Check: 6000 ÷ 20 = 300 ✓.
* Homework: ₹4,000 crore brokered → 4000 × 5 % = **₹200 crore**. Check: 4000 ÷ 20 = 200 ✓. Primary Dealers outside the cap [F11].

## Sum 2b · Ch 4: pre-settlement vs settlement loss, USD 1 m @ 85 (N101–N108; illustrative)
* Replacement cost at 86: 1000000 × 1 = **₹10,00,000**. Full principal: 1000000 × 85 = **₹8,50,00,000 (₹8.5 crore)**. Check: 85000000 ÷ 1000000 = 85 ✓.

## Sum 3 · Ch 5: 10-day VaR scaling (N142)
* Data: 1-day 99 % VaR = ₹1 crore; 10 days [F20].
* Method 1: 10 √ × 1 = → 3.16227766 → **about ₹3.16 crore**.
* Method 2: √(1 × 1 × 10) = √10 = 3.1623 → ₹3.16 crore. Both match. Wrong answer to flag: ₹10 crore (× 10).

## (Moved) The C07b homework (BPV ₹3 lakh, stop-loss ₹1.5 cr → 50 bps) is now in C07b's numericals.
## Sum 6 · (kept for reference) stop-loss trigger 50 bps
* Data: BPV ₹3,00,000; stop-loss ₹1.50 crore.
* Method 1: 15000000 ÷ 300000 = 50 bps.
* Method 2: 150 lakh ÷ 3 lakh = 50 bps. Both match.
* (Old homework, NOOPL / AGL for ₹2,000 cr capital, duplicated C01b and was dropped: 25 % → ₹500 cr; 6 × → ₹12,000 cr.)

## Sum 8 · Practice Q9: stop-loss trigger
* Data: book ₹60 crore, MD 4, stop-loss ₹96 lakh.
* Method 1: BPV = 1000 × 4 × 60 = ₹2,40,000; 9600000 ÷ 240000 = 40 bps.
* Method 2: 96 lakh ÷ 60 crore = 1.6 %; 1.6 % ÷ 4 = 0.40 % = 40 bps. Both match.
