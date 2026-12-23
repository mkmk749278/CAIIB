# Blind Listening Review — ABM Lesson A22b (`r7`)

## Part 1: The Student

### 1. What I remember after listening once (and what is fuzzy)
- **What stuck clearly:**
  - **Standard form & slack/surplus/artificial variables:** Turn `≤` into `=` by adding a **slack variable** (`S1, S2`, representing unused hours; profit coefficient = `0` in `Z`). For `≥`, subtract a **surplus** variable and add an **artificial** variable; for `=`, add an artificial variable. In the **Big M method**, artificial variables get `-M` in maximisation (or `+M` in minimisation) so the table pushes them out.
  - **Two bottom-row sign conventions:** Under **`Z − C`**, pick the **most negative** column to enter and stop when all entries are `≥ 0`. Under **`C − Z`**, pick the **largest positive** column to enter and stop when all entries are `≤ 0`.
  - **Minimum positive ratio test:** Divide each row's RHS by its **positive** entry in the pivot column; pick the smallest positive ratio to find the departing row and pivot element. **Never** divide by zero or a negative number; if every entry in the entering column is `≤ 0`, the problem is **unbounded**.
  - **Row updates:** New pivot row = old pivot row ÷ pivot element. Every other row = old row − (its pivot-column entry × new pivot row). Each table hops from one corner of the graph to the next (`(0,0) → (50,0) → (30,40)`).
  - **Shadow prices & duality:** In the final `Z − C` row, the positive numbers under `S1` (`+20`) and `S2` (`+10`) are the **shadow prices** — the extra profit earned from one additional hour of each resource. Multiplying shadow prices by total available hours (`20×100 + 10×110 = 3,100`) matches total profit (**duality**).
  - **Three special final-table signals:** Artificial variable `> 0` in the basis = **infeasible**; non-basic variable with `0` in the bottom row = **multiple optimal solutions**; basic variable equal to `0` = **degeneracy** (from a tie in the ratio test).
- **What is fuzzy:**
  - Following the fraction arithmetic in Iteration 2 (`-1/3`, `2/3`, `100/3 − 40/3 = +20`) purely by ear requires concentration, though knowing the Lucknow numbers from the previous class kept me grounded the whole way through.

### 2. Flow and topic transitions
- Feels like one remarkably well-paced class. Starting right from the 10 unused legal hours in Ujjain's homework, reusing Lucknow's exact numbers from the graphical lesson so every Simplex table maps to a known corner (`(0,0) → (50,0) → (30,40)`), and finishing with Srikakulam's 5-question exam case made a notoriously intimidating topic feel logical and manageable. No jarring topic jumps.

### 3. Places where I got lost or confused
- None that made me stop or rewind. Explaining both `Z − C` and `C − Z` up front and working one row at a time kept every step clear.

### 4. Clumsy, robotic, choppy, or repetitive lines
- None. The spoken delivery stays calm and conversational, and every rule is tied directly to branch hours and rupees.

### 5. Questions and pauses
- Very helpful throughout — especially the negative-entry ratio test trap, the single-row update drill, reading a finished table (optimality + profit + shadow price), and the 5-question Srikakulam case.
- Worth keeping: all of them. Pause lengths fit the steps well (8–12s for quick checks, 20–25s for row updates and profit calculations).

### 6. Suggestions for places in 2 to 4
- No rewrites needed; no line broke clarity or flow enough to warrant changing.

### 7. Scores out of 10 & Verdict
- **Clarity:** 9/10
- **Flow between topics:** 9/10
- **Exam preparation:** 9/10
- **Likelihood to keep watching:** 9/10
- **Would I pay for a course of lessons like this?** Yes. Most candidates skip Simplex in CAIIB ABM because textbooks make the tables look scary, and this lesson demystifies slack/surplus/artificial variables, `Z − C` vs. `C − Z`, ratio-test traps, pivoting, shadow prices, duality, and degeneracy in one clear sitting.

---

## Part 2: The Fixes

No edits needed — no faults found that would make a first-time listener stop, rewind, or misapply a rule.

---

## Part 3: The Pauses

No pause faults found — none of the answers are given away prematurely, and every pause gives enough time for the mental or calculator step asked.
