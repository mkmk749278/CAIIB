# CAIIB ABFM — Class Plans: B13 to B14 (ABFM_PLAN_B4 · r1 · Part 2 of 2)

## Input Verification (All 8 Files in `ABFM_PLAN_B4` Read & Checked)

- **`B11_facts.csv`**: **30 rows**, last id `B4.3f9` (matches request — planned in Part 1)
- **`B11_questions.csv`**: **59 rows**, last id `B5.9-5` (matches request — planned in Part 1)
- **`B12_facts.csv`**: **30 rows**, last id `B4.13f8` (matches request — planned in Part 1)
- **`B12_questions.csv`**: **8 rows**, last id `B4.13-5` (matches request — planned in Part 1)
- **`B13_facts.csv`**: **33 rows**, last id `B4.7f8` (matches request)
- **`B13_questions.csv`**: **14 rows**, last id `B4.7-1` (matches request)
- **`B14_facts.csv`**: **19 rows**, last id `B4.9f9` (matches request)
- **`B14_questions.csv`**: **47 rows**, last id `B4.9-11` (matches request)
- **Additional references checked**: `story.md` (Module B story: Varada Tools Limited, Haveri — Shailaja, Dattatreya, Tejas) and `CAIIB/_gemini/handoff/ABFM_PATTERN/from_gemini.md` (r1 examiner pattern: CAPM `Rm` vs `MRP` swap, no-option CAPM & reverse Beta sums, APT multi-factor sums, and 90-day JPY payable Transaction Exposure).

---

# Class B13: Buying shares abroad: channels, exchange risk, country risk

## 1. Goal & Opening

- **Goal**: Choose the right channel to invest in foreign securities, calculate mutual-fund and currency-adjusted home returns, and distinguish transaction, translation, economic, and country risks cleanly.
- **Opening (Module B Story — Varada Tools Limited, Haveri)**: Answering B12's homework question, **Dattatreya** pulls up a chart on his laptop showing Varada's ₹5 crore spare cash in Haveri alongside global stock indices. **Shailaja** asks: *"When Indian farm demand dips during a weak monsoon, foreign markets don't move in lockstep — can we diversify globally without building another factory?"* **Tejas** (Mandovi Bank) chimes in with two immediate worries: *"Wait — if you buy shares abroad or owe a Japanese supplier 100 million yen in 90 days, what happens if the foreign currency drops, or if that country freezes transfers?"* Today they map out global portfolio channels, mutual-fund returns, FX exposures, and country risk.

## 2. Steps (6 Steps)

### Step 1: Why park spare cash abroad? International Portfolio Investment, FPI, LRS & Constraints

- **Link from opening**: Shailaja wants to know why buying foreign securities reduces risk beyond Indian diversification, and what legal caps apply in India.
- **Depth**: **Asked regularly** (`B4.4-1`, `B4.4-2`, `B4.3-19`) — teach the diversification logic, FPI <10% rule, and LRS cap clearly; keep institutional constraints on a crisp card.
- **Core teaching points**:
  - **International Portfolio Investment (IPI)**: investing in foreign treasury bills, mutual funds, equities, and diversified securities for financial return and liquidity without managerial control (`B4.4f1`, `B4.4f6`).
  - **Why it lowers risk**: macroeconomic cycles and equity returns across countries are **imperfectly correlated (correlation < 1)** — so even risk that is systematic inside one domestic market can be partially diversified globally (`B4.4f1`, `B4.4f2`).
  - **Indian regulatory rules**:
    - **FPI definition**: under **Rule 2(t) of FEMA (Non-debt Instruments) Rules, 2019**, non-resident equity investment **below 10%** of post-issue paid-up share capital (fully diluted) or below 10% of each series of a listed Indian company (`B4.4f3`). In India, FPIs are regulated by **SEBI**, while outbound LRS/ODI is governed by **RBI FEMA** rules (`B4.4f1`). Host economies call FPI volatile **"hot money"** because it can exit rapidly during market stress (`B4.4f6`).
    - **LRS cap**: under RBI's **Liberalised Remittance Scheme (LRS)**, resident individuals in India may freely remit up to **USD 2,50,000 per financial year** (per resident individual, NOT per transaction) for permissible current/capital account transactions including overseas portfolio investments (`B4.4f8`).
  - **Institutional constraints & home bias**: exchange controls (India has full current-account convertibility, phased/partial capital-account convertibility), statutory foreign-ownership caps, withholding taxes (mitigated by **DTAAs**), accounting differences, settlement frictions, transaction costs, information asymmetry, sovereign risk, and **home bias** (overweighting domestic equities despite global diversification gains) (`B4.4f4`, `B4.4f5`, `B4.4f7`).

### Step 2: How to buy foreign shares — Direct vs Indirect Channels (ADRs, GDRs, IDRs, ETFs, MNCs)

- **Link from Step 1**: Shailaja doesn't want the headache of opening foreign demat accounts and filing foreign taxes — Dattatreya shows her the indirect menu.
- **Depth**: **Asked regularly** (`B4.5-3` ADR, plus `B4.4-1`/`B4.4-2`) — clear side-by-side channel table.
- **Core teaching points**:
  - **Direct channel**: opening foreign brokerage/demat accounts to buy foreign equities/bonds directly → requires FX conversion, foreign custody, and foreign tax filings (`B4.5f1`, `B4.5f2`).
  - **Indirect channels** (home-currency convenience, lower custody friction, but charge fund management fees) (`B4.5f1`, `B4.5f3`):
    - **ADRs (American Depositary Receipts)**: USD-denominated negotiable certificates issued by a US depositary bank representing underlying shares of a non-US company, traded on **US exchanges** (SEC-regulated). *Do NOT confuse ADR with RADR (Risk-Adjusted Discount Rate)* (`B4.5f1`, `B4.5f4`).
    - **GDRs (Global Depositary Receipts)**: trade outside the US on European/global exchanges (e.g., London, Luxembourg) (`B4.5f1`, `B4.5f4`). **IDRs** trade in India (`B4.5f1`).
    - **Global Mutual Funds & International ETFs**: ETFs trade intraday on domestic exchanges like stocks with **lower expense ratios** than active funds; **closed-end country funds** can trade at a premium or discount to NAV (unlike open-ended funds) (`B4.5f3`, `B4.5f7`).
    - **Domestic MNC shares**: indirect global exposure via overseas revenues, but empirically **less effective diversifiers** because they still correlate strongly with the home stock market (`B4.5f5`).

### Step 3: Pricing and measuring Mutual Funds — NAV & Holding-Period Return

- **Link from Step 2**: Shailaja picks an open-ended international mutual fund; Dattatreya shows Tejas how its daily price (NAV) and total return are calculated.
- **Depth**: **Asked VERY often** (`B4.5-1` ×3, `B4.5-2`, `B1.6-5` — **5 recalls**) — teach slowly with a worked calculator sum.
- **Core teaching points**:
  - **NAV (Net Asset Value)**: \$\text{NAV} = (\text{Market Value of Scheme Assets} - \text{Liabilities}) \div \text{Total Outstanding Units}\$, computed daily after deducting the **expense ratio**; international funds convert foreign holdings at closing FX rates (unhedged funds carry both equity + FX risk) (`B4.5f6`, `B4.5f8`).
  - **Open-ended vs Closed-end**: open-ended funds issue/redeem at **NAV** (less any exit load); closed-end funds trade at **market price** (`B4.5f8`).
  - **Holding-Period Return (%)**: \$\$\text{Return (%)} = \frac{\text{NAV}*{\text{end}} - \text{NAV}*{\text{start}} + \text{Dividend & Capital Gain Distributions}}{\text{NAV}_{\text{start}}} \times 100\$\$ *(Trap: never omit cash distributions, and ALWAYS divide by Beginning NAV, never Ending NAV!)* (`B4.5f8`).

### Step 4: Three faces of Foreign Exchange Exposure (and Hedging vs Speculating)

- **Link from Step 3**: Tejas raises his real-world bank worry: Varada imports precision Japanese valves with a contracted payable of **JPY 100 million due in 90 days** — which FX exposure is that?
- **Depth**: **Asked EVERY year** (`B4.6-1`, `B4.6-6`, `B4.6-8` — exact JPY 100M 90-day payable recalled 3 times!) — teach the 3-exposure distinction slowly with a 1-line diagnostic test.
- **Core teaching points**:
  - **Transaction exposure**: risk that FX movements alter the home-currency value of **contracted future FX receipts or payables** before settlement (e.g., JPY 100M payable due in 90 days) → affects **actual cash flows**; hedged via forwards, futures, or options (`B4.6f1`, `B4.6f2`).
  - **Translation (Accounting) exposure**: risk that FX shifts change the reported home-currency value of a foreign subsidiary's assets, liabilities, and equity on **consolidated balance sheets** → accounting risk, NOT an immediate cash-flow risk (`B4.6f1`, `B4.6f3`).
  - **Economic (Operating) exposure**: long-term strategic risk that unexpected FX shifts alter competitive position, demand, input costs, and PV of future operating cash flows — affects **even purely domestic firms** facing import competition (`B4.6f1`, `B4.6f4`).
  - **Hedging vs Speculating**: **Hedging** locks in future cash flows to eliminate unwanted FX risk (sacrificing upside gain to protect downside); **Speculating** deliberately keeps an open FX position to bet on currency moves (`B4.6f8`).

### Step 5: Political Risk, Country Risk, MIGA/ECGC & Country Risk Premium (CRP)

- **Link from Step 4**: Even if Varada hedges its currency, what if a host government changes laws, nationalises assets, or freezes foreign-exchange transfers?
- **Depth**: **Asked regularly** (`B4.6-4` ×2, `B4.6-5`, `B4.6-10`) — teach Political vs Country risk, mitigation tools, and the CRP formula clearly.
- **Core teaching points**:
  - **Political risk**: host leadership/policy shifts causing licensing barriers, currency inconvertibility, or expropriation/nationalisation (**macro** affects all foreign firms; **micro** targets one firm/industry) (`B4.6f5`).
  - **Country risk**: broader umbrella combining **political risk** + **sovereign/economic risk** (inflation spikes, BoP crisis, sovereign debt default, exchange transfer/repatriation freezes) — a commercially profitable unit can still fail to remit cash (`B4.6f6`).
  - **Mitigation**: political risk insurance (**MIGA / ECGC** — *trap: payout is often capped at book value, not full economic value*), local debt financing, local joint ventures, or deducting insurance premiums from annual cash flows (`B4.6f7`).
  - **Country Risk Premium (CRP)**: \$\text{CRP} = \text{Default Spread} \times (\sigma_{\text{CountryEquity}} \div \sigma_{\text{CountryBond}})\$ (*trap: never double-count CRP in both cash flows and discount rate!*) (`B4.6f9`).

### Step 6: Measuring Total Home-Currency Return & Risk of Foreign Investments

- **Link from Step 5**: At year-end, Shailaja's foreign equity fund rose +10% in US dollars, yet the dollar fell −12% against the rupee — did Varada make money or lose money?
- **Depth**: **Asked once directly** (`B4.7-1`, 2026-06) + core numerical — teach exact home-currency return and probability-weighted \$E(R)\$ with a worked calculator sum.
- **Core teaching points**:
  - Shailaja's words: *"Multiply what the foreign share grew by and what the foreign currency grew by — if the currency falls harder than the share rises, we lose rupees."*
  - **Exact Home-Currency Return**: \$(1 + R_h) = (1 + R_f)(1 + e)\$, i.e., \$R_h = R_f + e + (R_f \times e)\$ (`B4.7f1`; `B4.7f2` repeats this). Always include the cross-product \$(R_f \times e)\$; currency depreciation (\$e < 0\$) can turn a positive foreign return into a home-currency loss (`B4.7f1`, `B4.7f6`).
  - **Probability-Weighted Expected Return**: \$E(R) = \sum (p_i \times R_i)\$ where \$\sum p_i = 1.0\$ (`B4.7f8`).
  - **Total Risk & Diversification**: Standard deviation measures **total risk** (lower SD = lower uncertainty), whereas Beta measures only **systematic risk** (`B4.7f4`). **Unsystematic** (firm-specific) risk is diversifiable; **systematic** (domestic market) risk cannot be diversified domestically, yet international diversification reduces even domestic systematic risk by combining imperfectly correlated economies (`B4.7f5`, `B4.7f7`).
  - **Foreign Investment Variance**: \$\text{Var}(R_h) \approx \text{Var}(R_f) + \text{Var}(e) + 2,\text{Cov}(R_f, e)\$ — if local equity returns and currency moves are **negatively correlated**, FX moves can actually **reduce** total volatility (`B4.7f3`).

## 3. Confusions (5 Pairs)

1. **Transaction vs Translation Exposure**: Officers label a 90-day JPY 100M supplier payable as Translation exposure. **One-line test**: *Is real cash moving at settlement (90-day payable)? Transaction exposure. Just restating subsidiary balance sheets? Translation exposure.*
2. **ADR vs GDR (and ADR vs RADR)**: Officers mix up where ADRs/GDRs trade or confuse ADR with RADR. **One-line test**: *ADR = USD on US exchanges (SEC); GDR = outside US (Europe/London/Luxembourg); RADR = Risk-Adjusted Discount Rate.*
3. **Mutual Fund Return Denominator (Start vs End NAV)**: Officers divide by Ending NAV or forget dividends. **One-line test**: *Always add cash dividends/distributions to the gain, and ALWAYS divide by Beginning NAV.*
4. **Crude vs Exact Home-Currency Return**: Officers add `+10% − 12% = −2.0%`. **One-line test**: *Always multiply `(1 + Rf)(1 + e) − 1` (`1.10 × 0.88 − 1 = −3.20%`) — never drop the cross-product `Rf × e`.*
5. **LRS Cap (Per Year vs Per Transaction)**: Officers think USD 2,50,000 applies per remittance. **One-line test**: *RBI's LRS cap is USD 2,50,000 per resident individual per FINANCIAL YEAR.*

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: B13 Global Portfolio & Risk
  - **Global Diversification & Rules**
    - Low correlation cuts risk
    - FPI below 10% listed
    - LRS USD 2,50,000 yearly
    - DTAAs cut withholding drag
  - **Investment Channels**
    - Direct foreign brokerage accounts
    - ADR trades in US
    - GDR trades in Europe
    - ETFs lower expense ratios
  - **Mutual Fund Math**
    - NAV assets minus liabilities
    - Open-end trades at NAV
    - Return includes cash distributions
  - **FX & Country Risk**
    - Transaction contracted cash flows
    - Translation consolidates balance sheets
    - Economic long-term competitiveness
    - Country adds transfer risk
    - MIGA ECGC hedge politics
  - **Home Return & Risk**
    - Home return (1+Rf)(1+e)−1
    - Expected return Sum(pi×Ri)
    - SD total Beta systematic

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 (Mutual Fund Holding-Period Return)

- **Question**: Varada's global fund had a Beginning NAV of ₹40, paid ₹2 per unit in dividend distributions during the year, and ended at an Ending NAV of ₹46. Find the holding-period return (%).
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Capital gain + distribution: `46 − 40 + 2 = 8` (₹8/unit)
  2. Divide by Beginning NAV: `8 ÷ 40 = 0.20`
  3. Percentage: `0.20 × 100 = 20` → **20.00%**
- **Decision meaning**: Skipping the ₹2 dividend would understate return at 15%; dividing by Ending NAV (46) would wrongly give 17.39%.
- **Second way to check**: Capital appreciation = `6 ÷ 40 = 15%`; Dividend yield = `2 ÷ 40 = 5%`; Total = `15% + 5% = 20.00%`. Verified.

### Sum 2 (Exact Home-Currency Return When Foreign Currency Falls)

- **Question**: Varada invests in a foreign equity fund that earns \$R_f = +10%\$ in local currency, while the foreign currency depreciates by \$e = -12%\$ against INR. What is Varada's exact rupee return (\$R_h\$)?
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. `1 + 0.10 = 1.10`; `1 − 0.12 = 0.88`
  2. `1.10 × 0.88 = 0.968`
  3. `0.968 − 1 = −0.032` → **−3.20%** (a rupee loss!)
- **Decision meaning**: Currency depreciation turned a +10% overseas gain into a −3.20% loss in rupees.
- **Second way to check**: `R_f + e + (R_f × e) = +10% − 12% + (0.10 × −0.12 = −1.20%) = −3.20%`. Verified.

### Sum 3 (Country Risk Premium & Probability-Weighted Expected Return)

- **Question**: (a) A host country's sovereign default spread is 2.5%, its equity-market volatility (\$\sigma_{\text{eq}}\$) is 24%, and its sovereign bond volatility (\$\sigma_{\text{bond}}\$) is 15%. Find its Country Risk Premium (CRP). (b) A foreign fund has 50% chance of +16% return, 30% chance of +6%, and 20% chance of −4%. Find \$E(R)\$.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Volatility ratio: `24 ÷ 15 = 1.6`
  2. CRP: `2.5 × 1.6 = 4.0` → **4.00%**
  3. \$E(R)\$: `0.50 × 16 = 8`; `0.30 × 6 = 1.8`; `0.20 × (−4) = −0.8`; `8 + 1.8 − 0.8 = 9.0` → **9.00%**
- **Decision meaning**: CRP scales the bond spread up to equity risk (4.00%) — add it once to the discount rate, never double-count in cash flows. Probability-weighted expected return is 9.00%.
- **Second way to check**: Check weights `0.5 + 0.3 + 0.2 = 1.0`. CRP check: `4.0 ÷ 1.6 = 2.5%`. Verified.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case Study: Sahyadri Electronics Ltd., Bengaluru

Sahyadri Electronics Ltd. (Bengaluru) imports precision microchips from Tokyo and has a signed purchase contract requiring payment of **JPY 100 million in 90 days**. Its CFO fears JPY appreciation before settlement. Separately, Sahyadri's promoter invests USD 1,50,000 under RBI's LRS into an unhedged open-ended US Equity Mutual Fund at a Beginning NAV of ₹50; over the year the fund pays ₹3/unit in distributions and ends at NAV ₹57. Finally, Sahyadri is reviewing a power-grid contract in an emerging market that shows steady operating demand but faces sovereign debt stress and potential foreign-exchange transfer freezes.

- **Q1**: Which type of foreign exchange exposure does Sahyadri's contracted JPY 100 million payable due in 90 days represent?
  - **Answer**: **Transaction exposure** (contracted future FX cash flow before settlement) (`B4.6f1`, `B4.6f2`).
- **Q2**: Does the promoter's USD 1,50,000 overseas investment stay within RBI's annual LRS ceiling for a resident individual?
  - **Answer**: **Yes** — RBI's LRS limit is **USD 2,50,000 per financial year** per resident individual (`B4.4f8`).
- **Q3 (Typed / No-option numerical)**: Calculate the holding-period return (%) on the US Equity Mutual Fund.
  - **Answer**: `(57 − 50 + 3) ÷ 50 × 100 = 10 ÷ 50 × 100 = 20.00%` (`B4.5f8`).
- **Q4**: What broad category of risk must Sahyadri assess for the emerging-market contract facing sovereign stress and exchange-transfer restrictions?
  - **Answer**: **Country risk** (encompassing political + sovereign/economic transfer risk) (`B4.6f5`, `B4.6f6`).
- **Q5**: Name two ways Sahyadri can mitigate this political/country risk, and state one limitation of political risk insurance.
  - **Answer**: Mitigants: political risk insurance (**MIGA / ECGC**), local debt financing, or local joint ventures. Limitation: insured payout is often capped at **book value** rather than full economic value (`B4.6f7`).

### 5 Past-Exam Style Questions (Points Not Touched by the Case)

1. **Channel Identification**: An Indian investor wants to buy shares of a Japanese automaker listed on the New York Stock Exchange in US dollars via a US depositary bank. What instrument is this?
   - **Answer**: **American Depositary Receipt (ADR)** (`B4.5f4`).
2. **FPI Statutory Threshold**: Under Rule 2(t) of the FEMA (Non-debt Instruments) Rules, 2019, what equity ownership threshold defines Foreign Portfolio Investment (FPI) in a listed Indian company?
   - **Answer**: **Below 10%** of post-issue paid-up share capital (fully diluted) or below 10% of each series of equity instruments (`B4.4f3`).
3. **Domestic MNC Diversification Trap**: Why is buying shares of domestic Multinational Corporations (MNCs) empirically less effective for international diversification than buying foreign equities directly?
   - **Answer**: Domestic MNC stocks still correlate strongly with the home stock market (`B4.5f5`).
4. **FX-Equity Covariance**: Under what condition can exchange-rate fluctuations actually **reduce** the total home-currency volatility of a foreign investment?
   - **Answer**: When local equity returns and exchange-rate movements are **negatively correlated** (\$\text{Cov}(R_f, e) < 0\$) (`B4.7f3`).
5. **Economic vs Translation Exposure**: A purely domestic Indian textile mill with no exports or foreign subsidiaries loses customers because a depreciating Chinese yuan makes imported fabric cheaper. Which FX exposure is this?
   - **Answer**: **Economic (Operating) exposure** (`B4.6f4`).

## 7. Homework (Bridges to B14)

- Dattatreya has shown Shailaja how to measure a foreign stock's return and total risk, yet Tejas points to an Indian listed pump-maker's share and asks: *"Wait — if we can diversify firm-specific risk away, what **exact** return is fair for taking only market risk, and what if one market factor isn't enough?"* (Answered in **B14's opening**.)

## 8. Machine-Checked Coverage Table (B13)

```
lesson,step,fids,qids
B13,1,B4.4f1 B4.4f2 B4.4f3 B4.4f4 B4.4f5 B4.4f6 B4.4f7 B4.4f8,B4.3-19 B4.4-1 B4.4-2
B13,2,B4.5f1 B4.5f2 B4.5f3 B4.5f4 B4.5f5 B4.5f7,B4.5-3
B13,3,B4.5f6 B4.5f8,B1.6-5 B4.5-1 B4.5-2
B13,4,B4.6f1 B4.6f2 B4.6f3 B4.6f4 B4.6f8,B4.6-1 B4.6-6 B4.6-8
B13,5,B4.6f5 B4.6f6 B4.6f7 B4.6f9,B4.6-4 B4.6-5 B4.6-10
B13,6,B4.7f1 B4.7f3 B4.7f4 B4.7f5 B4.7f6 B4.7f7 B4.7f8,B4.7-1
B13,SAME,B4.7f2,
```

---

# Class B14: What return is fair? CAPM and arbitrage pricing

## 1. Goal & Opening

- **Goal**: Price the fair required return on any stock, portfolio, or project using CAPM (forward and reverse Beta/MRP sums, SML alpha) and multi-factor Arbitrage Pricing Theory (APT), without falling into the Market Return vs Market Risk Premium trap.
- **Opening (Module B Story — Varada Tools Limited, Haveri)**: Answering B13's homework question, **Shailaja** sits with **Dattatreya** and **Tejas** to settle a heated debate: Varada's shareholders want a 16% return, while Mandovi Bank says Indian G-Secs pay 6% and the stock market averages 14%. Tejas asks: *"How do we decide whether 16% is fair or greedy — and what if inflation, GDP, and interest rates each push Varada's risk separately?"* Dattatreya draws a single straight line on the notepad: *"First, one market factor — CAPM. Then, multiple macro factors — APT."*

## 2. Steps (6 Steps)

### Step 1: What return is fair? CAPM Pioneers, Risk-Free Rate & the CAPM Equation

- **Link from opening**: Shailaja wants one clean benchmark return for taking non-diversifiable market risk.
- **Depth**: **Asked EVERY exam — massive anchor** (**22 questions**: `B4.8-2` ×5, `B4.8-7`, `B4.8-8` ×2, `B4.8-9` ×4, `B4.8-31`, `B4.8-32`, plus no-option & reverse recalls) — teach slowly with Shailaja's words, forward + reverse sums, and the #1 `Rm` vs `MRP` trap!
- **Core teaching points**:
  - **Pioneers (1960s)**: **William Sharpe (1964)**, **John Lintner (1965)**, and **Jan Mossin (1966)** (`B4.8f1`, `B4.8f2`).
  - **Only systematic risk is rewarded**: CAPM prices **systematic (non-diversifiable/market) risk** measured by Beta (\$\beta\$), NOT total risk (standard deviation) or unsystematic risk (`B4.8f1`, `B4.8f9`).
  - Shailaja's words: *"Start with what safe government bonds pay, then add a market bonus scaled up or down by how wildly our stock swings with the market."*
  - **CAPM Equation**: \$\$E(R_i) = R_f + \beta_i \times [E(R_m) - R_f]\$\$ where \$R_f\$ = risk-free rate (sovereign **Treasury bills / G-Secs**, where \$\beta = 0\$ earns \$R_f\$), and \$[E(R_m) - R_f]\$ = **Equity Market Risk Premium (MRP)** (`B4.8f1`, `B4.8f3`, `B4.8f9`).
  - **Reverse CAPM** (frequently tested without options): \$\beta_i = \dfrac{E(R_i) - R_f}{E(R_m) - R_f}\$.
  - **#1 Exam Trap**: check whether the question gives **Market Return (\$R_m\$)** (must subtract \$R_f\$) OR **Market Risk Premium (\$R_m - R_f\$)** (do NOT subtract \$R_f\$ again!) (`B4.8f1`, `B4.8f3`).

### Step 2: Measuring Systematic Risk — Beta (\$\text{Cov}/\text{Var}\$) & Portfolio Beta

- **Link from Step 1**: Tejas knows how to plug Beta into CAPM; now he asks where Beta comes from, what Beta = 1.3 vs 0.7 means, and how to find the Beta of a whole portfolio.
- **Depth**: **Asked often** (`B4.8-14`, `B4.8-19`, `B4.8-22`, `B4.8-24`, `B4.8-28` — **5 questions**) — teach with clear numerical scale and weighted-average portfolio rule.
- **Core teaching points**:
  - **Beta Formula**: \$\beta_i = \dfrac{\text{Cov}(R_i, R_m)}{\text{Var}(R_m)}\$ (`B4.8f1`, `B4.8f4`).
  - **Interpreting Beta** (`B4.8f4`):
    - \$\beta = 1\$: moves in line with the market;
    - \$\beta > 1\$: higher volatility (**aggressive**);
    - \$\beta < 1\$: lower volatility (**defensive**);
    - \$\beta = 0\$: risk-free (earns \$R_f\$ even if its total standard deviation is non-zero).
  - **Portfolio Beta**: market-value **weighted average** of individual betas: \$\beta_p = \sum (w_i \times \beta_i)\$ where \$\sum w_i = 1\$ (*never take a simple unweighted average when weights differ!*) (`B4.8f10`).

### Step 3: Security Market Line (SML vs CML), Alpha, Assumptions, Roll's Critique & Project RADR

- **Link from Step 2**: Dattatreya plots CAPM on a graph and shows Shailaja how to spot a cheap stock — and why Varada shouldn't use its own WACC for a risky new venture.
- **Depth**: **Asked very often in CAPM cases** (`B4.8-1` recalled **13 times**, plus `B4.8-3` ×4, `B4.8-4`, `B4.8-5`, `B4.8-18`, `B4.8-21`, `B4.3-4` — **7 questions**) — teach SML vs CML and Above/Below SML slowly; summarize assumptions & drawbacks cleanly.
- **Core teaching points**:
  - **Security Market Line (SML)**: graphs **Beta** on X-axis vs **Expected Return** on Y-axis for **all assets** (whereas **CML** uses **total risk / SD** on X-axis for **efficient portfolios only**) (`B4.8f5`).
    - **Above SML**: expected return > required CAPM return → **undervalued** (positive alpha → **BUY**) (`B4.8f5`).
    - **Below SML**: expected return < required CAPM return → **overvalued** (negative alpha → **SELL**) (`B4.8f5`).
  - **Key CAPM Assumptions**: frictionless/perfect markets (no taxes, no transaction costs, unrestricted short selling), homogeneous expectations, single-period horizon, normal returns, borrowing/lending at \$R_f\$ (`B4.8f6`).
  - **Major Drawbacks (Stephen Ross & Roll's Critique 1977)**: single market risk factor, static/constant beta, homogeneous expectations, and **Roll's Critique (1977)**: the true market portfolio includes all global assets and cannot be observed (`B4.8f7`).
  - **Capital Budgeting RADR**: CAPM sets a project's **Risk-Adjusted Discount Rate (RADR)** using the **project's** systematic beta rather than the firm's overall WACC (using firm WACC for a higher-beta project wrongly accepts value-destroying risky projects) (`B4.8f8`).

### Step 4: Why one factor isn't enough — Arbitrage, Law of One Price & Stephen Ross's APT (1976)

- **Link from Step 3**: Shailaja spots Roll's Critique immediately: *"One market index can't capture inflation, interest rates, and GDP all at once!"* Dattatreya introduces **Stephen Ross's Arbitrage Pricing Theory (1976)**.
- **Depth**: **Asked often** (`B4.9-2` ×2, `B4.9-3`, `B4.9-4`, `B4.9-5`, `B4.9-10` — **5 questions**) — teach the no-arbitrage rule ("buy cheap, short costly") with a live Mumbai-vs-London example.
- **Core teaching points**:
  - **Author & Year**: **Stephen A. Ross (1976)**, *"The Arbitrage Theory of Capital Asset Pricing"* (`B4.9f1`, `B4.9f2`).
  - **No-Arbitrage Assumption & Law of One Price**: assets with identical factor-risk exposures must offer identical expected returns; if not, arbitrageurs **buy (go long) in the cheaper market and simultaneously sell (go short) in the costlier market** for riskless profit (e.g., buy at ₹980 in Mumbai, short at ₹1,020 in London) (`B4.9f1`, `B4.9f4`).
  - **Five Key APT Assumptions**: (1) separation of systematic factor risk and diversifiable unsystematic risk (\$\varepsilon_i \to 0\$ in diversified portfolios), (2) efficient markets, (3) rational expectations, (4) absence of arbitrage opportunities, (5) investor rationality (`B4.9f5`). Unlike CAPM, APT does **NOT** require a single market portfolio or mean-variance utility (`B4.9f4`).

### Step 5: Multi-Factor Math — The APT Equation & Factor Betas

- **Link from Step 4**: Now Dattatreya replaces CAPM's single Beta with four macroeconomic factor betas (GDP, inflation, gold, Sensex) on his basic calculator.
- **Depth**: **Asked often** (`B4.9-8` ×2, `B4.9-7`, `B4.9-9`, `B4.9-11`, `B2.3-11` — **5 questions**) — teach slowly with a 4-factor worked sum (including a negative factor beta!).
- **Core teaching points**:
  - **APT Expected Return Equation**: \$\$E(R_i) = R_f + \beta_{i1}\lambda_1 + \beta_{i2}\lambda_2 + \dots + \beta_{ik}\lambda_k\$\$ where \$\beta_{ij}\$ = **factor sensitivity (factor beta)** of asset \$i\$ to systematic factor \$j\$, and \$\lambda_j\$ (or \$\text{RP}_j\$) = **factor risk premium** for factor \$j\$ (realised form adds idiosyncratic error \$\varepsilon_i\$) (`B4.9f3`, `B4.9f9`).
  - **CAPM as a special case**: CAPM is simply the single-factor special case of APT where the sole factor is the market risk premium (`B4.9f9`).
  - **Traps**: each factor has its own beta AND its own risk premium \$\lambda_j\$; use **factor risk premium** (not total factor return), watch **negative signs** on betas, and NEVER forget to add \$R_f\$ (`B4.9f3`, `B4.9f9`).

### Step 6: CAPM vs APT Head-to-Head — Strengths, Criticisms, Fama-French & Uses

- **Link from Step 5**: Tejas asks: *"If APT is more flexible than CAPM, why do banks still use CAPM every day?"*
- **Depth**: **Asked regularly** (`B4.9-1` ×8, `B4.9-6`, `B4.8-16` — **3 questions**) — crisp side-by-side comparison card.
- **Core teaching points**:
  - **Main weakness of APT**: APT allows multiple macro factors (inflation, GDP, interest rates, credit spreads) but does **NOT specify WHICH factors or HOW MANY factors** to use (`B4.9f6`).
  - **Empirical criticisms of APT**: data limitations, model misspecification (wrong factors), time-varying factor betas, factor redundancy/correlation, and market-efficiency frictions limiting arbitrage (`B4.9f7`).
  - **Fama-French Three-Factor Model**: operationalises multi-factor pricing with three concrete factors — **Market, Size (SMB), and Value (HML)** (`B4.9f7`).
  - **Practical uses & limit**: multi-factor asset allocation, cost of capital estimation, and fund-manager performance evaluation (regressing fund returns on systematic factors); APT is a **single-period linear model** and cannot directly price nonlinear derivatives (`B4.9f8`).

## 3. Confusions (5 Pairs)

1. **Market Return (\$R_m\$) vs Market Risk Premium (\$R_m - R_f\$)**: Officers subtract \$R_f\$ even when the question already says "Market Risk Premium = 7%". **One-line test**: *Read the exact phrase: "Market Return" → subtract \$R_f\$; "Market Risk Premium" → multiply by Beta directly!*
2. **SML vs CML**: Officers swap the X-axes and asset scopes. **One-line test**: *SML = Beta on X-axis, ALL assets; CML = Standard Deviation (total risk) on X-axis, EFFICIENT portfolios only.*
3. **Above SML vs Below SML**: Officers think "above the line = overpriced". **One-line test**: *Above SML means the stock gives MORE return than required → cheap (**undervalued**, BUY); below SML → **overvalued** (SELL).*
4. **Portfolio Beta (Weighted vs Simple Average)**: Officers average two betas equally when weights are 70%/30%. **One-line test**: *Always multiply each security's beta by its market-value weight (\$\sum w_i \beta_i\$).*
5. **CAPM vs APT Core Foundation**: Officers think APT also needs a single market portfolio. **One-line test**: *CAPM = 1 market factor + market portfolio; APT = multiple unspecified macro factors + No-Arbitrage (Law of One Price).*

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: B14 CAPM & APT
  - **CAPM Core Formula**
    - Sharpe Lintner Mossin 1960s
    - Prices systematic risk only
    - Rf plus Beta×MRP
    - Watch Rm vs MRP
  - **Beta & SML**
    - Beta equals Cov/Var
    - Above 1 aggressive stock
    - Portfolio beta weighted average
    - Above SML undervalued buy
    - Roll's critique unobservable market
  - **Arbitrage & APT (1976)**
    - Stephen Ross 1976 model
    - Buy cheap short costly
    - Law of One Price
    - Multiple macro factor betas
  - **APT Criticisms & Uses**
    - Factors unspecified in APT
    - Fama-French Market SMB HML
    - Linear cannot price derivatives

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 (Forward CAPM & Reverse Beta — Varada's Cost of Equity)

- **Question**: (a) Risk-free G-Sec rate is 6%, expected market return is 14%, and Varada's equity beta is 1.3. Find Varada's required return (\$K_e\$). (b) If another pump maker has \$K_e = 12%\$, \$R_f = 6%\$, and Market Risk Premium = 8%, find its Beta.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Part (a) MRP: `14 − 6 = 8` (8%); Beta × MRP: `1.3 × 8 = 10.4`; Add \$R_f\$: `6 + 10.4 = 16.4` → **16.40%**
  2. Part (b) Excess return: `12 − 6 = 6`; Divide by MRP (already 8%, do NOT subtract 6!): `6 ÷ 8 = 0.75` → **\$\beta = 0.75\$** (defensive)
- **Decision meaning**: Varada's fair equity return is 16.40%; the peer with \$\beta = 0.75\$ is defensive and requires only 12%.
- **Second way to check**: Part (a) `(1 − 1.3) × 6 + 1.3 × 14 = −1.8 + 18.2 = 16.40%`. Part (b) `6 + 0.75 × 8 = 6 + 6 = 12.00%`. Verified.

### Sum 2 (Portfolio Beta — Weighted Average)

- **Question**: Varada's treasury puts ₹3 crore (60%) into Stock A (\$\beta = 1.5\$) and ₹2 crore (40%) into Stock B (\$\beta = 0.5\$). Find the Portfolio Beta.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. `0.60 × 1.5 = 0.90`; `0.40 × 0.5 = 0.20`
  2. `0.90 + 0.20 = 1.10` → **\$\beta_p = 1.10\$**
- **Decision meaning**: A simple unweighted average would wrongly give 1.00; weighting by rupee value shows the portfolio is slightly aggressive (\$\beta = 1.10\$).
- **Second way to check**: `(3 × 1.5 + 2 × 0.5) ÷ 5 = (4.5 + 1.0) ÷ 5 = 5.5 ÷ 5 = 1.10`. Verified.

### Sum 3 (Four-Factor APT with a Negative Beta)

- **Question**: Risk-free rate is 3%. A stock has four macro factor exposures: GDP (\$\beta = 0.6\$, RP = 4%), Inflation (\$\beta = 0.8\$, RP = 2%), Gold (\$\beta = -0.7\$, RP = 5%), and Sensex (\$\beta = 1.3\$, RP = 9%). Calculate its APT expected return.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. GDP: `0.6 × 4 = 2.4`; Inflation: `0.8 × 2 = 1.6`
  2. Gold (negative!): `0.7 × 5 = 3.5` → **−3.5**
  3. Sensex: `1.3 × 9 = 11.7`
  4. Sum with \$R_f\$: `3 + 2.4 + 1.6 − 3.5 + 11.7 = 15.2` → **15.20%**
- **Decision meaning**: Combining all four macro sensitivities yields a 15.20% fair return; forgetting the minus sign on Gold would wrongly inflate return to 22.20%.
- **Second way to check**: Positives = `3 + 2.4 + 1.6 + 11.7 = 18.7`; minus `3.5` = `15.20%`. Verified.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case Study: Tungabhadra Capital Advisors, Mumbai

An equity analyst at Tungabhadra Capital Advisors (Mumbai) is pricing two Indian equities and a portfolio. The 91-day Treasury bill yield (\$R_f\$) is 6%, and the expected equity **Market Risk Premium** is 7%. Stock X has a Beta of 1.2 and an analyst-forecast return of 16.0%. Stock Y has a Beta of 0.8. A client holds 75% in Stock X and 25% in Stock Y. Separately, the analyst runs a 3-factor APT model (\$R_f = 5%\$) for Stock Z: Industrial Production (\$\beta = 1.0\$, RP = 4%), Interest Rates (\$\beta = -0.5\$, RP = 2%), and Inflation (\$\beta = 0.6\$, RP = 3%).

- **Q1 (Typed / No-option numerical)**: Calculate the CAPM required return for Stock X (in %).
  - **Answer**: `6% + 1.2 × 7% = 6% + 8.4% = 14.40%` *(MRP is already 7% — do NOT subtract 6%!)* (`B4.8f1`, `B4.8f3`).
- **Q2**: Based on Q1 and Stock X's forecast return of 16.0%, where does Stock X plot relative to the Security Market Line (SML), and what is the recommendation?
  - **Answer**: **Above the SML** (alpha = +1.6%) → **Undervalued → BUY** (`B4.8f5`).
- **Q3 (Typed / No-option numerical)**: Calculate the Portfolio Beta for the client's 75% Stock X / 25% Stock Y portfolio.
  - **Answer**: `(0.75 × 1.2) + (0.25 × 0.8) = 0.90 + 0.20 = 1.10` (`B4.8f10`).
- **Q4 (Typed / No-option numerical)**: Calculate the APT expected return for Stock Z (in %).
  - **Answer**: `5% + (1.0 × 4%) + (−0.5 × 2%) + (0.6 × 3%) = 5 + 4 − 1 + 1.8 = 9.80%` (`B4.9f3`).
- **Q5**: If a cross-listed share trades simultaneously at ₹980 in Mumbai and ₹1,020 in London (after FX parity, negligible costs), what is the rational arbitrage action?
  - **Answer**: **Buy (go long) in Mumbai at ₹980** and **simultaneously short-sell in London at ₹1,020** for a ₹40 riskless arbitrage profit (`B4.9f1`, `B4.9f4`).

### 5 Past-Exam Style Questions (Points Not Touched by the Case)

1. **Roll's Critique (1977)**: What is the central objection raised by Roll's Critique against testing CAPM empirically?
   - **Answer**: The true market portfolio must include all global risky assets and is **unobservable** in practice (`B4.8f7`).
2. **CAPM vs WACC in Capital Budgeting**: Why is using a firm's overall WACC to evaluate a new division with a much higher systematic Beta flawed?
   - **Answer**: Firm WACC understates the true risk of the higher-beta project, leading the company to wrongly accept value-destroying risky projects; CAPM provides a project-specific RADR (`B4.8f8`).
3. **APT's Main Practical Weakness**: What is the biggest theoretical/practical limitation of Stephen Ross's APT compared to CAPM, and which model operationalises multi-factor pricing with three named factors?
   - **Answer**: APT does **not specify which factors or how many factors** to use (`B4.9f6`); the **Fama-French Three-Factor Model** operationalises it with **Market, Size (SMB), and Value (HML)** (`B4.9f7`).
4. **Zero-Beta Asset**: A risky security has a high total standard deviation (25%) but a Beta of 0 relative to the market. Under CAPM, what expected return should it earn?
   - **Answer**: Exactly the **risk-free rate (\$R_f\$)**, because only systematic risk (Beta) is rewarded (`B4.8f4`).
5. **APT Derivative Limitation**: Can standard single-period linear APT directly price nonlinear derivative payoffs such as options?
   - **Answer**: **No** — APT is a single-period linear model and cannot directly price nonlinear derivatives (`B4.9f8`).

## 7. Homework (Bridges to B15)

- Shailaja now has a fair CAPM/APT discount rate for Varada's new pump line, yet she turns to Dattatreya with one uneasy thought: *"Our cash-flow forecast assumes everything goes to plan — what if steel prices jump 15% or pump sales fall 20% next year? How do we test what can go wrong before we sign?"* (Answered in **B15's opening**.)

## 8. Machine-Checked Coverage Table (B14)

```
lesson,step,fids,qids
B14,1,B4.8f1 B4.8f2 B4.8f3 B4.8f9,B4.3-2 B4.8-2 B4.8-6 B4.8-7 B4.8-8 B4.8-9 B4.8-10 B4.8-11 B4.8-12 B4.8-13 B4.8-15 B4.8-17 B4.8-20 B4.8-23 B4.8-25 B4.8-26 B4.8-27 B4.8-29 B4.8-30 B4.8-31 B4.8-32 B4.8-33
B14,2,B4.8f4 B4.8f10,B4.8-14 B4.8-19 B4.8-22 B4.8-24 B4.8-28
B14,3,B4.8f5 B4.8f6 B4.8f7 B4.8f8,B4.3-4 B4.8-1 B4.8-3 B4.8-4 B4.8-5 B4.8-18 B4.8-21
B14,4,B4.9f1 B4.9f2 B4.9f4 B4.9f5,B4.9-2 B4.9-3 B4.9-4 B4.9-5 B4.9-10
B14,5,B4.9f3 B4.9f9,B2.3-11 B4.9-7 B4.9-8 B4.9-9 B4.9-11
B14,6,B4.9f6 B4.9f7 B4.9f8,B4.8-16 B4.9-1 B4.9-6
```

---

## End-of-Pack Editorial Notes (B13 & B14)

- **Does any class need something taught later?**
  - Neither **B13** nor **B14** depends on later classes; B13 builds cleanly on B11's FX parity (`B4.6-5`), and B14 builds directly on B13's systematic-vs-unsystematic risk distinction (`B4.7f5`).
- **Is a class too full or too thin?**
  - **B13** (33 facts, 14 questions) is **slightly full** across four distinct themes (FPI/LRS rules, channels/mutual funds, FX/country risk, and return/variance math), though each theme is concise and practical.
  - **B14** (19 facts, 47 questions) is **ideally sized** — compact theory paired with heavy exam drill value on CAPM, Beta, SML, and APT numericals.
