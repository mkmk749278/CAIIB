# ABFM_PLAN_C4 r1 (Part 1 of 2): Class Plans for C10 and C11

Companion file: `from_gemini_ABFM_PLAN_C4_r1_part2.md` (Class C12, cross-class review, split recommendation, and consolidated `NUMBERS WE ADDED`).

## Input File Verification (All 6 Files Checked)

- `C10_facts.csv`: **33 rows**, last id `C4.3f10` (matches expected 33, `C4.3f10`).
- `C10_questions.csv`: **21 rows**, last id `C4.3-4` (matches expected 21, `C4.3-4`).
- `C11_facts.csv`: **33 rows**, last id `C4.7f8` (matches expected 33, `C4.7f8`).
- `C11_questions.csv`: **5 rows**, last id `C4.7-1` (matches expected 5, `C4.7-1`).
- `C12_facts.csv`: **42 rows**, last id `C4.12f7` (matches expected 42, `C4.12f7`).
- `C12_questions.csv`: **13 rows**, last id `C4.10-3` (matches expected 13, `C4.10-3`).

---

# C10 · Valuing What You Cannot Weigh: Brands, People, and Buildings (C4.1, C4.2, C4.3)

## 1. Goal & Opening

- **Goal:** Value intangible assets (under Ind AS 38 and brand methods), human capital, and real estate / REITs without double-counting or confusing prepaid expenses and tangible assets.
- **Opening (Module C story — Kudla Foods Limited, Mangaluru):** In Padmini's office, Nazeer points at Kudla Foods' balance sheet (Sales ₹50 crore, EBITDA ₹10 crore, Net Profit ₹5.25 crore, Debt ₹10 crore, Cash ₹2 crore) and says the balance sheet misses three real treasures: the *Kudla Crisp* snack brand, Rohini's 300 skilled workers and her own reputation, and the Mangaluru roasting factory land and warehouse. Akash pulls out a calculator and offers to add a brand estimate, a staff estimate, and the building value straight on top of Kudla's DCF — and Padmini stops him before he double-counts half the company. *(Answers C09's closing homework on when standard multiples miss hidden off-balance-sheet assets.)*

## 2. Steps (7 Steps)

- **Step 1 — What counts as an intangible asset under Ind AS 38 (and what does not)**

  - *Link from Opening:* Before putting a rupee value on *Kudla Crisp*, Akash must know which items are truly intangible assets and which ones belong elsewhere on the balance sheet.
  - *Content:* Define intangible asset under Ind AS 38 (IFRS equivalent IAS 38): an identifiable (separable or contractual/legal right) non-monetary asset without physical substance (brands, patents, copyrights, software, licenses, goodwill), recognised only when probable future economic benefits flow and cost is measured reliably (`C4.1f1`, `C4.1f11`, `C4.1f12`). Explain the Ind AS 38 para 13 **control criterion** — power to obtain future benefits and restrict others' access (normally legally enforceable; skilled staff and non-contractual customer loyalty fail control, paras 15–16) (`C4.1f13`). Contrast three exam favourites: (1) physical plant & machinery = tangible PPE under Ind AS 16, NOT intangible (`C4.1f11`); (2) prepaid expenses like **insurance paid in advance** = current asset (Ind AS 38 para 70 allows prepayments as assets), NOT intangible and NOT tangible PPE (`C4.1f1`, `C4.1f12`); (3) **internally generated brands, goodwill, mastheads, publishing titles, and customer lists** cannot be recognised on the balance sheet under Ind AS 38, whereas acquired brands in a business combination can (`C4.1f10`). Also frame Unit C4's special-case map (`C4.1`–`C4.12`).
  - *Depth:* **Asked often** (13 past questions on intangible definition, Ind AS 38, prepaid insurance, plant & machinery) — taught slowly with Kudla Foods' factory insurance, roasting machines, and *Kudla Crisp* brand as live examples.


- **Step 2 — Accounting distortion & the three ways to value a brand (without double-counting)**

  - *Link from Step 1:* *Kudla Crisp* is internally built, so Ind AS 38 keeps it off the balance sheet — how then does Padmini value it economically, and why did she stop Akash from adding it to DCF?
  - *Content:* Accounting expenses R&D and brand-building advertising immediately, understating book equity and distorting operating income; Damodaran capitalises them as a Research/Brand Asset, amortises over useful life, and adds them to Invested Capital (`C4.1f2`). Three primary brand valuation approaches (`C4.1f3`): (1) **Cost Approach** (accumulating inflation-adjusted brand-building ad spend) — two severe flaws: splitting brand-building vs. short-term ads, and estimating economic life; failed ads cost money but create zero brand (`C4.1f6`); (2) **Market / Relative Approach** (comparing branded vs. generic peer multiples); (3) **Income / DCF Approach** (PV of excess price/margin cash flows: Excess Earnings / Interbrand / Price-Premium, and **Relief-from-Royalty**). Explain **Relief-from-Royalty** = PV of hypothetical **after-tax** royalty savings = `Projected Revenue × Royalty Rate × (1 − Tax Rate)`, discounted at WACC/asset rate (`C4.1f5`). Hammer the **Double-Counting Trap**: if *Kudla Crisp*'s higher prices and margins are already inside Kudla's operating DCF cash flows, adding a separate brand value on top double-counts the brand (`C4.1f4`).
  - *Depth:* **Asked often** (`C4.1-1` x4) — taught slowly with the Relief-from-Royalty sum on Kudla Foods' ₹50 crore sales.


- **Step 3 — Which intangibles fit standalone DCF vs. Real Options (Black-Scholes link)**

  - *Link from Step 2:* If firm-wide brands cannot simply be stapled onto firm DCF, which intangibles CAN be valued by standalone DCF, and what about a patent earning zero rupees today?
  - *Content:* Standalone DCF works reliably **only** when an intangible asset is independent/identifiable and generates identifiable future cash flows — specifically **copyrights, trademarks, licenses, franchises, and professional practices** (`C4.1f8`, `C4.1f11`). Firm-dependent intangibles (brand names, workforce, reputation) need firm-level or excess-return methods (`C4.1f8`). **Undeveloped patents or trademarks** with zero current cash flows are NOT worth zero — value them as a call option via **Real Options** (Black-Scholes / Binomial) (`C4.1f7`). Introduce the European non-dividend **Black-Scholes call formula** `C = S·N(d1) − K·e^(−rt)·N(d2)` (where `d2 = d1 − σ√t`; replicating portfolio buys `N(d1)` shares and borrows `K·e^(−rt)·N(d2)`; continuous dividend yield `y` adjusts `S` by `e^(−yt)`) (`C4.1f9`), noting that full Black-Scholes numericals and sensitivities are drilled deeply in C12.
  - *Depth:* **Asked twice** (`C2.1-34`, `C4.1-7`) — clear, crisp rule + list of 5 standalone-DCF intangibles + brief Real Options bridge.


- **Step 4 — Valuing human capital (and Rohini's key-person risk)**

  - *Link from Step 3:* Next on Nazeer's list are Rohini's 300 skilled workers and Rohini herself — can Padmini put them on the balance sheet, and what happens if Rohini retires?
  - *Content:* Human capital is a core intangible in service, tech, and consulting firms, yet accounting expenses salaries and training immediately; under Ind AS / IFRS, employees cannot be capitalised because firms do not own or control them (`C4.2f1`, `C4.2f2`). Human Resource Accounting (HRA) models: Historical Cost (Brummet et al.), Replacement Cost, **Lev & Schwartz (1971)** — PV of an employee's expected future earnings until retirement discounted at cost of capital, assuming no attrition (`C4.2f4`, `C4.2f8`), and **Flamholtz Stochastic Rewards Valuation Model (1971)** — improves on Lev & Schwartz by adding probabilities of role changes and employee turnover/exit (`C4.2f5`). **Key-Person Discount**: when cash flows depend heavily on a founder like Rohini, acquirers apply a key-person discount (mitigated by earn-outs, retention bonuses, non-competes) (`C4.2f3`). **ESOPs**: represent real equity claims; deduct ESOP value from total equity before dividing by common shares (`C4.2f6`). **Double-counting warning**: never add a separate Lev & Schwartz HRA figure on top of a DCF that already reflects staff-driven revenue and margins (`C4.2f7`).
  - *Depth:* **Never asked standalone** (part of `C4.1-2`/`C4.1-3` overview) — one crisp line per model + clear Lev & Schwartz vs. Flamholtz comparison card.


- **Step 5 — Real estate characteristics & Real Estate vs. Private Equity**

  - *Link from Step 4:* Now Padmini walks Akash outside to Kudla Foods' Mangaluru factory building and warehouse — why can we not value property the same way we value listed shares or a corporate PE buyout?
  - *Content:* Real estate consists of heterogeneous buildings traded in illiquid, fragmented local markets with long development/repositioning cycles (`C4.3f9`). Core physical & market traits: **immobility** (fixed location; cannot move to higher-demand cities) and **high transaction costs** (stamp duty, registration charges, legal fees, brokerage), alongside durability, scarcity, heterogeneity, and long construction lags (`C4.3f11`). **Private Equity vs. Real Estate equity** (`C4.3f10`, `C4.3f12`): both are illiquid and require large capital commitments, but real estate owns property directly or via JVs using asset-backed mortgage leverage, delivering rental yield plus appreciation across cap-rate cycles, whereas corporate PE invests in operating companies targeting operational turnaround/growth, EBITDA/cash-flow leverage, and exit-multiple realisation over a 10–12 year fund life (while private credit seeks contractual interest/fees without property upside).
  - *Depth:* **Asked twice** (`C4.3-3`, `C4.3-4`) — clear side-by-side table and concrete Mangaluru warehouse illustration.


- **Step 6 — Valuing direct real estate: Direct Comparison, Income Capitalization, DCF & NAV**

  - *Link from Step 5:* Knowing how property behaves, how does Padmini actually put a rupee price on Kudla's warehouse or a real estate firm?
  - *Content:* Four real estate valuation methods (`C4.3f1`): (1) **Direct Comparison Approach** (sales comparables — also used in peer-multiple company valuation, adjusting for heterogeneity and location); (2) **Income Capitalization (Direct Capitalization)** — `Property Value = Next Year's NOI / Cap Rate`, where `NOI = Gross Rental Income − Vacancy & Collection Loss − Operating Expenses` (strictly BEFORE mortgage interest, depreciation, and tax), and `Cap Rate = r − g`; Capitalization Multiple = `1 / Cap Rate` (`C4.3f2`, `C4.3f8`); (3) **Real Estate DCF** — PV of holding-period net rental cash flows plus `Terminal Value = NOI_(n+1) / Terminal Cap Rate` (never historical purchase price) (`C4.3f3`); (4) **Net Asset Value (NAV)** for real estate firms — `NAV = Fair Market Value of Assets − Liabilities` (never depreciated historical book value); market price >10% above NAV signals control/growth value, >10% discount signals liquidity/quality concerns (`C4.3f8`).
  - *Depth:* **Asked often** (`C4.1-6`, `C4.3-2`, `C4.3-3`) — taught slowly with the NOI / Cap Rate sum worked twice.


- **Step 7 — Appraisal smoothing, Total Beta, Illiquidity & REITs (P/FFO)**

  - *Link from Step 6:* Finally, Akash asks: if an individual buys a commercial building versus buying a listed REIT, how do risk, illiquidity, and valuation multiples change?
  - *Content:* **Appraisal smoothing**: infrequent quarterly/annual appraisals understate true real estate volatility and bias beta downward; REIT indices are liquid proxies though affected by leverage and equity-market noise (`C4.3f4`). **Total Beta**: for an undiversified single-property owner, market beta understates risk — Damodaran uses `Total Beta = Market Beta / Correlation with Market` (`C4.3f5`). **Illiquidity**: adjust EITHER via an illiquidity premium in the discount rate OR via an explicit illiquidity discount on liquid value — NEVER both (double-penalising) (`C4.3f6`). **REITs (Real Estate Investment Trusts)**: publicly traded liquid vehicles; because real estate rarely depreciates economically like machinery, standard **P/E** understates cash flow — use **P/FFO** (Price / Funds From Operations, where `FFO = Net Income + Depreciation − Gains on Property Sales`), **AFFO**, or **NAV per unit** (`C4.3f1`, `C4.3f7`).
  - *Depth:* **Asked often** (`C4.1-5`, `C4.3-1` x3, `C4.3-3`) — crisp REIT full form, FFO formula, and Total Beta / illiquidity guardrails.

## 3. Confusions (5 Pairs)

1. **Prepaid Insurance vs. Intangible Asset:** Prepaid insurance is a **current asset** (Ind AS 38 para 70 allows prepayments as assets), NOT an intangible asset and NOT tangible PPE — *Test:* Does it give a multi-year non-physical right like a patent, or is it just an advance payment for a service?
2. **Internally Generated Brand vs. Acquired Brand (Ind AS 38):** Internally built brands/goodwill/customer lists are **prohibited** on the balance sheet under Ind AS 38; only brands **acquired** in a business combination can be recognised at fair value — *Test:* Did you build it through ad spend, or buy it in an acquisition?
3. **Adding Brand / HRA Value on Top of DCF vs. Embedded Value:** Brand-driven pricing power and skilled staff are already inside operating cash flows — *Test:* If your DCF margins already reflect the brand or team, adding a standalone brand or Lev & Schwartz number double-counts it.
4. **Lev & Schwartz vs. Flamholtz HRA Model:** Lev & Schwartz discounts future earnings to retirement assuming **zero turnover**; Flamholtz adds **stochastic probabilities** of role moves and exit — *Test:* Does the model include attrition probability? Yes = Flamholtz; No = Lev & Schwartz.
5. **NOI / FFO vs. Net Income (P/E) for Real Estate & REITs:** NOI excludes mortgage interest, depreciation, and tax; REITs use **P/FFO** (`Net Income + Depreciation − Property Sale Gains`) or **NAV**, never P/E — *Test:* If it is a property or REIT, strip out accounting depreciation and financing costs.

## 4. Mind Map

- **Centre:** Valuing Intangibles, People & Property
  - **Ind AS 38 Intangibles**
    - Identifiable, non-monetary, non-physical
    - Control & future benefits
    - Prepaid insurance = current asset
    - Internal brands not recognised
  - **Brand & Patent Valuation**
    - Cost, Market, Income methods
    - Relief-from-Royalty: after-tax savings
    - No DCF double-counting
    - Standalone DCF: 5 assets
    - Undeveloped patent = Real Option
  - **Human Capital (HRA)**
    - Not balance-sheet asset
    - Lev & Schwartz: no attrition
    - Flamholtz: stochastic turnover model
    - Key-person discount & ESOPs
  - **Real Estate & REITs**
    - Immobile, heterogeneous, high costs
    - PE vs. Real Estate
    - Direct Cap: NOI / Cap Rate
    - NAV = FMV − Liabilities
    - Total Beta & illiquidity
    - REITs: P/FFO, not P/E

## 5. Sums (Worked Twice on a Basic Calculator)

- **Sum 1 — Relief-from-Royalty Brand Value (Kudla Foods' *Kudla Crisp*, perpetuity illustration):**
  - *Numbers:* Kudla Foods annual sales = ₹50 crore (`story.md`), hypothetical royalty rate = 4%, tax rate = 25% (`story.md`), discount rate (WACC) = 12%, perpetuity growth `g` = 2% *(added to `NUMBERS WE ADDED`)*.
  - *Way 1 (Direct):* Pre-tax royalty = `50 × 4 % = 2.00` crore. After-tax royalty savings = `2 × (1 − 0.25)` → `2 × 0.75 = 1.50` crore. Capitalisation rate = `12% − 2% = 10% = 0.10`. Brand value = `1.50 ÷ 0.10 = ₹15.00 crore`.
  - *Way 2 (Multiple check):* Effective after-tax royalty rate = `4% × 0.75 = 3%`. Multiplier = `1 ÷ 0.10 = 10x`. Brand value = `50 × 3 % × 10 = ₹15.00 crore`. *(Reminder: do NOT add this ₹15 crore on top of Kudla's operating DCF!)*
- **Sum 2 — Direct Capitalization of Commercial Property (Kudla's Mangaluru warehouse):**
  - *Numbers:* Gross annual rent = ₹80 lakh, vacancy & collection loss = 5%, operating expenses = ₹12 lakh, Cap Rate = 8% *(added to `NUMBERS WE ADDED`)*.
  - *Way 1 (NOI ÷ Cap Rate):* Effective gross rent = `80 × 0.95 = 76` lakh. `NOI = 76 − 12 = ₹64 lakh` (ignore any mortgage interest or depreciation!). `Property Value = 64 ÷ 0.08 = ₹800 lakh = ₹8.00 crore`.
  - *Way 2 (Capitalization Multiple):* `Cap Multiple = 1 ÷ 0.08 = 12.5x`. `Property Value = 64 × 12.5 = ₹800 lakh = ₹8.00 crore`.
- **Sum 3 — REIT FFO & P/FFO Multiple:**
  - *Numbers:* A listed REIT reports Net Income ₹90 crore, Depreciation ₹40 crore, Gains on property sales ₹10 crore, and Market Cap ₹1,440 crore.
  - *Way 1:* `FFO = 90 + 40 − 10 = ₹120 crore`. `P/FFO = 1440 ÷ 120 = 12.0x` (whereas misleading P/E = `1440 ÷ 90 = 16.0x`).
  - *Way 2 (Check):* `12 × 120 = 1,440` crore; adding back ₹40 crore depreciation and stripping ₹10 crore one-off gain adds net ₹30 crore (`90 + 30 = 120`).

## 6. Case & Untouched Questions

- **5-Mark Case — Bhadra Spice Mills Limited, Chikkamagaluru (Vasudha, CFO; Pranav, valuer; Irfan, bank credit analyst):**

  - Bhadra Spice Mills seeks a term loan against its estate-coffee business. On its balance sheet sit roasting plant & machinery (₹18 crore), three-year advance fire insurance paid on the plant (₹36 lakh), an internally built brand *Bhadra Gold*, an acquired packaging software license (₹2 crore), and an undeveloped cold-brew extraction patent earning zero revenue today. Alongside the factory, the company owns a leased commercial arcade in Chikkamagaluru generating ₹48 lakh annual NOI (local cap rate 8%).
  - *Q1:* Which of the items — plant & machinery, advance fire insurance, internally built brand, or acquired software license — qualifies as a recognised intangible asset on the balance sheet under Ind AS 38? *(Answer: Acquired software license only. Plant & machinery = tangible PPE under Ind AS 16; advance fire insurance = prepaid current asset under Ind AS 38 para 70; internally built brand is barred from balance-sheet recognition under Ind AS 38.)*
  - *Q2:* Vasudha suggests valuing the firm via DCF using *Bhadra Gold*'s premium coffee margins and then adding ₹10 crore of Relief-from-Royalty brand value on top. Why does Pranav reject this? *(Answer: Double-counting trap — brand-driven price/margin premiums are already embedded inside the DCF cash flows.)*
  - *Q3:* Irfan wants to value the undeveloped cold-brew patent at ₹0 because it generates no cash flows today. What method should Pranav use instead? *(Answer: Real Options — Black-Scholes / Binomial — treating the patent as a call option on future commercialisation.)*
  - *Q4:* Calculate the capitalization multiple and capitalized value of the Chikkamagaluru commercial arcade (`NOI = ₹48 lakh`, `Cap Rate = 8%`). *(Answer: Cap Multiple = `1 / 0.08 = 12.5x`; Value = `48 / 0.08 = ₹600 lakh = ₹6 crore`.)*
  - *Q5:* If Bhadra Spice Mills transfers the arcade into a listed REIT, why should Irfan compare peers on P/FFO rather than P/E? *(Answer: Real estate rarely depreciates economically like machinery, so accounting depreciation understates REIT cash flow; FFO adds back depreciation and removes property sale gains.)*


- **5 Past-Exam Style Questions (Untouched Points):**

  1. Name five independent, cash-flow-generating intangible assets for which standalone DCF can be reliably estimated. *(Copyrights, trademarks, licenses, franchises, and professional practices — `C4.1f8`, `C4.1f11`.)*
  2. How does Flamholtz's Stochastic Rewards Model improve upon Lev & Schwartz's Human Resource Valuation model? *(Lev & Schwartz assumes employees stay until retirement; Flamholtz incorporates probabilities of role movement and employee turnover/exit — `C4.2f4`, `C4.2f5`.)*
  3. An undiversified investor owns a single commercial building with market beta 0.60 and correlation 0.50 with the market. Calculate Total Beta and explain why CAPM market beta understates risk. *(Total Beta = `0.60 / 0.50 = 1.20`; undiversified owners bear total risk, not just diversified market risk — `C4.3f5`.)*
  4. State two key differences between direct Real Estate equity investment and corporate Private Equity. *(Real estate uses asset-backed mortgage leverage and earns rental yield + property appreciation across cap-rate cycles; corporate PE targets operating companies with EBITDA leverage, operational turnaround, and exit multiples over a 10–12 year fund life — `C4.3f10`, `C4.3f12`.)*
  5. Why does an analyst risk double-penalising an illiquid property if they add a 2% illiquidity premium to the discount rate AND deduct a 15% illiquidity haircut at the end? *(Illiquidity must be captured either in the discount rate OR as an explicit discount on liquid value, never both — `C4.3f6`.)*

## 7. Homework (Bridges to C11)

- "Suppose Nazeer is also eyeing four very different businesses alongside Kudla Foods: a two-year-old snack-delivery app losing money, a spice mill in a temporary recession loss, a small commercial bank, and a deeply indebted cashew processor on the brink of default. Can Padmini use the same EV/EBITDA and P/E yardsticks on all four, or does each one break standard valuation?"

## 8. Machine-Checked Coverage Table (C10)

```
lesson,step,fids,qids
C10,1,C4.1f1 C4.1f10 C4.1f11 C4.1f12 C4.1f13,C1.2-13 C4.1-2 C4.1-3 C4.1-4 C4.1-8 C4.1-11 C4.1-12 C4.1-13 C4.1-14 C4.1-15 C4.1-16 C4.1-17
C10,2,C4.1f2 C4.1f3 C4.1f4 C4.1f5 C4.1f6,C4.1-1
C10,3,C4.1f7 C4.1f8 C4.1f9,C2.1-34 C4.1-7
C10,4,C4.2f1 C4.2f2 C4.2f3 C4.2f4 C4.2f5 C4.2f6 C4.2f7 C4.2f8,
C10,5,C4.3f9 C4.3f10 C4.3f11 C4.3f12,C4.3-3 C4.3-4
C10,6,C4.3f1 C4.3f2 C4.3f3 C4.3f8,C4.1-6 C4.3-2
C10,7,C4.3f4 C4.3f5 C4.3f6 C4.3f7,C4.1-5 C4.3-1
```

---

# C11 · Hard Cases: The Start-Up, the Loss-Maker, the Bank, and the Company in Trouble (C4.4, C4.5, C4.6, C4.7)

## 1. Goal & Opening

- **Goal:** Choose and apply the right valuation framework when standard DCF or P/E breaks down — for start-ups, loss-making firms, banks/financial institutions, and distressed companies.
- **Opening (Module C story — Kudla Foods Limited, Mangaluru):** Akash brings four side-files to Padmini's desk to answer C10's homework: a two-year-old snack-delivery app pitching Malnad Provisions, a rival processor posting a temporary recession loss, Mandovi Bank's own peer-valuation sheet, and a deeply indebted cashew mill facing insolvency. Kudla Foods is profitable and steady (`EBITDA ₹10 crore`, `Net Profit ₹5.25 crore`), Padmini tells Akash, so standard DCF and P/E work nicely on Kudla — but try using P/E or EV/EBITDA on these four hard cases and every single number breaks.

## 2. Steps (7 Steps)

- **Step 1 — Start-ups vs. capital-intensive firms: four hurdles, top-down TAM DCF, and cash burn runway**

  - *Link from Opening:* Start with the youngest company in Akash's folder — the two-year-old snack-delivery start-up with zero profits and barely any history.
  - *Content:* Four core start-up valuation hurdles: short/nonexistent operating history, current operating losses, high probability of failure/non-survival, and illiquid private equity (`C4.4f1`, `C4.4f2`). Contrast **young start-ups** (commercialising ideas with high failure risk) with **capital-intensive / infrastructure firms** (large upfront capex, early losses, high leverage, but hard physical asset bases and post-buildout operating leverage — EV/EBITDA once built; never normalise life-cycle losses as cyclical dips) (`C4.4f8`). **Top-down DCF**: start from Total Addressable Market (TAM) → achievable market share → target operating margin at maturity → reinvestment (CapEx & working capital) needed to reach scale (`C4.4f3`). **Dynamic life-cycle WACC**: high beta/cost of capital early, tapering to mature industry beta in terminal years (never lock a 40% VC hurdle rate into perpetuity) (`C4.4f7`). Even debt-free start-ups face distress via **Cash Burn Ratio / Runway** = `Available Cash / Net Monthly (or Annual) Burn Rate` (`C4.4f6`).
  - *Depth:* **Asked twice** (`C4.4-1`, `C4.4-2`) — taught slowly with the start-up vs. infrastructure contrast and runway calculation.


- **Step 2 — Venture Capital (VC) Method & Survival-Adjusted DCF**

  - *Link from Step 1:* Knowing the start-up's runway and TAM, how do venture investors actually price their equity stake today, and how does DCF handle high mortality?
  - *Content:* **Venture Capital (VC) Method**: estimate Exit Value at Year `n` using a forward multiple (EV/EBITDA or P/E) → discount back at a high VC target IRR (30–60%) to get **Post-Money Valuation** → subtract new investment to get **Pre-Money Valuation** (`Post-Money = Pre-Money + New Investment`; `Investor Equity % = New Investment / Post-Money Valuation`) (`C4.4f1`, `C4.4f4`). **Survival-Adjusted DCF**: explicitly separate going-concern value from failure risk: `Value = Going-Concern Value × (1 − Prob_Failure) + Distress/Liquidation Value × Prob_Failure` rather than arbitrarily inflating WACC (`C4.4f5`).
  - *Depth:* **Asked twice** (`C4.4-1`, `C4.4-2`) — taught slowly with a two-way VC pre-money / post-money / investor-% sum.


- **Step 3 — Diagnosing loss-making firms: why earnings are negative dictates the fix**

  - *Link from Step 2:* Not every company losing money is a start-up — Akash's second file is a ten-year-old spice mill posting a loss. Before picking a formula, Padmini asks: WHY are earnings negative?
  - *Content:* Four causes of negative earnings (`C4.5f2`): (1) **Temporary / cyclical dip** → **normalize earnings** using multi-year average operating margins or ROIC over a full cycle (`Normalized EBIT = Current Revenue × Historical Average Operating Margin`) (`C4.5f1`, `C4.5f3`); (2) **Early life-cycle / turnaround** → **margin-convergence DCF** projecting revenue growth and gradual margin convergence to industry average over 5–10 years (never apply `(1 + g)` to a negative base EPS!) (`C4.5f4`); (3) **Excessive financial leverage** (positive EBIT, negative Net Income) → value on an **enterprise basis** (FCFF/WACC or APV) to isolate operating health from debt (`C4.5f7`); (4) **Long-term structural problem** → model path to profitability or liquidation (`C4.5f1`). **Tax treatment**: carry forward **Net Operating Losses (NOLs)** — effective tax rate stays **0%** until cumulative positive EBIT absorbs prior NOLs (`C4.5f5`).
  - *Depth:* **Asked once** (embedded in `C4.5-1` context) — crisp 4-cause diagnostic tree + NOL 0%-tax rule.


- **Step 4 — Relative multiples for loss-making firms: climbing up the income statement**

  - *Link from Step 3:* If a loss-making firm's P/E is negative and meaningless, which relative multiple does Akash use instead?
  - *Content:* Negative P/E is meaningless and must never be used to rank firms or average peers (`C4.5f1`, `C4.5f6`). Move **up the income statement** conditionally (`C4.5f6`, `C4.5f8`):
    - If **EBITDA > 0** (positive EBITDA despite net loss) → use **EV / EBITDA**.
    - If **EBITDA ≤ 0** (negative or zero EBITDA) → move further up to **EV / Revenue (EV / Sales)** or **P/S** (or discount a forward Year 3–5 multiple back to today at WACC/`Ke`).
  - *Depth:* **Asked directly** (`C4.5-1`) — sharp two-step conditional rule with concrete positive-EBITDA vs. negative-EBITDA check.


- **Step 5 — Valuing banks & financial service firms: why equity rules and P/B is king**

  - *Link from Step 4:* Now Akash opens Mandovi Bank's own peer sheet and tries to compute EV/EBITDA and working capital — Padmini laughs and closes the spreadsheet.
  - *Content:* For banks and insurers, **debt (deposits and borrowings) is raw material**, not financing capital (`C4.6f1`, `C4.6f2`, `C4.6f8`). CapEx, depreciation, and non-cash working capital cannot be cleanly defined, making **WACC, FCFF, and EV/EBITDA meaningless** (`C4.6f1`, `C4.6f2`, `C4.6f3`). Always value banks on an **EQUITY basis** via **DDM**, **FCFE**, **Excess Return Model** (`Equity Value = Current Book Value of Equity + PV of Future Excess Equity Returns`, where `Excess Return = (ROE − Ke) × Book Equity`), or **P/B** (`C4.6f1`, `C4.6f3`, `C4.6f4`). Reinvestment for a bank equals additions to book equity needed to maintain regulatory **Basel III CRAR / CET1** (`C4.6f3`, `C4.6f5`). Because loans and financial assets are marked to market or provisioned, Book Value of Equity is far more informative than for manufacturers — making **Price-to-Book (P/B)** paired with **ROE** the premier bank multiple: `Justified P/B = (ROE − g) / (Ke − g)` (`ROE > Ke` → trades above `1.0x` book; `ROE < Ke` → below `1.0x` book; always check asset quality GNPA/NNPA) (`C4.6f6`, `C4.6f7`).
  - *Depth:* **Asked directly** (`C4.6-1`) — taught slowly with the Justified P/B and Excess Return sum.


- **Step 6 — Distressed firms: going-concern bias, 4 DCF methods, and estimating distress probability**

  - *Link from Step 5:* Finally, Akash opens the fourth file — a deeply indebted cashew mill facing insolvency. Why can we not simply raise WACC from 12% to 20% and run normal DCF?
  - *Content:* **Going-concern bias**: raising WACC alone still assumes the firm survives forever, overstating value; distress truncates all future cash flows (`C4.7f1`, `C4.7f2`, `C4.7f8`). **Four Damodaran DCF methods for distressed firms** (`C4.7f3`): (1) Monte Carlo Simulations, (2) Modified DCF (probability-weighted cash flows), (3) **Separate Going-Concern + Distress Sale Value**: `Firm Value = Going-Concern Value × (1 − p_distress) + Distress Sale Value × p_distress`, (4) Adjusted Present Value (APV) with expected bankruptcy costs (`C4.7f1`, `C4.7f3`). **Three ways to estimate cumulative `p_distress`** (`C4.7f4`): (1) statistical credit models (**Altman Z-Score 1968** — 5 ratios: `WC/TA`, `RE/TA`, `EBIT/TA`, `MVE/TL`, `Sales/TA`; `>2.99` Safe, `1.81–2.99` Grey, `<1.81` Distress — converted via Probit, NOT read directly as a %) (`C4.7f5`), (2) historical bond-rating default tables, (3) backing out `p` from traded bond prices. Remember **cumulative survival** over `n` years = `(1 − annual p)^n`, never plug 1-year `p` directly (`C4.7f4`).
  - *Depth:* **Asked twice** (`C4.7-1` x2) — taught slowly with the Separate Going-Concern + Distress Sale sum.


- **Step 7 — Distressed equity as a Call Option, Bottom-Up Beta, and IBC Section 53(1) Waterfall**

  - *Link from Step 6:* What if the distressed mill's asset value is ALREADY below its debt — is equity worth zero, how do we get its beta, and where do equity holders stand in Indian liquidation?
  - *Content:* **Merton (1974) Call-Option Model**: because equity has limited liability, deeply distressed equity (even when `Asset Value V < Face Value of Debt D`) behaves like a **call option** on firm assets with strike `D`: `Equity payoff = max(V − D, 0)`, valued via Black-Scholes — time value and volatility still give equity positive value (`C4.7f6`, `C4.7f8`). **Beta**: 5-year historical regression beta reflects healthier past years and understates risk; use **bottom-up unlevered beta** re-levered at current market `D/E` with **0% tax shield**: `Beta_L = Beta_U × (1 + D/E)` (`C4.7f7`). **Indian Liquidation Law (IBC 2016, Section 53(1))**: equity shareholders/partners rank **last — clause (h)** — behind CIRP/liquidation costs, secured creditors & workmen dues, employees, unsecured financial creditors, government dues, remaining debts, and preference shareholders (`C4.7f9`).
  - *Depth:* **Asked twice** (`C4.7-1` x2) — crisp option insight + bottom-up beta formula + IBC Sec 53(1) clause (h) guardrail.

## 3. Confusions (5 Pairs)

1. **Pre-Money vs. Post-Money Valuation (VC Method):** `Post-Money = Pre-Money + New Investment`, and `Investor % = New Investment / Post-Money` — *Test:* Always divide the investor's cheque by **Post-Money** (after the cash enters), never Pre-Money.
2. **EV/EBITDA vs. EV/Revenue for Loss-Making Firms:** Use **EV/EBITDA** when EBITDA is positive; move up to **EV/Revenue (EV/Sales)** when EBITDA is zero or negative — *Test:* Check the sign of EBITDA first; a negative denominator invalidates EV/EBITDA.
3. **Enterprise Valuation (EV/EBITDA, FCFF) vs. Equity Valuation (P/B, DDM, Excess Return) for Banks:** Debt is raw material for banks, so FCFF and EV/EBITDA break down — *Test:* Is it a bank or insurer? Never compute WACC or EV/EBITDA; go straight to Equity (`P/B`, `DDM`, `Excess Return`).
4. **Raising WACC vs. Explicit Distress Probability (`p_distress`):** Raising WACC still assumes perpetual survival; distress truncates cash flows — *Test:* Weight `Going-Concern × (1 − p)` plus `Distress Sale × p` using **cumulative** multi-year `p`, not 1-year `p`.
5. **Altman Z-Score vs. Default Probability (and Equity = 0 when `V < D`):** Altman Z-score is a score (`<1.81` Distress), NOT a percentage probability (needs Probit); and when `V < D`, limited-liability equity still holds **positive call-option value** (`max(V − D, 0)`), even though equity ranks last under IBC Sec 53(1)(h) if liquidated today.

## 4. Mind Map

- **Centre:** Hard Valuation Cases (C11)
  - **Start-Ups (C4.4)**
    - 4 hurdles; cash-burn runway
    - Top-down TAM DCF
    - VC: Post = Pre + Cash
    - Survival-adjusted DCF
    - Startup vs. Infra assets
  - **Loss-Makers (C4.5)**
    - Diagnose 4 loss causes
    - Normalize vs. margin convergence
    - NOL shield: 0% tax
    - EBITDA>0: EV/EBITDA
    - EBITDA≤0: EV/Revenue
  - **Banks & Financials (C4.6)**
    - Debt = raw material
    - No WACC / EV/EBITDA
    - Excess Return & DDM
    - Basel III CRAR constraint
    - Justified P/B = (ROE−g)/(Ke−g)
  - **Distressed Firms (C4.7)**
    - Going-concern bias fixed
    - 4 Damodaran DCF methods
    - Cumulative p & Z-Score
    - Merton equity call option
    - Bottom-up beta (0% tax)
    - IBC Sec 53(1)(h): equity last

## 5. Sums (Worked Twice on a Basic Calculator)

- **Sum 1 — VC Method (Pre-Money, Post-Money, Investor %):**
  - *Numbers:* Snack-delivery start-up projected Year 4 Exit Value = ₹80 crore, VC target IRR = 40% (`1.40^4 = 3.8416`), new investment = ₹5 crore.
  - *Way 1:* `Post-Money = 80 ÷ 1.4 ÷ 1.4 ÷ 1.4 ÷ 1.4 = ₹20.82 crore`. `Pre-Money = 20.82 − 5.00 = ₹15.82 crore`. `Investor % = 5 ÷ 20.82 = 24.0%`.
  - *Way 2 (Check):* `20.82 × 1.4 × 1.4 × 1.4 × 1.4 = 79.98 ≈ ₹80 crore`; Investor exit share = `24.0% × 80 = ₹19.20 crore`; `19.20 ÷ 5 = 3.84x ≈ 1.40^4`.
- **Sum 2 — Bank Justified P/B Multiple:**
  - *Numbers:* A regional bank has `ROE = 15%`, Cost of Equity `Ke = 12%`, stable growth `g = 6%`.
  - *Way 1:* `Justified P/B = (0.15 − 0.06) ÷ (0.12 − 0.06) = 0.09 ÷ 0.06 = 1.50x`.
  - *Way 2 (Spread check):* `ROE − Ke = 3%`; `Ke − g = 6%`; `1 + (0.03 ÷ 0.06) = 1 + 0.50 = 1.50x` (trades above `1.0x` book because `ROE > Ke`).
- **Sum 3 — Distressed Firm Separate Valuation & Cumulative Default Probability:**
  - *Numbers:* Going-Concern Value = ₹100 crore, Distress Sale Value = ₹30 crore, cumulative 5-year distress probability `p = 40%` (`0.40`).
  - *Way 1:* `Firm Value = (100 × 0.60) + (30 × 0.40) = 60 + 12 = ₹72 crore`.
  - *Way 2 (Loss-given-distress check):* Value lost if distressed = `100 − 30 = ₹70 crore`. Expected distress loss = `70 × 0.40 = ₹28 crore`. `Firm Value = 100 − 28 = ₹72 crore`.

## 6. Case & Untouched Questions

- **5-Mark Case — Chotanagpur Ventures, Ranchi (Suhani, VC analyst; Kalyani, valuer; Prashant, credit head):**

  - Chotanagpur Ventures reviews four proposals in Ranchi: (1) *Palash Pay*, a debt-free 18-month-old payment start-up with ₹6 crore cash burning ₹50 lakh/month, seeking ₹4 crore at a ₹20 crore post-money valuation; (2) *Damodar Charge*, an EV-charger maker reporting positive EBITDA of ₹3 crore but Net Loss of ₹1 crore due to heavy depreciation; (3) *Ranchi Mercantile Bank*, with `ROE = 14%`, `Ke = 11%`, `g = 5%`; (4) *Hatya Forgings*, a deeply distressed firm with Going-Concern Value ₹50 crore, Distress Sale Value ₹15 crore, and cumulative distress probability `30%`.
  - *Q1:* What is *Palash Pay*'s cash runway, its pre-money valuation, and Chotanagpur Ventures' ownership stake? *(Answer: Runway = `600 / 50 = 12 months`; Pre-Money = `20 − 4 = ₹16 crore`; Ownership = `4 / 20 = 20%`.)*
  - *Q2:* Which relative multiple should Kalyani use for *Damodar Charge*, and how would her choice change if EBITDA turned negative? *(Answer: Use **EV/EBITDA** because EBITDA is positive; if EBITDA turns negative or zero, move up to **EV/Revenue / EV/Sales**.)*
  - *Q3:* Why does Prashant reject EV/EBITDA for *Ranchi Mercantile Bank*, and what is its Justified P/B multiple? *(Answer: Debt/deposits are raw material for banks, making WACC/EV/EBITDA meaningless; Justified P/B = `(14% − 5%) / (11% − 5%) = 9% / 6% = 1.50x`.)*
  - *Q4:* Calculate the distress-adjusted Firm Value of *Hatya Forgings*. *(Answer: `50 × 0.70 + 15 × 0.30 = 35 + 4.5 = ₹39.50 crore`.)*
  - *Q5:* If *Hatya Forgings* enters liquidation under Section 53(1) of the Insolvency and Bankruptcy Code, 2016, where do its equity shareholders rank in the waterfall? *(Answer: Last — clause (h), behind insolvency costs, secured creditors/workmen, employees, unsecured financial creditors, government dues, remaining debts, and preference shareholders.)*


- **5 Past-Exam Style Questions (Untouched Points):**

  1. How does valuing an early-stage capital-intensive infrastructure firm differ from valuing a young idea-stage start-up? *(Infrastructure relies on hard physical assets, upfront capex, and post-buildout operating leverage — EV/EBITDA once built; start-ups commercialise ideas with high failure risk — VC method, TAM DCF, survival-adjusted DCF — `C4.4f8`.)*
  2. When a loss-making firm carries forward Net Operating Losses (NOLs), what effective tax rate should be applied in early profitable years? *(0% until cumulative positive EBIT absorbs all prior carried-forward NOLs — `C4.5f5`.)*
  3. Under the Excess Return Model for banks, write the Equity Value formula and state what counts as "reinvestment" for a bank. *(Equity Value = Current Book Value of Equity + PV of Future Excess Returns `(ROE − Ke) × Book Equity`; reinvestment = additions to book equity needed to maintain regulatory Basel III CRAR/CET1 — `C4.6f3`, `C4.6f4`, `C4.6f5`.)*
  4. Why does deeply distressed equity still hold positive economic value even when Asset Value `V` is less than Debt Face Value `D`? *(Limited liability turns equity into a call option on firm assets `max(V − D, 0)` valued via Merton/Black-Scholes; time value and volatility give it positive value — `C4.7f6`.)*
  5. Why should an analyst NOT use a 5-year historical regression beta for a newly distressed company, and what beta formula replaces it? *(Historical regression reflects healthier past years and understates risk; use bottom-up unlevered beta re-levered at current market `D/E` with 0% tax shield: `Beta_L = Beta_U × (1 + D/E)` — `C4.7f7`.)*

## 7. Homework (Bridges to C12)

- "Look back at Kudla Foods' balance sheet (`Cash ₹2 crore`, `1 crore shares`) and imagine Malnad Provisions also owns a 30% stake in a spice distributor, has issued employee warrants, and operates in a cyclical agro-commodity market. Should Padmini lump cash into operating DCF, ignore the warrants, and project a boom-year profit forever — or does each of those five quirks need its own adjustment?"

## 8. Machine-Checked Coverage Table (C11)

```
lesson,step,fids,qids
C11,1,C4.4f2 C4.4f3 C4.4f6 C4.4f7 C4.4f8,C4.4-2
C11,2,C4.4f1 C4.4f4 C4.4f5,C4.4-1
C11,3,C4.5f1 C4.5f2 C4.5f3 C4.5f4 C4.5f5 C4.5f7,
C11,4,C4.5f6 C4.5f8,C4.5-1
C11,5,C4.6f1 C4.6f2 C4.6f3 C4.6f4 C4.6f5 C4.6f6 C4.6f7 C4.6f8,C4.6-1
C11,6,C4.7f1 C4.7f2 C4.7f3 C4.7f4 C4.7f5,C4.7-1
C11,7,C4.7f6 C4.7f7 C4.7f8 C4.7f9,
```

