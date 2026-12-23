# Blind Listening Review — ABM Lesson A08 (r7)

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

**What stuck cleanly:**
- Two loan portfolios can have the exact same mean (₹24 lakh) and exact same standard deviation (₹6 lakh) yet carry very different risk because of **shape**: **skewness** (*S for sideways tilt*) and **kurtosis** (*peak and tail heaviness*).
- **Skewness is always named after the long tail, never the hump:**
  - Symmetrical: Mean = Median = Mode, skewness = 0 (like normal weekday cash-counter token times around 4 minutes).
  - Positively (right) skewed: long tail to the right, bulk of accounts on the left, **Mean > Median > Mode** (home-loan / default-loss sheets).
  - Negatively (left) skewed: long tail to the left, bulk on the right, **Mean < Median < Mode** (retail borrower credit scores).
- **Karl Pearson's skewness:**
  - Mode form: `(Mean − Mode) / SD`.
  - Median form (when bimodal / mode is ill-defined): `3 × (Mean − Median) / SD`, always between `−3` and `+3`. On a basic calculator, subtract `Mean − Median` and hit `=` first before multiplying by 3; can also be undone backwards to find a missing mean.
- **Bowley's quartile skewness:** `(Upper gap − Lower gap) / (Upper gap + Lower gap)` = `(Q3 + Q1 − 2 × Median) / (Q3 − Q1)`. Lies between `−1` and `+1`, works on **open-ended tables** (like "above 50 lakh") where Karl Pearson fails, and ignores the outer 25% at each end.
- **Moment skewness:** `mu-2` is variance (`SD²`), `mu-3` keeps minus signs, and `beta-1 = mu-3² / mu-2³`. Because `beta-1` is squared, it is **never negative** — always take the direction of skew from the sign of `mu-3` (and `gamma-1 = ±√beta-1 = mu-3 / SD³`).
- **Kurtosis:** Ones (`beta-1`, `gamma-1`) are skewness; twos (`beta-2`, `gamma-2`) are kurtosis. `beta-2 = mu-4 / mu-2²` (must square `mu-2`!). Normal **mesokurtic** bell has `beta-2 = 3` and excess kurtosis `gamma-2 = beta-2 − 3 = 0`. **Leptokurtic** (`beta-2 > 3`, positive excess, *leaping tall and thin*) has fatter tails and crisis shock risk. **Platykurtic** (`beta-2 < 3`, negative excess, *flat plate*) has thinner tails.
- **Guwahati bond-fund case:** Same SD (`6 bps`, `mu-2 = 36`, `mu-2² = 1,296`), yet Fund Alpha is positively skewed (`+1.00`) and leptokurtic (`beta-2 = 3.50`, heavier tail-shock risk) while Fund Beta is platykurtic (`beta-2 = 2.50`).

**What is still slightly fuzzy after one listen:**
- Nothing in the concepts or formulas is unclear. The only mild after-office effort is remembering to pause and keep `mu-2`, `mu-3`, and `mu-4` straight if I haven't written the four formulas down yet—but the explicit signpost (`"beta-one and gamma-one belonged to skewness, and now beta-two and gamma-two belong to kurtosis"`) makes it easy to anchor on a single listen.

### 2. Does it feel like one connected class, or separate points stuck together?
It feels like **one tightly connected class** from start to finish. Every new tool arrives because a real branch sheet breaks the previous one:
- Same mean and SD on two loan-loss sheets → need skewness.
- Bimodal deposit table → mode breaks → Karl Pearson median formula (and backwards sum).
- Open-ended term-deposit slab ("above fifty lakh") → mean/SD break → Bowley's quartiles.
- Risk team printout with central moments → `beta-1` and `gamma-1`.
- Two symmetrical portfolios with same variance where one still blows up in a shock → kurtosis (`beta-2` and `gamma-2`).
- Everything comes together cleanly in the Guwahati bond-fund case and six quick checks.

No jarring topic jumps anywhere.

### 3. Where would I get lost or confused?
Nowhere would I have to stop or rewind in confusion.
- Every formula is introduced in plain English before symbols appear.
- Every single basic-calculator sequence (with no square or cube key) is walked through step by step and verified a second way.
- Every number, subtraction, ratio, and back-check matches cleanly (including `36² = 1,296`, `4,536 / 1,296 = 3.50`, `3,240 / 1,296 = 2.50`, and the homework sum `1,875 / 625 = 3`).
- Every reference to "on the board" still gives all the exact figures aloud, so nothing breaks on audio alone.

### 4. Where does it feel clumsy, robotic, choppy, or repetitive when heard aloud?
Nowhere that hurts listening flow. The pacing, phrasing, Indian branch context, and transitions sound natural and conversational, like a good live teacher explaining at a whiteboard.

### 5. Do the questions and pauses help, or break the flow?
They **genuinely help** and keep me alert after a long branch day.
- The mid-lesson calculator prompts force me to actually press the keys on a basic calculator (catching order-of-operations mistakes on Karl Pearson's median formula and squaring `mu-2` for kurtosis).
- The Guwahati five-question case builds directly from one step to the next (reusing `1,296` from Q3 in Q4, which feels realistic and respectful of my time).
- The six past-paper quick checks and the 12-second active-recall pause at the end lock in every major exam trap (`beta-1` sign from `mu-3`, `beta-2 = 3` vs excess kurtosis `= 0`, skewness named after the tail, Bowley on open-ended tables).
- All 18 pauses are worth keeping.

### 6. Suggested rewrites for items 2 to 4
None needed — no genuine confusion, topic jumps, or awkward lines found.

### 7. Scores out of 10 & Verdict
- **Clarity:** **9 / 10**
- **Flow between topics:** **9 / 10**
- **Exam preparation:** **9 / 10**
- **Likelihood to keep watching:** **9 / 10**

**Would I pay for a course of lessons like this?**
**Yes, without hesitation — and I would share this class with a branch colleague preparing for CAIIB.** It turns a formula-heavy statistics chapter (skewness, quartiles, central moments, kurtosis) into a logical story where every formula has a clear reason to exist, every basic-calculator keystroke is checked twice, and every common exam trap is nailed down without wasting a minute.

---

## Part 2: The Fixes

No edits needed.

---

## Part 3: The Pauses

No pause faults found. All 18 pauses withhold the answer until after the pause and give sufficient time to think or compute (including explicit pause-the-video cues and 15–25 second windows for the heavier moment/kurtosis calculations and 12 seconds for the three-statement definition-swap check).
