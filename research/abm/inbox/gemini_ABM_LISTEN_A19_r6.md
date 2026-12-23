# Blind Listening Review — ABM Lesson A19 (Round 6)

## Part 1: the student

### 1. What I remember after one listen (and what is fuzzy)

**What stuck with me:**

- **Why regression instead of correlation:** Correlation only says two columns move together; regression gives an actual rupee forecast (\$\hat{Y} = a + b_{yx} X\$). Ordinary least squares squares vertical misses so plus and minus errors do not cancel out.
- **One rule for every slope formula:** When predicting \$Y\$ from \$X\$ (\$b_{yx}\$), \$X\$ sits at the bottom — cross products over squared \$X\$ gaps, covariance over variance of \$X\$ (always square the standard deviation!), or \$r \times s_Y / s_X\$. When predicting \$X\$ from \$Y\$ (\$b_{xy}\$), \$Y\$ goes to the bottom.
- **Intercept & crossing point:** Both regression lines always pass through \$(\bar{X}, \bar{Y})\$, so intercept \$= \bar{Y} - b_{yx}\bar{X}\$ (or \$\bar{X} - b_{xy}\bar{Y}\$), and solving two regression equations together gives both means.
- **Units & jumbled equations:** \$X\$ and \$Y\$ do not need the same unit (lakh vs. crore is fine). Isolate \$Y\$ alone on the left first; if the question only asks for a change in \$Y\$, the intercept drops out.
- **Reverse line, angles & correlation check:** You cannot just flip \$Y\$ on \$X\$ algebraically unless \$r = \pm 1\$, because \$X\$ on \$Y\$ shrinks horizontal errors. Correlation \$r = \sqrt{b_{yx} \times b_{xy}}\$, carries the common sign of both slopes, and \$b_{yx} \times b_{xy}\$ can never exceed 1 (swap unlabeled lines if their product exceeds 1). Zero correlation = 90° angle; \$\pm 1\$ = one merged line.
- **Standard Error of Estimate & Extrapolation:** Measures the typical forecast miss around the line; always divide Sum of Squared Errors by \$n - 2\$ (two degrees of freedom lost for intercept and slope). Never forecast far outside the observed \$X\$ range (50 lakh on 2–10 lakh data = risky extrapolation).

**What is fuzzy:**

- **The late-added raw-totals slope formula** (\$\frac{n\sum XY - \sum X \sum Y}{n\sum X^2 - (\sum X)^2}\$): It dropped in out of nowhere right before the Jagdalpur case study, and the 14-second pause was nowhere near enough to run seven basic-calculator steps, so the answer flew past before I finished the numerator.
- **The 95% forecast band (`1.96 × SE`)**: I got the idea (`50 ± 1.96 × 3`), though the 8-second pause cut me off before I could finish subtracting and adding `5.88` on my calculator.

---

### 2. Connected class or separate points stuck together? (Every jump)

The core Gomti Bank Lucknow arc and the Indravati Bank Jagdalpur case study flow really well together — introducing the slope formulas one by one as each new sheet arrives works great. Two clearly late-added inserts break the flow:

1. **95% confidence band wedged between the Lucknow Standard Error calculation and its `"Try one yourself"` drill:**

   > "Kalpana wants more than "usually". She wants a band that is right nineteen times out of twenty. With many branches in the data, we take one point nine six standard errors on each side. So if a forecast is fifty crore, and the standard error is three crore, what is the band for ninety-five per cent? (pause 8 seconds) Five point eight eight on each side. From forty-four point one two to fifty-five point eight eight crore. Try one yourself: a branch analyst fits a simple linear regression across six branches and gets a sum of squared errors equal to sixteen — what is the standard error of estimate? (pause 10 seconds)" Because the 95% band was inserted right before *"Try one yourself,"* hearing *"Try one yourself"* makes you expect another 95% band question — instead it snaps back to the earlier SSE-to-SE formula.

2. **Fourth slope formula (raw totals) tacked on right after Extrapolation and right before Jagdalpur:**

   > "Before our branch case study, one more shortcut for the slope. Sometimes the paper does not give you the gaps from the mean, only plain totals." We finished slopes way back in the first half of the class, moved through reverse lines, correlation, Standard Error of Estimate, and extrapolation (`"Before we step out of Lucknow..."`), and then right on the doorstep of Jagdalpur we jump all the way back to a fourth slope formula. It feels pasted in late.

---

### 3. Where I got lost or confused

1. **Seven-step raw-totals slope drill crammed into 14 seconds with no "stop the video" cue (I would stop/rewind here):**

   > "Try it. Five branches. Sum of X is fifteen, sum of Y is forty, sum of XY is one hundred forty, and sum of X squared is fifty-five. What is the slope? (pause 14 seconds)" On a basic 8-function calculator with no brackets, you have to compute `5 × 140 = 700`, `15 × 40 = 600`, `700 − 600 = 100`, `5 × 55 = 275`, `15 × 15 = 225`, `275 − 225 = 50`, and `100 ÷ 50 = 2`. Doing that in 14 seconds on a phone after work without being told to pause the video is impossible — I was still on `15 × 40` when the voice gave the answer.

2. **Three-step 95% band calculation crammed into 8 seconds (I would stop/rewind here):**

   > "So if a forecast is fifty crore, and the standard error is three crore, what is the band for ninety-five per cent? (pause 8 seconds)" Keying `1.96 × 3 = 5.88`, then `50 − 5.88 = 44.12` and `50 + 5.88 = 55.88` on a basic calculator cannot be done in 8 seconds.

---

### 4. Clumsy, robotic, choppy, or repetitive lines aloud

1. **Choppy staccato delivery on the late-added raw-totals drill:**

   > "Try it. Five branches. Sum of X is fifteen, sum of Y is forty, sum of XY is one hundred forty, and sum of X squared is fifty-five. What is the slope? (pause 14 seconds)" *"Try it. Five branches."* sounds clipped and hurried compared to the warm, unhurried teaching voice in the rest of the lesson.

2. **Back-to-back `"Before..."` transitions right before Jagdalpur:**

   - *"Before we step out of Lucknow, Farooq jokes..."*
   - *"Before our branch case study, one more shortcut for the slope."* Stacking two `"Before..."` bridges right next to each other makes the raw-totals block feel bolted on.

---

### 5. Questions and pauses — helpful or flow-breaking?

Most of the drills and pauses are genuinely excellent — giving 30 seconds on Farooq's outreach and staffing problems, 25 seconds on Jagdalpur Q1, and 40 seconds + *"Stop the video"* on solving the two regression lines simultaneously is exactly what a branch candidate needs.

- **Worth keeping:** Every question is valuable for CAIIB. None spoil the answer before the pause.
- **Needs fixing:** The two late-added calculator pauses (`8 seconds` on the 95% band and `14 seconds` on the 7-step raw-totals slope) are far too short and need pause cues or much wider timing, plus two Jagdalpur pauses (`12 seconds` on Q2 and Q5) are slightly tight (all listed in Part 3).

---

### 6. How the teacher could say it better (for items 2–4)

- **95% band & SSE-to-SE drill:** Add a quick pause cue on the 95% band question (or widen it to 18 seconds), and open the SSE-to-SE drill with *"Now try a standard error of estimate sum yourself"* so the listener knows we are back to the `n − 2` formula rather than another 95% band.
- **Raw-totals slope shortcut:** Drop the second `"Before..."` bridge, smooth out the clipped *"Try it. Five branches."* phrasing, and tell the student to pause the video for the seven-step calculation.

---

### 7. Scores out of 10 & would I pay for this course?

- **Clarity:** 7 / 10 *(capped at 7 because the 8-second 95% band pause and 14-second 7-step raw-totals slope drill forced me to pause/rewind; the core explanations of regression lines, reverse lines, correlation from slopes, SSE, and extrapolation are genuinely 9/10 teaching)*
- **Flow between topics:** 7 / 10 *(very strong Lucknow-to-Jagdalpur arc, dented only by the two late-added splices)*
- **Exam preparation:** 9 / 10 *(covers every CAIIB regression trap: squaring SD to variance, jumbled equations, increment-only drop-intercept, reverse line, slope-product ≤ 1, common sign of r, n − 2 degrees of freedom, solving two lines for means, and extrapolation)*
- **Likely to keep watching:** 8 / 10

**Would I pay for a course of lessons like this?** **Yes, definitely.** The core teaching is clear, practical, and built for a basic exam calculator. Widen those two rushed late-added pauses and smooth the transition into the raw-totals shortcut, and this is easily a 9/10 class.

---

## Part 2: the fixes

1. OLD: "So if a forecast is fifty crore, and the standard error is three crore, what is the band for ninety-five per cent? (pause 8 seconds)" NEW: "So if a forecast is fifty crore and the standard error is three crore, pause the video if you need a moment and find the ninety-five per cent band. (pause 8 seconds)" Why: Gives the student a pause cue since keying three calculator steps (multiplying by one point nine six, subtracting, and adding) cannot fit in eight seconds.

2. OLD: "Try one yourself: a branch analyst fits a simple linear regression across six branches and gets a sum of squared errors equal to sixteen — what is the standard error of estimate? (pause 10 seconds)" NEW: "Now try a standard error of estimate sum yourself: a branch analyst fits a simple linear regression across six branches and gets a sum of squared errors equal to sixteen, so what is the standard error of estimate? (pause 10 seconds)" Why: Clearly signals that we are returning to the standard error of estimate formula rather than doing another ninety-five per cent band.

3. OLD: "Before our branch case study, one more shortcut for the slope. Sometimes the paper does not give you the gaps from the mean, only plain totals." NEW: "One last slope shortcut shows up in past papers when a question does not give you the gaps from the mean, only plain totals." Why: Removes the back-to-back "Before" bridge and eases smoothly into the raw-totals shortcut.

4. OLD: "Try it. Five branches. Sum of X is fifteen, sum of Y is forty, sum of XY is one hundred forty, and sum of X squared is fifty-five. What is the slope? (pause 14 seconds)" NEW: "Pause the video and try it on five branches where the sum of X is fifteen, the sum of Y is forty, the sum of XY is one hundred forty, and the sum of X squared is fifty-five: what is the slope? (pause 14 seconds)" Why: Replaces the choppy staccato phrasing and adds a pause cue so a student can complete all seven basic-calculator steps without being cut off.

---

## Part 3: the pauses

1. **Ninety-five per cent confidence band (`"what is the band for ninety-five per cent? (pause 8 seconds)"`)**

   - **Fault:** Way too short for three basic-calculator steps (`1.96 × 3 = 5.88`, `50 − 5.88 = 44.12`, `50 + 5.88 = 55.88`). **Needs 18 seconds** (or a "pause the video" cue).



2. **Raw-totals slope shortcut drill (`"What is the slope? (pause 14 seconds)"`)**

   - **Fault:** Way too short for seven basic-calculator operations (`5 × 140`, `15 × 40`, subtract, `5 × 55`, `15 × 15`, subtract, divide) with no "pause the video" cue. **Needs 30 seconds** (or a "pause the video" cue).



3. **Jagdalpur Question 2 — forecast at 18% and check 50% (`"forecast non-performing asset growth at eighteen per cent and decide whether the line holds at fifty per cent. (pause 12 seconds)"`)**

   - **Fault (minor):** Slightly short to multiply `2.40 × 18 = 43.20`, add `6.40 = 49.60`, and judge extrapolation at 50%. **Needs 15 seconds.**



4. **Jagdalpur Question 5 — standard error of estimate for 12 branches (`"with twelve branches and a sum of squared errors of nine hundred seventy-two, calculate the standard error of estimate. (pause 12 seconds)"`)**

   - **Fault (minor):** Slightly short to subtract `12 − 2 = 10`, divide `972 ÷ 10 = 97.2`, and press square root on a basic calculator. **Needs 15 seconds.**

*(No pause gives away the answer before the pause.)*
