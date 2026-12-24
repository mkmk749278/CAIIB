# ABFM_PLAN_C2 r1 — Part 2 of 2 (Class C06 + Cross-Class Checks & Numbers Added)

*(Row-count confirmation for all 6 packs is in Part 1: `C06_facts.csv` = 23 rows, last `C2.5f8`; `C06_questions.csv` = 94 rows, last `C3.1-14`.)*

---

# Class C06: Valuing a Share by Its Dividends (C2.4, C2.5)

## 1. Goal & Opening

- **Goal:** Enable bank officers to value equity shares using Zero-Growth, Gordon Constant-Growth, Two-Stage, H-Model, and Three-Stage DDM — and recognise exactly when DDM works and when it breaks down.
- **Opening (Story scene — Kudla Foods & Malnad Provisions Limited):** Akash brings back his C05 homework question: "Suppose Nazeer offers listed shares of **Malnad Provisions Limited** as part of the deal instead of cash. A minority shareholder in Malnad cannot touch the company's bank account — they only receive the dividends Malnad pays. How do we price Malnad's share from its dividend alone?" Padmini nods: "That is the Dividend Discount Model — the single most repeated numerical topic in this whole paper. Let's walk from a flat dividend, to steady growth, to a company slowing down smoothly."

## 2. Steps & 3. Depth

*(Mini-checks inserted after Steps 2 and 4 to respect the 3-formula ceiling.)*

- **Step 1 — Zero-Growth DDM: A Fixed Dividend Forever (`C2.4f1`)**

  - *Link:* Padmini starts with the simplest case: suppose Malnad never grows and pays the exact same ₹4 dividend every year forever.
  - *Method flow:* Padmini says: "If a share pays ₹4 every year forever and you want 14% return, how much would you deposit to earn ₹4 at 14%?" Sum: `₹4 ÷ 0.14 = ₹28.57`. Name it **Zero-Growth DDM**: `P0 = D ÷ Ke` (same perpetuity formula as non-redeemable preference shares; since `g = 0`, `D0 = D1 = D`).
  - *When this road leads you wrong:* Using Zero-Growth DDM for a normal growing company grossly undervalues the share.
  - *Depth:* **Asked often (11 recalls across 2024–2026)** — teach clearly with one fast sum.


- **Step 2 — Constant-Growth DDM: The Gordon Growth Model & Implied Ke (`C2.4f2`, `C2.4f6`, `C2.4f10`)**

  - *Link:* Malnad does not stand still — its snack sales and dividends grow every year. Padmini adds a steady growth rate `g`.
  - *Method flow:* Padmini says: "Take **next year's** dividend and divide by the gap between what you demand (`Ke`) and how fast the dividend grows (`g`)." Sum on Malnad (`D0 = ₹4`, `g = 6%`, `Ke = 14%`): `D1 = 4 × 1.06 = ₹4.24` → `P0 = 4.24 ÷ (0.14 − 0.06) = ₹53.00`. Name it **Gordon Growth Model (1956)**: `P0 = D1 ÷ (Ke − g) = D0(1+g) ÷ (Ke − g)`. Drill two rules: (1) **Boundary condition `Ke > g`** (if `g ≥ Ke`, the formula blows up or turns negative — economically impossible forever); (2) **Rearranged implied Cost of Equity**: `Ke = (D1 ÷ P0) + g` = Forward Dividend Yield + Capital Gains Yield. Also flag the spoken slip in `C2.4-53` (`D1 × (Ke − g)` instead of `÷`) as a quick sanity check.
  - *Quick Check 1 (after Zero-Growth, Gordon Growth, and Implied `Ke`):* Drill the #1 exam trap — **"just paid" (`D0`) vs "expected next year" (`D1`)** (as in `C2.2-16`).
  - *When this road leads you wrong:* Plugging `D0` directly into the numerator, or computing a negative price when `g > Ke`.
  - *Depth:* **Asked every cycle (43 recalls — highest volume in C06)** — teach slowly with two sums and the `D0`/`D1` alarm.


- **Step 3 — Two-Stage DDM: Fast Years Followed by Steady Years (`C2.4f3`, `C2.4f7`, `C2.4f14`)**

  - *Link:* Suppose Malnad launches Kudla Crisp across South India and grows at 15% for 3 years before settling at 6% forever — one single `g` cannot hold both speeds.
  - *Method flow:* Padmini says: "Value the fast years one by one, price the steady future at the end of Year `n` using Gordon, and bring everything back to today." Formula: `P0 = Σ[Dt ÷ (1+Ke)^t] + [D_(n+1) ÷ (Ke − g2)] ÷ (1+Ke)^n`. Highlight: temporary `g1` **can** exceed `Ke`, as long as perpetual `g2 < Ke`. Clarify the non-standard exam phrase **"double-factor DDM"** (`C2.4f14`, `C2.4-30`) — it simply points to Two-Stage DDM or the H-Model.
  - *When this road leads you wrong:* Thinking Two-Stage DDM breaks when `g1 > Ke`, or discounting `P_n` by `(1+Ke)^(n+1)`.
  - *Depth:* **Asked moderately (5 recalls, incl. 2026-06 & 2024-12 numericals)** — teach with one crisp 2-year terminal-value check.


- **Step 4 — The H-Model: Smooth Linear Slowdown (`C2.4f8`, `C2.4f15`)**

  - *Link:* Akash objects: "Real companies don't fall off a cliff from 18% growth on Friday to 6% on Monday — they slow down gradually." Padmini introduces **Fuller & Hsia's H-Model (1984)**.
  - *Method flow:* Padmini says: "Value the share as if it already grew at the normal rate `gn`, then add a triangle of extra value for the years it takes to cool down linearly from `ga` to `gn`." Sum on Malnad (`D0 = ₹4`, `ga = 18%`, `gn = 6%`, `2H = 8 years → H = 4`, `Ke = 14%`): `P0 = [4(1.06) + 4 × 4 × (0.18 − 0.06)] ÷ (0.14 − 0.06) = (4.24 + 1.92) ÷ 0.08 = ₹77.00`. Hammer the **#1 H-Model trap**: **`H` is the HALF-LIFE (`2H ÷ 2`)**, never the full transition period! Teach the **H-Model assumptions & limits (`C2.4f15`)**: payout ratio and `Ke` stay constant across all phases, making it weak for zero- or low-dividend firms. Also expose the wrong printed key (`₹36` vs `₹70`) in `C2.4-28`.
  - *Quick Check 2 (after Two-Stage & H-Model):* "Growth declines linearly over 12 years → what is `H`?" (**6**, never 12!).
  - *When this road leads you wrong:* Plugging `2H` instead of `H`, or using `D0(1 + ga)` in the first term instead of `D0(1 + gn)`.
  - *Depth:* **Asked every single cycle (25+ recalls, 5-mark numerical cases & theory)** — teach slowly and drill twice.


- **Step 5 — Three-Stage DDM: Full Corporate Life Cycle (`C2.4f9`)**

  - *Link:* What if a young firm stays at high constant growth for 3 years, *then* tapers linearly for 4 years, and *only then* turns stable?
  - *Method flow:* Teach the 3-stage story in exact chronological order (memory hook **H-T-S**: **H**igh constant → **T**aper linearly → **S**table forever). Discount every Stage 1 and Stage 2 dividend, compute Stage 3 Gordon TV at the end of Stage 2, and discount that TV back across **both** Stage 1 and Stage 2 years.
  - *When this road leads you wrong:* Discounting Stage 3 TV back across only Stage 2 years while forgetting Stage 1.
  - *Depth:* **Asked often (6 recalls, incl. 3-stage case stubs across 7 cycles)** — teach structure, stage identification, and discounting horizon clearly.


- **Step 6 — Choosing the Right Stage & Where DDM Shines (`C2.5f1`, `C2.5f3`, `C2.5f6`, `C2.5f8`)**

  - *Link:* Akash asks: "In the exam or at Mandovi Bank, how do I pick 1-stage vs 2-stage vs 3-stage — and why did we use DDM for Malnad's minority shares, not for buying 100% of Kudla?"
  - *Method flow:* Teach the **CAIIB stage-selection rule of thumb (`C2.5f8`)**: mature firm near GDP growth → **1-stage Gordon**; moderate growth (~8–10% above economy rate) → **2-stage**; very high-growth young firm → **3-stage**. Teach the **three sweet spots for DDM**: (1) mature, stable dividend payers (utilities, FMCG, mature banks); (2) **minority stakes** (investor cannot force a payout change); (3) **regulated banks & insurers** (where debt is raw material, so FCFF is meaningless).
  - *When this road leads you wrong:* Using DDM to price a 100% controlling acquisition where the buyer will rewrite dividend policy.
  - *Depth:* **Asked occasionally (`C2.1-39`, `C2.5-2`, syllabus C2.5)** — crisp decision card.


- **Step 7 — Where DDM Breaks Down (`C2.5f4`, `C2.5f5`, `C2.5f7`)**

  - *Link:* Padmini closes with the warning label: "Never force a dividend formula onto a company that doesn't pay steady dividends."
  - *Method flow:* Three failure modes: (1) **Zero dividends, token payouts, or share buybacks** (switch to FCFE — zero dividend does NOT mean zero value!); (2) **Extreme denominator sensitivity** (when `Ke − g` is narrow, a 0.5% error in `Ke` or `g` swings value by 20–30%); (3) **Irregular / skipped dividends** (discount explicitly year by year before any stable stage).
  - *When this road leads you wrong:* Concluding a profitable zero-dividend tech firm is worth ₹0 under DDM.
  - *Depth:* **Never asked standalone in C2.5, tested inside `C2.1-39` DDM case** — one crisp warning card.

## 4. Confusions (5 Pairs)

1. **`D0` ("just paid") vs `D1` ("expected next year")** — *One-line test:* Gordon needs `D1`; if the stem says "just paid" or "current dividend", multiply by `(1 + g)` first.
2. **H-Model: Full Transition Period (`2H`) vs Half-Life (`H`)** — *One-line test:* Always divide the stated linear-decline years by **2** before plugging into `D0 × H × (ga − gn)`.
3. **Two-Stage DDM vs H-Model** — *One-line test:* Two-Stage drops **abruptly** from `g1` to `g2` after `n` years; H-Model declines **linearly** from `ga` to `gn` over `2H` years.
4. **H-Model First Term: `D0(1 + gn)` vs `D0(1 + ga)`** — *One-line test:* The first term is the **normal-growth** base value, so it always uses `gn` (normal rate), never `ga`.
5. **Minority Stake (DDM) vs Controlling Buyout (FCFE/FCFF)** — *One-line test:* A minority buyer gets only actual dividends (use DDM); a controlling buyer controls cash policy (use FCFE/FCFF).

## 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** Dividend Discount Models
  - **Single-Stage Models**
    - Zero-growth: D ÷ Ke
    - Gordon: D1 ÷ (Ke − g)
    - Always check Ke > g
    - Implied Ke = D1/P0 + g
  - **Multi-Stage Models**
    - Two-stage: abrupt drop
    - Temporary g1 can exceed Ke
    - Three-stage: High, Taper, Stable
    - Discount TV across stages
  - **The H-Model**
    - Linear decline over 2H
    - H = half-life (2H ÷ 2)
    - Normal + Extra triangle
    - Constant payout and Ke
  - **Applicability & Limits**
    - Mature payers & banks
    - Best for minority stakes
    - Fails on zero dividends
    - Buybacks need FCFE
    - Sensitive to (Ke − g)

## 6. Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 — Malnad Provisions Ltd: Zero-Growth vs Gordon vs H-Model (Story Numbers)

- **Question:** Listed buyer **Malnad Provisions Limited** just paid a dividend `D0 = ₹4.00` per share, and equity investors require `Ke = 14%`. Value one Malnad share under: (a) Zero-Growth; (b) Gordon Constant-Growth at `g = 6%`; (c) H-Model if growth starts at `18%` and declines linearly over **8 years** to `6%`.
- *(Pause)*
- **Calculator key presses:**
  - **(a) Zero-Growth:** `4 ÷ 0.14 = ₹28.57`
  - **(b) Gordon Growth:** `D1 = 4 × 1.06 = 4.24`; `0.14 − 0.06 = 0.08`; `4.24 ÷ 0.08 = ₹53.00`
  - **(c) H-Model:** Half-life `H = 8 ÷ 2 = 4`; Normal numerator `4 × 1.06 = 4.24`; Extra growth numerator `4 × 4 × (0.18 − 0.06)` → `16 × 0.12 = 1.92`; Total numerator `4.24 + 1.92 = 6.16`; `6.16 ÷ 0.08 = ₹77.00`.
- **What it means for the price:** Smooth extra growth adds `₹24.00` (`1.92 ÷ 0.08`) over the steady-state `₹53.00` price — if Malnad trades at ₹95, Nazeer's shares look expensive.
- **Second check:** Split H-Model into two pieces: Normal Value `4.24 ÷ 0.08 = ₹53.00` + Extra Growth Value `1.92 ÷ 0.08 = ₹24.00` = `₹77.00` (exact match). Also check Gordon implied `Ke = 4.24 ÷ 53 + 0.06 = 0.08 + 0.06 = 14.00%`.

### Sum 2 — Two-Stage DDM Terminal Value & Price

- **Question:** A share just paid `D0 = ₹10`. Dividends grow at **20%** for 2 years, then **5%** forever, with `Ke = 15%`. Find Year-2 Terminal Value (`P2`) and today's fair price (`P0`).
- *(Pause)*
- **Calculator key presses:**
  1. `D1 = 10 × 1.20 = 12.00`; `D2 = 12 × 1.20 = 14.40`; `D3 = 14.40 × 1.05 = 15.12`
  2. `P2 = 15.12 ÷ (0.15 − 0.05)` → `15.12 ÷ 0.10 = ₹151.20`
  3. `PV(D1) = 12 ÷ 1.15 = 10.4348`; `(1.15)^2 = 1.3225`; `PV(D2 + P2) = (14.40 + 151.20) ÷ 1.3225` → `165.60 ÷ 1.3225 = 125.2174`
  4. **P0:** `10.4348 + 125.2174 = ₹135.65`.
- **What it means for the price:** Even though `g1 (20%) > Ke (15%)`, Two-Stage DDM works cleanly because permanent `g2 (5%) < 15%`.
- **Second check:** `10 × 1.2^2 × 1.05 ÷ 0.10 = 151.20` for `P2`; `12/1.15 (10.43) + 14.40/1.3225 (10.89) + 151.20/1.3225 (114.33) = ₹135.65` (exact match).

## 7. Case Study (5 Marks, Modern ABFM Style) & 5 Exam-Style Questions

### 5-Mark Case — Coimbatore Looms & Yarns Ltd (Coimbatore, Listed)

Equity analyst **Deepak** evaluates **Coimbatore Looms & Yarns Ltd** for minority investor **Lakshmi** (dividends lawfully declared out of current profits under Companies Act, 2013). The company **just paid** a dividend of **₹6.00 per share (`D0`)**. Equity investors require a **12%** return (`Ke`).

1. If dividends stay flat at ₹6.00 forever, what is the share's **Zero-Growth DDM** value?
   - **Ans:** `6 ÷ 0.12 = ₹50.00`.
2. If dividends grow at a constant **4%** perpetually from today, what is the **Gordon Growth** fair value?
   - **Ans:** `D1 = 6 × 1.04 = ₹6.24`; `P0 = 6.24 ÷ (0.12 − 0.04) = 6.24 ÷ 0.08 = ₹78.00`.
3. Suppose instead growth starts at **20%** and declines **linearly over 6 years** to **4%** forever. Compute the **H-Model** intrinsic value *(typed — no options)*.
   - **Ans:** `H = 6 ÷ 2 = 3`; `P0 = [6(1.04) + 6 × 3 × (0.20 − 0.04)] ÷ (0.12 − 0.04) = (6.24 + 2.88) ÷ 0.08 = 9.12 ÷ 0.08 = ₹114.00`.
4. If Coimbatore Looms trades in the market at **₹104.00** and is expected to grow at a constant **4%** (`D1 = ₹6.24`), what is the market-implied **Cost of Equity (`Ke`)**?
   - **Ans:** `Ke = (6.24 ÷ 104) + 0.04 = 0.06 + 0.04 = 10.00%`.
5. *(3-Statement True/False on H-Model & Applicability)* Consider: (1) Under the H-Model, payout ratio and `Ke` are assumed constant across all phases; (2) DDM is well-suited for Lakshmi's minority stake; (3) If Coimbatore Looms stops paying dividends and switches entirely to share buybacks, its intrinsic value under DDM becomes ₹0 and the firm is worthless. Which statements are correct?
   - **Ans: 1 and 2 only** (Statement 3 is false — DDM breaks down on buybacks/zero dividends; switch to FCFE).

### 5 Past-Exam Style Questions (Untouched Points)

1. *(Boundary Trap)* A firm expects `D1 = ₹5`, `Ke = 10%`, and `g = 12%` forever. Can Gordon Growth Model give a valid price? — **Ans: No — `Ke <= g` violates the boundary condition and produces a nonsensical negative value (`−₹250`).**
2. *(Stage Selection Rule)* A mid-sized Indian company is growing roughly 8–10% above the national economy rate before maturing. Which DDM stage model does the exam rule of thumb assign? — **Ans: Two-Stage DDM.**
3. *(Three-Stage Identification)* A company's dividends grow at 22% for 3 years, taper linearly over 5 years, and then settle at 5% forever. Which model captures this? — **Ans: Three-Stage DDM.**
4. *(Bank Valuation)* Why is DDM (or FCFE) preferred over FCFF DCF when valuing a regulated commercial bank? — **Ans: For banks, debt/deposits are raw material rather than financing, so FCFF and working capital are meaningless; dividends reflect capital-ratio-compliant cash flow.**
5. *(Denominator Sensitivity)* In Gordon Growth Model, if `Ke = 10%` and `g = 8%` (`D1 = ₹4`), what happens to `P0` if `g` is revised down by just 0.5% to `7.5%`? — **Ans: `P0` drops 20%, from `₹200` (`4/0.02`) to `₹160` (`4/0.025`), illustrating extreme sensitivity when `(Ke − g)` is narrow.**

## 8. Homework

- **Question:** Nazeer refuses to wait for another 5-year cash-flow spreadsheet and says, "Just tell me what comparable snack companies trade at — how many times earnings or EBITDA?" How do we check his quick multiple against our DCF price, and when can multiples lie? *(Answered in C07's opening scene.)*

## Machine-Checkable Table (C06)

```
lesson,step,fids,qids
C06,1,C2.4f1,C2.1-44 C2.2-6 C2.4-13 C2.4-33 C2.4-40 C2.4-41 C2.4-59 C2.4-60 C2.4-68 C2.4-70 C2.4-72
C06,2,C2.4f2 C2.4f6 C2.4f10,B1.1-1 C2.1-33 C2.1-37 C2.1-45 C2.1-46 C2.2-8 C2.2-12 C2.2-16 C2.4-4 C2.4-5 C2.4-6 C2.4-8 C2.4-10 C2.4-11 C2.4-14 C2.4-17 C2.4-18 C2.4-19 C2.4-21 C2.4-24 C2.4-25 C2.4-27 C2.4-31 C2.4-32 C2.4-34 C2.4-36 C2.4-39 C2.4-44 C2.4-49 C2.4-50 C2.4-53 C2.4-54 C2.4-55 C2.4-58 C2.4-62 C2.4-63 C2.4-65 C2.4-67 C2.4-71 C2.4-74 C2.4-76 C2.4-79 C3.1-14
C06,3,C2.4f3 C2.4f7 C2.4f14,C2.4-9 C2.4-30 C2.4-38 C2.4-56 C2.4-80
C06,4,C2.4f8 C2.4f15,C2.1-40 C2.1-47 C2.2-11 C2.2-14 C2.2-17 C2.4-1 C2.4-3 C2.4-7 C2.4-12 C2.4-23 C2.4-26 C2.4-28 C2.4-29 C2.4-35 C2.4-37 C2.4-43 C2.4-52 C2.4-57 C2.4-61 C2.4-64 C2.4-66 C2.4-73 C2.4-78 C2.4-81 C2.5-3
C06,5,C2.4f9,C2.1-42 C2.4-2 C2.4-42 C2.4-46 C2.4-47 C2.4-77
C06,6,C2.5f1 C2.5f3 C2.5f6 C2.5f8,C2.1-39 C2.5-2
C06,7,C2.5f4 C2.5f5 C2.5f7,
C06,SAME,C2.4f4 C2.4f5 C2.4f11 C2.4f12 C2.4f13 C2.5f2,
C04,MOVE,,C2.4-69 C2.4-75
```

- *Count check:* 23 fids in `C06_facts.csv` = 23 fids in table; 94 qids in `C06_questions.csv` = 94 qids in table.

---

# Cross-Class Review & Numbers Added

## Does any class need something taught later?

- **C04** briefly mentions `FCFF` and `FCFE` in Step 8 (and `C2.1-6` / `C2.1-10` reference discounting FCFF at WACC), which is taught in full in **C05** — a one-line preview in C04 works cleanly without needing to reorder.
- **C05** Step 4 uses an Exit `EV/EBITDA` multiple as the secondary Terminal Value method, and **C06** `C3.1-14` mentions Relative Valuation fair price; both are taught in full in **C07–C08**, so a one-line cross-reference is enough.

## Is any class too full or too thin?

- **C04 (33 facts, 61 questions, 8 steps)** is dense (just under the 35-fact ceiling) and covers two distinct blocks: Operating Profit/ROIC (Steps 1–2) and Cost of Capital/WACC/Growth (Steps 3–7). If recording runs long, it splits cleanly into **C04a (Steps 1–2 + Step 8 compact FCF)** and **C04b (Steps 3–7 WACC & Growth)**.
- **C05 (24 facts, 50 questions, 6 steps)** and **C06 (23 facts, 94 questions — many repeats of Gordon & H-Model — 7 steps)** are both well-balanced and fit comfortably in a single class each.

## NUMBERS WE ADDED (For Continuity in C07–C20)

- **C04 (Kudla Foods Limited):** Book Equity = **₹32 crore** (so Opening Invested Capital = Debt ₹10 cr + Equity ₹32 cr − Cash ₹2 cr = **₹40 crore**; NOPLAT = **₹6 crore**; ROIC = **15.00%**). Pre-DCF Market Value of Equity benchmark = **₹30 crore** (₹30/share × 1 cr shares; Total V = **₹40 crore** → 25% Debt, 75% Equity). Current debt YTM = **10%** (after-tax `Kd = 7.50%`); `Rf = 7.5%`, `β = 1.0`, Equity Risk Premium = **6.0%** (`Ke = 13.50%`); **WACC = 12.00%**; **EVA = +₹1.20 crore**.
- **C05 (Kudla Foods Limited):** Base-year CapEx = **₹3 crore**, Increase in non-cash NWC = **₹1 crore** → `FCFF0 = ₹4.00 crore`, `FCFE0 = ₹3.25 crore` (Net Borrowing = 0). Illustrative 2-stage DCF (10% for 2 years, then 5% forever at 12% WACC) → `TV2 = ₹72.60 crore`, **Enterprise Value = ₹65.66 crore**, **Equity Value = ₹57.66 crore** (₹57.66/share).
- **C06 (Malnad Provisions Limited, listed buyer):** Last paid dividend `D0 = ₹4.00/share`, `Ke = 14%`; illustrative scenarios: Zero-Growth = **₹28.57**, Gordon (`g = 6%`) = **₹53.00**, H-Model (`ga = 18%`, `gn = 6%`, `2H = 8 yrs`) = **₹77.00**.
