# Blind Listening Review — ABM A13 (r6)

## Part 1: The Student

### 1. What I actually remember vs. what is fuzzy

**What stuck after one listen:**
- **Credit Desk — Expected Loss (EL):** `EL = PD × LGD × EAD`. Always subtract the **Recovery Rate** from 100% first (`LGD = 1 − Recovery`). **Expected Loss** is covered by loan interest pricing and provisions; **Unexpected Loss** is absorbed by regulatory capital. For undrawn limits, `EAD = Drawn + (CCF × Undrawn)`.
- **Treasury Desk — Value at Risk (VaR):** Maximum expected loss over a holding period at a confidence level under normal markets. Strictly **one-tailed** (left loss tail only)—never use two-tailed 1.96 or 2.58! Use **1.645 (or 1.65)** for 95%, **2.33** for 99%, and **1.28** for 90%.
  - `1-day VaR = Position × z × daily volatility`.
  - Multi-day VaR scales by **square root of days** (`× √10` for 10 days, never `× 10`).
  - Month-to-day volatility **divides by square root of trading days** (e.g., `÷ √25 = ÷ 5`, never `÷ 25`).
  - Mean-adjusted VaR subtracts positive expected return: `(z × sigma − mu) × Position`.
  - Three VaR methods: **Parametric / Variance-Covariance** (uses bell curve), **Historical simulation** (real past days, no bell curve), **Monte Carlo** (computer-generated random paths).
- **Options Desk — Options & Put-Call Parity:**
  - Right, not obligation; payoff at expiry never drops below zero.
  - **European** = exercised only on expiry date; **American** = any day up to expiry.
  - Price = Intrinsic Value + Time Value. Higher volatility raises **both** call and put prices.
  - **Put-Call Parity (European options ONLY):** `Call + PV(Strike) = Put + Spot`, where `PV(Strike) = Strike × discount factor`.
  - **Black-Scholes 5 inputs:** Spot, Strike, Time to expiry, Risk-free rate, Volatility (expected stock growth rate is NOT an input). Plus **Binomial** (two-branch tree) and **Greeks** (Delta = share price, Vega = volatility, Theta = time decay).

**What is fuzzy after one listen:**
- Putting **three major quantitative topics** (Credit EL + CCF, four kinds of VaR + three VaR methods, and Options + Put-Call Parity + Black-Scholes + Binomial + Greeks) into one single evening class is a lot to absorb on a phone. By the time the Greeks appear at the end of Desk 3, my head is pretty full.
- The wording inside the parametric VaR add-on (`"takes how sensitive each part of the portfolio is and joins them with volatilities and correlations"`) was a bit abstract on audio compared to the crystal-clear calculator walkthroughs.

---

### 2. Connected class or separate points stuck together? (Topic jumps)

The "three folders under Alka's arm" framing ties the three desks together well, so the big transitions (Credit → Treasury → Options → Kolkata case study) feel planned. However, **two late-added blocks** feel stitched onto the end of their sections:

1. **Three VaR methods block tacked on after mean-adjusted VaR:**
   - `"What we did till now is only one way to find Value at Risk. It is called the parametric method, or variance-covariance, because it trusts the bell curve. Some papers call it the correlation method. It takes how sensitive each part of the portfolio is and joins them with volatilities and correlations. It needs a holding period and a confidence level, and it does not generate random scenarios — we will see that in the Monte Carlo method in a moment."`
   - *Why it jars:* Right after finishing the calculation-heavy VaR section, it dumps three new names (`parametric / variance-covariance / correlation`, `historical simulation`, `Monte Carlo`) and mentions Monte Carlo's random scenarios *before* even defining Monte Carlo.
2. **Black-Scholes name, Binomial model, and Greeks tacked on after the 5-input reference card:**
   - `"Keep those exact five inputs clear for any quick objective question. This five-input model has a famous name, Black-Scholes. And there is a second model, the binomial model. ... Traders also ask how much the option price moves when one input moves. These are called the Greeks."`
   - *Why it jars:* The teacher finishes the 5-input card as if wrapping up Desk 3, then suddenly reveals the model's name (`Black-Scholes`), throws in the binomial tree, and rushes through three Greeks in 20 seconds right before jumping to Kolkata.

---

### 3. Where I would get lost or confused (stop/rewind spots)

1. **Rushed multi-step VaR calculator sums without a pause cue (STOP/REWIND SPOTS):**
   - `"Calculate both the one-day and the ten-day ninety-nine per cent Value at Risk using z equal to two point three three. (pause 15 seconds)"` — Computing BOTH 1-day VaR and 10-day VaR (`√10 × 0.466`) in 15 seconds on a phone calculator without a pause reminder made me stop the video.
   - `"Find the one-month ninety-five per cent Value at Risk using z equal to one point six four five. (pause 15 seconds)"` — Multiplying `1.645 × 0.15`, subtracting `0.08`, and multiplying by `50,000` in 15 seconds is also tight on a basic calculator.
2. **Awkward forward-reference inside the parametric VaR add-on:**
   - `"It needs a holding period and a confidence level, and it does not generate random scenarios — we will see that in the Monte Carlo method in a moment."`
   - *Why it confused me:* Hearing `"does not generate random scenarios"` before I know what Monte Carlo is feels like a random exam MCQ option dropped mid-sentence.
3. **Backward naming of Black-Scholes:**
   - `"Keep those exact five inputs clear for any quick objective question. This five-input model has a famous name, Black-Scholes."`
   - *Why it confused me:* Calling it "the classic European option pricing model" three times and only saying "Black-Scholes" after finishing the wrap-up sentence felt backwards.

---

### 4. Where it feels clumsy, robotic, choppy, or repetitive aloud

- **Choppy flashcard rhythm in the Greeks add-on:** `"Delta is for the share price. Vega is for volatility. Theta is for time, the value that melts away each day. Nothing else changes, only one more day passes, and your option is worth a little less. Which Greek is that? (pause 4 seconds) Theta."` — Short, staccato sentences, and the question repeats the exact sentence just spoken two seconds earlier.
- **Repeated `"Before we..."` bridges:** `"Finally, before we leave the options desk..."` and `"Before we step away from Lucknow's three desks..."` (not adjacent, so minor, but noticeable).

---

### 5. Questions and pauses: what works and what breaks flow

- **Worth keeping:** All the calculator drills (EL, CCF, 1-day/10-day VaR, month-to-day VaR, mean-adjusted VaR, Put-Call Parity) and the Kolkata 5-question case study are super practical and directly build exam speed.
- **Breaks flow / needs fixing:**
  - The **Theta check (4s)** gives away the answer verbatim in the immediately preceding sentence (`"Theta is for time, the value that melts away each day"`), making it feel pointless.
  - The **Historical simulation check (4s)** is too short right after hearing three new method names.
  - Several **10–15 second calculator pauses** (especially 1-day + 10-day VaR, month-to-day VaR, mean-adjusted VaR, and Kolkata Q2 & Q3) are too tight for a phone listener without a pause cue.

---

### 6. How the teacher could say it better (see Part 2 for exact edits)

- Clean up the parametric VaR description by dropping the premature Monte Carlo aside.
- Fold the name `"Black Scholes"` directly into the 5-input wrap-up line.
- Trim the verbatim giveaway before the Theta question.
- Add a quick `"pause if you need your calculator"` cue before the multi-step VaR practice sum.

---

### 7. Scores out of 10 & Buying Decision

- **Clarity:** **7/10** (capped at 7 because the tight 15-second multi-step VaR calculator pauses made me stop the video, and the late-added VaR-methods / Black-Scholes-Greeks patches feel rushed; the core EL, VaR, and Put-Call Parity teaching is easily 9/10 clarity).
- **Flow between topics:** **7.5/10** (the three-desk Lucknow structure works very well, with only two stitched-on patches at the end of Desk 2 and Desk 3).
- **Exam preparation:** **9/10** (hits every single CAIIB numerical pattern and trap: recovery vs. LGD, CCF, one-tailed z, √days scaling, month-to-day scaling, mean-adjusted VaR, Put-Call Parity, and Black-Scholes inputs).
- **Likelihood to keep watching:** **8/10** (the calculator key-by-key walkthroughs and four memory hooks are genuinely reassuring for a non-math banker).
- **Would I pay for a course like this?** **Yes.** Turning Expected Loss, Value at Risk, and Put-Call Parity into plain 12-digit calculator steps is worth paying for on its own. Giving slightly longer pauses on the multi-step sums and smoothing those two patched-in blocks would make it a standout 9/10 class.

---

## Part 2: The Fixes

1.
OLD: "Calculate both the one-day and the ten-day ninety-nine per cent Value at Risk using z equal to two point three three."
NEW: "Pause if you need your calculator, and find both the one day and the ten day ninety nine per cent Value at Risk using z equal to two point three three."
Why: Warns the phone listener to pause before a two-part calculator sum involving a square root.

2.
OLD: "It takes how sensitive each part of the portfolio is and joins them with volatilities and correlations. It needs a holding period and a confidence level, and it does not generate random scenarios — we will see that in the Monte Carlo method in a moment."
NEW: "It combines each holding's sensitivity with volatilities and correlations, using a holding period and a confidence level, without generating random price paths."
Why: Removes the awkward mid-sentence forward reference to Monte Carlo before Monte Carlo has been introduced.

3.
OLD: "Keep those exact five inputs clear for any quick objective question. This five-input model has a famous name, Black-Scholes."
NEW: "Keep those exact five inputs of the Black Scholes model clear for any quick objective question."
Why: Folds the model name naturally into the wrap-up instead of tacking it on after closing the thought.

4.
OLD: "Theta is for time, the value that melts away each day. Nothing else changes, only one more day passes, and your option is worth a little less."
NEW: "Theta is for time. Now suppose nothing else changes, only one more day passes, and your option is worth a little less."
Why: Removes the verbatim giveaway right before the Theta check so the listener has to make the connection themselves.

**Pauses needing more time:**
- One-day and ten-day 99% VaR practice sum: needs 22 seconds.
- Month-to-day 95% VaR practice sum (25 crore, 6% over 25 days): needs 20 seconds.
- Mean-adjusted 1-month VaR practice sum (50,000, 8% mean, 15% SD): needs 20 seconds.
- Historical simulation method check: needs 7 seconds.
- Kolkata Question two (1-day 99% VaR on 20 crore): needs 15 seconds.
- Kolkata Question three (9-day 99% VaR and why not times nine): needs 15 seconds.
- Quick check Question two (why 1.96 is wrong and what z to use): needs 8 seconds.
- Closing recall of all four hooks: needs 12 seconds.

---

## Part 3: The Pauses (Faults Only)

1. **`(pause 15 seconds)` — One-day and ten-day 99% VaR practice (`"Calculate both the one-day and the ten-day ninety-nine per cent Value at Risk using z equal to two point three three."`):** Too short for computing both 1-day VaR and `√10 × 1-day VaR` on a basic calculator without a pause cue. Needs 22 seconds.
2. **`(pause 15 seconds)` — Month-to-day 95% VaR practice (`"Find its one-day ninety-five per cent Value at Risk using z equal to one point six four five."`):** Tight for dividing 0.06 by 5 and multiplying `25 × 1.645 × 0.012` on a basic calculator. Needs 20 seconds.
3. **`(pause 15 seconds)` — Mean-adjusted monthly VaR practice (`"Find the one-month ninety-five per cent Value at Risk using z equal to one point six four five."`):** Tight for three decimal steps (`1.645 × 0.15 − 0.08`, then `× 50,000`). Needs 20 seconds.
4. **`(pause 4 seconds)` — VaR method check (`"So which method needs no bell curve and uses only what really happened?"`):** Too short right after introducing three new method names. Needs 7 seconds.
5. **`(pause 4 seconds)` — Theta check (`"Nothing else changes, only one more day passes, and your option is worth a little less. Which Greek is that?"`):** Answer already given verbatim in the immediately preceding sentence (`"Theta is for time, the value that melts away each day"`), and 4 seconds is abrupt.
6. **`(pause 10 seconds)` — Kolkata Question two (`"compute the one-day ninety-nine per cent Value at Risk on Debashish's twenty-crore government-bond position, using z equal to two point three three."`):** Too short to type `20 × 2.33 × 0.008` and read the result on a basic calculator. Needs 15 seconds.
7. **`(pause 10 seconds)` — Kolkata Question three (`"compute the nine-day ninety-nine per cent Value at Risk on Debashish's bond position, and tell Subir why the nine-day figure does not multiply by nine."`):** Too short to multiply `0.3728 × 3` and formulate the explanation. Needs 15 seconds.
8. **`(pause 5 seconds)` — Quick check Question two (`"What is wrong with that choice, and which z-value should be used instead?"`):** Too short for a two-part conceptual answer. Needs 8 seconds.
9. **`(pause 8 seconds)` — Closing recall (`"pause and name all four hooks that carried this class."`):** Too short to recall all four hooks cleanly from memory. Needs 12 seconds.
