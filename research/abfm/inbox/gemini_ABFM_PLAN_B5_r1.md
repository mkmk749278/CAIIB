# ABFM_PLAN_B5 r1 (Part 1 of 1 — Complete: B15, B16, B17)

## Input Pack Verification

| File | Rows Seen | Last ID | Status |
| --- | --- | --- | --- |
| `B15_facts.csv` | 21 | `B5.3f7` | Matches expected (21 rows, last `B5.3f7`) |
| `B15_questions.csv` | 15 | `B5.3-2` | Matches expected (15 rows, last `B5.3-2`) |
| `B16_facts.csv` | 22 | `B5.6f7` | Matches expected (22 rows, last `B5.6f7`) |
| `B16_questions.csv` | 11 | `B5.5-2` | Matches expected (11 rows, last `B5.5-2`) |
| `B17_facts.csv` | 35 | `B5.10f9` | Matches expected (35 rows, last `B5.10f9`) |
| `B17_questions.csv` | 17 | `C2.1-21` | Matches expected (17 rows, last `C2.1-21`) |

All three classes (`B15`, `B16`, `B17`) are included in full in this single self-contained file (`from_gemini_ABFM_PLAN_B5_r1_part1.md`).

---

# Class B15: What Can Go Wrong? Sensitivity and Scenarios (`B5.1`, `B5.2`, `B5.3`)

## 1. Goal & Opening
- **Goal:** Teach bank officers to measure project risk and stress-test NPV one variable at a time (sensitivity analysis) or all correlated variables together (scenario analysis).
- **Opening (Varada Tools Limited, Haveri):** In B14, Dattatreya and Tejas settled on a fair 10% hurdle rate for Varada Tools' ₹10 crore pump line. Tonight, Shailaja holds her pen above the sanction request and asks: "Dattatreya, your spreadsheet gives me one neat NPV of ₹1.09 crore, as if monsoon demand, steel prices, and factory schedules never slip. What happens if reality refuses to obey your forecast?" Tejas realises his credit appraisal note for Mandovi Bank cannot stop at a single-point NPV—he must test what breaks the pump line first.

## 2. Steps & Depth

1. **Step 1 — Why Single-Point NPV Lies & Risk vs. Pure Uncertainty** (`B5.1f1`, `B5.1f2`, `B5.1f6`)
   - *Link:* Shailaja refuses to sign on a single-point forecast; first we name what "risk" actually means and where it comes from.
   - *Depth:* **Asked once / foundational** — one clear line each on certainty-assumption breakdown (2–3 year time overruns eroding NPV), risk (known probabilities) vs. pure uncertainty (unknown probabilities), and external (demand, rivals, import liberalisation, fashion, tax) vs. internal (machinery breakdown, labour turnover, management inefficiency) risk sources.

2. **Step 2 — Three Lenses on Risk & Measuring Dispersion (SD and CV)** (`B5.1f3`, `B5.1f4`, `B5.1f5`, `B5.1f7`)
   - *Link:* Once Tejas knows risk is measurable spread around the average, he needs the three lenses through which a bank, a firm, and a shareholder view that spread—and one yardstick to compare two unequal projects.
   - *Depth:* **Asked often** (recalled 2 times in `2026-06` for dispersion/risk measurement) — teach slowly with a concrete example: Stand-alone vs. Corporate (within-firm) vs. Market (beta/systematic) risk; unsystematic (diversifiable) vs. systematic (non-diversifiable, rewarded under CAPM); Standard Deviation / Variance vs. Coefficient of Variation (\$	ext{CV} = 	ext{SD} / 	ext{Expected NPV}\$, valid only when Expected NPV is positive).
   - *Memory Hook (Three Lenses, outward rings):* **"Me – Firm – Market"** (Stand-alone = project alone; Corporate = project inside Varada Tools; Market = project inside a diversified investor's portfolio).

3. **Step 3 — Sensitivity ("What-If") Analysis: Shake One Lever at a Time** (`B5.2f1`, `B5.2f2`, `B5.2f3`, `B5.2f4`, `B5.2f7`)
   - *Link:* Tejas now has dispersion metrics, so Shailaja asks the practical manager's question: "Which single assumption will sink my pump line first if it slips?"
   - *Depth:* **Asked often** (12 recall rows across `2024`–`2026-12`, including mixed case studies and CVP/cost sensitivity) — teach slowly with Varada Tools' four primary levers (**P-D-C-V**: **P**rice, **D**elay, **C**ost overrun, **V**olume), showing how changing ONE variable at a time holding all others constant identifies the critical variable (steepest spider-graph slope) and applies equally to short-term CVP (selling price, variable cost, fixed cost, volume) and long-term capital budgeting.

4. **Step 4 — Computing the Sensitivity Break-Even Margin (%)** (`B5.2f5`)
   - *Link:* Knowing selling price is risky is vague; Dattatreya wants the exact percentage drop the pump line can absorb before NPV hits zero.
   - *Depth:* **Asked often** (tested in 2026-06 and 2026-12 numerical cases) — teach slowly with Worked Sum 1 on a basic calculator: Shailaja's words ("how much cushion is my Base NPV compared to the present value of that variable?"), then the sum, then \$	ext{Sensitivity \%} = (	ext{Base NPV} / 	ext{PV of Variable's CF Impact}) 	imes 100\$. Emphasise the inverse rule: **smaller % margin = higher sensitivity**.

5. **Step 5 — Where Sensitivity Breaks Down & Stepping Into Scenario Analysis** (`B5.2f6`, `B5.3f1`, `B5.3f2`, `B5.3f4`, `B5.3f5`)
   - *Link:* Tejas points out a flaw: "If a drought hits Haveri, farmers won't just cut volume—they'll force Varada to cut prices too. Variables don't move one by one!"
   - *Depth:* **Asked often** (heavily tested in `2024-11`, `2024-12`, `2025-06`, `2025-12`, `2026-06` distinction cases) — teach slowly: sensitivity ignores inter-variable correlations, ignores probabilities, and gives no accept/reject rule; Scenario Analysis fixes the first two by shifting **multiple correlated variables simultaneously** across coherent states (Best/Optimistic, Base/Most Likely, Worst/Pessimistic) in linked spreadsheet models.

6. **Step 6 — Probability-Weighted Expected NPV, SD(NPV), & Scenario Limits** (`B5.3f3`, `B5.3f6`, `B5.3f7`)
   - *Link:* Shailaja now sees Best, Base, and Worst NPVs; she asks Dattatreya to combine them into one expected number and check whether Varada can survive the Worst Case.
   - *Depth:* **Asked often** (`B5.3-2`, `B5.2-6`, `B5.2-8`) — teach slowly with Worked Sum 2 (\$	ext{E(NPV)} = \sum p_i 	ext{NPV}_i\$, \$	ext{SD(NPV)} = \sqrt{\sum p_i (	ext{NPV}_i - 	ext{E(NPV)})^2}\$, \$\sum p_i = 1.0\$), plus one clear line each on international scenario stress-testing (FX + inflation + demand) and scenario limits (only 3–5 discrete states, subjective probabilities—setting up Monte Carlo simulation in B16).

## 3. Confusions (Trap-Driven)
1. **Risk vs. Pure Uncertainty** — *Test:* Can you assign probabilities to outcomes? Yes = Risk; No = Pure Uncertainty.
2. **Standard Deviation (SD) vs. Coefficient of Variation (CV)** — *Test:* Same scale/mean? Use SD. Different expected NPVs (both positive)? Use \$	ext{CV} = 	ext{SD} / 	ext{E(NPV)}\$; lower CV is safer per rupee of return.
3. **Sensitivity Analysis vs. Scenario Analysis** — *Test:* One variable moved while all others stay frozen = Sensitivity ("What-if"); multiple correlated variables moved together (Best/Base/Worst) = Scenario.
4. **High Sensitivity % vs. High Sensitivity (Risk)** — *Test:* A 4% price drop wipes out NPV while a 11% cost overrun wipes out NPV—the **smaller** percentage margin is the **more sensitive** (riskier) variable.
5. **External vs. Internal Project Risk** — *Test:* Can management fix it inside the factory (breakdown, labour turnover)? Internal. Does it come from outside the gate (tax policy, rivals, import liberalisation)? External.

## 4. Mind Map (Max 4 Words per Leaf)
- **Centre:** Project Risk Basics
  - **Risk Types & Lenses**
    - Risk has known probabilities
    - External vs internal sources
    - Stand-alone, corporate, market lenses
    - Diversifiable vs systematic risk
    - SD, variance, positive-NPV CV
  - **Sensitivity Analysis**
    - Also called what-if analysis
    - One variable at once
    - Price, delay, cost, volume
    - Smaller % means riskier
    - Ignores correlation and probabilities
  - **Scenario Analysis**
    - Multiple correlated variables together
    - Best, base, worst states
    - Probabilities sum to 1.0
    - Computes E(NPV) and SD
    - Only 3–5 discrete states

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1: Sensitivity Break-Even Margin (Varada Tools Pump Line)
- **Shailaja's words first:** "If my base NPV cushion is ₹1.09 crore, what percentage drop in selling price or jump in variable cost wipes that cushion clean out?"
- **Question:** Varada Tools' new pump line requires an initial outlay of ₹10.00 crore for 4 years at a 10% discount rate (\$	ext{PVAF}_{10\%,4} = 3.1699\$). Expected annual sales are ₹8.00 crore, variable costs ₹4.00 crore, and fixed cash costs ₹0.50 crore (annual net cash flow = ₹3.50 crore). Find Base NPV and the sensitivity percentage for (a) Selling Price, (b) Variable Cost, and (c) Initial Outlay. Which variable is most critical?
- *Pause for learner calculation.*
- **Calculator key presses:**
  1. Base PV of inflows: `3.50 × 3.1699 = 11.09` crore → `11.09 − 10.00 = 1.09` crore (Base NPV).
  2. PV of Sales: `8.00 × 3.1699 = 25.36` crore → Price Sensitivity: `1.09 ÷ 25.36 × 100 = 4.30%`.
  3. PV of Variable Cost: `4.00 × 3.1699 = 12.68` crore → VC Sensitivity: `1.09 ÷ 12.68 × 100 = 8.60%`.
  4. Outlay Sensitivity: `1.09 ÷ 10.00 × 100 = 10.90%`.
- **Answer:** Base NPV = **₹1.09 crore**; Sensitivity margins: Selling Price **4.30%**, Variable Cost **8.60%**, Initial Outlay **10.90%**. **Selling Price** is the most critical variable.
- **Decision meaning:** Even a 4.30% price cut turns the pump line negative—Shailaja must lock dealer pricing before signing.
- **Second check:** Drop sales by 4.30% (`8.00 × 0.957 = 7.656` cr) → new annual CF = `7.656 − 4.00 − 0.50 = 3.156` cr → `3.156 × 3.1699 = 10.004` cr ≈ ₹10.00 cr outlay → NPV ≈ 0. Verified!

### Sum 2: Scenario Analysis — Expected NPV, SD(NPV), and CV
- **Shailaja's words first:** "Combine my good monsoon, normal monsoon, and drought NPVs by how likely each is, and tell me how wildly the result swings per rupee of expected gain."
- **Question:** Dattatreya models three coherent scenarios for the pump line: Best Case (probability 0.25, NPV = +₹4.00 cr), Base Case (probability 0.50, NPV = +₹1.00 cr), and Worst Case (probability 0.25, NPV = −₹1.00 cr). Calculate Expected NPV, Standard Deviation of NPV, and Coefficient of Variation.
- *Pause for learner calculation.*
- **Calculator key presses:**
  1. Check probabilities: `0.25 + 0.50 + 0.25 = 1.00`.
  2. Expected NPV: `(0.25 × 4) + (0.50 × 1) + (0.25 × −1) = 1.00 + 0.50 − 0.25 = 1.25` crore.
  3. Squared deviations × probability:
     - Best: `4.00 − 1.25 = 2.75` → `× 2.75 = 7.5625` → `× 0.25 = 1.890625`
     - Base: `1.00 − 1.25 = −0.25` → `× −0.25 = 0.0625` → `× 0.50 = 0.03125`
     - Worst: `−1.00 − 1.25 = −2.25` → `× −2.25 = 5.0625` → `× 0.25 = 1.265625`
  4. Variance = `1.890625 + 0.03125 + 1.265625 = 3.1875` → Press `√` → SD = **₹1.7854 crore**.
  5. CV = `1.7854 ÷ 1.25 = 1.43`.
- **Answer:** Expected NPV = **₹1.25 crore**, SD(NPV) = **₹1.79 crore**, CV = **1.43**.
- **Decision meaning:** Expected NPV is positive, but SD (₹1.79 cr) exceeds E(NPV) (₹1.25 cr), so Mandovi Bank must verify Varada can survive a ₹1.00 crore worst-case loss.
- **Second check (shortcut \$	ext{E}(X^2) - [	ext{E}(X)]^2\$):** `(0.25 × 16) + (0.50 × 1) + (0.25 × 1) − (1.25 × 1.25) = 4.00 + 0.50 + 0.25 − 1.5625 = 3.1875` → `√3.1875 = 1.7854`. Verified!

## 6. Case Study (5-Mark Exam Style) & 5 Standalone Questions

### 5-Mark Case: Kaveri Agro Mills, Mandya (Different Company & Town)
Kaveri Agro Mills (Mandya), managed by Ramesh and CFO Priya, plans a ₹200 lakh grain-sorting unit with a 3-year life and a 10% discount rate (\$	ext{PVAF}_{10\%,3} = 2.4869\$). Base annual sales are ₹180 lakh, variable costs are 50% of sales, and incremental fixed cash costs are nil.
1. *(Typed, no options)* Compute the unit's Base NPV (in ₹ lakh, to 2 decimal places).
   - **Answer:** **₹23.82 lakh** (Annual CF = `180 × 50% = ₹90 lakh`; PV = `90 × 2.4869 = ₹223.82 lakh`; NPV = `223.82 − 200 = ₹23.82 lakh`).
2. *(Typed, no options)* Compute the sensitivity percentage (break-even margin) for Selling Price (to 2 decimal places).
   - **Answer:** **5.32%** (PV of Sales = `180 × 2.4869 = ₹447.64 lakh`; Sensitivity % = `23.82 / 447.64 × 100 = 5.32%`).
3. If annual sales volume increases by 10% while variable cost stays at 50% of sales and all other inputs stay constant, what is the revised NPV?
   - **Answer:** **₹46.20 lakh** (New CF = `₹99 lakh`; PV = `99 × 2.4869 = ₹246.20 lakh`; NPV = `₹46.20 lakh`).
4. If a regional drought simultaneously lowers selling price, cuts grain volume, and raises power costs, which risk-analysis technique should Priya apply instead of sensitivity analysis?
   - **Answer:** **Scenario Analysis** (multiple correlated variables shifting together across Best/Base/Worst states).
5. Which statement is **incorrect** regarding Priya's sensitivity analysis? (a) It is also known as "what-if" analysis; (b) A steeper slope on a spider graph indicates higher sensitivity; (c) It automatically incorporates the probability of each adverse outcome; (d) It identifies critical variables needing tighter forecasting.
   - **Answer:** **(c)** (sensitivity analysis assigns no probabilities).

### 5 Past-Exam Style Standalone Questions (Uncovered Points)
1. *(3-Statement True/False)* Consider: (1) Stand-alone risk measures variability of a project's cash flows in isolation; (2) Market (beta) risk can be eliminated by holding a diversified portfolio; (3) Coefficient of Variation is meaningful only when Expected NPV is positive. Which are correct?
   - **Answer:** **1 and 3 only** (market/systematic risk cannot be diversified away; unsystematic risk can).
2. Two projects have unequal scales: Project X has E(NPV) = ₹20 lakh, SD = ₹10 lakh; Project Y has E(NPV) = ₹50 lakh, SD = ₹20 lakh. Which project has lower relative risk per rupee of expected NPV?
   - **Answer:** **Project Y** (\$	ext{CV}_Y = 20/50 = 0.40 < 	ext{CV}_X = 10/20 = 0.50\$).
3. Which of the following is an **internal** (rather than external) source of project risk? (a) Import liberalisation; (b) Competitor entry; (c) Machinery breakdown and labour turnover; (d) Tax policy revision.
   - **Answer:** **(c)**.
4. In CVP sensitivity testing, varying which four inputs one at a time alters Break-Even Point and operating profit?
   - **Answer:** **Unit selling price, variable cost per unit, fixed costs, and sales volume**.
5. Why is Scenario Analysis still limited when evaluating complex international projects with continuous shifts in exchange rates, inflation, and demand?
   - **Answer:** **It examines only a small discrete number of states (typically 3–5) with subjective probabilities**, rather than the full continuous probability distribution.

## 7. Homework (Bridges into B16)
Shailaja tells Dattatreya: "Three scenarios (Best, Base, Worst) only look at a single total NPV. What if Year 1 is a bad monsoon and Year 2 is a good monsoon—or what if a bad Year 1 drags Year 2 down with it? And what if we test-launch a small pilot first and only expand if Year 1 succeeds?" **Homework:** Think about how a bad Year 1 either cancels out or snowballs into Year 2—we will measure that exact snowball in B16.

## 8. Machine-Checked Coverage Table (B15)

```csv
lesson,step,fids,qids
B15,1,B5.1f1 B5.1f2 B5.1f6,
B15,2,B5.1f3 B5.1f4 B5.1f5 B5.1f7,B5.1-1
B15,3,B5.2f1 B5.2f2 B5.2f3 B5.2f4 B5.2f7,B5.2-3 B5.2-4 B5.2-5 B5.2-9 B5.2-13
B15,4,B5.2f5,B5.2-1 B5.2-7 B5.2-10
B15,5,B5.2f6 B5.3f1 B5.3f2 B5.3f4 B5.3f5,B5.2-6 B5.2-11 B5.2-12 B5.3-1
B15,6,B5.3f3 B5.3f6 B5.3f7,B5.2-8 B5.3-2
```

---

# Class B16: Hillier, Simulation and the Decision Tree (`B5.4`, `B5.5`, `B5.6`)

## 1. Goal & Opening
- **Goal:** Equip bank officers to quantify multi-year NPV risk analytically (Hillier Model), run continuous random trials (Monte Carlo Simulation), and map sequential staged choices (Decision Trees).
- **Opening (Varada Tools Limited, Haveri):** Answering B15's homework, Dattatreya walks in with two sheets for Varada's pump line. "Shailaja, in B15 you asked whether a bad Year 1 cancels out in Year 2 or snowballs into Year 2—and whether we can start with a ₹2 crore pilot before committing the full ₹10 crore." Today Tejas learns the three advanced tools that answer all three questions: Hillier's formula for multi-year correlation, Hertz's Monte Carlo computer trials for continuous uncertainty, and a Decision Tree for staged real options.

## 2. Steps & Depth

1. **Step 1 — Hillier Model (1963): Expected NPV at the Risk-Free Rate** (`B5.4f1`, `B5.4f2`, `B5.4f3`)
   - *Link:* To measure how Year 1 and Year 2 uncertainties combine without running a computer simulation, Frederick S. Hillier (1963) built an exact formula—starting with Expected NPV discounted at the **risk-free rate (\$r_f\$)**.
   - *Depth:* **Asked often** (9 recall rows across `2024`–`2026-12`, including 5x on `B5.4-1`) — teach slowly: why Hillier uses \$r_f\$ (not RADR) to avoid double-counting risk, and \$	ext{E(NPV)} = \sum [	ext{E(CF}_t)/(1+r_f)^t] - I_0\$.

2. **Step 2 — Hillier's Three Correlation Cases & Probability of Loss (\$Z\$-score)** (`B5.4f4`, `B5.4f5`, `B5.4f6`, `B5.4f7`)
   - *Link:* Now we answer Shailaja's exact snowball question: what is \$	ext{SD(NPV)}\$ when annual cash flows are independent vs. perfectly correlated vs. mixed?
   - *Depth:* **Asked often** (`B5.4-1` through `B5.4-10`) — teach slowly with Worked Sum 1:
     - Independent (\$
ho = 0\$): \$	ext{SD(NPV)} = \sqrt{\sum [	ext{SD}_t^2 / (1+r_f)^{2t}]}\$ (bad years partially offset good years → lowest SD).
     - Perfectly Positively Correlated (\$
ho = +1\$): \$	ext{SD(NPV)} = \sum [	ext{SD}_t / (1+r_f)^t]\$ (deviations compound in the same direction → maximum SD).
     - Mixed/Partially Correlated: splits each year into independent + correlated parts; strictly \$	ext{SD}_{	ext{indep}} < 	ext{SD}_{	ext{mixed}} < 	ext{SD}_{	ext{corr}}\$.
     - Normal loss probability: \$Z = (0 - 	ext{E(NPV)}) / 	ext{SD(NPV)}\$ (more negative \$Z\$ = smaller chance of loss).

3. **Step 3 — Monte Carlo Simulation (David B. Hertz, 1964): Concept & 5 Steps in Order** (`B5.5f1`, `B5.5f2`, `B5.5f3`)
   - *Link:* Hillier needs neat annual means and SDs, but Shailaja's pump line has continuous uncertainty in price, steel cost, volume, and life all interacting at once—so we let a computer roll the dice thousands of times.
   - *Depth:* **Asked once / twice** (`B5.5-1` in `2025-06`, `B5.5-2` in `2025-12`) — teach clearly with the 5 steps as a story in exact order:
     - *Memory Hook (**M-S-R-C-R** — "Make, Specify, Roll, Compute, Repeat"):* (1) **M**odel the NPV/IRR formula → (2) **S**pecify input probability distributions & correlations → (3) **R**oll random numbers to sample each input → (4) **C**ompute trial NPV/IRR → (5) **R**epeat thousands of times to plot the full NPV distribution.

4. **Step 4 — Simulation Outputs, Discount Rate (\$r_f\$), Advantages & Drawbacks** (`B5.5f4`, `B5.5f5`, `B5.5f6`, `B5.5f7`)
   - *Link:* Once the computer prints 10,000 trial NPVs, Tejas must know what numbers to read off the chart—and what traps can make a simulation misleading.
   - *Depth:* **Asked once / twice** (`B5.5-1`, `B5.5-2`) — clear structured lines: outputs (E(NPV), SD(NPV), min/max range, \$P(	ext{NPV}<0)\$); discount at \$r_f\$ (never RADR, to avoid double-counting); advantages (unlimited simultaneous continuous changes, non-linear interactions, tail risk); drawbacks ("garbage in, garbage out" if input distributions/correlations are wrong, higher modelling cost, descriptive only—no built-in accept/reject rule).

5. **Step 5 — Decision Tree Analysis: Squares, Circles & Real Options** (`B5.6f1`, `B5.6f2`, `B5.6f3`, `B5.6f6`)
   - *Link:* Hillier and Simulation assume Varada commits all ₹10 crore on Day 1 and watches passively; what if Shailaja launches a ₹2 crore pilot first and decides later whether to expand or abandon?
   - *Depth:* **Never asked in recalls but in the syllabus** (`B5.6` — keep tight, visual, and memorable, plus one quick check) — Squares (\$\square\$) = Decision Nodes (management picks highest EV; no probabilities on outgoing branches); Circles (\$ igcirc\$) = Chance/Event Nodes (nature picks; outgoing probabilities sum to 1.0); explicitly values real options (expand, abandon, defer) that static NPV ignores.
   - *Memory Hook:* **"Square = Suit (management decides); Circle = Coin (chance decides)."**

6. **Step 6 — Solving by Rollback (Backward Induction), Joint Probabilities & Limits** (`B5.6f4`, `B5.6f5`, `B5.6f7`)
   - *Link:* With the tree drawn from left (today) to right (future), Dattatreya walks backwards from right to left to find today's true value.
   - *Depth:* **Never asked in recalls but in the syllabus** — teach cleanly with Worked Sum 2: Rollback right-to-left (expected value at circles, max branch at squares, prune inferior branches); joint probability of a terminal path = product of conditional probabilities along that path (all terminal joint probabilities sum to 1.0); limitation = combinatorial explosion ("bushy mess") and subjective conditional probabilities (use Monte Carlo for continuous non-sequential uncertainty).

## 3. Confusions (Trap-Driven)
1. **Hillier Independent vs. Perfectly Correlated Formula** — *Test:* Independent = square-root of sum of **squared** discounted SDs (lower risk); Perfectly Correlated = plain sum of discounted SDs (highest risk).
2. **Discount Rate in Hillier & Simulation (\$r_f\$ vs. RADR)** — *Test:* Both models measure risk explicitly via \$	ext{SD(NPV)}\$; always discount at **\$r_f\$**, because using RADR double-counts risk.
3. **Decision Node (\$\square\$) vs. Chance Node (\$ igcirc\$)** — *Test:* Management chooses the highest-NPV branch at a **Square** (no branch probabilities); Nature rolls probabilities summing to 1.0 at a **Circle** (compute probability-weighted EV).
4. **Scenario Analysis vs. Monte Carlo Simulation** — *Test:* 3–5 discrete hand-built states = Scenario; thousands of continuous random computer trials = Monte Carlo Simulation (Hertz, 1964).
5. **Decision Tree vs. Monte Carlo Simulation** — *Test:* Sequential staged decisions (pilot → expand/abandon) = Decision Tree; continuous multi-variable uncertainty without sequential choices = Simulation.

## 4. Mind Map (Max 4 Words per Leaf)
- **Centre:** Advanced Risk Models
  - **Hillier Model (1963)**
    - Analytical NPV and SD
    - Discounts at risk-free rate
    - Independent: sqrt summed variances
    - Correlated: sum discounted SDs
    - Z-score gives loss probability
  - **Monte Carlo (Hertz 1964)**
    - Continuous random computer trials
    - 5 steps: M-S-R-C-R
    - Discounts at risk-free rate
    - Captures non-linear tail risks
    - GIGO if correlations omitted
  - **Decision Trees**
    - Sequential staged investment choices
    - Squares decide; circles chance
    - Solve right-to-left rollback
    - Values expand/abandon real options
    - Bushy mess if huge

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1: Hillier Model — Independent vs. Perfectly Correlated Cash Flows (Varada Tools)
- **Shailaja's words first:** "If Year 2's pump sales have nothing to do with Year 1, how bumpy is my NPV—and how much bumpier does it get if a weak Year 1 locks in a weak Year 2?"
- **Question:** A 2-year mini-line at Varada Tools costs ₹10.00 crore today, with risk-free rate \$r_f = 10\%\$. Year 1 expected cash flow is ₹6.60 crore (SD = ₹2.20 crore); Year 2 expected cash flow is ₹7.26 crore (SD = ₹2.42 crore). Find (a) Expected NPV, (b) SD(NPV) if cash flows are independent, (c) SD(NPV) if perfectly positively correlated, and (d) the \$Z\$-score for \$	ext{NPV} < 0\$ in both cases.
- *Pause for learner calculation.*
- **Calculator key presses:**
  1. Expected NPV: `6.60 ÷ 1.10 = 6.00`; `7.26 ÷ 1.21 = 6.00`; `6.00 + 6.00 − 10.00 = 2.00` crore.
  2. Discounted annual SDs: Year 1: `2.20 ÷ 1.10 = 2.00` cr; Year 2: `2.42 ÷ 1.21 = 2.00` cr.
  3. Independent SD(NPV): `(2.00 × 2.00) + (2.00 × 2.00) = 4.00 + 4.00 = 8.00` → Press `√` → **₹2.83 crore**.
  4. Perfectly Correlated SD(NPV): `2.00 + 2.00 = 4.00` → **₹4.00 crore**.
  5. \$Z\$-scores: Independent: `(0 − 2.00) ÷ 2.83 = −0.71`; Correlated: `(0 − 2.00) ÷ 4.00 = −0.50`.
- **Answer:** E(NPV) = **₹2.00 crore**; Independent SD = **₹2.83 crore** (\$Z = -0.71\$); Correlated SD = **₹4.00 crore** (\$Z = -0.50\$).
- **Decision meaning:** Perfect correlation raises risk by 41% (₹4.00 cr vs. ₹2.83 cr) and makes \$Z\$ less negative (−0.50 vs. −0.71), meaning a higher probability of loss.
- **Second check:** Check ordering: \$	ext{SD}_{	ext{indep}}\$ (`2.83`) \$<\$ \$	ext{SD}_{	ext{corr}}\$ (`4.00`), and \$2.83^2 = 8.01  pprox 4 + 4\$. Verified!

### Sum 2: Decision Tree Rollback (Varada Tools Pilot-Then-Expand)
- **Shailaja's words first:** "If I spend ₹2 crore on a pilot first and keep the right to walk away if demand is weak, is the staged plan worth doing?"
- **Question:** Varada Tools can spend ₹2.00 crore on a Year-0 pilot. Demand turns out Strong (probability 0.60) or Weak (probability 0.40). If Strong, Shailaja can Expand (PV of future net cash flows = +₹8.00 cr) or Stop (+₹1.00 cr). If Weak, she can Expand (−₹3.00 cr) or Abandon (+₹0.50 cr salvage). Solve by backward induction.
- *Pause for learner calculation.*
- **Calculator key presses:**
  1. Rightmost Decision Node (Strong): compare `+8.00` vs. `+1.00` → choose **Expand (+₹8.00 cr)**; prune Stop.
  2. Rightmost Decision Node (Weak): compare `−3.00` vs. `+0.50` → choose **Abandon (+₹0.50 cr)**; prune Expand.
  3. Roll back to Chance Node: `(0.60 × 8.00) + (0.40 × 0.50) = 4.80 + 0.20 = 5.00` crore.
  4. Subtract Year-0 pilot outlay: `5.00 − 2.00 = +3.00` crore.
- **Answer:** Expected NPV = **+₹3.00 crore** (Accept staged pilot).
- **Decision meaning:** The abandonment option rescues the Weak branch (+₹0.50 cr instead of −₹3.00 cr), turning a risky bet into a clear +₹3.00 crore win.
- **Second check (Joint Path NPVs):** Path 1 (Strong → Expand): `0.60 × (8.00 − 2.00) = 3.60`; Path 2 (Weak → Abandon): `0.40 × (0.50 − 2.00) = −0.60`; Total = `3.60 − 0.60 = +₹3.00 crore`. Verified!

## 6. Case Study (5-Mark Exam Style) & 5 Standalone Questions

### 5-Mark Case: Deccan Cold Chain Ltd, Nashik (Different Company & Town)
Deccan Cold Chain Ltd (Nashik) evaluates a 2-year cold-storage unit costing ₹50 lakh today. The risk-free rate is 10%. Expected annual cash flows and standard deviations are: Year 1: E(CF) = ₹33.00 lakh, SD = ₹11.00 lakh; Year 2: E(CF) = ₹36.30 lakh, SD = ₹12.10 lakh.
1. *(Typed, no options)* Compute Expected NPV under Hillier's Model (in ₹ lakh).
   - **Answer:** **₹10.00 lakh** (`33/1.10 + 36.30/1.21 − 50 = 30 + 30 − 50 = ₹10.00 lakh`).
2. *(Typed, no options)* Compute SD(NPV) assuming annual cash flows are perfectly **independent** (to 2 decimal places).
   - **Answer:** **₹14.14 lakh** (Discounted SDs: `11/1.10 = 10` and `12.10/1.21 = 10`; \$\sqrt{10^2 + 10^2} = \sqrt{200} = ₹14.14	ext{ lakh}\$).
3. *(Typed, no options)* Compute SD(NPV) assuming annual cash flows are **perfectly positively correlated**.
   - **Answer:** **₹20.00 lakh** (`10 + 10 = ₹20.00 lakh`).
4. Under the perfectly correlated case, what is the \$Z\$-score used to look up \$P(	ext{NPV} < 0)\$?
   - **Answer:** **−0.50** (`(0 − 10) / 20 = −0.50`).
5. Why must Deccan's finance team discount cash flows at the 10% risk-free rate rather than a 15% risk-adjusted discount rate inside Hillier's Model?
   - **Answer:** **To avoid double-counting risk**, since risk is already measured explicitly by \$	ext{SD(NPV)}\$.

### 5 Past-Exam Style Standalone Questions (Uncovered Points)
1. *(Order Steps)* Arrange the five steps of Monte Carlo Simulation (David B. Hertz, 1964) in correct sequence: (i) Draw random numbers to sample inputs; (ii) Build financial NPV/IRR model; (iii) Repeat thousands of times to plot distribution; (iv) Specify input probability distributions and correlations; (v) Compute trial NPV/IRR.
   - **Answer:** **(ii) → (iv) → (i) → (v) → (iii)**.
2. What is the key risk if an analyst omits correlations between selling price and sales volume in a Monte Carlo simulation?
   - **Answer:** **Garbage in, garbage out (unrealistic random trial combinations)** that distort the simulated NPV distribution.
3. Under Hillier's Model, if a project has positive annual standard deviations, which inequality always holds across correlation regimes?
   - **Answer:** **\$	ext{SD(Independent)} < 	ext{SD(Mixed)} < 	ext{SD(Perfectly Correlated)}\$**.
4. In a Decision Tree, which node is drawn as a square (\$\square\$) and which has outgoing branch probabilities summing to 1.0?
   - **Answer:** **Decision Node = Square (\$\square\$)** (no probabilities); **Chance/Event Node = Circle (\$ igcirc\$)** (probabilities sum to 1.0).
5. Which statement about Monte Carlo Simulation is **incorrect**? (a) It handles continuous distributions and non-linear interactions; (b) It generates \$P(	ext{NPV}<0)\$; (c) It provides an automatic, built-in accept/reject optimisation rule; (d) Cash flows in trials are discounted at \$r_f\$.
   - **Answer:** **(c)** (simulation is descriptive, not a standalone decision rule).

## 7. Homework (Bridges into B17)
After seeing Hillier and Simulation, Shailaja frowns: "Dattatreya, these models tell me how bumpy the pump line is on its own—and they don't give me a single 'Accept or Reject' rule! How does this pump line affect the safety of Varada Tools as a whole, how can I reduce the risk before signing, and how do I actually adjust my NPV for risk without double-counting?" **Homework:** If you adjust cash flows downward AND raise the discount rate upward on the same project, what mistake have you just committed? We settle that in B17.

## 8. Machine-Checked Coverage Table (B16)

```csv
lesson,step,fids,qids
B16,1,B5.4f1 B5.4f2 B5.4f3,B5.4-1 B5.4-2 B5.4-3 B5.4-9 B5.4-10
B16,2,B5.4f4 B5.4f5 B5.4f6 B5.4f7,B5.4-5 B5.4-6 B5.4-7 B5.4-8
B16,3,B5.5f1 B5.5f2 B5.5f3,B5.5-1
B16,4,B5.5f4 B5.5f5 B5.5f6 B5.5f7,B5.5-2
B16,5,B5.6f1 B5.6f2 B5.6f3 B5.6f6,
B16,6,B5.6f4 B5.6f5 B5.6f7,
B16,SAME,B5.5f8,
```

---

# Class B17: Choosing a Project When the Future Is Not Sure (`B5.7`, `B5.8`, `B5.9`, `B5.10`)

## 1. Goal & Opening
- **Goal:** Teach bank officers to evaluate within-firm corporate risk, mitigate project risk operationally and financially, and make clean accept/reject decisions using RADR, Certainty Equivalent, and practical corporate rules without double-counting risk.
- **Opening (Varada Tools Limited, Haveri):** Answering B16's homework, Tejas tells Shailaja straight: "If you cut cash flows AND raise the discount rate on the same spreadsheet, you've punished the pump line twice—and you might reject a good factory!" Today, Shailaja and Tejas settle the final investment decision: first checking how the pump line interacts with Varada's existing hand-tools business (corporate risk), then trimming downside risk before signing (mitigation), and finally choosing ONE clean decision rule (RADR or Certainty Equivalent) alongside how Indian boards and banks actually approve projects in practice.

## 2. Steps & Depth

1. **Step 1 — Corporate (Within-Firm) Risk & Why Lenders Care** (`B5.7f1`, `B5.7f2`, `B5.7f3`, `B5.7f5`, `B5.7f7`)
   - *Link:* Tejas is a banker, not a diversified stock investor—if Varada's total earnings swing wildly, Mandovi Bank faces default even if shareholders hold 50 other stocks.
   - *Depth:* **Asked often** (13 recall rows across `2024-12`–`2026-12`, including 11x on `B5.7-1`) — teach slowly: corporate risk = project's contribution to total firm earnings variability (measured by corporate beta, sitting between stand-alone and market risk); matters to undiversified stakeholders (employees, lenders, suppliers, managers); governs credit rating, debt capacity, and indirect financial distress costs (lost customers, tighter supplier credit, higher borrowing spreads, asset fire-sales) that begin well before formal insolvency.

2. **Step 2 — Correlation Inside the Firm & Three-Component Corporate RADR** (`B5.7f4`, `B5.7f6`, `B5.7f8`)
   - *Link:* Shailaja asks: "My hand tools sell in dry months and my pumps sell in monsoon months—doesn't that actually calm Varada's total profits down?"
   - *Depth:* **Asked often** (`B5.7-2`, `B5.7-3`) — teach slowly: diversification across imperfectly correlated lines (\$
ho < +1\$) reduces portfolio variance; \$
ho = +1\$ gives zero benefit, \$
ho = -1\$ gives maximum internal hedge; a high stand-alone SD project can have LOW corporate risk if counter-cyclical. Introduce the 3-component corporate RADR formula: \$k = R_f + n + dk\$ (where \$R_f + n =\$ firm's normal WACC, and \$dk\$ can be \$+\$, \$0\$, or \$-\$ depending on project differential risk).

3. **Step 3 — Managing & Mitigating Project Risk Before Signing** (`B5.8f1`, `B5.8f2`, `B5.8f3`, `B5.8f4`, `B5.8f5`, `B5.8f6`, `B5.8f7`)
   - *Link:* Before pricing the remaining risk into the NPV, Shailaja wants to shrink, transfer, or share every avoidable risk.
   - *Depth:* **Never asked in recalls but in the syllabus** (`B5.8` — concise structured card/walkthrough) — goal is to protect firm value (not eliminate all risk, which eliminates return): (1) Fixed-price turnkey & long-term supply/offtake contracts (transfer cost/price risk, cap upside savings); (2) Financial hedging (forwards/futures lock both ways; options protect downside while preserving upside for a premium; swaps); (3) Insurance (fire, marine, political/expropriation, credit default—market demand risk is uninsurable); (4) Sequential/phased capex, pilots, joint ventures (share capital & host political risk), abandonment options; (5) Conservative financial leverage & liquidity buffers.

4. **Step 4 — Risk-Adjusted Discount Rate (RADR): Additive vs. Multiplicative** (`B5.9f2`, `B5.9f5`, `B5.9f11`)
   - *Link:* Once avoidable risks are hedged, Tejas needs an accept/reject rule for the remaining risk—Method 1 adjusts the **denominator** (discount rate).
   - *Depth:* **Asked often** (21+ recall mentions across `B5.9-1` [14x], `B5.9-4`, `B5.9-6`, `B5.1-2`, `B5.1-5`, `B5.2-2`, `A1.1-8`, `C2.1-18`, `C2.1-21`) — teach slowly with Worked Sum 2: higher systematic/project risk → higher RADR → lower PV; accept if \$	ext{NPV}_{	ext{RADR}} > 0\$ or \$	ext{IRR} > 	ext{RADR}\$; **both forms**: Additive \$k = R_f + 	ext{RP}\$ (or CAPM) and Multiplicative \$	ext{RADR} = (1 + R_f)(1 + 	ext{RP}) - 1\$ (crucial exam check when additive doesn't match options!). Never confuse RADR with ADR.

5. **Step 5 — Certainty Equivalent (CE) Method & The Golden Non-Double-Counting Rule** (`B5.9f1`, `B5.9f3`, `B5.9f4`, `B5.9f6`, `B5.9f7`, `B5.9f8`, `B5.9f9`)
   - *Link:* Dattatreya asks: "Raising the discount rate assumes risk snowballs exponentially every year—what if Year 1 is safe and Year 3 is risky? Can we adjust the **numerator** instead?"
   - *Depth:* **Asked often** (`B5.9-2` [3x], `B5.9-3`, `B5.1-3`, `B5.1-4`, `B5.10-1`) — teach slowly with Worked Sum 1: multiply each risky \$	ext{CF}_t\$ by \$ lpha_t\$ (\$0 \le  lpha_t \le 1\$, declining over time; \$ lpha_0 = 1.0\$) to get a 100% certain cash flow, then discount at **\$r_f\$ (NEVER RADR!)**. Compare CE vs. RADR: CE is theoretically superior (separates time value \$r_f\$ from risk \$ lpha_t\$; handles non-uniform risk), while RADR is more practical via CAPM; exact mathematical bridge: \$ lpha_t = [(1 + r_f)/(1 + 	ext{RADR})]^t\$. One clear line on Conservative Estimates (pessimistic cash flow) and the **Golden Rule**: NEVER combine Conservative Estimates, CE, and RADR on the same project!

6. **Step 6 — Risk Analysis in Practice: What Indian Boards & Banks Actually Do** (`B5.10f1`, `B5.10f2`, `B5.10f3`, `B5.10f4`, `B5.10f5`)
   - *Link:* Tejas puts down the textbook and asks Dattatreya: "When Mandovi Bank's credit committee meets tomorrow, do they really run Monte Carlo—or what tools do they actually check?"
   - *Depth:* **Never asked in recalls but in the syllabus** (`B5.10` — crisp practical checklist) — Indian corporates and banks combine NPV/IRR with sensitivity/scenario analysis, DSCR stress testing, shorter payback cutoffs (for small replacements or when 10–15 yr forecasts are unreliable), conservative estimates, and RADR by risk class; ARR/ROCE stay popular because banks review projected P&L/balance sheets; watch the 4 cash-flow estimation pitfalls (confusing accounting profit with cash flow, keeping sunk costs, omitting opportunity costs, forgetting incremental working capital).

7. **Step 7 — Multi-Method Golden Rule, Divisional Hurdle Rates & Post-Audits** (`B5.10f6`, `B5.10f7`, `B5.10f8`, `B5.10f9`)
   - *Link:* Finally, Shailaja signs off on the pump line—and asks how Varada should review the project after launch and price safer vs. riskier divisions next year.
   - *Depth:* **Never asked in recalls but in the syllabus** — three punchy executive rules: (1) Test every major proposal with multiple complementary methods (NPV + IRR + Sensitivity + Payback) and an NPV profile across a band of hurdle rates when WACC is uncertain; (2) Never apply one firm-wide WACC to all divisions of a conglomerate (it rejects safe low-beta projects and accepts risky high-beta projects); (3) Run post-completion audits (cannot undo sunk costs, but curb optimism bias and improve future forecasting).

## 3. Confusions (Trap-Driven)
1. **Certainty Equivalent (CE) vs. RADR** — *Test:* Adjust **numerator** (\$ lpha_t 	imes 	ext{CF}_t\$) and discount at **\$r_f\$** = CE; leave numerator unadjusted and raise **denominator** (\$k = r_f + 	ext{RP}\$) = RADR. Never do both!
2. **Additive RADR vs. Multiplicative RADR** — *Test:* Standard CAPM/RADR uses \$R_f + 	ext{RP}\$; if that number is missing from exam options, compute \$(1 + R_f)(1 + 	ext{RP}) - 1\$.
3. **Stand-Alone Risk vs. Corporate Risk** — *Test:* A project with high stand-alone SD can have **low** corporate risk if its cash flows are negatively correlated (\$
ho < 0\$) with existing firm operations.
4. **Firm-Wide WACC vs. Divisional Hurdle Rate** — *Test:* A safe division's project earning below corporate WACC can still create value if it beats its own lower-risk divisional hurdle rate (\$dk < 0\$).
5. **Forwards/Futures vs. Options (and Insurance vs. Hedging)** — *Test:* Forwards lock both upside and downside; Options cap downside while keeping upside (for a premium); Insurance covers specific hazards (fire, transit, political), not market demand risk.

## 4. Mind Map (Max 4 Words per Leaf)
- **Centre:** Risk-Adjusted Project Choice
  - **Corporate Risk**
    - Impact on total firm
    - Matters to lenders, staff
    - Counter-cyclical projects hedge internally
    - Corporate RADR: Rf+n+dk
    - Indirect distress starts early
  - **Risk Mitigation**
    - Fixed-price turnkey contracts
    - Forwards, options, swaps hedge
    - Insurance covers insurable hazards
    - Phased capex, joint ventures
    - Conservative debt, liquidity buffers
  - **CE vs. RADR**
    - CE: numerator at Rf
    - RADR adjusts denominator k
    - Additive or multiplicative RADR
    - Never double-count risk
    - Bridge: [(1+Rf)/(1+RADR)]^t
  - **Practice & Governance**
    - Shorter payback, DSCR stress
    - Watch 4 CF pitfalls
    - Divisional hurdle, not one-WACC
    - Post-audits curb optimism bias

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1: Certainty Equivalent (CE) vs. RADR (Varada Tools Pump Line)
- **Shailaja's words first:** "Show me the pump line's NPV both ways—first by shrinking each year's cash flow to its safe equivalent and discounting at the risk-free rate, and second by keeping the full cash flow and using a higher discount rate."
- **Question:** Varada Tools invests ₹10.00 crore today for expected cash flows of ₹5.00 crore/year for 3 years. Risk-free rate \$r_f = 6\%\$; RADR = 12% (\$	ext{PVAF}_{12\%,3} = 2.4018\$). Certainty equivalent coefficients are \$ lpha_1 = 0.90\$, \$ lpha_2 = 0.80\$, \$ lpha_3 = 0.70\$. Compute (a) \$	ext{NPV}_{	ext{CE}}\$, (b) \$	ext{NPV}_{	ext{RADR}}\$, and (c) the implied Year-2 \$ lpha_2\$ that would make RADR match CE.
- *Pause for learner calculation.*
- **Calculator key presses:**
  1. **CE Method (discount at \$r_f = 6\%\$):**
     - Year 1 CE CF: `5.00 × 0.90 = 4.50` → `4.50 ÷ 1.06 = 4.2453`
     - Year 2 CE CF: `5.00 × 0.80 = 4.00` → `4.00 ÷ 1.06 ÷ 1.06 = 3.5600`
     - Year 3 CE CF: `5.00 × 0.70 = 3.50` → `3.50 ÷ 1.06 ÷ 1.06 ÷ 1.06 = 2.9387`
     - Total PV = `4.2453 + 3.5600 + 2.9387 = 10.74` cr → \$	ext{NPV}_{	ext{CE}} = 10.74 - 10.00 = \mathbf{+₹0.74	ext{ crore}}\$.
  2. **RADR Method (discount unadjusted CF at 12%):**
     - `5.00 × 2.4018 = 12.01` cr → \$	ext{NPV}_{	ext{RADR}} = 12.01 - 10.00 = \mathbf{+₹2.01	ext{ crore}}\$.
  3. **Implied Year-2 \$ lpha_2\$ under 12% RADR:**
     - `1.06 ÷ 1.12 = 0.9464` → `× 0.9464 = 0.8957`.
- **Answer:** \$	ext{NPV}_{	ext{CE}} = \mathbf{+₹0.74	ext{ crore}}\$; \$	ext{NPV}_{	ext{RADR}} = \mathbf{+₹2.01	ext{ crore}}\$; implied \$ lpha_2 = \mathbf{0.8957}\$.
- **Decision meaning:** Both methods say **Accept**, and the gap shows Shailaja's Year-2 \$ lpha_2 = 0.80\$ is stricter than the 0.8957 implied by a 12% RADR.
- **Second check:** Verify Year-2 PV equivalence: `5.00 × 0.8957 ÷ 1.1236 = 3.9859` cr vs. `5.00 ÷ 1.2544 = 3.9860` cr. Identical!

### Sum 2: Additive vs. Multiplicative RADR & Corporate 3-Component RADR
- **Shailaja's words first:** "If the risk-free rate is 6% and my pump line carries a 6% risk premium (4% normal firm risk + 2% extra project risk), is my hurdle rate 12.00% or 12.36%?"
- **Question:** Given \$R_f = 6\%\$, normal firm risk \$n = 4\%\$, differential project risk \$dk = +2\%\$ (total Risk Premium = 6%), compute RADR under (a) the 3-component additive corporate formula and (b) the multiplicative formula.
- *Pause for learner calculation.*
- **Calculator key presses:**
  1. Additive: `6 + 4 + 2 = 12.00%`.
  2. Multiplicative: `1.06 × 1.06 = 1.1236` → `− 1 = 0.1236` → `× 100 = 12.36%`.
- **Answer:** Additive RADR = **12.00%**; Multiplicative RADR = **12.36%**.
- **Decision meaning:** On CAIIB exams, check whether the options list `12%` or `12.36%`—and remember \$dk\$ turns negative if a division is safer than the firm average.
- **Second check:** Difference equals the cross-term \$R_f 	imes 	ext{RP} = 0.06 	imes 0.06 = 0.0036 = 0.36\%\$; `12.00% + 0.36% = 12.36%`. Verified!

## 6. Case Study (5-Mark Exam Style) & 5 Standalone Questions

### 5-Mark Case: Sahyadri Packaging Ltd, Pune (Different Company & Town)
Sahyadri Packaging Ltd (Pune) evaluates a ₹100 lakh corrugated-box line generating expected cash flows of ₹50 lakh/year for 3 years. Risk-free rate \$R_f = 5\%\$, project Risk Premium \$	ext{RP} = 10\%\$ (\$	ext{PVAF}_{15\%,3} = 2.2832\$). Certainty equivalent coefficients are \$ lpha_1 = 0.90\$, \$ lpha_2 = 0.85\$, \$ lpha_3 = 0.80\$.
1. *(Typed, no options)* Compute the **multiplicative** RADR (in %, to 2 decimal places).
   - **Answer:** **15.50%** (`(1.05)(1.10) − 1 = 15.50%`).
2. *(Typed, no options)* Compute \$	ext{NPV}_{	ext{RADR}}\$ using the additive RADR of 15% (in ₹ lakh, to 2 decimal places).
   - **Answer:** **₹14.16 lakh** (`50 × 2.2832 − 100 = 114.16 − 100 = ₹14.16 lakh`).
3. *(Typed, no options)* Compute \$	ext{NPV}_{	ext{CE}}\$ (in ₹ lakh, to 2 decimal places).
   - **Answer:** **₹15.96 lakh** (CE CFs: 45, 42.5, 40; PV at 5% = `45/1.05 + 42.5/1.1025 + 40/1.157625 = 42.86 + 38.55 + 34.55 = ₹115.96 lakh`; NPV = `₹15.96 lakh`).
4. If Sahyadri's analyst discounts the certainty-equivalent cash flows (45, 42.5, 40) at the 15% RADR, what conceptual error occurs?
   - **Answer:** **Double-counting of risk**, which artificially depresses NPV and risks wrongly rejecting a viable project.
5. If this packaging line is counter-cyclical (\$
ho < 0\$) to Sahyadri's existing industrial-crate business, how does it affect Sahyadri's **corporate risk** and debt capacity?
   - **Answer:** **It acts as a natural internal hedge**, lowering consolidated corporate risk and allowing higher optimal debt capacity.

### 5 Past-Exam Style Standalone Questions (Uncovered Points)
1. *(3-Statement True/False)* Consider: (1) Using a single firm-wide WACC across all divisions of a conglomerate rejects safe low-beta projects and accepts risky high-beta projects; (2) Post-completion audits can recover sunk costs from failed projects; (3) Indirect bankruptcy costs begin well before formal insolvency. Which are correct?
   - **Answer:** **1 and 3 only** (post-audits cannot undo sunk costs, though they improve future forecasting).
2. In the three-component corporate RADR formula \$k = R_f + n + dk\$, what does a **negative** \$dk\$ signify?
   - **Answer:** **The project is safer (lower risk) than the firm's normal business risk** (\$R_f + n\$).
3. Which risk-mitigation tool protects a project against downside FX/commodity movements while preserving upside gains (in exchange for an upfront premium)?
   - **Answer:** **Options** (whereas forwards/futures lock both sides and cap upside).
4. Which of the following risks is generally **uninsurable** and must be managed operationally or via real options? (a) Fire at plant; (b) Marine transit loss; (c) Host-country expropriation; (d) Market demand slump.
   - **Answer:** **(d) Market demand slump**.
5. Name any three of the four common practical cash-flow estimation pitfalls in corporate capital budgeting.
   - **Answer:** **Confusing accounting profit with cash flow, failing to ignore sunk costs, omitting opportunity costs, and forgetting incremental working capital**.

## 7. Homework (Bridges into B18)
With the ₹10 crore pump line approved by Shailaja and sanctioned by Mandovi Bank, Varada Tools is ready to start production. Shailaja turns to Dattatreya for the next day's meeting: "The machines are ordered—now tell me the bare minimum number of pumps we must sell every month just to cover our fixed factory costs without losing a rupee." **Homework:** Separate Varada's monthly costs into costs that stay fixed even if zero pumps are sold vs. costs that rise with every pump—we turn that into Break-Even and CVP in B18.

## 8. Machine-Checked Coverage Table (B17)

```csv
lesson,step,fids,qids
B17,1,B5.7f1 B5.7f2 B5.7f3 B5.7f5 B5.7f7,B5.7-1
B17,2,B5.7f4 B5.7f6 B5.7f8,B5.7-2 B5.7-3
B17,3,B5.8f1 B5.8f2 B5.8f3 B5.8f4 B5.8f5 B5.8f6 B5.8f7,
B17,4,B5.9f2 B5.9f5 B5.9f11,A1.1-8 B5.1-2 B5.1-5 B5.2-2 B5.9-1 B5.9-4 B5.9-6 C2.1-18 C2.1-21
B17,5,B5.9f1 B5.9f3 B5.9f4 B5.9f6 B5.9f7 B5.9f8 B5.9f9,B5.1-3 B5.1-4 B5.9-2 B5.9-3 B5.10-1
B17,6,B5.10f1 B5.10f2 B5.10f3 B5.10f4 B5.10f5,
B17,7,B5.10f6 B5.10f7 B5.10f8 B5.10f9,
B17,SAME,B5.9f10,
```

---

## End-of-Pack Notes for Editorial Decision

- **Does any class need something taught later?**
  - **B15** (`B5.2f7`, `B5.2-7`, `B5.2-10`) briefly touches CVP sensitivity (selling price, variable cost, fixed cost, Break-Even Point), which is taught in full in **B18**—a 1-line bridge ("we unpack Break-Even in B18") is enough without reordering.
  - **B17** (`B5.9f5`, `B5.2-2`) references CAPM for RADR (already covered in **B14**) and `C2.1-18`/`C2.1-21` are straightforward RADR NPV sums that belong cleanly in B17 without needing anything from Module C.
- **Is any class too full or too thin?**
  - **B15** (21 facts, 15 questions) and **B16** (22 facts, 11 questions) are well-balanced for 15–20 minute night-study sessions on a phone.
  - **B17** (35 facts, 17 questions) is slightly heavy—if runtime exceeds target, `B5.8` (Mitigation) and `B5.10` (Risk Analysis in Practice) can be compressed to tight summary cards while keeping full teaching time on the heavily tested anchors `B5.7` (Corporate Risk) and `B5.9` (RADR & CE).
