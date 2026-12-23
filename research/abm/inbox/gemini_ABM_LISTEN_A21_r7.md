# Blind Listening Review — ABM Lesson A21 (`r7`)

## Part 1: The Student

### 1. What I remember after listening once (and what is fuzzy)
- **What stuck clearly:**
  - **Seasonal Index (SI):** Ordinary quarter = 100. Four quarterly indices must sum to **400** (12 monthly indices to **1,200**). If raw indices do not add to 400, normalize every index by `× 400 ÷ raw sum`.
  - **Two ways to compute SI:** **Simple Averages** (quarter average ÷ grand average × 100, when there is no steep trend) and **Ratio-to-Moving-Average** (4-quarter MA → 2-period CMA → actual ÷ CMA × 100 → average per quarter → normalize to 400). **Modified (revised) mean** drops the highest and lowest ratio for a quarter before averaging so one freak year does not distort it.
  - **Deseasonalising vs. setting quotas:** **Divide** by `(SI ÷ 100)` to strip the season out; **multiply** the average quarterly target by `(SI ÷ 100)` to build fair quarterly quotas in.
  - **Irregular variation (`I`):** Sudden, non-repeating shocks (flood, strike, overnight policy change) — never project into next year's seasonal quota.
  - **Single Exponential Smoothing:** `Next forecast = α × last actual + (1 − α) × last forecast` (equivalently `last forecast + α × last error`). **Small `α`** (like `0.1`) smooths out noise; **big `α`** (like `0.9`) chases the latest month.
  - **Three forecast error measures:** **MAD** (average of absolute errors, original units), **MSE** (average of squared errors — punishes one big miss far harder than MAD), **MAPE** (average of `|error| ÷ actual × 100` — scale-free, breaks if actual = 0).
  - **ARMA & ARIMA:** **AR** uses past values (**lags**), **MA** uses past forecast errors (**residuals**); ARMA needs a **stationary** series, and differencing a trending series gives **ARIMA**.
- **What is fuzzy:**
  - Nothing major. Every formula was backed by clean numbers and a quick check.

### 2. Flow and topic transitions
- Strong, natural flow from Lucknow's 48% festival jump through seasonal indices, deseasonalising, quarterly quotas, irregular shocks, single exponential smoothing, MAD/MSE/MAPE, and Ranchi's 5-question ATM cash case.
- One small awkward seam right at the end of the ARMA add-on: before ARMA the narration says *"Manoj signs off on Ranchi's ATM cash plan, and before we close today's class, take one forecasting name..."*, and right after ARMA it repeats *"Manoj signs the plan for the ATM cash."* Hearing Manoj sign the same plan twice sounded like a spliced-in insert.

### 3. Places where I got lost or confused
- None that made me stop or rewind. All calculator drills and exam traps (normalizing raw SIs to 400, dividing vs. multiplying by SI, small vs. big `α`, equal MAD vs. different MSE) came through clearly.

### 4. Clumsy, robotic, choppy, or repetitive lines
- Only that one repeated beat right after the ARMA section:
  - *"Manoj signs the plan for the ATM cash."* (Repeats *"Manoj signs off on Ranchi's ATM cash plan"* from just a minute earlier.)

### 5. Questions and pauses
- Very helpful throughout — especially the modified-mean drill, the simple-averages + deseasonalise sum, the Ranchi 5-question case, and the quick ARMA arithmetic check (`20 + 70 + 2 = 92`).
- Worth keeping: all of them. Pause lengths matched the calculation effort well (5–12s for quick checks, 15–20s for multi-step tables).

### 6. Suggestions for places in 2 to 4
- Replace the repeated *"Manoj signs the plan for the ATM cash."* after the ARMA block with a clean closing bridge like *"That wraps up every forecasting tool for today."* before *"Now without your notes."*

### 7. Scores out of 10 & Verdict
- **Clarity:** 9/10
- **Flow between topics:** 8/10
- **Exam preparation:** 9/10
- **Likelihood to keep watching:** 9/10
- **Would I pay for a course of lessons like this?** Yes. Seasonal indices, deseasonalising vs. quotas, modified mean, exponential smoothing (`α` trap), MAD/MSE/MAPE, and ARMA/ARIMA are all directly testable CAIIB ABM topics, and the class keeps every calculation clear on a basic calculator.

---

## Part 2: The Fixes

1.
OLD: "Manoj signs the plan for the ATM cash."
NEW: "That wraps up every forecasting tool for today."
WHY: Removes the duplicate mention of Manoj signing Ranchi's ATM cash plan (already stated just before the ARMA section) and bridges cleanly into the closing recall.

---

## Part 3: The Pauses

No pause faults found — none of the answers are given away prematurely, and every pause gives enough time for the mental or calculator step asked.
