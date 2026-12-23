# Blind Listening Review — ABM Lesson A23 (`r7`)

## Part 1: The Student

### 1. What I remember after listening once (and what is fuzzy)
- **What stuck clearly:**
  - **Deterministic vs. Stochastic:** Linear programming is **deterministic** (fixed inputs, one exact optimum); **simulation** is **stochastic** (inputs follow probabilities) and imitates a real system to test *what-if* plans without disrupting live counters — useful both to diagnose past bottlenecks and to forecast future plans, alongside (not replacing) other statistical tools.
  - **Monte Carlo 5 steps:** Define uncertain variable → convert frequencies into probabilities and cumulative probabilities → assign non-overlapping two-digit random-number tags → map random numbers to simulated days → compute simulated averages/profits.
  - **Tag-interval rule:** Under the `00–99` convention, `00` counts as the first number, so each bucket ends **one below** its cumulative percentage (e.g., `20%` takes `00–19`, not `00–20`). Under the occasional `01–00` convention, `20%` takes `01–20` — always check which convention the question uses and never mix them.
  - **Short run vs. expected value:** A short 5-day run wanders randomly around the true theoretical expected value (`24` packets/day vs. the `30`-packet trial), so banks run hundreds or thousands of simulated days before setting cash limits.
  - **Core exam limitation:** Simulation is a **what-if testing tool**, **not** an optimisation tool — it evaluates only the policy you feed into it. It also costs time, money, and computer expertise, gives estimates only, and fails if the input probabilities are wrong.
  - **Key terms:** **Controllable** inputs (stock ordered) vs. **uncontrollable** inputs (customer demand); **Verification** (built correctly, no program bugs) vs. **Validation** (behaves like the real branch); clock advancement via **fixed time steps** vs. **next-event steps**; stopping rules (fixed period, fixed count, or **steady state**).
- **What is fuzzy:**
  - Nothing major — every concept and calculation came through cleanly on a single listen.

### 2. Flow and topic transitions
- Feels like one cohesive, engaging final class for Module A. Starting with the Simplex homework, contrasting LP with Farooq's random cash-packet demand, walking through two 5-day runs against the theoretical expected value, covering Verification/Validation/clock steps, and testing everything in Warangal's 5-question travel-card case flowed naturally from start to finish. No jarring jumps.

### 3. Places where I got lost or confused
- None that made me stop or rewind. The `00–19` finger-counting explanation and the distinction between average *demand* (35 cards) and average *sales* (27.5 cards) in the Warangal case prevented the exact traps I would have fallen into on my own.

### 4. Clumsy, robotic, choppy, or repetitive lines
- None. The narration sounds warm, conversational, and unhurried, and the closing farewell to the Gomti Bank Lucknow team gave Module A a satisfying finish.

### 5. Questions and pauses
- Very helpful throughout — especially the 5-day Monte Carlo run (which immediately proved why a short run can deviate from 24 to 30), the optimisation check, and the 5-question Warangal case (including the dynamic Day-5 over-ordering trap).
- Worth keeping: all of them. Pause lengths fit the work well (5–10s for conceptual checks, 20–30s for table mapping and profit sums).

### 6. Suggestions for places in 2 to 4
- No rewrites needed; no line broke clarity or flow enough to warrant changing.

### 7. Scores out of 10 & Verdict
- **Clarity:** 9/10
- **Flow between topics:** 9/10
- **Exam preparation:** 9/10
- **Likelihood to keep watching:** 9/10
- **Would I pay for a course of lessons like this?** Yes. Monte Carlo tag intervals (`00–99` vs. `01–00`), demand vs. sales profit calculations, verification vs. validation, and "simulation tests, never optimises" are staple CAIIB ABM questions, and this class makes every one of them effortless to retain.

---

## Part 2: The Fixes

No edits needed — no faults found that would make a first-time listener stop, rewind, or misapply a rule.

---

## Part 3: The Pauses

No pause faults found — none of the answers are given away prematurely, and every pause gives enough time for the mental or calculator step asked.
