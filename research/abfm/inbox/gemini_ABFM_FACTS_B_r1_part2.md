# ABFM_FACTS_B (r1) — Part 2 of 4: Formula Reference, Basic Calculator Methods & Worked Sums

> Companion files in this folder: `from_gemini_ABFM_FACTS_B_r1.md` (Master Index, Gaps & Points Table), `from_gemini_ABFM_FACTS_B_r1_part3.md` (Recalled Questions Rows 1–250), and `from_gemini_ABFM_FACTS_B_r1_part4.md` (Recalled Questions Rows 251–505).

## 1. Basic Exam Calculator Guide (`+  −  ×  ÷  %  √` ONLY)

The CAIIB exam on-screen/basic calculator has NO `x^y`, `ln`, or `IRR` keys. Use these exact keystrokes:

1. **Positive integer power \$(1 + r)^n\$ (compounding):**
   - Enter `1 + r` (e.g., `1.12`), press `×`, then press `=` `(n - 1)` times.
   - Example: \$(1.12)^4
ightarrow\$ `1.12 × = = =` gives `1.573519`.
2. **Present Value Factor \$PVF(r, n) =  rac{1}{(1+r)^n}\$ (discounting):**
   - Enter `1`, press `÷`, enter `1 + r` (e.g., `1.12`), then press `=` `n` times.
   - Example: \$1 / (1.12)^3
ightarrow\$ `1 ÷ 1.12 =` (`0.8929`), `=` (`0.7972`), `=` (`0.7118`).
   - **Annuity factor \$PVAF(r, n)\$:** Press `M+` after each `=` press, then press `MRC` at the end! Or compute \$[1 - 1/(1+r)^n] ÷ r\$.
3. **Finding IRR without an IRR key (Trial-and-Error + Linear Interpolation):**
   - Step 1: Compute average annual cash flow and approximate factor \$PVAF  pprox 	ext{Outlay} / 	ext{Avg CF}\$ to pick a starting trial rate \$r_1\$.
   - Step 2: Compute \$NPV_1\$ at \$r_1\$ (want \$NPV_1 > 0\$) and \$NPV_2\$ at a slightly higher rate \$r_2\$ (want \$NPV_2 < 0\$).
   - Step 3: Interpolate: \$	ext{IRR}  pprox r_1 +  rac{NPV_1}{NPV_1 - NPV_2} 	imes (r_2 - r_1)\$.
4. **\$n\$-th root \$(A)^{1/n}\$ (for MIRR or CAGR):**
   - For \$n = 2\$: press `√` once. For \$n = 4\$: press `√` twice.
   - For \$n = 3\$ or \$n = 5\$: use trial-and-error with \$(1+g)^n\$ via `× = = ...` (bracket \$g_1\$ and \$g_2\$ and interpolate).

## 2. Sub-Topic B3.9 — Investment Appraisal Methods (4 Distinct Worked Sums)

### Formula Block (B3.9)
- **NPV:** \$\text{NPV} = \sum_{t=1}^{n} \frac{CF_t}{(1+r)^t} - I_0\$ (unit: ₹; \$CF_t\$ = after-tax cash inflow in year \$t\$, \$r\$ = WACC/cost of capital, \$I_0\$ = initial outlay).
- **PI:** \$\text{PI} = \frac{\text{PV of Inflows}}{I_0} = 1 + \frac{\text{NPV}}{I_0}\$ (unit: ratio/times).
- **IRR:** Discount rate \$r\$ where \$\text{NPV} = 0\$ (unit: %).
- **Payback:** Years to recover \$I_0\$ from undiscounted inflows (unit: years). **Discounted Payback:** uses discounted inflows.
- **ARR:** \$\frac{\text{Average Annual PAT}}{\text{Average Investment}} \times 100\$, where \$\text{Average Investment} = \frac{I_0 + \text{Salvage}}{2}\$ (other book form uses \$I_0\$ in denominator; unit: %).
- **MIRR:** \$\left(\frac{\text{Terminal Value of Inflows compounded at WACC}}{\text{PV of Outflows discounted at finance rate}}\right)^{1/n} - 1\$ (unit: %).

### B3.9 Sum 1 — NPV & Profitability Index (Unequal Cash Flows)
**Problem:** Initial outlay \$I_0 = \text{₹}10,00,000\$; cash inflows for Years 1–4 are ₹3,20,000, ₹3,80,000, ₹4,20,000, and ₹3,50,000; WACC \$r = 12\%\$. Find NPV and PI.
- **Method 1 (Year-by-year PVF on basic calculator: `1 ÷ 1.12 = = = =`):**
  - Year 1: \$3,20,000 \times 0.892857 = \text{₹}285,714.29\$
  - Year 2: \$3,80,000 \times 0.797194 = \text{₹}302,933.67\$
  - Year 3: \$4,20,000 \times 0.711780 = \text{₹}298,947.70\$
  - Year 4: \$3,50,000 \times 0.635518 = \text{₹}222,431.33\$
  - Total PV of Inflows = ₹1,110,026.99.
  - **NPV** = ₹1,110,026.99 − ₹10,00,000 = **₹110,026.99** (> 0 \$\rightarrow\$ Accept).
  - **PI** = \$11,10,027.83 ÷ 10,00,000 =\$ **1.1100** (> 1 \$\rightarrow\$ Accept).
- **Method 2 (Cross-check via PI–NPV identity):** \$\text{PI} = 1 + (1,10,027.83 / 10,00,000) = 1.1100\$ (exact match!).

### B3.9 Sum 2 — IRR by Linear Interpolation (Basic Calculator Method)
**Problem:** Outlay = ₹5,00,000; equal annual cash inflow = ₹1,60,000 for 4 years. Find IRR.
- **Method 1 (Trial rates 10% and 12% + interpolation):**
  - Approximate \$PVAF = 5,00,000 / 1,60,000 = 3.125\$.
  - At \$r_1 = 10\%\$: \$PVAF(10\%, 4) = [1 - 1/(1.10)^4]/0.10 = 3.169865\$. \$NPV_1 = 1,60,000 \times 3.169865 - 5,00,000 = +\text{₹}7,178.47\$.
  - At \$r_2 = 12\%\$: \$PVAF(12\%, 4) = [1 - 1/(1.12)^4]/0.12 = 3.037349\$. \$NPV_2 = 1,60,000 \times 3.037349 - 5,00,000 = -\text{₹}14,024.10\$.
  - \$\text{IRR} = 10 + \frac{7,178.47}{7,178.47 - (-14,024.10)} \times (12 - 10) =\$ **10.68%**.
- **Method 2 (Exact root verification):** Exact IRR via bisection = **10.66%** (interpolation error < 0.03%).

### B3.9 Sum 3 — Payback Period vs Discounted Payback Period
**Problem:** Using Sum 1 data (\$I_0 = \text{₹}10,00,000\$, inflows ₹3.2L, ₹3.8L, ₹4.2L, ₹3.5L, \$r = 12\%\$), find Payback and Discounted Payback.
- **Method 1 (Cumulative cash flows):**
  - Undiscounted cumulative: Y1 = ₹3.2L, Y2 = ₹7.0L, Y3 = ₹11.2L. Shortfall after Y2 = ₹3.0L. **Payback** = \$2 + (3.0 / 4.2) =\$ **2.71 years** (2 years 8.6 months).
  - Discounted cumulative: Y1 = ₹2,85,714, Y2 = ₹5,88,648, Y3 = ₹8,87,596, Y4 = ₹11,10,028. Shortfall after Y3 = ₹1,12,404.45. **Discounted Payback** = \$3 + (1,12,404.45 / 2,22,432.28) =\$ **3.51 years**.
- **Method 2 (Sanity check):** Discounted Payback (3.51 yrs) is strictly greater than simple Payback (2.71 yrs) because discounting reduces every cash inflow.

### B3.9 Sum 4 — Accounting Rate of Return (ARR) & Modified IRR (MIRR)
**Problem A (ARR):** Initial cost ₹8,00,000, salvage ₹80,000, life 4 years, annual PAT = ₹90,000, ₹1,10,000, ₹1,30,000, ₹1,10,000.
- **Method 1 (Average Investment — standard Indian/IIBF):** Avg PAT = ₹110,000.00; Avg Inv = \$(8,00,000 + 80,000)/2 = \text{₹}440,000.00\$; **ARR** = \$(1,10,000 / 4,40,000) \times 100 =\$ **25.00%**.
- **Method 2 (Initial Investment variant):** \$\text{ARR} = (1,10,000 / 8,00,000) \times 100 =\$ **13.75%** (always check which denominator the MCQ options match).
**Problem B (MIRR):** Outlay ₹4,00,000; inflows ₹1,50,000 (Y1), ₹1,80,000 (Y2), ₹2,00,000 (Y3); WACC = 10%.
- **Method 1 (Terminal Value compounding):** \$TV = 1,50,000(1.10)^2 + 1,80,000(1.10) + 2,00,000 = 1,81,500 + 1,98,000 + 2,00,000 = \text{₹}579,500.00\$.
- **MIRR** = \$(5,79,500 / 4,00,000)^{1/3} - 1 = (1.44875)^{1/3} - 1 =\$ **13.15%**.
- **Method 2 (Basic calculator check):** Test `1.1315 × = =` \$= 1.44865 \approx 1.44875 \rightarrow\$ **13.15%** verified!

## 3. Sub-Topic B2.1 — Financial Leverage (4 Distinct Worked Sums)

### Formula Block (B2.1 & B2.2)
- **ICR** = \$\frac{\text{EBIT}}{\text{Interest}}\$ (unit: times).
- **ROE with Leverage:** \$\text{ROE} = \left[\text{ROA} + (\text{ROA} - K_d)\frac{D}{E}\right](1 - t)\$ (unit: %).
- **EBIT–EPS Indifference Point:** \$\frac{(\text{EBIT} - I_1)(1-t) - PD_1}{N_1} = \frac{(\text{EBIT} - I_2)(1-t) - PD_2}{N_2}\$ (unit: ₹).
- **Financial Break-Even Point (FBEP):** \$I + \frac{PD}{1-t}\$ (unit: ₹).
- **DFL:** \$\frac{\text{EBIT}}{\text{EBIT} - I - \frac{PD}{1-t}} = \frac{\%\Delta \text{EPS}}{\%\Delta \text{EBIT}}\$ (unit: times).

### B2.1 Sum 1 — Interest Coverage Ratio (ICR) from Sales Data
**Problem:** Sales = ₹30,00,000; Variable Cost = 45% of sales; Fixed Cost = ₹8,50,000; Debt = ₹10,00,000 @ 10% p.a. Find ICR.
- **Method 1 (Direct Income Statement):** Contribution = \$30,00,000 \times (1 - 0.45) = \text{₹}16,50,000\$; EBIT = \$16,50,000 - 8,50,000 = \text{₹}8,00,000\$; Interest = \$10,00,000 \times 10\% = \text{₹}1,00,000\$; **ICR** = \$8,00,000 / 1,00,000 =\$ **8.00 times**.
- **Method 2 (Via DFL):** \$\text{DFL} = 8L / 7L = 1.1429\$; \$\text{ICR} = \frac{\text{DFL}}{\text{DFL} - 1} = \frac{1.1429}{0.1429} =\$ **8.00 times**.

### B2.1 Sum 2 — Trading on Equity (ROE Magnification)
**Problem:** Total capital = ₹20,00,000; EBIT = ₹4,00,000 (ROA = 20%); Tax = 30%. Compare Plan A (100% Equity) vs Plan B (₹10L Equity + ₹10L Debt @ 10%).
- **Method 1 (Income Statement):**
  - Plan A: PAT = \$4,00,000 \times 0.70 = \text{₹}2,80,000 \rightarrow \text{ROE}_A = 2.8L / 20L =\$ **14.00%**.
  - Plan B: EBT = \$4,00,000 - 1,00,000 = \text{₹}3,00,000\$; PAT = ₹2,10,000 \$\rightarrow \text{ROE}_B = 2.1L / 10L =\$ **21.00%** (favourable leverage since ROA 20% > \$K_d\$ 10%).
- **Method 2 (Leverage Identity):** \$\text{ROE}_B = [20\% + (20\% - 10\%) \times 1] \times (1 - 0.30) = 30\% \times 0.70 =\$ **21.00%**.

### B2.1 Sum 3 — EBIT–EPS Indifference Point
**Problem:** Plan A has 1,00,000 shares (zero debt); Plan B has 60,000 shares + ₹8,00,000 debt @ 10% (Interest = ₹80,000); Tax = 30%. Find indifference EBIT.
- **Method 1 (Equating EPS):** \$\frac{\text{EBIT}(0.7)}{1,00,000} = \frac{(\text{EBIT} - 80,000)(0.7)}{60,000} \Rightarrow 0.6\,\text{EBIT} = \text{EBIT} - 80,000 \Rightarrow \text{EBIT} =\$ **₹200,000**.
- **Method 2 (Verification at EBIT = ₹2,00,000):** \$\text{EPS}_A = (2,00,000 \times 0.7)/1,00,000 = \text{₹}1.40\$; \$\text{EPS}_B = (1,20,000 \times 0.7)/60,000 = \text{₹}1.40\$ (identical!).

### B2.1 Sum 4 — Financial Break-Even Point (with Preference Dividend)
**Problem:** Interest = ₹1,20,000; Preference Dividend = ₹56,000; Corporate Tax = 30%. Find Financial Break-Even EBIT.
- **Method 1 (Formula):** \$\text{FBEP} = 1,20,000 + \frac{56,000}{1 - 0.30} = 1,20,000 + 80,000 =\$ **₹200,000**.
- **Method 2 (Check EPS = 0):** At EBIT = ₹2,00,000: EBT = ₹80,000; Tax (30%) = ₹24,000; PAT = ₹56,000; After Pref Div ₹56,000 \$\rightarrow\$ Earnings for Equity = **₹0**!

## 4. Sub-Topic B2.5 — Combined / Total Leverage (4 Distinct Worked Sums)

### Formula Block (B2.3, B2.4 & B2.5)
- **DOL** = \$\frac{\text{Contribution}}{\text{EBIT}} = \frac{\%\Delta \text{EBIT}}{\%\Delta \text{Sales}} = \frac{1}{\text{Margin of Safety Ratio}}\$.
- **DCL** = \$\text{DOL} \times \text{DFL} = \frac{\text{Contribution}}{\text{EBIT} - I - \frac{PD}{1-t}} = \frac{\%\Delta \text{EPS}}{\%\Delta \text{Sales}}\$.

### B2.5 Sum 1 — DOL, DFL & DCL from Full Income Statement
**Problem:** Sales ₹40L, Variable Cost ₹24L, Fixed Cost ₹8L, Interest ₹2L. Find DOL, DFL, DCL.
- **Method 1 (Step-by-step):** Contribution = ₹16L; EBIT = ₹8L; EBT = ₹6L. \$\text{DOL} = 16/8 =\$ **2.00**; \$\text{DFL} = 8/6 =\$ **1.33**; \$\text{DCL} = 2.00 \times 1.3333 =\$ **2.67**.
- **Method 2 (Direct DCL ratio):** \$\text{DCL} = \text{Contribution} / \text{EBT} = 16L / 6L =\$ **2.67** (exact match!).

### B2.5 Sum 2 — Percentage Change in EPS from Sales Change
**Problem:** DOL = 2.5, DFL = 1.8. If Sales increase by 12%, find % change in EPS.
- **Method 1 (Via DCL):** \$\text{DCL} = 2.5 \times 1.8 = 4.50\$; \$\%\Delta \text{EPS} = 4.50 \times 12\% =\$ **54.0%**.
- **Method 2 (Two-stage chain):** \$\%\Delta \text{EBIT} = 2.5 \times 12\% = 30\%\$; \$\%\Delta \text{EPS} = 1.8 \times 30\% =\$ **54.0%**.

### B2.5 Sum 3 — DCL with Preference Dividend & Tax
**Problem:** Contribution ₹20L, Fixed Cost ₹8L, Interest ₹2L, Preference Dividend ₹1.4L, Tax 30%. Find DOL, DFL, DCL.
- **Method 1 (Adjusted EBT):** EBIT = ₹12L; Grossed-up Pref Div = \$1.4L / 0.70 = \text{₹}2L\$; Adjusted EBT = \$12L - 2L - 2L = \text{₹}8L\$. \$\text{DOL} = 20/12 = 1.67\$; \$\text{DFL} = 12/8 = 1.50\$; \$\text{DCL} = 1.6667 \times 1.50 =\$ **2.50**.
- **Method 2 (Direct ratio):** \$\text{DCL} = 20L / 8L =\$ **2.50**.

### B2.5 Sum 4 — Reverse Problem (Finding Sales & Fixed Cost from DOL, DFL & Interest)
**Problem:** DOL = 2.0, DFL = 1.5, Interest = ₹1,00,000, Variable Cost = 60% of Sales. Find EBIT, Fixed Cost, and Sales.
- **Method 1 (Back-solve from DFL):** \$1.5 = \text{EBIT} / (\text{EBIT} - 1,00,000) \Rightarrow \text{EBIT} = \text{₹}300,000\$; Contribution = \$2.0 \times 3,00,000 = \text{₹}600,000\$; Fixed Cost = ₹3,00,000; P/V = 40% \$\Rightarrow\$ **Sales** = \$6,00,000 / 0.40 =\$ **₹1,500,000**.
- **Method 2 (Forward check):** Sales ₹15L − VC ₹9L = Contrib ₹6L − FC ₹3L = EBIT ₹3L − Int ₹1L = EBT ₹2L \$\rightarrow\$ DOL = 6/3 = 2.0, DFL = 3/2 = 1.5, DCL = 6/2 = 3.0!

## 5. Sub-Topic B6.1 — Cost-Volume-Profit (CVP) Analysis (4 Distinct Worked Sums)

### Formula Block (B6.1)
- **Contribution** = \$S - V\$; **P/V Ratio** = \$\frac{C}{S} = 1 - \frac{V}{S} = \frac{\Delta \text{Profit}}{\Delta \text{Sales}}\$.
- **BEP (units)** = \$\frac{FC}{SP - VC_u}\$; **BEP (₹)** = \$\frac{FC}{\text{P/V Ratio}}\$.
- **Margin of Safety (MOS)** = \$\text{Actual Sales} - \text{BEP Sales} = \frac{\text{Profit}}{\text{P/V Ratio}}\$.
- **Target Profit Sales (₹)** = \$\frac{FC + \text{Target PBT}}{\text{P/V Ratio}}\$ (where \$\text{Target PBT} = \frac{\text{Target PAT}}{1 - t}\$).

### B6.1 Sum 1 — Basic CVP, BEP & Margin of Safety
**Problem:** Selling price = ₹50/unit, Variable Cost = ₹30/unit, Fixed Cost = ₹4,00,000, Actual Sales = 30,000 units (₹15,00,000). Find P/V Ratio, BEP, Profit, and MOS.
- **Method 1 (Per-unit & Total):** CM/unit = ₹20; **P/V** = \$20/50 =\$ **40%**. **BEP (units)** = \$4,00,000 / 20 =\$ **20,000 units**; **BEP (₹)** = \$4,00,000 / 0.40 =\$ **₹1,000,000**. Profit = \$(30,000 \times 20) - 4,00,000 =\$ **₹200,000**. **MOS** = \$15,00,000 - 10,00,000 =\$ **₹500,000** (33.33%).
- **Method 2 (Profit/PV cross-check):** \$\text{MOS} = \text{Profit} / \text{P/V} = 2,00,000 / 0.40 =\$ **₹500,000** (exact match!).

### B6.1 Sum 2 — Two-Period P/V Ratio & Fixed Cost
**Problem:** Year 1 Sales = ₹10,00,000 (Profit ₹1,00,000); Year 2 Sales = ₹14,00,000 (Profit ₹2,20,000). Find P/V Ratio, Fixed Cost, and BEP.
- **Method 1 (Delta formula):** **P/V** = \$(2,20,000 - 1,00,000) / (14,00,000 - 10,00,000) = 1,20,000 / 4,00,000 =\$ **30.0%**. **FC** (using Y1) = \$(10,00,000 \times 0.30) - 1,00,000 =\$ **₹200,000**. **BEP** = \$2,00,000 / 0.30 =\$ **₹6,66,666.67**.
- **Method 2 (Check with Y2):** \$\text{FC} = (14,00,000 \times 0.30) - 2,20,000 = 4,20,000 - 2,20,000 =\$ **₹200,000** (exact match!).

### B6.1 Sum 3 — After-Tax Target Profit Sales
**Problem:** Fixed Cost = ₹5,00,000; P/V Ratio = 40%; Tax rate = 30%. What sales are needed to earn an **after-tax** profit (PAT) of ₹2,10,000?
- **Method 1 (Gross-up PAT):** Required PBT = \$2,10,000 / (1 - 0.30) = \text{₹}300,000\$. **Required Sales** = \$(5,00,000 + 3,00,000) / 0.40 =\$ **₹2,000,000**.
- **Method 2 (Income statement proof):** Sales ₹20L \$\times\$ 40% = Contrib ₹8L − FC ₹5L = PBT ₹3L − Tax (30%) ₹0.9L = **PAT ₹2,10,000**!

### B6.1 Sum 4 — Multi-Product Composite Break-Even Point
**Problem:** Product X (P/V 40%, 60% of sales mix) and Product Y (P/V 30%, 40% of sales mix); total Fixed Cost = ₹7,20,000. Find Composite BEP.
- **Method 1 (Weighted-Average P/V):** \$\text{WA P/V} = (0.60 \times 40\%) + (0.40 \times 30\%) = 24\% + 12\% =\$ **36.0%**. **Composite BEP** = \$7,20,000 / 0.36 =\$ **₹2,000,000** (X: ₹12L, Y: ₹8L).
- **Method 2 (Verify zero profit):** Contrib from X (\$12L \times 40\% = 4.8L\$) + Contrib from Y (\$8L \times 30\% = 2.4L\$) = ₹7.2L = Fixed Cost \$\rightarrow\$ Profit = **₹0**!

## 6. Sub-Topic B4.2 — Foreign & Home Currency Cash Flows & Parity (4 Distinct Worked Sums)

### Formula Block (B4.2, B4.3 & B4.7)
- **Interest Rate Parity (IRP):** \$F_t = S_0 \times \left(\frac{1 + r_h}{1 + r_f}\right)^t\$ (direct quote: home currency per 1 foreign unit).
- **Purchasing Power Parity (PPP):** \$E(S_t) = S_0 \times \left(\frac{1 + i_h}{1 + i_f}\right)^t\$.
- **International Fisher Effect (Foreign Discount Rate):** \$(1 + r_f) = (1 + r_h)\frac{1 + i_f}{1 + i_h}\$.
- **Home-Currency Return on Foreign Asset:** \$R_h = (1 + R_f)(1 + e) - 1 = R_f + e + R_f e\$.

### B4.2 Sum 1 — 2-Year Forward Exchange Rate via IRP
**Problem:** Spot USD/INR \$S_0 = \text{₹}84\$; India risk-free rate \$r_h = 8\%\$; US risk-free rate \$r_f = 4\%\$. Find 2-year forward rate \$F_2\$.
- **Method 1 (Direct IRP on basic calculator):** `1.08 ÷ 1.04 =` (`1.038462`), `× =` (`1.078402`), `× 84 =` **₹90.59/USD**.
- **Method 2 (Year-by-year compounding):** \$F_1 = 84 \times (1.08/1.04) = \text{₹}87.2308\$; \$F_2 = 87.2308 \times (1.08/1.04) =\$ **₹90.59/USD** (INR trades at a forward discount because India's interest rate is higher).

### B4.2 Sum 2 — Home Currency Approach vs Foreign Currency Approach Equivalence
**Problem:** US project needs USD 1,00,000 today (\$S_0 = \text{₹}80/\text{USD}\$) and pays USD 1,15,500 at Year 1. \$r_\text{IN} = 10\%\$, \$r_\text{US} = 5\%\$. Compute Indian-parent NPV both ways.
- **Method 1 (Home Currency Approach):** \$F_1 = 80 \times (1.10/1.05) = \text{₹}83.8095/\text{USD}\$. Year-1 INR inflow = \$1,15,500 \times 83.8095 = \text{₹}96,80,000\$. Discount at 10%: \$PV = 96,80,000 / 1.10 = \text{₹}88,00,000\$. **NPV** = \$88,00,000 - 80,00,000 =\$ **₹800,000**.
- **Method 2 (Foreign Currency Approach):** \$NPV_\text{USD} = (1,15,500 / 1.05) - 1,00,000 = 1,10,000 - 1,00,000 = \text{USD }10,000\$. Convert at Spot \$S_0 = 80\$: **NPV** = \$10,000 \times 80 =\$ **₹800,000** (identical!).

### B4.2 Sum 3 — 3-Year Expected Spot Rate via PPP
**Problem:** Spot EUR/INR = ₹90; India expected inflation = 6% p.a.; Eurozone expected inflation = 2% p.a. Find expected spot rate after 3 years.
- **Method 1 (Basic calculator):** `1.06 ÷ 1.02 =` (`1.039216`), `× = =` (`1.122320`), `× 90 =` **₹101.01/EUR**.
- **Method 2 (Approximation check):** Annual INR depreciation \$\approx 6\% - 2\% = 4\% \rightarrow 90 \times (1.04)^3 = \text{₹}101.24\$ (exact PPP = ₹101.01).

### B4.2 Sum 4 — Total Home-Currency Return on Foreign Asset
**Problem:** An Indian investor buys a US stock at \$100 (spot ₹82) and sells a year later at \$112 (spot ₹85.28). Find INR return.
- **Method 1 (Multiplicative formula):** Local return \$R_f = 12\%\$; FX return \$e = (85.28 - 82)/82 = 4\%\$. **\$R_h\$** = \$(1.12)(1.04) - 1 = 0.12 + 0.04 + 0.0048 =\$ **16.48%**.
- **Method 2 (Direct INR cash flows):** Invested ₹8,200; Received \$112 \times 85.28 = \text{₹}9,551.36\$; Return = \$(9,551.36 - 8,200) / 8,200 =\$ **16.48%**.

## 7. Sub-Topic B6.3 — Activity-Based Costing (ABC) (4 Distinct Worked Sums)

### Formula Block (B6.3)
- **Activity Cost Driver Rate** = \$\frac{\text{Total Activity Cost Pool}}{\text{Total Cost Driver Volume}}\$ (unit: ₹ per driver unit).
- **Overhead Allocated to Product** = \$\sum (\text{Activity Rate}_j \times \text{Driver Units Consumed by Product}_j)\$ (unit: ₹).

### B6.3 Sum 1 — Multi-Pool Activity Rates & Unit Overhead
**Problem:** Machine Setup pool = ₹3,00,000 (150 setups total); Quality Inspection pool = ₹2,40,000 (600 inspections total). Product A uses 40 setups and 150 inspections to make 1,000 units. Find ABC overhead per unit.
- **Method 1 (Pool-by-pool):** Setup rate = ₹2,000/setup; Inspection rate = ₹400/inspection. Total OH for A = \$(40 \times 2,000) + (150 \times 400) = 80,000 + 60,000 =\$ **₹140,000** \$\rightarrow\$ **₹140.00/unit**.
- **Method 2 (Proportional share check):** A consumes \$40/150 = 26.67\%\$ of setups (\$₹80,000\$) and \$150/600 = 25\%\$ of inspections (\$₹60,000\$) = **₹140,000**.

### B6.3 Sum 2 — Traditional Volume Costing vs ABC Cross-Subsidisation
**Problem:** Using Sum 1 total OH (₹5,40,000), suppose traditional costing allocates OH by 10,000 total machine hours, of which high-volume Product A uses 6,000 hours. Quantify the cost distortion.
- **Method 1 (Rate comparison):** Traditional rate = \$5,40,000 / 10,000 = \text{₹}54/\text{hr}\$ \$\rightarrow\$ Traditional OH for A = \$6,000 \times 54 = \text{₹}324,000\$ vs ABC OH ₹1,40,000. Product A was **overcosted by ₹184,000** (₹184/unit).
- **Method 2 (Percentage share):** Traditional assigns 60% of all OH to A (\$₹3.24L\$), whereas ABC assigns only \$1.4L / 5.4L = 25.93\%\$ — revealing severe cross-subsidisation of complex low-volume products.

### B6.3 Sum 3 — ABC in a Bank Branch (Service Sector)
**Problem:** A bank branch has Teller Transactions pool ₹6,00,000 (60,000 txns) and Loan Processing pool ₹9,00,000 (300 loans). Retail Banking uses 45,000 txns and 120 loans. Find Retail segment ABC cost.
- **Method 1 (Driver rates):** Teller rate = ₹10/txn; Loan rate = ₹3,000/loan. Retail cost = \$(45,000 \times 10) + (120 \times 3,000) = 4,50,000 + 3,60,000 =\$ **₹810,000**.
- **Method 2 (Residual check):** Corporate segment takes remaining 15,000 txns (₹1.5L) + 180 loans (₹5.4L) = ₹6,90,000; Total = \$8.1L + 6.9L = \text{₹}15,00,000\$ (matches total pools!).

### B6.3 Sum 4 — Full Unit Cost & Product Profitability under ABC
**Problem:** For Product A in Sum 1, Direct Material = ₹80/unit, Direct Labour = ₹45/unit, Selling Price = ₹320/unit. Compute full ABC unit cost and gross margin.
- **Method 1 (Per-unit build-up):** Unit Cost = \$80 + 45 + 140 =\$ **₹265.00/unit**; Gross Margin = \$320 - 265 =\$ **₹55/unit** (17.19%).
- **Method 2 (Total batch check for 1,000 units):** Revenue ₹3,20,000 − (DM ₹80,000 + DL ₹45,000 + ABC OH ₹1,40,000 = ₹2,65,000) = **₹55,000 total margin** (₹55/unit).

## 8. Other Key Module B Formulas — Worked Sums (B4.8, B4.9, B5.4, B5.9, B6.2)

### B4.8 — CAPM Expected Return
- **Formula:** \$E(R_i) = R_f + \beta_i (R_m - R_f)\$.
- **Worked Sum:** \$R_f = 6.5\%\$, \$R_m = 14.5\%\$ (so MRP \$= 8.0\%\$), \$\beta = 1.25\$.
  - Method 1: \$6.5 + 1.25 \times (14.5 - 6.5) = 6.5 + 10.0 =\$ **16.50%**.
  - Method 2 (Weighted average form): \$(1 - \beta)R_f + \beta R_m = (-0.25)(6.5) + (1.25)(14.5) = -1.625 + 18.125 =\$ **16.50%**.

### B4.9 — Arbitrage Pricing Theory (APT)
- **Formula:** \$E(R_i) = R_f + \beta_1 RP_1 + \beta_2 RP_2 + \dots\$
- **Worked Sum:** \$R_f = 6\%\$, GDP beta = 1.2 (RP = 4%), Inflation beta = 0.8 (RP = 2.5%).
  - Method 1: \$6.0 + (1.2 \times 4.0) + (0.8 \times 2.5) = 6.0 + 4.8 + 2.0 =\$ **12.80%**.
  - Method 2 (Factor-by-factor premium sum): Total risk premium = \$4.8\% + 2.0\% = 6.8\%\$; add \$R_f = 6\% \rightarrow\$ **12.80%**.

### B5.4 — Hillier Model Standard Deviation of NPV
- **Formulas:** Independent cash flows: \$\sigma_{NPV} = \sqrt{\sum \frac{\sigma_t^2}{(1+r_f)^{2t}}}\$; Perfectly correlated: \$\sigma_{NPV} = \sum \frac{\sigma_t}{(1+r_f)^t}\$.
- **Worked Sum:** \$\sigma_1 = \text{₹}20,000\$, \$\sigma_2 = \text{₹}30,000\$, \$r_f = 10\%\$.
  - Independent: \$\sqrt{400M/1.21 + 900M/1.4641} = \sqrt{330.58M + 614.71M} =\$ **₹30,745.58** (use `√` key!).
  - Perfectly correlated: \$20,000/1.10 + 30,000/1.21 = 18,181.82 + 24,793.39 =\$ **₹42,975.21** (strictly larger!).

### B5.9 — Certainty Equivalent (CE) vs Risk-Adjusted Discount Rate (RADR)
- **Worked Sum:** Outlay = ₹2,00,000; Y1 CF = ₹1,50,000 (\$\alpha_1 = 0.80\$), Y2 CF = ₹1,80,000 (\$\alpha_2 = 0.70\$); \$R_f = 6\%\$, \$\text{RADR} = 14\%\$.
  - **CE Method (discount at \$R_f = 6\%\$):** \$NPV_{CE} = \frac{1,20,000}{1.06} + \frac{1,26,000}{1.1236} - 2,00,000 = 1,13,207.55 + 1,12,139.55 - 2,00,000 =\$ **₹25,347.10**.
  - **RADR Method (discount at \$14\%\$):** \$NPV_{RADR} = \frac{1,50,000}{1.14} + \frac{1,80,000}{1.2996} - 2,00,000 = 1,31,578.95 + 1,38,504.16 - 2,00,000 =\$ **₹70,083.10**.
  - Both positive \$\rightarrow\$ Accept; never mix \$\alpha_t\$ with RADR!

### B6.2 — Relevant Cost (Special Order Decision)
- **Problem:** Normal selling price ₹100; Variable Cost ₹62; Allocated Fixed Overhead ₹20 (total absorption cost ₹82). Idle capacity exists. Export buyer offers ₹74/unit for 5,000 units with ₹15,000 extra packaging cost.
  - **Method 1 (Incremental Analysis):** Incremental Revenue = \$5,000 \times 74 = \text{₹}3,70,000\$; Incremental Cost = \$(5,000 \times 62) + 15,000 = \text{₹}3,25,000\$; **Net Incremental Profit = +₹45,000 \$\rightarrow\$ ACCEPT** (ignore ₹20 unavoidable fixed overhead!).
  - **Method 2 (Per-unit check):** Incremental CM/unit = \$74 - 62 = \text{₹}12\$; Extra fixed cost/unit = \$15,000 / 5,000 = \text{₹}3\$; Net gain = **₹9/unit** \$\times 5,000 =\$ **+₹45,000**.
