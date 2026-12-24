# ABFM_PLAN_C2 r1 — Part 1 of 2 (Classes C04 and C05)

## Input File Verification (All 6 Packs Confirmed)

- `C04_facts.csv`: **33 rows**, last id `C2.1f14` (matches)
- `C04_questions.csv`: **61 rows**, last id `C4.2-2` (matches)
- `C05_facts.csv`: **24 rows**, last id `C2.3f10` (matches)
- `C05_questions.csv`: **50 rows**, last id `C2.5-1` (matches)
- `C06_facts.csv`: **23 rows**, last id `C2.5f8` (matches)
- `C06_questions.csv`: **94 rows**, last id `C3.1-14` (matches)

---

# Class C04: The Inputs of a Cash Flow Valuation (C2.1)

## 1. Goal & Opening

- **Goal:** Equip bank officers to compute NOPLAT, ROIC, component costs of capital (Kd, Kp, Ke, Kr), WACC, and sustainable growth rates without falling for tax-shield or weight traps.
- **Opening (Story scene — Kudla Foods Limited):** Akash arrives at Padmini's desk with his homework answer from C03: he agrees that Kudla Foods' value should come from the cash its cashew-and-snack business will earn in future years, not just its old factory walls. "Good," Padmini says, sliding Kudla's sheet across the table (sales ₹50 crore, EBIT ₹8 crore, debt ₹10 crore at 10%, tax 25%, net profit ₹5.25 crore, cash ₹2 crore). "Before we discount a single rupee of future cash, we need three clean ingredients: what the business truly earns after tax, what return its lenders and owners demand, and how fast it can realistically grow. Get one ingredient wrong, and the whole valuation price breaks."

## 2. Steps & 3. Depth

*(Rule check: max 3 new formulas before a quick check — mini-checks inserted after Steps 2, 5, and 7.)*

- **Step 1 — True Operating Profit After Tax: NOPAT and NOPLAT (`C2.1f4`, `C2.1f18`, `C2.1f24`, `C2.1f28`, `C2.1f31`)**

  - *Link:* Padmini starts with Kudla's ₹8 crore EBIT and asks Akash why net profit of ₹5.25 crore hides how well the cashew plant actually runs.
  - *Method flow:* Padmini says: "Measure what the factory earns after tax as if it had zero loans." Sum on Kudla: ₹8 crore × (1 − 0.25) = ₹6 crore. Only then name it **NOPAT / NOPLAT**. Teach the exact **Adjusted Taxes** sign rule when reported tax provision differs from statutory tax: start with Reported Tax Provision, **add** Interest Tax Shield (Interest × T) and non-operating expense tax shield, **subtract** tax on non-operating income (Non-Op Income × T), and adjust for change in deferred tax liabilities.
  - *When this road leads you wrong:* Using net income after interest penalises a profitable factory just because it borrowed money.
  - *Depth:* **Asked often (14+ recalls, incl. 5-mark Suryoday case)** — teach slowly with both the simple `EBIT(1−T)` form and the full Adjusted Taxes breakdown.


- **Step 2 — Capital Employed and ROIC (`C2.1f17`, `C2.1f30`)**

  - *Link:* Now that Akash knows Kudla earns ₹6 crore of operating profit after tax, he asks: "Is ₹6 crore good or poor?" — Padmini says that depends on how much capital is locked inside the business.
  - *Method flow:* Padmini explains Invested Capital two equivalent ways — operating (`Total Assets − non-interest-bearing Current Liabilities`, keeping short-term debt IN) and financing (`Debt + Equity − Cash`). On Kudla (Debt ₹10 cr + Book Equity ₹32 cr − Cash ₹2 cr = ₹40 cr): ROIC = ₹6 cr ÷ ₹40 cr = **15.00%**. Note the exam denominator convention: beginning-of-period IC vs average IC = (Opening + Closing) ÷ 2.
  - *Quick Check 1 (after 3 formulas: NOPLAT, IC, ROIC):* Verify why cash is subtracted and short-term bank debt is NOT subtracted from Invested Capital.
  - *When this road leads you wrong:* Mixing ending IC with full-year profit or using Net Income in the numerator distorts true operating efficiency.
  - *Depth:* **Asked often (15+ recalls across 2023–2025)** — teach slowly with a worked example.


- **Step 3 — Building a Discount Rate: Risk-Free Rate, Risk Premium, RADR & Hurdle Rate (`C2.1f16`, `C2.1f19`, `C2.1f20`, `C2.1f22`, `C2.1f26`)**

  - *Link:* Kudla earns 15% on its capital; Akash asks what return Mandovi Bank and an equity buyer would demand to put money into it.
  - *Method flow:* Padmini says: "Every investor asks for two layers: a safe rent for waiting and inflation (risk-free rate), plus extra pay for uncertainty (risk premium)." Cover currency-and-horizon matching (subtract sovereign default spread if needed), nominal-with-nominal vs real-with-real consistency, **Hurdle Rate (MARR)**, and **RADR = Rf + Project Risk Premium** (contrasted briefly with Certainty Equivalents discounted at Rf).
  - *When this road leads you wrong:* Discounting real cash flows at a nominal rate, or applying one flat company hurdle rate to a much riskier new venture.
  - *Depth:* **Asked occasionally (6 recalls across 2023–2025)** — teach clearly with one short numerical (RADR country-shift and NPV check).


- **Step 4 — Cost of Debt (Kd) & Cost of Preferred Stock (Kp) (`C2.1f2`, `C2.1f5`, `C2.1f6`, `C2.1f12`)**

  - *Link:* Padmini splits Kudla's funding into lenders first and owners second: "Start with the ₹10 crore loan."
  - *Method flow:* Because debt interest lowers taxable profit, government effectively shares the interest bill: **After-tax Kd = rd × (1 − T)** using **current market YTM** (not old coupon rate), and only when the firm has taxable income (if tax-loss/NOL, effective T = 0%). Show redeemable debt approximation `Kd = [I(1−t) + (RV−NP)/n] ÷ [(RV+NP)/2]`. Then **Preferred Stock**: `Kp = Dp ÷ Pp` — **zero tax shield**, because preference dividends are paid after tax.
  - *When this road leads you wrong:* Using a 5-year-old bond coupon rate, or multiplying Kp by `(1 − T)`.
  - *Depth:* **Asked often (core of WACC sums & standalone Kd recalls)** — teach slowly with Kudla's 10% debt → 7.50% after-tax.


- **Step 5 — Cost of Equity (Ke): CAPM, Bottom-Up Beta, DDM, Flotation Costs & Retained Earnings (`C2.1f3`, `C2.1f8`, `C2.1f9`, `C2.1f10`, `C2.1f25`, `C2.1f33`)**

  - *Link:* Lenders take 7.50% after tax; now Akash asks what return Rohini or Nazeer's shareholders expect for taking ownership risk.
  - *Method flow:* Padmini explains: "Owners stand last in line, so they want the risk-free rate plus a market risk premium scaled by how much the business swings with the market." Teach **CAPM** (`Ke = Rf + β(Rm − Rf)`), **Hamada bottom-up beta** (`βL = βU[1 + (1−T)(D/E)]`) for unlisted or changing-leverage firms like Kudla, **DDM Ke** (`D1/P0 + g`), **External equity with flotation cost** (`D1/[P0(1−f)] + g`), and **Retained earnings** (NOT free — opportunity cost `Ke`, or `Kr = Ke(1−tp)(1−f)` when an Indian exam question explicitly gives personal tax `tp` and brokerage `f`).
  - *Quick Check 2 (after Kd, Kp, Ke):* Spot the trap when an exam gives `ERP = 6%` vs `Rm = 13%`.
  - *When this road leads you wrong:* Treating retained earnings as 0% free money, or using historical regression beta after a major debt jump.
  - *Depth:* **Asked often (CAPM & Ke appear in WACC cases across 7/8 cycles)** — teach slowly with Kudla's `Ke = 7.5% + 1.0 × 6% = 13.50%`.


- **Step 6 — Blending into WACC vs SACC (`C2.1f1`, `C2.1f15`, `C2.1f21`, `C2.1f27`, `C2.1f29`)**

  - *Link:* Akash has 7.50% for debt and 13.50% for equity; he tries averaging them to 10.50%, and Padmini stops him — that unweighted average is **SACC**, not **WACC**.
  - *Method flow:* Padmini weighs each source by its **market value** share of total capital `V = D + P + E` (recalculating `V` whenever debt is repaid or issued). On Kudla (Market Debt ₹10 cr = 25%, Market Equity ₹30 cr = 75%, V = ₹40 cr): `WACC = 0.25 × 7.50% + 0.75 × 13.50% = 12.00%`. Contrast **WACC** (market-value weighted, corporate tax rate only — never personal investor tax) against **SACC** (`(Ke+Kp+Kd)/3`). Link back to Step 2: Kudla's ROIC (15%) > WACC (12%), so it creates **EVA = (15% − 12%) × ₹40 cr = +₹1.20 crore**.
  - *When this road leads you wrong:* Using book-value weights, applying `(1 − T)` to equity, or forgetting to shrink `V` after cash repays debt.
  - *Depth:* **Asked every cycle (25+ recalls, highest weight in C04)** — teach slowly with two checks.


- **Step 7 — Estimating Expected Growth Rates (`C2.1f11`, `C2.1f23`)**

  - *Link:* Now Akash has profit (₹6 cr) and discount rate (12%); he asks how fast Kudla's earnings can grow.
  - *Method flow:* Teach the 3 sources of growth (memory hook **H-A-F**: **H**istorical trend, **A**nalyst forecasts, **F**undamentals). Emphasise fundamentals: equity growth `g = b × ROE` (where retention `b = 1 − payout`) and firm growth `g = Reinvestment Rate × ROIC`.
  - *Quick Check 3:* If payout rises, retention `b` falls, so sustainable `g` falls (for fixed ROE).
  - *When this road leads you wrong:* Copying last year's lucky 30% growth spike without checking whether the firm is reinvesting enough to fund it.
  - *Depth:* **Asked occasionally (3 recalls across C04/C06)** — one clear worked line plus H-A-F hook.


- **Step 8 — Bridge to DCF: Cash Flow Identities (`C2.1f13`, `C2.1f14`, `C2.1f32`)**

  - *Link:* Padmini closes the prep sheet: "We have the rates; next class we turn ₹6 crore of NOPLAT into actual cash."
  - *Method flow:* Preview the three cash-flow identities: compact balance-sheet **FCF = NOPAT − Net Investment** (where Net Investment = Closing Operating IC − Opening Operating IC, tested in Lavanya case), **FCFF** (discounted at WACC), and **FCFE** (discounted at Ke).
  - *When this road leads you wrong:* Subtracting depreciation again when Net Investment already uses net fixed assets.
  - *Depth:* **Bridge step (3 recalls in C04; deep-dived in C05)** — one crisp worked card on compact FCF.

## 4. Confusions (5 Pairs)

1. **Market Return (`Rm`) vs Market Risk Premium (`Rm − Rf`)** — *One-line test:* If the stem says "risk premium" or "excess return", multiply by β directly; only subtract `Rf` if it says "total market return".
2. **Tax Shield on Debt vs Equity/Preference** — *One-line test:* Only debt interest is tax-deductible, so `(1 − T)` touches `Kd` alone — never `Ke` and never `Kp` (catches the wrong recalled key `Wd*Kd + We*Ke*(1-t)` in `C2.1-36`).
3. **Adjusted Taxes for Non-Operating Income (`+` vs `−`)** — *One-line test:* Non-operating income inflated the tax bill, so **subtract** `Non-Op Income × T` from Reported Tax Provision; **add** `Interest × T`.
4. **SACC vs WACC** — *One-line test:* SACC divides the sum of costs by the number of sources (ignores proportions); WACC multiplies each source by its market-value share of `V`.
5. **Invested Capital: Short-Term Debt vs Trade Payables** — *One-line test:* Deduct non-interest-bearing liabilities (creditors/payables) and cash; keep interest-bearing short-term debt **inside** Invested Capital.

## 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** DCF Valuation Inputs
  - **Operating Profit**
    - NOPAT = EBIT(1−T)
    - Add interest tax shield
    - Less non-op income tax
    - Adjust deferred tax change
  - **Capital & Return**
    - Debt + Equity − Cash
    - Keep short-term debt in
    - ROIC = NOPLAT ÷ IC
    - Value if ROIC > WACC
  - **Component Costs**
    - Kd uses current YTM
    - Tax shield on debt
    - Kp has no shield
    - Ke via CAPM/DDM
    - Retained earnings not free
  - **WACC & Growth**
    - Market-value weights only
    - Recalculate V after repayment
    - Corporate tax rate only
    - Growth: Historical, Analyst, Fundamental
    - g = Reinvestment × ROIC

## 6. Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 — Kudla Foods WACC, ROIC & EVA (Story Numbers)

- **Question:** Kudla Foods has EBIT ₹8 cr, tax 25%, Debt ₹10 cr (current YTM 10%), Cash ₹2 cr, Book Equity ₹32 cr, and Market Value of Equity ₹30 cr. With `Rf = 7.5%`, `β = 1.0`, and Equity Risk Premium `6.0%`, find NOPLAT, ROIC, WACC, and EVA.
- *(Pause)*
- **Calculator key presses:**
  1. NOPLAT: `8 × 0.75 = 6` (₹6.00 cr)
  2. Invested Capital: `10 + 32 − 2 = 40` (₹40.00 cr) → ROIC: `6 ÷ 40 × 100 = 15%`
  3. After-tax Kd: `10 × 0.75 = 7.5%`
  4. Ke (CAPM): `7.5 + 1 × 6 = 13.5%`
  5. Market weights (`V = 10 + 30 = 40`): Debt `10 ÷ 40 = 0.25`; Equity `30 ÷ 40 = 0.75`
  6. WACC: `0.25 × 7.5 = 1.875`; `0.75 × 13.5 = 10.125`; `1.875 + 10.125 = 12.00%`
  7. EVA: `(15 − 12) % × 40` → `3 ÷ 100 × 40 = ₹1.20 cr`
- **What it means for the price:** Because Kudla earns 15% on capital that costs 12%, it generates ₹1.20 crore of economic value above investor expectations — supporting a price above book value.
- **Second check:** Capital charge = `12% × 40 = ₹4.80 cr`; `NOPLAT − Capital Charge = 6.00 − 4.80 = +₹1.20 cr` (exact match).

### Sum 2 — Redeemable Debt & External Equity with Flotation Cost

- **Question:** A firm issues 5-year debentures (face value ₹100, 10% coupon, net proceeds ₹95, tax 30%) and fresh equity (`D1 = ₹6`, `P0 = ₹60`, flotation cost `f = 4%`, `g = 5%`). Find after-tax `Kd` and `Ke_new`.
- *(Pause)*
- **Calculator key presses:**
  1. `Kd` numerator: `10 × 0.70 = 7`; `(100 − 95) ÷ 5 = 1`; `7 + 1 = 8`
  2. `Kd` denominator: `(100 + 95) ÷ 2 = 97.5` → `8 ÷ 97.5 × 100 = 8.21%`
  3. `Ke_new`: net price `60 × 0.96 = 57.6`; `6 ÷ 57.6 = 0.104167`; `+ 0.05 = 0.154167` → **15.42%** (vs retained earnings `6 ÷ 60 + 0.05 = 15.00%`).
- **What it means for the price:** Flotation fees add 0.42% to external equity cost, raising WACC and lowering project NPV if funded by new shares.
- **Second check:** `Kd`: annualised discount `₹1` + after-tax interest `₹7` = `₹8` on average capital `₹97.5` (`8.21%`); `Ke_new` dividend yield `10.42%` > `10.00%` retained yield because of the 4% fee.

## 7. Case Study (5 Marks, Modern ABFM Style) & 5 Exam-Style Questions

### 5-Mark Case — Chitradurga Precision Castings Ltd (Chitradurga)

Analyst **Kavitha** and CFO **Sudhir** review Chitradurga Precision Castings Ltd for a bank term loan (all transactions lawful under the Companies Act, 2013). For FY 2025–26, the company reports Profit Before Tax of **₹64 crore**, Interest Expense of **₹10 crore**, Non-Operating Fixed-Deposit Interest Income of **₹4 crore**, and Reported Tax Provision of **₹20 crore** (marginal corporate tax rate **25%**; deferred tax change = 0). Operating Invested Capital opened at **₹200 crore** and closed at **₹220 crore**. Market value of Debt is **₹80 crore** (current YTM **10%**) and Market value of Equity is **₹240 crore** (`Rf = 7%`, `β = 1.25`, Equity Risk Premium = **6%**).

1. Compute EBIT and Adjusted Taxes on EBIT, and hence **NOPLAT** *(typed — no options)*.
   - **Ans:** EBIT = `64 + 10 − 4 = ₹70 cr`; Adjusted Taxes = `20 + (10 × 0.25) − (4 × 0.25) = 20 + 2.5 − 1.0 = ₹21.5 cr`; **NOPLAT = ₹48.5 crore**.
2. Compute **Net Investment** and compact **Free Cash Flow (FCF)** for the year.
   - **Ans:** Net Investment = `220 − 200 = ₹20 cr`; **FCF = 48.5 − 20 = ₹28.5 crore**.
3. Compute **ROIC** using average operating invested capital.
   - **Ans:** Average IC = `(200 + 220) ÷ 2 = ₹210 cr`; **ROIC = 48.5 ÷ 210 = 23.10%**.
4. Compute Cost of Equity (`Ke`) and after-tax **WACC**.
   - **Ans:** `Ke = 7% + 1.25 × 6% = 14.50%`; after-tax `Kd = 10% × 0.75 = 7.50%`; `V = 80 + 240 = ₹320 cr` (25% D, 75% E); **WACC = 0.25(7.50%) + 0.75(14.50%) = 1.875% + 10.875% = 12.75%**.
5. If Chitradurga immediately uses idle cash to repay ₹20 crore of debt (leaving Debt ₹60 cr, Equity ₹240 cr, same component costs), what happens to its new WACC?
   - **Ans:** New `V = 60 + 240 = ₹300 cr` (20% D, 80% E); New WACC = `0.20(7.50%) + 0.80(14.50%) = 1.50% + 11.60% = 13.10%` (rises by 35 bps because cheaper tax-shielded debt shrinks).

### 5 Past-Exam Style Questions (Untouched Points)

1. *(3-Statement True/False)* Consider: (1) Preference dividends carry a `(1 − T)` tax shield in WACC; (2) Personal income tax of bondholders is excluded from corporate WACC; (3) SACC ignores capital-structure weights. Which are correct? — **Ans: 2 and 3 only.**
2. *(Numerical — Country RADR Shift)* If India's risk-free rate is 7%, US risk-free rate is 4.5%, and a project's risk-adjusted return in India is 13%, what is its US risk-adjusted return assuming the same risk premium? — **Ans: 10.5%** (risk premium = 6%; `4.5% + 6% = 10.5%`).
3. *(Bottom-Up Beta)* An unlevered industry beta is `0.80`. A firm has `D/E = 0.50` and tax rate `25%`. Compute its levered beta. — **Ans: 1.10** (`0.80 × [1 + 0.75 × 0.50] = 0.80 × 1.375`).
4. *(Cost of Retained Earnings — Indian Convention)* If `Ke = 16%`, personal dividend tax `tp = 20%`, and brokerage `f = 0%`, what is `Kr`? — **Ans: 12.80%** (`16% × 0.80`).
5. *(Growth Sources)* Which three primary sources supply expected growth rates in valuation? — **Ans: Historical growth, analyst forecasts, and fundamentals (`b × ROE` or `Reinvestment Rate × ROIC`).**

## 8. Homework

- **Question:** Kudla Foods' operating profit after tax is ₹6 crore, depreciation is ₹2 crore, new machinery (CapEx) is ₹3 crore, and extra working capital is ₹1 crore — how much free cash actually stays in the firm for all lenders and owners, and how much stays for Rohini alone? *(Answered in C05's opening scene.)*

## Machine-Checkable Table (C04)

```
lesson,step,fids,qids
C04,1,C2.1f4 C2.1f18 C2.1f24 C2.1f28 C2.1f31,C1.5-12 C1.5-19 C1.6-2 C2.1-3 C2.1-7 C2.1-29 C2.1-30 C2.1-55 C2.1-57 C2.1-61 C2.1-68 C2.2-9
C04,2,C2.1f17 C2.1f30,C1.5-11 C1.5-14 C2.1-2 C2.1-12 C2.1-23 C2.1-27 C2.1-32 C2.1-56 C2.1-62 C2.1-69
C04,3,C2.1f16 C2.1f19 C2.1f20 C2.1f22 C2.1f26,C2.1-13 C2.1-14 C2.1-15 C2.1-20 C2.1-53 C2.4-15
C04,4,C2.1f2 C2.1f5 C2.1f6 C2.1f12,C2.1-9 C2.1-16 C2.1-65 C2.1-67
C04,5,C2.1f3 C2.1f8 C2.1f9 C2.1f10 C2.1f25 C2.1f33,C2.1-17
C04,6,C2.1f1 C2.1f15 C2.1f21 C2.1f27 C2.1f29,B3.9-155 C2.1-1 C2.1-4 C2.1-8 C2.1-10 C2.1-11 C2.1-19 C2.1-22 C2.1-25 C2.1-26 C2.1-28 C2.1-35 C2.1-36 C2.1-38 C2.1-48 C2.1-50 C2.1-51 C2.1-52 C2.1-59 C2.1-60 C2.1-66
C04,7,C2.1f11 C2.1f23,C4.2-2
C04,8,C2.1f13 C2.1f14 C2.1f32,C2.1-6 C2.1-63 C2.1-64
C04,SAME,C2.1f7,
C05,MOVE,,C2.1-54 C2.1-58
C04,CHECK,,C2.1-5
```

- **CHECK note (`C2.1-5`):** The proven answer writes `Adjusted Taxes = Income Tax Provision + Interest Tax Shield + Non-Operating Taxes` with a `+` sign, which conflicts with the exact sign rule in `C2.1f28` and `C2.1f31` (subtract tax on non-operating income; add tax shield on non-operating expense).
- *Count check:* 33 fids in `C04_facts.csv` = 33 fids in table; 61 qids in `C04_questions.csv` = 61 qids in table.

---

# Class C05: Cash to the Firm or Cash to the Owner — The DCF Models (C2.2, C2.3)

## 1. Goal & Opening

- **Goal:** Enable bank officers to compute FCFF, FCFE, Terminal Value, and multi-stage Enterprise/Equity DCF values — and know when to switch to APV, EVA, or Certainty Equivalents.
- **Opening (Story scene — Kudla Foods Limited):** Akash walks in with his C04 homework calculated on a notepad: "Padmini, Kudla's NOPLAT is ₹6 crore, depreciation adds back ₹2 crore of non-cash expense, new roaster CapEx takes ₹3 crore, and extra cashew stock takes ₹1 crore — so ₹4 crore is left for the whole firm. After ₹1 crore of interest less its 25% tax saving (₹0.75 crore), ₹3.25 crore is left for Rohini." Padmini smiles: "You just derived the two cash-flow streams of DCF. Now let's turn those cash flows into a full price for Kudla Foods — and make sure we never mismatch a firm cash flow with an owner's discount rate."

## 2. Steps & 3. Depth

*(Mini-checks inserted after Steps 2 and 4 to respect the 3-formula ceiling.)*

- **Step 1 — DCF vs Non-DCF and the Two Core DCF Roads (`C2.2f1`, `C2.2f9`)**

  - *Link:* Nazeer keeps quoting peer P/E ratios to push a quick price; Padmini explains why intrinsic DCF resists market bubbles and splits DCF into two roads.
  - *Method flow:* Padmini says: "Either value the whole factory first and subtract net debt, or value the owner's share directly." Road 1: **Enterprise/Firm DCF** = discount **FCFF at WACC** → Enterprise Value → add Cash, subtract Debt (i.e., subtract **Net Debt**) = Equity Value. Road 2: **Equity DCF** = discount **FCFE (or Dividends) at Ke** → Equity Value directly. Contrast DCF (intrinsic, sensitive to WACC and `g`) with Non-DCF (multiples/book value, faster but inherits sector mispricing).
  - *When this road leads you wrong:* Discounting FCFF at `Ke` or subtracting gross debt while forgetting to add back Kudla's ₹2 crore cash.
  - *Depth:* **Asked often (8 recalls across 2023–2026)** — teach slowly with a side-by-side table.


- **Step 2 — Free Cash Flow to the Firm: FCFF (`C2.3f1`, `C2.3f3`, `C2.3f5`, `C2.3f8`, `C2.3f13`)**

  - *Link:* Akash asks how to reach the same ₹4 crore FCFF if a borrower hands him only a Cash Flow Statement or Net Income instead of EBIT.
  - *Method flow:* Show all three equivalent paths: (a) from EBIT: `EBIT(1−T) + Dep − CapEx − ΔNon-cash NWC`; (b) from CFO: `CFO + Int(1−T) − CapEx` (explicitly flag the wrong recalled key `OCF − CapEx` in `C2.2-21` — it omits `Int(1−T)` for any levered firm!); (c) from Net Income: `NI + Dep + Int(1−T) − CapEx − ΔNWC`. Define **Non-cash NWC** = `(CA − Cash) − (CL − Short-Term Debt)`; an increase is a cash **outflow** (subtract!). Note **NOLs**: turnaround firms with accumulated losses pay 0% tax until cumulative EBIT exhausts the NOL balance.
  - *Quick Check 1 (after FCFF from EBIT, CFO, and Non-cash NWC):* Verify why `Int(1−T)` is NOT deducted inside FCFF (avoid double-counting the tax shield already inside WACC).
  - *When this road leads you wrong:* Adding an increase in working capital instead of subtracting it, or including cash/overdraft inside NWC.
  - *Depth:* **Asked every cycle (13+ recalls, incl. multiple 5-mark FCFF cases)** — teach slowly with worked Kudla & Gujarat-style numbers.


- **Step 3 — Free Cash Flow to Equity: FCFE & Stable-Leverage Shortcut (`C2.2f10`, `C2.3f4`, `C2.3f6`)**

  - *Link:* Now Akash shifts from the whole firm to Rohini's pocket alone: "How does bank borrowing change the owner's cash?"
  - *Method flow:* Padmini says: "Start from net profit, add back depreciation, pay for machines and working capital, and add any net new loan raised." Formula: `FCFE = NI + Dep − CapEx − ΔNWC + Net Borrowing` (or `FCFF − Int(1−T) + Net Borrowing`). Teach the **stable-leverage shortcut** when debt ratio `DR = D/(D+E)` stays constant: `FCFE = NI − (1−DR)(CapEx − Dep + ΔNWC)` (or per-share using EPS). Contrast **FCFE (potential dividends)** vs **DDM (actual dividends)**: FCFE exceeds DDM when a firm hoards cash or does buybacks.
  - *When this road leads you wrong:* Multiplying net reinvestment by `DR` instead of `(1 − DR)`, or forgetting `+ Net Borrowing`.
  - *Depth:* **Asked moderately (tested in 2026-06 FCFE Gordon sum `C2.2-25` & FCFF/FCFE comparisons)** — teach clearly with one worked EPS shortcut sum.


- **Step 4 — Terminal Value: Capturing Life Beyond the Forecast (`C2.3f2`, `C2.3f7`)**

  - *Link:* Kudla won't close after Year 2; Akash asks how Padmini values Years 3 to infinity without projecting 50 spreadsheets.
  - *Method flow:* Padmini says: "Once growth settles down to a steady pace, bundle every future year into one lump sum at the end of the forecast." Teach **Gordon Growth TV**: `TV_n = FCFF_(n+1) ÷ (WACC − g)` (requiring `g < WACC` and `g ≤` long-term nominal GDP growth) and **Exit Multiple TV**: `EBITDA_n × Exit EV/EBITDA`. Drill the two golden traps: (1) discount `TV_n` back by `(1 + WACC)^n`, **never** `(1 + WACC)^(n+1)`; (2) perpetual growth requires consistent reinvestment: `Reinvestment Rate = g ÷ ROIC` (you cannot grow at 5% forever with zero net CapEx).
  - *Quick Check 2 (after FCFE, Gordon TV, and `g/ROIC`):* Check why Terminal Value typically forms 60–80% of total DCF value (`C2.3-6`).
  - *When this road leads you wrong:* Plugging `g ≥ WACC` (negative/exploding value) or forgetting to grow `FCFF_n` by `(1 + g)` to get `FCFF_(n+1)`.
  - *Depth:* **Asked every cycle (15+ recalls, incl. Assertion-Reason & multi-mark TV cases)** — teach slowly with worked Kudla TV.


- **Step 5 — Multi-Stage & Irregular Cash-Flow DCF (`C2.3f9`, `C2.3f11`, `C2.3f12`, `C2.3f14`)**

  - *Link:* Suppose Nazeer expands Kudla Crisp into two new states for 2–3 fast years before settling into steady growth — one flat rate won't fit.
  - *Method flow:* Walk through **Two-Stage** (high growth → stable) and **Three-Stage** (high constant → linear taper → stable) DCF: discount each explicit cash flow individually, compute `TV_n`, discount `TV_n` by `(1 + r)^n`, sum to EV, then bridge `EV + Cash − Debt = Equity Value`. For **inconsistent / irregular cash flows**, never force a constant-growth formula — project and discount each period explicitly (or use scenario DCF / relative multiples). *(Note: H-Model linear-decline formula in `C2.3f14` is previewed here as the dividend shortcut and taught in full in C06.)*
  - *When this road leads you wrong:* Jumping abruptly from 25% growth to 4% without checking reinvestment, or forcing Gordon onto erratic project cash flows.
  - *Depth:* **Asked often (5+ case recalls, incl. 2026-12 multi-stage numerical)** — teach with a full 2-year Kudla DCF worked twice.


- **Step 6 — Three Alternative DCF Lenses: APV, EVA & Certainty Equivalents (`C2.2f3`, `C2.2f4`, `C2.2f5`, `C2.2f6`, `C2.2f7`, `C2.3f10`)**

  - *Link:* Akash asks: "What if Malnad buys Kudla with a heavy loan and pays it down every year, so the debt ratio keeps changing?" — Padmini says constant WACC breaks there, so switch to **APV**.
  - *Method flow:* Teach three compact lenses:
    1. **APV (Adjusted Present Value, Myers 1974):** `V_L = V_U + PV(Tax Shield) − PV(Distress Costs)`. Step 1 discounts FCFF at **unlevered `ru`** (never levered WACC); Step 2 adds PV of tax shield (`T × Debt` for perpetual debt at `Kd`); Step 3 deducts `Probability of Default × Bankruptcy Cost`.
    2. **EVA Valuation:** `Firm Value = Invested Capital + PV(Future EVAs at WACC)`, where `EVA = (ROIC − WACC) × IC` — gives the exact same firm value as FCFF DCF.
    3. **Certainty Equivalent (CE):** Replace risky cash flows with guaranteed equivalents and discount at **Rf** (never at WACC).
  - *When this road leads you wrong:* Using levered WACC in APV Step 1, adding Invested Capital to PV of FCFF (double counting), or discounting CE cash flows at WACC (double-penalising risk).
  - *Depth:* **Asked once/moderately (`C2.2-10` & conceptual traps)** — concise 3-card framework with crisp traps.

## 4. Confusions (5 Pairs)

1. **FCFF vs FCFE Discount Rate** — *One-line test:* Cash to the **Firm** (FCFF) uses the **Firm's** rate (WACC); cash to **Equity** (FCFE) uses **Equity's** rate (`Ke`).
2. **Increase in Working Capital (`+` vs `−`)** — *One-line test:* More money tied up in inventory/receivables is cash **leaving** your pocket — always **subtract** an increase in non-cash NWC.
3. **Discounting `TV_n` by `(1+r)^n` vs `(1+r)^(n+1)`** — *One-line test:* `TV_n = FCF_(n+1)/(r − g)` stands at the **end of Year `n`**, so discount it back **`n`** years, never `n + 1`.
4. **FCFF from CFO (`OCF + Int(1−T) − CapEx` vs `OCF − CapEx`)** — *One-line test:* CFO already deducted interest; to get pre-debt FCFF for a levered firm, you **must** add back `Int(1 − T)` (exposes the wrong printed key in `C2.2-21`).
5. **APV Step 1 (`ru` vs WACC) & CE (`Rf` vs WACC)** — *One-line test:* APV Step 1 pretends the firm is 100% equity (`ru`), and CE already removed risk in the numerator (`Rf`) — neither uses WACC.

## 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** DCF Valuation Models
  - **Two Core Roads**
    - FCFF discounted at WACC
    - EV + Cash − Debt
    - FCFE discounted at Ke
    - DCF resists market bubbles
  - **Cash Flow Formulas**
    - EBIT(1−T) + Dep − CapEx − ΔNWC
    - CFO + Int(1−T) − CapEx
    - Non-cash NWC excludes cash
    - FCFE adds net borrowing
    - Stable DR shortcut: (1−DR)
  - **Terminal & Multi-Stage**
    - TV_n = FCF_(n+1) ÷ (WACC−g)
    - Discount TV by (1+r)^n
    - Stable reinvestment = g ÷ ROIC
    - Irregular CFs discounted explicitly
  - **Alternative DCF Lenses**
    - APV for changing leverage
    - V_U + Tax Shield − Distress
    - EVA adds Invested Capital
    - CE discounts at Rf

## 6. Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 — Full 2-Stage Enterprise DCF of Kudla Foods (Story Numbers)

- **Question:** Kudla Foods has base `FCFF0 = ₹4.00 cr` (`EBIT 8 × 0.75 + Dep 2 − CapEx 3 − ΔNWC 1`). Suppose FCFF grows at **10%** for 2 years, then **5%** forever, at Kudla's **12.00% WACC** (from C04). With Debt ₹10 cr and Cash ₹2 cr, find Enterprise Value and Equity Value.
- *(Pause)*
- **Calculator key presses:**
  1. `FCFF1`: `4 × 1.10 = 4.40`; `FCFF2`: `4.40 × 1.10 = 4.84`
  2. `FCFF3`: `4.84 × 1.05 = 5.082`
  3. `TV2`: `5.082 ÷ (0.12 − 0.05)` → `5.082 ÷ 0.07 = ₹72.60 cr`
  4. PV of `FCFF1`: `4.40 ÷ 1.12 = 3.9286`
  5. Discount factor `(1.12)^2`: `1.12 × 1.12 = 1.2544`
  6. PV of `(FCFF2 + TV2)`: `(4.84 + 72.60) ÷ 1.2544` → `77.44 ÷ 1.2544 = 61.7347`
  7. **Enterprise Value:** `3.9286 + 61.7347 = ₹65.66 cr`
  8. **Equity Value:** `65.66 + 2.00 − 10.00 = ₹57.66 cr` (₹57.66 per share on 1 cr shares).
- **What it means for the price:** On a 10% two-year growth path, Kudla's shares are worth ₹57.66 each — giving Rohini a firm floor in talks with Nazeer.
- **Second check:** Separate PVs: `4.40/1.12 (3.93) + 4.84/1.2544 (3.86) + 72.60/1.2544 (57.88) = 65.67 cr` (rounding 0.01); TV is `57.88 ÷ 65.66 = 88%` of EV, showing why `g` and WACC matter most.

### Sum 2 — FCFE Stable-Leverage Shortcut

- **Question:** A firm has `EPS = ₹25`, `CapEx/share = ₹12`, `Dep/share = ₹8`, `ΔNWC/share = ₹4`, and target debt ratio `DR = 40%`. With `g = 5%` and `Ke = 13%`, find `FCFE0` and intrinsic share value.
- *(Pause)*
- **Calculator key presses:**
  1. Net reinvestment/share: `12 − 8 + 4 = ₹8`
  2. Equity share of reinvestment: `(1 − 0.40) × 8` → `0.60 × 8 = ₹4.80`
  3. `FCFE0`: `25 − 4.80 = ₹20.20`
  4. `FCFE1`: `20.20 × 1.05 = ₹21.21`
  5. `P0`: `21.21 ÷ (0.13 − 0.05)` → `21.21 ÷ 0.08 = ₹265.13`.
- **What it means for the price:** Debt funds 40% of net reinvestment (₹3.20), freeing ₹20.20 of potential dividend per share.
- **Second check:** General form: `25 + 8 − 12 − 4 + (0.40 × 8) = 17 + 3.20 = ₹20.20` (exact match).

## 7. Case Study (5 Marks, Modern ABFM Style) & 5 Exam-Style Questions

### 5-Mark Case — Belagavi Agro-Machinery Ltd (Belagavi)

Credit officer **Sandeep** reviews **Belagavi Agro-Machinery Ltd** with director **Harsha** for an expansion facility (lawful corporate borrowing under Companies Act, 2013). Base-year figures: EBIT = **₹120 crore**, tax rate = **25%**, Depreciation = **₹30 crore**, CapEx = **₹50 crore**, increase in non-cash NWC = **₹10 crore**, Debt = **₹100 crore**, Cash = **₹20 crore**, WACC = **12%**. FCFF is projected to grow at **10%** for Years 1 and 2, then **4%** perpetually.

1. Calculate base-year **FCFF0** *(typed — no options)*.
   - **Ans:** `120(1−0.25) + 30 − 50 − 10 = 90 + 30 − 50 − 10 = ₹60 crore`.
2. Project **FCFF1** and **FCFF2**.
   - **Ans:** `FCFF1 = 60 × 1.10 = ₹66 crore`; `FCFF2 = 66 × 1.10 = ₹72.60 crore`.
3. Calculate **Terminal Value at end of Year 2 (`TV2`)**.
   - **Ans:** `FCFF3 = 72.60 × 1.04 = ₹75.504 cr`; `TV2 = 75.504 ÷ (0.12 − 0.04) = 75.504 ÷ 0.08 = ₹943.80 crore`.
4. Calculate **Enterprise Value** and **Equity Value**.
   - **Ans:** `EV = 66/1.12 + (72.60 + 943.80)/1.2544 = 58.93 + 810.27 = ₹869.20 crore`; **Equity Value** = `869.20 + 20 − 100 = ₹789.20 crore`.
5. *(Assertion–Reason)* **A:** Belagavi's `TV2` is discounted by `(1.12)^2`, not `(1.12)^3`. **R:** Gordon Growth `FCFF3 ÷ (WACC − g)` already values all post-Year-2 cash flows as of the end of Year 2. — **Ans: Both A and R are true, and R correctly explains A.**

### 5 Past-Exam Style Questions (Untouched Points)

1. *(FCFF from CFO Trap)* A levered firm has CFO ₹80 cr, Interest ₹10 cr, Tax 30%, CapEx ₹25 cr. Compute FCFF. — **Ans: ₹62 cr** (`80 + 10(0.70) − 25`; wrong shortcut `80 − 25 = 55` omits `Int(1−T)`).
2. *(APV vs WACC)* Why is APV preferred over standard WACC in a leveraged buyout (LBO)? — **Ans: Because leverage changes rapidly each year, violating constant-WACC weights; APV values unlevered operations at `ru` and isolates tax shields and distress costs separately.**
3. *(EVA Identity)* A firm has Invested Capital ₹500 cr, ROIC 16%, WACC 12%. Compute annual EVA and state how EVA valuation reaches Firm Value. — **Ans: EVA = `(16% − 12%) × 500 = ₹20 cr`; Firm Value = Invested Capital + PV of future EVAs at WACC (equals FCFF DCF).**
4. *(Certainty Equivalent Trap)* What discount rate must be used to discount certainty-equivalent cash flows? — **Ans: The risk-free rate `Rf` (never WACC, which would double-penalise risk).**
5. *(Irregular Cash Flows)* A turnaround firm has erratic cash flows and large accumulated NOLs. How should an analyst value it? — **Ans: Project explicit cash flows year by year (keeping tax = 0% until cumulative EBIT exhausts NOLs) rather than forcing a constant-growth Gordon perpetuity.**

## 8. Homework

- **Question:** Suppose Nazeer offers to pay Rohini in listed shares of **Malnad Provisions Limited** instead of cash — how can Akash check whether Malnad's share price on the stock exchange is fair using only the dividends Malnad pays? *(Answered in C06's opening scene.)*

## Machine-Checkable Table (C05)

```
lesson,step,fids,qids
C05,1,C2.2f1 C2.2f9,C1.1-33 C2.1-43 C2.2-2 C2.2-3 C2.2-4 C2.2-5 C2.2-18 C2.2-22
C05,2,C2.3f1 C2.3f3 C2.3f5 C2.3f8 C2.3f13,C2.1-70 C2.2-1 C2.2-15 C2.2-20 C2.2-21 C2.2-29 C2.3-1 C2.3-3 C2.3-7 C2.3-12 C2.3-13 C2.3-20 C2.5-1
C05,3,C2.2f10 C2.3f4 C2.3f6,C2.2-25
C05,4,C2.3f2 C2.3f7,C1.5-17 C2.1-31 C2.1-41 C2.2-24 C2.2-27 C2.2-30 C2.2-31 C2.3-2 C2.3-4 C2.3-6 C2.3-8 C2.3-18 C2.3-19 C2.3-21 C2.4-45
C05,5,C2.3f9 C2.3f11 C2.3f12 C2.3f14,C1.5-18 C2.2-19 C2.3-5 C2.3-10 C2.3-14
C05,6,C2.2f3 C2.2f4 C2.2f5 C2.2f6 C2.2f7 C2.3f10,C2.2-10
C05,SAME,C2.2f2 C2.2f8,
C04,MOVE,,C2.2-23 C2.2-26 C2.2-28
C06,MOVE,,C2.3-11 C2.3-15 C2.3-16 C2.3-17
```

- *Count check:* 24 fids in `C05_facts.csv` = 24 fids in table; 50 qids in `C05_questions.csv` = 50 qids in table.
