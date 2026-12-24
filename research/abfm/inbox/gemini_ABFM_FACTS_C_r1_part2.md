# ABFM_FACTS_C r1 — Valuation Models & Worked Sums with Basic-Calculator Verification (Part 2 of 3)

Continuation of `from_gemini_ABFM_FACTS_C_r1.md`. Every valuation model in ABFM Module C is presented below with its **exact formula**, **inputs**, **when it fails**, **alternate textbook form**, and a **fresh worked sum solved step-by-step plus a second basic-calculator (`+ − × ÷ % √`) verification**. The five highest-frequency sub-topics (**`C2.1`, `C2.4`, `C3.2`, `C3.3`, `C5.1`**) each include **four distinct sum or case types**.

---

## 1. Asset & Market-Claim Models (`C1.2`, `C1.3`, `C1.4`)

### 1.1 Adjusted Book Value Approach (`C1.2`)

- **Formula**: \$\text{Adjusted Equity Value} = \sum \text{Fair Value of Assets} - \sum \text{Fair Value of Liabilities}\$
- **Inputs**: Balance-sheet carrying values, fair/replacement revaluations, unrecorded/contingent liabilities.
- **When it fails**: Asset-light service, software, or high-growth firms whose main value resides in brand, customer base, and future growth.
- **Other form**: Liquidation Value (fire-sale realization minus settlement costs) vs Replacement Cost (cost to rebuild assets today).
- **Worked Sum**: Book Assets = Rs 420 cr; Land is undervalued by Rs 65 cr; Inventory is obsolete by Rs 15 cr; Book Liabilities = Rs 190 cr; unrecorded warranty liability = Rs 10 cr.
  - **Method 1 (Formula)**: Adjusted Assets = \$420 + 65 - 15 = \text{Rs } 470\text{ cr}\$. Adjusted Liabilities = \$190 + 10 = \text{Rs } 200\text{ cr}\$. Adjusted Equity = \$470 - 200 = \mathbf{\text{Rs } 270\text{ cr}}\$.
  - **Method 2 (Basic Calculator Check from Book Net Worth)**: Book Net Worth = `420 − 190 = 230`. Net adjustment = `+ 65 − 15 − 10 = +40`. `230 + 40 = 270 cr`. Matches.

### 1.2 Stock and Debt Approach (`C1.3` / `C3.6`)

- **Formula**: \$\text{Firm Value} = \text{Market Value of Equity} + \text{Market Value of Debt} + \text{Market Value of Preference Shares}\$
- **Inputs**: Number of shares, current market price per share, market value of all debt and preference securities.
- **When it fails**: Unlisted companies, illiquid bonds without active quotes, or distressed markets with panic pricing.
- **Other form**: Also called the **Investor Claim Approach**; subtracting Cash gives Enterprise Value.
- **Worked Sum**: A listed company has 2 crore equity shares trading at Rs 145 each, traded debentures with market value Rs 115 cr, and preference shares with market value Rs 25 cr.
  - **Method 1 (Formula)**: Equity = \$2 \times 145 = \text{Rs } 290\text{ cr}\$. Firm Value = \$290 + 115 + 25 = \mathbf{\text{Rs } 430\text{ cr}}\$.
  - **Method 2 (Basic Calculator Check)**: Key `2 × 145 = 290`; `290 + 115 = 405`; `405 + 25 = 430 cr`. Matches.

---

## 2. High-Frequency Topic 1: Estimating DCF Inputs (`C2.1` — 4 Sum Types)

### 2.1 Sum Type A — Full WACC with Tax Shield

- **Formula**: \$\text{WACC} = W_e K_e + W_p K_p + W_d K_d (1 - T)\$
- **Inputs**: Market weights (\$W_e, W_p, W_d\$), Cost of Equity (\$K_e\$), Cost of Preference (\$K_p\$), Pre-tax Cost of Debt (\$K_d\$), Marginal Tax Rate (\$T\$).
- **When it fails**: Changing capital structure (use APV instead) or tax-loss firms where interest shield cannot be used immediately.
- **Other form**: \$\text{WACC} = \frac{E}{V} r_e + \frac{P}{V} r_p + \frac{D}{V} r_d (1 - T)\$.
- **Worked Sum**: Market values: Equity = Rs 600 cr (\$K_e = 14%\$), Preference = Rs 100 cr (\$K_p = 10%\$), Debt = Rs 300 cr (\$K_d = 9%\$). Tax rate = \$25%\$.
  - **Method 1 (Formula)**: Total \$V = 1,000\text{ cr}\$. \$K_d(1-T) = 9% \times 0.75 = 6.75%\$. \$\text{WACC} = (0.60 \times 14%) + (0.10 \times 10%) + (0.30 \times 6.75%) = 8.40% + 1.00% + 2.025% = \mathbf{11.425%}\$.
  - **Method 2 (Basic Calculator — Total Annual Capital Cost ÷ Total Capital)**: Equity cost = `600 × 14 % = 84`. Pref cost = `100 × 10 % = 10`. After-tax debt cost = `300 × 9 % = 27`, then `27 × 75 % = 20.25`. Sum = `84 + 10 + 20.25 = 114.25`. Divide by total capital: `114.25 ÷ 1000 × 100 = 11.425%`. Matches.

### 2.2 Sum Type B — Cost of Equity via CAPM

- **Formula**: \$K_e = R_f + \beta (R_m - R_f)\$
- **Inputs**: Risk-free rate (\$R_f\$), Beta (\$\beta\$), Expected market return (\$R_m\$) or Equity Risk Premium (\$\text{ERP} = R_m - R_f\$).
- **When it fails**: Unlisted firms without beta (use peer unlevered beta) or undiversified private owners exposed to total risk.
- **Other form**: Bond-Yield-Plus-Risk-Premium or Dividend Growth \$K_e = (D_1 / P_0) + g\$.
- **Worked Sum**: \$R_f = 7%\$, \$R_m = 13%\$, \$\beta = 1.25\$.
  - **Method 1 (Formula)**: \$K_e = 7% + 1.25 \times (13% - 7%) = 7% + 7.5% = \mathbf{14.50%}\$.
  - **Method 2 (Basic Calculator)**: `13 − 7 = 6`; `6 × 1.25 = 7.5`; `7.5 + 7 = 14.5%`. Matches.

### 2.3 Sum Type C — NOPLAT & ROIC

- **Formula**: \$\text{NOPLAT} = \text{EBIT}(1 - T)\$; \$\text{ROIC} = \frac{\text{NOPLAT}}{\text{Invested Capital}}\$
- **Inputs**: Operating Income (EBIT), Effective Tax Rate (\$T\$), Invested Capital (Operating Net Working Capital + Net Fixed Assets, or Total Debt + Equity − Cash).
- **When it fails**: Distorted by off-balance-sheet leases or large non-operating cash balances if not excluded from Invested Capital.
- **Other form**: NOPAT / Capital Employed; Reinvestment Rate = Net Investment / NOPLAT; Growth \$g = \text{ROIC} \times \text{Reinvestment Rate}\$.
- **Worked Sum**: EBIT = Rs 240 cr, Tax Rate = \$25%\$, Invested Capital = Rs 1,200 cr.
  - **Method 1 (Formula)**: \$\text{NOPLAT} = 240 \times (1 - 0.25) = \text{Rs } 180\text{ cr}\$. \$\text{ROIC} = 180 / 1200 = \mathbf{15.0%}\$.
  - **Method 2 (Basic Calculator)**: `240 × 25 % = 60`; `240 − 60 = 180`; `180 ÷ 1200 × 100 = 15%`. Matches.

### 2.4 Sum Type D — Market-Value vs Book-Value WACC Trap

- **Worked Sum**: Equity Book Value = Rs 300 cr, Market Value = Rs 800 cr (\$K_e = 15%\$); Debt Book & Market Value = Rs 200 cr (\$K_d = 8%\$, \$T = 25%\$).
  - **Method 1 (Correct Market-Value WACC)**: \$W_e = 800/1000 = 80%\$, \$W_d = 20%\$. \$\text{WACC}_{\text{MV}} = 0.80(15%) + 0.20(6%) = 12.0% + 1.2% = \mathbf{13.2%}\$.
  - **Method 2 (Basic Calculator Trap Check — Book Value)**: `300 + 200 = 500`. `300 ÷ 500 × 15 = 9.0`; `200 ÷ 500 × 6 = 2.4`; `9.0 + 2.4 = 11.4%` (understates true cost of capital by 1.8%!).

---

## 3. Enterprise DCF Model — FCFF & Terminal Value (`C2.2`, `C2.3`)

- **Formulas**:
  - \$\text{FCFF} = \text{EBIT}(1 - T) + \text{Depreciation} - \text{Capex} - \Delta \text{NWC}\$
  - \$\text{Terminal Value}*n = \frac{\text{FCFF}*{n+1}}{\text{WACC} - g} = \frac{\text{FCFF}_n (1 + g)}{\text{WACC} - g}\$
  - \$\text{Enterprise Value} = \sum_{t=1}^{n} \frac{\text{FCFF}_t}{(1+\text{WACC})^t} + \frac{\text{TV}_n}{(1+\text{WACC})^n}\$
- **Inputs**: EBIT, Tax rate, Depreciation, Capex, Change in NWC, WACC, perpetual growth rate \$g\$.
- **When it fails**: Financial services firms (banks/insurers), extreme distress, or when \$g \ge \text{WACC}\$.
- **Other form**: \$\text{FCFF} = \text{Net Income} + \text{NCC} + \text{Int}(1-T) - \text{FCInv} - \text{WCInv}\$; or Exit-Multiple Terminal Value = \$\text{EBITDA}_n \times \text{Multiple}\$.
- **Worked Sum**: Year 1: EBIT = Rs 300 cr, Tax = 25%, Dep = Rs 50 cr, Capex = Rs 85 cr, Increase in NWC = Rs 25 cr. Forecast FCFF Year 2 = Rs 180 cr, Year 3 = Rs 195 cr. WACC = 12%, stable growth after Year 3 \$g = 5%\$.
  - **Method 1 (Formula)**:
    1. \$\text{FCFF}_1 = 300(0.75) + 50 - 85 - 25 = 225 + 50 - 110 = \text{Rs } 165\text{ cr}\$.
    2. \$\text{FCFF}_4 = 195 \times 1.05 = \text{Rs } 204.75\text{ cr}\$.
    3. \$\text{TV}_3 = 204.75 / (0.12 - 0.05) = 204.75 / 0.07 = \text{Rs } 2,925.00\text{ cr}\$.
    4. Discount at 12%: \$\text{PV}_1 = 165 / 1.12 = 147.32\$; \$\text{PV}_2 = 180 / 1.2544 = 143.50\$; \$\text{PV}_3 = (195 + 2925) / 1.404928 = 3120 / 1.404928 = 2220.75\$ (exact: `2220.75`, wait let's check exact sum: `147.3214 + 143.4949 + 2220.7544 = 2511.57`? Let's verify!).
  - **Method 2 (Basic Calculator Backward Folding — No Powers Needed!)**:
    - Start at Year 3 total cash flow: `195 + 2925 = 3120`.
    - Step back to Year 2: `3120 ÷ 1.12 = 2785.714`; add Year 2 FCFF: `+ 180 = 2965.714`.
    - Step back to Year 1: `2965.714 ÷ 1.12 = 2647.959`; add Year 1 FCFF: `+ 165 = 2812.959`.
    - Step back to Year 0: `2812.959 ÷ 1.12 = 2511.57 cr` (note: \$1.12^3 = 1.404928\$, \$3120/1.404928 = 2220.75\$, and \$147.32 + 143.49 + 2220.75 = \mathbf{\text{Rs } 2,511.57\text{ cr}}\$). Matches!

---

## 4. High-Frequency Topic 2: Dividend Discount Models (`C2.4` — 4 Sum Types)

### 4.1 Sum Type A — Zero-Growth DDM

- **Formula**: \$P_0 = \frac{D}{K_e}\$
- **Inputs**: Constant annual dividend \$D\$, required return on equity \$K_e\$.
- **When it fails**: Growing companies or non-dividend payers.
- **Other form**: Preferred stock valuation \$P_p = D_p / r_p\$.
- **Worked Sum**: A firm pays a constant dividend of Rs 12 per share forever; \$K_e = 10%\$.
  - **Method 1 (Formula)**: \$P_0 = 12 / 0.10 = \mathbf{\text{Rs } 120.00}\$.
  - **Method 2 (Basic Calculator)**: `12 ÷ 10 % = 120`. Matches.

### 4.2 Sum Type B — Constant-Growth Gordon DDM (`D0` vs `D1` Trap)

- **Formula**: \$P_0 = \frac{D_1}{K_e - g} = \frac{D_0 (1 + g)}{K_e - g}\$
- **Inputs**: Last dividend \$D_0\$ (or next dividend \$D_1\$), constant growth \$g\$, required return \$K_e\$ (must satisfy \$K_e > g\$).
- **When it fails**: \$g \ge K_e\$, erratic dividends, or zero dividend payout.
- **Other form**: Rearranged to solve for \$K_e = (D_1 / P_0) + g\$.
- **Worked Sum**: Last paid dividend \$D_0 = \text{Rs } 8\$, \$g = 6%\$, \$K_e = 14%\$.
  - **Method 1 (Formula)**: \$D_1 = 8 \times 1.06 = \text{Rs } 8.48\$. \$P_0 = 8.48 / (0.14 - 0.06) = 8.48 / 0.08 = \mathbf{\text{Rs } 106.00}\$.
  - **Method 2 (Basic Calculator)**: `8 + 6 % = 8.48`; `14 − 6 = 8`; `8.48 ÷ 8 % = 106`. (Trap: forgetting `(1+g)` gives Rs 100 — wrong!). Matches.

### 4.3 Sum Type C — Two-Stage Supernormal Growth DDM

- **Formula**: \$P_0 = \sum_{t=1}^{n} \frac{D_t}{(1+K_e)^t} + \frac{D_{n+1} / (K_e - g_2)}{(1+K_e)^n}\$
- **Inputs**: \$D_0\$, high growth \$g_1\$ for \$n\$ years, stable growth \$g_2\$ thereafter, \$K_e\$.
- **When it fails**: Assumes an abrupt cliff-drop from \$g_1\$ to \$g_2\$ in a single year (solved by H-Model).
- **Other form**: Three-stage DDM adds a linear transition phase between Stage 1 and Stage 3.
- **Worked Sum**: \$D_0 = \text{Rs } 6\$, \$g_1 = 15%\$ for 2 years, then \$g_2 = 5%\$ forever, \$K_e = 12%\$.
  - **Method 1 (Formula)**: \$D_1 = 6(1.15) = 6.90\$; \$D_2 = 6.90(1.15) = 7.935\$; \$D_3 = 7.935(1.05) = 8.33175\$. \$P_2 = 8.33175 / (0.12 - 0.05) = 119.025\$. \$P_0 = 6.90/1.12 + (7.935 + 119.025)/1.12^2 = 6.1607 + 101.2117 = \mathbf{\text{Rs } 107.37}\$.
  - **Method 2 (Basic Calculator Backward Folding)**: `7.935 + 119.025 = 126.96`; `126.96 ÷ 1.12 = 113.3571`; `+ 6.90 = 120.2571`; `120.2571 ÷ 1.12 = 107.37`. Matches.

### 4.4 Sum Type D — H-Model (Linear Growth Decay)

- **Formula**: \$P_0 = \frac{D_0 (1 + g_n) + D_0 \cdot H \cdot (g_a - g_n)}{K_e - g_n}\$, where \$H = \text{transition period} / 2\$.
- **Inputs**: Last dividend \$D_0\$, initial growth \$g_a\$, long-term stable growth \$g_n\$, half-life \$H\$, required return \$K_e\$.
- **When it fails**: Approximation loses accuracy if \$g_a - g_n\$ is huge or transition period is very long, or if payout ratio changes sharply.
- **Other form**: Split into Stable Value + Extra Growth Value: \$P_0 = \frac{D_0(1+g_n)}{K_e - g_n} + \frac{D_0 H (g_a - g_n)}{K_e - g_n}\$.
- **Worked Sum**: \$D_0 = \text{Rs } 5\$, initial growth \$g_a = 18%\$ declining linearly to \$g_n = 6%\$ over 8 years (\$2H = 8 \Rightarrow H = 4\$), \$K_e = 14%\$.
  - **Method 1 (Formula)**: Numerator = \$5(1.06) + 5(4)(0.18 - 0.06) = 5.30 + 2.40 = 7.70\$. Denominator = \$0.14 - 0.06 = 0.08\$. \$P_0 = 7.70 / 0.08 = \mathbf{\text{Rs } 96.25}\$.
  - **Method 2 (Basic Calculator Split)**: Stable part = `5 × 1.06 ÷ 0.08 = 66.25`. Growth bonus = `5 × 4 × 0.12 ÷ 0.08 = 30.00`. Total = `66.25 + 30.00 = 96.25`. Matches.

---

## 5. High-Frequency Topic 3: Equity Valuation Multiples (`C3.2` — 4 Sum Types)

### 5.1 Sum Type A — P/E & Justified Leading P/E

- **Formula**: \$\text{P/E} = \frac{\text{MPS}}{\text{EPS}}\$; Justified Leading \$\text{P/E} = \frac{\text{Payout Ratio}}{K_e - g}\$.
- **Inputs**: Market Price per Share (MPS), EPS; for Justified P/E: Payout ratio (\$1 - b\$), \$K_e\$, \$g\$.
- **When it fails**: Negative or highly cyclical/volatile EPS.
- **Other form**: Earnings Yield = \$\text{EPS} / \text{MPS} = 1 / (\text{P/E})\$.
- **Worked Sum**: MPS = Rs 240, EPS = Rs 16; Payout = 45%, \$K_e = 13%\$, \$g = 8%\$.
  - **Method 1 (Formula)**: Actual \$\text{P/E} = 240 / 16 = \mathbf{15.0\text{x}}\$. Justified \$\text{P/E} = 0.45 / (0.13 - 0.08) = 0.45 / 0.05 = \mathbf{9.0\text{x}}\$ (stock appears overvalued relative to fundamentals).
  - **Method 2 (Basic Calculator)**: `240 ÷ 16 = 15`. Earnings yield = `16 ÷ 240 × 100 = 6.67%`; `100 ÷ 6.67 = 15.0x`. Justified: `45 ÷ 5 = 9.0x`. Matches.

### 5.2 Sum Type B — P/B Ratio & Fundamental Link (`P/B = P/E × ROE`)

- **Formula**: \$\text{P/B} = \frac{\text{MPS}}{\text{BVPS}} = \text{P/E} \times \text{ROE}\$; Justified \$\text{P/B} = \frac{\text{ROE} - g}{K_e - g}\$.
- **When it fails**: Negative book equity or intangible-heavy software/service firms.
- **Worked Sum**: MPS = Rs 216, EPS = Rs 18, ROE = 15%. Find P/B.
  - **Method 1 (Via BVPS)**: \$\text{BVPS} = \text{EPS} / \text{ROE} = 18 / 0.15 = \text{Rs } 120\$. \$\text{P/B} = 216 / 120 = \mathbf{1.80\text{x}}\$.
  - **Method 2 (Basic Calculator via P/E × ROE)**: `216 ÷ 18 = 12` (P/E); `12 × 15 % = 1.80x`. Matches.

### 5.3 Sum Type C — P/S Ratio (Loss-Making or Volatile-EPS Firm)

- **Formula**: \$\text{P/S} = \frac{\text{Market Cap}}{\text{Total Sales}} = \frac{\text{MPS}}{\text{Sales per Share}}\$
- **When it fails**: Ignores operating profit margins and debt leverage (two firms with identical P/S can have totally different profitability).
- **Worked Sum**: 4 crore shares trading at Rs 90; Annual Sales = Rs 450 cr (Net Loss = Rs 12 cr).
  - **Method 1 (Market Cap basis)**: Market Cap = \$4 \times 90 = \text{Rs } 360\text{ cr}\$. \$\text{P/S} = 360 / 450 = \mathbf{0.80\text{x}}\$.
  - **Method 2 (Basic Calculator Per-Share basis)**: Sales/share = `450 ÷ 4 = 112.50`. P/S = `90 ÷ 112.50 = 0.80x`. Matches.

### 5.4 Sum Type D — PEG Ratio Peer Comparison

- **Formula**: \$\text{PEG} = \frac{\text{P/E Ratio}}{\text{Expected Annual EPS Growth Rate (in %)}}\$
- **When it fails**: Negative/zero growth or ignores dividend yield and risk differences.
- **Worked Sum**: Firm A has P/E = 24x, expected EPS growth = 16%; Firm B has P/E = 30x, expected EPS growth = 25%.
  - **Method 1 (Formula)**: \$\text{PEG}_A = 24 / 16 = \mathbf{1.50}\$; \$\text{PEG}_B = 30 / 25 = \mathbf{1.20}\$. Firm B is relatively cheaper per unit of growth despite higher P/E.
  - **Method 2 (Basic Calculator)**: `24 ÷ 16 = 1.5`; `30 ÷ 25 = 1.2`. Matches.

---

## 6. High-Frequency Topic 4: Enterprise Value Multiples (`C3.3` — 4 Sum Types)

### 6.1 Sum Type A — Computing Enterprise Value (EV)

- **Formula**: \$\text{EV} = \text{Market Cap} + \text{Total Debt} + \text{Preferred Stock} + \text{Minority Interest} - \text{Cash & Equivalents}\$
- **When it fails**: Banks/insurers (debt is operating raw material, cash is regulatory reserve).
- **Other form**: \$\text{EV} = \text{Market Cap} + \text{Net Debt} + \text{Preferred} + \text{Minority Interest}\$.
- **Worked Sum**: 5 crore shares @ Rs 180; Debt = Rs 320 cr; Preferred = Rs 40 cr; Minority Interest = Rs 30 cr; Cash = Rs 90 cr.
  - **Method 1 (Formula)**: Market Cap = \$5 \times 180 = 900\text{ cr}\$. \$\text{EV} = 900 + 320 + 40 + 30 - 90 = \mathbf{\text{Rs } 1,200\text{ cr}}\$.
  - **Method 2 (Basic Calculator via Net Debt)**: Net Debt = `320 − 90 = 230`. `5 × 180 = 900`; `900 + 230 + 40 + 30 = 1200 cr`. Matches.

### 6.2 Sum Type B — EV/EBITDA Multiple & Implied Equity Price

- **Worked Sum**: Using EV = Rs 1,200 cr above and EBITDA = Rs 150 cr. Peer median EV/EBITDA = 9.0x.
  - **Method 1 (Formula)**: Firm EV/EBITDA = \$1200 / 150 = \mathbf{8.0\text{x}}\$. Implied EV at peer 9.0x = \$9 \times 150 = \text{Rs } 1,350\text{ cr}\$. Implied Equity Value = \$1350 - 320 - 40 - 30 + 90 = \mathbf{\text{Rs } 1,050\text{ cr}}\$ (Rs 210/share).
  - **Method 2 (Basic Calculator)**: Gain in EV = `(9 − 8) × 150 = 150 cr`. Add to current Market Cap: `900 + 150 = 1050 cr`; `1050 ÷ 5 = Rs 210/share`. Matches.

### 6.3 Sum Type C — EV/EBIT Multiple

- **Worked Sum**: EV = Rs 1,200 cr, Depreciation & Amortization = Rs 30 cr (so EBIT = \$150 - 30 = \text{Rs } 120\text{ cr}\$).
  - **Method 1 (Formula)**: \$\text{EV/EBIT} = 1200 / 120 = \mathbf{10.0\text{x}}\$ (preferred over EV/EBITDA when capital intensity / depreciation differs materially).
  - **Method 2 (Basic Calculator)**: `150 − 30 = 120`; `1200 ÷ 120 = 10`. Matches.

### 6.4 Sum Type D — EV/Sales & EV/Book Value (Invested Capital)

- **Worked Sum**: EV = Rs 1,200 cr, Revenue = Rs 800 cr, Book Value of Invested Capital = Rs 600 cr.
  - **Method 1 (Formula)**: \$\text{EV/Sales} = 1200 / 800 = \mathbf{1.50\text{x}}\$; \$\text{EV/BV} = 1200 / 600 = \mathbf{2.00\text{x}}\$.
  - **Method 2 (Basic Calculator)**: `1200 ÷ 800 = 1.5`; `1200 ÷ 600 = 2`. Matches.

---

## 7. Special Valuation Models (`C4.4`, `C4.7`)

### 7.1 Startup VC Method (`C4.4`)

- **Formula**: \$\text{Post-Money Valuation} = \frac{\text{New Investment}}{\text{Investor Equity %}}\$; \$\text{Pre-Money} = \text{Post-Money} - \text{New Investment}\$.
- **When it fails**: Ignores multiple liquidation preferences and future dilution rounds.
- **Worked Sum**: A VC invests Rs 20 cr for a 25% post-money equity stake.
  - **Method 1 (Formula)**: \$\text{Post-Money} = 20 / 0.25 = \mathbf{\text{Rs } 80\text{ cr}}\$; \$\text{Pre-Money} = 80 - 20 = \mathbf{\text{Rs } 60\text{ cr}}\$.
  - **Method 2 (Basic Calculator)**: `20 ÷ 25 % = 80`; `80 − 20 = 60 cr`. Matches.

### 7.2 Distressed Firm Valuation (`C4.7`)

- **Formula**: \$\text{Firm Value} = V_{\text{going concern}}(1 - p_{\text{distress}}) + V_{\text{distress sale}} \cdot p_{\text{distress}}\$
- **When it fails**: Difficulty estimating true cumulative default probability \$p_{\text{distress}}\$ and fire-sale recovery percentage.
- **Worked Sum**: Going-concern DCF value = Rs 500 cr; cumulative probability of distress = 30%; distress sale proceeds = Rs 140 cr.
  - **Method 1 (Formula)**: \$\text{Firm Value} = 500(0.70) + 140(0.30) = 350 + 42 = \mathbf{\text{Rs } 392\text{ cr}}\$.
  - **Method 2 (Basic Calculator — Expected Loss Subtraction)**: Loss if distress occurs = `500 − 140 = 360`. Expected distress loss = `360 × 30 % = 108`. Value = `500 − 108 = 392 cr`. Matches.

---

## 8. High-Frequency Topic 5: M&A Transactions, Synergy, Exchange Ratio & Indian Law (`C5.1`, `C5.4`, `C5.5`, `C6.2`–`C6.4` — 4 Case/Sum Types)

### 8.1 Case Type A — Classification of M&A Transactions (`C5.1`)

- **Case**: (i) Two Indian private-sector banks merge → **Horizontal Merger** (same industry & stage). (ii) A steelmaker acquires an iron-ore mine → **Backward Vertical Merger** (supplier control). (iii) A commercial bank acquires a mutual-fund AMC → **Congeneric Merger** (related financial services, different product). (iv) A textile firm acquires a cement plant → **Conglomerate Merger** (unrelated industries). (v) An unlisted profitable fintech merges into a listed shell/smaller listed company to gain listing without an IPO → **Reverse Merger**.

### 8.2 Sum Type B — Merger Synergy & Cash vs Stock Deal Cost (`C5.4`)

- **Formula**: \$\text{Synergy} = V_{AB} - (V_A + V_B)\$; Cash Cost \$= \text{Cash} - V_B\$; Stock Cost \$= \alpha V_{AB} - V_B\$; \$\text{NPV}_{\text{acquirer}} = \text{Synergy} - \text{Cost}\$.
- **When it fails**: Overestimating synergy leads to the **Synergy Trap** (\$\text{Cost} > \text{Synergy} \Rightarrow \text{NPV} < 0\$).
- **Worked Sum**: Acquirer A has \$V_A = \text{Rs } 1,000\text{ cr}\$ (10 cr shares @ Rs 100); Target B has \$V_B = \text{Rs } 500\text{ cr}\$ (5 cr shares @ Rs 100); Combined \$V_{AB} = \text{Rs } 1,650\text{ cr}\$. Compare (i) Cash offer of Rs 580 cr vs (ii) Stock offer of 5.8 cr new A shares.
  - **Method 1 (Formula)**:
    - \$\text{Synergy} = 1650 - (1000 + 500) = \mathbf{\text{Rs } 150\text{ cr}}\$.
    - Cash Deal: \$\text{Cost} = 580 - 500 = \text{Rs } 80\text{ cr}\$; \$\text{NPV}_A = 150 - 80 = \mathbf{+\text{Rs } 70\text{ cr}}\$.
    - Stock Deal: Target ownership \$\alpha = 5.8 / (10 + 5.8) = 5.8 / 15.8 = 36.7089%\$. Target receives \$0.367089 \times 1650 = \text{Rs } 605.70\text{ cr}\$. \$\text{Cost} = 605.70 - 500 = \text{Rs } 105.70\text{ cr}\$; \$\text{NPV}_A = 150 - 105.70 = \mathbf{+\text{Rs } 44.30\text{ cr}}\$ (Target shares part of synergy!).
  - **Method 2 (Basic Calculator Check — Post-Merger Share Price)**:
    - Cash deal post-merger equity = `1650 − 580 = 1070 cr`; `1070 ÷ 10 = Rs 107/share` (`+Rs 7 × 10 cr = +Rs 70 cr`).
    - Stock deal post-merger share price = `1650 ÷ 15.8 = Rs 104.4304`; A shareholders gain `(104.4304 − 100) × 10 = +Rs 44.30 cr`. Matches!

### 8.3 Sum Type C — Exchange Ratio & Post-Merger EPS Accretion (`C5.5`)

- **Formula**: \$\text{ER} = \frac{\text{Offer Price per Target Share}}{\text{Acquirer Share Price}}\$; \$\text{Post-Merger EPS} = \frac{\text{PAT}_A + \text{PAT}_B}{N_A + (N_B \times \text{ER})}\$.
- **Worked Sum**: Acquirer A: PAT = Rs 80 cr, 8 cr shares (EPS = Rs 10, MPS = Rs 150, P/E = 15x). Target B: PAT = Rs 24 cr, 4 cr shares (EPS = Rs 6, MPS = Rs 60, P/E = 10x). A offers Rs 75/share in stock.
  - **Method 1 (Formula)**: \$\text{ER} = 75 / 150 = \mathbf{0.50}\$ (1 A share for every 2 B shares). New shares = \$4 \times 0.50 = 2\text{ cr}\$. Combined shares = \$8 + 2 = 10\text{ cr}\$. \$\text{Post-Merger EPS} = (80 + 24) / 10 = \mathbf{\text{Rs } 10.40}\$ (accretive by +Rs 0.40 because Offer P/E \$75/6 = 12.5\text{x} < \text{Acquirer P/E } 15\text{x}\$).
  - **Method 2 (Basic Calculator)**: `75 ÷ 150 = 0.5`; `4 × 0.5 = 2`; `8 + 2 = 10`; `80 + 24 = 104`; `104 ÷ 10 = 10.40`. Matches.

### 8.4 Case Type D — Indian M&A Statutory & Tax Compliance Checklist (`C5.3`, `C5.7`, `C6.2`–`C6.4`)

- **Case**: A listed Indian company (Assets Rs 4,000 cr, Turnover Rs 9,000 cr) acquires 28% voting shares of another listed Indian company (Assets Rs 600 cr, Turnover Rs 1,500 cr) for Rs 2,200 cr, then proposes an amalgamation.
  1. **SEBI SAST Regulations, 2011**: Crossing **25%** voting rights triggers a mandatory open offer under **Reg 3(1)** for at least **26%** of target shares (**Reg 7(1)**). (If acquirer already held 25%–75%, acquiring > **5%** in a financial year triggers **Reg 3(2)** creeping acquisition; voluntary open offer under **Reg 6** is >= **10%**.)
  2. **Competition Act, 2002 (2024 Revised Thresholds & Deal Value Threshold)**: Target exceeds De Minimis exemption (Assets > Rs 450 cr AND Turnover > Rs 1,250 cr), Enterprise India thresholds are exceeded (> Rs 2,500 cr assets / > Rs 7,500 cr turnover), AND global deal value exceeds **Rs 2,000 cr** with Substantial Business Operations in India (**Sec 5(d)** DVT) → **Mandatory CCI notification** (Form I fee Rs 30 lakh / Form II Rs 90 lakh).
  3. **Companies Act, 2013**: Scheme of amalgamation filed before **NCLT** under **Sec 230–232** requiring approval of majority in number representing **>= 75% in value** of members/creditors (fast-track **Sec 233** applies only to small companies / startups / holding-WOS; cross-border is **Sec 234** with RBI approval; dissenting minority buyout >= 90% is **Sec 235**; minority squeeze-out >= 90% is **Sec 236**).
  4. **Income-tax Act, 2025**: Tax-neutral capital gains exemption under **Sec 70** (old Sec 47) requires all assets/liabilities to transfer to an Indian amalgamated company and **>= 75% in value** of amalgamating company shareholders to become shareholders of the amalgamated company. Accumulated business losses & unabsorbed depreciation carry forward under **Sec 116** (old Sec 72A). (If structured as a lump-sum transfer of a division, **Sec 77** [old Sec 50B] slump sale applies.)
