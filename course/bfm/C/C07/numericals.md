# C07 · Numericals (c2, 2026-12-06)
All names, amounts, rates, and dates are illustrative. Every sum works on the IIBF basic 8-function calculator (+ − × ÷ % √ Tax+ Tax−, 12 digits, no scientific keys) and is solved two independent ways. Rates rounded to 4 decimals where needed; rupees to 2 decimals.

## Sum 1 · Warm-up: C06 homework, BPV and loss (N002–N004)
* Data: Bond value = ₹10 crore (₹10,00,00,000), Modified Duration (MD) = 4.5, yield rises by 10 bps (+0.10%).
* Method 1 (Direct percentage formula): ΔP = −Value × MD × Δy. Key presses: 100000000 × 4.5 × 0.1 % = → ₹4,50,000 (₹4.50 lakh fall).
* Method 2 (Via BPV / PV01): Price change for 1 bp (0.01%): 100000000 × 4.5 × 0.01 % = → ₹45,000 per bp. For 10 bps: 45000 × 10 = → ₹4,50,000 (₹4.50 lakh fall).
* Desk shortcut: BPV = ₹1,000 per crore × MD × crores = 1000 × 4.5 × 10 = ₹45,000 per bp.
* Check: Both methods match exactly (BPV ₹45,000; loss ₹4,50,000).

## Sum 1b · Ch 1: Stop-loss trigger in basis points (N019b–N019d)
* Data: Meera's book ₹100 crore, MD 5, stop-loss ₹2 crore [F37].
* Method 1: BPV = 1000 × 5 × 100 = ₹5,00,000; trigger = 20000000 ÷ 500000 = 40 bps.
* Method 2: ₹2 crore = 2 % of ₹100 crore; 2 % ÷ MD 5 = 0.40 % = 40 bps. Both match.
* Wrong answer to flag: 4 bps (20000000 ÷ 5000000: BPV taken as ₹50,00,000, i.e. 1 bp keyed as 0.1 % instead of 0.01 %). Forgetting × 100 crore gives BPV ₹5,000 and an absurd 4,000 bps.

## Sum 1c · Ch 1 (c4): second stop-loss trigger (N019g–N019h)
* BPV ₹4,00,000 · stop-loss ₹1,00,00,000. Keys: 10000000 ÷ 400000 = 25 → **25 bps**. Check: 400000 × 25 = 10000000 ✓.

## Sum 2 · Ch 1: Individual Broker 5% Prudential Cap (card on N027)
* Data: Total brokered investment transactions (purchases + sales, excluding direct non-brokered deals and Primary Dealers) in FY = ₹4,000 crore; prudential cap = 5% [F11].
* Method 1 (% key): Key presses: 4000 × 5 % = → ₹200.00 crore.
* Method 2 (Decimal / fraction): Key presses: 4000 × 0.05 = (or 4000 ÷ 20 =) → ₹200.00 crore.
* Check: Both methods match exactly (₹200.00 crore).

## Sum 3 · Ch 2: 10-Day VaR Scaling on the Desk (card on N052)
* Data: 1-day 99% VaR = ₹1.20 crore; Basel regulatory holding period = 10 trading days [F20].
* Method 1 (Square-root key first): VaR_10d = VaR_1d × √10. Key presses: 10 √ × 1.2 = → 3.16227766 × 1.2 = 3.794733 → ₹3.79 crore (or ₹3.7947 crore to 4 decimals).
* Method 2 (Variance scaling — square, multiply by 10, then take square root): VaR_10d = √(1.2² × 10). Key presses: 1.2 × 1.2 × 10 = √ → √14.4 = 3.794733 → ₹3.79 crore (or ₹3.7947 crore).
* Check: Both methods match to 4 decimals (3.7947 crore → ₹3.79 crore).

## Sum 4 · Ch 3: Vertical Disallowance in One Time Band (N069–N070)
* Data: Within one time band of the duration ladder: Long weighted sensitivity = ₹100 crore, Short weighted sensitivity = ₹60 crore; vertical disallowance = 5% [F24].
* Method 1 (Matched amount × 5%): Matched position = min(100, 60) = ₹60 crore (net carried forward = 100 − 60 = ₹40 crore long). Key presses: 60 × 5 % = → ₹3.00 crore.
* Method 2 (Divide by 20): 5% = 1/20. Key presses: 60 ÷ 20 = → ₹3.00 crore.
* Check: Both methods match exactly (₹3.00 crore).

## Sum 4b · Ch 3 (c4): horizontal disallowance, Zone 1 vs Zone 3 (N068b–N068c)
* Z1 long ₹20 cr · Z2 nil · Z3 short ₹10 cr. Matched = smaller side = ₹10 cr; Z1–Z3 rate 100 %. Keys: 10 × 100 % = 10 → **₹10 crore**. Check: 10 × 1 = 10 ✓.

## Sum 4c · Ch 2 (c4): pre-settlement vs settlement loss, USD 1 m @ 85 (N040a–N041c; illustrative)
* Replacement cost at 86: 1000000 × 1 = 1000000 → **₹10,00,000**. Full principal: 1000000 × 85 = 85000000 → **₹8,50,00,000 (₹8.5 crore)**. Check: 85000000 ÷ 1000000 = 85 ✓.

## Sum 5 · Ch 4: HTM 5% Annual Sales Threshold (N085–N086)
* Data: Opening carrying value of HTM portfolio = ₹12,000 crore; annual sales limit without prior RBI DoS approval = 5% [F29].
* Method 1 (% key): Key presses: 12000 × 5 % = → ₹600.00 crore.
* Method 2 (Decimal / fraction): Key presses: 12000 ÷ 20 = → ₹600.00 crore.
* Check: Both methods match exactly (₹600.00 crore).

## Sum 6 · Homework (N104; answered in C08's warm-up): stop-loss trigger
* Data: BPV ₹3,00,000; stop-loss ₹1.50 crore.
* Method 1: 15000000 ÷ 300000 = 50 bps.
* Method 2: 150 lakh ÷ 3 lakh = 50 bps. Both match.
* (Old homework, NOOPL / AGL for ₹2,000 cr capital, duplicated C01b and was dropped: 25 % → ₹500 cr; 6 × → ₹12,000 cr.)

## Sum 7 · Practice Sum: Horizontal Disallowance Across Zones (Practice Q7)
* Data: Net sensitivity after vertical offsetting: Zone 1 = +₹40 crore (long), Zone 2 = −₹25 crore (short), Zone 3 = −₹10 crore (short). Adjacent zone disallowance = 40%; Zone 1 vs. Zone 3 disallowance = 100% [F25].
* Step 1 (Offset Zone 1 against adjacent Zone 2): Matched = min(40, 25) = ₹25 crore. Disallowance at 40%: 25 × 40 % = → ₹10.00 crore. Remaining Zone 1 long = 40 − 25 = ₹15 crore.
* Step 2 (Offset remaining Zone 1 against Zone 3): Matched = min(15, 10) = ₹10 crore. Disallowance at 100%: 10 × 100 % = → ₹10.00 crore.
* Total Horizontal Disallowance: Method 1: 10 + 10 = → ₹20.00 crore. Method 2: (25 × 0.4) + (10 × 1.0) = 10 + 10 = → ₹20.00 crore.
* Check: Both methods match exactly (₹20.00 crore).

## Sum 8 · Practice Q9: stop-loss trigger
* Data: book ₹60 crore, MD 4, stop-loss ₹96 lakh.
* Method 1: BPV = 1000 × 4 × 60 = ₹2,40,000; 9600000 ÷ 240000 = 40 bps.
* Method 2: 96 lakh ÷ 60 crore = 1.6 %; 1.6 % ÷ 4 = 0.40 % = 40 bps. Both match.
