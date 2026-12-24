# ABFM_PLAN_B3 r1 — Part 2 (B09c, B09 Table, and B10)

# CAIIB ABFM — B09 Class Plans (Part 2 of 2: B09c & Complete B09 CSV Table)

---

## Class B09c (Steps 11–15): IRR, IRR Failure Modes, NPV vs. IRR Conflicts & MIRR

### 1. Goal & Opening

**Goal:** By the end of this class, Tejas can define IRR, find it by linear interpolation on a basic calculator, spot when IRR breaks (multiple IRRs, borrowing projects, scale/timing/life conflicts with NPV), and compute MIRR to restore a unique, realistic return rate.

**Opening (Answering B09b's Homework — Varada Tools Limited, Haveri):** Tejas sits down across from Shailaja with a single bold number circled on his pad. "Shailaja, you asked what exact interest rate drives Machine A's NPV (`₹10 cr` outlay, `₹4 cr/yr` for 4 years) all the way down to zero. At **10%**, NPV was **+₹2.68 cr**. At **22%**, NPV slips just below zero (**−₹0.03 cr**). So Machine A earns **nearly 22%** inside itself — well above your 10% cost of money!" Dattatreya raises one finger carefully. "Wait, Tejas. Percentages make boards smile, **until** a project spends money twice, borrows instead of lends, or clashes with a bigger machine on NPV. Today we learn both how to find that rate — and every trap hiding inside it."

---

### 2. Steps (11–15)

- **Step 11 — Internal Rate of Return (IRR): Definition & Accept/Reject Rule** *(Link: Tejas just hunted for the exact rate that turns NPV from positive to zero; let us give that break-even rate its name and rule.)*
  - Shailaja's sentence: "Find the interest rate that makes the machine's future cash flows equal its price tag today — if that built-in rate beats what our money costs, take the project."
  - **Definition:** Discount rate `r` where `NPV = 0` (`PV of inflows = Initial Outlay`). Purely an **internal** metric determined solely by the project's cash-flow magnitudes, timing, and duration (independent of external WACC).
  - **Decision rule (conventional lending project):** Accept if `IRR > WACC` (or `≥ Hurdle Rate`); reject if `IRR < WACC`.
  - **Implicit assumption:** Intermediate cash inflows are reinvested at the **project's own IRR** (often unrealistically high).
- **Step 12 — Computing IRR via Linear Interpolation on a Basic Calculator** *(Link: On a basic exam calculator with no IRR key, how does Dattatreya pin down the zero-NPV rate between two guessed percentages?)*
  - Shailaja's sentence: "Bracket zero between one rate that leaves a plus NPV and a slightly higher rate that leaves a minus NPV, then walk the straight line between them."
  - Formula: `IRR = r_L + [NPV_L / (NPV_L − NPV_H)] × (r_H − r_L)`, where `NPV_L > 0` at `r_L` and `NPV_H < 0` at `r_H`.
  - **Sign trap:** Because `NPV_H` is **negative**, `NPV_L − NPV_H` **adds** their two absolute magnitudes! Keep `r_L` and `r_H` close (1–2% apart) to shrink interpolation error.
- **Step 13 — IRR Failure Modes: Non-Conventional Flows & Borrowing Projects** *(Link: Our simple pump line spent money once and earned four times — what happens when cash flips sign twice or starts with cash coming in first?)*
  - Shailaja's sentence: "Sometimes the math curve crosses zero more than once, or flips upside down when we are actually borrowing cash instead of lending it."
  - **Conventional vs. Non-conventional:** Conventional = **one** sign change (`−, +, +, +`). Non-conventional = **two or more** sign changes (e.g., mid-life overhaul or terminal cleanup outflow: `−, +, −`) → can produce **multiple IRRs**.
  - **Descartes' Rule of Signs:** Maximum number of positive IRRs equals the number of sign changes in the cash-flow sequence.
  - **Lending vs. Borrowing projects:** IRR cannot tell a lending/investing project (`−, +`) from a borrowing/financing project (`+, −`). For a **borrowing** project, a **higher IRR is WORSE** (`NPV < 0` when `IRR > WACC`) — accept **only if `IRR < WACC`**.
- **Step 14 — NPV vs. IRR Conflicts & Reinvestment Rate Assumption** *(Link: Even when cash flows are completely conventional and give just one clean IRR, Shailaja can still get opposite rankings when comparing two rival machines — why, and which answer wins?)*
  - Shailaja's sentence: "A smaller machine can show a flashier percentage while a bigger machine puts far more actual rupees into our bank account — when percentages and rupees disagree, trust the rupees."
  - **Three causes of conflict** on mutually exclusive projects: (1) **Scale / size** of initial investment, (2) **Timing pattern** of cash flows, or (3) **Project lives**.
  - **Golden tie-breaker:** Whenever NPV and IRR conflict on mutually exclusive projects (no capital rationing), **ALWAYS choose higher NPV** — it measures absolute rupee increase in shareholder wealth, satisfies value-additivity, and assumes realistic reinvestment at WACC.
  - **Reinvestment comparison:** `IRR` assumes reinvestment at the project's own `IRR`; `NPV` (and `MIRR`) assume reinvestment at the firm's cost of capital (`WACC`).
- **Step 15 — Modified Internal Rate of Return (MIRR)** *(Link: Shailaja still loves quoting a percentage to the board — is there a fixed percentage rate that throws away IRR's bad reinvestment assumption and never produces multiple roots?)*
  - Shailaja's sentence: "Compound every cash inflow forward to the final year at our real cost of money, shrink any outflows back to today, and ask what single growth rate connects the two."
  - Formula: `MIRR = (TV_inflows / PV_outflows)^(1/n) − 1`, where positive inflows compound to **Terminal Value (TV)** at the reinvestment rate (`WACC`) and negative outflows discount to `t = 0` at the finance rate (`WACC`).
  - **Two fixes:** Eliminates multiple IRRs (always gives a **unique** rate for any cash-flow pattern) and replaces reinvestment at IRR with realistic reinvestment at WACC.
  - **Ordering rule:** For a profitable project where `IRR > WACC`, `MIRR` **always** lies strictly between them: **`WACC < MIRR < IRR`**. *(Caveat: MIRR can still conflict with NPV on mutually exclusive projects of different scale.)*

---

### 3. Depth (Grounded in `B09_questions.csv`)

- **Step 11 — IRR Definition & Accept/Reject:** `asked often` (7 rows, 21 `times`, incl. `B3.9-5` **12 times** across 3 cycles, `B3.9-8` 4 times, `B3.9-98`, `B3.9-110`, `B3.9-124`, `B3.9-133`, `B3.9-159`). Teach **slow with example** contrasting IRR vs. WACC/Hurdle Rate.
- **Step 12 — Linear Interpolation:** `asked once` (2 rows, 2 `times`: `B3.9-82`, `B3.9-122` + 1 `CHECK` row `B3.9-80`). Give **one clear line** + 1 worked basic-calculator interpolation drill (because typed numericals can appear without options).
- **Step 13 — IRR Failure Modes (Multiple IRRs, Descartes, Borrowing):** `asked once` (1 direct row, 1 `time`: `B3.9-139` on alternating inflows/outflows; Descartes' Rule `B3.9f9` and borrowing-project flip `B3.9f10` are `never asked` standalone). Give **one clear line** on multiple IRRs + **one flashcard** for borrowing-project flip and Descartes' Rule.
- **Step 14 — NPV vs. IRR Conflicts & Reinvestment Assumption:** `asked often` (7 rows, 7 `times`: `B3.9-29`, `B3.9-30`, `B3.9-95`, `B3.9-120`, `B3.9-145`, `B3.9-148`, `B3.9-156`). Teach **slow with side-by-side comparison table** — this is the examiner's favorite conceptual trap!
- **Step 15 — MIRR:** `asked often` (5 rows, 12 `times`, incl. `B3.9-11` **8 times** across 4 cycles, `B3.9-113`, `B3.9-143`, `B3.9-149`, `B3.9-158`). Teach **slow with example** showing TV at WACC, `n`-th root via `√` on basic calculator, and `WACC < MIRR < IRR`.

---

### 4. Confusions (What Officers Mix Up + One-Line Test)

1. **Interpolation denominator (`NPV_L − NPV_H`)** — *One-line test:* Since `NPV_H` is negative, did the denominator get **larger** than `NPV_L`? If NO, you forgot to subtract a negative (two minuses make a plus).
2. **Reinvestment assumption: IRR vs. NPV & MIRR** — *One-line test:* Where does each year's cash get parked until the end? At **WACC** for NPV & MIRR; at the project's own **IRR** for standard IRR.
3. **Lending (`−, +`) vs. Borrowing (`+, −`) IRR rule** — *One-line test:* Did you receive cash up front and pay back later? If YES (borrowing), accept only if **`IRR < WACC`** — higher IRR means costlier debt!
4. **Multiple IRRs vs. MIRR** — *One-line test:* Do cash flows change sign more than once? If YES, IRR can give multiple roots (up to # of sign changes), while MIRR always gives **one unique rate**.
5. **Mutually exclusive conflict: Higher IRR vs. Higher NPV** — *One-line test:* Do the two rival projects differ in scale, timing, or life? Whenever IRR and NPV disagree (no rationing), **always pick higher NPV**.

---

### 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** B09c IRR & MIRR
  - **IRR Core**
    - Rate where NPV zero
    - Accept if IRR>WACC
    - Internal cash-flow metric only
    - Reinvests at own IRR
  - **Linear Interpolation**
    - Bracket plus and minus
    - Subtract negative NPV_H
    - Keep rates close together
  - **IRR Failure Modes**
    - Sign changes yield multiples
    - Descartes caps positive roots
    - Borrowing: accept IRR<WACC
  - **NPV vs IRR Conflicts**
    - Scale timing life differences
    - Always choose higher NPV
    - NPV reinvests at WACC
    - NPV measures rupee wealth
  - **Modified IRR (MIRR)**
    - Inflows compounded at WACC
    - Outflows discounted at WACC
    - Always unique rate
    - WACC<MIRR<IRR

---

### 6. Sums (Varada Tools Limited — Basic Calculator, Worked Twice)

#### Sum 1: IRR via Linear Interpolation (Step 12)

*Question:* Machine A costs **₹10 crore** and pays **₹4 crore/yr** for 4 years. Find its IRR using `r_L = 20%` and `r_H = 22%`. *(Pause for learner.)*

- **Find `NPV_L` at 20%:**
  - `1 . 2 × 1 . 2 × 1 . 2 × 1 . 2 =` `2.0736`.
  - `PVIFA = (1 − 1 ÷ 2.0736) ÷ 0 . 2 =` `2.588735`.
  - `PV = 4 × 2.588735 = 10.3549`. `NPV_L = 10.3549 − 10 =` **+₹0.3549 cr**.
- **Find `NPV_H` at 22%:**
  - `1 . 22 × 1 . 22 × 1 . 22 × 1 . 22 =` `2.215335`.
  - `PVIFA = (1 − 1 ÷ 2.215335) ÷ 0 . 22 =` `2.493637`.
  - `PV = 4 × 2.493637 = 9.9745`. `NPV_H = 9.9745 − 10 =` **−₹0.0255 cr**.
- **Interpolate key presses:**
  - Denominator: `0 . 3549 + 0 . 0255 =` `0.3804`.
  - Fraction: `0 . 3549 ÷ 0 . 3804 =` `0.932965`.
  - `× 2 + 20 =` **21.87%**.
- **Decision line:** `IRR = 21.87% > 10% WACC` — strong pass for Machine A.
- **Second check (Plug 21.86% directly):** `1.2186^4 = 2.20517`. `PVIFA = (1 − 1/2.20517)/0.2186 = 2.5002`. `4 × 2.5002 − 10 = +₹0.0008 cr ≈ 0`. Exact!

#### Sum 2: MIRR Using Basic Calculator `√` Key Twice (Step 15)

*Question:* Using the same Machine A (`₹10 cr` outlay at `t = 0`, `₹4 cr/yr` for **4 years**, `WACC = 10%`), compute MIRR and verify `WACC < MIRR < IRR`. *(Notice: `n = 4` lets us take the 4th root with two presses of `√` on a basic calculator!)* *(Pause for learner.)*

- **Step A — Terminal Value (compound each inflow to Y4 at 10%):**
  - Y1 inflow `4 × 1.1^3 = 4 × 1.331 = 5.324`
  - Y2 inflow `4 × 1.1^2 = 4 × 1.210 = 4.840`
  - Y3 inflow `4 × 1.1^1 = 4 × 1.100 = 4.400`
  - Y4 inflow `4 × 1.1^0 = 4.000`
  - Total **TV** = `5.324 + 4.840 + 4.400 + 4.000 =` **₹18.564 cr**.
- **Step B — Ratio & 4th root key presses:**
  - `18 . 564 ÷ 10 =` `1.8564`.
  - Press `√` once → `1.362498`.
  - Press `√` a second time → `1.167261`.
  - `− 1 =` `0.167261` → **MIRR = 16.73%**.
- **Decision line:** Notice **`10.00% (WACC) < 16.73% (MIRR) < 21.87% (IRR)`** — a much more realistic percentage for Shailaja's board than 21.87%!
- **Second check (FV of annuity formula + reverse power):** `TV = 4 × [(1.1^4 − 1)/0.1] = 4 × 4.641 = ₹18.564 cr`. Check `1.16726^4 = 1.8564`. Exact match!

#### Sum 3: Mutually Exclusive Scale Conflict (Step 14)

*Question:* At `WACC = 10%`, Machine S costs ₹10 cr and returns ₹13 cr in Year 1; Machine L costs ₹100 cr and returns ₹120 cr in Year 1. Compute NPV and IRR for both. Which wins? *(Pause for learner.)*

- **Machine S:** `IRR = (13/10) − 1 =` **30.00%**. `NPV = 13 ÷ 1.1 − 10 = 11.818 − 10 =` **+₹1.82 cr**.
- **Machine L:** `IRR = (120/100) − 1 =` **20.00%**. `NPV = 120 ÷ 1.1 − 100 = 109.091 − 100 =` **+₹9.09 cr**.
- **Decision line:** **Choose Machine L** — IRR picks S (30% > 20%), but L adds **₹7.27 cr MORE wealth** in today's rupees (`9.09 − 1.82`).
- **Second check (Incremental cash flow `L − S`):** Extra outlay `90 cr`, extra Y1 inflow `107 cr`. Incremental IRR = `107/90 − 1 = 18.89% > 10% WACC` → taking the bigger machine L is worth it!

---

### 7. Case & 5 Extra Questions

#### 5-Mark Case: Malabar Marine Batteries, Kochi (Deepak CEO, Nair Finance Head, Priya Bank Officer)

Malabar Marine Batteries (Kochi) evaluates two mutually exclusive 2-year battery-pack lines (WACC = **10%**):

- **Line Eco:** Outlay ₹10 cr; Y1 = ₹6 cr, Y2 = ₹6 cr (`IRR ≈ 13.07%`).
- **Line Pro:** Outlay ₹10 cr; Y1 = ₹1 cr, Y2 = ₹12 cr. It also examines a **remediation project** with cash flows `−₹10 cr (Y0), +₹25 cr (Y1), −₹16 cr (Y2)`.
1. **Compute the NPV of Line Eco at 10% WACC and state the IRR decision against a 12% hurdle rate.** *Ans:* `PV = 6/1.1 + 6/1.21 = 5.4545 + 4.9587 = ₹10.413 cr`. `NPV =` **+₹0.41 cr**. Since `IRR (13.07%) > Hurdle Rate (12%)`, accept Line Eco.
2. **Compute the NPV of Line Pro at 10% WACC. Between Line Eco and Line Pro, which creates more shareholder wealth?** *Ans:* `PV = 1/1.1 + 12/1.21 = 0.9091 + 9.9174 = ₹10.826 cr`. `NPV =` **+₹0.83 cr**. **Line Pro** creates more wealth (+₹0.83 cr > +₹0.41 cr).
3. **Compute Line Eco's MIRR at 10% WACC (2-year life; use `√`).** *Ans:* `TV = 6 × 1.1 + 6 = 6.6 + 6.0 = ₹12.60 cr`. `TV / Outlay = 12.60 / 10 = 1.26`. `√1.26 − 1 = 1.1225 − 1 =` **12.25%**. Notice `10% (WACC) < 12.25% (MIRR) < 13.07% (IRR)`.
4. **How many sign changes does the remediation project have, and what is the maximum number of positive IRRs by Descartes' Rule of Signs?** *Ans:* Sign sequence is `(−, +, −)` → **2 sign changes** → at most **2 positive IRRs**.
5. **Which single appraisal technique resolves BOTH the multiple-IRR problem and the unrealistic reinvestment-rate assumption of IRR?** *Ans:* **Modified Internal Rate of Return (MIRR)**.

#### 5 Extra Past-Exam Style MCQs

1. A firm receives ₹10 crore upfront at `t = 0` and must repay ₹12 crore at `t = 1` (a borrowing-type cash flow). Its `IRR = 20%`, and firm `WACC = 12%`. What should the firm do? (a) Accept because `IRR > WACC`  (b) Reject because `IRR > WACC` (`NPV < 0`)  (c) Accept because `NPV = +₹2 cr`  (d) Indifferent *Ans:* **(b) Reject** — for borrowing flows (`+, −`), accept **only** if `IRR < WACC`.
2. In linear interpolation for IRR, at `r_L = 10%` NPV is `+₹1.20 lakh` and at `r_H = 15%` NPV is `−₹0.80 lakh`. The interpolated IRR is: (a) 12.00%  (b) 13.00%  (c) 14.00%  (d) 15.00% *Ans:* **(b) 13.00%** (`10 + [1.20 / (1.20 + 0.80)] × 5 = 13.00%`).
3. Which of the following factors does **NOT** affect a project's standalone IRR? (a) Magnitude of cash flows  (b) Timing of cash flows  (c) Project duration  (d) External firm WACC *Ans:* **(d) External firm WACC** (IRR is purely internal; WACC is only the benchmark you compare it against).
4. For a profitable conventional project where `IRR = 18%` and `WACC = 10%`, where does `MIRR` always lie? (a) Below 10%  (b) Exactly equal to 18%  (c) Strictly between 10% and 18%  (d) Above 18% *Ans:* **(c) Strictly between 10% and 18%**.
5. Between two mutually exclusive projects of equal life (no capital rationing), Project A has higher NPV and Project B has higher IRR. Which should be selected? (a) Project B (higher percentage return)  (b) Project A (higher absolute rupee wealth)  (c) Whichever has lower outlay  (d) Toss a coin *Ans:* **(b) Project A** (always maximize NPV).

---

### 8. Homework (Sets Up B10 Social Cost-Benefit Analysis)

> **To Tejas:** Suppose Varada Tools' new pump line passes **every single financial test** — Payback, ARR, NPV, IRR, and MIRR — so Shailaja and Mandovi Bank make great money. Is a pump line that passes NPV, IRR, and MIRR for Varada Tools **automatically good for Haveri town and the country**? *(Think about groundwater, factory smoke, farm jobs, and taxes — we answer that in **B10: Social Cost-Benefit Analysis**.)*

---

---

## Machine-Checked CSV Table for `B09`

- **Part boundaries:** `B09`: steps **1–5** | `B09b`: steps **6–10** | `B09c`: steps **11–15**
- All **36/36** `fid`s from `abfm_b3_B09_facts.csv` and all **153/153** `qid`s from `abfm_b3_B09_questions.csv` appear **exactly once**.

```
lesson,step,fids,qids
B09,1,B3.9f33 B3.9f35,B3.1-9 B3.2-6 B3.2-14 B3.9-74
B09,2,B3.9f1 B3.9f34,B3.1-6 B3.1-7 B3.9-2 B3.9-7 B3.9-9 B3.9-12 B3.9-18 B3.9-38 B3.9-48 B3.9-49 B3.9-57 B3.9-58 B3.9-61 B3.9-63 B3.9-72 B3.9-85 B3.9-101 B3.9-106 B3.9-111 B3.9-114 B3.9-116 B3.9-119 B3.9-125 B3.9-127 B3.9-129 B3.9-132 B3.9-136 B3.9-140 B3.9-142 B3.9-144 B3.9-147 B3.9-150 B3.9-154 B3.9-157 B4.12-1
B09,3,B3.9f13,B3.9-54 B3.9-100 B3.9-137
B09,4,B3.9f2 B3.9f15 B3.9f23 B3.9f28,B3.1-5 B3.9-1 B3.9-10 B3.9-14 B3.9-20 B3.9-25 B3.9-27 B3.9-33 B3.9-36 B3.9-45 B3.9-64 B3.9-66 B3.9-67 B3.9-71 B3.9-73 B3.9-76 B3.9-78 B3.9-83 B3.9-93 B3.9-96 B3.9-99 B3.9-105 B3.9-128 B3.9-135 B3.9-138
B09,5,B3.9f25 B3.9f27 B3.9f37,B3.9-13 B3.9-21 B3.9-26 B3.9-35 B3.9-46 B3.9-56 B3.9-86 B3.9-89 B3.9-102 B3.9-107 B3.9-131
B09,6,B3.9f3 B3.9f8,B3.1-2 B3.9-3 B3.9-17 B3.9-23 B3.9-24 B3.9-32 B3.9-42 B3.9-50 B3.9-55 B3.9-59 B3.9-62 B3.9-77 B3.9-92 B3.9-94 B3.9-103 B3.9-104 B3.9-108 B3.9-109 B3.9-117 B3.9-126 B3.9-141 B3.9-151 B3.9-152
B09,7,B3.9f7,B3.9-19 B3.9-75
B09,8,B3.9f22 B3.9f24,A1.1-9 B3.9-6 B3.9-22 B3.9-130
B09,9,B3.9f21,B3.9-90
B09,10,B3.9f5 B3.9f14 B3.9f19 B3.9f20,B3.1-4 B3.9-4 B3.9-28 B3.9-39 B3.9-60 B3.9-68 B3.9-69 B3.9-70 B3.9-79 B3.9-81 B3.9-87 B3.9-88 B3.9-91 B3.9-112 B3.9-115 B3.9-121 B3.9-123 B3.9-153
B09,11,B3.9f4,B3.9-5 B3.9-8 B3.9-98 B3.9-110 B3.9-124 B3.9-133 B3.9-159
B09,12,B3.9f36,B3.9-82 B3.9-122
B09,13,B3.9f9 B3.9f10,B3.9-139
B09,14,B3.9f11 B3.9f12,B3.9-29 B3.9-30 B3.9-95 B3.9-120 B3.9-145 B3.9-148 B3.9-156
B09,15,B3.9f6 B3.9f18,B3.9-11 B3.9-113 B3.9-143 B3.9-149 B3.9-158
B09,SAME,B3.9f16 B3.9f17 B3.9f29 B3.9f30 B3.9f31 B3.9f32,
C2.1,MOVE,,B3.9-155
B09,CHECK,,B3.9-65 B3.9-80 B3.9-118 B3.9-146
```

**CHECK Notes (1 line each):**

- `B3.9-65`: Variable cost (₹10,000) is omitted in the question's `numbers_given` and investment conflicts (₹15,000 vs. ₹50,000), yielding 33.33% vs. 10%.
- `B3.9-80`: Stated NPVs (+₹1,20,000 at 10%, −₹80,000 at 15%) contradict the stated cash flows (₹3L/yr × 5 yrs on ₹10L actually yields +₹1,37,236 at 10% and +₹5,647 at 15%; true IRR ≈ 15.24%).
- `B3.9-118`: Printed answer (20%) mistakenly divides Contribution (₹10,000) instead of Net Income (₹5,000) by ₹50,000; true ROI is 10%.
- `B3.9-146`: Printed speaker formula ("initial investment / cash flow") is inverted; true formula is `PV of inflows / initial investment` (decision rule `PI > 1` is correct).

**MOVE Note:** `B3.9-155` recalculates WACC after an infrastructure firm pays off debt with idle cash (`fids=C2.1f1 C2.1f27`) — belongs to **C2.1**.

**Dependency & Load Note:** B09 requires zero forward concepts (TVM in Step 1 feeds Steps 3, 6–15; CFAT = PAT + Dep in Step 2 builds on B08). Total load across the 3 classes is 36 facts (30 unique + 6 `SAME`) and 153 questions (148 mapped + 1 `MOVE` + 4 `CHECK`, 324 total recall hits) — the #1 most-tested sub-topic in ABFM (8/8 cycles).

# B10: What the project gives society: social cost benefit analysis (`B3.10`)

## 1. Goal & Opening

**Goal:** Judge whether a project adds real value to Haveri and India—not just private profit to Varada Tools—by adjusting market figures to shadow prices, transfers, externalities, and national appraisal metrics under UNIDO and Little-Mirrlees.

**Opening (Varada Tools Limited, Haveri — answering B09c's homework):** Shailaja spreads the capital-budgeting sheet from B09c across her desk. On Varada Tools' ₹10 crore small-pump line, NPV is positive, IRR beats the hurdle rate, and MIRR stays clean. Tejas taps his Mandovi Bank loan file and asks the question left overnight: *"Ma'am, the pump line clearly passes NPV, IRR, and MIRR for Varada Tools. Does strong commercial profit automatically mean Haveri town and the country gain—or must a bank check social costs and benefits too?"* Dattatreya caps his pen and smiles: *"Private profit counts what lands in our cash box. When a factory uses subsidised power, pays indirect tax, hires idle local hands, or lets out smoke, the village ledger looks different from our ledger."*

---

## 2. Steps

### Step 1: From private profit to society's gain (Financial CBA vs SCBA & shadow prices)

- *Link from Opening:* We just saw that a pump line profitable to Varada Tools can look very different in Haveri's ledger—so first we switch the lens from the firm to the nation.
- **Financial CBA** asks what the firm earns at **market prices**. **Social Cost-Benefit Analysis (SCBA / Economic CBA)** evaluates a project's total impact from the viewpoint of the **entire national economy**, replacing distorted market prices with **shadow prices** computed on the principle of **opportunity cost**.
- **Two classic frameworks** (introduced here, unpacked in Steps 3 and 4): **UNIDO (1972)** uses 5 sequential stages and a domestic currency consumption numeraire; **Little-Mirrlees (1969)** uses international border/world prices.
- *Shailaja's check:* "What would society actually give up or gain if this machine and these workers went somewhere else?" That real sacrifice is the shadow price.

### Step 2: Transfers, subsidies & spill-overs (Taxes, subsidies, externalities & consumers' surplus)

- *Link from Step 1:* Once we switch to society's lens, we must strip out payments that merely move money inside the country and add real spill-overs that never hit Varada Tools' invoice.
- **Indirect taxes** paid by a project are **transfer payments** to the national exchequer—not a real resource cost to society—so **deduct them from financial costs** (or add them back when starting from after-tax financial net benefit).
- **Government subsidies** (power, capital, or input grants) are **social costs** (negative benefits) borne by taxpayers, so **add them to costs / deduct them from benefits**.
- **Externalities** (secondary spill-over effects) must be counted: negative (environmental pollution, congestion, import/balance-of-payments drain) and positive (employment generation, poverty alleviation, infrastructure development, balance-of-payments gain).
- **Consumers' surplus** accrues to society (farmers paying less than the value a pump gives them) and is **added to social benefits** even though the firm does not collect it.

### Step 3: The UNIDO 5-stage ladder (Domestic consumption numeraire)

- *Link from Step 2:* With transfers and spill-overs identified, we need an orderly checklist so Dattatreya never double-counts or misses an adjustment—that is the UNIDO (1972) five-stage ladder.
- **Numeraire in UNIDO:** Aggregate **domestic consumption in domestic currency**.
- **Story (Shailaja's 5-gate inspection):** Before signing the ₹10 crore pump line, Shailaja walks Tejas through five gates at the Haveri factory—(1) *Gate 1:* check the normal bank sheet at bazaar prices (**financial profitability at market prices**); (2) *Gate 2:* re-price inputs and outputs for what society truly gives up (**net benefit at economic/shadow prices**); (3) *Gate 3:* ask how much of the surplus gets saved and reinvested for future growth (**adjustment for savings and investment impact**); (4) *Gate 4:* check whether the gain reaches poor smallholders or only rich owners (**adjustment for income distribution**); (5) *Gate 5:* ask if society treasures or dislikes the product itself, like clean water vs. polluting waste (**adjustment for merit and demerit goods**).
- **Memory hook — "F-E-S-I-M" (*Farmers Eat Sweet Indian Mangoes*):**
  1. **F**inancial profitability (market prices)
  2. **E**conomic / shadow prices (net benefit)
  3. **S**avings & investment impact
  4. **I**ncome distribution
  5. **M**erit & demerit goods

### Step 4: The Little-Mirrlees (L-M) border-price lens

- *Link from Step 3:* UNIDO keeps its yardstick inside the domestic market, but Varada Tools imports special pump bearings—so we need a second lens that prices tradeables against world markets.
- Developed by **Ian Little and James Mirrlees (OECD, 1968/1974)**, the **L-M approach** measures value using **uncommitted social income in foreign exchange (border/world prices)** as its numeraire (contrasted with UNIDO's domestic consumption in domestic currency).
- It values **tradeable inputs and outputs at international border prices (CIF/FOB)**, calculates **accounting (shadow) prices for foreign exchange and unskilled labour**, considers **savings/income distribution (equity weights)**, and uses **DCF analysis**.
- Both UNIDO and L-M rely on **shadow prices, DCF, and equity weights**; they differ mainly in their **numeraire** and **border vs. domestic pricing**.

### Step 5: National appraisal metrics & social discount rate

- *Link from Step 4:* After both frameworks produce adjusted social cash flows, the bank and planning body still need headline ratios to compare projects on one scale.
- **Economic Rate of Return (ERR):** The internal rate of return computed on economic/shadow-price flows rather than financial flows.
- **Effective Rate of Protection (ERP):** Measures the protection given to domestic value added by tariffs/trade barriers. *(No statutory formula/rate in B10 facts—mark exact formula `[FACT?]` if tested.)*
- **Social Profitability Ratio (SPR):** *"In Shailaja's words: how many rupees of present social value do we get back for every rupee of capital expenditure we sink today?"*
  - `SPR = Present Value of Project ÷ Discounted Capital Expenditure`
- **Social Discount Rate:** Reflects both the **social rate of time preference** and the **social opportunity cost of capital**.

### Step 6: When private profit and social verdict disagree

- *Link from Step 5:* Finally, Tejas connects the ratios back to Mandovi Bank's credit committee: what happens when the firm's NPV and society's SCBA point in opposite directions?
- A project with **strong financial profitability** may still be **rejected under SCBA** if it generates heavy negative externalities (pollution, import drain, subsidy dependence).
- Conversely, a **public infrastructure project** with weak or negative financial profit may be **accepted under SCBA** because of strong social benefits (employment, poverty alleviation, connectivity, consumers' surplus).
- **Development finance institutions (DFIs)** therefore require SCBA **alongside** financial appraisal for large industrial and infrastructure projects.

---

## 3. Depth

Grounded in `times` from `abfm_b3_B10_questions.csv`:

| Step | Topic | Recalls (`qid`s) | `times` | Depth Label | Class Focus |
| :---- | :---- | :---- | ----: | :---- | :---- |
| Step 1 | Financial CBA vs SCBA & shadow prices | `B3.10-2`, `B3.10-3` | 1, 1 | **asked once** *(each)* | Crisp contrast of private profit vs national welfare & shadow prices |
| Step 2 | Transfers, subsidies, externalities & consumers' surplus | `B3.10-1` | 4 | **asked often** | High emphasis: tax vs subsidy signs + full Worked Sum 1 |
| Step 3 | UNIDO 5 sequential stages & numeraire | — | 0 | **never asked** | Teach exact sequence via F-E-S-I-M hook (prime ordering-question target) |
| Step 4 | Little-Mirrlees border-price lens vs UNIDO | — | 0 | **never asked** | Clean side-by-side table of numeraire, pricing & shared tools |
| Step 5 | National appraisal metrics (ERR, ERP, SPR) & social discount rate | — | 0 | **never asked** | SPR formula + Worked Sum 2 + meaning of social discount rate |
| Step 6 | Accept/reject flips & DFI practice | — | 0 | **never asked** | 2-minute wrap linking commercial NPV vs social verdict |

---

## 4. Confusions

| Pair Officers Mix Up | One-Line Test Separating Them |
| :---- | :---- |
| **Indirect Taxes vs. Government Subsidies in SCBA** | Taxes are **transfers** to the exchequer (deduct from financial costs / add back to net benefit); subsidies are **real social costs** (add to costs / deduct from benefits). |
| **Financial CBA vs. SCBA (Economic CBA)** | Financial CBA asks *"Does the firm earn money at market prices?"*; SCBA asks *"Does the nation gain welfare at shadow prices?"* |
| **UNIDO vs. Little-Mirrlees Numeraire** | UNIDO measures in **aggregate domestic consumption (domestic currency)**; L-M measures in **uncommitted social income in foreign exchange (international border prices, CIF/FOB)**. |
| **Market Prices vs. Shadow (Accounting) Prices** | Market prices are what an invoice shows (often distorted by taxes, subsidies, or controls); shadow prices reflect true **opportunity cost** to society. |
| **Positive Externalities / Consumers' Surplus vs. Firm Revenue** | Firm revenue hits the company's P&L; externalities and consumers' surplus spill over to society **without** the firm collecting cash for them, yet SCBA counts them. |

---

## 5. Mind Map

- **Centre:** Social Cost-Benefit Analysis
  - **Core View**
    - National economy viewpoint
    - Shadow opportunity cost
    - Replaces market prices
    - Measures social welfare
  - **Adjustments**
    - Deduct indirect taxes
    - Subsidies are costs
    - Add consumers' surplus
    - Count pollution externalities
    - Employment and poverty
    - Balance of payments
  - **UNIDO (1972)**
    - Domestic currency numeraire
    - Stage 1 financial
    - Stage 2 shadow
    - Stage 3 savings
    - Stage 4 distribution
    - Stage 5 merit
  - **Little-Mirrlees (1969)**
    - Foreign exchange numeraire
    - Border prices CIF/FOB
    - Unskilled labour accounting
    - Uses DCF analysis
    - Shared equity weights
  - **National Metrics**
    - Economic Rate Return
    - Effective Rate Protection
    - Social Profitability Ratio
    - Social discount rate
  - **Decision Flip**
    - Profitable yet rejected
    - Weak profit accepted
    - DFI requires both

*(Every leaf checked: 4 words or fewer.)*

---

## 6. Sums

### Sum 1: Financial Net Benefit → Net Social Benefit (Varada Tools' ₹10 crore pump line — illustrative)

**Formula first as a sentence (in Shailaja's words):** *"Start with the yearly cash surplus Varada Tools keeps after paying taxes, add back the indirect taxes that simply went to our own government, subtract any subsidy taxpayers handed us, adjust for the real opportunity cost of local workers and foreign parts, and then add the extra gain to farmers minus the smoke cost to Haveri."*

- **Name & formula:** `Net Social Benefit = Financial Net Benefit + Indirect Taxes − Subsidies ± Shadow-Price Adjustments + Positive Externalities − Negative Externalities`

**Question:** Varada Tools' illustrative ₹10 crore pump line generates an annual **Financial Net Benefit of ₹3.00 crore** (after paying indirect taxes).

- Indirect taxes paid on the line = **₹0.60 crore**
- Government power/capital subsidy received = **₹0.40 crore**
- Unskilled local labour: market wage ₹1.00 crore vs. social opportunity cost ₹0.60 crore (saving = **₹0.40 crore**)
- Imported motor parts: market cost ₹1.00 crore vs. shadow/border foreign-exchange cost ₹1.20 crore (extra real cost = **₹0.20 crore**)
- Positive externality (consumers' surplus gained by farmers) = **₹0.50 crore**
- Negative externality (local smoke & wastewater cost) = **₹0.30 crore**

Calculate the **annual Net Social Benefit (NSB)**.

*(Pause—let learners try the signs first before pressing keys.)*

**Calculator key presses — Way 1 (sequential):** `3` `+` `0.6` `−` `0.4` `+` `0.4` `−` `0.2` `+` `0.5` `−` `0.3` `=` **`3.6`** (₹3.60 crore)

**Decision line:** Society gains **₹3.60 crore/year**, which is ₹0.60 crore higher than the ₹3.00 crore private financial benefit—Haveri gains even more than Varada Tools' books suggest.

**Calculator key presses — Way 2 (check by grouping additions and deductions):**

- Additions: `3` `+` `0.6` `+` `0.4` `+` `0.5` `=` **`4.5`**
- Deductions: `0.4` `+` `0.2` `+` `0.3` `=` **`0.9`**
- Difference: `4.5` `−` `0.9` `=` **`3.6`** (₹3.60 crore) — **Exact match!**

---

### Sum 2: Social Profitability Ratio (SPR) (Varada Tools' ₹10 crore pump line — illustrative)

**Formula first as a sentence (in Shailaja's words):** *"Compare the total value of all future yearly social gains brought back to today's rupees against the capital we sink today."*

- **Name & formula:** `Social Profitability Ratio (SPR) = Present Value of Project ÷ Discounted Capital Expenditure`

**Question:** Varada Tools invests **₹10.00 crore** today (time 0) in the pump line. Using the annual Net Social Benefit of **₹3.60 crore** for **4 years** and an illustrative **10% social discount rate**, compute the **Present Value (PV) of the Project** and the **Social Profitability Ratio (SPR)**.

*(Pause—remember to discount each year by `1.10`.)*

**Calculator key presses — Way 1 (year-by-year discounting):**

- Year 1 PV: `3.6` `÷` `1.1` `=` **`3.2727`**
- Year 2 PV: `3.2727` `÷` `1.1` `=` **`2.9752`**
- Year 3 PV: `2.9752` `÷` `1.1` `=` **`2.7047`**
- Year 4 PV: `2.7047` `÷` `1.1` `=` **`2.4588`**
- Total PV of Project: `3.2727` `+` `2.9752` `+` `2.7047` `+` `2.4588` `=` **`11.4114`** (₹11.41 crore)
- SPR: `11.4114` `÷` `10` `=` **`1.1411`** (**1.14**)

**Decision line:** An SPR of **1.14 (> 1.00)** means every ₹1.00 of capital sunk creates ₹1.14 of present social value—socially acceptable.

**Calculator key presses — Way 2 (check via annuity factor):**

- `1.1` `×` `1.1` `×` `1.1` `×` `1.1` `=` **`1.4641`**
- `1` `÷` `1.4641` `=` **`0.6830`**
- `1` `−` `0.6830` `=` **`0.3170`**
- `0.3170` `÷` `0.10` `=` **`3.1700`** (exact unrounded: `3.1699`)
- `3.6` `×` `3.1699` `=` **`11.4115`** (₹11.41 crore)
- `11.4115` `÷` `10` `=` **`1.1412`** (**1.14**) — **Exact match!**

---

## 7. Case & 5 Extra Questions

### 5-Mark Case Study (New company, town, people)

**Kaveri Agro Fabrics Ltd, Erode (Tamil Nadu)** — **Meenakshi** (Managing Director), **Raghav** (Accounts Head), **Suhas** (Credit Officer, **Deccan Commercial Bank**).

Kaveri Agro Fabrics proposes a **₹20.00 crore** automated dyeing and effluent-recovery plant in Erode. Suhas reviews Raghav's note showing:

- Annual Financial Net Benefit (after indirect taxes): **₹4.00 crore**
- Indirect taxes paid on inputs and output: **₹0.80 crore/year**
- Government green-energy subsidy received: **₹0.50 crore/year**
- Unskilled local labour shadow-price saving (market wage exceeds opportunity cost): **₹0.30 crore/year**
- Residual groundwater stress (negative externality): **₹0.60 crore/year**
- Rural employment & cotton-waste demand gain (positive externality): **₹0.40 crore/year**
- Discounted Capital Expenditure: **₹20.00 crore**; PV of the project's net social benefits over its life: **₹24.00 crore**.

**Sub-questions & Answers:**

1. **Compute the annual Net Social Benefit (NSB).**
   - *Answer:* `4.00 + 0.80 − 0.50 + 0.30 − 0.60 + 0.40` = **₹4.40 crore/year**.
   - *(Check: Additions = `4.00 + 0.80 + 0.30 + 0.40 = 5.50`; Deductions = `0.50 + 0.60 = 1.10`; `5.50 − 1.10 = 4.40`.)*
2. **State the SCBA treatment of the ₹0.80 crore indirect tax and ₹0.50 crore subsidy, with reasons.**
   - *Answer:* The **₹0.80 crore indirect tax** is a **transfer payment** to the government (not a real resource cost to society), so it is added back to after-tax financial net benefit (deducted from financial costs). The **₹0.50 crore subsidy** is a **social cost** borne by taxpayers, so it is deducted from benefits (added to costs).
3. **Calculate the Social Profitability Ratio (SPR) of the plant.**
   - *Answer:* `SPR = PV of Project ÷ Discounted Capital Expenditure = 24.00 ÷ 20.00` = **1.20** (accepted, as > 1.00).
4. **If Kaveri Agro Fabrics also imports specialty dyes, which SCBA framework values those imports at CIF/FOB international border prices, and what is its numeraire?**
   - *Answer:* The **Little-Mirrlees (L-M)** approach values tradeable inputs/outputs at international border prices (CIF/FOB), using **uncommitted social income in foreign exchange** as its numeraire.
5. **Suppose a rival dyeing unit promises ₹5.00 crore/year of private profit but causes ₹3.00 crore/year of untreated river pollution. Should a development bank accept it purely on commercial NPV?**
   - *Answer:* **No.** A project with strong financial profitability can still be rejected under SCBA if heavy negative externalities (such as pollution, import drain, or subsidy dependence) erode its net social benefit.

---

### 5 Extra MCQs (Points NOT touched by the case)

1. *(Ordering / Sequence — UNIDO)* **Which of the following is the correct sequential order of the five stages in the UNIDO approach to SCBA?**

   - (a) Financial profitability → Savings & investment → Economic/shadow prices → Income distribution → Merit/demerit goods
   - (b) Financial profitability → Economic/shadow prices → Savings & investment → Income distribution → Merit/demerit goods
   - (c) Economic/shadow prices → Financial profitability → Income distribution → Savings & investment → Merit/demerit goods
   - (d) Financial profitability → Economic/shadow prices → Income distribution → Merit/demerit goods → Savings & investment
   - **Answer:** **(b)** *(Memory hook: F-E-S-I-M.)*



2. *(Concept trap — Consumers' Surplus)* **When a rural bridge or pump lowers costs for farmers below what they were willing to pay, how is the resulting consumers' surplus treated in SCBA?**

   - (a) Ignored, because the project owner does not collect cash for it
   - (b) Deducted as a transfer payment to households
   - (c) Added to social benefits even though the firm does not collect it
   - (d) Treated as a negative externality reducing net social benefit
   - **Answer:** **(c)**



3. *(3-Statement True/False — National Appraisal Metrics)* **Consider the following statements regarding national appraisal metrics in SCBA:**

   1. Economic Rate of Return (ERR) is one of the key national appraisal metrics alongside ERP and Social Profitability Ratio.
   2. The social discount rate reflects both the social rate of time preference and the social opportunity cost of capital.
   3. Effective Rate of Protection (ERP) measures the same quantity as Financial Payback Period. **Which of the statements given above is/are correct?**
   - (a) 1 only
   - (b) 1 and 2 only
   - (c) 2 and 3 only
   - (d) 1, 2 and 3
   - **Answer:** **(b)** *(Statement 3 is false; Financial Payback Period is not ERP.)*



2. *(Assertion–Reason — UNIDO vs Little-Mirrlees)* **Assertion (A):** Both the UNIDO and Little-Mirrlees approaches can recommend projects using DCF analysis, shadow prices, and equity weights, yet they express results differently. **Reason (R):** UNIDO uses aggregate domestic consumption in domestic currency as its numeraire, whereas Little-Mirrlees uses uncommitted social income in foreign exchange (border prices).

   - (a) Both A and R are true, and R is the correct explanation of A
   - (b) Both A and R are true, but R is not the correct explanation of A
   - (c) A is true, R is false
   - (d) A is false, R is true
   - **Answer:** **(a)**



3. *(Decision Flip — Public Infrastructure)* **A rural irrigation canal shows a slightly negative financial NPV when evaluated at subsidised farmer water charges, yet generates substantial gains in crop output, employment, and poverty alleviation. Which statement best reflects SCBA guidance for a development finance institution?**

   - (a) The project must be rejected automatically because financial NPV is negative
   - (b) SCBA cannot be applied to public infrastructure projects
   - (c) The project may still be accepted if its overall net social benefit is positive
   - (d) Only market prices should be used when government funds are involved
   - **Answer:** **(c)**

---

## 8. Homework (Leading into B11)

Shailaja folds the Haveri SCBA sheet and receives an email from a distributor in **Kenya** offering a joint-venture assembly and export contract for Varada Tools' small pumps. **Before our next class (B11), write down two extra questions Tejas at Mandovi Bank must ask when the project moves *outside* India—beyond Haveri's town ledger and into a foreign currency and country.**

---

## Machine-Checked CSV Table

```
lesson,step,fids,qids
B10,1,B3.10f1 B3.10f2,B3.10-2 B3.10-3
B10,2,B3.10f3 B3.10f4,B3.10-1
B10,3,B3.10f5,
B10,4,B3.10f6 B3.10f9,
B10,5,B3.10f7,
B10,6,B3.10f8,
```

*Redundancy note (`SAME`):* `B3.10f2` repeats the core SCBA definition in `B3.10f1` (`SAME`), and `B3.10f9` is a summary repetition of `B3.10f5`/`B3.10f6` (`SAME`). Each `fid` is retained once above for exact 9/9 traceability.

**Dependency / Load Note:**

- **Dependency:** B10 needs only the basic discounting/PV intuition taught in B07–B09; it does **not** require anything taught later in B11–B20.
- **Load:** Well-balanced for a single class—9 compact conceptual facts (2 repeating), 2 clean basic-calculator sums, and 3 recalled questions (6 total hits); neither overloaded nor thin.
