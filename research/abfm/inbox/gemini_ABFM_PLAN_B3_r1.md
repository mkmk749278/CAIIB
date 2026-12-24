# ABFM_PLAN_B3 r1 — Class Plans for B09 (B09, B09b, B09c) and B10

## Input File Inventory Check

| File | Rows Seen | Last ID | Matches Prompt |
| :---- | ----: | :---- | :---- |
| `B09_facts.csv` | 36 | `B3.9f21` | Yes |
| `B09_questions.csv` | 153 | `B4.12-1` | Yes |
| `B10_facts.csv` | 9 | `B3.10f9` | Yes |
| `B10_questions.csv` | 3 | `B3.10-3` | Yes |

**Part split:**

- **Part 1 (`from_gemini_ABFM_PLAN_B3_r1_part1.md`):** Input inventory + **B09** (Steps 1–5) + **B09b** (Steps 6–10).
- **Part 2 (`from_gemini_ABFM_PLAN_B3_r1_part2.md`):** **B09c** (Steps 11–15) + complete `B09` machine-checked CSV table + **B10** (complete class plan + `B10` machine-checked CSV table) + closing dependency & load notes.

# CAIIB ABFM — B09 Class Plans (Part 1 of 2: B09 & B09b)

---

## Class B09 (Steps 1–5): Non-Discounted Methods & Time Value Foundation

### 1. Goal & Opening

**Goal:** By the end of this class, Tejas can price a future rupee today, calculate how fast a pump machine pays back its cost (before and after discounting), compute all three ARR variants plus ROI/DuPont, and explain why Varada Tools never relies on just one yardstick.

**Opening (Varada Tools Limited, Haveri):** Shailaja puts a brochure for a ₹10 crore automatic pump-assembly machine on the conference table. "Sales will grow, Dattatreya says we make ₹4 crore of cash every year for 4 years, and it pays for itself quickly. Tejas, before Mandovi Bank lends us a rupee, tell me two things: how soon do we get our money back, and is a rupee coming in Year 4 really the same as a rupee in my hand today?" Dattatreya sets down his basic calculator and smiles. "Before we grade the machine, let us learn how time shrinks money."

---

### 2. Steps (1–5)

- **Step 1 — Time Value of Money (FV, PV, PVIF, PVIFA)** *(Link: Before we compare today's ₹10 crore cost with future inflows, we must put every rupee on the same calendar date.)*
  - Shailaja's sentence: "Money you hold today can earn interest for you, so a rupee arriving later is worth less than a rupee sitting in your drawer right now."
  - Core tools: Single cash flow compounding (`FV = PV × (1 + r/m)^(m×t)`) and discounting (`PV = FV / (1 + r/m)^(m×t) = FV × PVIF(r, n)`), ordinary annuity PV (`CF × PVIFA(r, n)` where `PVIFA = [1 − (1+r)^−n] / r`), ordinary annuity FV (`CF × [(1+r)^n − 1] / r`), Effective Annual Rate (`EAR = (1 + r/m)^m − 1`), perpetuity (`PV = CF / r`), and annuity due (`ordinary annuity × (1 + r)`).
- **Step 2 — Simple Payback Period (Even & Uneven Cash Flows, CFAT = PAT + Dep)** *(Link: Now that we know a rupee today is heavier than a rupee later, Shailaja still asks the simplest practical question first: how many years until our cash comes home?)*
  - Shailaja's sentence: "Count how long it takes the cash coming out of the machine to equal the cash we paid to buy it."
  - Even inflows: `Payback = Initial Investment / Annual CFAT`, where `CFAT = PAT + Depreciation` (non-cash depreciation is added back).
  - Uneven inflows: `Payback = Base Year (last year where cumulative CF < Outlay) + (Unrecovered Outlay / Next Year CF)`. Convert the decimal year to months by multiplying by 12 (never read `0.4` as 4 months — it is `0.4 × 12 = 4.8 months`).
  - Decision rule & shorthand: Accept if `Payback ≤ maximum cutoff`; shorter is better. `Payback Reciprocal = 1 / Payback` (approximates IRR only for long-lived level-inflow projects). Ignores both time value of money (TVM) and all cash flows after payback.
- **Step 3 — Discounted Payback Period** *(Link: Simple Payback counts Year 4 rupees as equal to Year 1 rupees; what if we shrink each year's cash back to today first, and then count how long recovery takes?)*
  - Shailaja's sentence: "First translate every future year's cash into today's rupees at our cost of money, then count the years until our cost is covered."
  - Always longer than Simple Payback for any positive discount rate `r > 0`. Fixes TVM, **still ignores** cash flows after the discounted payback cutoff.
  - Also anchors the exam's DCF vs. Non-DCF classification: Non-DCF = Simple Payback & ARR; DCF = Discounted Payback, NPV, IRR, MIRR, PI.
- **Step 4 — Accounting Rate of Return (ARR — All 3 Variants) & Practical Use** *(Link: Payback tells Shailaja how fast cash returns, not how good the project looks on the Profit & Loss statement that Mandovi Bank inspects every year.)*
  - Shailaja's sentence: "Compare the average yearly accounting profit left after depreciation and tax with the money tied up in the machine."
  - Three exam variants using **PAT** (never cash flow; **do not** add back depreciation):
    1. *Initial/Total Investment Basis:* `(Avg Annual PAT / Initial Investment) × 100`.
    2. *Average Investment Basis:* `(Avg Annual PAT / Average Investment) × 100`, where `Average Investment = (Initial Cost + Salvage Value) / 2 + Working Capital` (Working Capital is added whole, **not** halved). With zero salvage and zero WC, Average ARR is exactly double Initial ARR.
    3. *Annual Opening Book Value Basis:* `(Year t PAT / Opening Book Value at start of Year t) × 100`.
  - Practical rule: Firms use Payback (early liquidity/risk check) and ARR (P&L / ROCE alignment for lenders) **alongside** NPV and IRR — never alone.
- **Step 5 — Return on Investment (ROI), Reverse Cost Sums & DuPont Decomposition** *(Link: ARR checks one machine's accounting profit; how does Dattatreya compare divisions or mutual-fund investments of totally different sizes on one fair percentage scale?)*
  - Shailaja's sentence: "Divide what we earned by what we put in — and if someone only hands us the final cheque and the percentage, peel back the percentage to find the original cost."
  - `ROI (%) = (Net Return or Profit / Cost of Investment) × 100`.
  - Two reverse-sum formulas:
    - Given **Net Return / Yield** and ROI: `Cost = Net Return / ROI`.
    - Given **Total Realization / Proceeds** (Cost + Profit) and ROI: `Cost = Total Realization / (1 + ROI)`.
  - **DuPont ROI:** `ROI = Net Profit Margin × Asset Turnover = (Net Profit / Sales) × (Sales / Investment)`. Also corporate `ROCE = (EBIT / Capital Employed) × 100` (uses EBIT, not PAT).

---

### 3. Depth (Grounded in `B09_questions.csv`)

- **Step 1 — Time Value of Money:** `asked often` (4 rows, 5 `times`: `B3.1-9`, `B3.2-6`, `B3.2-14`, `B3.9-74`). Teach **slow with example** — especially compounding-period traps (e.g., end of Year 1 to end of Year 3 is **2** years, not 3).
- **Step 2 — Simple Payback Period:** `asked often` (35 rows, 82 `times` — the single heaviest numerical cluster in B09, incl. `B3.9-2`, `B3.9-9`, `B3.9-18`, `B3.9-61`, `B3.9-72`, `B3.9-140`, `B3.9-144`, `B4.12-1`). Teach **slow with multiple worked examples** covering CFAT = PAT + Dep, even flows, and uneven interpolation.
- **Step 3 — Discounted Payback Period:** `asked once` (3 rows, 3 `times`: direct `B3.9-54` asked once, plus DCF vs. non-DCF classification `B3.9-100`, `B3.9-137`). Give **one clear line** + quick contrast showing why Discounted Payback > Simple Payback.
- **Step 4 — Accounting Rate of Return (ARR):** `asked often` (25 rows, 66 `times` — `B3.9-1` alone appeared **31 times** across 5 cycles!). Teach **slow with all 3 variants** on one shared Varada Tools machine so learners never confuse Initial, Average (with Salvage + WC), and Annual Opening BV.
- **Step 5 — ROI, Reverse Cost & DuPont:** `asked often` (11 rows, 16 `times` + 2 `CHECK` rows `B3.9-65` t=3, `B3.9-118` t=1). Teach **slow with both reverse-sum traps** (Net Yield vs. Total Realization) and one crisp DuPont line + ROCE contrast.

---

### 4. Confusions (What Officers Mix Up + One-Line Test)

1. **Simple Payback vs. Discounted Payback** — *One-line test:* Did you divide future cash flows by `(1 + r)^t` first? If NO, it is Simple (ignores TVM); if YES, it is Discounted (fixes TVM, still ignores post-payback cash).
2. **ARR vs. Payback/NPV cash flow** — *One-line test:* Do you add depreciation back? YES for Payback/NPV (`CFAT = PAT + Dep`); NO for ARR (stays on accounting `PAT`).
3. **Working Capital & Salvage inside ARR Average Investment** — *One-line test:* Is Salvage halved? YES (`(Initial + Salvage) / 2`). Is Working Capital halved? NO (it stays tied up all life and comes back whole, so add `+ WC` unhalved).
4. **Reverse ROI: Net Yield vs. Total Realization** — *One-line test:* Does the rupee figure include your original principal? If NO (only profit/yield), divide by `ROI`; if YES (total proceeds/redemption), divide by `1 + ROI`.
5. **ROI vs. Contribution & ROCE** — *One-line test:* Did you deduct Fixed Costs? If NO, you grabbed Contribution (wrong for ROI). Are you using EBIT (pre-tax, pre-interest)? YES for `ROCE`, NO (`PAT`/`Net Profit`) for standard `ROI`.

---

### 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** B09 Cash & Returns
  - **TVM Foundation**
    - FV compounds forward
    - PV discounts backward
    - PVIFA sums annuities
    - Match rate and periods
  - **Payback Period**
    - Measures recovery time
    - Uses CFAT not PAT
    - Even: outlay over CFAT
    - Uneven: interpolate partial year
    - Decimal times twelve months
    - Ignores TVM post-payback
  - **Discounted Payback**
    - Discounts at WACC first
    - Always longer than simple
    - Still ignores post-payback
  - **ARR (3 Bases)**
    - Only method using PAT
    - Never add back depreciation
    - Initial: PAT over cost
    - Average: salvage/2 + WC
    - Annual: PAT/opening BV
  - **ROI & DuPont**
    - (Profit/cost) × 100
    - Yield divides by ROI
    - Proceeds divide by 1+ROI
    - Margin times asset turnover
    - ROCE uses EBIT

---

### 6. Sums (Varada Tools Limited — Basic Calculator, Worked Twice)

#### Sum 1: TVM — Single Flow & 4-Year Annuity (Step 1)

*Question:* Varada Tools expects ₹10 crore at the end of Year 4. If money earns 10% compounded annually, what is that worth today? Also, what is the PV of ₹3 crore received every year-end for 4 years at 10%? *(Pause for learner.)*

- **Key presses (Single PV):** `1 . 1 × 1 . 1 × 1 . 1 × 1 . 1 =` → `1.4641` → store/note. `10 ÷ 1 . 4641 =` → **₹6.8301 crore (~₹6.83 cr)**.
- **Key presses (PVIFA 10%, 4 yrs):** `1 ÷ 1 . 4641 =` → `0.683013`. `1 − 0 . 683013 =` → `0.316987`. `÷ 0 . 1 =` → `3.169865`. Multiply `× 3 =` → **₹9.5096 crore (~₹9.51 cr)**.
- **Decision line:** Receiving ₹3 cr/yr for 4 years is worth ₹9.51 cr today — **not** ₹12 cr — so Shailaja must never pay ₹10 cr for it.
- **Second check (Year-by-year PV):**
  - Y1: `3 ÷ 1.1 = 2.7273`; Y2: `3 ÷ 1.21 = 2.4793`; Y3: `3 ÷ 1.331 = 2.2539`; Y4: `3 ÷ 1.4641 = 2.0490`.
  - Sum: `2.7273 + 2.4793 + 2.2539 + 2.0490 =` **₹9.5095 crore** (matches within rounding).

#### Sum 2: Payback Period — CFAT Derivation & Uneven Flows (Step 2)

*Question:* (A) A ₹10 crore pump line earns ₹2 crore profit **after** 10% SLM depreciation (₹1 cr) but **before** 50% tax. Find Simple Payback. (B) If inflows are uneven — ₹2 cr, ₹3 cr, ₹3 cr, ₹4 cr — find exact Payback. *(Pause for learner.)*

- **(A) Key presses:**
  - Tax: `2 × 50 %` → `1` cr. `PAT = 2 − 1 = 1` cr.
  - `CFAT = 1 + 1 = 2` cr/yr.
  - Payback: `10 ÷ 2 =` **5.0 years**.
- **Second check (Shield method):** `PBDT = 2 + 1 = 3` cr. `CFAT = 3 × (1 − 0.5) + 1 × 0.5 = 1.5 + 0.5 = 2` cr. `10 ÷ 2 =` **5.0 years**.
- **(B) Key presses (Uneven):**
  - Cumulative: Y1 = `2`; Y2 = `2 + 3 = 5`; Y3 = `5 + 3 = 8` (< 10).
  - Unrecovered after Y3: `10 − 8 = 2` cr.
  - Fraction of Y4: `2 ÷ 4 = 0.5` yr (`0 . 5 × 12 = 6` months).
  - Payback = **3.5 years (3 years 6 months)**.
- **Decision line:** At a 4-year cutoff, (B) passes while (A) fails — but Shailaja still cannot tell how much wealth either adds after payback.
- **Second check (Monthly rate in Y4):** `4 ÷ 12 = 0.3333` cr/month. `2 ÷ 0.3333 = 6.0` months → **3 years 6 months**.

#### Sum 3: ARR — All 3 Variants on One Machine (Step 4)

*Question:* Machine cost ₹10 cr, Salvage ₹2 cr, Working Capital ₹1 cr, Useful life 4 yrs (SLM dep = ₹2 cr/yr), Avg Annual PAT = ₹1.8 cr (Year 1 PAT = ₹1.5 cr). Compute all 3 ARRs. *(Pause for learner.)*

- **Key presses:**
  - (1) *Initial Investment Basis (excl. WC):* `1 . 8 ÷ 10 × 100 =` **18.00%** (incl. WC ₹11 cr: `1 . 8 ÷ 11 × 100 =` **16.36%**).
  - (2) *Average Investment Basis:* `(10 + 2) ÷ 2 = 6`. `+ 1 = 7` cr. `1 . 8 ÷ 7 × 100 =` **25.71%**.
  - (3) *Annual Basis (Year 1 Opening BV ₹10 cr):* `1 . 5 ÷ 10 × 100 =` **15.00%**.
- **Decision line:** Same machine, four different percentages depending on the denominator — Tejas must always state which basis Mandovi Bank's policy specifies.
- **Second check (Reverse multiplication):** `18% × 10 = 1.80`; `25.7143% × 7 = 1.80`; `15% × 10 = 1.50`. All check out exactly.

#### Sum 4: Reverse ROI — Yield vs. Realization (Step 5)

*Question:* Varada Tools holds two treasury investments: Fund A gave a **net yield** of ₹2 cr at 20% ROI; Fund B gave **total redemption proceeds** of ₹12 cr at 20% ROI. Find the cost of each. *(Pause for learner.)*

- **Key presses:**
  - Fund A (Net Yield): `2 ÷ 0 . 20 =` **₹10.00 cr**.
  - Fund B (Total Realization): `12 ÷ 1 . 20 =` **₹10.00 cr** (Net Profit = `12 − 10 = ₹2 cr`).
- **Decision line:** Mixing up Yield and Realization turns a ₹10 cr cost into ₹60 cr — always read whether principal is inside the rupee figure.
- **Second check:** Fund A: `10 × 20% = ₹2 cr` yield. Fund B: `10 × 1.20 = ₹12 cr` proceeds. Exact match.

---

### 7. Case & 5 Extra Questions

#### 5-Mark Case: Kaveri Agro Components, Coimbatore (Meera MD, Raghavan CFO, Karthik Bank Officer)

Kaveri Agro Components (Coimbatore) is evaluating a **₹20 crore** automated lathe line (life **4 years**, Salvage **₹4 crore**, Additional Working Capital **₹2 crore**, SLM depreciation ₹4 crore/yr). Expected profit after depreciation but before 50% tax is **₹4 crore/yr** for all 4 years. Expected cash flows are even, except for a rival line costing ₹20 crore whose uneven cash inflows are ₹6 cr, ₹6 cr, ₹4 cr, ₹10 cr. Company discount rate is **10%** (PVIFs: Y1 `0.909`, Y2 `0.826`, Y3 `0.751`, Y4 `0.683`).

1. **Compute annual CFAT and Simple Payback for the automated lathe line.** *Ans:* `PAT = 4 × (1 − 0.50) = ₹2 cr`. `CFAT = PAT + Dep = 2 + 4 = ₹6 cr/yr`. `Simple Payback = 20 / 6 = 3.33 years` (3 yrs 4 months). *(Check: 3.3333 × 6 = 20.)*
2. **Compute Simple Payback for the rival line (in years and months).** *Ans:* Cumulative: Y1 = 6, Y2 = 12, Y3 = 16 (< 20). Unrecovered = `20 − 16 = ₹4 cr`. Fraction of Y4 = `4 / 10 = 0.4 yr` = `0.4 × 12 = 4.8 months`. Payback = **3.4 years (3 years 4.8 months)**.
3. **Compute Discounted Payback for the ₹6 cr/yr lathe line at 10% (using given PVIFs).** *Ans:* Discounted inflows: Y1 = `6×0.909 = 5.454`; Y2 = `6×0.826 = 4.956` (cum 10.410); Y3 = `6×0.751 = 4.506` (cum 14.916); Y4 = `6×0.683 = 4.098` (cum 19.014). Total PV is **₹19.01 cr < ₹20 cr**, so it **never** recovers its cost on a discounted basis within 4 years.
4. **Compute ARR on (a) Initial Investment (excl. WC) and (b) Average Investment basis (incl. Salvage & WC) for the lathe line.** *Ans:* Avg PAT = ₹2 cr. (a) `2 / 20 × 100 = 10.00%`. (b) `Average Investment = (20 + 4)/2 + 2 = 12 + 2 = ₹14 cr`. `ARR = 2 / 14 × 100 = 14.29%`.
5. **Compute Year 2 Annual ARR assuming Opening Book Value at the start of Year 2 is ₹16 crore.** *Ans:* `Annual ARR (Y2) = (2 / 16) × 100 = 12.50%`.

#### 5 Extra Past-Exam Style MCQs

1. A firm receives ₹10 crore at the end of Year 2 and compounds it annually at 10% until the end of Year 5. What is its value at the end of Year 5? (a) ₹12.10 cr  (b) ₹13.31 cr  (c) ₹14.64 cr  (d) ₹16.11 cr *Ans:* **(b) ₹13.31 cr** (`5 − 2 = 3` compounding periods: `10 × 1.10^3 = 13.31`).
2. Which pair consists **solely** of non-discounting capital budgeting techniques? (a) Simple Payback & ARR  (b) Discounted Payback & ARR  (c) NPV & IRR  (d) Simple Payback & PI *Ans:* **(a) Simple Payback & ARR**.
3. Under DuPont analysis, ROI is decomposed into: (a) Gross Margin × Inventory Days  (b) Net Profit Margin × Asset Turnover  (c) Operating Margin × Debt Ratio  (d) Contribution × Capital Employed *Ans:* **(b) Net Profit Margin × Asset Turnover**.
4. A treasury redemption yields **total proceeds** of ₹60 crore at an ROI of 20%. The original cost of investment was: (a) ₹48 cr  (b) ₹50 cr  (c) ₹52 cr  (d) ₹300 cr *Ans:* **(b) ₹50 cr** (`60 / 1.20 = 50`; ₹300 cr is the trap from dividing by `0.20`).
5. Why do banks and companies still inspect Simple Payback alongside DCF methods? (a) It measures total lifetime profitability  (b) It accounts for inflation automatically  (c) It tracks early liquidity and risk recovery  (d) It adds back income tax *Ans:* **(c) It tracks early liquidity and risk recovery**.

---

### 8. Homework (Leads into B09b)

> **To Tejas:** Both Varada Tools machines pay back inside 4 years, and their ARR looks fine on paper. Now suppose Machine A costs ₹10 cr and returns ₹4 cr/yr for 4 years, while Machine B costs ₹20 cr and returns ₹7 cr/yr for 4 years (both at 10%). Which one makes **Shailaja** richer in **today's rupees** — and if she also has a third option lasting **6 years** instead of 4, how do we compare them fairly?

---

---

## Class B09b (Steps 6–10): NPV, Hurdle Rate, Unequal Lives & Profitability Index

### 1. Goal & Opening

**Goal:** By the end of this class, Tejas can compute NPV, interpret `NPV = 0` and value-additivity, set a risk-adjusted hurdle rate, compare unequal-life projects with EAA/EAC, and rank projects under a tight capital budget using PI.

**Opening (Answering B09's Homework — Varada Tools Limited, Haveri):** Tejas walks back into Varada Tools with his homework scratchpad. "Shailaja, at 10% (`PVIFA = 3.170`), Machine A brings in `4 × 3.170 = ₹12.68 cr` for a ₹10 cr cost — so **₹2.68 cr** extra in today's rupees! Machine B brings in `7 × 3.170 = ₹22.19 cr` for a ₹20 cr cost — so **₹2.19 cr** extra! Even though B is twice as big, Machine A leaves more rupees on the table today." Dattatreya nods. "That exact leftover rupee number has a famous name — **Net Present Value**. Today we also tackle your second puzzle: what if a third machine lasts 6 years instead of 4?"

---

### 2. Steps (6–10)

- **Step 6 — Net Present Value (NPV), Unrealised Gain & Max Sale Price** *(Link: Tejas just subtracted today's cost from today's value of future inflows; now let us name that surplus and see what every sign — plus, zero, minus — tells Shailaja.)*
  - Shailaja's sentence: "Add up every future cash flow shrunk to today's rupees, then subtract what we spend today; if anything is left over, the project makes us richer."
  - `NPV = Σ[CF_t / (1 + r)^t] − Initial Outlay`.
  - Decision rule: **Accept** if `NPV > 0`; **Reject** if `NPV < 0`; **Indifferent** if `NPV = 0` (project earns *exactly* the cost of capital — zero excess wealth, still acceptable).
  - Reinvestment assumption: Intermediate cash inflows are reinvested at the **cost of capital `r` (WACC)**.
  - **Economic meaning:** NPV equals the **unrealised capital gain** (net addition to firm value) AND the **maximum price** a firm should accept to forego or sell the right to undertake the project.
  - Note on complete cash flows in case studies: `CFAT = PAT + Dep`; initial working capital is a Y0 outflow recovered at Yn; terminal salvage is after-tax (`Salvage − t × (Salvage − BV)`).
- **Step 7 — NPV Value-Additivity & Variable Discount Rates** *(Link: If Shailaja buys both the new pump line and a solar rooftop shed, does she have to re-run one giant combined table, or can she just add their NPVs?)*
  - Shailaja's sentence: "Two separate projects put together add exactly the sum of their individual leftovers — and if interest rates change from Year 2 to Year 3, NPV happily uses a different rate for each year."
  - **Value-additivity:** `NPV(A + B) = NPV(A) + NPV(B)` (holds for independent projects). **IRR does NOT have this property.**
  - **Variable rates:** NPV discounts each year `t` by its own period rate `(1 + r_1)(1 + r_2)...(1 + r_t)`.
- **Step 8 — Hurdle Rate (MARR = WACC + Project Risk Premium)** *(Link: Every NPV sum needs a discount rate `r` inside the denominator; what minimum rate should Varada Tools demand if the new pump line is riskier than its old hand-tool business?)*
  - Shailaja's sentence: "Never test a risky new venture using the cheap rate of our safe old factory; add a safety cushion for the extra risk."
  - `Hurdle Rate (MARR) = WACC + Project Risk Premium`.
  - Accept if `NPV > 0` discounted at the hurdle rate (or `IRR ≥ Hurdle Rate`).
  - *(VC/PE note)*: In venture capital/PE funds, hurdle rate (typically ~8% — `[FACT?]` confirm per fund docs, recall mentions ~8%) is the preferred return LPs must receive before GPs earn carried interest.
- **Step 9 — Unequal-Life Mutually Exclusive Projects (EAA / EAC)** *(Link: Shailaja's third pump line lasts 6 years instead of 4; comparing a 4-year NPV straight against a 6-year NPV cheats the shorter machine that gets replaced sooner.)*
  - Shailaja's sentence: "Turn each machine's total leftover into a fair yearly rent — then compare the yearly rents."
  - `EAA = NPV / PVIFA(r, n)` (net cash inflows: pick **higher** EAA).
  - For cost-only replacements: `EAC = PV of Costs / PVIFA(r, n)` (pick **lower** EAC).
  - Never compare raw NPVs of unequal-life repeatable mutually exclusive projects.
- **Step 10 — Profitability Index (PI) & Capital Rationing** *(Link: When Varada Tools has plenty of money, it picks the highest NPV; what if Mandovi Bank caps the loan at ₹25 crore so Shailaja has to squeeze the most value out of every rupee?)*
  - Shailaja's sentence: "Instead of just counting total rupees left over, divide what comes back (in today's rupees) by each rupee we put in."
  - Standard convention: `PI = PV of Future Cash Inflows / Initial Outlay = 1 + (NPV / Initial Outlay)`.
  - Accept if `PI > 1` (`NPV > 0`), reject if `PI < 1`, indifferent if `PI = 1`. Meaning: `PI = 1.15` → every ₹1 invested brings ₹1.15 PV (₹0.15 NPV).
  - **Capital rationing:** Hard (external lender cap) vs. Soft (internal board cap). For **divisible** projects, rank by **PI** until budget runs out. For **indivisible** projects, test feasible combinations to **maximize total NPV** inside the budget (do NOT blindly pick highest IRR).
  - **No rationing, mutually exclusive, different scale:** Always pick **higher NPV** over higher PI.

---

### 3. Depth (Grounded in `B09_questions.csv`)

- **Step 6 — Net Present Value (NPV):** `asked often` (23 rows, 49 `times`, incl. `B3.9-3` alone **23 times** across 4 cycles, plus multi-mark case studies `B3.9-77`, `B3.9-109`, `B3.9-117`, `B3.9-141`, `B3.9-151`, `B3.9-152`). Teach **slow with full example** + WC/salvage check.
- **Step 7 — Value-Additivity & Variable Rates:** `asked once` (2 rows, 2 `times`: `B3.9-19`, `B3.9-75` theory/case mentions). Give **one clear line** + tiny two-project addition check.
- **Step 8 — Hurdle Rate (MARR):** `asked often` (4 rows, 10 `times`: `A1.1-9`, `B3.9-6` **7 times** across 5 cycles, `B3.9-22`, `B3.9-130`). Teach **slow with example** contrasting base WACC vs. risk-adjusted hurdle rate.
- **Step 9 — Unequal Lives (EAA/EAC):** `asked once` (1 row, 1 `time`: `B3.9-90`, plus `B3.9f21`). Give **one clear line** + compact 4-yr vs. 6-yr Varada Tools example.
- **Step 10 — PI & Capital Rationing:** `asked often` (18 rows, 40 `times`, incl. `B3.9-4` **20 times** across 4 cycles, plus `B3.9-28`, `B3.9-79`, `B3.9-81`, `B3.9-88`, `B3.9-153` + 1 `CHECK` row `B3.9-146`). Teach **slow with both divisible & indivisible rationing examples**.

---

### 4. Confusions (What Officers Mix Up + One-Line Test)

1. **`NPV = 0` means Reject vs. Indifferent** — *One-line test:* Did the project fail to cover the cost of capital? NO — it earned **exactly** WACC (zero excess wealth; indifferent/still acceptable).
2. **PI formula (`PV Inflows / Outlay` vs. `NPV / Outlay`)** — *One-line test:* Is the cutoff `> 1` or `> 0`? In IIBF standard (`PV Inflows / Outlay = 1 + NPV/Outlay`), cutoff is `> 1`. (Never invert it to `Outlay / PV Inflows`!)
3. **PI vs. NPV on Mutually Exclusive Projects (No Rationing)** — *One-line test:* Are you running out of budget? If NO, pick **higher NPV** (a smaller project can have higher PI but add fewer total rupees).
4. **Raw NPV vs. EAA on Unequal Lives** — *One-line test:* Do the two mutually exclusive repeatable machines have the same life? If NO, divide each NPV by its `PVIFA(r, n)` first and compare EAA.
5. **Base WACC vs. Risk-Adjusted Hurdle Rate** — *One-line test:* Does the new project carry more risk than existing operations? If YES, add a Project Risk Premium to WACC.

---

### 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** B09b Value & Rationing
  - **Net Present Value**
    - PV inflows minus outlay
    - Accept when NPV positive
    - Zero earns exact WACC
    - Equals unrealised capital gain
    - Max price to sell
  - **Additivity & Rates**
    - NPVs sum cleanly
    - IRR cannot add
    - Allows period-varying rates
  - **Hurdle Rate (MARR)**
    - WACC plus risk premium
    - Riskier projects higher rate
    - VC preferred return (~8%)
  - **Unequal Lives (EAA)**
    - NPV over PVIFA(r, n)
    - EAA pick higher
    - EAC pick lower
  - **PI & Rationing**
    - PV inflows over outlay
    - Equals one plus NPV/outlay
    - Accept if PI>1
    - Divisible: rank by PI
    - Indivisible: maximize total NPV

---

### 6. Sums (Varada Tools Limited — Basic Calculator, Worked Twice)

#### Sum 1: NPV, Value-Additivity & Max Sale Price (Steps 6–7)

*Question:* At 10%, Machine A costs ₹10 cr and pays ₹4 cr/yr for 4 years (`PVIFA = 3.1699`). Solar Shed B costs ₹5 cr and returns ₹2 cr/yr for 4 years. Find `NPV(A)`, `NPV(B)`, combined `NPV(A + B)`, and the minimum price Shailaja should demand to sell her right to Machine A. *(Pause for learner.)*

- **Key presses:**
  - `NPV(A)`: `4 × 3 . 1699 = 12.6796`. `− 10 =` **+₹2.68 cr**.
  - `NPV(B)`: `2 × 3 . 1699 = 6.3398`. `− 5 =` **+₹1.34 cr**.
  - `NPV(A + B)`: `2 . 68 + 1 . 34 =` **+₹4.02 cr**.
- **Decision line:** Both pass; Shailaja should accept no less than **₹2.68 cr** to give up Machine A (if someone offers ₹3 cr for the contract, sell!).
- **Second check (Combined cash flows):** Combined outlay = `10 + 5 = ₹15 cr`; combined inflow = `4 + 2 = ₹6 cr/yr`. `6 × 3.1699 − 15 = 19.0194 − 15 =` **+₹4.02 cr**. Exact match!

#### Sum 2: Unequal-Life EAA (Step 9)

*Question:* Machine A (4-year life, `PVIFA(10%, 4) = 3.1699`) has NPV = **₹2.68 cr**. Machine C (6-year life, `PVIFA(10%, 6) = 4.3553`) has NPV = **₹3.20 cr**. Both are repeatable mutually exclusive pump lines. Which should Shailaja pick? *(Pause for learner.)*

- **Key presses:**
  - `EAA(A)`: `2 . 68 ÷ 3 . 1699 =` **₹0.845 cr/yr (~₹84.5 lakh/yr)**.
  - `EAA(C)`: `3 . 20 ÷ 4 . 3553 =` **₹0.735 cr/yr (~₹73.5 lakh/yr)**.
- **Decision line:** Even though C looks bigger on raw NPV (3.20 > 2.68), **Machine A wins** because it adds ₹11 lakh **more** value every year.
- **Second check (12-year common cycle, LCM of 4 & 6):**
  - A repeats 3× (at t = 0, 4, 8): `2.68 × [1 + 1.1^−4 + 1.1^−8] = 2.68 × (1 + 0.6830 + 0.4665) = 2.68 × 2.1495 =` **₹5.76 cr**.
  - C repeats 2× (at t = 0, 6): `3.20 × [1 + 1.1^−6] = 3.20 × (1 + 0.5645) = 3.20 × 1.5645 =` **₹5.01 cr**.
  - A beats C (`5.76 > 5.01`)! Exact consistency.

#### Sum 3: PI & Capital Rationing with Tie (Step 10)

*Question:* Mandovi Bank caps Varada Tools' budget at **₹25 crore** (indivisible projects).

- Project P: Outlay ₹10 cr, PV Inflows ₹13 cr
- Project Q: Outlay ₹8 cr, PV Inflows ₹10 cr
- Project R: Outlay ₹12 cr, PV Inflows ₹15 cr Compute PI and NPV of each, and pick the best bundle. *(Pause for learner.)*
- **Key presses:**
  - P: `13 ÷ 10 =` **1.30** (`NPV = ₹3 cr`).
  - Q: `10 ÷ 8 =` **1.25** (`NPV = ₹2 cr`).
  - R: `15 ÷ 12 =` **1.25** (`NPV = ₹3 cr`).
- **Decision line:** Q and R tie at `PI = 1.25`, so break the tie by **total NPV** inside ₹25 cr: pick **P + R** (cost ₹22 cr ≤ ₹25 cr, **total NPV = ₹6 cr**).
- **Second check (`1 + NPV/Outlay` & alternative bundle):** P: `1 + 3/10 = 1.30`; Q: `1 + 2/8 = 1.25`; R: `1 + 3/12 = 1.25`. Bundle P + Q costs ₹18 cr for only ₹5 cr NPV (< ₹6 cr); bundle Q + R costs ₹20 cr for only ₹5 cr NPV (< ₹6 cr). P + R wins clearly.

---

### 7. Case & 5 Extra Questions

#### 5-Mark Case: Deccan Cold Chain Ltd, Nashik (Ananya Director, Prakash Finance Manager, Sameer Credit Analyst)

Deccan Cold Chain Ltd (Nashik) has a **12% base WACC**, but considers a new pharma-cold-room division riskier and adds a **3% project risk premium**. Discounted at the resulting hurdle rate, Project X (Outlay ₹10 cr, life 3 yrs) gives PV of inflows **₹12.0 cr**; Project Y (Outlay ₹15 cr, life 3 yrs) gives PV of inflows **₹17.25 cr**; Project Z (Outlay ₹10 cr, life 5 yrs) gives NPV **₹2.60 cr**. (`PVIFA(15%, 3) = 2.2832`; `PVIFA(15%, 5) = 3.3522`.) Capital budget is **₹25 cr** for independent projects.

1. **What hurdle rate must Deccan Cold Chain apply to the pharma-cold-room projects?** *Ans:* `Hurdle Rate = WACC + Risk Premium = 12% + 3% =` **15%**.
2. **Compute NPV and PI for Project X and Project Y.** *Ans:* Project X: `NPV = 12.0 − 10.0 =` **₹2.00 cr**, `PI = 12.0 / 10.0 =` **1.20**. Project Y: `NPV = 17.25 − 15.0 =` **₹2.25 cr**, `PI = 17.25 / 15.0 =` **1.15**.
3. **If X and Y were mutually exclusive with NO capital rationing, which should be chosen and why?** *Ans:* **Project Y** — higher NPV (₹2.25 cr > ₹2.00 cr). Without rationing, always pick higher absolute NPV over higher PI.
4. **If Project X (3 yrs) and Project Z (5 yrs) were repeatable mutually exclusive alternatives, which wins on EAA?** *Ans:* `EAA(X) = 2.00 / 2.2832 =` **₹0.876 cr/yr**. `EAA(Z) = 2.60 / 3.3522 =` **₹0.776 cr/yr**. **Project X wins**.
5. **Under a ₹25 cr hard capital budget for independent indivisible projects X, Y, and Z, which combination maximizes value?** *Ans:* `X + Y` costs ₹25 cr → total NPV = `2.00 + 2.25 = ₹4.25 cr`. `Y + Z` costs ₹25 cr → total NPV = `2.25 + 2.60 =` **₹4.85 cr**. `X + Z` costs ₹20 cr → total NPV = `₹4.60 cr`. Select **Y + Z** (₹4.85 cr).

#### 5 Extra Past-Exam Style MCQs

1. A project costs ₹100 lakh and delivers ₹120 lakh after 1 year. At a 20% required return, what is the defensible NPV conclusion? (a) Reject (`NPV < 0`)  (b) Indifferent (`NPV = 0`, earns exact cost of capital)  (c) Accept with ₹20 lakh excess wealth  (d) Cannot determine without IRR *Ans:* **(b) Indifferent (`NPV = 0`)** (`120 / 1.20 − 100 = 0`).
2. A competitor offers to buy Varada Tools' exclusive license for a project whose NPV is ₹4.5 crore. What is the **minimum** price Varada should accept to walk away from the project? (a) ₹0  (b) ₹2.25 cr  (c) ₹4.50 cr  (d) ₹9.00 cr *Ans:* **(c) ₹4.50 cr** (NPV = unrealised capital gain = max price to forego/sell).
3. Which property allows two independent projects' combined value to equal the exact sum of their individual values? (a) Value-additivity of IRR  (b) Value-additivity of NPV  (c) Reinvestment equality of PI  (d) Payback reciprocity *Ans:* **(b) Value-additivity of NPV**.
4. A project has `NPV = +₹15 lakh` on an initial outlay of `₹100 lakh`. Its Profitability Index (standard convention) is: (a) 0.15  (b) 0.85  (c) 1.15  (d) 6.67 *Ans:* **(c) 1.15** (`1 + 15/100 = 1.15`).
5. Under a binding capital budget with **divisible** projects, which ranking metric maximizes total NPV? (a) Shortest Payback  (b) Highest ARR  (c) Highest PI  (d) Highest absolute outlay *Ans:* **(c) Highest PI**.

---

### 8. Homework (Leads into B09c)

> **To Tejas:** You just gave Shailaja a rupee answer (`NPV = +₹2.68 cr`). Now suppose she pushes back: *"Dattatreya, our board thinks in **percentages**, not crores! What exact **interest rate** makes Machine A's NPV hit **zero** — and can that percentage ever lie to us or clash with NPV?"*
