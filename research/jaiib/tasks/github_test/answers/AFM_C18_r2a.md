Listener: Gemini 2 · Model: not known

# Blind Listening Review — C18: Forward rates: premium, discount and the sums

## Part 1: The student

### 1\. What I actually remember (and what is fuzzy)

A forward contract fixes an exchange rate today for any settlement later than two working days (T+2). It is over-the-counter (tailor-made for amount and date), used for hedging (certainty), and binds both sides — even if the market moves in your favour, you must deliver at the agreed rate (or cancel via an opposite deal and pay/receive the difference). Forward points show how far the forward rate sits from the spot rate: if the two points climb (small then large), add them (premium); if they fall (large then small), subtract them (discount), matching left to left and right to right, with a wider bid-ask spread for longer periods. Forward rates come from interest rate parity: the currency with the lower interest rate trades at a premium, and the higher-interest currency at a discount. The exact 1-year formula is Spot × (1 \+ home rate) ÷ (1 \+ foreign rate), with the home currency (the one you quote in) on top. For less than a year, the exam shortcut is: Forward points \= Spot × interest difference × days ÷ (360 × 100\) (using 360 days by default, or 365 for INR/GBP if specified). Annualised premium/discount is (Points ÷ Spot) × (days in year ÷ forward days) × 100\. If a bank's forward quote disagrees with interest rate parity, traders do covered interest arbitrage (borrowing in one currency, investing in the other, and locking the return rate forward) until the gap disappears.

**What is fuzzy:**

- The four-decimal-place exam sum (`"spot was eighty-two fifty, and the points were given as one hundred and one hundred and fifty. Because forex quotes go to four decimal places, those meant ten and fifteen paise"`): coming from a science background, `100` in the fourth decimal place is `0.0100` (one paisa, not ten paise\!), which would give `82.51`, not `82.60`. That math mismatch completely stopped me.  
- In the Virudhunagar drill, when asked for the annualised premium of 30 paise on ₹90, the question did not repeat `"for two months"`, so I had to remember the tenor from four questions earlier.

### 2\. Connected class or separate points stuck together?

This is a strongly connected class — Sankari's two faces on the calendar carry the whole lesson cleanly from hedging to forward points, interest rate parity, and the ending where she rubs out both faces. There are only two small jumps:

- Jump 1: `"The same logic holds for gold, wheat, or any forward price: today's price, plus storage or carrying cost, minus any income it earns in the meantime."` followed by `"And how is a forward different from a future?"` — Right after covered interest arbitrage, two brief standalone paragraphs on commodity forwards and futures are tucked in back to back before the Virudhunagar drill.  
- Jump 2: `"In one exam sum, spot was eighty-two fifty, and the points were given as one hundred and one hundred and fifty..."` — Dropped in right at the end of the forward points drills with a confusing decimal-place shift.

### 3\. Where I would get lost or confused

- `"In one exam sum, spot was eighty-two fifty, and the points were given as one hundred and one hundred and fifty. Because forex quotes go to four decimal places, those meant ten and fifteen paise, so the answer was eighty-two sixty to eighty-two sixty-five."` — Major number mismatch\! At four decimal places, `100` points is `0.0100` (1 paisa), and `150` points is `0.0150` (1.5 paise), giving `82.5100` to `82.5150` — whereas 10 and 15 paise (`0.1000` and `0.1500`) would be `1,000` and `1,500` points (or `100`/`150` at three decimal places). I would definitely stop and rewind here thinking I misheard.  
- `"So somebody borrows eighty-two rupees, and must give back eighty-nine thirty-eight after a year. He changes them into one dollar and puts it into a deposit. After a year it is one dollar and five cents. And on the first day he has already sold these dollars forward at eighty-six. He gets ninety thirty."` — The numbers `89.38` and `90.30` arrive quickly without saying `"at nine per cent"` and `"one point zero five times eighty-six"`, making it slightly fast to verify on a phone.  
- `"What is the annualised premium of thirty paise on ninety rupees, in per cent per year? (pause 18 seconds)"` — Does not remind me that the forward period was two months, which was mentioned four questions earlier.  
- `"There was a sum with a spot of one point two five, points of zero point zero one six five, ninety days, and a year of three hundred and sixty-five. The answer was five point three five per cent."` — Reads out four raw numbers and jumps straight to `5.35%` without showing the setup, so it passes by in a blur on audio.

### 4\. Clumsy, robotic, choppy, or repetitive aloud

- `"The forward rate is above the fair price. In which money do you borrow, in rupees or in dollars? (pause 9 seconds)"` — `"In which money"` sounds awkward in Indian English (`"In which currency"` is much more natural).  
- `"You may ask, which rate goes on top? The one of the money in which you count the price."` — `"The one of the money in which you count the price"` is clumsy and mouthful-heavy aloud (`"The interest rate of the currency in which the price is quoted"` is far cleaner).  
- `"On the calculator type them in this order. All three with times, and at the end by thirty-six thousand."` — `"All three with times, and at the end by thirty-six thousand"` sounds choppy and slightly broken (`"Multiply all three numbers, then divide by thirty-six thousand"`).  
- `"There was a sum with a spot of one point two five, points of zero point zero one six five, ninety days, and a year of three hundred and sixty-five. The answer was five point three five per cent."` — Sounds like reading a bare problem statement off a sheet rather than teaching.

### 5\. Questions and pauses

The practice questions are very well chosen and genuinely reinforce every formula — forward points add/subtract, interest rate parity, the 360-day shortcut, annualised premium, Virudhunagar chilli exporter, and the 5 rapid-fire exam questions. Keep all of them\! Just repeat `"for two months"` in the Virudhunagar annualised premium question so the student doesn't have to dig back four questions in memory.

### 6\. How the teacher could say it better

- **Fix the decimal-place explanation:** Double-check the past-exam numbers — if quotes are to four decimal places, 100 points is `0.0100` (one paisa), while 10 paise (`0.1000`) is 1,000 points (or 100 points in a three-decimal quote). Clarify that cleanly so a science student doesn't lose trust in the math.  
- **Which interest rate goes on top:** "You may ask, which interest rate goes on top? Always the currency in which the price is quoted. Since we quote in rupees, the rupee rate goes on top."  
- **Calculator order:** "On your calculator, multiply all three numbers together first, and at the end divide by thirty-six thousand."  
- **Covered interest arbitrage clarity:** "So somebody borrows eighty-two rupees at nine per cent, and must repay eighty-nine rupees thirty-eight after a year. He converts it into one dollar, deposits it at five per cent to get one dollar and five cents, and sells those dollars forward at eighty-six — receiving ninety rupees thirty."  
- **Virudhunagar annualised premium question:** "For this two-month contract, what is the annualised premium of thirty paise on ninety rupees, in per cent per year?"

### 7\. Scores out of 10 & buying decision

- **Clarity:** 7 / 10 (Capped at 7 strictly because of the `100 points = 10 paise at 4 decimal places` arithmetic error that made me stop and doubt my own decimals. Everything else in this lesson is genuinely 9/10 clear.)  
- **Flow between topics:** 8 / 10 (Sankari's calendar faces tie the whole class together nicely, with only two tiny tucked-in lines at the end of arbitrage.)  
- **Exam preparation:** 9 / 10 (Covers every forward-rate exam staple: OTC binding rules, climbing/falling points, interest rate parity, 360 vs 365 shortcut, annualised premium/discount, and covered interest arbitrage.)  
- **Likelihood to keep watching:** 9 / 10 (The two-brothers analogy for interest rate parity and the covered interest arbitrage walkthrough are genuinely great teaching.)

**Would I pay for a course of lessons like this?** Yes — this is actually one of the strongest conceptual explanations of forward points and interest rate parity I have heard. Fix that one four-decimal-place math slip and smooth out a few stiff phrases, and this is an easy 9\.

---

## Part 2: The fixes

1\. OLD: "You may ask, which rate goes on top? The one of the money in which you count the price. We count in rupees, so the rupee stands on top." NEW: "You may ask, which interest rate goes on top? Always the currency in which the price is quoted. Since we quote in rupees, the rupee rate goes on top." WHY: Replaces clunky phrasing ("The one of the money in which you count the price") with crisp, natural Indian banking English.

2\. OLD: "On the calculator type them in this order. All three with times, and at the end by thirty-six thousand." NEW: "On your calculator, multiply all three numbers together first, and at the end divide by thirty-six thousand." WHY: Fixes choppy, awkward phrasing ("All three with times, and at the end by") so the calculator instruction is effortless to follow aloud.

3\. OLD: "The forward rate is above the fair price. In which money do you borrow, in rupees or in dollars? (pause 9 seconds)" NEW: "The forward rate is above the fair price. In which currency do you borrow, in rupees or in dollars? (pause 9 seconds)" WHY: Replaces unnatural "In which money" with the standard word "currency" while preserving the exact question and pause.

4\. OLD: "What is the annualised premium of thirty paise on ninety rupees, in per cent per year? (pause 18 seconds)" NEW: "For this two-month contract, what is the annualised premium of thirty paise on ninety rupees, in per cent per year? (pause 18 seconds)" WHY: Reminds the listener of the two-month tenor from four questions earlier so they do not have to guess or rewind.

5\. OLD: "So somebody borrows eighty-two rupees, and must give back eighty-nine thirty-eight after a year." NEW: "So somebody borrows eighty-two rupees at nine per cent, and must repay eighty-nine rupees thirty-eight after a year." WHY: States the nine per cent rate right beside 89.38 so the listener immediately sees how 82 grew to 89.38 without pausing.

6\. OLD: "And on the first day he has already sold these dollars forward at eighty-six. He gets ninety thirty." NEW: "And on the first day he has already sold that one dollar five cents forward at eighty-six, so he gets ninety rupees thirty." WHY: Shows the multiplication (1.05 × 86\) aloud so 90.30 does not feel like it appeared out of nowhere.

---

## Part 3: The pauses

- `"Spot is eighty, the rupee earns eight per cent, and the dollar five. What is the forward rate for one year? (pause 25 seconds)"` — Slightly tight if a phone listener does not have a calculator in hand to divide `86.4` by `1.05`; adding a quick "grab your calculator" cue or 5 extra seconds would help.