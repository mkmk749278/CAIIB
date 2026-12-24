# Blind Listening Review: ABFM Lesson B16 ("How Likely Is a Loss")

## Part 1: The Student

### 1. What I actually remember (and what is fuzzy)

After listening once on my phone after office, almost the entire lesson landed cleanly:

- **Probability of a loss (normal curve / Z-score):** To find the chance of losing money (NPV below zero), calculate `(0 - Expected NPV) / Standard Deviation` (e.g., `(0 - 1.50) / 2.26 = -0.66`, which gives ~25% from the normal table; a larger negative number like `-2` means only ~2% chance of loss).
- **Method 1 — Frederick Hillier (1963):** Discounts multi-year expected cash flows and their standard deviations at the **risk-free rate** (to avoid double-counting risk) and measures project risk by **standard deviation**.
  - If cash flows across years are **independent**, square the discounted standard deviations, add them, and take the square root (e.g., `1` and `1` -> `1.41`; `3` and `4` -> `5`).
  - If cash flows are **perfectly correlated** (years move together), simply add them (`1 + 1 = 2`; `3 + 4 = 7`)—this is the riskier case. Real life sits in between (Hillier's mixed case).
- **Method 2 — David Hertz (1964) / Simulation:** Instead of a formula, run thousands of random trials on a computer (like Tejas drawing price, volume, and cost from three hats). Steps: (1) build the profit model, (2) assign probability distributions to inputs, (3) draw at random, (4) calculate result, (5) repeat to get a full distribution. Still discounts at the risk-free rate. Doesn't make the decision for you—only shows the distribution. Fails if you ignore correlations between inputs (e.g., drawing high price + high volume together -> garbage in, garbage out).
- **Method 3 — Decision Trees & Real Options:** Used for multi-stage decisions (e.g., run a 1 crore trial first, then decide whether to build big, stay small, or stop). **Square** = decision node; **Circle** = chance node. Solved by **rollback** (from the tips/right back to the trunk/left), cutting off inferior branches. Multiplying branch probabilities gives **joint probability** (e.g., `0.6 × 0.7 = 42%`). The value of having the flexibility to stop or change course is a **real option** (here worth `1.20 crore`), which standard NPV misses. Weakness: branches explode over many years.

**What is fuzzy:**

- **Missing standard exam terms during teaching:** The voice never says **"Z-score"** or **"Monte Carlo simulation"**, and it doesn't say **"perfectly correlated"** during the Hillier explanation (even though it uses "perfectly correlated" later in Case Study Q4 and Drill Q6).
- **One stray unanswered line in the middle:** `"One year's numbers, or all of them at once and without gaps?"` — flashed past with no pause and no answer, leaving me briefly wondering what it meant.

---

### 2. Does it feel like one connected class, or separate points stuck together?

It feels like **one cohesive, well-structured class**. Opening with the `0.2546` probability of loss and promising three ways to get there ("calculated, dice, tree") gives the whole lesson a clear roadmap, and Shailaja's pump project ties Hillier, Hertz, and Decision Trees together naturally. There are **no jarring topic jumps**.

---

### 3. Where would I get lost or confused?

No major stop-and-rewind blocks, just **three small clarity bumps**:

1. **Orphaned rhetorical question with no answer:**
   - Quote: `"Does Hillier need a computer? (pause 5 seconds) No. He has a formula. He calculates it directly. One year's numbers, or all of them at once and without gaps? If the exam says, thousands of random trials, which one is it?"`
   - `"One year's numbers, or all of them at once and without gaps?"` appears out of nowhere, isn't answered, and immediately jumps to the next question. It briefly broke my concentration.
2. **Term mismatch between teaching and quiz ("perfectly correlated"):**
   - Teaching quote: `"But if the second year always does what the first one did? A bad one, and then surely a bad one again."`
   - Quiz quote: `"Question four. And if they're perfectly correlated?"`
   - Easy enough to guess, but naming "perfectly correlated" during the Hillier explanation would make the link instant.
3. **First division asked before stating the formula:**
   - Quote: `"We know from the last class what she can expect, one crore fifty. And how much it swings, two crore twenty-six. A loss begins at zero. How many swings is zero away from the expectation? (pause 10 seconds)"`
   - Doing `1.50 / 2.26` mentally in 10 seconds on a phone (before the formula is even stated) is a little tight, though the explanation right after clears it up.

---

### 4. Where does it feel clumsy, robotic, choppy, or repetitive when heard aloud?

Very smooth overall, with only a few slightly stiff or translated-sounding lines:

- `"The swing we got from three pictures."` — Slightly cryptic for "from three scenarios."
- `"Six tenths of six point four, four tenths of nothing, and off with the trial for one crore."` — `"and off with the trial"` sounds awkward aloud ("minus the one crore trial cost").
- `"After five years with three weathers each it's a bush."` — Unnatural plural `"three weathers"` ("three scenarios").
- `"If something becomes dear, fewer buy it."` — Slightly old-fashioned ("expensive"), though understandable.

---

### 5. Questions and pauses: helpful or flow-breaking?

The pauses and numerical checks are **super helpful**—this is one of the best-paced quantitative lessons I've heard. The 2-year Hillier calculation (`5` each, `1` each -> `1.41` vs `2`), the decision tree rollback (`6.4` -> `2.84 crore`, `42%`, `1.20 crore`), the 3-4-5 coffee mill case study, and the 6-item drill all lock in the concepts without breaking flow.

- **Worth keeping:** Every single one! Just add an explicit short question before a couple of pauses (`"what is the combined swing?"`, `"what is the net value?"`) so the listener knows what to compute immediately.

---

### 6. How the teacher could say those places better

- **Three scenarios:** *"Earlier we got that swing from three scenarios."*
- **Hillier perfectly correlated case:** *"But what if the years are perfectly correlated—the second year always moves exactly with the first? Nothing cancels out, so what is the combined swing?"*
- **Replacing the orphaned question:** *"Hillier uses a formula across the years, whereas the other method tests random combinations across all variables together."*
- **Decision tree rollback:** *"Six tenths of six point four, plus four tenths of zero, minus the one crore trial cost—what is the net value?"*
- **Tree weakness:** *"After five years with three scenarios each, it turns into a giant bush."*

---

### 7. Scores out of 10 and buying verdict

- **Clarity:** 8/10 *(very clear throughout; only small bumps like the orphaned question fragment and the late introduction of "perfectly correlated")*
- **Flow between topics:** 9/10 *(seamless progression from Z-score to Hillier, Hertz, and Decision Trees, all anchored on one story)*
- **Exam preparation:** 8/10 *(nails Hillier's risk-free rate and SD rules, Hertz's simulation steps, rollback, joint probability, real options, and coffee-mill numericals; adding "Z-score" and "Monte Carlo" aloud would make it a 9)*
- **Likelihood to keep watching:** 9/10 *(engaging analogies, great pacing, and a fun coin-toss cliffhanger at the end)*

**Would I pay for a course like this?** **Yes, definitely.** This takes three intimidating CAIIB ABFM quantitative models—Hillier, Hertz simulation, and decision trees—and makes them genuinely intuitive while listening on a phone after office.

---

## Part 2: The Fixes

1. OLD: "The swing we got from three pictures." NEW: "Earlier we got that swing from three scenarios." Why: Clearer exam phrasing ("scenarios") than "three pictures."

2. OLD: "But if the second year always does what the first one did? A bad one, and then surely a bad one again. Nothing cancels out." NEW: "But what if the years are perfectly correlated—the second year always moves exactly with the first? Nothing cancels out, so what is the combined swing?" Why: Introduces the exact exam phrase "perfectly correlated" before testing it later, and adds a clear question before the 5-second pause.

3. OLD: "One year's numbers, or all of them at once and without gaps?" NEW: "Hillier uses a formula across the years, whereas the other method tests random combinations across all variables together." Why: Replaces an orphaned, unanswered question with a clean transition that does not spoil the next question.

4. OLD: "Six tenths of six point four, four tenths of nothing, and off with the trial for one crore." NEW: "Six tenths of six point four, plus four tenths of zero, minus the one crore trial cost—what is the net value?" Why: Replaces the awkward "off with the trial" with natural Indian English and adds a clear question cue before the 13-second pause.

5. OLD: "After five years with three weathers each it's a bush." NEW: "After five years with three scenarios each, it turns into a giant bush." Why: Replaces the unnatural plural "three weathers" with clear spoken English.

---

## Part 3: The Pauses

1. **`How many swings is zero away from the expectation? (pause 10 seconds)`**
   - **Fault: Slightly too short to think without a calculator.** Computing `1.50 / 2.26 = 0.66` mentally on a phone—before the formula has even been stated—is tight for 10 seconds.
2. **`Nothing cancels out. (pause 5 seconds)`** and **`So one squares each, adds, and takes the root. (pause 8 seconds)`**
   - **Fault: Minor—no explicit question asked before the pause.** Both are easy to infer in context, though adding a two-word cue ("What do you get?") makes the pause cleaner.
