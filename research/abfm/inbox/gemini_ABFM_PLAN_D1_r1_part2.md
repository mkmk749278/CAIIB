# CAIIB ABFM — Module D Class Plans (`ABFM_PLAN_D1`, Part 2 of 2: D03, D04 & Cross-Class Audit)

## Input File Verification (Row Counts & Last IDs)

| File | Verified Rows | Last ID | Status |
| :---- | ----: | :---- | :---- |
| `D01_facts.csv` | 24 | `D1.11f6` | Confirmed (covered in Part 1) |
| `D01_questions.csv` | 39 | `D7.12-3` | Confirmed (covered in Part 1) |
| `D02_facts.csv` | 27 | `D1.12f9` | Confirmed (covered in Part 1) |
| `D02_questions.csv` | 52 | `D1.12-5` | Confirmed (covered in Part 1) |
| `D03_facts.csv` | 23 | `D1.7f7` | Confirmed |
| `D03_questions.csv` | 53 | `D1.7-21` | Confirmed |
| `D04_facts.csv` | 36 | `D1.10f7` | Confirmed |
| `D04_questions.csv` | 33 | `D1.10-1` | Confirmed |

---

# D03: The warrant: a right to buy later, and what it is worth (D1.4, D1.6, D1.7)

### 1. Goal & Opening

- **Goal:** Understand how a share warrant works as a company-issued right to buy new equity shares later, how it differs from call options and convertible debentures, which Indian rules govern it, and how to value it (intrinsic, time, gearing, dilution, and Black-Scholes).
- **Opening (from `story.md`, answering D02’s homework):** At Thulir Dryers Private Limited in Coimbatore (sales ₹6 crore, loss ₹0.50 crore, 10 lakh founder shares, seeking ₹10 crore), Kabir lays the lower-coupon debenture draft on the desk and asks Swathi the question left open at the end of D02. Swathi answers clearly: *“That extra coupon bolted onto the debenture is a warrant—a separate right to buy new shares later. When an investor exercises it, fresh cash walks into Thulir while the original loan stays alive.”* Yazhini checks the upside—she gets cheaper debt today without giving away shares immediately—and Mr. Ponnappa nods, then asks his next question: *“Fine—but if the right to buy shares can be worth real money, how do you stop yourself from giving it away too cheaply?”*

---

### 2. Steps

- **Step 1: What a warrant is & its key terms** — *asked often — slow + example* (`D1.4f1`, `D1.4f2`, `D1.4f3`)

  - *Link from Opening:* Turns Swathi’s ordinary sentence (“a separate right to buy new shares later”) into exact exam terms.
  - A **share warrant** is a company-issued right (not obligation) to buy a fixed number of **new** equity shares at a predetermined **exercise (strike) price** (\$E\$) before expiry.
  - **Detachable** warrants can be split from the host bond and traded independently (investor keeps bond interest and sells equity upside, or vice versa); **non-detachable** warrants transfer only with the host security.
  - Key terms: exercise price (\$E\$), exercise/conversion ratio (\$N\$ shares per warrant), expiry date, and style (**American**: anytime up to expiry; **European**: only at expiry). Global/SPAC warrants often run 5–10 years (in US SPAC units, bundled warrants typically detach after a set window such as 52 days); Indian preferential warrants are capped at **18 months**.
  - *Memory hook:* **“D-R-E-A-M”** — **D**etachable or not, **R**atio (\$N\$), **E**xercise price (\$E\$), **A**merican/European, **M**aturity/expiry.


- **Step 2: Warrant vs exchange-traded call option** — *asked often — slow + example* (`D1.4f8`)

  - *Link from Step 1:* Once you call a warrant a “long-term call option,” the exam immediately asks what makes it different from a stock-exchange call option.
  - **Issuer & share count:** A warrant is issued directly by the **company** and creates **new equity shares** on exercise (**dilutive**, brings fresh cash to Thulir, longer tenure of 18 months–5+ years). An exchange-traded **call option** is a contract between **third-party investors** on **existing shares** (**zero dilution**, no cash to the company, shorter tenure of weeks/months).
  - *Memory hook:* **“W = Writer is Company, Watering shares”** (new shares dilute); **“C = Call between Crowd, Count unchanged.”**


- **Step 3: Fresh cash, no interim rights & leverage (gearing)** — *asked often — slow + example* (`D1.4f4`, `D1.4f5`, `D1.4f6`)

  - *Link from Step 2:* Knowing new shares are issued explains what enters Thulir’s bank account—and what holders miss out on while waiting.
  - **Cash inflow:** Exercising warrants brings **fresh cash** = Warrants exercised × Exercise price (\$E\$). Host debt (if attached to an NCD) **stays alive** until maturity; both cash and equity grow (total assets expand).
  - **No interim rights:** Warrant holders get **no dividends, no interest, and no voting rights** until exercise. Anti-dilution clauses adjust \$E\$ or \$N\$ for bonus issues, stock splits, or rights issues—**not** ordinary cash dividends unless expressly covenanted.
  - **Leverage (gearing):** Because a warrant costs a fraction of \$P_0\$, a % move in share price causes a much larger % gain or loss on the warrant. If \$P_0 \le E\$ at expiry, it expires worthless (**100% loss** of warrant price); time value decays to zero (**theta decay**).
  - *Memory hook:* **“No Div, No Vote, Big Swing”** — holders wait empty-handed for cash flows, chasing magnified equity upside.


- **Step 4: India rules — 25% upfront, 18-month forfeiture, FEMA NDI & SEBI ICDR floor price** — *asked often — slow + example* (`D1.4f7`, `D1.4f9`)

  - *Link from Step 3:* Before Thulir or any listed Indian firm issues preferential warrants, Indian law sets three hard guardrails: upfront cash, expiry deadline, and minimum price.
  - **SEBI ICDR preferential warrant cap:** Maximum tenure **18 months**; minimum **25% upfront** payment at allotment; remaining **75%** payable within 18 months. Failure to pay the balance means the **25% upfront is forfeited** by the company.
  - **FEMA NDI Rules (updated 2 Sep 2026):** Share warrants issued in compliance with SEBI/Companies Act norms are **eligible equity instruments** for foreign investment: **≥25% upfront**, balance within **18 months** (forfeited if unpaid), priced at or above fair valuation/SEBI floor price. *(Compare: partly paid shares also require 25% upfront but have a **12-month** balance window vs **18 months** for warrants.)*
  - **SEBI ICDR Reg 164(1) floor price** (frequently traded shares, listed ≥90 trading days): Not less than the **HIGHER** of **(1) 90 trading days VWAP** or **(2) 10 trading days VWAP** preceding the relevant date. *(Old pre-2022 rule—higher of 26 weeks/~6 months or 2 weeks average weekly high/low closing prices—is OUTDATED and a classic exam trap.)*
  - *Memory hook:* **“25-18-Forfeit; 90 or 10 VWAP”** — 25% down, 18 months max, forfeit if unpaid; floor = higher of 90-day or 10-day VWAP.


- **Step 5: Warrants vs convertible debentures (6 exam axes)** — *asked often — slow + example* (`D1.6f1`, `D1.6f2`, `D1.6f3`, `D1.6f4`, `D1.6f5`, `D1.6f6`)

  - *Link from Step 4:* Swathi knows the warrant’s legal rules; now she compares attaching a warrant to a debenture against making the debenture itself convertible.
  - **1. Cash flow:** Convertible = **no new cash** (debt swapped for equity; total assets unchanged). Warrant = **fresh cash** (\$E \times\$ shares; total assets grow).
  - **2. Host debt:** Convertible = **extinguished** on conversion. Warrant = **stays alive** until maturity (holder keeps earning coupon if holding the bond).
  - **3. Separability:** Convertible’s embedded option = **cannot be detached**. Detachable warrant = **stripped & traded separately**.
  - **4. Callability:** Convertibles = **commonly callable** (issuer can force conversion). Warrants = **rarely callable** (except SPAC redemption triggers, e.g., above \$18).
  - **5. Maturity/tenure:** Convertible option = dies with/before debenture (often 5–10+ yrs). Warrant = **independent expiry** (max 18 months for Indian preferential warrants).
  - **6. Standalone issuance:** Convertible = always one integrated security. Warrant = can be **standalone** (e.g., promoter preferential issue) or attached to debt/preference shares.
  - *Memory hook:* **“CASH-DEBT-SPLIT-CALL-TIME-ALONE”** — Warrant brings **Cash**, leaves **Debt**, **Splits**, rarely **Calls**, independent **Time**, stands **Alone**.


- **Step 6: Intrinsic value, time value, price corridor & gearing ratio** — *asked often — slow + example* (`D1.7f1`, `D1.7f2`, `D1.7f5`, `D1.7f6`)

  - *Link from Step 5:* Once you choose a warrant, Mr. Ponnappa asks: *“What is the minimum it must be worth today, and what is the most anyone would ever pay?”*
  - **Intrinsic (minimum) value:** \$W_{\min} = \max[(P_0 - E) \times N,; 0]\$. Never negative—if \$P_0 \le E\$, floor is **₹0** (out-of-the-money).
  - **Time value (speculative premium):** Market Warrant Price \$-\$ Intrinsic Value. Highest when **at-the-money** (\$P_0 \approx E\$); shrinks to zero at expiry. Deep ITM trades close to intrinsic value; OTM is 100% time value.
  - **Upper bound & price corridor:** \$W \le N \times P_0\$ (buying the share directly dominates paying more for a right to buy it). Corridor: \$\max[(P_0 - E)N, 0] \le W \le N \times P_0\$.
  - **Gearing (leverage) ratio:** \$(N \times P_0) / W_{\text{market}}\$ (rupees of underlying equity controlled per ₹1 in the warrant). **Effective gearing (elasticity)** = Gearing × Delta (\$\Delta\$).
  - *Memory hook:* **“Zero to \$NP_0\$”** — Intrinsic floors at 0; direct share price caps the ceiling.


- **Step 7: Dilution adjustment & Black-Scholes model** — *asked often — slow + example* (`D1.7f3`, `D1.7f4`, `D1.7f7`, `D1.7f8`)

  - *Link from Step 6:* Time value needs a model, and company-issued warrants expand share count—so standard Black-Scholes must be scaled for dilution.
  - **Six Black-Scholes drivers:** Higher **\$P_0\$ (\$S\$)**, higher **volatility (\$\sigma\$)**, longer **time to expiry (\$T\$)**, and higher **risk-free rate (\$r_f\$)** **INCREASE** call/warrant value. Higher **exercise price (\$E\$ / \$K\$)** and higher **dividends (\$D\$)** **DECREASE** it.
  - **European Black-Scholes formula:**
    - Call: \$C = S \cdot N(d_1) - K e^{-rT} N(d_2)\$ ; Put: \$P = K e^{-rT} N(-d_2) - S \cdot N(-d_1)\$
    - \$d_1 = \dfrac{\ln(S/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}\$ ; \$d_2 = d_1 - \sigma\sqrt{T}\$
  - **Dilution adjustment (Damodaran):** With \$N_s\$ (or \$M\$) existing shares and \$N_w\$ warrants (\$N=1\$), post-exercise share price \$P_{\text{diluted}} = \dfrac{N_s P_0 + N_w E}{N_s + N_w}\$. Dilution factor \$q = \dfrac{N_s}{N_s + N_w}\$. Diluted intrinsic value \$= q(P_0 - E)\$; diluted Black-Scholes warrant value \$W = q \times C\$. *(Also note `D1.7f7`: when combining market equity and market warrant value over total post-exercise shares, \$S' = \dfrac{S \cdot n_s + W \cdot n_w}{n_s + n_w}\$.)*
  - *Memory hook:* **“STVR Up, ED Down”** — **S**pot, **T**ime, **V**olatility, **R**ate lift warrant value; **E**xercise price and **D**ividends drag it down.

---

### 3. Confusions

1. **Warrant vs Exchange-Traded Call Option** — *Separating test:* Does exercise create **new shares** and send cash to the company? **Yes** = Warrant; **No** (third-party transfer, zero dilution) = Call option.
2. **Warrant Exercise vs Convertible Debenture Conversion** — *Separating test:* Does the **host loan die** with no new cash? **Yes** = Convertible debenture; **No** (loan stays alive, fresh cash enters) = Warrant.
3. **SEBI ICDR Reg 164(1) Current vs Old Floor Price** — *Separating test:* Are you looking at **90/10 trading days VWAP** (current) or **26 weeks/2 weeks weekly high-low average** (old pre-2022)? Always pick the higher of **90 or 10 trading days VWAP**.
4. **FEMA NDI: Warrants vs Partly Paid Shares** — *Separating test:* Both require **25% upfront**, but what is the balance payment window? **18 months** = Share warrants; **12 months** = Partly paid shares.
5. **Dividends & Warrant Value (vs Debt)** — *Separating test:* Do higher ordinary cash dividends help the warrant holder? **No** — ex-dividend price drops and warrant holders receive **zero dividends**, so higher dividends **reduce** warrant value.

---

### 4. Mind Map

- **Centre: Share Warrant (D03)**
  - **Core Nature**
    - Right, not obligation
    - New shares issued
    - Fresh cash inflow
    - Host debt survives
    - No dividends/votes
    - Detachable vs non-detachable
  - **Comparisons**
    - vs Call option (dilutive)
    - vs Convertible (cash/debt/split)
    - Standalone promoter issue
    - Rarely callable
  - **India Rules**
    - 25% upfront minimum
    - 18-month max tenure
    - Unpaid 25% forfeited
    - 90/10 day VWAP floor
    - FEMA equity instrument
  - **Valuation**
    - Intrinsic: max(P₀−E, 0)
    - Time value decays
    - Ceiling: N × P₀
    - Gearing: (N×P₀) / W
    - Dilution: M / (M+W)
    - Black-Scholes: STVR↑ ED↓

---

### 5. Sums (Thulir Dryers — worked twice on basic calculator `+ − × ÷ % √`)

**Fixed D03 illustrative numbers:** Thulir existing shares \$M = 10\text{ lakh}\$; warrant sweetener \$N_w = 1\text{ lakh}\$ (attached to NCDs); Exercise ratio \$N = 1\$; Exercise price \$E = ₹220\$; Current share price \$P_0 = ₹250\$; Market warrant price \$W = ₹50\$.

#### Sum 1: Intrinsic Value & Time Value

- **Question:** Find intrinsic value per warrant, total intrinsic value for 1 lakh warrants, and time value per warrant.
- *(Pause & think: Can intrinsic value ever be negative? No—floor is 0.)*
- **Key presses (Method 1):**
  - Intrinsic/warrant: `250 − 220 =` **₹30** (`max(30, 0) = ₹30`).
  - Total intrinsic (1 lakh): `30 × 100000 =` **₹30,00,000 (₹30 lakh)**.
  - Time value/warrant: `50 − 30 =` **₹20**.
- **Meaning:** Each warrant holds ₹30 of immediate exercise value plus ₹20 of hope/time value before expiry.
- **Check (Method 2):** `(250 × 100000) − (220 × 100000)` = `2,50,00,000 − 2,20,00,000` = **₹30,00,000 (₹30 lakh)** ✓. Upper bound check: `₹50 ≤ 1 × ₹250` ✓.

#### Sum 2: Gearing (Leverage) Ratio & Upside/Downside Effect

- **Question:** Calculate the warrant gearing ratio. If \$P_0\$ rises 20% to ₹300, compare % gain in share vs warrant intrinsic value.
- *(Pause & think: ₹50 controls a ₹250 share—how many times leverage is that?)*
- **Key presses (Method 1):**
  - Gearing: `1 × 250 ÷ 50 =` **5.00x**.
  - New IV at ₹300: `300 − 220 =` **₹80** → % change = `(80 − 30) ÷ 30 × 100 =` **+166.67%** (vs share: `+20%`).
  - If \$W\$ moves ₹50 → ₹80 (time value shrinks to 0 at expiry): `(80 − 50) ÷ 50 × 100 =` **+60.00%**.
- **Meaning:** Every ₹1 invested in the warrant controls ₹5 of underlying equity, magnifying both upside and downside.
- **Check (Method 2):** Downside check at \$P_0 = ₹200\$ (−20%): IV = `max(200 − 220, 0) = ₹0` → **−100%** loss on intrinsic value ✓.

#### Sum 3: 18-Month Preferential Warrant — 25% Upfront, 75% Balance & Forfeiture

- **Question:** For 1 lakh warrants at \$E = ₹220\$ (18-month tenure), compute the 25% upfront payment, 75% balance, and total fresh cash if exercised.
- *(Pause & think: What happens to the 25% if the holder walks away after 18 months?)*
- **Key presses (Method 1):**
  - 25% upfront/warrant: `220 × 25 % =` **₹55** → Total: `55 × 100000 =` **₹55,00,000 (₹55 lakh)**.
  - 75% balance/warrant: `220 × 75 % =` **₹165** → Total: `165 × 100000 =` **₹1,65,00,000 (₹1.65 crore)**.
  - Total fresh cash on exercise: `55 + 165 =` **₹220/warrant** → **₹2.20 crore** total.
- **Meaning:** If unpaid within 18 months, Thulir **forfeits the entire ₹55 lakh**; if exercised, Thulir keeps the host NCD alive and collects ₹2.20 crore fresh equity cash.
- **Check (Method 2):** `220 − 55 = ₹165` balance; `220 × 100000 = ₹2,20,00,000 = ₹2.20 crore` ✓.

#### Sum 4: Dilution Factor \$q = M/(M+W)\$, Post-Exercise Price & Dilution-Adjusted BS Intuition

- **Question:** With \$M = 10\text{ lakh}\$ existing shares and \$N_w = 1\text{ lakh}\$ warrants (\$E = ₹220, P_0 = ₹250\$), find dilution factor \$q\$, post-exercise share price \$P_{\text{diluted}}\$, diluted intrinsic value, and diluted Black-Scholes warrant value if undiluted Black-Scholes call \$C = ₹50\$.
- *(Pause & think: Does issuing 1 lakh cheap shares lower the value of each existing share?)*
- **Key presses (Method 1):**
  - Dilution factor \$q\$: `10 ÷ (10 + 1) = 10 ÷ 11 =` **0.9091** (exact `0.909091`).
  - Post-exercise price: `(10 × 250 + 1 × 220) ÷ 11 = (2500 + 220) ÷ 11 = 2720 ÷ 11 =` **₹247.27**.
  - Diluted IV/warrant: `247.27 − 220 =` **₹27.27**.
  - Dilution-adjusted BS warrant value: `0.9091 × 50 =` **₹45.45**.
  - *(Using `D1.7f7` blended market-value formula: `S' = (250 × 10 + 50 × 1) ÷ 11 = 2550 ÷ 11 =` **₹231.82**.)*
- **Meaning:** Ignoring dilution overstates each warrant by ~₹4.55 (₹50 vs ₹45.45) because 1 lakh new shares dilute the pool.
- **Check (Method 2):** `q × (P0 − E) = (10 ÷ 11) × (250 − 220) = 300 ÷ 11 =` **₹27.27** ✓ (matches `P_diluted − E`!).

#### Sum 5: Past-Exam Numerical Check (`D1.7-20`)

- **Question:** 500 warrants, each buys 1 share at ₹110 when current share price is ₹150. Find total intrinsic value.
- **Key presses:** `150 − 110 = ₹40` ; `40 × 500 =` **₹20,000**.
- **Check:** `(500 × 150) − (500 × 110) = 75,000 − 55,000 =` **₹20,000** ✓.

#### Flagged Wrong / Outdated Recalled Keys (DO NOT MEMORIZE)

- **`D1.4-12` (WRONG):** Recalled key says *“2 months average weekly high-low”* — **WRONG**. Under current **SEBI ICDR Reg 164(1)**, floor price (frequently traded, listed ≥90 trading days) = **HIGHER of 90 trading days VWAP or 10 trading days VWAP** preceding the relevant date.
- **`D1.4-20` (OUTDATED):** Recalled key Option D (*higher of 6 months/26 weeks or 2 weeks weekly high-low*) is the **old pre-2022 rule**, superseded by 90/10 trading days VWAP.
- **`D1.4-26` (OUTDATED/INACCURATE):** Recalled key (*average of high and low over 2 weeks / 2 months*) is **incorrect** under current SEBI ICDR Reg 164(1).
- **`D1.7-13` (WRONG FORMULA):** Recalled caption *“Strike price = Market price − Maximum value of warrant”* is **wrong** (since \$W_{\max} = N P_0\$, for \$N=1\$ that yields \$E=0\$!). Correct relation uses **minimum/intrinsic value**: \$W_{\min} = \max[(P_0 - E)N, 0]\$, so for ITM with \$N=1\$, **\$E = P_0 - W_{\min}\$**.

---

### 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

**Case: Sutlej Precision Components Ltd (Ludhiana, Punjab)** Promoter **Harpreet** plans a preferential issue of **5 lakh detachable share warrants** (exercise ratio \$N=1\$, 18-month tenure) alongside an NCD issue to fund CNC machinery. Current equity base \$M = 20\text{ lakh}\$ shares; current share price \$P_0 = ₹180\$; 90-day VWAP = ₹148; 10-day VWAP = ₹142. Valuer **Simran** sets exercise price \$E = ₹150\$; the warrants trade at \$W = ₹42\$.

1. *(1 mark)* Does \$E = ₹150\$ satisfy SEBI ICDR Reg 164(1) floor price?
   - **Answer:** **Yes.** Floor price = higher of 90-day VWAP (₹148) or 10-day VWAP (₹142) = **₹148**. Since ₹150 ≥ ₹148, it is compliant.
2. *(1 mark)* Compute minimum **25% upfront** payment and **75% balance** (per warrant and total). What if unpaid after 18 months?
   - **Answer:** Upfront = `150 × 25% =` **₹37.50/warrant** (`₹187.50 lakh` total). Balance = `150 × 75% =` **₹112.50/warrant** (`₹562.50 lakh` total). Full exercise cash inflow = **₹7.50 crore**. If unpaid within 18 months, the **₹187.50 lakh** upfront is **forfeited**.
3. *(1 mark)* Find intrinsic value, time value, and gearing ratio.
   - **Answer:** IV = `max(180 − 150, 0) =` **₹30** (`₹150 lakh` total). Time value = `42 − 30 =` **₹12**. Gearing = `180 ÷ 42 =` **4.29x**. Upper bound check: `₹42 ≤ ₹180` ✓.
4. *(1 mark)* Compute dilution factor \$q\$, post-exercise share price \$P_{\text{diluted}}\$, and diluted intrinsic value per warrant.
   - **Answer:** \$q = 20 / (20 + 5) = 20/25 =\$ **0.8000**. \$P_{\text{diluted}} = (20 \times 180 + 5 \times 150) / 25 = 4350 / 25 =\$ **₹174.00**. Diluted IV = `174 − 150 =` **₹24.00** *(Check: `0.80 × 30 = ₹24.00` ✓)*.
5. *(1 mark)* After Harpreet exercises the warrants, does Sutlej’s attached NCD disappear?
   - **Answer:** **No.** The NCD **stays alive** until its own maturity; warrant exercise brings **₹7.50 crore** fresh cash (minus 25% already collected) and expands both cash and equity.

**5 Past-Exam Style Questions (covering points the case does not touch)**

1. **Warrant vs exchange call option (`D1.4f8`):** Which statement is true on exercise? *(a) Both dilute equity (b) Only call options dilute (c) Only warrants create new shares and dilute equity (d) Neither creates new shares.*
   - **Answer:** **(c)** — Warrants are company-issued and create new equity shares (dilutive); call options trade between investors on existing shares (zero dilution).
2. **Convertible vs warrant (`D1.6f1`, `D1.6f3`, `D1.6f4`):** Which feature belongs to a **convertible debenture** rather than a detachable warrant? *(a) Brings fresh cash on exercise (b) Cannot be detached from host bond; commonly callable to force conversion (c) Host debt survives exercise (d) Often issued standalone to promoters.*
   - **Answer:** **(b)** — Convertibles integrate the embedded option (non-detachable), extinguish debt with no new cash, and commonly carry call provisions.
3. **Black-Scholes drivers (`D1.7f3`):** Which factor **DECREASES** the theoretical value of a warrant? *(a) Higher volatility (b) Longer time to expiry (c) Higher risk-free rate (d) Higher ordinary cash dividend.*
   - **Answer:** **(d)** — Higher cash dividends drop the share price ex-dividend, and warrant holders receive no dividends.
4. **FEMA NDI Rules (`D1.4f7`):** Under FEMA NDI Rules (updated 2 Sep 2026), compare upfront % and balance-payment timeline for share warrants vs partly paid shares issued to foreign investors.
   - **Answer:** Both require **≥25% upfront**; balance period is **18 months** for share warrants vs **12 months** for partly paid shares.
5. **Advising a customer: equity vs warrant (`D1.6-6`, `D1.4f5`):** A client wants immediate dividends and voting rights. Should the bank recommend a share warrant or equity share?
   - **Answer:** **Equity share** — warrant holders receive **no dividends and no voting rights** until exercise; warrants suit investors wanting leveraged future upside with limited upfront outlay.

---

### 7. Homework (exact handoff to D04)

- Swathi closes her notebook and asks Mr. Ponnappa one sharp question before leaving: *“A warrant leaves the original loan alive and brings fresh cash on exercise—what if instead the loan itself turns into shares (wiping out the debt with no fresh cash), and what if a foreign investor wants that same convertible bond in US dollars?”* *(That question opens **D04**: Convertible Debentures & FCCBs.)*

---

### 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
D03,1,D1.4f1 D1.4f2 D1.4f3,D1.4-1 D1.4-4 D1.4-13 D1.4-14 D1.4-15 D1.4-16 D1.4-21 D1.4-22 D1.4-23 D1.4-25 D1.4-27
D03,2,D1.4f8,D1.4-2 D1.4-3 D1.4-5 D1.4-8 D1.4-28 D1.4-29 D1.6-5
D03,3,D1.4f4 D1.4f5 D1.4f6,D1.6-6 D1.7-10
D03,4,D1.4f7 D1.4f9,D1.4-6 D1.4-9 D1.4-18 D1.4-19
D03,5,D1.6f1 D1.6f2 D1.6f3 D1.6f4 D1.6f5 D1.6f6,D1.4-7 D1.4-17 D1.4-24 D1.6-1 D1.6-2 D1.6-3 D1.6-4 D1.6-7 D1.7-8
D03,6,D1.7f1 D1.7f2 D1.7f5 D1.7f6,D1.7-3 D1.7-4 D1.7-7 D1.7-9 D1.7-20
D03,7,D1.7f3 D1.7f4 D1.7f7 D1.7f8,A1.1-7 D1.7-1 D1.7-2 D1.7-5 D1.7-6 D1.7-11 D1.7-12 D1.7-17 D1.7-18 D1.7-19 D1.7-21
D03,CHECK,,D1.4-12 D1.4-20 D1.4-26 D1.7-13
```

**CHECK reasons (1 line each):**

- `D1.4-12`: Printed answer (“2 months average weekly high-low”) is wrong; current SEBI ICDR Reg 164(1) uses higher of 90 or 10 trading days VWAP.
- `D1.4-20`: Printed answer (26 weeks / 2 weeks weekly high-low) is the outdated pre-2022 rule; current rule is higher of 90 or 10 trading days VWAP.
- `D1.4-26`: Printed answer (“average of high and low over 2 weeks / 2 months”) is inaccurate; current rule is higher of 90 or 10 trading days VWAP.
- `D1.7-13`: Printed formula (`Strike = Market price − Maximum value`) is wrong (gives \$E=0\$ for \$N=1\$); correct ITM formula uses intrinsic value (\$E = P_0 - W_{\min}\$).

---

### 9. NUMBERS WE ADDED & Class Audit (D03)

- **NUMBERS WE ADDED (for D03 — Thulir Dryers):**
  - 1 lakh warrants (\$N_w = 1,00,000\$) attached to NCDs; Exercise ratio \$N = 1\$; Exercise price \$E = ₹220\$; Current share price \$P_0 = ₹250\$; Market warrant price \$W = ₹50\$ (IV = ₹30, TV = ₹20).
  - Existing founder shares \$M = 10\text{ lakh}\$ (fixed) → dilution factor \$q = 10/11 = 0.9091\$; post-exercise diluted price \$P_{\text{diluted}} = ₹247.27\$; diluted IV = ₹27.27; illustrative undiluted Black-Scholes call \$C = ₹50\$ → diluted BS = ₹45.45.
  - 18-month preferential warrant: 25% upfront = ₹55/warrant (₹55 lakh total), 75% balance = ₹165/warrant (₹1.65 crore total), full exercise cash = ₹2.20 crore.
  - Gearing test scenario: share +20% (₹250 → ₹300) vs −20% (₹250 → ₹200).
- **Class Audit (D03):**
  - *Needs anything taught later?* Convertible debenture mechanics (CCD/PCD, floor value, conversion premium) and FCCBs are intentionally previewed via Step 5 and handed off cleanly to **D04**; Black-Scholes numerical evaluation of \$N(d_1)\$/\$N(d_2)\$ is intuition-only here since ABFM tests drivers, purpose, and dilution adjustment rather than full log-normal tables.
  - *Too full / thin?* **Well-packed but balanced** across 7 steps: high-frequency topics (`D1.4`, `D1.6`, `D1.7` — 53 PYQs total) get crisp memory hooks and worked sums, while `CHECK` flags keep outdated SEBI answers out of learners’ heads.

---

# D04: The convertible debenture, and the one in foreign money (D1.5, D1.8, D1.9, D1.10)

## 1. Goal & Opening

**Goal:** Show how a **convertible debenture** swaps debt into equity with zero fresh cash, value its bond and equity parts, explain why companies issue hybrids, and master **FCCBs** under RBI's Feb 2026 ECB framework.

**Opening:** Kabir taps the warrant sheet from D03 and turns to Swathi. "A warrant only brings fresh cash later while the old debt stays alive. What if a lender wants the loan itself to turn into shares?" Mr. Ponnappa sets down a second sheet: "That is a **convertible debenture**—it swaps debt directly into equity and extinguishes the debt with zero fresh cash. And if Thulir raises that same convertible bond in dollars from non-resident investors under RBI External Commercial Borrowing rules, it is a **Foreign Currency Convertible Bond**, or **FCCB**." (Fixed Thulir base: Coimbatore, 3 years old, solar dryer with crop-learning camera, sales ₹6 crore, loss ₹0.50 crore, 10 lakh founder shares, looking for ₹10 crore.)

---

## 2. Steps (8 Steps)

- **Step 1 — What a convertible debenture is (s.2(30), s.71(1)–(3)) & Indian variants (FCD, PCD, CCD, OCD)** — *asked often — slow + example*

  - *Link:* Answers D03 directly—debt that carries periodic interest and an option or obligation to become equity shares.
  - Under **s.2(30)** Companies Act 2013, a "debenture" includes debenture stock, bonds, or any debt instrument (with or without asset charge; excludes RBI Act Ch. III-D & notified instruments). Under **s.71(1)**, convertible debentures require a special resolution. Under **s.71(3)**, **secured** debentures carry a charge on assets; **unsecured (naked)** debentures carry none. Under **s.71(2)**, **no voting rights** before conversion—voting starts only after conversion into equity.
  - Four Indian variants: **FCD** (Fully Convertible), **PCD** (Partly Convertible—convertible part + non-convertible *khoka* part redeemed in cash), **CCD** (Compulsorily Convertible—treated as **equity** under FEMA FDI rules), and **OCD** (Optionally Convertible—treated as **debt/ECB** under FEMA). Converting a debenture dilutes equity upon conversion.
  - *Hooks:* **s.71(2) = Zero vote till equity** · **PCD = Convert + *Khoka* (cash)** · **CCD = Compulsory = FDI Equity; OCD = Optional = Debt**.


- **Step 2 — Call, Put & Redemption Value Features** — *asked often — slow + example*

  - *Link:* Once issued, who controls early exit—company or investor—and what is paid at maturity?
  - **Call option (issuer right):** Lets the company repay/redeem early after a *call-protection period* (*hard* = barred for fixed years; *soft* = stock must exceed e.g. 130% of conversion price). If **Conversion Value > Call Price**, calling triggers **forced conversion**, wiping debt with zero cash.
  - **Put option (holder right):** Lets the investor sell the bond back at par/accreted value on set dates, capping downside (so coupon is lower). Risk: credit crash triggers simultaneous puts → liquidity crunch.
  - **Redemption value & premium:** Amount repaid at maturity. Issued at par, redeemed at a premium → company debits **Loss on Issue of Debentures** (capital loss) and credits **Premium on Redemption of Debentures** (liability) at issue time; investor gains the premium.
  - *Hooks:* **Call = Company kills debt (forces conversion)** · **Put = Holder protects downside** · **Premium on Redemption = Liability/Loss (≠ Securities Premium)**.


- **Step 3 — Guardrails: DRR, Debenture Trustee & Legacy SEBI (DIP) Rules** — *asked often — slow + example*

  - *Link:* Who protects debenture holders, and when must the company lock up cash reserves?
  - **DRR (s.71(4) & Rule 18(7), 2019 amendment):** **NO DRR** on the **convertible portion** of debentures (FCDs/CCDs)—DRR is strictly for cash redemption. Unlisted companies (other than NBFCs/HFCs/banks/AIFIs) keep **10%** DRR on outstanding non-convertible debentures (pre-2019 **25%** is obsolete). Listed companies & NBFCs/HFCs are exempt from DRR (15% liquid investment rule applies to maturing NCDs where specified).
  - **Debenture Trustee (s.71(5)):** Mandatory *before* any prospectus/offer to public or members exceeding **500 persons** (note: private placement limit under s.42 is 200, not 500). **Rule 18(1)(c)** separately requires a trustee for *any* secured debenture issue regardless of holder count.
  - **Legacy SEBI (DIP) Guidelines, 2000 (replaced by ICDR/NCS, still tested in ABFM):** Clause **10.8.1**—FCD conversion period > **36 months** barred unless optional with *both* put and call; **18 to <36 months** had to be optional for the holder. Clauses **10.1.1–10.1.2**—public/rights debt or convertible issue required **1 credit rating** disclosed in offer document; issues **≥ ₹100 crore** required **2 ratings** from 2 different agencies.
  - *Hooks:* **>500 = Trustee (s.71(5))** · **10% DRR (not 25%) & 0% on convertible** · **18m = Holder option · >36m = Put+Call · ≥₹100 cr = 2 ratings**.


- **Step 4 — Conversion Mechanics: Ratio, Price, Value, Parity & Premium** — *asked often — slow + example*

  - *Link:* Swathi asks: "How many shares does one ₹1,000 debenture buy, and how much extra are we paying?"
  - **Conversion Ratio (CR)** = `Face Value ÷ Conversion Price`. Higher conversion price → *fewer* shares.
  - **Conversion Price (CP)** = `Face Value ÷ Conversion Ratio` (typically set **15%–30% above** today's share price at issuance).
  - **Conversion Value (CV)** = `CR × Current Share Price (P₀)`.
  - **Conversion Parity Price (CPP)** = `Market Price of Debenture ÷ CR` (effective cost per share via bond).
  - **Conversion Premium (%)** = `[(Market Price − CV) ÷ CV] × 100`.
  - **Investment Premium (%)** = `[(Market Price − Straight Bond Value) ÷ Straight Bond Value] × 100`.
  - **Payback (break-even) period** = `Conversion Premium per bond ÷ (Bond Coupon − Dividend on converted shares)`.
  - *Hooks:* **CP uses FACE VALUE, never market price** · **CPP uses MARKET PRICE**.


- **Step 5 — Valuation & Decomposition: Straight Bond Value, Floor, CCD, PCD & Diluted EPS** — *never asked — one line/card (plus core sum)*

  - *Link:* Mr. Ponnappa splits Thulir's debenture in two—what is it worth as a plain loan, and what is the share option worth?
  - **Decomposition:** `Value of Convertible = Straight Debt Value + Embedded Equity Call Option`. Always discount straight debt at **straight non-convertible yield `k_d`**, never the convertible's lower coupon.
  - **Straight Bond Value (SBV / Investment Value):** `I × PVIFA(k_d%, n) + M × PVIF(k_d%, n)`.
  - **Floor Value (OCD):** `max(Straight Bond Value, Conversion Value)`. Market price trades above Floor by **option time value**. Low `P₀` → *busted convertible* (trades like debt, still carries credit risk). High `P₀` → trades like equity.
  - **CCD Valuation (no bond floor!):** Mandatory conversion at year `n`: `V_CCD = Σ C/(1+k_d)^t + [CR × E(P_n)]/(1+k_e)^n`. Coupons discounted at `k_d`; equity at `k_e`.
  - **PCD Valuation:** Split into (1) convertible part valued as CCD + (2) non-convertible *khoka* part valued as straight bond. Check if interest is on full FV pre-conversion and only *khoka* post-conversion.
  - **Diluted EPS (CCD):** Post-conversion, **interest expense becomes zero** and share count rises by newly converted shares.
  - *Hooks:* **Discount at straight `k_d`, not coupon** · **CCD has NO floor** · **Diluted EPS: drop CCD interest + add shares**.


- **Step 6 — Why Issuers & Investors Use Hybrids (Corporate Finance Rationales)** — *asked once — one clear line*

  - *Link:* Why wouldn't Thulir just take a bank loan or sell equity outright?
  - (1) **Sweetening debt:** Conversion/warrant option lowers the coupon (saves near-term cash, NOT a free lunch).
  - (2) **Delayed/backdoor equity at a premium:** Issued at **15%–30% above** `P₀`; avoids immediate dilution & negative signalling (works only if stock rallies).
  - (3) **Mitigating agency conflict (risk-shifting / asset substitution):** Aligns bondholder & shareholder incentives → fewer restrictive covenants (Green 1984 / Damodaran).
  - (4) **Staged capital matching (warrants):** Exercise brings fresh cash when growth arrives (vs **convertible debenture**, which swaps debt for equity with **zero fresh cash**).
  - (5) **Expanding investor base:** Attracts convertible-arbitrage, crossover, and foreign funds (note: arbitrageurs short stock to delta-hedge, pressuring price near issue).
  - (6) **Tax optimization:** Debenture **interest is tax-deductible** pre-conversion (unlike preference/equity dividends); post-conversion equity strengthens D/E ratio.
  - *Hooks:* **Convertible = Swap debt, 0 cash · Warrant = Fresh cash, debt stays** · **Interest = Tax-deductible; Dividend = Appropriation**.


- **Step 7 — Foreign Currency Convertible Bonds (FCCBs) under RBI ECB Rules (Feb 2026)** — *asked once — one clear line*

  - *Link:* Same convertible idea, now in USD/EUR/JPY for non-resident investors under the 1993 FCCB Scheme & RBI ECB Master Direction.
  - **Regulation:** Optionally convertible foreign-currency debt → governed by **ECB norms** (not FDI) until converted.
  - **Feb 2026 ECB Limit (FEMA 3(R)(5)/2026-RB, Sch. I para 5(1)):** Higher of **(a) USD 1 billion outstanding ECB**, or **(b) 300% of net worth** (total external + domestic borrowing, last audited standalone BS). *Old 2023 rule (superseded): USD 750 mn/FY + fixed benchmark+500 bps cap.* **All-in-cost** is now **market-determined** ("prevailing market conditions").
  - **Low coupon + FX risk:** Low/zero FX coupon, but if unconverted and INR falls → **double whammy** (higher INR outflow + no conversion). FX risk vanishes *only* on conversion.
  - **Pricing floor, FDI & MAMP:** Conversion price ≥ SEBI floor price; converted shares must meet FDI sectoral caps; MAMP follows ECB norms (standard **3 years**).
  - **Redemption & buyback:** Unconverted zero-coupon FCCBs redeemed at a **redemption premium** (positive YTM). Premature buyback/refinancing must follow ECB rules.
  - **FX rate rule:** **Conversion Ratio** uses the **fixed issue FX rate**; **Conversion Parity Price** at market price uses the **spot FX rate**.
  - *Hooks:* **Feb 2026 = max(\$1 bn, 300% NW)** · **CR = Fixed FX · Parity = Spot FX** · **Zero-coupon FCCB still has YTM**.


- **Step 8 — SWAGAT-FI (Foreign Investor Access, eff. 1 Jun 2026)** — *never asked — one line/card*

  - *Link:* Makes it easier for trusted foreign institutions to buy Indian securities and hybrids.
  - **SEBI SWAGAT-FI Circular (16 Jan 2026, effective 1 Jun 2026):** Unified **Single Window Automatic & Generalised Access for Trusted Foreign Investors** (sovereign wealth funds, pension funds, regulated funds) with a **10-year registration/KYC cycle** across FPI and FVCI routes. (*Old 2023 FPI regime: 3-year cycle, separate FPI/FVCI onboarding.*)
  - *Hook:* **SWAGAT-FI = 10-year single window (eff. 1 Jun 2026)**.

---

## 3. Confusions (Pairs + 1-Line Separating Test)

1. **Conversion Price (CP) vs Conversion Parity Price (CPP):** *Test:* CP divides **Face Value** by CR; CPP divides **Market Price** of the debenture by CR.
2. **Conversion Premium vs Investment Premium:** *Test:* Conversion premium measures excess over **Conversion Value**; investment premium measures excess over **Straight Bond Value**.
3. **CCD vs OCD (Floor & FEMA):** *Test:* **CCD** = mandatory, **NO bond floor**, **equity** under FEMA; **OCD** = optional, **has bond floor** `max(SBV, CV)`, **debt/ECB** under FEMA.
4. **Convertible Debenture vs Warrant:** *Test:* Converting a debenture **extinguishes debt with ₹0 fresh cash**; exercising a warrant **keeps debt alive and brings fresh cash**.
5. **Securities Premium vs Premium on Redemption (and 200 vs 500 limit):** *Test:* **Securities Premium** is received at issue (capital profit), while **Premium on Redemption** is payable at maturity (loss/liability). Trustee trigger (**s.71(5)**) is **>500 persons**, not s.42's 200 private-placement limit.

---

## 4. Mind Map

- **Centre:** **Convertible Debenture & FCCB**
  - **Types & Law** → FCD / PCD (*khoka*) · CCD (FEMA equity) · OCD (FEMA debt) · s.71(2) no voting · s.71(3) secured/naked · s.2(30) debt definition
  - **Features & Rules** → Call (forced conversion) · Put (downside cap) · DRR 10% (0% conv.) · Trustee >500 persons · Legacy 18m/36m · Legacy ≥₹100cr: 2 ratings
  - **Mechanics & Value** → CR = FV ÷ CP · CV = CR × P₀ · CPP = Mkt ÷ CR · SBV at straight k_d · Floor = max(CV, SBV) · CCD: no bond floor
  - **Why Hybrids** → Lower coupon sweetener · Delayed premium equity · Less agency conflict · Staged warrant cash · Tax-deductible interest
  - **FCCB & Access** → Foreign-currency ECB · Feb 2026: \$1bn/300% NW · Market all-in-cost · CR: fixed FX rate · Parity: spot FX rate · SWAGAT-FI: 10-yr cycle

---

## 5. Sums (Thulir Illustrative Numbers · Basic Calculator `+ − × ÷ % √`)

**Setup:** ₹10 cr issue of 8% FCDs/OCDs = 1,00,000 debentures, **FV = ₹1,000**, coupon **I = ₹80/yr**, **n = 5 yrs**, **CP = ₹250**, **P₀ = ₹225**, debenture **Market Price = ₹1,040**, straight non-convertible yield **`k_d = 12%`**.

1. **Conversion Ratio (CR)** — *How many shares per debenture?*
   - **Keys:** `1000 ÷ 250 =` → **`4` shares** per debenture (total new shares: `100000 × 4 = 4,00,000` = **4 lakh shares**).
   - **Meaning:** One ₹1,000 debenture swaps into 4 shares of Thulir (founders drop from 10 lakh/10 lakh = 100% to 10 lakh/14 lakh = **71.43%**).
   - **Check:** `4 × 250 = 1,000` (FV). *Note:* In PYQ **D1.5-4** & **D1.5-23**, `1000 ÷ 40 = ₹25` CP (or 25 shares). In **D1.5-9**, `500 ÷ 20 = ₹25` CP (ignore market price ₹520; `520 ÷ 20 = ₹26` is parity price).
2. **Conversion Price (CP) check** — *What price per share did the debenture lock in?*
   - **Keys:** `1000 ÷ 4 =` → **`₹250`**.
   - **Meaning:** Fixed 11.11% above `P₀ = ₹225` (`25 ÷ 225 × 100`). **Check:** `250 × 4 = 1,000`.
3. **Conversion Value (CV)** — *What are the 4 shares worth today?*
   - **Keys:** `4 × 225 =` → **`₹900`**.
   - **Meaning:** Immediate equity value inside one debenture. **Check:** `900 ÷ 225 = 4` shares.
4. **Conversion Parity Price (CPP)** — *Effective share cost if buying the bond at ₹1,040?*
   - **Keys:** `1040 ÷ 4 =` → **`₹260`**.
   - **Meaning:** Buying the bond costs ₹260/share—₹35 more than buying stock directly at ₹225. **Check:** `260 × 4 = 1,040`.
5. **Conversion Premium (₹ and %)** — *How much extra over Conversion Value?*
   - **Keys:** `1040 − 900 =` → **`₹140`**; `140 ÷ 900 × 100 =` → **`15.56%`**.
   - **Meaning:** Investor pays 15.56% extra for the bond's downside safety + upside call. **Check:** `900 × 1.1556 = 1,040.04`.
6. **Straight Bond Value (SBV), Floor Value & Investment Premium** — *Value as a plain 12% loan?*
   - **Keys (`PVIF`):** `1.12 × 1.12 = = = =` → `1.762342`; `1 ÷ 1.762342 =` → **`0.567427`** (`PVIF(12%,5)`).
   - **Keys (`PVIFA`):** `1 − 0.567427 = ÷ 0.12 =` → **`3.604776`** (`PVIFA(12%,5)`).
   - **Keys (`SBV`):** `80 × 3.604776 =` → `288.38`; `1000 × 0.567427 =` → `567.43`; `288.38 + 567.43 =` → **`₹855.81`**. *(Using 4-decimal tables: `80 × 3.6048 + 1000 × 0.5674 = ₹855.78`.)*
   - **Floor Value:** `max(CV ₹900, SBV ₹855.81) =` **`₹900.00`**.
   - **Option Component (over SBV):** `1040 − 855.81 =` **`₹184.19`**. **Time Value (over Floor):** `1040 − 900 =` **`₹140.00`**.
   - **Investment Premium:** `184.19 ÷ 855.81 × 100 =` **`21.52%`**.
   - **Meaning:** Bond floor is ₹855.81; stock pulls the effective floor up to ₹900. **Check:** Year-by-year sum `80/1.12 + 80/1.12² + 80/1.12³ + 80/1.12⁴ + 1080/1.12⁵ = ₹855.81`.
7. **Payback (Break-Even) Period** — *Years of coupon advantage to recover ₹140 premium?*
   - **Keys (Thulir actual, ₹0 dividend due to loss):** `140 ÷ 80 =` → **`1.75 years`**.
   - **Keys (if dividend = ₹5/share → `4 × 5 = ₹20`):** `80 − 20 = 60`; `140 ÷ 60 =` → **`2.33 years`**.
   - **Meaning:** Extra coupon covers the conversion premium in 1.75 years (zero dividend) or 2.33 years (₹5 div). **Check:** `1.75 × 80 = ₹140`; `2.333 × 60 = ₹140`.
8. **FCCB Shares upon Conversion** — *Thulir raises \$10 mn, 5-yr, 4% FCCB, fixed FX ₹84/USD, CP ₹280.*
   - **Keys:** `10000000 × 84 =` → `₹84,00,00,000` (₹84 cr); `840000000 ÷ 280 =` → **`30,00,000` shares (30 lakh shares)**.
   - **Meaning:** Per \$1,000 bond: `1000 × 84 ÷ 280 = 300 shares`; annual interest while unconverted = `$4,00,000` (`4% × $10 mn`). **Check:** `30,00,000 × 280 ÷ 84 = $10,000,000`.
- **Recalled-key flag:** In **D1.5-20**, the printed answer (`2-month bottom ₹750`) is **wrong** under both current SEBI ICDR Reg 164(1) (higher of 90-day or 10-day VWAP) and pre-2022 rules (higher of 26-wk or 2-wk average weekly high/low). Always verify against the current rule.

---

## 6. Case (5 Marks) + 5 Past-Exam Style Questions

**Case — Mahanadi Solar Systems Ltd (Bhubaneswar, Odisha):** Treasury manager **Debashis** and advisor **Pallavi** structure a ₹120 crore issue of **7% Optionally Convertible Debentures (OCDs)** with Face Value **₹1,000**, tenure **5 years**, conversion price **₹400**, current share price **₹360**, straight non-convertible yield **`k_d = 11%`**, currently trading at **₹1,050**.

1. **Calculate Conversion Ratio (CR), Conversion Value (CV), and Conversion Parity Price (CPP).** *(1.5 marks)*
   - `CR = 1000 ÷ 400 = 2.5 shares` · `CV = 2.5 × 360 = ₹900` · `CPP = 1050 ÷ 2.5 = ₹420`.
2. **Calculate Conversion Premium (%) over Conversion Value.** *(1 mark)*
   - `(1050 − 900) ÷ 900 × 100 = 150 ÷ 900 × 100 = 16.67%`.
3. **Compute Straight Bond Value (`PVIF(11%,5)=0.5935`, `PVIFA(11%,5)=3.6959`) and Floor Value.** *(1.5 marks)*
   - `SBV = 70 × 3.6959 + 1000 × 0.5935 = 258.71 + 593.50 = ₹852.21` (exact unrounded: ₹852.16). `Floor = max(₹900, ₹852.21) = ₹900.00`.
4. **Under legacy SEBI (DIP) Guidelines, how many credit ratings would this ₹120 crore issue need, and does it require a Debenture Trustee if offered to 600 investors?** *(1 mark)*
   - **2 credit ratings** from two different agencies (≥ ₹100 cr). **Yes, Trustee required** (s.71(5): >500 persons; also mandatory if secured under Rule 18(1)(c)).

**5 Past-Exam Style Questions (covering points outside the Case):**

1. **Do CCDs carry a Straight Bond Value floor or require DRR?**
   - *Answer:* **No** to both. Conversion is mandatory (no cash redemption → no bond floor, and no DRR under s.71(4)/Rule 18(7)).
2. **A debenture holder demands voting rights before conversion under a special resolution. Is that lawful?**
   - *Answer:* **No.** Companies Act **s.71(2)** is an absolute bar—no company can issue debentures carrying voting rights before conversion.
3. **Compare the cash-flow effect of converting a debenture versus exercising a warrant.**
   - *Answer:* Debenture conversion swaps debt for equity with **zero fresh cash** and extinguishes debt. Warrant exercise brings **fresh cash** and keeps the host debt alive.
4. **Under RBI's February 2026 ECB framework (FEMA 3(R)(5)/2026-RB), what is the automatic-route limit for an Indian company raising FCCBs?**
   - *Answer:* Higher of **USD 1 billion outstanding ECB** or **300% of net worth** (total external + domestic borrowing per last audited standalone balance sheet), replacing the old USD 750 mn/FY cap. All-in-cost is market-determined.
5. **What is the effective date and registration cycle of SEBI's SWAGAT-FI framework?**
   - *Answer:* Circular dated 16 Jan 2026, **effective 1 June 2026**—unified single-window **10-year registration/KYC cycle** for trusted foreign investors across FPI and FVCI routes.

---

## 7. Homework (Exact Handoff to D05)

Yazhini and Kabir now understand hybrids, warrants, convertibles, and FCCBs. Mr. Ponnappa points to Thulir's three-year age and ₹6 crore sales and asks: **"Before approaching any venture fund or angel, does Thulir legally qualify as a DPIIT-recognized start-up, and what tax and compliance doors does that badge unlock?"**

---

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
D04,1,D1.5f1 D1.5f2 D1.5f7 D1.5f8 D1.5f12,D1.5-1 D1.5-2 D1.5-3 D1.5-7 D1.5-8 D1.5-10 D1.5-12 D1.5-13 D1.5-17 D1.5-18 D1.5-22 D1.5-25 D1.5-26 D1.5-29 D1.5-30 D1.5-32
D04,2,D1.5f3 D1.5f4 D1.5f14,D1.4-10 D1.5-6 D1.5-24 D1.5-28
D04,3,D1.5f5 D1.5f9 D1.5f10 D1.5f11 D1.5f13,D1.5-15 D1.5-19 D1.5-27
D04,4,D1.5f6 D1.8f2 D1.8f6,D1.5-4 D1.5-9 D1.5-11 D1.5-14 D1.5-16 D1.5-23 D1.5-31
D04,5,D1.5f15 D1.8f1 D1.8f3 D1.8f4 D1.8f5 D1.8f8,
D04,6,D1.9f1 D1.9f2 D1.9f3 D1.9f4 D1.9f5 D1.9f6,D1.5-21
D04,7,D1.10f1 D1.10f2 D1.10f3 D1.10f4 D1.10f6 D1.10f7,D1.10-1
D04,8,D1.10f5,
D04,CHECK,D1.8f7,D1.5-20
```

- **CHECK reasons:**
  - `D1.8f7`: `other` column wrongly writes `Floor value = max(SBV, CV) + Option Time Value`; correct rule is `Market Price = Floor Value + Option Time Value` (the `point` column `Equity/Option Component = Price − SBV` is correct).
  - `D1.5-20`: Printed answer (`2-month bottom ₹750`) is wrong under both current SEBI ICDR Reg 164(1) (higher of 90-day or 10-day VWAP) and pre-2022 rule (higher of 26-wk or 2-wk average weekly high/low).

---

## 9. NUMBERS WE ADDED & Class Audit (D04)

**NUMBERS WE ADDED (D04):**

- Illustrative Thulir Convertible Debenture: ₹10 crore of **8% FCDs/OCDs** (1,00,000 debentures × FV **₹1,000**), coupon **₹80/yr**, tenure **5 years**, **CP = ₹250** (**CR = 4** shares/debenture), straight non-convertible yield **`k_d = 12%`**, **`P₀ = ₹225`**, market debenture price **₹1,040**; illustrative dividend **₹5/share** for alternative payback check (alongside actual ₹0 dividend).
- Illustrative Thulir FCCB: **\$10 million**, **5-year**, **4% coupon**, fixed FX **₹84/USD**, **CP = ₹280** (= 30 lakh shares).
- Case entity (Mahanadi Solar Systems Ltd): ₹120 cr of 7% OCDs, FV ₹1,000, 5 yrs, CP ₹400, `P₀ = ₹360`, `k_d = 11%`, market price ₹1,050, 600 investors.

**Class Audit (D04):**

- **Needs anything taught later?** `D1.5-3` references Masala Bonds and Green Bonds (`D6.2f8`, covered in Module D green finance / D19); the convertible-dilution statement is fully answered here. `D1.5-21` contrasts convertibles with warrants (already covered in D03).
- **Split recommendation (36 facts > 35):** Split D04 cleanly into **D04a (Steps 1–4, 16 facts)** — *Convertible debenture structure, call/put, DRR/trustee/DIP rules & conversion mechanics* — and **D04b (Steps 5–8, 19 facts + 1 CHECK)** — *Valuation (SBV/floor/CCD/PCD/EPS), hybrid rationales, FCCB under Feb 2026 ECB rules & SWAGAT-FI*.

---

# Cross-Class Audit & Consolidated NUMBERS WE ADDED (D01–D04)

## 1. Prerequisite & Sequencing Audit

- **D01 → D02 → D03 → D04 flow:** Clean linear progression on **Thulir Dryers Private Limited** (sales ₹6 cr, loss ₹0.50 cr, 10 lakh founder shares, seeking ₹10 cr). D01 introduces the hybrid shelf and mezzanine finance; D02 covers preference shares (Companies Act 2013 + RBI Basel III PNCPS) and newer hybrids; D03 covers share warrants (fresh cash, host debt survives, SEBI/FEMA rules, valuation & dilution); D04 covers convertible debentures (debt extinguished, zero fresh cash, SBV/floor/CCD/PCD valuation) and FCCBs under Feb 2026 RBI ECB norms, handing off cleanly to D05 (DPIIT start-up recognition).
- **Out-of-class items (`MOVE`):** `D7.12-3` → `D24` (from D01; Green Shoe Option IPO/SPAC mechanics, also flagged for wrong recalled answer).
- **Quarantined wrong/outdated recalled keys (`CHECK`):** `D1.3-31`, `D1.3-35` (D02); `D1.4-12`, `D1.4-20`, `D1.4-26`, `D1.7-13` (D03); `D1.8f7`, `D1.5-20` (D04).

## 2. Class Load & Split Recommendation

- **D01 (24 facts, 39 questions):** Balanced 7-step class.
- **D02 (27 facts, 52 questions):** Slightly full across statutory law + valuation + bank PNCPS + newer hybrids; well-contained by keeping Steps 4 and 7 concise.
- **D03 (23 facts, 53 questions):** Balanced 7-step class.
- **D04 (36 facts > 35, 33 questions):** Exceeds the 35-fact ceiling — recommended split into **D04a (Steps 1–4: Convertible Debenture Law, Features & Conversion Mechanics)** and **D04b (Steps 5–8: Valuation, Hybrid Rationales, FCCBs & SWAGAT-FI)**.

## 3. Consolidated NUMBERS WE ADDED (D01–D04)

- **Thulir Dryers Private Limited (base from `story.md` unchanged):** Sales ₹6 cr, loss ₹0.50 cr, 10 lakh founder shares, looking to raise ₹10 cr.
- **D01:** Pre-money indicative value ₹200/share (₹20 cr); mezzanine ₹10 cr at 14% cash + 2% PIK + 1 lakh warrants (strike ₹200, 5-yr bullet) vs 12% senior bank loan; exit check price ₹300/share.
- **D02:** Preference share term sheet ₹10 cr of 10% RPS (FV ₹100, 10 lakh shares, 10-yr par redemption, `r_p = 12%` → ₹88.70/share); Mandovi Bank PNCPS RWAs ₹10,000 cr (1.5% AT1 cap = ₹150 cr).
- **D03:** 1 lakh NCD-attached warrants (`N=1`, `E=₹220`, `P0=₹250`, `W=₹50`, `M=10 lakh`, `q=0.9091`, 25% upfront = ₹55/warrant, 18-month tenure); gearing test ₹300 / ₹200.
- **D04:** ₹10 cr of 8% FCDs/OCDs (1 lakh × FV ₹1,000, 5 yrs, CP ₹250, CR 4, `kd=12%`, `P0=₹225`, market price ₹1,040; illustrative ₹5 dividend check); FCCB \$10 mn, 5-yr, 4% coupon, fixed FX ₹84/USD, CP ₹280.
