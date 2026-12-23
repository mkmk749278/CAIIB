# Blind Listening Review — ABM Lesson A13 (`r7`)

## Part 1: The Student

### 1. What I remember after listening once (and what is fuzzy)
- **What stuck clearly:**
  - **Credit Expected Loss (EL):** `EL = PD × LGD × EAD`. The big trap is when a question gives the **Recovery Rate** instead of LGD — subtract recovery from 100% first ("recovery is what you save; LGD is what you lose"). **Expected Loss** is covered by loan interest pricing and provisions; **Unexpected Loss** is absorbed by regulatory capital. If a borrower has an undrawn limit, add `CCF × undrawn` to the drawn amount to get EAD (unless the bank cancels the undrawn limit in time).
  - **Value at Risk (VaR):** Maximum expected loss over a holding period at a confidence level under normal market conditions. It is strictly **one-tailed** (left loss tail only), so never use 1.96 or 2.58: use **1.645** (or 1.65 if stated) for 95%, **2.33** for 99%, and **1.28** for 90%.
  - **1-day parametric VaR:** `Position × z × daily volatility`.
  - **Scaling time:** Multi-day VaR scales by `√days`, never linearly (10-day VaR = `1-day VaR × √10`). Going the other way from monthly volatility to daily volatility divides by `√(trading days)` — e.g., divide by `√25 = 5`, never by 25.
  - **Mean-adjusted VaR:** For a longer horizon with a positive expected return (`μ`), subtract `μ` from `z × σ` before multiplying by portfolio value.
  - **Three VaR methods:** Parametric (variance-covariance / correlation — assumes bell curve), Historical simulation (past real prices, no bell curve), and Monte Carlo simulation (computer-generated random price paths).
  - **Options & Put-Call Parity:** European options are exercised only at expiry; American options any time up to expiry. Payoff at expiry can never be negative (floor is zero). Option price = Intrinsic Value + Time Value. Higher volatility raises **both** call and put prices. **Put-Call Parity** holds as an exact equality for **European options only**: `Call + PV(K) = Put + Spot`, where `PV(K) = K × e^(-rT)`.
  - **Pricing models & Greeks:** **Black-Scholes** uses 5 inputs (Spot, Strike, Time to expiry, Risk-free rate, Volatility — *not* expected stock growth rate). **Binomial model** moves step by step like a two-branch tree. Greeks: **Delta** (share price), **Vega** (volatility), **Theta** (time decay).
- **What is fuzzy:**
  - In the short recap of the parametric method, the phrase *"combines each holding's sensitivity with volatilities and correlations"* sounded a bit technical after office hours, though I understood the main contrast between the three VaR methods without losing the thread.

### 2. Flow and topic transitions
- It feels like one connected class rather than separate notes pasted together. Starting with the normal-curve homework from the last lesson and having Alka walk across three desks in the same Lucknow branch (Dheeraj's credit desk → Farooq's treasury desk → Kalpana's options quote) gave a natural reason for why all three topics belong in one session.
- Moving to the Kolkata branch at the end for the five-question review felt clean and purposeful. No jarring jumps where I thought "why are we talking about this now?"

### 3. Places where I got lost or confused
- None that made me stop or rewind. Every worked calculation was walked through key-by-key on a basic calculator, and the second-way verification checks caught any chance of losing track of decimals or units (crore vs. lakh).

### 4. Clumsy, robotic, choppy, or repetitive lines
- Overall it sounds natural and easy to listen to aloud. The four hooks are repeated only at the right checkpoints and tied together at the end. No lines felt robotic or choppy enough to distract me.

### 5. Questions and pauses
- The questions and pauses genuinely helped — especially the basic-calculator drills and the Kolkata branch review, which forced me to actually test whether I could spot the recovery-rate trap, the `√days` rule, and the Put-Call Parity balance scale on my own.
- Worth keeping: all of them. The pause lengths matched the difficulty of each question (short 4–8s pauses for quick recall, 10–22s pauses for calculator sums).

### 6. Suggestions for places in 2 to 4
- No rewrites needed; no line broke clarity or flow enough to warrant changing.

### 7. Scores out of 10 & Verdict
- **Clarity:** 9/10
- **Flow between topics:** 9/10
- **Exam preparation:** 9/10
- **Likelihood to keep watching:** 9/10
- **Would I pay for a course of lessons like this?** Yes. Covering Expected Loss, all four VaR exam variations, and Put-Call Parity with basic-calculator keystrokes and realistic exam traps in one coherent session saves hours of textbook confusion and directly prepares me for CAIIB ABM numericals and MCQs.

---

## Part 2: The Fixes

No edits needed — no faults found that would make a first-time listener stop, rewind, or misapply a formula.

---

## Part 3: The Pauses

No pause faults found — none of the answers are given away prematurely, and every pause gives enough time for the mental or calculator step asked.
