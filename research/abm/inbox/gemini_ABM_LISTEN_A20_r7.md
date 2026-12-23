# Blind Listening Review — ABM Lesson A20 (`r7`)

## Part 1: The Student

### 1. What I remember after listening once (and what is fuzzy)
- **What stuck clearly:**
  - **Four time-series forces (`TSCI`):** **Secular Trend (`T`)** = smooth long-term direction over years; **Seasonal (`S`)** = regular swings repeating *inside one calendar year* (annual totals wipe them out); **Cyclical (`C`)** = multi-year business waves (prosperity, recession, depression, recovery), isolated by the residual method; **Irregular (`I`)** = unpredictable one-off shocks like floods or strikes. Quick rule: **inside one year is seasonal; past one year is cyclical**.
  - **Two decomposition models:** **Additive** (`Y = T + S + C + I`, flat rupee jumps, seasonal effects sum to 0) and **Multiplicative** (`Y = T × S × C × I`, default in banking, proportional swings; seasonal indices average 100, so 4 quarters sum to 400 and 12 months sum to 1,200).
  - **Four trend methods:**
    1. **Freehand curve:** subjective, not for formal forecasts.
    2. **Semi-Averages:** split into two equal halves, average each at its midpoint; for an **odd** number of years, **discard the middle year**.
    3. **Moving Averages (MA):** smooths out short-term bumps (never removes secular trend — it reveals it). Odd windows land on the middle period; **even** windows (like 4-quarter MA) sit between periods and must be **centred in pairs** (Centred Moving Average, CMA).
    4. **Least Squares (`Y_c = a + bX`):** shortcut formulas (`a = ΣY / n`, `b = ΣXY / ΣX²`) work **only when `ΣX = 0`**. Odd years use `-2, -1, 0, +1, +2`; **even years step by twos** (`-3, -1, +1, +3`), so Year 5 is `X = +5` (not `+4`).
  - **Extra exam formulas:** **Percentage of Trend** = `(Y / Y_c) × 100`; **Relative Cyclical Residual** = `((Y − Y_c) / Y_c) × 100` (they always differ by 100, and flag outliers). **Second-degree parabola** (`Y_c = a + bX + cX²`): when centred, `b = ΣXY / ΣX²`, and `a`, `c` come from the two normal equations using `ΣY`, `ΣX²`, `ΣX⁴`, and `ΣX²Y`.
- **What is fuzzy:**
  - The two normal equations for `a` and `c` in the second-degree parabola (`ΣY = na + cΣX²` and `ΣX²Y = aΣX² + cΣX⁴`) are a bit dense to recall purely by ear, though the 5-year worked elimination (`14 = 14c → c = 1, a = 18`) was very easy to follow.

### 2. Flow and topic transitions
- Very cohesive overall. Using Lucknow's 5-year deposit ledger all the way from TSCI through Semi-Averages, 3-year MA, and Odd-Year Least Squares — and then testing everything on Udaipur's 5-year gold-loan case — made the whole class feel like one logical build.
- One minor back-and-forth hop before the case study: the narration introduces the second-degree parabola, switches to Percentage of Trend / Relative Cyclical Residual, and then circles back with *"Now come back to the second-degree parabola for a moment."* It was clearly signposted so I did not get lost, though keeping both parabola pieces together would be slightly tidier.

### 3. Places where I got lost or confused
- None that made me stop or rewind. Every calculator drill (including the even-year `X = +5` trap and the 4-quarter CMA centring) was walked through clearly step by step.

### 4. Clumsy, robotic, choppy, or repetitive lines
- None. The four memory hooks sound natural aloud and reinforce the exact exam traps without feeling repetitive.

### 5. Questions and pauses
- Very helpful throughout — especially the odd semi-average drill, the 4-quarter CMA drill, the even-year least-squares forecast, the parabola elimination check, and the 5-question Udaipur case study.
- Worth keeping: all of them. Pause lengths matched the arithmetic load well (5–15s for quick checks, 20–25s for multi-step tables).

### 6. Suggestions for places in 2 to 4
- No line rewrites needed; no line broke clarity or flow enough to warrant changing.

### 7. Scores out of 10 & Verdict
- **Clarity:** 9/10
- **Flow between topics:** 9/10
- **Exam preparation:** 9/10
- **Likelihood to keep watching:** 9/10
- **Would I pay for a course of lessons like this?** Yes. Time-series components, odd vs. even coded `X` least squares, centred moving averages, percentage of trend, and the second-degree parabola are classic CAIIB ABM exam topics, and hearing them tied to clean basic-calculator steps makes the lesson genuinely worth paying for.

---

## Part 2: The Fixes

No edits needed — no faults found that would make a first-time listener stop, rewind, or misapply a formula.

---

## Part 3: The Pauses

No pause faults found — none of the answers are given away prematurely, and every pause gives enough time for the mental or calculator step asked.
