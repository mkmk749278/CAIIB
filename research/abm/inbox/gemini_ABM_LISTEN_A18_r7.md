# Blind Listening Review — ABM Lesson A18 ("Two Columns Side by Side: Scatter Diagrams and Correlation")

---

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

**What stuck clearly:**
- **Scatter diagram first** (Alka and Dheeraj at Gomti Bank, Lucknow, checking 5 months of marketing spend vs new retail deposits): tells you four things before pressing a key — **direction** (positive/negative; flat horizontal line = no relationship), **strength**, **shape** (a tight **U-shaped curve** has a strong relationship yet scores near zero on straight-line `r`), and **outliers**.
- **Pearson correlation `r`** (product-moment): always between **-1 and +1** (anything like `+1.12` or `+1.20` is impossible), unit-free and unchanged by shifting or rescaling, symmetric (`r(X,Y) = r(Y,X)`), and **correlation never proves causation**.
- **Three ways to compute `r`**:
  1. Deviation method (`sum(dx·dy) / sqrt(sum(dx²) · sum(dy²))`)
  2. Covariance shortcut (`r = Cov(X,Y) / (SD_X · SD_Y)`), plus working backwards (`Cov = r · SD_X · SD_Y`) and sample (`n-1`) vs population (`n`) covariance.
  3. Raw column totals formula (`[n·sum(XY) - sum(X)·sum(Y)] / sqrt([n·sum(X²) - (sum X)²][n·sum(Y²) - (sum Y)²])`).
- **Spearman rank correlation `rho`**: for ranked data or monotonic curves; `1 - [6·sum(d²) / (n(n² - 1))]`; for ties, share the average rank and add `(m³ - m) / 12` to `sum(d²)` (`0.5` for a pair, `2` for a triple).
- **Coefficient of determination `r²`**: percentage of variation in `Y` linearly explained by `X` (always positive, `0` to `1`; never read `r` itself as the percentage explained — e.g., `r = -0.90` means `81%` explained, `19%` unexplained).
- **Standard Error of `r` vs Probable Error (`PE`)**:
  - `SE(r) = sqrt((1 - r²) / (n - 2))`, used for the `t`-test (`t = r / SE(r)`) and rough 95% CI (`r ± 1.96·SE`).
  - `PE = 0.6745 × (1 - r²) / sqrt(n)`; significant if `|r| > 6 × PE`, no evidence if `|r| < PE`.
- The **Amravati / Wainganga Bank** 5-question case study drilled every conceptual trap cleanly (U-curve, `r = +1.12` impossible, `r` vs `r²`, and `6 × PE`).

**What is fuzzy:**
- On the **two "Your turn on the board" exercises** (training hours vs complaints, and the 5 loan officers' tied ranks) and **Amravati Question 3** (gold-loan totals), the actual data pairs/totals were left on the screen and not spoken aloud — so listening on a phone, I could not work them out during the pause and had to wait for the answer.

---

### 2. Does it feel like one connected class, or separate points stuck together?

It feels like **one well-structured, connected class**. Starting from Lucknow's 5-month marketing-vs-deposits sheet and walking step by step from scatter plot → Pearson `r` → shortcuts → Spearman `rho` → `r²` → SE/PE → Amravati case study flows naturally with zero abrupt topic jumps.

---

### 3. Where would I get lost or confused?

Three places forced me to stop or skip the calculation because the numbers were only on the visual board and **not spoken aloud**:

1. **Practice Sum 1 (training hours vs customer complaints) — five pairs not spoken:**
   > *"The five pairs stand on the board: training hours rise from one to five while complaints drop from ten down to one. Work out Pearson r using the deviation method."*
   I never hear the three middle values of complaints (`Y`), so I cannot compute the mean, deviations, or `r` from audio alone.

2. **Practice Sum 2 (Spearman `rho` with tie) — neither rank column is spoken:**
   > *"Both rank columns stand on the board — column X has the tie at two point five, and column Y has all five distinct ranks. Compute Spearman rho with the tie adjustment."*
   Without hearing the five pairs of ranks, I cannot calculate a single rank difference `d` on audio.

3. **Amravati Case Question 3 (Pearson `r` from six totals) — four of the six totals are skipped before the pause:**
   > *"Question three stands on the board. Across five quarters of Wainganga Bank's gold-loan desk, X is turnaround time in hours and Y is customer satisfaction score, with all six column totals — n equal to five through sum of X times Y equal to one hundred thirty-four — shown on the card. Compute Pearson r from these totals."*
   Earlier in the class (`Shortcut two`), you read all six totals aloud and I followed easily. Here, skipping `sum of X = 15`, `sum of Y = 50`, `sum of X squared = 55`, and `sum of Y squared = 540` until *after* the pause makes it impossible to solve by ear.

*(Note: in Lucknow's worked deviation example too, the middle three values of X and Y are skipped, though that is less disruptive because the teacher walks straight through the totals without pausing for the student to compute them.)*

---

### 4. Where does it feel clumsy, robotic, choppy or repetitive when heard aloud?

**`"Before we..."` bridge is used three times** in the same lesson:
- *"Before we open today's sheet, let us clear the homework from last time on confidence intervals."*
- *"Before we calculate r, four rules about r, because questions are built on them."*
- *"Before we wrap up, try a quick recall without looking back."*

Dropping the second and third `"Before we..."` openers keeps the spoken transitions varied and crisp.

---

### 5. Do the questions and pauses help, or break the flow?

The **conceptual and audio-complete questions** (scatter diagram, covariance shortcuts, `r²` & `SE`, `t`-test, Amravati Q1/Q2/Q4/Q5) are genuinely helpful and well-timed, and none of the pauses leak their answers beforehand. Every question is worth keeping — **provided the missing numbers are read aloud** before the pauses in Practice Sum 1, Practice Sum 2, and Amravati Q3.

Two conceptual pauses felt slightly brisk: Amravati Q4 (`7 seconds` for three separate parts → **10 seconds**) and the final 4-tool recall (`8 seconds` → **10 seconds**).

---

### 6. How the teacher could say those bumpy places better

1. **Amravati Q3:** Read all six column totals aloud right before the pause (`n` = 5, `sum of X` = 15, `sum of Y` = 50, `sum of X squared` = 55, `sum of Y squared` = 540, `sum of X times Y` = 134), just like you did in Shortcut two.
2. **Board-only Practice Sums 1 and 2:** Read the five paired values aloud briefly before pausing so a student listening on a phone can actually try them. *(Not fabricating specific pairs in Part 2 since the individual pairs are not printed in the narration.)*
3. **Repeated `"Before we..."` bridges:** Change the second to *"First, four rules about r, because questions are built on them."* and the third to *"To close, try a quick recall without looking back."*

---

### 7. Scores out of 10 and buying verdict

- **Clarity:** 7 / 10 *(the teaching itself is 9/10, capped at 7 because three "Your turn" / case problems rely on unspoken board figures)*
- **Flow between topics:** 9 / 10
- **How well it prepares me for exam questions:** 9 / 10
- **How likely I am to keep watching:** 8 / 10
- **Overall:** **7 / 10** *(capped at 7 due to the three unspoken-data drills; once those figures are read aloud and the repeated bridges trimmed, this is easily a 9/10 class)*

**Would I pay for a course of lessons like this?**
**Yes — especially once the board-only problem numbers are spoken aloud.** The teaching of scatter diagrams, `r` vs `r²`, covariance shortcuts, Spearman ties, and `SE` vs `PE` on a basic 8-function calculator is genuinely outstanding for CAIIB ABM.

---

## Part 2: The Fixes

1.
OLD: "Question three stands on the board. Across five quarters of Wainganga Bank's gold-loan desk, X is turnaround time in hours and Y is customer satisfaction score, with all six column totals — n equal to five through sum of X times Y equal to one hundred thirty-four — shown on the card. Compute Pearson r from these totals."
NEW: "Question three stands on the board. Across five quarters of Wainganga Bank's gold-loan desk, X is turnaround time in hours and Y is customer satisfaction score. The six totals are n equal to five, sum of X equal to fifteen, sum of Y equal to fifty, sum of X squared equal to fifty-five, sum of Y squared equal to five hundred forty, and sum of X times Y equal to one hundred thirty-four. Compute Pearson r from these totals."
WHY: Reads all six column totals aloud so a listener can actually compute Pearson r during the pause without relying on the screen.

2.
OLD: "Before we calculate r, four rules about r, because questions are built on them."
NEW: "First, four rules about r, because questions are built on them."
WHY: Removes a repeated "Before we" bridge.

3.
OLD: "Before we wrap up, try a quick recall without looking back."
NEW: "To close, try a quick recall without looking back."
WHY: Removes the third "Before we" bridge in the class.

*(Note for the script author: in the two earlier "Your turn on the board" sums — training hours vs customer complaints, and the five loan officers' tied ranks — please also read the five paired values aloud from the board so those two drills work on audio alone.)*

**Pause adjustments needed:**
- Amravati case Question four (`What is wrong with each claim, and what is the true explained percentage?`): increase from 7 seconds to **10 seconds**.
- Closing recall (`Name the four main tools we used today to judge how two columns move together.`): increase from 8 seconds to **10 seconds**.

---

## Part 3: The Pauses

No pause has its answer already given in the lines before it. Two pauses are slightly short to think comfortably on audio (and note that the three board-only drills above cannot be solved during their 15-second pauses unless the input numbers are read aloud):

1. **Amravati case Question four — `r = -0.90` two claims + explained percentage (`pause 7 seconds`):** Asks three separate things (fault in claim one, fault in claim two, and true `r²` percentage); needs **10 seconds**.
2. **Closing four-tool recall (`pause 8 seconds`):** Asks to recall all four main tools from a full statistics chapter; needs **10 seconds**.
