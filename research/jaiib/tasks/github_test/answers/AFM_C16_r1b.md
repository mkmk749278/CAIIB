Listener: Gemini 2 · Model: not known

# Part 1: the student

1. **What I remember after listening once:**
   - Five bond price theorems: (1) price and yield move inversely, (2) longer bonds move more than short ones, (3) each extra year adds less extra sensitivity (2→10 yrs is bigger than 20→30 yrs), (4) convexity—when yield falls 1%, price rises *more* than it falls when yield rises 1%, (5) lower-coupon bonds move more than higher-coupon ones (zero-coupon moves most).
   - Macaulay duration: weighted average time (in years) to get your money back = `sum(t × PV) ÷ Price`. Zero-coupon duration = maturity. Perpetual bond duration = `(1 + y) ÷ y`.
   - Shorter duration if: higher coupon, semi-annual coupons, higher yield, or fewer years left.
   - Modified duration = `Macaulay ÷ (1 + y)` (or `1 + y/2` if semi-annual). Approximate % price change for a 1% yield move.
   - 1 basis point (bp) = 0.01% (100 bps = 1%). PVBP (price value of a basis point) = `ModDur × Price × 0.0001`.
   - Interest rate elasticity = `% change in price ÷ % change in yield` (always negative). Holding a bond for exactly its duration balances price risk and reinvestment risk.
   - **What is fuzzy:** I'm slightly hazy on why the third theorem was phrased as `"Every extra year adds something"` (adds *what*?). Also, the holding-period trick at the end didn't name "immunisation", which might appear on the exam.

2. **Flow & jumps:**
   - Really logical flow: seesaw (5 theorems) → Macaulay duration → what changes duration → modified duration → PVBP → convexity/volatility/elasticity → matching holding period.
   - Jump 1: `"Now let us test it in Kallakurichi. At Manimuktha Bank, Malarvizhi writes numbers on the blackboard in the training room, and Kasim stands there with chalk on his nose."` — Standard scene switch with three new names.
   - Minor jump: `"And there is one more use of duration. If you keep a bond exactly as long as its duration, a change in rates hardly hurts you."` — Good point, just dropped in right after elasticity as a single lonely sentence.

3. **Where I got lost or confused:**
   - `"The third belongs to it. Every extra year adds something, but always a little less."` — Vague! Adds sensitivity? Price? Duration? I had to fill in "price sensitivity" myself.
   - `"Two point seven eight by one point one is two point five two."` — Very minor rounding blip (`2.78 ÷ 1.1 = 2.527`, which rounds to `2.53`, not `2.52`).
   - `"The yield is nine per cent. And the modified duration? (pause 15 seconds)"` — Asking for `1.92 ÷ 1.09` mentally in 15 seconds on a phone is tough.
   - `"The Macaulay duration is seven years, the yield ten per cent. What is the modified duration? (pause 15 seconds)"` — Slightly tight mentally (`7 ÷ 1.1 = 6.36`).
   - `"And there is one more use of duration. If you keep a bond exactly as long as its duration, a change in rates hardly hurts you."` — Missing the key term **immunisation**, which a student might need to spot in an MCQ.

4. **Clumsy, robotic, choppy, or repetitive aloud:**
   - `"The third belongs to it."` — Stiff, translated-sounding phrasing.
   - `"The bend is on the side of the holder."` — Awkward phrasing; "works in the holder's favour" is much cleaner.
   - `"Dealers count in smaller steps, in basis points."` — Fine, though "bond dealers measure yield changes in basis points" sounds crisper.
   - `"And the fourth is a gift to the holder."` — Slight metaphor clash with the plank-and-stone seesaw just introduced.
   - `"Kasim wipes the board, and you get five questions, the way the paper asks them."` — Fine transition, just slightly formulaic across lessons.

5. **The questions and pauses:**
   - Strong conceptual checks throughout (inverse relationship, 3 vs 15 yrs, 6% vs 12% coupon, straight line false, zero coupon duration = maturity, 4.2% vs 15% trap, long low-coupon choice).
   - Tight mental math: `1.92 ÷ 1.09` in 15 seconds and `7 ÷ 1.1` in 15 seconds.

6. **How the teacher could say it better:**
   - See Part 2 below.

7. **Scores out of 10:**
   - Clarity: **8 / 10** (plank-and-stone seesaw and Macaulay duration intuition are crystal clear)
   - Flow between topics: **8 / 10** (smooth build from theorems to duration to modified duration and PVBP)
   - Exam preparation: **9 / 10** (hits the 10-times-asked inverse rule, 9-times-asked modified duration formula, perpetual bond duration, 4.2% vs 15% trap, PVBP, and elasticity)
   - Likely to keep watching: **8.5 / 10** (best payoff-per-minute lesson of Module C so far)
   - **Would I pay for it?** **Yes**—this turns one of the scariest bond-math topics into something I actually feel ready to answer.

# Part 2: the fixes

OLD: "The third belongs to it. Every extra year adds something, but always a little less."
NEW: "The third builds on that: every extra year adds to the price swing, but at a decreasing rate."
Why: Replaces vague "belongs to it / adds something" with exact, easy-to-follow exam English.

OLD: "The bend is on the side of the holder. For large moves dealers therefore add the convexity."
NEW: "That curve works in the holder's favour, so for large rate moves, dealers add a convexity adjustment."
Why: "Works in the holder's favour" sounds natural in Indian English compared to "is on the side of the holder".

OLD: "If you keep a bond exactly as long as its duration, a change in rates hardly hurts you."
NEW: "This is called immunisation: if you hold a bond for exactly its duration, a change in rates hardly hurts you."
Why: Adds the exam term "immunisation" so the student recognises it if asked.

OLD: "Two point seven eight by one point one is two point five two."
NEW: "Two point seven eight divided by one point one is about two point five three."
Why: Fixes the slight rounding discrepancy (`2.527` rounds to `2.53`) and makes "divided by" explicit aloud.

OLD: "And of two bonds for ten years, one pays six per cent, the other twelve. Which one moves more? (pause 7 seconds)"
NEW: "And of two ten-year bonds, one pays a six per cent coupon and the other pays twelve. Which bond's price moves more? (pause 7 seconds)"
Why: Tightens phrasing and clarifies that we are comparing price movements.

# Part 3: the pauses

- `The yield is nine per cent. And the modified duration? (pause 15 seconds)` — Too short to divide `1.92 ÷ 1.09` mentally on a phone without a calculator; give 25 seconds or accept the fraction setup.
- `Now you, and this one has come nine times. The Macaulay duration is seven years, the yield ten per cent. What is the modified duration? (pause 15 seconds)` — Slightly tight for dividing `7 ÷ 1.1` to two decimals in your head; 20 seconds is fairer.
