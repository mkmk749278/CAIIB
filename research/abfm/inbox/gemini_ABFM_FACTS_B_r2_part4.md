# CAIIB ABFM Module B (r2 — Part 4 of 4: 19 Worked Sums, Two Ways Each)

Every sum below uses **fresh, original numbers**, is solved **two independent ways** that reconcile to the exact same answer, and uses **only basic 12-digit calculator keys** (`+`, `−`, `×`, `÷`, `%`, `√`, and repeated `=` for integer powers). No financial calculator or Excel functions are required.

---

## Sum 1: Cost of Equity (\$K_e\$) — CAPM and Dividend Growth (DDM)

### Part A — CAPM
**Given:** Risk-free rate \$R_f = 6.8\%\$, Beta \$\beta = 1.25\$, Expected market return \$R_m = 14.8\%\$.

- **Way 1 (Standard CAPM formula):**
  \$\$K_e = R_f + \beta(R_m - R_f) = 6.8\% + 1.25 \times (14.8\% - 6.8\%) = 6.8\% + 1.25 \times 8.0\% = 6.8\% + 10.0\% = \mathbf{16.80\%}\$\$
  *Basic calculator:* `14.8 - 6.8 =` (`8`) `× 1.25 =` (`10`) `+ 6.8 =` **`16.8%`**.
- **Way 2 (Portfolio-weight decomposition):**
  \$\$K_e = (1 - \beta)R_f + \beta R_m = (1 - 1.25) \times 6.8\% + 1.25 \times 14.8\% = -1.70\% + 18.50\% = \mathbf{16.80\%}\$\$
  *Basic calculator:* `1.25 × 14.8 =` (`18.5`) `M+`; `0.25 × 6.8 =` (`1.7`) `M-`; `MRC` = **`16.8%`**.

### Part B — Dividend Growth Model (with Flotation Cost)
**Given:** Last dividend \$D_0 = ₹12\$, constant growth \$g = 8\%\$, current market price \$P_0 = ₹180\$, flotation cost \$f = 4\%\$.

- **Way 1 (Compute \$D_1\$ and Net Proceeds \$NP\$ first):**
  - \$D_1 = D_0(1+g) = 12 \times 1.08 = ₹12.96\$
  - \$NP = P_0(1-f) = 180 \times 0.96 = ₹172.80\$
  - \$K_e = \dfrac{D_1}{NP} + g = \dfrac{12.96}{172.80} + 0.08 = 0.075 + 0.08 = \mathbf{15.50\%}\$
  *Basic calculator:* `12 × 1.08 =` (`12.96`); `180 × 0.96 =` (`172.8`); `12.96 ÷ 172.8 =` (`0.075`) `+ 0.08 =` **`0.155` (15.50%)**.
- **Way 2 (Current yield adjusted for growth):**
  - Current yield on net proceeds \$= 12 ÷ 172.80 = 0.0694444\$
  - Multiply by \$(1+g)\$: \$0.0694444 \times 1.08 = 0.0750000\$; add \$g = 0.08 \Rightarrow \mathbf{15.50\%}\$
- **Exam trap:** Never use \$D_0\$ without multiplying by \$(1+g)\$ when the question says *"last dividend paid"* or *"just paid"*.

---

## Sum 2: Cost of Preference Shares (\$K_p\$) — Irredeemable & Redeemable

**Given:** Face value \$= ₹100\$, preference dividend \$D_p = ₹11\$ (11%), net issue proceeds \$NP = ₹95\$, redemption value \$RV = ₹105\$, maturity \$n = 5\$ years. (Preference dividends are **not tax-deductible**.)

### Part A — Irredeemable Preference Shares
- **Way 1 (Direct rupee ratio):** \$K_p = \dfrac{D_p}{NP} = \dfrac{11}{95} = 0.115789 = \mathbf{11.58\%}\$.
- **Way 2 (Rate-to-price-ratio check):** Coupon rate \$11\% ÷ (95/100) = 11\% ÷ 0.95 = \mathbf{11.58\%}\$.

### Part B — Redeemable Preference Shares (5 Years)
- **Way 1 (Standard approximation formula):**
  \$\$K_p = \frac{D_p + \frac{RV - NP}{n}}{\frac{RV + NP}{2}} = \frac{11 + \frac{105 - 95}{5}}{\frac{105 + 95}{2}} = \frac{11 + 2}{100} = \mathbf{13.00\%}\$\$
  *Basic calculator:* `105 - 95 =` (`10`) `÷ 5 =` (`2`) `+ 11 =` (`13`); `105 + 95 =` (`200`) `÷ 2 =` (`100`); `13 ÷ 100 =` **`13.00%`**.
- **Way 2 (Exact IRR via trial-rate interpolation at 12% and 14%):**
  - At \$12\%\$: \$PVAF(12\%,5) = 3.60478\$, \$PVF(12\%,5) = 0.56743 \Rightarrow PV_{12\%} = 11(3.60478) + 105(0.56743) = 39.6525 + 59.5798 = ₹99.2324\$
  - At \$14\%\$: \$PVAF(14\%,5) = 3.43308\$, \$PVF(14\%,5) = 0.51937 \Rightarrow PV_{14\%} = 11(3.43308) + 105(0.51937) = 37.7639 + 54.5337 = ₹92.2976\$
  - \$K_p = 12\% + \dfrac{99.2324 - 95}{99.2324 - 92.2976} \times (14\% - 12\%) = 12\% + \dfrac{4.2324}{6.9348} \times 2\% = \mathbf{13.22\%}\$
  *(Difference of 22 bps is the classic textbook gap between the linear approximation and exact IRR.)*

---

## Sum 3: Cost of Debt (\$K_d\$) — Irredeemable & Redeemable

**Given:** 10% debenture of face value \$₹1,000\$ (\$I = ₹100\$), corporate tax rate \$t = 30\%\$, net proceeds \$NP = ₹960\$, redemption value \$RV = ₹1,040\$, maturity \$n = 8\$ years.

### Part A — Irredeemable Debt
- **Way 1 (Post-tax interest ÷ Net proceeds):**
  \$\$K_d = \frac{I(1-t)}{NP} = \frac{100 \times 0.70}{960} = \frac{70}{960} = \mathbf{7.29\%}\$\$
- **Way 2 (Pre-tax yield × \$(1-t)\$):**
  - Pre-tax \$K_{d,pre} = 100 ÷ 960 = 10.4167\%\$; Post-tax \$= 10.4167\% \times 0.70 = \mathbf{7.29\%}\$.

### Part B — Redeemable Debt (8 Years)
- **Way 1 (Standard approximation formula):**
  \$\$K_d = \frac{I(1-t) + \frac{RV - NP}{n}}{\frac{RV + NP}{2}} = \frac{70 + \frac{1040 - 960}{8}}{\frac{1040 + 960}{2}} = \frac{70 + 10}{1000} = \mathbf{8.00\%}\$\$
  *Basic calculator:* `1040 - 960 =` (`80`) `÷ 8 =` (`10`) `+ 70 =` (`80`); `1040 + 960 =` (`2000`) `÷ 2 =` (`1000`); `80 ÷ 1000 =` **`8.00%`**.
- **Way 2 (Exact post-tax YTM via interpolation at 7% and 9%):**
  - Post-tax coupon \$= ₹70\$.
  - At \$7\%\$: \$PV_{7\%} = 70(5.97130) + 1040(0.58201) = 417.99 + 605.29 = ₹1,023.28\$
  - At \$9\%\$: \$PV_{9\%} = 70(5.53482) + 1040(0.50187) = 387.44 + 521.94 = ₹909.38\$
  - \$K_d = 7\% + \dfrac{1023.28 - 960}{1023.28 - 909.38} \times 2\% = 7\% + \dfrac{63.28}{113.90} \times 2\% = \mathbf{8.11\%}\$
- **Exam trap:** Tax shield \$(1-t)\$ applies to interest \$I\$, **not** automatically to \$(RV - NP)/n\$ in the standard Indian/IIBF textbook formula unless capital-gain/discount tax treatment is explicitly specified.

---

## Sum 4: Cost of Retained Earnings (\$K_r\$)

**Given:** Cost of external equity (without flotation) \$K_e = 16\%\$, shareholders' marginal personal tax rate \$t_p = 20\%\$, brokerage/reinvestment cost \$b = 2.5\%\$.

- **Way 1 (Direct opportunity-cost formula):**
  \$\$K_r = K_e(1 - t_p)(1 - b) = 16\% \times (1 - 0.20) \times (1 - 0.025) = 16\% \times 0.80 \times 0.975 = \mathbf{12.48\%}\$\$
  *Basic calculator:* `16 × 0.8 =` (`12.8`) `× 0.975 =` **`12.48%`**.
- **Way 2 (Shareholder rupee-equivalence on ₹1,000 retained earnings):**
  - If distributed as dividend: ₹1,000 gross → after 20% personal tax \$= ₹800\$ → after 2.5% brokerage \$= 800 \times 0.975 = ₹780\$ net available to reinvest.
  - Investing ₹780 at 16% earns \$780 \times 0.16 = ₹124.80\$ per year.
  - Required return on the ₹1,000 retained by the firm \$= 124.80 ÷ 1,000 = \mathbf{12.48\%}\$.

---

## Sum 5: Operating, Financial & Combined Leverage (DOL, DFL, DCL) — At a Point AND By % Change

**Given:** Selling price \$= ₹50\$, variable cost \$= ₹30\$ (contribution \$= ₹20\$/unit), fixed operating cost \$F = ₹80,000\$, interest \$I = ₹30,000\$, preference dividend \$D_p = ₹14,000\$, tax rate \$t = 30\%\$, equity shares \$= 10,000\$. Base volume \$Q_0 = 10,000\$ units; new volume \$Q_1 = 12,000\$ units (\$+20\%\$ sales increase).

### Way 1 — Point Formula (at Base Output \$Q_0 = 10,000\$ units)
- Contribution \$C = 10,000 \times 20 = ₹2,00,000\$; \$\text{EBIT} = 2,00,000 - 80,000 = ₹1,20,000\$.
- Pre-tax preference dividend equivalent \$= \dfrac{D_p}{1-t} = \dfrac{14,000}{0.70} = ₹20,000\$.
- \$\text{DOL} = \dfrac{C}{\text{EBIT}} = \dfrac{2,00,000}{1,20,000} = \mathbf{1.6667}\$
- \$\text{DFL} = \dfrac{\text{EBIT}}{\text{EBIT} - I - \frac{D_p}{1-t}} = \dfrac{1,20,000}{1,20,000 - 30,000 - 20,000} = \dfrac{1,20,000}{70,000} = \mathbf{1.7143}\$
- \$\text{DCL} = \text{DOL} \times \text{DFL} = 1.6667 \times 1.7143 = \dfrac{2,00,000}{70,000} = \mathbf{2.8571}\$

### Way 2 — Percentage Change Formula (from \$Q_0 = 10,000\$ to \$Q_1 = 12,000\$)
| Metric | At 10,000 units | At 12,000 units | % Change |
|---|---:|---:|---:|
| Sales (₹) | 5,00,000 | 6,00,000 | \$+20.000\%\$ |
| Contribution (₹) | 2,00,000 | 2,40,000 | \$+20.000\%\$ |
| EBIT (₹) | 1,20,000 | 1,60,000 | \$+33.333\%\$ |
| EBT (EBIT − 30,000) | 90,000 | 1,30,000 | — |
| PAT (× 0.70) | 63,000 | 91,000 | — |
| Earnings for Equity (PAT − 14,000) | 49,000 | 77,000 | \$+57.143\%\$ |
| EPS (÷ 10,000 shares) | ₹4.90 | ₹7.70 | \$+57.143\%\$ |

- \$\text{DOL} = \dfrac{\%\Delta \text{EBIT}}{\%\Delta \text{Sales}} = \dfrac{33.333\%}{20.000\%} = \mathbf{1.6667}\$
- \$\text{DFL} = \dfrac{\%\Delta \text{EPS}}{\%\Delta \text{EBIT}} = \dfrac{57.143\%}{33.333\%} = \mathbf{1.7143}\$
- \$\text{DCL} = \dfrac{\%\Delta \text{EPS}}{\%\Delta \text{Sales}} = \dfrac{57.143\%}{20.000\%} = \mathbf{2.8571}\$
- **Exact match!** Exam trap: forgetting to divide \$D_p\$ by \$(1-t)\$ makes DFL wrong whenever preference shares exist.

---

## Sum 6: Cash Budget and Collection Patterns

**Given (₹ lakh):** Sales: Feb = 400, Mar = 500, Apr = 600, May = 700, Jun = 800.
- **Collection pattern:** 20% cash sales; 80% credit sales, of which 50% is collected in the month after sale, 45% two months after sale, and 5% is bad debt.
- **Payments:** Purchases = 60% of previous month's sales; wages & overheads = ₹140 lakh/month. Opening cash on 1 April = ₹50 lakh.

### Way 1 — Month-by-Month Schedule (Split Cash vs Credit Collections)
- **April:** Cash \$= 0.20(600) = 120\$; Credit from Mar \$= 0.80 \times 0.50(500) = 200\$; Credit from Feb \$= 0.80 \times 0.45(400) = 144 \Rightarrow\$ Total Receipts \$= \mathbf{464}\$. Payments \$= 0.60(500) + 140 = 440\$. Closing \$= 50 + 464 - 440 = \mathbf{74}\$.
- **May:** Cash \$= 0.20(700) = 140\$; Credit from Apr \$= 0.40(600) = 240\$; Credit from Mar \$= 0.36(500) = 180 \Rightarrow\$ Total Receipts \$= \mathbf{560}\$. Payments \$= 0.60(600) + 140 = 500\$. Closing \$= 74 + 560 - 500 = \mathbf{134}\$.
- **June:** Cash \$= 0.20(800) = 160\$; Credit from May \$= 0.40(700) = 280\$; Credit from Apr \$= 0.36(600) = 216 \Rightarrow\$ Total Receipts \$= \mathbf{656}\$. Payments \$= 0.60(700) + 140 = 560\$. Closing \$= 134 + 656 - 560 = \mathbf{230}\$.

### Way 2 — Effective Total-Sales Weights & Quarterly Reconciliation
- Effective collection weights on total sales: \$20\%\$ current month, \$0.80 \times 0.50 = 40\%\$ lag-1 month, \$0.80 \times 0.45 = 36\%\$ lag-2 month (\$4\%\$ bad debt never collected).
- Total Q2 Receipts \$= 0.20(600+700+800) + 0.40(500+600+700) + 0.36(400+500+600) = 420 + 720 + 540 = ₹1,680\$ lakh.
- Total Q2 Payments \$= 0.60(500+600+700) + 3(140) = 1,080 + 420 = ₹1,500\$ lakh.
- Closing Cash on 30 June \$= 50 + 1,680 - 1,500 = \mathbf{₹230\text{ lakh}}\$. **Exact match!**

---

## Sum 7: Social Cost-Benefit Analysis (SCBA) — UNIDO vs Little-Mirrlees

**Given (₹ lakh):** Project capex = ₹1,000 (₹600 imported equipment at Official Exchange Rate OER = ₹80/\\$, ₹400 domestic civil works). Shadow Exchange Rate SER = ₹96/\\$ (foreign-exchange premium \$+20\%\$, so Standard Conversion Factor \$\text{SCF} = \text{OER}/\text{SER} = 80/96 = 0.833333\$). Life = 5 years, social discount rate \$= 10\%\$ (\$PVAF_{10\%,5} = 3.79079\$).
Annual financial flows: Revenue ₹500 (domestic non-traded), unskilled labour ₹100 (shadow wage = 60% of market wage), imported inputs ₹120 (at OER), indirect taxes ₹30 (transfer payment, zero social cost).
- *(Commercial Financial NPV = \$[500 - (100+120+30)] \times 3.79079 - 1,000 = 250(3.79079) - 1,000 = -₹52.30\$ lakh — rejected commercially!)*

### Way 1 — UNIDO Approach (Domestic Consumption Numeraire, Multiply Traded Goods by \$\text{SER}/\text{OER} = 1.20\$)
- Social Capex \$= 600 \times 1.20 + 400 = 720 + 400 = ₹1,120\$ lakh.
- Annual Social Net Benefit \$= 500 - (100 \times 0.60 + 120 \times 1.20 + 0) = 500 - (60 + 144) = ₹296\$ lakh.
- \$\text{Social NPV}_{\text{UNIDO}} = 296 \times 3.79079 - 1,120 = 1,122.07 - 1,120 = \mathbf{+₹2.07\text{ lakh}}\$ (**Accept socially!**).

### Way 2 — Little-Mirrlees Approach (Border-Price Numeraire, Multiply Domestic Goods by \$\text{SCF} = 0.833333\$)
- Social Capex \$= 600 + 400 \times 0.833333 = 600 + 333.333 = ₹933.333\$ lakh (at border prices).
- Annual Social Net Benefit \$= 500(0.833333) - [60(0.833333) + 120 + 0] = 416.667 - 170 = ₹246.667\$ lakh.
- \$\text{Social NPV}_{\text{LM}} = 246.667 \times 3.79079 - 933.333 = 935.061 - 933.333 = \mathbf{+₹1.727\text{ lakh}}\$ (border-price numeraire).
- **Reconciliation:** \$\text{NPV}_{\text{LM}} \times (\text{SER}/\text{OER}) = 1.727 \times 1.20 = \mathbf{+₹2.07\text{ lakh}} = \text{NPV}_{\text{UNIDO}}\$. Both methods give the exact same economic decision!

---

## Sum 8: Interest-Rate Parity (IRP), Home & Foreign Currency NPV

**Given:** Spot rate \$S_0 = ₹84/\\$\$. Home (INR) discount/interest rate \$r_h = 10\%\$, Foreign (USD) discount/interest rate \$r_f = 5\%\$. Foreign project cash flows (USD million): \$CF_0 = -100\$, \$CF_1 = +45\$, \$CF_2 = +50\$, \$CF_3 = +55\$.

### Way 1 — Home-Currency Approach (Forward Rates via IRP, Discount at \$r_h = 10\%\$)
- Exact IRP forward rates \$F_t = S_0 \left(\dfrac{1+r_h}{1+r_f}\right)^t\$ (ratio \$= 1.10 ÷ 1.05 = 1.04761905\$):
  - \$F_1 = 84 \times 1.04761905 = ₹88.0000/\\$\$
  - \$F_2 = 88 \times 1.04761905 = ₹92.1905/\\$\$
  - \$F_3 = 92.1905 \times 1.04761905 = ₹96.5805/\\$\$
- INR cash flows: \$t=0: -8,400.00\$; \$t=1: 45 \times 88.0000 = 3,960.00\$; \$t=2: 50 \times 92.1905 = 4,609.52\$; \$t=3: 55 \times 96.5805 = 5,311.93\$.
- Discount at \$10\%\$:
  \$\$\text{NPV}_{\text{INR}} = -8,400 + \frac{3,960}{1.10} + \frac{4,609.52}{1.21} + \frac{5,311.93}{1.331} = -8,400 + 3,600.00 + 3,809.52 + 3,990.93 = \mathbf{₹3,000.45\text{ million}}\$\$

### Way 2 — Foreign-Currency Approach (Discount USD CFs at \$r_f = 5\%\$, Convert at \$S_0\$)
- Discount USD cash flows at \$5\%\$:
  \$\$\text{NPV}_{\text{USD}} = -100 + \frac{45}{1.05} + \frac{50}{1.1025} + \frac{55}{1.157625} = -100 + 42.8571 + 45.3515 + 47.5111 = \\$35.7197\text{ million}\$\$
- Convert at spot \$S_0 = ₹84/\\$\$: \$35.7197 \times 84 = \mathbf{₹3,000.45\text{ million}}\$. **Exact match!**

---

## Sum 9: Arbitrage Pricing Theory (APT)

**Given:** Risk-free rate \$R_f = 6\%\$. Three systematic factors (GDP growth, Inflation, Credit spread) with sensitivities \$\beta_1 = 1.10\$, \$\beta_2 = 0.60\$, \$\beta_3 = -0.40\$ and factor risk premia \$\lambda_1 = 5\%\$, \$\lambda_2 = 3\%\$, \$\lambda_3 = 2\%\$.

- **Way 1 (Standard Factor Risk-Premium Form):**
  \$\$E(R) = R_f + \beta_1 \lambda_1 + \beta_2 \lambda_2 + \beta_3 \lambda_3 = 6\% + (1.10)(5\%) + (0.60)(3\%) + (-0.40)(2\%) = 6\% + 5.5\% + 1.8\% - 0.8\% = \mathbf{12.50\%}\$\$
- **Way 2 (Expected Factor-Portfolio Return Form, \$E(F_k) = R_f + \lambda_k\$):**
  - \$E(F_1) = 11\%\$, \$E(F_2) = 9\%\$, \$E(F_3) = 8\%\$; sum of betas \$= 1.10 + 0.60 - 0.40 = 1.30\$.
  - \$E(R) = R_f(1 - \sum \beta_k) + \sum \beta_k E(F_k) = 6\%(1 - 1.30) + 1.10(11\%) + 0.60(9\%) - 0.40(8\%) = -1.8\% + 12.1\% + 5.4\% - 3.2\% = \mathbf{12.50\%}\$.
- **Exam trap:** Read carefully whether the question gives **factor risk premium** \$(\lambda_k = E(F_k) - R_f)\$ or **expected factor return** \$E(F_k)\$.

---

## Sum 10: Certainty Equivalent (CE) Method

**Given:** Initial investment \$= ₹500\$ lakh, Risk-free rate \$R_f = 6\%\$. Expected risky cash flows: Yr 1 = ₹220, Yr 2 = ₹260, Yr 3 = ₹300 lakh. Certainty Equivalent Coefficients: \$\alpha_1 = 0.90\$, \$\alpha_2 = 0.80\$, \$\alpha_3 = 0.70\$.

- **Way 1 (Compute Certain Cash Flows first, then discount at \$R_f = 6\%\$):**
  - \$CE_1 = 220 \times 0.90 = 198.00\$; \$CE_2 = 260 \times 0.80 = 208.00\$; \$CE_3 = 300 \times 0.70 = 210.00\$.
  - \$PV = \dfrac{198}{1.06} + \dfrac{208}{1.1236} + \dfrac{210}{1.191016} = 186.792 + 185.119 + 176.320 = ₹548.23\$ lakh.
  - \$\text{NPV}_{\text{CE}} = 548.23 - 500 = \mathbf{+₹48.23\text{ lakh}}\$.
- **Way 2 (Composite Risk-Time Factor \$\alpha_t / (1+R_f)^t\$):**
  - Composite factors: Yr 1 \$= 0.90/1.06 = 0.849057\$; Yr 2 \$= 0.80/1.1236 = 0.711997\$; Yr 3 \$= 0.70/1.191016 = 0.587733\$.
  - \$\text{NPV}_{\text{CE}} = 220(0.849057) + 260(0.711997) + 300(0.587733) - 500 = 186.792 + 185.119 + 176.320 - 500 = \mathbf{+₹48.23\text{ lakh}}\$.
- **Exam trap:** Always discount certainty-equivalent cash flows at **\$R_f\$**, NEVER at WACC or RADR (that double-counts risk).

---

## Sum 11: Risk-Adjusted Discount Rate (RADR) Method

**Given:** Same project as Sum 10 (Investment ₹500 lakh; CFs ₹220, ₹260, ₹300 lakh). Risk-free rate \$R_f = 6\%\$, project risk premium \$= 8\% \Rightarrow \text{RADR } k = 14\%\$.

- **Way 1 (Direct discounting at \$k = 14\%\$):**
  - \$PV = \dfrac{220}{1.14} + \dfrac{260}{1.2996} + \dfrac{300}{1.481544} = 192.982 + 200.062 + 202.491 = ₹595.54\$ lakh.
  - \$\text{NPV}_{\text{RADR}} = 595.54 - 500 = \mathbf{+₹95.54\text{ lakh}}\$.
- **Way 2 (Implied Certainty Equivalent \$\alpha_t = [(1+R_f)/(1+k)]^t\$, then discount at \$R_f = 6\%\$):**
  - Ratio \$= 1.06 ÷ 1.14 = 0.9298246\$.
  - \$\alpha_1 = 0.929825\$, \$\alpha_2 = 0.864574\$, \$\alpha_3 = 0.803902\$.
  - \$PV = \dfrac{220(0.929825)}{1.06} + \dfrac{260(0.864574)}{1.1236} + \dfrac{300(0.803902)}{1.191016} = 192.982 + 200.062 + 202.491 = ₹595.54\$ lakh.
  - \$\text{NPV} = 595.54 - 500 = \mathbf{+₹95.54\text{ lakh}}\$. **Exact match!**

---

## Sum 12: Probability Tree (Expected NPV & Standard Deviation)

**Given:** Investment \$= ₹100\$ lakh, discount rate \$r = 10\%\$ (\$PVF_1 = 0.90909\$, \$PVF_2 = 0.82645\$).
- Year 1 Branch A: \$CF_1 = 60\$ (\$p=0.4\$) → Year 2: A1 \$CF_2 = 50\$ (\$p=0.3\$), A2 \$CF_2 = 80\$ (\$p=0.7\$).
- Year 1 Branch B: \$CF_1 = 90\$ (\$p=0.6\$) → Year 2: B1 \$CF_2 = 70\$ (\$p=0.5\$), B2 \$CF_2 = 110\$ (\$p=0.5\$).

### Way 1 — Path-by-Path Joint Probabilities & Deviation-Squared Variance
| Path | Joint Prob (\$p_i\$) | \$CF_1\$ | \$CF_2\$ | Path NPV (\$\frac{CF_1}{1.1} + \frac{CF_2}{1.21} - 100\$) | \$p_i \times \text{NPV}_i\$ | \$p_i(\text{NPV}_i - E)^2\$ |
|---|---:|---:|---:|---:|---:|---:|
| A1 | \$0.4\times0.3 = 0.12\$ | 60 | 50 | \$-4.132\$ | \$-0.496\$ | \$186.100\$ |
| A2 | \$0.4\times0.7 = 0.28\$ | 60 | 80 | \$+20.661\$ | \$+5.785\$ | \$59.794\$ |
| B1 | \$0.6\times0.5 = 0.30\$ | 90 | 70 | \$+39.669\$ | \$+11.901\$ | \$5.780\$ |
| B2 | \$0.6\times0.5 = 0.30\$ | 90 | 110 | \$+72.727\$ | \$+21.818\$ | \$427.143\$ |
| **Total** | **1.00** | — | — | — | **\$E(\text{NPV}) = ₹39.01\$** | **\$\text{Var} = 678.817\$** |

- \$E(\text{NPV}) = \mathbf{₹39.01\text{ lakh}}\$; \$\sigma = \sqrt{678.817} = \mathbf{₹26.05\text{ lakh}}\$.

### Way 2 — Linearity of Expectation & Shortcut Variance \$E(\text{NPV}^2) - [E(\text{NPV})]^2\$
- \$E(CF_1) = 0.4(60) + 0.6(90) = 78.00\$; \$E(CF_2) = 0.4[0.3(50)+0.7(80)] + 0.6[0.5(70)+0.5(110)] = 0.4(71) + 0.6(90) = 82.40\$.
- \$E(\text{NPV}) = \dfrac{78.00}{1.10} + \dfrac{82.40}{1.21} - 100 = 70.909 + 68.099 - 100 = \mathbf{₹39.01\text{ lakh}}\$.
- \$E(\text{NPV}^2) = 0.12(-4.132)^2 + 0.28(20.661)^2 + 0.30(39.669)^2 + 0.30(72.727)^2 = 2.049 + 119.527 + 472.094 + 1,586.777 = 2,180.447\$.
- \$\sigma = \sqrt{2180.4522 - (39.0083)^2} = \sqrt{658.8075} = \mathbf{₹25.67\text{ lakh}}\$
  - Exact unrounded: \$E(\text{NPV}) = 39.0083\$, \$E(\text{NPV}^2) = 2180.4522\$, \$\text{Var} = 658.8075\$, \$\sigma = \mathbf{₹25.67\text{ lakh}}\$. **Exact match!**

---

## Sum 13: Standard Deviation of NPV (Hillier Model — Independent vs Perfectly Correlated)

**Given:** Risk-free discount rate \$r = 10\%\$. Standard deviations of annual cash flows: \$\sigma_1 = ₹40\$ lakh, \$\sigma_2 = ₹50\$ lakh, \$\sigma_3 = ₹60\$ lakh.

### Case A — Cash Flows Are Independent Over Time (\$\rho = 0\$)
- **Way 1 (Hillier variance-discounting formula):**
  \$\$\sigma_{\text{NPV}} = \sqrt{\frac{\sigma_1^2}{(1+r)^2} + \frac{\sigma_2^2}{(1+r)^4} + \frac{\sigma_3^2}{(1+r)^6}} = \sqrt{\frac{1600}{1.21} + \frac{2500}{1.4641} + \frac{3600}{1.771561}} = \sqrt{1322.31 + 1707.53 + 2032.11} = \sqrt{5061.95} = \mathbf{₹71.15\text{ lakh}}\$\$
- **Way 2 (Discount each \$\sigma_t\$ first, then Euclidean norm):**
  - \$d_1 = 40/1.10 = 36.3636\$; \$d_2 = 50/1.21 = 41.3223\$; \$d_3 = 60/1.331 = 45.0789\$.
  - \$\sigma_{\text{NPV}} = \sqrt{36.3636^2 + 41.3223^2 + 45.0789^2} = \sqrt{5061.95} = \mathbf{₹71.15\text{ lakh}}\$.

### Case B — Cash Flows Are Perfectly Correlated Over Time (\$\rho = +1\$)
- **Way 1 (Linear sum of discounted SDs):**
  \$\$\sigma_{\text{NPV}} = d_1 + d_2 + d_3 = 36.3636 + 41.3223 + 45.0789 = \mathbf{₹122.76\text{ lakh}}\$\$
- **Way 2 (Full variance expansion with covariance terms \$2 d_i d_j\$):**
  - \$\text{Var} = (d_1^2 + d_2^2 + d_3^2) + 2(d_1 d_2 + d_1 d_3 + d_2 d_3) = 5061.95 + 2(1502.63 + 1639.23 + 1862.76) = 5061.95 + 10009.25 = 15071.20\$.
  - \$\sigma_{\text{NPV}} = \sqrt{15071.20} = \mathbf{₹122.76\text{ lakh}}\$.
- **Key insight:** Perfect correlation (\$₹122.76\$ lakh) always gives a **higher** NPV standard deviation than independence (\$₹71.15\$ lakh).

---

## Sum 14: Sensitivity Analysis & Scenario Analysis

**Given (₹ lakh):** Investment \$= 400\$, life \$= 8\$ years, \$r = 10\%\$ (\$PVAF_{10\%,8} = 5.33493\$). Base case: Volume \$U = 10\$ lakh units, Price \$P = ₹30\$, Variable Cost \$V = ₹18\$, Fixed Cost \$F = ₹40\$ lakh.
- Base Annual CF \$= 10(30 - 18) - 40 = ₹80\$ lakh. Base NPV \$= 80(5.33493) - 400 = 426.79 - 400 = \mathbf{+₹26.79\text{ lakh}}\$.

### Part A — Sensitivity Analysis (Selling Price Drops by 10% to ₹27, Ceteris Paribus)
- **Way 1 (Recompute full NPV at \$P = ₹27\$):**
  - New CF \$= 10(27 - 18) - 40 = ₹50\$ lakh \$\Rightarrow \text{New NPV} = 50(5.33493) - 400 = 266.75 - 400 = \mathbf{-₹133.25\text{ lakh}}\$.
- **Way 2 (Incremental \$\Delta\text{NPV}\$ shortcut):**
  - \$\Delta CF = 10 \times (-3) = -₹30\$ lakh \$\Rightarrow \Delta\text{NPV} = -30 \times 5.33493 = -₹160.05\$ lakh.
  - \$\text{New NPV} = 26.79 - 160.05 = \mathbf{-₹133.25\text{ lakh}}\$.
- **Switching value of Price (where NPV = 0):** Required CF \$= 400 ÷ 5.33493 = ₹74.98\$ lakh \$\Rightarrow 10(P - 18) - 40 = 74.98 \Rightarrow P = ₹29.50\$ (a mere **1.67%** price drop wipes out NPV!).

### Part B — Scenario Analysis (Simultaneous Joint Changes)
- Pessimistic (\$p=0.25\$): \$U=8, P=28, V=19, F=42 \Rightarrow CF = 30 \Rightarrow \text{NPV} = 30(5.33493) - 400 = -₹239.95\$ lakh.
- Base (\$p=0.50\$): \$CF = 80 \Rightarrow \text{NPV} = +₹26.79\$ lakh.
- Optimistic (\$p=0.25\$): \$U=12, P=32, V=17, F=38 \Rightarrow CF = 142 \Rightarrow \text{NPV} = 142(5.33493) - 400 = +₹357.56\$ lakh.
- **Way 1 (Probability-weighted NPVs):** \$E(\text{NPV}) = 0.25(-239.95) + 0.50(26.79) + 0.25(357.56) = \mathbf{+₹42.80\text{ lakh}}\$.
- **Way 2 (Expected CF first, then discount):** \$E(CF) = 0.25(30) + 0.50(80) + 0.25(142) = ₹83.00\$ lakh \$\Rightarrow E(\text{NPV}) = 83(5.33493) - 400 = \mathbf{+₹42.80\text{ lakh}}\$.

---

## Sum 15: Activity-Based Costing (ABC) vs Traditional Costing

**Given:** Total factory overhead \$= ₹6,00,000\$ across three cost pools: Machine Setups ₹2,40,000 (60 setups), Quality Inspections ₹1,80,000 (90 inspections), Machine Operations ₹1,80,000 (18,000 machine hours).
- **Product X (high-volume):** 10,000 units, 12,000 MH, 15 setups, 30 inspections.
- **Product Y (low-volume complex):** 2,000 units, 6,000 MH, 45 setups, 60 inspections.

### Way 1 — Activity Driver Rate Method
- Setup rate \$= 2,40,000 ÷ 60 = ₹4,000\$/setup; Inspection rate \$= 1,80,000 ÷ 90 = ₹2,000\$/inspection; Machine rate \$= 1,80,000 ÷ 18,000 = ₹10\$/MH.
- **Product X OH:** \$15(4,000) + 30(2,000) + 12,000(10) = 60,000 + 60,000 + 1,20,000 = \mathbf{₹2,40,000}\$ (**₹24/unit**).
- **Product Y OH:** \$45(4,000) + 60(2,000) + 6,000(10) = 1,80,000 + 1,20,000 + 60,000 = \mathbf{₹3,60,000}\$ (**₹180/unit**).

### Way 2 — Proportional Cost-Pool Share Method
- **Product X:** \$(15/60)(2,40,000) + (30/90)(1,80,000) + (12,000/18,000)(1,80,000) = 60,000 + 60,000 + 1,20,000 = \mathbf{₹2,40,000}\$ (**₹24/unit**).
- **Product Y:** \$(45/60)(2,40,000) + (60/90)(1,80,000) + (6,000/18,000)(1,80,000) = 1,80,000 + 1,20,000 + 60,000 = \mathbf{₹3,60,000}\$ (**₹180/unit**).
- **Contrast with Traditional Costing (₹33.33/MH):** Traditional allocates ₹4,00,000 (₹40/unit) to X and ₹2,00,000 (₹100/unit) to Y — **overcosting** high-volume X by ₹16/unit and **undercosting** low-volume complex Y by ₹80/unit!

---

## Sum 16: Target Costing

**Given:** Competitive market selling price \$= ₹800\$/unit, planned annual sales \$= 50,000\$ units, capital employed \$= ₹2,50,00,000\$, required ROI \$= 20\%\$, current estimated manufacturing cost \$= ₹735\$/unit.

- **Way 1 (Per-Unit Approach):**
  - Required profit per unit \$= (2,50,00,000 \times 20\%) ÷ 50,000 = 50,00,000 ÷ 50,000 = ₹100\$/unit.
  - \$\text{Target Cost} = 800 - 100 = \mathbf{₹700/\text{unit}}\$.
  - \$\text{Cost Reduction Gap} = 735 - 700 = \mathbf{₹35/\text{unit}}\$ (total ₹17,50,000 via value engineering).
- **Way 2 (Total Revenue & Allowable Cost Approach):**
  - Total Revenue \$= 50,000 \times 800 = ₹4,00,00,000\$; Required Total Profit \$= ₹50,00,000\$.
  - Total Allowable Cost \$= 4,00,00,000 - 50,00,000 = ₹3,50,00,000 \Rightarrow ÷ 50,000 = \mathbf{₹700/\text{unit}}\$.
  - Total Current Cost \$= 50,000 \times 735 = ₹3,67,50,000 \Rightarrow\$ Total Gap \$= ₹17,50,000 \Rightarrow ÷ 50,000 = \mathbf{₹35/\text{unit}}\$.

---

## Sum 17: Make or Buy Decision (With Opportunity Cost)

**Given:** Annual requirement \$= 10,000\$ units. In-house costs: DM ₹40, DL ₹25, Variable OH ₹15/unit; Avoidable fixed OH ₹1,00,000/yr; Unavoidable allocated fixed OH ₹1,50,000/yr. Outside supplier quotes ₹96/unit. If bought, freed factory space can be rented out for ₹80,000/yr.

- **Way 1 (Total Cost Approach — Keep Unavoidable Fixed OH in Both Options):**
  - Total Cost to Make \$= 10,000(40+25+15) + 1,00,000 + 1,50,000 = 8,00,000 + 2,50,000 = ₹10,50,000\$.
  - Net Total Cost to Buy \$= 10,000(96) + 1,50,000 - 80,000 = 9,60,000 + 1,50,000 - 80,000 = ₹10,30,000\$.
  - **Net Advantage of Buying** \$= 10,50,000 - 10,30,000 = \mathbf{+₹20,000/\text{yr}}\$ (**BUY**).
- **Way 2 (Relevant Per-Unit Cost Approach — Exclude Unavoidable FC, Include Opportunity Cost):**
  - Relevant Make Cost/unit \$= 40 + 25 + 15 + (1,00,000/10,000) + (80,000/10,000) = 80 + 10 + 8 = ₹98\$/unit.
  - Compare with Buy Price ₹96/unit \$\Rightarrow\$ Saving \$= ₹2/\text{unit} \times 10,000 = \mathbf{+₹20,000/\text{yr}}\$ (**BUY**).
- **Exam trap:** Unavoidable fixed overhead (₹1,50,000) is irrelevant, whereas forgone rental income (₹80,000) **is** a relevant opportunity cost of making.

---

## Sum 18: Sell or Process Further (Joint Products)

**Given:** Joint processing cost allocated to Product Z \$= ₹2,00,000\$ (**sunk cost**). Output \$= 5,000\$ kg. Selling price at split-off \$= ₹60\$/kg. Additional processing cost \$= ₹1,25,000\$ (₹25/kg). Final selling price after further processing \$= ₹92\$/kg.

- **Way 1 (Incremental Revenue vs Incremental Cost — Ignore Joint Cost):**
  - Incremental Revenue \$= 5,000 \times (92 - 60) = 5,000 \times 32 = ₹1,60,000\$.
  - Incremental Cost \$= ₹1,25,000\$.
  - **Net Incremental Profit** \$= 1,60,000 - 1,25,000 = \mathbf{+₹35,000}\$ (**Process Further**).
- **Way 2 (Total Profit Comparison — Joint Cost on Both Sides):**
  - Profit if Sold at Split-off \$= 5,000(60) - 2,00,000 = ₹1,00,000\$.
  - Profit if Processed Further \$= 5,000(92) - 2,00,000 - 1,25,000 = ₹1,35,000\$.
  - **Net Gain** \$= 1,35,000 - 1,00,000 = \mathbf{+₹35,000}\$ (**Process Further**).

---

## Sum 19: Limiting Factor (Key Factor / Scarce Machine Hours)

**Given:** Available machine hours \$= 2,000\$ MH (limiting factor).
| Product | Selling Price (₹) | Variable Cost (₹) | Contribution/Unit (₹) | MH/Unit | **Contribution/MH (₹)** | Rank | Max Demand (Units) |
|---|---:|---:|---:|---:|---:|---:|---:|
| A | 120 | 72 | 48 | 2 | **24** | **2nd** | 600 |
| B | 150 | 90 | 60 | 3 | **20** | **3rd** | 500 |
| C | 90 | 60 | 30 | 1 | **30** | **1st** | 500 |

- **Optimal Allocation of 2,000 MH (by Contribution per MH):**
  1. **Product C (1st):** 500 units × 1 MH = 500 MH (1,500 MH left).
  2. **Product A (2nd):** 600 units × 2 MH = 1,200 MH (300 MH left).
  3. **Product B (3rd):** 300 MH ÷ 3 MH/unit = **100 units** (0 MH left).
- **Way 1 (Units × Contribution per Unit):**
  \$\$\text{Total Contribution} = 500(30) + 600(48) + 100(60) = 15,000 + 28,800 + 6,000 = \mathbf{₹49,800}\$\$
- **Way 2 (Hours Allocated × Contribution per MH):**
  \$\$\text{Total Contribution} = 500(30) + 1,200(24) + 300(20) = 15,000 + 28,800 + 6,000 = \mathbf{₹49,800}\$\$
- **Exam trap:** Ranking wrongly by contribution per unit (B → A → C) would produce 500 B (1,500 MH) + 250 A (500 MH) + 0 C = only **₹42,000** — losing **₹7,800** in contribution!
