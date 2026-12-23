# Blind Listening Review — ABM A08 (r6)

## Part 1: The Student

### 1. What I actually remember vs. what is fuzzy

**What stuck after one listen:**
- Two portfolios can share the exact same mean and standard deviation yet carry very different risk because of **shape**: **skewness** (S for sideways tilt) and **kurtosis** (peak and tail heaviness).
- Skewness is always named after the **long tail**, never the hump:
  - Symmetrical: Mean = Median = Mode, skewness = 0.
  - Positively (right) skewed: tail stretches right, bulk sits on the left, **Mean > Median > Mode**.
  - Negatively (left) skewed: tail stretches left, bulk sits on the right, **Mean < Median < Mode**.
- **Karl Pearson's skewness:** `(Mean − Mode) / SD`, or when mode is ill-defined (bimodal), `3 × (Mean − Median) / SD` (always lies between −3 and +3; subtract first on a basic calculator, and you can undo it backwards to find a missing mean).
- **Bowley's quartile skewness:** `(Q3 + Q1 − 2×Median) / (Q3 − Q1)` (or `(upper gap − lower gap) / (upper gap + lower gap)`). Lies between −1 and +1, works on **open-ended tables**, uses only the middle 50%.
- **Moment skewness:** `beta-1 = mu-3² / mu-2³`. Because it is a squared ratio, `beta-1` is **never negative**—always read the direction of skew from the sign of `mu-3` (and `gamma-1 = ±√beta-1 = mu-3 / SD³`).
- **Kurtosis:** `beta-2 = mu-4 / mu-2²` (must square `mu-2`!). Normal **mesokurtic** bell has `beta-2 = 3` and excess kurtosis `gamma-2 = beta-2 − 3 = 0`. **Leptokurtic** (`beta-2 > 3`, positive excess) = tall, sharp peak with fatter tails (crisis shocks). **Platykurtic** (`beta-2 < 3`, negative excess) = flat plate, thinner tails.

**What is fuzzy after one listen:**
- Keeping all seven Greek symbols straight in my head (`mu-2`, `mu-3`, `mu-4`, `beta-1`, `gamma-1`, `beta-2`, `gamma-2`) late in the lesson—after office hours on a phone, they start blending together by the Guwahati case study.
- The exact wording of the definition `"central moments — averages of powers of deviations from the mean"` went over my head until `mu-2` was linked back to variance.

---

### 2. Connected class or separate points stuck together? (Topic jumps)

This feels like **one very well-connected class**. Every new formula arrives because a real branch problem broke the previous tool:
- Identical mean & SD → need skewness.
- Bimodal deposit table → Karl Pearson mode formula breaks → switch to median formula.
- Open-ended deposit slab ("above 50 lakh") → Karl Pearson stops dead → switch to Bowley's quartiles.
- Symmetrical curves with same variance still blowing up in a shock → switch to kurtosis.

No jarring topic jumps at all—the structural flow is a genuine strength of this lesson.

---

### 3. Where I would get lost or confused (stop/rewind spots)

1. **Dense math phrasing when introducing central moments:**
   - `"Karl Pearson and Bowley rely on averages or quartiles, yet quantitative risk teams also measure shape directly from central moments — averages of powers of deviations from the mean."`
   - *Why it confused me:* `"averages of powers of deviations from the mean"` is heavy textbook language on a phone after work. I only understood it two sentences later when `mu-2` was tied to variance.
2. **Rushed four-digit calculator sum in the Guwahati case study (STOP/REWIND SPOT):**
   - `"Question three for Tapan: using Fund Alpha's moments — mu-two equal to thirty-six and mu-four equal to four thousand five hundred thirty-six — calculate kurtosis beta-two, state the excess kurtosis, and classify the curve. (pause 15 seconds)"`
   - *Why it confused me:* Squaring 36 (`1,296`), remembering it, dividing `4,536` by `1,296`, subtracting 3, and naming the curve in 15 seconds with no reminder to pause forced me to stop the audio.
3. **Rapid three-statement trick question in the quick checks (STOP/REWIND SPOT):**
   - `"Question one: a test prints three statements — first, distortion from a symmetrical bell curve is kurtosis; second, kurtosis measures only flatness; third, skewness measures peakedness. Which of those three statements is correct? (pause 7 seconds)"`
   - *Why it confused me:* Hearing three swapped definitions back-to-back on audio and verifying all three are false in just 7 seconds is too fast—I had to rewind to hear statement two again.

---

### 4. Where it feels clumsy, robotic, choppy, or repetitive aloud

- **Back-to-back `"Before we..."` bridges at the end:**
  - `"Before we close the notebook, six quick checks in the style of past papers."`
  - `"Before we pack away today's shape sheets, pull the four tools we built today back from memory first."`
  - Hearing two closing sections start with `"Before we..."` right next to each other feels repetitive and slightly drags out the ending.
- **Heavy density of Greek letters in the second half:** Putting all four skewness methods, all of kurtosis, a 5-question Guwahati case study, 6 rapid-fire checks, a 4-tool closing recall, and a homework sum into one sitting feels slightly exhausting near the end, even though each piece is well explained.

---

### 5. Questions and pauses: what works and what breaks flow

- **Worth keeping:** The worked examples with back-checks, the Karl Pearson forward/back-solve drills, the Bowley two-gap method, and the Guwahati Fund Alpha vs. Fund Beta comparison are genuinely excellent and build real exam confidence.
- **Needs fixing:** Four pauses in the second half are too short for a phone listener (see Part 3): the kurtosis practice sum (12s), Guwahati Question 3 (15s for `36²` and `4536 / 1296`), the 3-statement trap check (7s), and the 4-tool closing recall (8s).

---

### 6. How the teacher could say it better (see Part 2 for exact edits)

- Replace `"averages of powers of deviations from the mean"` with plain spoken words.
- Add a brief `"pause the video"` cue before the multi-step kurtosis calculator sums (`mu-2 = 6, mu-4 = 90` and `mu-2 = 36, mu-4 = 4536`).
- Vary the second `"Before we..."` closing bridge so the ending feels crisp instead of repetitive.

---

### 7. Scores out of 10 & Buying Decision

- **Clarity:** **7/10** (capped at 7 because the rushed 15-second `4536 / 1296` sum and the 7-second three-statement trap made me stop/rewind; conceptually, the teaching clarity is 8.5/10).
- **Flow between topics:** **8.5/10** (every tool is motivated by the exact limitation of the previous one—one of the cleanest progressions I've heard).
- **Exam preparation:** **9/10** (covers every CAIIB formula, bound, back-solve, calculator keystroke, and exam trap like `beta-1 ≥ 0`, squaring `mu-2`, and `beta-2 = 3` vs. excess = 0).
- **Likelihood to keep watching:** **8/10** (very reassuring and practical; I'd definitely keep watching, just hitting pause on the bigger calculator sums).
- **Would I pay for a course like this?** **Yes, definitely.** This takes one of the scariest Greek-letter chapters in Module A and makes every single formula logical on a basic 12-digit calculator. Give a few extra seconds on the harder second-half pauses and it is an easy 9/10 lesson.

---

## Part 2: The Fixes

1.
OLD: "Karl Pearson and Bowley rely on averages or quartiles, yet quantitative risk teams also measure shape directly from central moments — averages of powers of deviations from the mean."
NEW: "Karl Pearson and Bowley use averages or quartiles, while risk teams also measure shape from central moments, which simply average the squared, cubed, or fourth power gaps from the mean."
Why: Replaces heavy textbook phrasing with plain spoken words a branch officer can picture immediately.

2.
OLD: "Your turn on the basic calculator: a branch deposit-flow series has second central moment mu-two equal to six, and fourth central moment mu-four equal to ninety. Calculate beta-two, find the excess kurtosis, and classify the peak shape."
NEW: "Your turn on the calculator, and pause the video if you need a moment. A branch deposit flow series has second central moment mu two equal to six, and fourth central moment mu four equal to ninety. Calculate beta two, find the excess kurtosis, and classify the peak shape."
Why: Prompts the phone listener to pause before a three-step calculation and classification.

3.
OLD: "Question three for Tapan: using Fund Alpha's moments — mu-two equal to thirty-six and mu-four equal to four thousand five hundred thirty-six — calculate kurtosis beta-two, state the excess kurtosis, and classify the curve."
NEW: "Question three for Tapan, and pause here for the bigger numbers. Using Fund Alpha's moments, mu two equal to thirty six and mu four equal to four thousand five hundred thirty six, calculate kurtosis beta two, state the excess kurtosis, and classify the curve."
Why: Warns the listener to pause before squaring thirty six and dividing four thousand five hundred thirty six on a basic calculator.

4.
OLD: "Before we pack away today's shape sheets, pull the four tools we built today back from memory first."
NEW: "Now put your pen down for a moment and pull the four tools we built today back from memory."
Why: Removes the back-to-back "Before we" closing bridge right after "Before we close the notebook".

**Pauses needing more time:**
- Kurtosis practice sum (`mu-2 = 6, mu-4 = 90`): needs 18 seconds.
- Guwahati Question three (`mu-2 = 36, mu-4 = 4,536`): needs 25 seconds.
- Quick check Question one (three-statement kurtosis/skewness trap): needs 12 seconds.
- Quick check Question six (why Bowley works on open-ended tables): needs 8 seconds.
- Closing four-tool recall: needs 12 seconds.

---

## Part 3: The Pauses (Faults Only)

1. **`(pause 12 seconds)` — Kurtosis practice sum (`"Your turn on the basic calculator: a branch deposit-flow series has second central moment mu-two equal to six, and fourth central moment mu-four equal to ninety. Calculate beta-two, find the excess kurtosis, and classify the peak shape."`):** Too short to square 6, divide 90 by 36, subtract 3, and name the shape on a phone calculator. Needs 18 seconds.
2. **`(pause 15 seconds)` — Guwahati Question three (`"using Fund Alpha's moments — mu-two equal to thirty-six and mu-four equal to four thousand five hundred thirty-six — calculate kurtosis beta-two, state the excess kurtosis, and classify the curve."`):** Too short for squaring a two-digit number (`36 × 36 = 1,296`), dividing a four-digit number (`4,536 ÷ 1,296`), subtracting 3, and classifying the curve without a prompt to pause. Needs 25 seconds.
3. **`(pause 7 seconds)` — Quick check Question one (`"a test prints three statements — first, distortion from a symmetrical bell curve is kurtosis; second, kurtosis measures only flatness; third, skewness measures peakedness. Which of those three statements is correct?"`):** Too short to verify three swapped definitions in your head on audio and catch that none are correct. Needs 12 seconds.
4. **`(pause 5 seconds)` — Quick check Question six (`"why can Bowley's coefficient of skewness still be calculated on an open-ended income table where Karl Pearson's skewness fails?"`):** Slightly too short to mentally form a "why" explanation aloud. Needs 8 seconds.
5. **`(pause 8 seconds)` — Closing recall (`"pull the four tools we built today back from memory first."`):** Too short to recall all four distinct tools cleanly from memory. Needs 12 seconds.
