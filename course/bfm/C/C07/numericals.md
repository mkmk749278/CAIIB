# C07 · Numericals (c11.2, 2026-12-08)
c11.2: line ids follow script c11.2. The vertical, horizontal and HTM sums live in `course/bfm/C/C07b/numericals.md` (and B07). The ₹1,000-per-crore shortcut is on screen only (N056 card).
All names, amounts, rates, and dates are illustrative. Every sum works on the IIBF basic 8-function calculator (+ − × ÷ % √ Tax+ Tax−, 12 digits, no scientific keys) and is solved two ways.

## Sum 1 · Warm-up: C06 homework, BPV and loss (N057–N061)
* Data: Bond value = ₹10 crore (₹10,00,00,000), Modified Duration (MD) = 4.5, yield rises by 10 bps (+0.10%).
* Method 1 (Direct percentage formula): ΔP = −Value × MD × Δy. Key presses: 100000000 × 4.5 × 0.1 % = → ₹4,50,000 (₹4.50 lakh fall).
* Method 2 (Via BPV / PV01): Price change for 1 bp (0.01%): 100000000 × 4.5 × 0.01 % = → ₹45,000 per bp. For 10 bps: 45000 × 10 = → ₹4,50,000 (₹4.50 lakh fall).
* Desk shortcut: BPV = ₹1,000 per crore × MD × crores = 1000 × 4.5 × 10 = ₹45,000 per bp.
* Check: Both methods match exactly (BPV ₹45,000; loss ₹4,50,000).

## Sum 1b · Ch 3: Stop-loss trigger in basis points (N052–N069)
* Data: Meera's book ₹100 crore, MD 5, stop-loss ₹2 crore [F37].
* Method 1: BPV = 1000 × 5 × 100 = ₹5,00,000; trigger = 20000000 ÷ 500000 = 40 bps.
* Method 2: ₹2 crore = 2 % of ₹100 crore; 2 % ÷ MD 5 = 0.40 % = 40 bps. Both match.
* Wrong answer to flag: 4 bps (20000000 ÷ 5000000: BPV taken as ₹50,00,000, i.e. 1 bp keyed as 0.1 % instead of 0.01 %). Forgetting × 100 crore gives BPV ₹5,000 and an absurd 4,000 bps.

## Sum 1c · Practice Q7: second stop-loss trigger
* BPV ₹4,00,000 · stop-loss ₹1,00,00,000. Keys: 10000000 ÷ 400000 = 25 → **25 bps**. Check: 400000 × 25 = 10000000 ✓.

## Sum 2 · Exam card two and homework: broker 5 % cap (N156; homework N200–N201, answered in C07b's warm-up N003–N004)
* Card (screen, N156): ₹6,000 crore brokered → 6000 × 5 % = **₹300 crore** per ordinary broker. Check: 6000 ÷ 20 = 300 ✓.
* Homework: ₹4,000 crore brokered → 4000 × 5 % = **₹200 crore**. Check: 4000 ÷ 20 = 200 ✓. Primary Dealers outside the cap [F11].

## Sum 1d · Ch 4: NOOPL and AGL for ₹1,000 crore total capital (N101–N102)
* Overnight: 1000 × 25 % = **₹250 crore**. Check: 1000 ÷ 4 = 250 ✓ [F8].
* Gaps: 1000 × 6 = **₹6,000 crore**. Check: 6000 ÷ 1000 = 6 ✓ [F9].

## Sum 2b · Ch 5: pre-settlement vs settlement loss, USD 1 m @ 85 (N115–N123; illustrative)
* Replacement cost at 86: 1000000 × 1 = **₹10,00,000**. Full principal: 1000000 × 85 = **₹8,50,00,000 (₹8.5 crore)**. Check: 85000000 ÷ 1000000 = 85 ✓.

## Sum 3 · Exam card seven: 10-day VaR scaling (N184–N190)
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
