# ABFM_PLAN_C4 r1 (Part 2 of 2): Class Plan for C12, Pack Review, and Numbers Added

Companion file: `from_gemini_ABFM_PLAN_C4_r1_part1.md` (Input row-count verification and Class Plans for C10 and C11).

---

# C12 · More Hard Cases: Cash & Cross-Holdings, Warrants & Black-Scholes, Cyclicals, Holding Companies, and E-Commerce (C4.8, C4.9, C4.10, C4.11, C4.12)

## 1. Goal & Opening

- **Goal:** Handle five advanced valuation adjustments cleanly — separating cash and cross-holdings, valuing warrants/convertibles and Black-Scholes options, normalising cyclical earnings, applying Sum-of-the-Parts (SOTP) to holding companies, and valuing e-commerce platforms on unit economics.
- **Opening (Module C story — Kudla Foods Limited, Mangaluru):** Answering C11's homework, Padmini lays Malnad Provisions' annual report next to Kudla Foods' clean balance sheet (`Cash ₹2 crore`, `Debt ₹10 crore`, `1 crore shares`). Real-world buyers and targets rarely stay neat, she warns Akash: Kudla sits on ₹2 crore of cash, Malnad holds minority stakes in regional distributors and has issued convertible bonds and warrants, cashew prices swing with harvest cycles, large Indian groups sit inside holding companies, and Nazeer wants to launch an online snack marketplace. One careless mix-up — double-counting cash interest, ignoring warrant dilution, or applying a retail sales multiple to GMV — can throw a valuation off by crores.

## 2. Steps (8 Steps)

- **Step 1 — Cash & Non-Operating Cross-Holdings: separate valuation without double-counting (C4.8)**

  - *Link from Opening:* Start right on Kudla Foods' balance sheet with its ₹2 crore cash and Malnad's outside stakes — why must cash and cross-holdings be pulled out of operating DCF?
  - *Content:* **Separate-cash approach**: cash has zero beta, so discount operating FCFF (strictly EXCLUDING interest income on cash) at operating WACC (with operating beta unlevered for cash), then **ADD Cash & Marketable Securities** to get Firm Value — never include cash interest inside EBIT AND add cash separately (double-counting) (`C4.8f1`, `C4.8f2`). **Wasting vs. non-wasting cash**: non-wasting cash earning fair risk-free rates is worth `1.0x` face value, whereas wasting cash (below-market returns or value-destroying management) trades at a discount (`<1.0x`) (`C4.8f3`). When computing **operating ROIC/ROE**, use non-cash earnings and non-cash invested capital `Book Debt + Book Equity − Cash` (`C4.8f7`). **Three accounting categories of cross-holdings** (`C4.8f4`): (1) **Minority Passive** (`<20%`, only dividends in income) and (2) **Minority Active** (`20–50%`, equity method) — NOT consolidated, so **ADD market value (or standalone DCF)** of the affiliate stake (never historical book cost) (`C4.8f5`); (3) **Majority Active** (`>50%`, full consolidation includes 100% of subsidiary cash flows) — therefore **SUBTRACT estimated MARKET VALUE of Minority Interest** (`Book Minority Interest × Sector P/BV`, never book value) to reach parent equity (`C4.8f6`).
  - *Depth:* **Never asked standalone** (part of `C4.1-3` overview) — crisp 3-category cross-holding table + Kudla ₹2 crore cash illustration.


- **Step 2 — Warrants, Convertibles, Exact Option-Value vs. Treasury Stock, and M&A If-Converted Method (C4.9)**

  - *Link from Step 1:* After adjusting firm value for cash and cross-holdings, Akash wants to divide Equity Value by shares — but what if the company has issued warrants, ESOPs, or convertible bonds?
  - *Content:* A **warrant** is a company-issued long-term call option to buy newly issued shares at a fixed strike price; unlike exchange-traded options, exercising warrants creates new shares (**dilution**) (`C4.9f2`). Two ways to adjust per-share value for warrants/ESOPs: (1) **Exact Option-Value Method** (preferred): `Total Equity Value − Option Value of Warrants/ESOPs`, then divide by **CURRENT shares outstanding** (never divide by diluted shares after already subtracting option value — double-penalising!) (`C4.9f3`); (2) **Treasury Stock Approach**: `(Equity Value + Warrant Exercise Proceeds) ÷ (Existing Shares + Warrant Shares)` — ignores option time value, so it understates warrant claims when out-of-the-money (`C4.9f4`). A **convertible bond** = `Straight Corporate Bond + Embedded Call Option` (`Conversion Value = Conversion Ratio × Share Price`; `Floor Price = max(Straight Bond Value, Conversion Value)`; `Conversion Premium = Bond Price − Conversion Value`) (`C4.9f1`, `C4.9f5`). To split a convertible bond: discount coupons & face value at the firm's **straight-bond market yield** (never its low coupon rate) to get Straight Debt, then `Equity Conversion Option = Market Value of Convertible − Straight Debt Value` (`C4.9f6`). **M&A If-Converted Method** (high-frequency exam rule!): when `Offer Price > Conversion Price` (**in-the-money**), assume full conversion — **add conversion shares (`Par / Conversion Price`) to diluted shares AND remove the convertible bond from Total Debt**; when out-of-the-money (`Offer Price < Conversion Price`), add zero shares and keep debt at par/carrying value (`C4.9f9`).
  - *Depth:* **Asked often** (`C4.9-1` x2, `C4.9-2` x2) — taught slowly with the ₹120 vs. ₹90 in-the-money If-Converted walkthrough and Exact Option-Value sum.


- **Step 3 — Call Option Basics & Black-Scholes Formula and Assumptions (C4.9)**

  - *Link from Step 2:* Both warrants and convertible bonds hold an embedded call option — how do we actually price a call option from scratch?
  - *Content:* **Call option basics**: right (not obligation) to buy the underlying at strike `K`; expiration payoff = `max(S − K, 0)` (exercised only if `S > K`; distinct from net profit = payoff minus premium); `Option Premium = Intrinsic Value + Time Value`, where `Intrinsic Value = max(S − K, 0)` and `Time Value = Premium − Intrinsic Value` (`C4.9f12`). **Black-Scholes Model**: prices European non-dividend-paying call options (applied to warrants, convertibles, undeveloped patents, and distressed firm equity) (`C4.9f8`). Formula: `C = S·N(d1) − K·e^(−rt)·N(d2)`, with 5 inputs: underlying price `S`, strike `K`, time `t`, continuous risk-free rate `r`, and variance `σ²` of `ln(S)`, where `d1 = [ln(S/K) + (r + σ²/2)·t] / (σ√t)` and `d2 = d1 − σ√t` (`C4.9f8`, `C4.9f10`). Continuous dividend yield `y` adjustment: multiply `S` by `e^(−yt)` and replace `r` with `(r − y)` in `d1`; Put formula: `P = K·e^(−rt)·(1 − N(d2)) − S·e^(−yt)·(1 − N(d1))` (`C4.9f10`). **Assumptions**: continuous price process with no jumps (normal limiting distribution), European exercise, constant volatility and continuous risk-free rate, no dividends (or continuous yield `y`) (`C4.9f10`). **Three caveats** when using Black-Scholes for warrants/convertibles: long maturity (non-constant variance/rates), share dilution on exercise, and possible early exercise (use Binomial tree + dilution adjustment) (`C4.9f7`).
  - *Depth:* **Asked very often** (`C2.4-16`, `C4.1-9`, `C4.9-3` x2, `C4.9-4`, `C4.9-5`, `C4.9-6`, `C4.9-7`, `C4.9-9`) — taught slowly with intrinsic/time-value sum and clear formula walkthrough.


- **Step 4 — Black-Scholes Input Sensitivities & Full Worked Numerical (C4.9)**

  - *Link from Step 3:* In the exam, Black-Scholes questions rarely ask you to compute `N(d1)` by hand — they test how each of the six inputs moves Call and Put values, or give you `N(d1)` and `N(d2)` to plug in.
  - *Content:* **Directional sensitivities** (`C4.9f11`):
    - Increase in `S` → Call **+**, Put **−**
    - Increase in `K` → Call **−**, Put **+**
    - Increase in variance `σ²` → Call **+**, Put **+**
    - Increase in time `t` → Call **+**, Put **+**
    - Increase in interest rate `r` → Call **+**, Put **−**
    - Increase in dividends → Call **−**, Put **+** *(Memory hook: **V**olatility and **T**ime lift **Both** Call and Put; higher **K** and **Dividends** hurt a Call.)*
  - Walk through the textbook **Black-Scholes numerical** (`S = 100`, `K = 80`, `t = 10 yrs`, `r = 10%` continuous, `σ = 40%`, `σ² = 0.16`, `d1 = 1.5994 → N(d1) = 0.9451`, `d2 = 0.3345 → N(d2) = 0.6310`, `e^(−1.0) = 0.3679` → `Call = 75.94`, `Put = 5.37`, distressed debt `= S − Call = 24.06`) (`C4.9f13`).
  - *Depth:* **Asked often** (`C4.9-4`, `C4.9-6`, `C4.9-8`) — taught slowly with the 6-input sign table and step-by-step calculator check.


- **Step 5 — Cyclical vs. Non-Cyclical Firms & the Cyclical P/E Paradox (C4.10)**

  - *Link from Step 4:* Leaving options behind, Nazeer points out that raw cashew and steel prices swing wildly over five-to-seven-year cycles — why does projecting a boom year destroy a valuation?
  - *Content:* **Cyclical firms** (steel, cement, autos, commodities) swing sharply with GDP/commodity cycles, carry high operating leverage, and have higher systematic **beta (`> 1.0`)** and higher cost of equity (`C4.10f1`, `C4.10f2`, `C4.10f6`). **Non-cyclical / defensive firms** (FMCG, pharma, utilities) have lower beta (`< 1.0`), steady margins, and suit standard DCF and Gordon Growth DDM (`C4.10f2`, `C4.10f6`, `C4.10f7`). **Base-year trap**: projecting a peak boom year grossly overvalues the firm, while projecting a trough recession year grossly undervalues it (`C4.10f3`). **Cyclical P/E Paradox (Peter Lynch)**: cyclical stocks show deceptively **LOW P/E ratios near cycle peaks** (inflated earnings) and **HIGH P/E ratios near cycle troughs** (collapsed earnings) — never buy a steel stock just because its peak P/E is `4x` (`C4.10f5`).
  - *Depth:* **Asked twice** (`C4.10-1`, `C4.10-3`) — taught slowly with the Peak-Low-P/E vs. Trough-High-P/E paradox.


- **Step 6 — Normalising Cyclical Earnings & Recovery-Delay Discounting (C4.10)**

  - *Link from Step 5:* If neither peak nor trough earnings can be trusted, how does Padmini build a fair base year for a cyclical firm?
  - *Content:* **Normalized Earnings Method**: look back **5–10 years** to span an entire economic cycle (never just 2 years) (`C4.10f4`, `C4.10f8`). Use simple average rupee earnings ONLY if firm scale has not changed; if scale has grown or shrunk, apply **historical average operating margin to current revenue** (`Current Revenue × Avg Operating Margin`) or **average ROC to current invested capital** (`C4.10f4`, `C4.10f8`). If recession recovery will take `n` years, **discount normalized firm value back `n` years at WACC** (`÷ (1 + WACC)^n`) — illustrated by Damodaran's **Volvo 1992** benchmark (`4.1%` avg 1988–92 margin × `83,002M Sk` = `3,403M Sk` normalized EBIT; 2-year recovery discounted by `1.0736²`) (`C4.10f8`).
  - *Depth:* **Asked twice** (`C4.10-1`, `C4.10-3`) — worked sum with our own numbers + Volvo 1992 benchmark reference.


- **Step 7 — Holding Companies: Companies Act Definition, SOTP & Holding-Company Discount (C4.11)**

  - *Link from Step 6:* Many Indian conglomerates house cyclical and defensive businesses under one parent — how do we value a holding company?
  - *Content:* **Companies Act, 2013 Sec 2(46) & 2(87)**: a holding company controls the **composition of a subsidiary's Board** OR holds **more than one-half (`>50%`, NOT exactly 50%)** of its total voting power (`C4.11f1`, `C4.11f2`). **Standalone P/E is misleading** because standalone earnings include only dividends received, not the parent's full economic share of subsidiary profits (`C4.11f6`). Primary method: **Sum-of-the-Parts (SOTP) / Adjusted NAV** = `Sum(Stake_i × Value_i) + Parent Cash − Parent Debt − PV(Parent HQ Overhead)` (`C4.11f3`). For **unlisted subsidiaries**, use standalone DCF or sector peer multiples (never historical paid-up capital cost) (`C4.11f7`). Apply a **Holding Company / Conglomerate Discount** (typically **15–40%** below raw SOTP NAV) for tax leakage on exit, lack of direct cash-flow control, corporate overhead, and complexity; opaque multi-layered cross-holdings widen the **complexity discount**, while transparent pure-play structures shrink it (`C4.11f1`, `C4.11f4`, `C4.11f5`).
  - *Depth:* **Never asked standalone** (part of `C4.1-3` overview) — crisp Sec 2(46)/2(87) `>50%` rule + SOTP formula + HoldCo discount card.


- **Step 8 — E-Commerce Platforms: GMV vs. Net Revenue, Unit Economics (CLV/CAC), Network Effects & Negative Working Capital (C4.12)**

  - *Link from Step 7:* Finally, Nazeer asks how investors value fast-growing online snack marketplaces that post heavy early losses.
  - *Content:* E-commerce platforms show rapid GMV/revenue growth with early operating losses because **Customer Acquisition Costs (CAC)** are expensed upfront, making trailing P/E useless (`C4.12f1`, `C4.12f2`). **GMV vs. Net Revenue**: Gross Merchandise Value (GMV) is total transaction value on the marketplace, whereas **Net Revenue** is only the platform's commission (`Take Rate = Net Revenue / GMV`) — NEVER apply a retail EV/Sales multiple to GMV, and never compare EV/GMV across platforms with wildly different take rates (`C4.12f4`, `C4.12f5`). **Unit Economics (Customer-Based Valuation)**: project active users, ARPU, **Customer Lifetime Value (CLV)**, and **CAC**; sustainable growth requires **`CLV > CAC`** (`Value = Existing Users × Net Value + New Users × [CLV − CAC] − PV(Corporate Drag)`) (`C4.12f3`). Early multiples: `EV/Revenue`, `EV/GMV`, `EV/MAU` (transitioning to `EV/EBITDA` at scale) (`C4.12f5`). **Network effects** create winner-take-most dynamics and high incremental margins for surviving leaders (`C4.12f6`). **Negative working capital**: customers pay upfront via UPI/cards while sellers are paid days later, creating a cash inflow tailwind during growth — which **reverses sharply into a cash drain if GMV shrinks** (`C4.12f7`).
  - *Depth:* **Never asked standalone** (part of `C4.1-3` overview) — crisp GMV vs. Net Revenue trap + `CLV > CAC` + negative NWC reversal warning.

## 3. Confusions (5 Pairs)

1. **Adding Cash Separately vs. Keeping Cash Interest in Operating EBIT:** Operating FCFF must **exclude** cash interest income when Cash is added separately to Firm Value — *Test:* If Cash is added at the end, strip interest on cash out of EBIT and strip Cash out of ROIC invested capital.
2. **M&A If-Converted Method (In-the-Money Convertibles):** When `Offer Price > Conversion Price`, add converted shares AND **remove** the convertible bond from Total Debt — *Test:* Never count the same convertible bond as both new shares AND remaining debt.
3. **Black-Scholes `K` & Dividends vs. `S`, `σ²`, `t`, `r` (Call Option):** Higher `S`, `σ²`, `t`, and `r` **increase** Call value; higher `K` and **dividends** **decrease** Call value — *Test:* Does higher strike `K` make buying cheaper or costlier? Costlier → lower Call value.
4. **Cyclical P/E Paradox (Peak vs. Trough):** Cyclical stocks look "cheap" (low P/E) at **cycle peaks** and "expensive" (high P/E) at **cycle troughs** — *Test:* Before cheering a `4x` steel P/E, check whether margins are at a 10-year peak; normalize over 5–10 years.
5. **GMV vs. Net Revenue (E-Commerce) & `>50%` vs. `50%` (Holding Companies):** GMV is total platform sales, while Net Revenue is only `Take Rate × GMV`; under Companies Act Sec 2(87), subsidiary status requires **more than 50%** voting power (or Board control), not exactly 50%.

## 4. Mind Map

- **Centre:** Five Advanced Valuation Cases (C12)
  - **Cash & Cross-Holdings (C4.8)**
    - Separate cash; zero beta
    - Wasting cash < 1.0x
    - <50%: add market value
>     - 50%: subtract MV Minority
    - Non-cash ROIC denominator
  - **Warrants & Black-Scholes (C4.9)**
    - Exact Option vs. Treasury
    - If-Converted: ITM removes debt
    - Call = Intrinsic + Time
    - BS: S·N(d1) − Ke^(−rt)·N(d2)
    - Call +: S, σ², t, r
    - Call −: K, dividends
  - **Cyclical Firms (C4.10)**
    - High beta (>1.0)
    - Peak = low P/E paradox
    - Normalize 5–10 yr cycle
    - Discount n-yr recovery
  - **Holding Companies (C4.11)**
    - Sec 2(46)/(87): >50% vote
    - SOTP − Debt − HQ PV
    - HoldCo discount: 15–40%
    - Unlisted subs: DCF/Comps
  - **E-Commerce (C4.12)**
    - Net Revenue = GMV × Take
    - Unit economics: CLV > CAC
    - Network effects moat
    - Negative NWC reverses!

## 5. Sums (Worked Twice on a Basic Calculator)

- **Sum 1 — Call Option Intrinsic Value & Time Value (`C4.9f12`):**
  - *Numbers:* Current share price `S = ₹105`, strike price `K = ₹100`, market call premium = `₹8.50`.
  - *Way 1:* `Intrinsic Value = max(105 − 100, 0) = ₹5.00`. `Time Value = 8.50 − 5.00 = ₹3.50`.
  - *Way 2 (Check):* `Intrinsic (5.00) + Time Value (3.50) = ₹8.50` option premium. If `S` were `₹95`, intrinsic = `₹0` and entire premium = time value.
- **Sum 2 — M&A If-Converted Method (In-the-Money Convertible Bond):**
  - *Numbers:* Target has 1 crore basic shares, ₹18 crore par value of convertible bonds convertible at ₹90/share, and Acquirer offers ₹120/share.
  - *Way 1:* Since `Offer (120) > Conversion Price (90)`, bond is **in-the-money** → full conversion. `New Shares = 18 crore ÷ 90 = 0.20 crore (20 lakh) shares`. `Diluted Shares = 1.00 + 0.20 = 1.20 crore`. `Equity Purchase Value = 1.20 × 120 = ₹144 crore`, and **remove ₹18 crore from Total Debt**.
  - *Way 2 (Check):* Bondholders' conversion payout = `0.20 crore × 120 = ₹24 crore` (strictly greater than ₹18 crore par, proving why they convert!); Basic equity = `1.00 × 120 = ₹120 crore`; Total = `120 + 24 = ₹144 crore`.
- **Sum 3 — Cyclical Normalization with 2-Year Recovery Delay:**
  - *Numbers:* A cyclical alloy maker has current revenue ₹200 crore, 8-year average operating margin 10%, tax 25%, stable reinvestment 40% of NOPAT, WACC 10%, perpetual growth 4%, and recovery takes `n = 2` years.
  - *Way 1:* Normalized EBIT = `200 × 10 % = ₹20 crore`. `NOPAT = 20 × 0.75 = ₹15 crore`. `Normalized FCFF = 15 × (1 − 0.40) = ₹9 crore`. Value at Year 2 recovery = `9 ÷ (0.10 − 0.04) = 9 ÷ 0.06 = ₹150 crore`. Discount 2 years back at 10%: `150 ÷ 1.10 ÷ 1.10 = ₹123.97 crore`.
  - *Way 2 (Check):* `1.10 × 1.10 = 1.21`; `123.97 × 1.21 = 150.00` crore; `150 × 0.06 = ₹9 crore` FCFF.

## 6. Case & Untouched Questions

- **5-Mark Case — Mahanadi Industrial Holdings Limited, Cuttack (Debasmita, investment banker; Ranjan, analyst; Subhashis, credit officer):**

  - Mahanadi Industrial Holdings owns 60% of a listed steel subsidiary (market cap ₹1,000 crore; consolidated financials include 100% of it), 30% of a listed logistics associate (market cap ₹200 crore), ₹50 crore of non-wasting cash, ₹100 crore of parent-level debt, and parent HQ overhead with PV ₹40 crore. Meanwhile, an acquirer bids ₹150/share for a separate target that has ₹10 crore convertible bonds with a ₹100 conversion price, and also checks a cyclical ferro-alloy unit currently showing a `4x` trailing P/E at the peak of an alloy boom.
  - *Q1:* Under Companies Act, 2013 Sec 2(87), is the 60% steel firm a subsidiary, and how are the 60% steel stake and 30% logistics stake treated in SOTP / consolidation? *(Answer: Yes, `60% > 50%` voting power makes it a subsidiary. In consolidated DCF, subtract the estimated MARKET VALUE of the 40% Minority Interest; for the non-consolidated 30% associate, ADD the market value `30% × 200 = ₹60 crore`.)*
  - *Q2:* Compute Mahanadi's raw SOTP Equity Value and its value after a 20% Holding Company Discount. *(Answer: Stakes = `60% × 1000 + 30% × 200 = 600 + 60 = ₹660 crore`; `+ Cash 50 − Debt 100 − HQ PV 40 = ₹570 crore` raw SOTP; after 20% HoldCo discount = `570 × 0.80 = ₹456 crore`.)*
  - *Q3:* Under the M&A If-Converted Method, how should Debasmita treat the ₹10 crore convertible bonds (`conversion price ₹100`, `offer price ₹150`)? *(Answer: Offer ₹150 > Conversion ₹100, so in-the-money — assume full conversion, add `10 crore / 100 = 10 lakh` shares to diluted shares, and remove ₹10 crore from Total Debt.)*
  - *Q4:* Subhashis wants to buy the ferro-alloy unit solely because its trailing P/E is `4x` during an alloy boom. What valuation trap is he falling into, and how should Ranjan fix it? *(Answer: Cyclical P/E paradox — cyclical stocks look cheap with low P/E at cycle peaks; normalize margins/earnings over a full 5–10 year economic cycle.)*
  - *Q5:* If Mahanadi's listed steel subsidiary also holds ₹30 crore of cash, why must Ranjan exclude cash interest from EBIT when valuing operating assets separately and exclude cash from ROIC invested capital? *(Answer: Including cash interest in EBIT while adding cash separately double-counts cash; leaving cash in ROIC's denominator artificially depresses operating return.)*


- **5 Past-Exam Style Questions (Untouched Points):**

  1. Write the Black-Scholes European non-dividend call option formula, define `d2`, and list its five inputs. *(`C = S·N(d1) − K·e^(−rt)·N(d2)`, `d2 = d1 − σ√t`; five inputs: `S`, `K`, `t`, `r`, `σ²` — `C4.9f8`, `C4.9f10`.)*
  2. How does an increase in (a) volatility `σ²`, (b) strike price `K`, and (c) dividends affect a call option's value? *(Higher `σ²` increases Call value; higher `K` and higher dividends decrease Call value — `C4.9f11`.)*
  3. Contrast the Exact Option-Value Method and the Treasury Stock Approach for valuing employee warrants/ESOPs. *(Exact Option-Value subtracts warrant option value from Total Equity and divides by CURRENT shares; Treasury Stock adds exercise cash proceeds to Equity and divides by diluted shares, ignoring option time value — `C4.9f3`, `C4.9f4`.)*
  4. An online marketplace reports ₹1,000 crore of GMV and an 8% take rate. What is its Net Revenue, and why is applying a retail EV/Sales multiple directly to GMV wrong? *(Net Revenue = `1,000 × 8% = ₹80 crore`; GMV is total third-party merchandise value, not platform revenue — `C4.12f4`, `C4.12f5`.)*
  5. Why does negative working capital act as a cash-flow tailwind for a fast-growing e-commerce marketplace, and what happens if GMV suddenly shrinks? *(Customers pay upfront via UPI/cards while sellers are paid days later, creating cash inflows during growth; if GMV shrinks, seller payables come due faster than new customer cash arrives, causing a sharp cash drain — `C4.12f7`.)*

## 7. Homework (Bridges to C13)

- "Now that Padmini has walked through every valuation road — from Kudla Foods' steady cash flows to brands, start-ups, banks, and holding companies — Nazeer still has to answer the biggest question of all: why should Malnad Provisions buy Kudla Foods at all instead of building its own snack factory, and where does real merger synergy come from?"

## 8. Machine-Checked Coverage Table (C12)

```
lesson,step,fids,qids
C12,1,C4.8f1 C4.8f2 C4.8f3 C4.8f4 C4.8f5 C4.8f6 C4.8f7,
C12,2,C4.9f1 C4.9f2 C4.9f3 C4.9f4 C4.9f5 C4.9f6 C4.9f9,C4.9-1 C4.9-2
C12,3,C4.9f7 C4.9f8 C4.9f10 C4.9f12,C2.4-16 C4.1-9 C4.9-3 C4.9-5 C4.9-7 C4.9-9
C12,4,C4.9f11 C4.9f13,C4.9-4 C4.9-6 C4.9-8
C12,5,C4.10f1 C4.10f2 C4.10f3 C4.10f5 C4.10f6 C4.10f7,C4.10-1
C12,6,C4.10f4 C4.10f8,C4.10-3
C12,7,C4.11f1 C4.11f2 C4.11f3 C4.11f4 C4.11f5 C4.11f6 C4.11f7,
C12,8,C4.12f1 C4.12f2 C4.12f3 C4.12f4 C4.12f5 C4.12f6 C4.12f7,
```

---

## End-of-Pack Review (C10–C12)

### 1. Does any class need something taught later?

- **C10 Step 3 (`C4.1f9`, Real Options / Black-Scholes) and C11 Step 7 (`C4.7f6`, Merton distressed equity call option)** both reference Black-Scholes before C12 teaches the full Black-Scholes formula, inputs, and sensitivities (`C4.9f8`–`C4.9f13`). Keeping C10/C11 conceptual on "patent/distressed equity behaves like a call option" while teaching the full Black-Scholes mechanics once in C12 works cleanly — or you can flag `C4.1f9` as a light preview in C10 and drill the formula in C12.
- **No other forward dependencies:** C10–C12 build cleanly on C01–C09 (DCF, WACC, multiples) and hand off cleanly to C13 (M&A motives & synergy).

### 2. Is any class too full or too thin? (Split Recommendation)

- **C12 is too full (42 facts > 35-fact ceiling, spanning 5 distinct sub-topics `C4.8`–`C4.12` and 13 past questions):** Recommend splitting into **C12a (Steps 1–4: Cash & Cross-Holdings + Warrants, Convertibles & Black-Scholes — 20 facts, 11 past questions)** and **C12b (Steps 5–8: Cyclicals + Holding Companies + E-Commerce — 22 facts, 2 past questions)** so tired officers get full breathing room on Black-Scholes without rushing cyclicals, SOTP, and e-commerce.
- **C10 (33 facts, 21 questions) and C11 (33 facts, 5 questions):** Both sit under the 35-fact ceiling and flow naturally in one class each; C11's 4 hard cases are evenly paced because each has a crisp diagnostic hook.

### 3. NUMBERS WE ADDED (For Next Classes)

- **C10 (Kudla Foods Limited, derived alongside `story.md` base numbers):**
  - *Kudla Crisp* hypothetical Relief-from-Royalty illustration: Royalty rate = `4%`, WACC = `12%`, perpetuity growth `g = 2%` (using `story.md` Sales ₹50 crore and Tax 25% → illustrative brand value ₹15 crore, NOT added on top of DCF).
  - Kudla Foods' Mangaluru warehouse illustration (income cap example): Gross annual rent = `₹80 lakh`, vacancy loss = `5%`, operating expenses = `₹12 lakh`, NOI = `₹64 lakh`, Cap Rate = `8%` → Property Value = `₹8 crore`.
- **C11 & C12:** Kept Kudla Foods' `story.md` figures untouched (`Sales ₹50 crore`, `EBITDA ₹10 crore`, `Depreciation ₹2 crore`, `EBIT ₹8 crore`, `Debt ₹10 crore`, `Interest 10% = ₹1 crore`, `Tax 25%`, `Net Profit ₹5.25 crore`, `Cash ₹2 crore`, `1 crore shares`); all hard-case worked sums used clearly labelled standalone illustrative companies or the separate 5-mark case entities.
