# Blind Listening Review — ABM Lesson A06 (r7)

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

**What stuck cleanly:**
- **Dispersion (spread/scatter):** Two branches can have the exact same average loan (`₹25 lakh`) while carrying completely different risk (Lucknow Main `20–30 lakh` vs. Kanpur Road `2–95 lakh`).
- **Absolute vs. Relative measures:** *Absolute keeps the unit; relative drops the unit to compare.* Whenever datasets have different units (rupees vs. days) or very different averages, use a relative coefficient; a smaller coefficient always signals greater consistency.
- **Range & Coefficient of Range:**
  - `Range = Largest − Smallest` (for a closed continuous grouped table, highest upper limit minus lowest lower limit).
  - `Coefficient of Range = (L − S) / (L + S)` (can also double-check via half-range divided by mid-range, which is half of their sum).
  - Quick for treasury screens, but wrecked by a single outlier and impossible on open-ended tables.
- **Interquartile Range (IQR), Quartile Deviation (QD), & Coefficient of QD:**
  - `IQR (quartile range) = Q3 − Q1` (the whole middle 50% box).
  - `QD (semi-interquartile range) = (Q3 − Q1) / 2` (half the box — never forget to divide by 2 for QD, and never divide by 2 for IQR).
  - `Coefficient of QD = (Q3 − Q1) / (Q3 + Q1)` (*difference over sum builds both range and quartile coefficients*, also checked via QD divided by mid-quartile).
  - Two major exam strengths: extreme outliers cannot budge it, and it is the only standard measure of dispersion that works on an open-ended table. Trade-off: ignores the bottom 25% and top 25%.
- **Mean Deviation (MD) & Coefficient of MD:**
  - Mean of absolute (unsigned) deviations from the mean or median (dropping minus signs so deviations don't cancel to zero).
  - `Coefficient of MD = MD / exact average used`.
  - Key exam rule: **Mean deviation is always smallest when measured from the median.**
  - Limitation: artificially ignoring plus/minus signs prevents algebraic combination across branches and fails on open-ended tables — setting up variance and standard deviation next class.
- **Outlier fence rule & exam twist:** If Range is absent from options for "most affected by extreme values", pick **Variance** (squaring exaggerates far values). To test for an outlier: `1.5 × IQR` below `Q1` and above `Q3`; anything outside those fences is an outlier.

**What is still slightly fuzzy after one listen:**
- Nothing in the concepts, formulas, or calculations is unclear. On a phone after office, the four-row grouped mean deviation table (`10–20` to `40–50`) moves at a brisk pace, though the symmetry around `30 lakh` makes it easy to follow without rewinding.

### 2. Does it feel like one connected class, or separate points stuck together?
It feels like **one tightly connected class** from start to finish. Every new tool is introduced to fix a flaw in the previous one:
- Same average, different spread → Absolute vs. Relative dispersion.
- Fastest check → Range, broken by one 68-day court-stuck outlier.
- Trim the outer quarters → IQR and Quartile Deviation, which ignores half the branch.
- Listen to every observation → Mean Deviation (from mean, median, and grouped table), whose sign-dropping blocks algebra → bridge to Variance and SD next class.
- Everything locks together cleanly in the Betwa Bank Jhansi case study and the six quick checks (with the brief outlier-fence check cleanly framed via `"Back to our quick checks."`).

No jarring topic jumps anywhere.

### 3. Where would I get lost or confused?
Nowhere would I have to stop or rewind in confusion.
- The opening homework check (`three median minus two mean`) is stated clearly before the numbers.
- Both `mid-range` and `mid-quartile` are explicitly defined as half of the sum during the double-checks.
- Every unit (days, lakh rupees, hours) is stated upfront, and every basic-calculator step and back-check matches cleanly (including `8/28 = 0.2857`, `14/38 = 0.3684`, `18 + 12 = 30 < 35`, and `70/90 = 0.78`).
- Every reference to "on the board" repeats the exact figures aloud so nothing breaks on audio alone.

### 4. Where does it feel clumsy, robotic, choppy, or repetitive when heard aloud?
Nowhere that interrupts listening. The voice, pacing, memory cues, and Indian banking examples sound natural and conversational throughout.

### 5. Do the questions and pauses help, or break the flow?
They **genuinely help** and keep me actively calculating instead of zoning out.
- The mid-lesson calculator prompts reinforce every formula right after it's taught (Range & Coeff, QD & Coeff, and the 25-second Mean Deviation check).
- The Jhansi five-question case study directly proves *why* Quartile Deviation catches what Range gets fooled by (`0.2857` vs. `0.3684` despite a 40-day vs. 24-day range).
- The six quick checks, the `1.5 × IQR` outlier fence check, and the 8-second closing recall cover every classic exam trap cleanly.
- All 16 pauses are worth keeping.

### 6. Suggested rewrites for items 2 to 4
None needed — no genuine confusion, topic jumps, or awkward lines found.

### 7. Scores out of 10 & Verdict
- **Clarity:** **9 / 10**
- **Flow between topics:** **9 / 10**
- **Exam preparation:** **9 / 10**
- **Likelihood to keep watching:** **9 / 10**

**Would I pay for a course of lessons like this?**
**Yes — and I would happily share this lesson with a friend sitting CAIIB.** It makes dispersion feel intuitive rather than mechanical, nails the exact traps candidates lose marks on (IQR vs. QD, difference-over-sum, minimum MD at the median, open-ended tables, and the `1.5 × IQR` outlier fence), and keeps every calculation doable on a basic exam calculator.

---

## Part 2: The Fixes

No edits needed.

---

## Part 3: The Pauses

No pause faults found. All 16 pauses withhold the answer until after the pause and give comfortable thinking/calculator time (including 25 seconds for the 4-number Mean Deviation calculation and the dual-desk Jhansi Coefficient of QD comparison, and 15 seconds for the `1.5 × IQR` outlier fence calculation).
