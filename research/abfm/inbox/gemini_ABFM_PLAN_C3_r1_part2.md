# CAIIB ABFM — Module C Class Plans (`ABFM_PLAN_C3`, Part 2 of 2: C09 + Cross-Class Audit)

## Input File Verification (Row Counts & Last IDs)

| File | Verified Rows | Last ID | Status |
| :---- | ----: | :---- | :---- |
| `C07_facts.csv` | 26 | `C3.2f11` | Confirmed (covered in Part 1) |
| `C07_questions.csv` | 115 | `C3.3-42` | Confirmed (covered in Part 1) |
| `C08_facts.csv` | 26 | `C3.3f21` | Confirmed (covered in Part 1) |
| `C08_questions.csv` | 56 | `D6.1-19` | Confirmed (covered in Part 1) |
| `C09_facts.csv` | 29 | `C3.6f7` | Confirmed |
| `C09_questions.csv` | 17 | `C3.5-2` | Confirmed |

---

# C09: Which multiple for which company? Book value, and stock and debt again (C3.4, C3.5, C3.6)

---

## 1. Goal & Opening

**Goal:** Pick the right valuation multiple for any company, combine multiples honestly without cherry-picking, unpack the ROE driving those multiples, and cross-check with Book Value and the Stock and Debt Approach.

**Opening:** Akash lays three files on Rohini Shenoy’s roasting-plant table in Mangaluru: **Kudla Foods Limited**, **Mandovi Bank**, and a **loss-making food-delivery startup** Nazeer mentioned from Bengaluru. Answering C08’s homework, Padmini puts one ruler beside each file. “You cannot weigh cashew roasters, a bank, and a young app on the same scale,” she says. “Mandovi Bank’s loans and deposits sit close to market value and interest is its main trade—use **P/B** (and P/E). Kudla Foods runs roasters with steady depreciation and ₹10 crore debt—use **EV/EBITDA** (with P/E as a cross-check). The food-delivery startup has negative profit—move up the income statement to **EV/Sales** or **P/S**. And if you ever want a hard balance-sheet floor, turn to **Book Value**; if both a company’s shares and bonds trade freely like Nazeer’s listed **Malnad Provisions**, you can simply add up what the market pays for its **Stock and Debt**.”

---

## 2. Steps

### Step 1 — Matching the multiple to the sector and life cycle

*Link:* We just saw three businesses need three rulers; here is the full rulebook for choosing the right ruler before touching a calculator. *Depth tag:* **asked often — slow + example** *Facts / Questions:* `C3.4f1`, `C3.4f2`, `C3.4f3`, `C3.4f11` | `C3.1-29`, `C3.4-1`, `C3.4-2`

In Padmini’s words: “Match the yardstick to how the business earns—and when the bottom line turns wild or negative, climb one step up the income statement.”

- **By sector:**
  - **Banks & financial institutions / insurers:** **P/B** (and P/E). Financial assets are marked close to market; interest is an operating item, not financing, so **never use EV/EBITDA for banks**.
  - **Capital-intensive / heavy depreciation (manufacturing, telecom, airlines, refineries, infrastructure):** **EV/EBITDA** (some analysts add P/CF; use EV/EBIT if maintenance CapEx/depreciation differ sharply across peers).
  - **Early-stage, loss-making, or volatile-EPS firms:** **EV/Sales** or **P/S** (move up: Net Income → EBITDA → Sales).
  - **Mature, stable, profitable firms:** **P/E** (requires steady positive earnings; distorted by heavy non-cash depreciation charges).
- **By life cycle:** Start-ups → **EV/Sales** (or user/GMV multiples) | Growth firms → **PEG** or **Forward P/E** | Mature firms → **P/E**, **EV/EBITDA**, or **Dividend Yield**.
- **Memory hook:** *“Banks love Books, Factories love EBITDA, Babies love Sales.”*
- **When this road leads you wrong:** Applying P/E blindly to a loss-making startup, a heavy-depreciation plant, or a bank’s EV/EBITDA produces nonsense numbers.

---

### Step 2 — Keeping comparisons fair: leverage, depreciation, and cycles

*Link:* Once you pick the right multiple, you still have to make sure one peer is not wearing heavier debt, different depreciation, or boom-year makeup. *Depth tag:* **asked once — one clear line** *Facts / Questions:* `C3.4f4`, `C3.4f5`, `C3.4f6`, `C3.4f7`

In Padmini’s words: “Compare the whole kitchen before comparing the profit—debt, accounting style, and the business cycle can disguise a weak peer as a bargain.”

- **Different leverage (D/E):** Prefer **Enterprise Value multiples** (`EV/EBITDA`, `EV/EBIT`, `EV/Sales`) over equity multiples (`P/E`, `P/S`). Comparing a debt-free firm to an 80%-debt peer on P/E misleads.
- **Different depreciation or accounting rules** (e.g., straight-line vs WDV, cross-border standards): **EV/EBITDA** strips out depreciation distortion (though watch out for **lease-accounting differences**).
- **Cyclical or temporarily depressed sectors:** Use **normalized mid-cycle earnings** or **forward multiples**, never peak or trough trailing earnings.
- **Triangulation rule:** Never report a single multiple that gives your favourite number—cross-check **2–3 consistent multiples** (“football-field” view) and verify the fundamentals behind them.
- **Memory hook:** *“Debt? Use EV. Depreciation? Use EBITDA. Cycle? Use mid-cycle.”*
- **When this road leads you wrong:** Buying a commodity stock at a “cheap” low P/E right at the peak of a boom, or ignoring lease differences in EV/EBITDA.

---

### Step 3 — Damodaran’s Bludgeon View vs Best Multiple vs Cynical View

*Link:* If you are supposed to look at more than one multiple, how do you combine them honestly instead of cherry-picking? *Depth tag:* **asked often — slow + example** *(asked repeatedly across 2024–2026, often garbled in exam captions as “blended view”, “बल्जऑन व्यू”, “बल्जन व्यू”, “Belgian view”, “bulge-on view”, or “Blood jean view”)* *Facts / Questions:* `C3.4f8`, `C3.4f9`, `C3.4f13`, `C3.4f15` | `C1.1-2`, `C1.1-34`, `C1.1-41`, `C3.4-6`, `C3.4-7`, `C3.4-8`, `C3.4-9`, `C3.4-10`, `C3.4-11`

In Padmini’s words: “You can swing every ruler at once and average them, pick the one ruler that fits the business best, or cheat by picking whichever ruler justifies the price you already promised.”

- **Bludgeon View (Aswath Damodaran):** Value the company using **a dozen or more multiples simultaneously**, then combine all results into a **range, simple average, or weighted average** (higher weight on the fundamental-fit multiple).
  - *Board illustration (`C3.4f15`):* ₹80 (P/E), ₹110 (P/B), ₹160 (EV/EBITDA), ₹250 (P/S) → Range **₹80–₹250**, Simple Average **₹150**.
  - *Critique (`C3.4f13`):* The range is often **too wide** for real decisions; a **simple average** gives equal weight to noisy outliers and well-fitted multiples; a **weighted average** needs subjective or statistical (regression standard error) weights.
- **Best Multiple:** Select the **single multiple** best justified by fundamentals, statistics (\$R^2\$), or sector convention.
- **Cynical View:** **Cherry-pick** the single multiple that fits a preconceived story—highest when selling, lowest when buying.
- **Memory hook:** *“Bludgeon = Bundle all; Best = One earned by facts; Cynical = Cherry-picked for bias.”*
- **When this road leads you wrong:** Treating a simple average of noisy multiples as unbiased, or slipping into the Cynical View by quoting only the top of the range.

>
> **Quick Check (after 3 steps, before new formulas):**
>

> 1. Which multiple fits a capital-intensive telecom firm with heavy depreciation? *(EV/EBITDA)*
> 2. If a seller quotes only the highest value from a 4-multiple table, which Damodaran view is that? *(Cynical View)*

---

### Step 4 — DuPont Analysis: unpacking ROE behind the multiple

*Link:* A higher P/B or P/E only makes sense if ROE is strong—and DuPont tells you whether that ROE came from real operations or just borrowed money. *Depth tag:* **asked once — one clear line** *Facts / Questions:* `C3.4f12`, `C3.4f14` | `C3.4-5`

In Padmini’s words: “Before you pay up for a high ROE, split it apart to see if it comes from crisp margins, brisk sales, or simply heavy debt.”

- **3-step DuPont:** \$\$\text{ROE} = \underbrace{\frac{\text{Net Income}}{\text{Revenue}}}*{\text{Net Profit Margin}} \times \underbrace{\frac{\text{Revenue}}{\text{Avg Total Assets}}}*{\text{Asset Turnover}} \times \underbrace{\frac{\text{Avg Total Assets}}{\text{Avg Equity}}}_{\text{Equity Multiplier}}\$\$
- **5-step DuPont** (splits Net Profit Margin into three parts): \$\$\text{ROE} = \underbrace{\frac{\text{NI}}{\text{EBT}}}*{\text{Tax Burden}} \times \underbrace{\frac{\text{EBT}}{\text{EBIT}}}*{\text{Interest Burden}} \times \underbrace{\frac{\text{EBIT}}{\text{Revenue}}}_{\text{EBIT Margin}} \times \text{Asset Turnover} \times \text{Equity Multiplier}\$\$
- Note: Always use **Average** Total Assets and **Average** Equity (not ending balances). The first three factors of 5-step DuPont multiply back to Net Profit Margin.
- **Memory hook:** *“3-step: Margin × Turn × Leverage. 5-step cracks Margin into Tax, Interest, and Operating (EBIT).”*
- **When this road leads you wrong:** Using ending balances instead of averages, or mistaking a debt-driven Equity Multiplier jump for operating improvement.

---

### Step 5 — Why peer multiples can mislead: innovation vs commercialization

*Link:* Even a clean ROE and well-chosen multiple can overstate value if a firm invents clever things without a business model to sell them. *Depth tag:* **asked once — one clear line** *Facts / Questions:* `C3.4f10` | `C3.4-4`

In Padmini’s words: “A brilliant lab is not a profitable shop; if you never build the business model to sell the invention, peer multiples will flatter you unfairly.”

- **Xerox PARC lesson:** Xerox invented breakthrough technologies (personal computing concepts, GUI, etc.), but failed to build a new business model/organization to commercialize and monetize them alongside its legacy copier-leasing model (it *did* commercialize the laser printer, but missed non-copier models like PCs).
- **Valuation takeaway:** Pure R&D breakthroughs ≠ commercializable enterprise value. Applying high-growth peer multiples to an uncommercialized innovator **overstates value**.
- **Memory hook:** *“Lab fame without a sales frame = Xerox PARC.”*
- **When this road leads you wrong:** Equating patent count or lab headlines directly with future cash flows.

---

### Step 6 — Book Value Approach: net worth, BVPS, TBVPS, replacement cost & liquidation

*Link:* When earnings multiples wobble or a firm is being wound up, Akash asks: “What does the balance sheet itself promise as a floor?” *Depth tag:* **asked once — one clear line** *Facts / Questions:* `C3.5f1`, `C3.5f2`, `C3.5f3`, `C3.5f4`, `C3.5f5`, `C3.5f6`, `C3.5f7` | `C3.5-1`

In Padmini’s words: “Subtract everything owed from everything owned to find the balance sheet’s floor—useful for banks and wind-ups, dangerous for brand-rich growth firms.”

- **Book Value (Net Worth):** \$\text{Total Assets} - \text{Total Liabilities}\$ (historical carrying amounts; **Adjusted Book Value** updates them to current fair/market values).
- **Book Value per Share (BVPS / NAV per share):** \$\$\text{BVPS} = \frac{\text{Total Shareholders' Equity} - \text{Preference Share Capital}}{\text{Common Shares Outstanding}}\$\$
- **Tangible Book Value per Share (TBVPS):** Further deducts **goodwill and other intangible assets** from common equity—conservative hard-asset floor for banks and distressed firms.
- **Accounting distortions:** Sensitive to depreciation method, inventory method (FIFO vs weighted average), write-downs, and R&D expensing (compare a pharma firm expensing R&D with a plant-heavy manufacturer capitalizing CapEx).
- **Replacement Value & Tobin’s q (James Tobin, 1969):** \$\$\text{Tobin's } q = \frac{\text{Market Value}}{\text{Replacement Value}}\$\$ \$q > 1\$ means the market values the firm above the current cost of rebuilding identical productive capacity (economic moat / intangibles).
- **Orderly vs Forced Liquidation:** Orderly liquidation allows reasonable marketing time; **forced/distress liquidation** suffers fire-sale discounts (often **15%–50%** off book value).
- **Best fit:** **Financial institutions** (assets marked to market) and **liquidation / winding-up** valuations.
- **Memory hook:** *“Book = Historical floor; Tangible = Strip goodwill; q = Market ÷ Rebuild cost.”*
- **When this road leads you wrong:** Treating historical book value as fair value for an asset-light software/consulting firm, counting goodwill in a liquidation floor, or forgetting to deduct preference shares in BVPS.

>
> **Quick Check (before Step 7):**
>

> 1. What must you subtract from Shareholders’ Equity before dividing by common shares for BVPS? *(Preference Share Capital)*
> 2. If Tobin’s \$q = 2.0\$, is the market paying more or less than replacement cost? *(More — twice replacement cost, hinting at moat/intangibles)*

---

### Step 7 — Stock and Debt Approach: market price of all claims

*Link:* Book value looks backward at ledgers; if a company’s shares and bonds trade openly, we can simply read the market’s price tag on every claim directly. *Depth tag:* **never asked — one line/card** *Facts / Questions:* `C3.6f1`, `C3.6f2`, `C3.6f3`, `C3.6f4`, `C3.6f5`, `C3.6f6`, `C3.6f7`

In Padmini’s words: “Add up what buyers actually pay today for every ticket issued against the company—shares, bonds, preference shares, and warrants—then strip out cash to see the core business.”

- **Formula (Market Value of Securities Approach):** \$\$\text{Total Firm Claims} = \text{MV(Equity)} + \text{MV(Debt)} + \text{MV(Preference Shares)} + \text{MV(Warrants / Convertibles)}\$\$
- **Market identity (semi-strong efficiency):** \$\text{MV(Assets)} = \text{MV(Debt)} + \text{MV(Equity)}\$.
- **Unlisted bank term loans:** Approximate market value by treating the loan like a **coupon bond** and discounting future interest + principal payments at the firm’s **current borrowing rate (\$K_d\$)**—do not leave it at par after a rate jump or downgrade.
- **Core Operating Assets:** Deduct **cash, marketable securities, and non-operating cross-holdings** from total security claims (distinguishes total Firm Value from Enterprise Value).
- **Advantage over Book Value:** Automatically captures **intangibles, brand value, and growth expectations** without needing 10-year cash-flow forecasts.
- **Limitation in M&A:** Share prices reflect **minority-share** trading and may include **pre-announcement takeover-rumour premiums** (use the *unaffected* share price).
- **Memory hook:** *“Price every ticket in the market; subtract cash for operations.”*
- **When this road leads you wrong:** Leaving downgraded debt at par, forgetting warrants/ESOPs, assuming semi-strong efficiency for thinly traded micro-caps, or using a post-rumour inflated share price in M&A.

---

## 3. Confusions (Pairs & Separating Test)

| Confusion Pair | 1-Line Separating Test |
| :---- | :---- |
| **Bludgeon View vs Cynical View** | Bludgeon View runs *all* multiples and combines them as a range/average; Cynical View *cherry-picks* the one multiple that fits a buyer’s or seller’s bias. |
| **EV/EBITDA vs P/E for capital-intensive firms vs banks** | Use **EV/EBITDA** for capital-intensive plants (interest is financing, heavy depreciation); use **P/B** (and P/E) for banks (interest is operating, balance sheet is mark-to-market). |
| **Book Value vs Replacement Value (Tobin’s q)** | Book Value uses *historical depreciated ledger cost*; Replacement Value uses *today’s cost to rebuild identical capacity* (Tobin’s \$q = \text{MV} / \text{Replacement Value}\$). |
| **Orderly vs Forced Liquidation Value** | Orderly allows reasonable marketing time; Forced reflects a distressed fire sale with typical **15%–50%** discounts off book value. |
| **Total Firm Claims vs Core Operating Assets (Stock & Debt)** | Total Firm Claims = all market-priced securities **including** cash/investments; Core Operating Assets = Total Claims **minus** cash, marketable securities, and non-operating cross-holdings. |

---

## 4. Mind Map

- **C09: Multiples, Book & Market**
  - **Sector & Cycle Match**
    - Banks: P/B, P/E
    - Factories: EV/EBITDA
    - Startups: EV/Sales
    - Cycles: Mid-cycle earnings
  - **Fair Peer Rules**
    - Different debt: EV multiples
    - Different depreciation: EV/EBITDA
    - Triangulate 2–3 multiples
  - **Damodaran’s Views**
    - Bludgeon: Range or average
    - Best: Fundamental fit
    - Cynical: Cherry-pick bias
  - **DuPont ROE**
    - 3-step: NPM × Turn × EM
    - 5-step: TB × IB × EBIT%
    - Use average balances
  - **Commercialization Trap**
    - Xerox PARC gap
    - R&D needs monetization
  - **Book Value Approach**
    - Assets − Liabilities
    - BVPS deducts preference
    - TBVPS strips goodwill
    - Tobin’s q: MV ÷ Rebuild
    - Forced sale: 15–50% off
  - **Stock & Debt**
    - Sum traded claims
    - Discount unlisted debt
    - Subtract cash/non-operating
    - Watch M&A rumours

---

## 5. Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 — DuPont 3-Step & 5-Step ROE (Kudla Foods Limited)

**Question:** Using Kudla Foods’s base figures—Sales ₹50 cr, EBIT ₹8 cr, Interest ₹1 cr, Tax 25%, Net Profit ₹5.25 cr—and added averages (**Average Total Assets ₹50 cr**, **Average Equity ₹35 cr**), compute ROE by both 3-step and 5-step DuPont. *(Pause and calculate first.)*

**Key presses:**

- EBT: `8 − 1 = 7` | Tax check: `7 × 25 % = 1.75` | NI check: `7 − 1.75 = 5.25`
- **3-step:**
  - NPM: `5.25 ÷ 50 = 0.105` (10.50%)
  - Asset Turnover: `50 ÷ 50 = 1.00` (1.00×)
  - Equity Multiplier: `50 ÷ 35 = 1.428571` (1.4286×)
  - ROE: `0.105 × 1 × 1.428571 = 0.15` → **15.00%**
- **5-step:**
  - Tax Burden: `5.25 ÷ 7 = 0.75`
  - Interest Burden: `7 ÷ 8 = 0.875`
  - EBIT Margin: `8 ÷ 50 = 0.16` (16.00%)
  - Multiply all five: `0.75 × 0.875 × 0.16 × 1 × 1.428571 = 0.15` → **15.00%**

**Meaning for price:** Kudla’s 15% ROE rests primarily on a clean 16% operating margin and modest 1.43× leverage—not excessive debt—supporting a healthier P/B multiple than a leverage-heavy rival. **Check:** Direct ROE = `5.25 ÷ 35 = 0.15` = **15.00%**. *(Also verify `C3.4f14` board example: Rev 1,200, EBIT 120, EBT 96, NI 72, Avg Assets 900, Avg Equity 360 → `0.06 × 1.3333 × 2.50 = 20.0%` and `0.75 × 0.80 × 0.10 × 1.3333 × 2.50 = 20.0%`.)*

---

### Sum 2 — Bludgeon View Range, Simple Average & Weighted Average (Kudla Foods)

**Question:** Four multiples yield these equity values per share for Kudla Foods (1 cr shares): P/E = **₹84**, P/B = **₹70**, EV/EBITDA = **₹92**, P/S = **₹110**. Compute the Bludgeon View range, simple average, and a fundamental-weighted average (weights: P/E 25%, P/B 10%, EV/EBITDA 50%, P/S 15%). *(Pause and calculate first.)*

**Key presses:**

- Range: **₹70 to ₹110** (`110 − 70 = ₹40` spread).
- Simple average: `84 + 70 + 92 + 110 = 356` → `356 ÷ 4 =` **₹89.00/share** (₹89 cr equity).
- Weighted average:
  - P/E: `84 × 0.25 = 21`
  - P/B: `70 × 0.10 = 7`
  - EV/EBITDA: `92 × 0.50 = 46`
  - P/S: `110 × 0.15 = 16.5`
  - Sum: `21 + 7 + 46 + 16.5 =` **₹90.50/share** (₹90.50 cr equity).

**Meaning for price:** Giving higher weight to EV/EBITDA (the best fit for a manufacturing/roasting firm) lifts the central estimate slightly from ₹89.00 to ₹90.50 while keeping the ₹40 band visible. **Check:** Weights sum `0.25 + 0.10 + 0.50 + 0.15 = 1.00`. *(Also verify `C3.4f15` example: `80 + 110 + 160 + 250 = 600` → `600 ÷ 4 = ₹150`.)*

---

### Sum 3 — Book Value, BVPS, TBVPS, Tobin’s q & Forced Liquidation (Kudla Foods)

**Question:** Kudla Foods has Total Book Assets = **₹52 cr**, Total Liabilities = **₹17 cr**, Preference Share Capital = **₹0**, Goodwill/Intangibles = **₹3 cr**, Common Shares = **1 cr**. If plant replacement cost is **₹48 cr**, firm market value is **₹96 cr**, and a distressed sale brings a **30% haircut** on book assets, find BVPS, TBVPS, Tobin’s q, and forced-liquidation equity. *(Pause and calculate first.)*

**Key presses:**

- Book Value (Net Worth): `52 − 17 =` **₹35 cr** → BVPS: `35 ÷ 1 =` **₹35.00/share**.
- TBVPS: `35 − 0 − 3 = 32` → `32 ÷ 1 =` **₹32.00/share**.
- Tobin’s q: `96 ÷ 48 =` **2.00×**.
- Forced Liquidation (30% haircut on assets): `52 × 70 % = 36.4` → Equity after liabilities: `36.4 − 17 =` **₹19.40 cr** (**₹19.40/share**).

**Meaning for price:** The hard-asset floor is ₹32–₹35/share (and drops to ₹19.40 in a fire sale), while Tobin’s q of 2.00× signals the market expects substantial value beyond Kudla’s physical machines. **Check:** Forced discount = `52 × 30 % = 15.6`; `35 − 15.6 = 19.40`.

---

### Sum 4 — Stock and Debt Approach (Malnad Provisions Ltd — listed buyer illustration)

**Question:** *Using listed **Malnad Provisions Ltd** (not unlisted Kudla Foods)*: 2 cr shares trading at **₹120**; listed bonds (par ₹50 cr) trading at **96%**; unlisted 3-year bank term loan (face **₹40 cr**, old **8% coupon = ₹3.2 cr/yr**) when current borrowing rate \$K_d = 10%\$; preference shares market value **₹10 cr**; warrants **₹2 cr**; cash & marketable securities **₹15 cr**; non-operating cross-holdings **₹5 cr**. Find Total Security Claims and Core Operating Assets. *(Pause and calculate first.)*

**Key presses:**

- MV Equity: `2 × 120 =` **₹240.00 cr**
- MV Listed Bonds: `50 × 96 % =` **₹48.00 cr**
- PV Unlisted Term Loan (at \$K_d = 10%\$):
  - Year 1: `3.2 ÷ 1.1 = 2.9091`
  - Year 2: `3.2 ÷ 1.21 = 2.6446`
  - Year 3: `(3.2 + 40) ÷ 1.331 = 43.2 ÷ 1.331 = 32.4568`
  - Sum PV: `2.9091 + 2.6446 + 32.4568 =` **₹38.01 cr** (₹38.0105 cr)
- Total Security Claims: `240 + 48 + 38.0105 + 10 + 2 =` **₹338.01 cr**
- Core Operating Assets: `338.0105 − 15 − 5 =` **₹318.01 cr**

**Meaning for price:** Ignoring the market discount on bonds/loans would overstate debt value by ₹3.99 cr (`50 − 48 + 40 − 38.01`), distorting enterprise value and bid pricing. **Check:** Annuity PV factor for 3 yrs at 10% = `1/1.1 + 1/1.21 + 1/1.331 = 2.48685`; `3.2 × 2.48685 = 7.9579`; `40 ÷ 1.331 = 30.0526`; `7.9579 + 30.0526 = 38.0105 cr`.

---

## 6. Case Study (5 Marks — Today’s Exam Style) & 5 Past-Exam Style Questions

### Case: Tista Tea & Spices Ltd (Siliguri, West Bengal)

**Deepak**, an equity analyst, is preparing a valuation memo for **Ananya**, finance director of **Tista Tea & Spices Ltd**, an integrated tea-processing and spice-packaging company in Siliguri. Tista’s latest numbers: Sales **₹200 cr**, EBIT **₹28 cr**, Interest **₹4 cr**, Tax rate **25%**, Net Profit **₹18 cr**, Average Total Assets **₹160 cr**, Total Shareholders’ Equity (Average = Ending) **₹100 cr** (including **₹10 cr** Preference Share Capital), Goodwill **₹15 cr**, and **4 cr** common shares. Deepak runs four multiples giving values per share of **₹120** (P/E), **₹90** (P/B), **₹135** (EV/EBITDA), and **₹175** (P/S). Ananya asks him to report only **₹175** to the board so the fundraising looks impressive.

1. **(1 mark)** Compute Tista’s **3-step DuPont ROE** and **5-step Tax Burden & Interest Burden**. *Answer:* EBT = ₹24 cr. NPM = `18/200 = 9.00%`, Asset Turnover = `200/160 = 1.25×`, Equity Multiplier = `160/100 = 1.60×` → **ROE = 18.00%**. 5-step: Tax Burden = `18/24 = 0.75`, Interest Burden = `24/28 = 0.8571` (`0.75 × 0.8571 × 14% × 1.25 × 1.60 = 18.00%`).
2. **(1 mark)** Compute Tista’s **BVPS** and **TBVPS**. *Answer:* BVPS = `(100 − 10) / 4 =` **₹22.50/share**. TBVPS = `(100 − 10 − 15) / 4 =` **₹18.75/share**.
3. **(1 mark)** Which Damodaran view is Ananya asking for, and what is the **Bludgeon View simple average**? *Answer:* Ananya asks for the **Cynical View** (cherry-picking the highest multiple). Bludgeon View range = **₹90–₹175**; simple average = `(120 + 90 + 135 + 175) / 4 =` **₹130.00/share**.
4. **(2 marks)** Which single multiple is most suitable for Tista if its peers carry widely different debt and depreciation policies, and why? *Answer:* **EV/EBITDA** — it is leverage-neutral (unlike P/E and P/S) and strips out depreciation-policy differences across processing peers (unlike P/E and EV/EBIT).

---

### 5 Past-Exam Style Questions (Points Not Covered in the Case)

1. **Q1 (`C3.1-29` style):** A refinery/airline has heavy non-cash depreciation. Which pairing is *NOT* appropriate? A) P/E for heavy-depreciation capital-intensive firms B) P/B for commercial banks C) EV/EBITDA for telecom/infrastructure D) EV/Sales for young loss-making firms *Answer:* **A** — P/E requires stable positive earnings and is distorted by heavy non-cash depreciation.

2. **Q2 (`C3.4-2` style):** When a company’s EPS has very high volatility, which multiple is preferred over P/E? *Answer:* **P/S, EV/Sales, or EV/EBITDA** — move up the income statement to a less volatile line.

3. **Q3 (`C3.4-4` style):** Why did **Xerox PARC** illustrate a trap when applying peer multiples to an R&D-heavy company? *Answer:* Breakthrough lab innovation does not create value without a viable business model to commercialize/monetize it (Xerox commercialized the laser printer, but missed non-copier models like PCs). Using peer multiples assumes commercial success and overstates value.

4. **Q4 (`C3.5-2` concept style):** Explain **Tobin’s q** and compare **orderly vs forced liquidation**. *Answer:* Tobin’s \$q = \text{Market Value} / \text{Replacement Value}\$ (\$q > 1\$ implies moat/intangibles beyond rebuild cost). Orderly liquidation allows normal marketing time; forced/distress liquidation triggers fire-sale discounts (typically **15%–50%** off book value).

5. **Q5 (`C3.6` concept style):** In the Stock and Debt Approach, why can an announced takeover rumour distort the target’s valuation, and how do you handle an unlisted bank loan? *Answer:* Rumour-driven share prices embed **takeover premiums** (use the *unaffected* pre-announcement price); unlisted term loans should be valued as **coupon bonds discounted at the borrower’s current \$K_d\$**, not left at par.

---

## 7. Homework (Handoff to C10)

Padmini closes the Kudla Foods folder and points to a jar of roasted cashews labelled ***Kudla Crisp***. “Our multiples and balance sheet just counted Rohini’s machines, cash, and ledger net worth,” she tells Akash. “Yet the strongest asset in this factory—the *Kudla Crisp* brand name that shoppers ask for by name—never appears on the balance sheet. **How does a valuer put a price on an intangible brand, or on an odd, unlisted company with no clean peers?**”

---

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
C09,1,C3.4f1 C3.4f2 C3.4f3 C3.4f11,C3.1-29 C3.4-1 C3.4-2
C09,2,C3.4f4 C3.4f5 C3.4f6 C3.4f7,
C09,3,C3.4f8 C3.4f9 C3.4f13 C3.4f15,C1.1-2 C1.1-34 C1.1-41 C3.4-6 C3.4-7 C3.4-8 C3.4-9 C3.4-10 C3.4-11
C09,4,C3.4f12 C3.4f14,C3.4-5
C09,5,C3.4f10,C3.4-4
C09,6,C3.5f1 C3.5f2 C3.5f3 C3.5f4 C3.5f5 C3.5f6 C3.5f7,C3.5-1
C09,7,C3.6f1 C3.6f2 C3.6f3 C3.6f4 C3.6f5 C3.6f6 C3.6f7,
C09,CHECK,,C3.4-3 C3.5-2
```

**CHECK reasons:**

- `C3.4-3`: Printed answer wrongly claims lower P/B means “lower asset intensity”; in reality, \$\text{P/B} = (\text{ROE} - g)/(K_e - g)\$ reflects ROE relative to \$K_e\$ (asset-light firms normally have *higher* P/B), and diverging P/E vs EV/EBITDA signals leverage/depreciation/tax differences.
- `C3.5-2`: All three underlying concepts (P/B for financials, replacement cost/Tobin’s \$q\$, and orderly vs forced liquidation vs going-concern book value) are taught in Step 6, but exact statements I–III are missing from the recalled prompt text.

---

## 9. NUMBERS WE ADDED & Class Audit (C09)

**NUMBERS WE ADDED (C09):**

- **Kudla Foods Limited** (derived consistently with C07–C08 base figures): Average Total Assets = **₹50 cr**; Average Equity (Book Value of Equity) = **₹35 cr**; Total Book Assets = **₹52 cr**, Total Liabilities = **₹17 cr** (Net Book Value = **₹35 cr**); Preference Share Capital = **₹0**; Goodwill/Intangibles = **₹3 cr**; Replacement Cost = **₹48 cr**, illustrative Firm Market Value = **₹96 cr** (Tobin’s q = 2.00×); illustrative Bludgeon View per-share estimates = ₹84 (P/E), ₹70 (P/B), ₹92 (EV/EBITDA), ₹110 (P/S), weights 25%/10%/50%/15%; forced liquidation haircut = **30%**.
- **Malnad Provisions Ltd** (listed illustration for Stock & Debt only): 2 cr shares @ ₹120 (₹240 cr); listed bonds par ₹50 cr @ 96% (₹48 cr); unlisted 3-year bank loan ₹40 cr at 8% coupon, current \$K_d = 10%\$ (PV ₹38.0105 cr); preference shares ₹10 cr; warrants ₹2 cr; cash & marketable securities ₹15 cr; non-operating cross-holdings ₹5 cr.

**Class Audit (C09):**

- *Does C09 need something taught later?* No hard blocker—the single cross-reference to `C4.6f7` in `C3.5-2` (P/B for financial firms) is already covered at a conceptual level in Steps 1 and 6, while `C10` naturally picks up brand/intangibles and unlisted/odd companies.
- *Is C09 too full or thin?* Slightly dense at 29 facts and 7 steps because it bundles sector/life-cycle matching, Damodaran’s Bludgeon View (high exam frequency), DuPont, Xerox PARC, Book Value, and Stock & Debt; splitting into **quick checks** after Steps 3 and 6 keeps the cognitive load manageable.

---

# Cross-Class Audit & Consolidated NUMBERS WE ADDED (C07–C09)

## 1. Prerequisite & Sequencing Audit

- **C07 → C08 → C09 flow:** Seamless. C07 establishes equity multiples (`P/E`, `PEG`, `P/B`, `P/S`, `P/CF`, `Dividend Yield`) on Kudla Foods and ends by exposing how Kudla's ₹10 cr debt and ₹2 cr cash distort P/E vs debt-free Malnad Provisions. C08 resolves that distortion via Enterprise Value and EV multiples (`EV/EBITDA`, `EV/EBIT`, `EV/Sales`, `EV/IC`, `EV/FCFF`). C09 unifies both toolkits by sector/life cycle, introduces Damodaran's Bludgeon/Best/Cynical views, DuPont ROE, Book Value, and Stock & Debt, and hands off cleanly to C10 (intangibles/brand valuation and odd/unlisted firms).
- **No forward-dependency blockers:** All `Ke`, `WACC`, and Gordon growth building blocks were introduced earlier in Module C (C03–C06).
- **Out-of-class items cleanly routed (`MOVE`):**
  - `B2.1-32` → `B2` (from C07)
  - `C3.3-36`, `C3.3-42` → `C08` (from C07)
  - `D6.1-19` → `D06` (from C08)
- **Recalled exam-key defects quarantined (`CHECK`):** 8 items in C07 (`C3.2-5`, `C3.2-22`, `C3.2-45`, `C3.2-69`, `C3.2-74`, `C3.2-80`, `C3.2-81`, `C3.2-84`), 4 items in C08 (`C3.3-10`, `C3.3-13`, `C3.3-46`, `C3.3-55`), and 2 items in C09 (`C3.4-3`, `C3.5-2`).

## 2. Class Load & Pacing Balance

- **C07 (26 facts, 115 questions):** Highest question density (39× on P/E alone), but highly repetitive—well-contained in 7 steps with Step 7 as a fast summary card (optional split point: after Step 4 if a 2-part video is ever desired).
- **C08 (26 facts, 56 questions):** Tight, cohesive 7-step class anchored on EV/EBITDA (27 exam hits).
- **C09 (29 facts, 17 questions):** Broadest conceptual span across 3 syllabus sub-units (C3.4, C3.5, C3.6) with lower question count; embedded Quick Checks after Steps 3 and 6 keep pacing brisk.

## 3. Consolidated NUMBERS WE ADDED (Consistent Across C07–C09)

- **Kudla Foods Limited (shared across C07–C09):**
  - *Base from `story.md` (unchanged):* Sales ₹50 cr, EBITDA ₹10 cr, Dep ₹2 cr, EBIT ₹8 cr, Debt ₹10 cr, Interest 10% = ₹1 cr, Tax 25%, Net Profit ₹5.25 cr, Cash ₹2 cr, 1 cr shares (EPS = ₹5.25).
  - *Added balance sheet & capital:* Book Value of Equity = **₹35 cr** (BVPS = ₹35, ROE = 15%), Average Total Assets = **₹50 cr**, Total Book Assets = **₹52 cr**, Total Liabilities = **₹17 cr**, Preferred Stock = **₹0**, Minority Interest = **₹0**, Goodwill/Intangibles = **₹3 cr**, Invested Capital = **₹43 cr** (`10 + 35 − 2`), Replacement Cost = **₹48 cr**, Illustrative Firm Market Value = **₹96 cr** (Tobin's q = 2.00×), Forced Liquidation haircut = **30%**.
  - *Added valuation assumptions:* `Ke` = **12%**, `g` (equity) = **6%**, Payout = **40%** (`b` = 60%), `WACC` = **10%**, `RIR` = **40%**, `g` (firm) = **5%**.
  - *Added peer medians:* P/E **16x**, P/B **2.4x**, P/S **1.6x**, EV/EBITDA **9x**, EV/EBIT **11x**, EV/Sales **1.8x**, EV/IC **2.0x**.
  - *Illustrative demo-only items:* ₹0.25 cr cumulative preference dividend (C07 Sum 5a); Bludgeon View per-share estimates ₹84 / ₹70 / ₹92 / ₹110 with weights 25%/10%/50%/15% (C09 Sum 2).
- **Malnad Provisions Ltd (listed buyer illustration in C09 Sum 4 only):** 2 cr shares @ ₹120 (₹240 cr), listed bonds par ₹50 cr @ 96% (₹48 cr), unlisted 3-yr term loan ₹40 cr @ 8% coupon discounted at \$K_d = 10%\$ (PV ₹38.0105 cr), preference shares ₹10 cr, warrants ₹2 cr, cash ₹15 cr, non-operating cross-holdings ₹5 cr.
