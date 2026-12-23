# Blind Listening Review — ABM Lesson A05 (r7)

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

**What stuck cleanly:**
- **Why positional averages matter:** One extreme outlier (a ₹4 crore bungalow loan alongside ten ₹18L–₹28L home loans) drags the arithmetic mean to ₹56 lakh, more than double what ten of eleven borrowers actually took.
- **Raw Median:** Always sort from smallest to largest first (*sort first, cut the centre, ignore the giant at the gate*). Odd count = exact middle value; even count = average of the two middle values. Extreme outliers cannot spoil it.
- **Quartiles:** **Three** cuts divide a sorted dataset into four equal quarters (`Q1` = 25th percentile, `Q2` = 50th percentile = always equals the median, `Q3` = 75th percentile; never four quartiles). For a plain list, `Q1` sits at position `(n + 1) / 4` and `Q3` at `3(n + 1) / 4`.
- **Raw Mode:** Most frequent value; also works on non-numeric categories (housing, gold, vehicle, education loans). Two tied peaks = **bimodal** — never average the two tied peaks.
- **Grouped Median & Quartiles:** Build the less-than cumulative frequency column, locate `N/2` (median), `N/4` (`Q1`), or `3N/4` (`Q3`), and always use the **preceding** cumulative frequency (one rung before the median class — never the class's own CF, which turns the numerator negative). For **inclusive brackets** (`11–20`, `21–30`), subtract `0.5` from the lower limit (`21 → 20.5`) while keeping width `10`.
- **Grouped Mode:** Pick the modal class with highest frequency (`f1`), note preceding neighbour `f0` and succeeding neighbour `f2`, and apply `L + ((f1 − f0) / (2f1 − f0 − f2)) × h`. Needs equal width and exclusive boundaries; works even with open-ended top/bottom brackets.
- **Smudged missing frequency (Mode & Median):** Always peel off the lower boundary and class width first so the algebra stays small, solve for `f1`, `f2`, `f`, or `cf_prev`, and plug the answer back in to verify.
- **Empirical relation (moderately skewed distributions):** `Mode = 3 Median − 2 Mean` — an estimate, never an exact law. Never swap the weights into `2 Median − 3 Mean`.
- **Kota case study:** True lower boundary `20.5`, grouped median `27.5L`, grouped mode `28.5L`, empirical mode `23L`, and median surviving an open-ended `above 50 lakh` slab.

**What is still slightly fuzzy after one listen:**
- Nothing in the concepts, rules, or calculations is unclear. The smudged `f1` cross-multiplication (`0.6 × 2f1 = 1.2f1`, `0.6 × 28 = 16.8`) is naturally easiest with a pen in hand, but breaking it into short one-side-at-a-time steps and plugging `24` back in kept it completely followable by ear.

### 2. Does it feel like one connected class, or separate points stuck together?
It feels like **one smooth, tightly connected class** from start to finish:
- Opens cleanly from last class's cash-van harmonic mean (`40 km/h`) into Alka's eleven-loan sheet with the four-crore bungalow outlier.
- Every new tool answers a natural branch question: typical loan → raw median; four quarters → quartiles; most popular scheme/amount → raw mode; Kalpana's 80-loan quarter sheet → grouped median, `Q1`, `Q3`, grouped mode, and rain-smudged frequencies; `"That wraps up frequency tables — now for our fourth tool, when you do not have a table at all"` → empirical relation; and Chambal Bank's Kota audit pulls all four tools together.

No jarring topic jumps anywhere.

### 3. Where would I get lost or confused?
Nowhere would I have to stop or rewind in confusion.
- Every number needed for audio-only listening is spoken aloud cleanly — including all eleven waiting times (`2, 3, 5, 6, 8, 9, 10, 12, 15, 18, 20`) and all five rows of Kota's inclusive overdraft table (`4, 12, 20, 18, 6`).
- Every calculation, inclusive-boundary adjustment (`20.5`), and back-check matches cleanly (`28.15L`, `20.74L`, `37.50L`, `26.67L`, `f1 = 24`, `f2 = 8`, `f = 20`, `cf_prev = 28`, `27.5L`, `28.5L`, `23L`, and `-38L` when weights are swapped).
- Nothing breaks without looking at the screen.

### 4. Where does it feel clumsy, robotic, choppy, or repetitive when heard aloud?
Nowhere that hurts listening flow. The pacing, phrasing, memory cues, and Indian branch context feel natural, warm, and clear throughout.

### 5. Do the questions and pauses help, or break the flow?
They **genuinely help** and keep a calculation-heavy class active and confidence-building.
- Every major skill has an immediate practice pause (unsorted median, 11-item raw quartiles, grouped `Q3`, smudged `f2`, smudged `cf_prev`, backwards empirical median).
- The Kota five-question audit tests the exact inclusive-boundary and formula traps candidates trip over in CAIIB, and the six quick checks plus the 8-second closing recall lock in all four tools.
- All 18 pauses are worth keeping.

### 6. Suggested rewrites for items 2 to 4
None needed — no genuine confusion, topic jumps, or awkward lines found.

### 7. Scores out of 10 & Verdict
- **Clarity:** **9 / 10**
- **Flow between topics:** **9 / 10**
- **Exam preparation:** **9 / 10**
- **Likelihood to keep watching:** **9 / 10**

**Would I pay for a course of lessons like this?**
**Yes, without hesitation — and I would share this class with a branch colleague preparing for CAIIB.** It covers raw and grouped median, quartiles, mode, inclusive boundaries, smudged missing frequencies, and the empirical relation with crystal-clear basic-calculator steps and zero wasted words.

---

## Part 2: The Fixes

No edits needed.

---

## Part 3: The Pauses

No pause faults found. All 18 pauses withhold the answer until after the pause and give enough time to think or compute (including explicit `"Stop the video if you need longer"` / `"if you want a full minute"` cues on grouped `Q3`, smudged `f2`, and smudged `cf_prev`, plus 25-second windows on Kota grouped median and mode).
