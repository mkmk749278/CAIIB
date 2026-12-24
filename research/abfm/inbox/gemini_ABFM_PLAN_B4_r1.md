# CAIIB ABFM — Class Plans: B11 to B12 (ABFM_PLAN_B4 · r1 · Part 1 of 2)

## Input Verification (All 8 Files in `ABFM_PLAN_B4` Read & Checked)

- **`B11_facts.csv`**: **30 rows**, last id `B4.3f9` (matches request)
- **`B11_questions.csv`**: **59 rows**, last id `B5.9-5` (matches request)
- **`B12_facts.csv`**: **30 rows**, last id `B4.13f8` (matches request)
- **`B12_questions.csv`**: **8 rows**, last id `B4.13-5` (matches request)
- **`B13_facts.csv`**: **33 rows**, last id `B4.7f8` (matches request — planned in Part 2)
- **`B13_questions.csv`**: **14 rows**, last id `B4.7-1` (matches request — planned in Part 2)
- **`B14_facts.csv`**: **19 rows**, last id `B4.9f9` (matches request — planned in Part 2)
- **`B14_questions.csv`**: **47 rows**, last id `B4.9-11` (matches request — planned in Part 2)
- **Additional references checked**: `story.md` (Module B story: Varada Tools Limited, Haveri — Shailaja, Dattatreya, Tejas) and `CAIIB/_gemini/handoff/ABFM_PATTERN/from_gemini.md` (r1 examiner pattern: multi-year IRP compounding, no-option typed spot/forward sums, cross-country multiplicative RADR, and hidden intermediate steps).

---

# Class B11: A project abroad: two currencies, one decision

## 1. Goal & Opening

- **Goal**: Project future exchange rates and cross-currency quotes, convert foreign-currency cash flows or discount rates consistently without mixing currencies, and price blocked funds and foreign-currency loans accurately.
- **Opening (Module B Story — Varada Tools Limited, Haveri)**: After checking what the new pump line does for Haveri's town (B10), **Shailaja** receives a surprise email from Nairobi: a Kenyan farm-equipment distributor wants Varada Tools Limited to set up a small pump-assembly plant in Kenya, priced and paid in US dollars. **Dattatreya** pulls out his basic calculator and immediately stops Shailaja: *"This isn't Haveri. Our rupees earn 8% here while dollars earn 4% abroad, two tax laws apply, and Kenya could restrict remittances."* **Tejas** (Mandovi Bank) leans in: *"Can't we just convert every dollar at today's ₹80 rate and discount at Varada's Indian WACC?"* Dattatreya shakes his head: *"Do that and you'll misprice the whole project. Today we learn how two currencies make one clean decision."*

## 2. Steps (7 Steps)

### Step 1: Why an offer from Kenya is not a Haveri project (FDI types, motives, pillars & Indian statutes)

- **Link from opening**: Tejas wants to know what legally makes a Nairobi plant "FDI" rather than buying foreign shares, and which Indian laws he must check before lending.
- **Depth**: **Asked regularly** (`B4.1-1`, `B4.1-2`, `B4.1-3`) — teach Greenfield vs Brownfield, FDI vs FPI 10% threshold, and the two Indian statutes clearly; summarize FDI types and 3 pillars on a crisp card.
- **Core teaching points**:
  - **FDI vs FPI (RBI rule)**: **FDI** = investment in an unlisted Indian company OR **≥ 10%** of post-issue paid-up equity capital (fully diluted) of a listed Indian company; **< 10%** in a listed company is **FPI** (volatile "hot money", whereas FDI is stable medium-to-long-term capital that strengthens BoP and transfers technology) (`B4.1f2`, `B4.1f4`).
  - **FDI Types**: **Horizontal** (same business line abroad to access local markets/cut trade barriers), **Vertical** (upstream/downstream supply chain), **Conglomerate** (unrelated business for diversification) (`B4.1f3`).
  - **Greenfield vs Brownfield**: **Greenfield FDI** = building a brand-new plant/subsidiary from scratch (new capacity/jobs, slower launch); **Brownfield FDI** = acquiring, merging with, or leasing an existing foreign enterprise (immediate market access). *Do NOT confuse Greenfield FDI with Green Finance (Module D6)* (`B4.1f8`).
  - **Motives & step-by-step path**: lower-cost factors + untapped foreign markets + geographic diversification; firms typically move: `exports → sales subsidiary → licensing → foreign production` (`B4.1f5`).
  - **Why domestic NPV fails & Three Pillars beyond NPV**: cross-border projects face dual tax regimes, FX fluctuations, subsidised host debt, and blocked funds (`B4.1f1`, `B4.1f7`). Check **Political Stability** (expropriation), **Legal Validity** (dual laws & repatriation), and **Economic Feasibility** (`B4.1f6`). Parent viewpoint (repatriable home-currency cash flows) is decisive (`B4.1f1`).
  - **Primary Indian Statutes**: **FEMA, 1999** (ECBs, FDI/FPI, forex compliance via RBI) and **Income-tax Act, 2025** (effective 1 April 2026, replacing Income-tax Act, 1961 for corporate direct tax; Tax Year replaces PY/AY) — NOT Factories Act or SEBI (`B4.1f9`).

### Step 2: Predicting tomorrow's exchange rate — Spot, Forward, IRP, and PPP

- **Link from Step 1**: Shailaja clears the legal check; now Dattatreya must forecast what 1 USD will cost in rupees in Year 1 and Year 2 instead of guessing today's ₹80 forever.
- **Depth**: **Asked EVERY exam — #1 numerical in B11** (**32 questions** including `B4.2-1` ×19, `B4.2-6` ×6, `B4.3-1` ×7) — teach slowly with Shailaja's intuition, direct-quote numerator rule, and 2-year compounding on a basic calculator.
- **Core teaching points**:
  - **Spot vs Forward**: **Spot rate (\$S_0\$)** = immediate delivery (interbank settlement typically **T+2 business days**); **Forward rate (\$F_t\$)** locks in a rate today for future delivery (`B4.2f3`).
  - Shailaja's words: *"If India pays higher interest (or has higher inflation) than the US, the rupee must weaken over time so nobody gets a free lunch by parking money in India."*
  - **Interest Rate Parity (IRP)** (direct quote: Home per 1 Foreign, e.g., INR/USD): \$\$F_t = S_0 \times \left(\frac{1 + r_{\text{home}}}{1 + r_{\text{foreign}}}\right)^t\$\$ Higher-interest currency trades at a **forward discount** (depreciates); lower-interest currency trades at a **forward premium** (`B4.2f1`, `B4.2f8`). Approximate forward premium/discount \$\approx r_{\text{home}} - r_{\text{foreign}}\$ (`B4.2f8`).
  - **Purchasing Power Parity (PPP)** (using expected inflation): \$\$E(S_t) = S_0 \times \left(\frac{1 + i_{\text{home}}}{1 + i_{\text{foreign}}}\right)^t\$\$ Higher-inflation currency is expected to depreciate (`B4.2f4`). Always match the **numerator currency of \$S_0\$** (INR in INR/USD) with the **numerator rate** (\$r_{\text{IN}}\$ or \$i_{\text{IN}}\$).

### Step 3: Cross-currency quotes and the real cost of a "cheap" foreign loan

- **Link from Step 2**: The Kenyan supplier quotes equipment in Euros while Varada's bank only quotes USD/INR and EUR/USD — and a foreign bank offers a tempting 4% USD loan instead of an 8% rupee loan.
- **Depth**: **Asked regularly** (`B4.2-4` ×3, `B4.2-5` ×3) — teach both formulas cleanly with unit-cancellation check and calculator sum.
- **Core teaching points**:
  - **Cross-Currency Chain Rule** (`B4.2f12`; `B4.2f9` repeats the base rule):
    - **Multiply** when the vehicle currency (USD) cancels diagonally: \$\text{EUR/INR} = (\text{USD/INR}) \times (\text{EUR/USD})\$; \$\text{Bid} = \text{Bid}_1 \times \text{Bid}_2\$, \$\text{Ask} = \text{Ask}_1 \times \text{Ask}_2\$.
    - **Divide** when both quotes share the **same base currency** (e.g., USD/INR and USD/JPY): \$\text{JPY/INR} = (\text{USD/INR}) \div (\text{USD/JPY})\$; for two-way quotes, \$\text{Bid} = \text{Bid}*{\text{num}} \div \text{Ask}*{\text{den}}\$ and \$\text{Ask} = \text{Ask}*{\text{num}} \div \text{Bid}*{\text{den}}\$.
  - **Effective Home-Currency Cost of Foreign Borrowing** (`B4.2f10`): \$\$k_h = (1 + k_f)(1 + e) - 1\$\$ where \$k_f\$ = foreign interest rate and \$e\$ = % appreciation of the foreign currency against home currency. A "cheap" 4% USD loan becomes expensive if USD appreciates 5% against INR!

### Step 4: Two roads to the exact same NPV — Home Currency vs Foreign Currency Approach

- **Link from Step 3**: Dattatreya has the forward rates; now Tejas asks whether to convert USD cash flows into rupees first, or compute USD NPV first and convert at the end.
- **Depth**: **Asked very often** (`B4.2-2` ×6, `B4.2-3` ×4, plus `B4.2-16`, `B4.2-19`, `B4.3-13`, `B4.3-14`, `B4.3-17`, `B4.3-18` — **8 questions**) — teach slowly side-by-side with the golden "never mix" rule.
- **Core teaching points**:
  - **Home Currency Approach**: convert each year's foreign cash flow to home currency using expected forward/spot rates (\$F_t\$ or \$S_t\$), then discount at the **home-currency discount rate (\$r_h\$)** (`B4.2f2`, `B4.2f5`).
  - **Foreign Currency Approach**: discount foreign cash flows at the **foreign-currency discount rate (\$r_f\$)** to get Foreign NPV, then convert that NPV to home currency at **today's spot rate (\$S_0\$)** (`B4.2f2`, `B4.2f6`).
  - **Equivalence & Trap**: when IRP and International Fisher Effect (IFE) hold, **both approaches yield the EXACT same home-currency NPV** (`B4.2f2`, `B4.2f6`). When parity does not hold in practice, results can differ (`B4.2f7`). **Golden rule**: NEVER mix foreign cash flows with a home discount rate (or home cash flows with a foreign discount rate) (`B4.2f2`, `B4.2f7`).

### Step 5: When Kenya freezes part of our cash — Blocked-Funds Valuation Rule

- **Link from Step 4**: What if Kenya lets Varada remit 60% of profits every year, but freezes the remaining 40% inside a local account until Year 4?
- **Depth**: **Asked once** (`B4.2-17`, 2025) — one sharp rule + quick calculator illustration.
- **Core teaching points**:
  - **Blocked-funds rule**: cash flows trapped by host exchange controls earn 0% (or the permissible local reinvestment rate) while blocked, and are **discounted to parent PV only from the future year in which they are actually released/repatriated** (`B4.2f13`). Never discount blocked cash in the year it is merely earned on paper.

### Step 6: Translating the discount rate across borders — IFE & Multiplicative Cross-Country RADR

- **Link from Step 5**: To run the Foreign Currency Approach in Step 4, Dattatreya knows Varada's Indian required return (12%), so how does he translate 12% into a fair US-dollar discount rate?
- **Depth**: **Asked very often** (**13 questions**: `B4.3-5`, `B4.3-7` ×3, `B4.3-8` ×3, `B4.3-9`, `B4.3-10`, `B4.3-26`, `B4.3-27`, `B4.3-29`, `B4.3-32`, `B4.3-33`, `B4.3-34`, `B5.8-1`, `B5.9-5`) — teach slowly with both exact multiplicative IFE/RADR and Fisher linear approximation.
- **Core teaching points**:
  - **Exact International Fisher Effect (IFE)**: \$\$(1 + r_f) = (1 + r_h) \times \frac{1 + i_f}{1 + i_h} \quad \text{or} \quad \frac{1 + r_h}{1 + r_f} = \frac{1 + \pi_h}{1 + \pi_f}\$\$ Higher foreign inflation requires a higher nominal foreign discount rate (`B4.3f1`, `B4.3f2`).
  - **Fisher Linear Approximation** (use ONLY when the question asks for "Fisher approximation"): \$r_f \approx r_h + (\pi_f - \pi_h)\$ (`B4.3f9`).
  - **Multiplicative Risk-Adjusted Discount Rate (RADR)** (`B4.3f8`): \$\$(1 + R_a) = (1 + R_f)(1 + R_p) \implies R_a = (1 + R_f)(1 + R_p) - 1\$\$ For cross-country conversion with unchanged risk premium: (1) extract \$(1 + R_p) = (1 + R_{\text{home}}) \div (1 + R_{f,\text{home}})\$; (2) compute \$R_{\text{foreign}} = (1 + R_{f,\text{foreign}})(1 + R_p) - 1\$. *(Watch out: additive \$R_f + R_p\$ ignores the cross-product \$R_f \times R_p\$!)*

### Step 7: Matching each cash-flow stream to its own discount rate (Unlevered Beta & APV rates)

- **Link from Step 6**: Dattatreya can translate discount rates across borders; finally, Shailaja asks whether Varada's operating cash flows and its tax shields carry the same risk.
- **Depth**: **Syllabus bridge to B12 (Lessard's APV)** — one clear card covering the 5 rate rules.
- **Core teaching points**:
  - **Project-specific all-equity rate (\$k^*\$)**: unlever comparable firm's equity beta \$\beta_u = \beta_e \div [1 + (1 - t)(D/E)]\$, then apply CAPM \$k^* = r_f + \beta_u(r_m - r_f)\$ (`B4.3f3`).
  - **Home-currency stream matching**: operating cash flows & terminal value → home all-equity cost of capital (\$k_{ud}\$); depreciation tax shields & interest tax shields → normal domestic before-tax borrowing rate (\$i_d\$) because they are less risky (`B4.3f4`, `B4.3f7`).
  - **No arbitrary WACC add-ons**: arbitrarily inflating parent WACC for country risk distorts decisions; model cash flows/insurance/APV explicitly (`B4.3f5`).
  - **Tied host interest subsidies**: reflect the subsidised rate ONLY when tied exclusively to the project; unconditional parent subsidies use normal rates (`B4.3f6`).

## 3. Confusions (5 Pairs)

1. **IRP Numerator & Forward Discount Direction**: Officers think the higher-interest currency appreciates forward. **One-line test**: *Match numerator currency of \$S_0\$ (INR in INR/USD) with numerator rate (\$r_{\text{IN}}\$) — higher-interest currency ALWAYS trades at a forward discount (weakens).*
2. **Mixing Currencies in Capital Budgeting**: Officers discount USD cash flows at INR WACC. **One-line test**: *USD cash flows get USD discount rate (convert NPV at \$S_0\$); INR cash flows get INR discount rate (convert CFs at \$F_t\$) — never cross the wires.*
3. **Cross-Currency Multiply vs Divide**: Officers multiply `USD/INR` by `USD/JPY`. **One-line test**: *Write the units as fractions — multiply only when USD cancels diagonally; divide when both quotes have USD in the same place.*
4. **Multiplicative RADR vs Additive RADR**: Officers add `5% + 2.8% = 7.80%` when asked for multiplicative RADR. **One-line test**: *Multiplicative RADR is `(1 + Rf)(1 + Rp) − 1` (`1.05 × 1.028 − 1 = 7.94%`), never simple addition.*
5. **Greenfield FDI vs Green Finance**: Officers mix them up in MCQs. **One-line test**: *Greenfield FDI = building a brand-new factory abroad from scratch; Green Finance = climate/sustainable finance (Module D6).*

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: B11 Cross-Border Appraisal
  - **FDI & Indian Laws**
    - Listed 10% separates FDI
    - Greenfield builds from scratch
    - Brownfield buys existing firm
    - FEMA and IT Act
  - **Exchange Rate Parity**
    - Spot settles in T+2
    - IRP uses interest rates
    - PPP uses inflation rates
    - Higher rate weakens forward
  - **Cross Rates & Debt**
    - Cancel vehicle currency units
    - Foreign debt includes FX
    - Effective cost (1+kf)(1+e)−1
  - **Two NPV Approaches**
    - Home converts then discounts
    - Foreign discounts then converts
    - Never mix CF rates
    - Blocked funds discounted later
  - **Cross-Country Discount Rates**
    - Exact IFE multiplies ratios
    - Fisher approx adds diff
    - Multiplicative RADR (1+Rf)(1+Rp)−1
    - Tax shields use id

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 (2-Year Forward Rate via IRP — Varada's USD/INR Quote)

- **Question**: Spot rate is ₹80/USD. India risk-free rate is 8% and US risk-free rate is 4%. Find the 2-year forward rate \$F_2\$ using IRP.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Annual ratio: `1.08 ÷ 1.04 = 1.0384615`
  2. Compound 2 years: `1.0384615 × 1.0384615 = 1.0784024`
  3. Multiply by Spot: `80 × 1.0784024 = 86.2722` → **₹86.27/USD**
- **Decision meaning**: Because India's interest rate is higher, the rupee trades at a forward discount, weakening from ₹80 to ₹86.27 per USD in 2 years.
- **Second way to check (year-by-year)**: Year 1 `80 × 1.08 ÷ 1.04 = 83.0769`; Year 2 `83.0769 × 1.08 ÷ 1.04 = ₹86.27/USD`. Verified.

### Sum 2 (Effective Home Cost of Foreign Borrowing)

- **Question**: A foreign lender offers Varada a 1-year USD loan at 4% interest, while USD is expected to appreciate by 5% against INR. What is Varada's effective INR borrowing cost?
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. `1 + 0.04 = 1.04`; `1 + 0.05 = 1.05`
  2. `1.04 × 1.05 = 1.092`
  3. `1.092 − 1 = 0.092` → **9.20%**
- **Decision meaning**: The "cheap" 4% USD loan actually costs 9.20% in rupees — more expensive than an 8% domestic rupee loan!
- **Second way to check**: `k_f + e + (k_f × e) = 4% + 5% + (0.04 × 0.05 = 0.20%) = 9.20%`. Verified.

### Sum 3 (Cross-Country Multiplicative RADR)

- **Question**: Varada requires a 12% return in India where India's risk-free rate is 7%. What return is required on an identical-risk US project where the US risk-free rate is 5%, using the multiplicative RADR formula?
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Extract \$(1 + R_p)\$: `1.12 ÷ 1.07 = 1.046729` (Risk Premium \$R_p = 4.67%\$)
  2. Apply to US \$R_f\$: `1.05 × 1.046729 = 1.099065`
  3. Subtract 1: `1.099065 − 1 = 0.099065` → **9.91%**
- **Decision meaning**: Using the exact multiplicative formula gives 9.91% (whereas crude additive subtraction `12 − 7 + 5` gives 10.00%).
- **Second way to check**: `1.099065 ÷ 1.05 = 1.046729`, and `1.046729 × 1.07 = 1.1200` (12.00%). Verified.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case Study: Godavari Components Ltd., Pune

Godavari Components Ltd. (Pune) is evaluating a 2-year equipment export & assembly project in the US. Today's spot rate is ₹80/USD. India's risk-free rate is 9% and the US risk-free rate is 3%. The project requires an upfront outlay of USD 10 lakh and generates USD 6 lakh at Year 1 and USD 7 lakh at Year 2 (all freely repatriable). Godavari's home-currency (INR) required discount rate is 12%. Separately, a German vendor quotes EUR/USD = 1.1000 / 1.1050 while Godavari's bank quotes USD/INR = 80.00 / 80.20.

- **Q1 (Typed / No-option numerical)**: Calculate the 1-year and 2-year forward USD/INR rates under IRP (to 2 decimals).
  - **Answer**: \$F_1 = 80 \times (1.09 \div 1.03) = ₹84.66/\text{USD}\$; \$F_2 = 84.6602 \times (1.09 \div 1.03) = ₹89.59/\text{USD}\$ (`B4.2f1`).
- **Q2 (Typed / No-option numerical)**: Under the Home Currency Approach, what is the rupee cash inflow in Year 1 and Year 2 (in ₹ lakh)?
  - **Answer**: Year 1 = `6 × 84.66 = ₹507.96 lakh`; Year 2 = `7 × 89.59 = ₹627.13 lakh` (`B4.2f5`).
- **Q3**: Using the Home Currency Approach at 12% INR discount rate, what is the project NPV (in ₹ lakh) and decision?
  - **Answer**: Outlay = `10 × 80 = ₹800.00 lakh`. PV(Y1) = `507.96 ÷ 1.12 = ₹453.54 lakh`; PV(Y2) = `627.13 ÷ 1.12² = 627.13 ÷ 1.2544 = ₹499.94 lakh`. Total PV = `₹953.48 lakh`. **NPV = +₹153.48 lakh → Accept** (`B4.2f2`, `B4.2f5`).
- **Q4**: Under the Foreign Currency Approach, what is the equivalent US-dollar discount rate (via exact IFE) that gives the exact same rupee NPV?
  - **Answer**: \$(1 + r_{\text{US}}) = 1.12 \times (1.03 \div 1.09) = 1.058349 \implies r_{\text{US}} = \mathbf{5.83%}\$ (`B4.3f1`, `B4.2f6`).
- **Q5 (Typed / No-option numerical)**: Calculate the two-way cross-currency quote for EUR/INR (Bid / Ask).
  - **Answer**: USD cancels diagonally → Multiply! Bid = `80.00 × 1.1000 = ₹88.00`; Ask = `80.20 × 1.1050 = ₹88.6210` (`B4.2f12`).

### 5 Past-Exam Style Questions (Points Not Touched by the Case)

1. **Statutory Compliance**: A corporate compliance officer reviewing an Indian firm's External Commercial Borrowing (ECB), overseas FDI, and corporate tax obligations in 2026–27 must primarily examine which two Indian statutes?
   - **Answer**: **FEMA, 1999** (ECBs/FDI via RBI) and the **Income-tax Act, 2025** (effective 1 April 2026 for corporate direct tax) (`B4.1f9`).
2. **Typed Numerical (Blocked Funds)**: An overseas project earns ₹5 lakh per year for 4 years. 60% is repatriated every year, while 40% is blocked at 0% interest until the end of Year 4. At a 10% parent discount rate (PVIFA 4 yrs @ 10% = 3.1699; PVIF Year 4 @ 10% = 0.6830), calculate the PV of inflows.
   - **Answer**: Repatriable `₹3 lakh × 3.1699 = ₹9.5097 lakh`; Blocked lump sum released end of Y4 = `4 × ₹2 lakh = ₹8 lakh`, PV = `₹8 lakh × 0.6830 = ₹5.4640 lakh`; Total PV = **₹14.97 lakh** (`B4.2f13`).
3. **FDI vs FPI & Greenfield**: An overseas investor buys 8% of a listed Indian firm's paid-up equity, while another builds a brand-new factory in Tamil Nadu from scratch. Classify both investments.
   - **Answer**: 8% (< 10% in listed firm) = **FPI**; brand-new factory from scratch = **Greenfield FDI** (`B4.1f2`, `B4.1f8`).
4. **Fisher Approximation vs Exact**: Domestic discount rate is 10%, domestic inflation is 4%, and foreign inflation is 7%. What is the foreign discount rate using the **Fisher linear approximation**?
   - **Answer**: `10% + (7% − 4%) = 13.00%` (`B4.3f9`).
5. **APV Discount Rates**: In international capital budgeting, why are depreciation and interest tax shields discounted at the domestic before-tax borrowing rate (\$i_d\$) rather than the all-equity cost of capital (\$k_{ud}\$)?
   - **Answer**: Tax shields carry lower risk than operating cash flows (which, along with terminal value, are discounted at \$k_{ud}\$) (`B4.3f4`, `B4.3f7`).

## 7. Homework (Bridges to B12)

- Dattatreya's USD-to-INR math says the Nairobi plant is viable, yet Shailaja stops him: *"Wait — Nairobi's plant will steal ₹10 crore of exports we currently ship from Haveri, Kenya withholds tax on dividends, and Kenya's development bank is offering us a cheap 3% loan! How do we price all three — and what price should Haveri charge Nairobi for pump motors?"* (Answered in **B12's opening**.)

## 8. Machine-Checked Coverage Table (B11)

```
lesson,step,fids,qids
B11,1,B4.1f1 B4.1f2 B4.1f3 B4.1f4 B4.1f5 B4.1f6 B4.1f7 B4.1f8 B4.1f9,B4.1-1 B4.1-2 B4.1-3
B11,2,B4.2f1 B4.2f3 B4.2f4 B4.2f8,B4.2-1 B4.2-6 B4.2-7 B4.2-8 B4.2-9 B4.2-10 B4.2-11 B4.2-12 B4.2-13 B4.2-14 B4.2-15 B4.2-18 B4.2-20 B4.2-21 B4.3-1 B4.3-3 B4.3-6 B4.3-12 B4.3-15 B4.3-20 B4.3-21 B4.3-22 B4.3-23 B4.3-24 B4.3-25 B4.3-28 B4.3-30 B4.3-31 B4.6-2 B4.6-3 B4.6-7 B4.6-9
B11,3,B4.2f10 B4.2f12,B4.2-4 B4.2-5
B11,4,B4.2f2 B4.2f5 B4.2f6 B4.2f7,B4.2-2 B4.2-3 B4.2-16 B4.2-19 B4.3-13 B4.3-14 B4.3-17 B4.3-18
B11,5,B4.2f13,B4.2-17
B11,6,B4.3f1 B4.3f2 B4.3f8 B4.3f9,B4.3-5 B4.3-7 B4.3-8 B4.3-9 B4.3-10 B4.3-26 B4.3-27 B4.3-29 B4.3-32 B4.3-33 B4.3-34 B5.8-1 B5.9-5
B11,7,B4.3f3 B4.3f4 B4.3f5 B4.3f6 B4.3f7,
B11,SAME,B4.2f9,
```

---

# Class B12: Judging overseas projects, and the price inside the group

## 1. Goal & Opening

- **Goal**: Separate subsidiary viability from parent repatriable value using Three-Stage Appraisal and Lessard's APV model, and set arm's-length intra-group transfer prices that align divisions without triggering tax adjustments.
- **Opening (Module B Story — Varada Tools Limited, Haveri)**: Picking up directly from B11's homework, **Shailaja** lays three files on the table: Kenya's withholding tax on dividends, Haveri's current East Africa exports that Nairobi would replace, and a concessionary Kenyan loan at half the normal interest rate. **Tejas** (Mandovi Bank) asks: *"If Nairobi's own NPV is positive, why isn't the decision over?"* **Dattatreya** smiles: *"Because what Nairobi earns, what Haveri receives, and what the whole Varada group gains are three different numbers — and once Haveri starts shipping pump motors to its own Nairobi subsidiary, the taxman will watch the internal invoice price like a hawk."*

## 2. Steps (6 Steps)

### Step 1: Why Nairobi's profit is not Haveri's cash (International Capital Budgeting Issues)

- **Link from opening**: Tejas wants a checklist of every friction that shrinks (or boosts) cash between Nairobi and Haveri.
- **Depth**: **Asked regularly** (`B4.10-2`, plus part of `B4.10-1`) — teach the 6 frictions + hybrid financing clearly.
- **Core teaching points**:
  - **Parent vs Subsidiary cash flows**: exchange controls, withholding taxes, and FX/banking transfer costs stop 100% of local cash from reaching the parent; only legally repatriable net cash pays parent dividends and debt (`B4.10f1`, `B4.10f2`).
  - **Dual tax jurisdictions & tax holidays**: taxed in host country first, then withholding/home tax on repatriation (`B4.10f3`). Early-year host **tax holidays** deliver little value if the startup has losses — check whether losses can be carried forward past the holiday (`B4.10f5`).
  - **Export cannibalisation (erosion)**: deduct lost contribution & vacant-capacity costs on Haveri's replaced exports — **EXCEPTION**: if a competitor would have stolen those exports anyway, the loss is NOT incremental (`B4.10f4`).
  - **Royalties & management fees**: cash outflow for subsidiary, **tax-deductible cash inflow** for parent, and often face lower repatriation limits than dividends (`B4.10f6`).
  - **Deploying blocked funds**: using existing trapped host funds cuts effective initial outlay by `Face Value − PV of next-best alternative` (`B4.10f7`).
  - **Hybrid host + home financing**: combining local host-currency debt with parent funding diversifies FX, interest-rate, and political risks (local debt acts as a natural FX hedge and deters expropriation) while capturing cross-market funding arbitrage (`B4.10f8`).

### Step 2: Three-Stage Overseas Project Appraisal (and what NOT to do)

- **Link from Step 1**: With six frictions on the table, Shailaja asks for a clean sequence so she never confuses local competitiveness with parent shareholder wealth.
- **Depth**: **Asked once** (`B4.10-1` ×2) — teach the 3 stages in strict story order (Memory Hook: **"Local → Home → World"**).
- **Core teaching points**:
  - **Two core perspectives**: Project/Subsidiary vs Parent (parent governs final shareholder approval) (`B4.11f1`).
  - **Three-Stage Analysis** (`B4.11f2`):
    1. **Stage 1 (Subsidiary/Project)**: ignores repatriation frictions to test local competitiveness against host rivals (`B4.11f3`).
    2. **Stage 2 (Parent)**: only legally remittable cash flows after host/withholding/home taxes and FX transfer costs (`B4.11f4`).
    3. **Stage 3 (Worldwide Incremental)**: `Post-investment worldwide CF − Pre-investment worldwide CF` — captures lost exports or boosted affiliate component sales (`B4.11f5`).
  - **Reject unsystematic legacy hacks**: arbitrarily raising the discount rate or arbitrarily shortening payback lacks quantitative linkage to risk (`B4.11f6`). Final approval still blends quantitative NPV/APV with strategic vision, legal validity, and host political environment (`B4.11f7`).

### Step 3: Separating operations from financing — Adjusted Present Value (APV) & Donald Lessard (1985)

- **Link from Step 2**: Kenya offers Varada a subsidised loan and Varada has blocked funds there — WACC bundles everything into one messy rate. Dattatreya switches to **APV**.
- **Depth**: **Asked inside `B4.10-1` + high-value conceptual/numerical tool** — teach slowly with Shailaja's words and a worked APV + concessionary loan sum.
- **Core teaching points**:
  - Shailaja's words: *"First ask if the Nairobi plant makes money with zero debt. Then add every rupee we gain from tax shields, cheap host loans, or freed blocked funds — and subtract loan-issuance fees."*
  - **APV Formula**: \$\text{APV} = \text{Base-Case All-Equity NPV (at } k_{ud}\text{)} + \text{PV of Financing Side Effects}\$ (do NOT subtract initial outlay twice!) (`B4.12f1`, `B4.12f2`). Preferred over WACC when leverage changes over time or subsidised loans exist (`B4.12f1`, `B4.12f6`).
  - **Donald Lessard's APV Model (1985)** (computed in home currency at expected spot rates \$S_t\$, using the higher of host/home marginal tax rate): adds PV of remitted operating CFs (at \$k_{ud}\$), PV of depreciation & interest tax shields (at \$i_d\$), PV of freed restricted funds, and PV of concessionary loan subsidy, minus initial outlay and Year 0 debt issuance/flotation costs (and distress costs) (`B4.10f3`, `B4.12f3`, `B4.12f5`, `B4.12f6`).
  - **Concessionary loan subsidy value**: \$\text{Loan Face Value} - \text{PV of concessionary repayments discounted at normal borrowing rate } i_d\$ (`B4.12f4`).
  - **Key insight**: even if standalone all-equity NPV is negative, positive financing side effects can make total APV positive — and APV shows transparently whether value comes from operations or subsidies (`B4.12f7`).

### Step 4: What price should Haveri charge Nairobi? Transfer Pricing & 5 Design Criteria

- **Link from Step 3**: The Nairobi plant gets approved; now Haveri will ship pump motors to Nairobi. Shailaja asks: *"Since both units belong to Varada, does the internal price even matter?"*
- **Depth**: **Asked VERY often** (`B4.13-1` ×5, `B4.13-2`, `B4.13-3`, `B4.13-4`, `B4.13-5` — **5 questions**) — teach slowly!
- **Core teaching points**:
  - **Transfer price**: internal selling price for goods/services/IP between divisions or cross-border affiliates (revenue to seller, cost to buyer) (`B4.13f1`, `B4.13f2`). Cancels out in consolidated pre-tax profit **EXCEPT** when tax rates or tariffs differ across countries (`B4.13f2`).
  - **Cross-border tax shifting**: setting a higher transfer price on exports from a **low-tax** unit to a **high-tax** unit shifts taxable profit to the low-tax country (reducing consolidated global tax and bypassing dividend repatriation caps) (`B4.13f1`, `B4.13f7`).
  - **Five Design Criteria** (Memory Hook: **"P-M-A-G-T"** — Performance, Motivation, Autonomy, Goal congruence, Tax-abuse curbing): accurate divisional performance measurement, managerial motivation, divisional autonomy, **goal congruence** (managers acting in self-interest also maximise corporate profit), and curbing cross-border tax manipulation (`B4.13f3`).

### Step 5: Internal Transfer Pricing Methods (Market, Cost, Negotiated, Dual)

- **Link from Step 4**: Shailaja knows the five goals; now Dattatreya compares the four internal pricing menus between Haveri's motor shop and Nairobi's assembly shop.
- **Depth**: **Asked regularly** (`B4.13-4`, `B4.13-1`, `B4.13-5`) — teach with a crisp 4-method comparison and the Minimum Transfer Price rule.
- **Core teaching points**:
  - **Market-based**: open-market price; most widely used, sets the ceiling when a competitive external market exists. *Trap: if seller has idle capacity, market price may push buyer outside and hurt group profit* (`B4.13f4`).
  - **Cost-based** (when no external market exists): Variable Cost (below full capacity), Actual Full Cost (*trap: passes seller's inefficiencies to buyer*), Cost Plus Normal Mark-up, **Standard Cost** (avoids passing inefficiencies), and Opportunity Cost. **General Minimum Transfer Price Rule**: \$\text{Min TP} = \text{Variable Cost} + \text{Opportunity Cost (lost external contribution)}\$ (`B4.13f5`).
  - **Negotiated**: divisions bargain between cost and market price → builds autonomy & goal congruence, but consumes management time (`B4.13f6`).
  - **Dual (two-way) pricing**: credits seller at cost-plus/market and charges buyer at variable cost, with a central adjustment account (`B4.13f6`).

### Step 6: Keeping tax authorities happy — Arm's Length Principle & OECD/Indian Methods

- **Link from Step 5**: Dattatreya warns Shailaja: *"If we set an artificial price to shift profit out of a high-tax country, tax authorities will re-price it under the Arm's Length Principle."*
- **Depth**: **Asked every year** (`B4.13-1` ×5, `B4.13-3`, `B4.13-5`) — teach the statutory basis and 3+2 arm's-length methods cleanly.
- **Core teaching points**:
  - **Arm's Length Principle**: intra-group cross-border prices must match fair open-market prices between unrelated parties — governed in India by **Income-tax Act, 2025 s. 173(a)** (old Income-tax Act, 1961 **ss. 92 to 92F**) (`B4.13f1`, `B4.13f7`).
  - **Three Primary Arm's-Length Methods** (`B4.13f8`):
    1. **Comparable Uncontrolled Price (CUP)**: uncontrolled market price ± adjustments (most direct when comparable third-party trades exist).
    2. **Resale Price Method (RPM)**: resale price minus normal gross markup.
    3. **Cost-Plus Method (CPM)**: production cost plus normal gross profit markup. *(OECD/Indian law also recognises **TNMM** and **Profit Split Method**.)*

## 3. Confusions (4 Pairs)

2. **Subsidiary NPV vs Parent NPV**: Officers approve a foreign project solely on positive local NPV. **One-line test**: *Local NPV tests Stage 1 competitiveness; Parent NPV (Stage 2 + Stage 3 repatriable cash) decides shareholder wealth.*
3. **WACC vs Lessard's APV**: Officers cram a subsidised host loan and blocked funds into WACC. **One-line test**: *Use APV whenever leverage changes or subsidised loans/blocked funds exist — keep base operations separate from financing side effects.*
4. **Actual Cost vs Standard Cost Transfer Pricing**: Officers think Actual Cost is fairer to the group. **One-line test**: *Actual Cost dumps the supplying unit's waste onto the buyer; Standard Cost stops inefficiency from spreading.*
5. **Export Cannibalisation (With vs Without Competitor)**: Officers always deduct lost exports. **One-line test**: *Deduct lost exports ONLY if Haveri would have kept them without the Nairobi plant — if a rival would have taken them anyway, they are NOT incremental.*

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: B12 Overseas APV & TP
  - **Cross-Border Frictions**
    - Dual host home taxes
    - Export cannibalisation deducted
    - Royalties ease repatriation
    - Blocked funds cut outlay
    - Hybrid debt hedges FX
  - **Three-Stage Appraisal**
    - Stage 1 local rivalry
    - Stage 2 parent remittances
    - Stage 3 worldwide synergy
    - Avoid arbitrary WACC hacks
  - **Lessard's APV (1985)**
    - Base all-equity NPV first
    - Add tax shields id
    - Add concessionary loan subsidy
    - Subtract Year 0 flotation
  - **Transfer Pricing Rules**
    - Five design criteria
    - Market cost negotiated dual
    - Min TP VC+Opp Cost
    - Arm's length s. 173(a)
    - CUP Resale Cost-Plus methods

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 (Lessard's APV with Concessionary Loan Subsidy & Issuance Cost)

- **Question**: Varada's Nairobi project has a Base-Case All-Equity NPV of **−₹0.40 crore** (negative on operations alone). It receives a 1-year concessionary host loan of ₹4 crore at 4% interest (repaid at end of Year 1), whereas Varada's normal borrowing rate (\$i_d\$) is 10%. Present value of depreciation & interest tax shields is ₹0.60 crore, and Year 0 debt issuance cost is ₹0.10 crore. Calculate the concessionary loan subsidy and total APV.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Year 1 Loan Repayment (principal + 4% interest): `4 × 1.04 = 4.16` (₹4.16 crore)
  2. PV of Repayment at normal rate 10%: `4.16 ÷ 1.10 = 3.7818` (₹3.78 crore)
  3. Concessionary Loan Subsidy: `4.00 − 3.7818 = 0.2182` (**+₹0.22 crore**)
  4. Total APV: `−0.40 + 0.60 + 0.22 − 0.10 = +0.32` (**+₹0.32 crore → Accept**)
- **Decision meaning**: Even with a −₹0.40 crore operating NPV, the tax shields (+₹0.60 cr) and cheap host loan (+₹0.22 cr) lift APV to +₹0.32 crore — and APV proves the gain comes from financing, not operations.
- **Second way to check**: Annual interest saved = `(10% − 4%) × ₹4 cr = ₹0.24 cr`; discounted 1 year at 10% = `0.24 ÷ 1.10 = ₹0.2182 cr` (+₹0.22 cr). Total APV = `−0.40 + 0.60 + 0.22 − 0.10 = +₹0.32 cr`. Verified.

### Sum 2 (Minimum Transfer Price — Spare vs Full Capacity)

- **Question**: Haveri's motor division makes a pump motor at a variable cost of ₹2,000 and sells it externally for ₹3,200. What is the Minimum Transfer Price to Nairobi if Haveri has (a) idle capacity and (b) full capacity?
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Idle capacity (Opportunity cost = 0): `2000 + 0 = 2000` (**₹2,000**)
  2. Full capacity (Lost external contribution = `3200 − 2000 = 1200`): `2000 + 1200 = 3200` (**₹3,200**)
- **Decision meaning**: At idle capacity, any price above ₹2,000 boosts group profit; at full capacity, Haveri must charge at least ₹3,200 (market price) so it doesn't lose external profit.
- **Second way to check**: At full capacity, `VC + (External SP − VC) = External SP = ₹3,200`. Verified.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case Study: Deccan Pharma Exports Ltd., Hyderabad

Deccan Pharma Exports Ltd. (Hyderabad) is evaluating a formulation plant in Vietnam. Standalone all-equity NPV (in INR) is **−₹2 crore**. The Vietnamese government offers a 1-year concessionary loan of ₹20 crore at 5% interest (repayable in full with interest at end of Year 1), whereas Deccan's normal domestic borrowing rate (\$i_d\$) is 10%. PV of interest and depreciation tax shields (discounted at \$i_d\$) is ₹3.50 crore, and Year 0 debt flotation cost is ₹0.40 crore. Deccan also has ₹5 crore of blocked funds in Vietnam whose next-best local alternative has a PV of ₹3.80 crore; deploying them into this plant frees the full ₹5 crore face value. Once operating, Deccan's Hyderabad unit (tax rate 25%) will supply bulk active ingredients to the Vietnam subsidiary (tax rate 15%).

- **Q1 (Typed / No-option numerical)**: Calculate the PV of the concessionary loan subsidy (in ₹ crore, to 2 decimals).
  - **Answer**: Year 1 repayment = `20 × 1.05 = ₹21 crore`. PV @ 10% = `21 ÷ 1.10 = ₹19.09 crore`. Subsidy = `20 − 19.09 = ₹0.91 crore` (`B4.12f4`).
- **Q2 (Typed / No-option numerical)**: What is the effective net benefit from deploying the ₹5 crore blocked funds (in ₹ crore)?
  - **Answer**: `5.00 − 3.80 = +₹1.20 crore` reduction in effective outlay (`B4.10f7`).
- **Q3 (Typed / No-option numerical)**: Calculate the project's Adjusted Present Value (APV) in ₹ crore and state the accept/reject decision.
  - **Answer**: `−2.00 (base NPV) + 3.50 (tax shields) + 0.91 (loan subsidy) + 1.20 (blocked funds) − 0.40 (flotation) = +₹3.21 crore → Accept` (`B4.12f1`, `B4.12f3`, `B4.12f5`, `B4.12f7`).
- **Q4**: Under Three-Stage Appraisal, which stage captures the lost contribution if Vietnam's new plant replaces tablets previously exported from Hyderabad?
  - **Answer**: **Stage 3 (Worldwide incremental standpoint)** (`B4.11f2`, `B4.11f5`).
- **Q5**: To minimise global tax (before arm's-length scrutiny), should Hyderabad (25% tax) charge a **lower** or **higher** transfer price to Vietnam (15% tax), and which Indian statutory rule limits this?
  - **Answer**: A **lower** transfer price shifts profit from higher-tax Hyderabad (25%) to lower-tax Vietnam (15%), but tax authorities enforce the **Arm's Length Principle** under **Income-tax Act, 2025 s. 173(a)** (old ss. 92–92F) (`B4.13f7`).

### 5 Past-Exam Style Questions (Points Not Touched by the Case)

1. **Hybrid Financing**: Why does a multinational CFO combine local host-country debt with home-country funding for an overseas infrastructure project?
   - **Answer**: To diversify exchange-rate, interest-rate, and political risks (local debt acts as a natural FX hedge and deters expropriation) while capturing cross-market funding arbitrage (`B4.10f8`).
2. **Arm's-Length Methods**: Name the three primary international arm's-length transfer pricing methods (and the most direct one when comparable third-party transactions exist).
   - **Answer**: **Comparable Uncontrolled Price (CUP)** (most direct), **Resale Price Method**, and **Cost-Plus Method** (plus TNMM and Profit Split) (`B4.13f8`).
3. **Royalties vs Dividends**: How do royalties and technical know-how fees paid by a foreign subsidiary to the parent differ from dividends?
   - **Answer**: They are tax-deductible outflows for the subsidiary, taxable inflows for the parent, and typically face lower repatriation restrictions than dividends (`B4.10f6`).
4. **Transfer Pricing Cost Method Trap**: Which cost-based transfer pricing method prevents the supplying division from passing its manufacturing inefficiencies to the buying division?
   - **Answer**: **Standard Cost** (unlike Actual Full Cost, which passes inefficiencies to the buyer) (`B4.13f5`).
5. **Unsystematic Risk Approaches**: Why are arbitrarily raising the discount rate or shortening the required payback period discouraged in overseas project appraisal?
   - **Answer**: Both are unsystematic legacy hacks with no quantitative linkage to specific risk events; explicit cash-flow modelling or APV is superior (`B4.11f6`).

## 7. Homework (Bridges to B13)

- With Varada's Nairobi factory decision wrapped up, Shailaja notices Varada has ₹5 crore of surplus treasury cash sitting idle in Haveri. She asks Dattatreya: *"Instead of building another factory abroad, can we just park this spare cash in overseas stocks or global mutual funds — and what exchange risk or country risk do we face?"* (Answered in **B13's opening**.)

## 8. Machine-Checked Coverage Table (B12)

```
lesson,step,fids,qids
B12,1,B4.10f1 B4.10f2 B4.10f3 B4.10f4 B4.10f5 B4.10f6 B4.10f7 B4.10f8,B4.10-2
B12,2,B4.11f1 B4.11f2 B4.11f3 B4.11f4 B4.11f5 B4.11f6 B4.11f7,B4.10-1
B12,3,B4.12f1 B4.12f2 B4.12f3 B4.12f4 B4.12f5 B4.12f6 B4.12f7,
B12,4,B4.13f1 B4.13f2 B4.13f3 B4.13f7,B4.13-2 B4.13-3
B12,5,B4.13f4 B4.13f5 B4.13f6,B4.13-4
B12,6,B4.13f8,B4.13-1 B4.13-5
B11,MOVE,,B4.3-16
```

---

## End-of-Part-1 Editorial Notes (B11 & B12)

- **Does any class need something taught later?**
  - **B11** uses CAPM briefly in `B4.3f3` (unlevering beta to get \$k^*\$), whereas full CAPM is formally taught in **B14**; keeping `B4.3f3` as a 1-line bridge card in B11 Step 7 works smoothly without spoiling B14. In **B12**, `B4.3-16` cites four B11 facts and is cleanly marked `MOVE` to B11.
- **Is a class too full or too thin?**
  - **B11** (30 facts, 59 questions) is **dense in exam drills** (32 IRP/spot questions + 13 RADR questions), though conceptually cohesive around FX & discount-rate parity; keep Step 1 tight so 70% of class time goes to IRP, Home/Foreign NPV, and RADR sums.
  - **B12** (30 facts, 8 questions) is well-paced across two clear halves (Overseas APV + Transfer Pricing), with strong exam weight on Transfer Pricing (`B4.13`).
