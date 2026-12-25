# Blind Listening Review — ABFM C12 ("A Slip of Paper in a Wallet")

## Part 1: The student

### 1. What I actually remember after listening once (and what is fuzzy)

**What stuck:**
- **Cash in valuation:** Cash has zero beta, so you don't discount it at the firm's risky WACC—you add it separately at the end, and remove bank interest from operating cash flows so you don't double-count. If management wastes cash (like buying a racehorse), the market values a rupee of cash at less than one rupee.
- **Cross-holdings (three drawers):**
  - Small stake (~10%): only dividends show up in the books → add the market value of the stake.
  - Associate (~30%): share of profit shows up → still add the market value of the stake.
  - Majority subsidiary (~60%): 100% of the subsidiary is consolidated into the books → subtract **minority interest at market value** (not book value: ₹10 crore book × 2.5 P/B = ₹25 crore).
- **Warrants & ESOPs (dilution):** Unlike exchange-traded options on existing shares, warrants create *new* shares and dilute everyone's slice.
  - Naive error: dividing equity by total shares (`1 cr + 20L`) forgets the exercise cash coming in.
  - Better way: add the exercise cash (`20L × ₹60 = ₹12 cr` → `₹112 cr ÷ 1.2 cr = ₹93.33`), though it ignores remaining time value.
  - Exact way: value the warrants first (`₹8 cr`), subtract from total equity (`₹92 cr`), and divide only by the **old** shares (`1 cr` → `₹92`). Same rule for employee stock options.
- **Convertible bonds ("a loan with a door in it"):** Split into straight bond (discount coupons at the firm's normal straight-bond rate, 9% not 5%, → debt) + call option (remainder → equity). In an acquisition: if offer price > conversion price (`₹120 > ₹90`), bondholders convert (**in the money**) — add their new shares and remove the bond from debt. If offer < conversion price (`₹80 < ₹90`), nobody converts and it stays debt.
- **Options & Black-Scholes (1973, Nobel Prize):** Right to buy (call) or sell (put), never an obligation, so payoff never goes below zero. Price = **intrinsic value + time value** (so Nazeer's wife would have burnt real time value!). Five Black-Scholes inputs: spot price, strike price, time left, risk-free rate, and volatility/variance—**expected return is NOT an input**. Exam gives \$N(d_1)\$ and \$N(d_2)\$, leaving `Spot × N(d1) - PV(Strike) × N(d2)`. Assumptions: no dividend, constant rate & volatility, no price gaps, **European** exercise (expiry day only; American = anytime).
- **The six sensitivity "screws":** Higher spot → call up; higher strike → call down; higher volatility → **both** call and put up; more time → usually **both** up; higher interest rate → call up, put down; big dividend → call down.

**What is fuzzy:**
- **"Treasury stock approach"** in Question 1 of the Kundapura case caught me completely off guard—I had to stop and guess that it meant the "better way" (`add warrant cash ÷ total shares`) taught earlier, because the name was never mentioned during the lesson.
- **"A patent in the drawer"** popped up in the Black-Scholes applications pause even though we hadn't talked about patents in this class.

---

### 2. Does it feel like one connected class, or separate points stuck together?

Very well connected overall—the yellow tea-stained warrant slip opens the class and pays off with a great punchline at the end ("Then you sold at the very top... Just nobody told you"). Only one minor structural bump:

- **Detour right after the opening hook:**
  > `"Before the slip, something simple. Kudla has two crore lying in the bank."`
  Right after hooking me with Nazeer's warrant slip and "the longest formula in the whole book", jumping straight into cash and Malnad's three cross-holdings feels like a sudden detour until `"Back to the slip."` A one-sentence bridge explaining that cash, cross-holdings, warrants, and convertibles are all the final adjustments between firm value and share price would tie the whole class together from minute one.

---

### 3. Where I would get lost or confused

1. **"Treasury stock approach" tested without ever being named (stop-and-rewind moment):**
   > `"Question one. By the treasury stock approach, only with the warrants, what's a share worth?"`
   Earlier you called it `"the better way"`, never `"the treasury stock approach"`. Hearing a brand-new technical name for the first time inside a timed 5-mark question made me stop and rewind.

2. **"Fifty-three twenty" can be misheard on audio:**
   > `"Sixty-four, less fifty-three twenty. Ten rupees eighty."`
   Without `"point two"`, `"fifty-three twenty"` sounds like 5,320 by ear.

3. **Unmentioned item ("A patent in the drawer") in a recall pause:**
   > `"You know three of these already. Which?"`
   This class covered warrants and convertibles (and an earlier class covered distressed equity), so expecting `"A patent in the drawer"` in a 9-second pause feels slightly out of left field.

---

### 4. Where it feels clumsy, robotic, choppy, or repetitive when heard aloud

1. `"If one discounted it with twelve per cent, it'd suddenly be worth less than what's printed on it."` — `"with twelve per cent"` sounds translated (`"at twelve per cent"`).
2. `"And with sixty, how much of the spice firm stands in Malnad's books?"` — `"stands in Malnad's books"` sounds translated (`"appears on Malnad's books"`).
3. `"What's different, if new ones come into the world?"` — `"come into the world"` is odd for issuing shares (`"are issued"`).
4. `"What does the simple mind do?"` — Sounds slightly stiff/translated (`"What's the common shortcut?"`).
5. `"The nine twenty belong to the debts, the one sixty to the equity."` — Grammar slip (`"belongs"` instead of `"belong"`).
6. `"And how does one get at the nine twenty?"` — Awkward `"get at"` (`"calculate"`).
7. `"Which rate does one take? (pause 5 seconds) With nine."` — Ungrammatical `"With nine"` (`"Nine per cent"`).
8. `"And what's it for, was asked too."` — Inverted word order (`"And what is Black-Scholes used for? That was asked too."`).
9. `"Nothing changes in the interest rate and in the jumping."` / `"So jumping and time help both."` — Calling volatility `"the jumping"` gets repetitive and slightly childish once the word `"volatility"` has already been introduced.

---

### 5. Questions and pauses: what helps vs. what breaks flow

- **Worth keeping:** Almost all of them! Especially the generous calculator pauses on Black-Scholes (`25 seconds` and `17 seconds`—finally enough time to actually punch the numbers on a phone!), the rapid-fire 6 sensitivity screws (spot, strike, volatility, time, interest, dividend), the convertible bond in-the-money / out-of-the-money checks, and the final 6-slip drill.
- **Breaks flow slightly:** Only three spots—the warrant treasury-stock sum (`Pause 9`, 15s is slightly tight), the 3-uses recall (`Pause 28`, 9s for an unmentioned patent), and Kundapura Question 1 (`Pause 36`, 17s burned guessing what "treasury stock approach" means).

---

### 6. How the teacher could say it better

*(Exact Indian English line edits are provided cleanly in Part 2 below.)*

---

### 7. Scores out of 10 & would I pay for this course?

- **Clarity:** **7.5 / 10** — Genuinely clear, intuitive teaching on one of the scariest topics in CAIIB ABFM (Black-Scholes, convertibles, warrants, minority interest). Held back slightly by testing `"treasury stock approach"` without naming it first and a handful of translated phrases.
- **Flow between topics:** **8 / 10** — Strong narrative frame and satisfying ending; a one-line bridge before cash and cross-holdings will make the opening completely seamless.
- **Exam preparation:** **9 / 10** — Nails every high-yield exam angle (cash beta = 0, minority interest at market value, treasury stock vs option-pricing dilution, convertible straight-bond discounting, in-the-money M&A conversion, Black-Scholes 5 inputs + excluded expected return, \$N(d_1)/N(d_2)\$ arithmetic, European vs American, all 6 option Greeks/directions).
- **Likelihood to keep watching:** **8.5 / 10** — Makes Black-Scholes feel genuinely approachable after a long branch day, and the ending twist with Nazeer's wallet is great.

**Would I pay for a course of lessons like this?**
Yes—absolutely. Name `"treasury stock approach"` when you first teach it, add one framing sentence before cash/cross-holdings, and polish the few translated phrases (`"With nine"`, `"get at"`, `"in the jumping"`), and this is easily a 9/10 class I'd share with friends.

---

## Part 2: The fixes

1.
OLD: "Before the slip, something simple. Kudla has two crore lying in the bank."
NEW: "Before we value the slip, let's clear two quick adjustments between firm value and share value—cash, and stakes in other companies. Kudla has two crore lying in the bank."
Why: Connects cash and cross-holdings to the overall bridge from enterprise value to per-share value so they don't feel like a detour.

2.
OLD: "If one discounted it with twelve per cent, it'd suddenly be worth less than what's printed on it."
NEW: "If you discounted it at twelve per cent, it would suddenly be worth less than its face value."
Why: Replaces translated `"one ... with twelve per cent"` with natural Indian financial English.

3.
OLD: "And with sixty, how much of the spice firm stands in Malnad's books?"
NEW: "And with sixty per cent, how much of the spice firm appears on Malnad's books?"
Why: Replaces awkward `"stands in Malnad's books"`.

4.
OLD: "What's different, if new ones come into the world?"
NEW: "What changes when brand-new shares are issued?"
Why: Replaces literal translated `"come into the world"` with standard corporate finance wording.

5.
OLD: "What does the simple mind do?"
NEW: "What's the quick mistake people make first?"
Why: Replaces stiff `"the simple mind"` with warm classroom English.

6.
OLD: "So the better way. How much do they bring? And then all the money by all the shares. What's one share worth?"
NEW: "So here is the better way—called the treasury stock approach. Add the cash they bring, and divide all the money by all the shares. What's one share worth?"
Why: Introduces the exact term `"treasury stock approach"` here so Kundapura Question 1 isn't a surprise.

7.
OLD: "The nine twenty belong to the debts, the one sixty to the equity. And how does one get at the nine twenty?"
NEW: "The nine hundred twenty belongs to debt, and the one hundred sixty to equity. And how do you calculate that nine hundred twenty?"
Why: Fixes subject-verb agreement (`"belongs"`) and replaces awkward `"get at"`.

8.
OLD: "With nine."
NEW: "At nine per cent."
Why: Fixes ungrammatical translated phrasing (`"With nine"`).

9.
OLD: "Sixty-four, less fifty-three twenty. Ten rupees eighty."
NEW: "Sixty-four minus fifty-three point two—ten rupees eighty paise."
Why: Prevents `"fifty-three twenty"` from being misheard as 5,320 on audio.

10.
OLD: "Nothing changes in the interest rate and in the jumping."
NEW: "The interest rate and volatility don't change."
Why: Uses the standard term `"volatility"` cleanly instead of awkward `"in the jumping"`.

11.
OLD: "And what's it for, was asked too."
NEW: "And what is Black-Scholes used for? That was asked in the exam too."
Why: Fixes awkward inverted word order.

12.
OLD: "So jumping and time help both."
NEW: "So higher volatility and more time help both calls and puts."
Why: Clear, exam-ready summary wording instead of `"jumping"`.

---

## Part 3: The pauses

1. **Pause 9 — `(pause 15 seconds)`** (`"So the better way. How much do they bring? And then all the money by all the shares. What's one share worth? (pause 15 seconds) Twelve crore. A hundred twelve by one point two, ninety-three rupees thirty-three."`)
   - **Fault:** Too short. Computing `20 lakh × ₹60 = ₹12 crore`, adding `100 + 12 = 112 crore`, and dividing `112 / 1.2 = 93.33` mentally on a phone takes closer to 20 seconds.

2. **Pause 28 — `(pause 9 seconds)`** (`"To price options. And everything that behaves like one. You know three of these already. Which? (pause 9 seconds) Warrants and convertibles. A patent in the drawer. And the share of a firm that's nearly under."`)
   - **Fault:** Too short. Recalling three separate items—including a patent not discussed in this class—in 9 seconds is tight.

3. **Pause 36 — `(pause 17 seconds)`** (`"Question one. By the treasury stock approach, only with the warrants, what's a share worth? (pause 17 seconds) They bring ten crore. Ninety by one and a quarter, seventy-two rupees."`)
   - **Fault:** Too short (as currently worded). Because `"treasury stock approach"` wasn't named earlier, the listener spends half the pause figuring out which method is meant before doing `80 + (25L × 40) = 90`, `90 / 1.25 = 72`.
