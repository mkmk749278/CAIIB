# CAIIB ABFM — Module C Class Plans (`ABFM_PLAN_C3`, Part 1 of 2: C07 & C08)

## Input File Verification (Row Counts & Last IDs)

| File | Verified Rows | Last ID | Status |
| :---- | ----: | :---- | :---- |
| `C07_facts.csv` | 26 | `C3.2f11` | Confirmed |
| `C07_questions.csv` | 115 | `C3.3-42` | Confirmed |
| `C08_facts.csv` | 26 | `C3.3f21` | Confirmed |
| `C08_questions.csv` | 56 | `D6.1-19` | Confirmed |
| `C09_facts.csv` | 29 | `C3.6f7` | Confirmed (covered in Part 2) |
| `C09_questions.csv` | 17 | `C3.5-2` | Confirmed (covered in Part 2) |

---

# C07: Relative value: P/E, P/B and the other share multiples (C3.1, C3.2)

## 1. Goal & Opening

**Goal:** Value a company's shares quickly using peer equity multiples (P/E, PEG, P/B, P/S, P/CF, Dividend Yield), link each multiple to its fundamental driver, and spot when a quick ratio lies.

**Opening:** Around the conference table at Mandovi Bank sit **Rohini Shenoy** (64, founder of Kudla Foods Limited), **Nazeer** (managing director of listed Malnad Provisions Limited), **Padmini** (registered valuer), and **Akash** (credit officer). Nazeer pushes a folded newspaper market page across the desk. "Look at the listed snack companies," he says. "They trade at 16 times profit. Kudla Foods makes ₹5.25 crore, so 16 times 5.25 is ₹84 crore. Simple. Rohini gets a fair price, I close the deal, and Akash signs the loan." Rohini looks wary—she wants a fair value for the business she built with 300 employees, not a shortcut pulled off a ticker. Akash picks up his calculator, ready to multiply. Padmini gently rests her palm on the paper. "A neighbour's price tag is a great sanity check," she says calmly, "but before we borrow anyone else's number, we must check *how* the neighbour was measured, *why* its tag is high or low, and whether its yardstick even fits Kudla Foods."

---

## 2. Steps

### Step 1: What relative valuation is & where it sits in Unit C3

*Link from Opening:* Nazeer just jumped straight to a peer's 16x tag—first let us define what that road actually is and where it sits in our syllabus. *Depth:* **asked often — slow + example** (`C3.1-1`: 9×, `C3.1-2`: 4×)

- **In Padmini's words:** Instead of forecasting every future rupee of cash flow, you price an asset by looking at what the market already pays for similar assets, expressed as a standard ratio.
- **Non-DCF home:** In Unit C3 (Other Non-DCF valuation models), the official syllabus covers Relative Valuation (equity multiples and enterprise-value multiples), Choosing the right multiples, the Book Value approach, and the Stock and Debt approach. Do not confuse these with DCF models (FCFF, FCFE, DDM).
- **Basic 3-step picture:** (1) Choose truly comparable peers (same industry, business model, risk profile, growth, cash flows), (2) Standardize prices into multiples (P/E, P/B, P/S, EV/EBITDA, EV/EBIT, EV/Sales; PEG = (P/E) / g_EPS), (3) Apply the peer multiple while adjusting for growth and risk.
- **When this road leads you wrong:** Treating a peer-based price as *absolute intrinsic value*, or assuming a lower multiple automatically means "cheap" without checking whether growth is lower or risk is higher.
- *Facts:* `C3.1f1`, `C3.1f9`, `C3.1f8` (duplicates: `C3.1f2`, `C3.1f10`).

### Step 2: Damodaran's 4-step checklist, consistency rule & median vs mean

*Link from Step 1:* Knowing we compare peers is only the start; next we make sure our yardstick does not bend or lie. *Depth:* **asked often — slow + example**

- **Memory hook — "D-D-A-A" (Damodaran's 4-step checklist):**
  1. **D**efine the multiple **consistently** (same formula, same trailing/forward basis, same claimholders).
  2. **D**escribe its cross-sectional **distribution** (spread, skew, outliers).
  3. **A**nalyze its fundamental **drivers** (companion variables).
  4. **A**pply to comparable firms, **controlling for differences** (or use a cross-sectional regression across the market).
- **Consistency principle (No-mismatch rule):** Numerator and denominator must belong to the *same* claimholders:
  - Equity value (`Price`, `Market Cap`) over an Equity metric (`EPS`, `BVPS`, `Net Profit`, `Book Equity`).
  - Firm/Enterprise Value (`EV`) over a Pre-debt metric (`EBITDA`, `EBIT`, `Sales`).
  - Never compute `Price/EBITDA`, `Price/EBIT`, or `EV/Net Income`.
- **Median beats Mean:** Multiples are bounded below at zero and unbounded above (skewed rightward). One extreme outlier peer pulls the arithmetic mean up, so use the **median** (or harmonic mean for P/E).
- **Companion fundamental variables (memory hook: "E-G, B-R, S-M, EV-RO"):**
  - **P/E** ↔ expected **G**rowth (plus payout & risk)
  - **P/B** ↔ **R**OE (vs cost of equity)
  - **P/S** ↔ net profit **M**argin
  - **EV/EBITDA** ↔ **R**OIC / operating margin
- **Objective control:** Cross-sectional regression (e.g., regressing P/B on ROE, Beta, and growth across the market) replaces subjective guesswork discounts.
- **When this road leads you wrong:** Averaging four peers when one is a 40x outlier, or calling a low-P/B lender "cheap" when its ROE sits below its cost of equity.
- *Facts:* `C3.1f3`, `C3.1f4`, `C3.1f5`, `C3.1f6`, `C3.1f7`.

### Step 3: Basic EPS (Ind AS 33) & the P/E multiple (trailing vs forward)

*Link from Step 2:* With the rules set, we pick the first and most-tested equity multiple—Price-to-Earnings—starting with its bottom line, EPS. *Depth:* **asked often — slow + example** (`C3.2-1`: 39×, `C3.2-4`: 4×)

- **In Padmini's words:** P/E tells you how many rupees investors are willing to pay today for **₹1 of earnings**.
- **Basic EPS under Ind AS 33:**
  - `Basic EPS = (PAT − after-tax preference dividends) ÷ Weighted-average ordinary equity shares`
  - When share count is constant: `Share count = Equity Share Capital ÷ Face value per share`.
  - For **cumulative** preference shares, deduct the required current-period dividend *whether declared or not*. For **non-cumulative** preference shares, deduct *only* if declared.
- **Market P/E:** `P/E = Market Price per Share (MPS) ÷ EPS` (a unitless multiple, written `x`, never `₹`).
- **Trailing vs Forward (Leading) P/E:**
  - **Trailing P/E** = `P0 ÷ E0` (last 12 months' actual EPS).
  - **Forward / Leading P/E** = `P0 ÷ E1` (next 12 months' expected EPS).
  - *Never* mix a target's forward P/E with a peer group's trailing P/E.
- **When P/E breaks down:** Negative or near-zero EPS produces meaningless multiples; higher debt can temporarily boost EPS via financial leverage while raising risk.
- *Facts:* `C3.2f14`, `C3.2f1`, `C3.2f4`, `C3.2f10` (duplicate: `C3.2f12`).

### Step 4: Justified P/E & the PEG ratio (growth-adjusted P/E)

*Link from Step 3:* Two firms can trade at different P/Es purely because one grows faster—so we tie P/E directly to fundamentals and growth. *Depth:* **asked often — slow + example** (`C3.2-18`: 5×, `C3.2-21`: 3×)

- **In Padmini's words:** Gordon's growth model tells us the P/E a company *deserves* from its own payout, risk, and growth.
- **Justified P/E:**
  - `Justified Leading P/E = Payout Ratio ÷ (Ke − g) = (1 − b) ÷ (Ke − g)`
  - `Justified Trailing P/E = [Payout Ratio × (1 + g)] ÷ (Ke − g)`
  - If growth `g` is not given directly, derive sustainable growth: `g = ROE × b` (where retention ratio `b = 1 − Payout`).
- **PEG Ratio:**
  - `PEG = (P/E Ratio) ÷ Expected Annual EPS Growth Rate (in whole %)`
  - Enter **15**, *not* **0.15**.
  - Rule of thumb: `PEG < 1` hints at undervaluation relative to growth; `PEG > 1` hints at overvaluation—*assuming equal risk and payout*.
- **When this road leads you wrong:** Dividing P/E by decimal growth `0.15` (giving a nonsensical 100+ PEG), or comparing two stocks' PEGs when one has much higher risk or payout.
- *Facts:* `C3.2f5` (with justified P/E anchored in `C3.2f1`, `C3.2f4`).

### Step 5: Price-to-Book (P/B) multiple, ROE link & payout form

*Link from Step 4:* Earnings swing wildly and sometimes turn negative; book value moves more steadily, so let us test the second big equity yardstick. *Depth:* **asked often — slow + example** (`C3.2-3`: 11×, `C3.2-20`: 4×, `C3.2-22`: 3×)

- **In Padmini's words:** P/B tells you how many rupees the market pays for **₹1 of net assets on the balance sheet**—and whether a firm earns more than its shareholders require.
- **Definition & bridge to P/E:**
  - `P/B = Market Price per Share ÷ Book Value per Share (BVPS)` (or `Market Cap ÷ Book Value of Equity`).
  - `P/B = P/E × ROE` (since `BVPS = EPS ÷ ROE`).
- **Value-creation rule:**
  - `ROE > Ke` → **P/B > 1** (creates value).
  - `ROE < Ke` → **P/B < 1** (destroys value).
- **Two fundamental P/B formulas (critical exam watch-out!):**
  - **Payout form:** `Leading P/B = [ROE × Payout Ratio] ÷ (Ke − g)` and `Trailing P/B = [ROE × Payout Ratio × (1 + g)] ÷ (Ke − g)`.
  - **Short form:** `P/B = (ROE − g) ÷ (Ke − g)`.
  - *Exact reconciliation:* Both formulas match **only** when `g = ROE × (1 − Payout)`. When an exam gives `g ≠ ROE × (1 − Payout)`, CAIIB keys typically plug directly into the **payout form** `[ROE × Payout] ÷ (Ke − g)`.
- **Advantages vs limitation:**
  - *Advantages:* BVPS is more stable than EPS, rarely negative (usable when EPS is negative/volatile), and empirical studies (Fama-French) find low-P/B stocks historically earned higher long-term returns.
  - *Limitation:* Accounting book value **omits internally generated intangibles** (brand equity, human capital, R&D), making it poor for asset-light tech/service firms.
- **When this road leads you wrong:** Treating unrecorded brand value as an "advantage" of P/B, or ignoring write-offs/buybacks that shrink or wipe out book equity.
- *Facts:* `C3.2f2`, `C3.2f6`, `C3.2f13`, `C3.2f15`.

### Step 6: Price-to-Sales (P/S) multiple & net profit margin link

*Link from Step 5:* What if a young, cyclical, or turnaround company has both negative earnings *and* thin book equity? We climb up the income statement to Sales. *Depth:* **asked often — slow + example** (`C3.2-2`: 17×, `C3.2-27`: 2×)

- **In Padmini's words:** P/S tells you what investors pay for **₹1 of top-line revenue**—sales are almost always positive and much harder to dress up than profit.
- **Definition & bridge to P/E:**
  - `P/S = Market Cap ÷ Total Revenue` (or `MPS ÷ Sales per Share`).
  - `P/S = P/E × Net Profit Margin (NPM)`.
- **Justified trailing P/S:**
  - `Justified P/S = [NPM × Payout Ratio × (1 + g)] ÷ (Ke − g)`
  - **Net Profit Margin (NPM)** is the dominant companion variable explaining why two peers deserve very different P/S ratios.
- **Summary of core equity multiples (`C3.2f16`):** P/E (driven by growth, payout, Ke), P/B (driven by ROE vs Ke), P/S (driven by NPM, payout, growth, Ke).
- **When this road leads you wrong:** Calling a low-P/S firm "cheap" when it has razor-thin margins, or ignoring leverage differences (Market Cap is equity-only while Sales belongs to both debt and equity holders).
- *Facts:* `C3.2f3`, `C3.2f7`, `C3.2f16`.

### Step 7: Companion equity multiples (P/CF, Dividend Yield) & private-company comps

*Link from Step 6:* Before moving to Enterprise Value in C08, let us briefly park two supporting equity ratios and one real-world adjustment for unlisted firms like Kudla Foods. *Depth:* **asked once — one clear line** (`C3.2-17`: 1×; P/CF & Dividend Yield: **never asked — one line/card**)

- **Price-to-Cash-Flow (P/CF):** `MPS ÷ Cash Flow per Share` (simple proxy `CF ≈ Net Income + D&A`). Cuts out depreciation-method distortion, *but* ignores working capital and CapEx needs.
- **Dividend Yield:** `Annual DPS ÷ Current Market Price` (trailing `D0/P0` vs forward `D1/P0`). Compares cash income of mature, high-payout stocks; trap: an unusually high yield often signals a falling share price and a coming dividend cut.
- **Private-company comps:** Because Kudla Foods is **unlisted**, you cannot apply public-company P/E multiples straight across—you must adjust for **illiquidity / marketability discount (DLOM)** and size (with control premium if acquiring majority).
- **When this road leads you wrong:** Applying listed peer multiples to a small unlisted business with zero illiquidity discount, or chasing the highest dividend yield as "safe."
- *Facts:* `C3.2f8`, `C3.2f9`, `C3.2f11`.

---

## 3. Confusions

1. **Trailing P/E vs Forward (Leading) P/E** — *Separating test:* Trailing divides by **last 12 months' actual EPS** (`E0`), while Forward divides by **next 12 months' expected EPS** (`E1`)—never mix them across peers.
2. **Median vs Arithmetic Mean of peer multiples** — *Separating test:* Multiples are skewed right (floor 0, no ceiling), so pick the **middle peer (median)** to block one extreme outlier from inflating the value.
3. **P/B short form `(ROE − g)/(Ke − g)` vs payout form `ROE × Payout / (Ke − g)`** — *Separating test:* Check whether `g = ROE × (1 − Payout)`; if **not**, use the **payout form** (and never put retention `b` in the numerator).
4. **P/E (Price/Earnings ratio) vs PE (Private Equity)** — *Separating test:* With a slash (`P/E`) it is the **share valuation multiple**; without a slash (`PE`) it is **private equity capital** (Module D3).
5. **Equity multiple vs Firm/EV multiple (Consistency Rule)** — *Separating test:* Does the denominator sit **after interest** (EPS, BVPS, Net Income → pair with `Price` / `Market Cap`) or **before interest** (EBITDA, EBIT, Sales → pair with `EV`)?

---

## 4. Mind map

- **C07 Relative Value (Equity)** *(centre)*
  - **Foundations**
    - Peer comparison model
    - Non-DCF syllabus family
    - Damodaran 4 steps
    - Same claimholders rule
    - Median beats mean
    - Cross-sectional regression
  - **P/E & PEG**
    - Ind AS 33 EPS
    - Less preference dividend
    - Trailing vs forward
    - Payout / (Ke−g)
    - Whole-% PEG growth
    - Breaks on losses
  - **P/B Multiple**
    - Price / BVPS
    - P/E × ROE
    - ROE > Ke rule
    - Payout form watch
    - Stable book value
    - Omits brand value
  - **P/S Multiple**
    - Cap / Sales
    - Loss-making firms
    - P/E × NPM
    - Margin drives P/S
    - Ignores debt mix
  - **Other & Unlisted**
    - P/CF: NI + D&A
    - Dividend yield trap
    - Unlisted illiquidity discount

---

## 5. Sums (Kudla Foods Limited — Fixed + Added Numbers)

*Fixed base:* Sales ₹50 cr, EBITDA ₹10 cr, Dep ₹2 cr, EBIT ₹8 cr, Debt ₹10 cr, Interest 10% = ₹1 cr, Tax 25%, Net Profit ₹5.25 cr, Cash ₹2 cr, 1 cr shares → **EPS = ₹5.25**. *Added for C07:* Book Equity = **₹35 cr** (BVPS = **₹35**, ROE = 5.25/35 = **15%**), Ke = **12%**, `g` = **6%**, Payout = **40%** (`b` = 60%), Peer median P/E = **16x**, P/B = **2.4x**, P/S = **1.6x**. *Derived check:* Net Profit Margin (NPM) = `5.25 ÷ 50 = 10.5%`, Sales per Share (SPS) = `₹50.00`, Sustainable `g = ROE × b = 15% × 60% = 9%`.

### Sum 1: Peer Median Valuation (P/E, P/B, P/S)

**Question:** Using peer medians (P/E 16x, P/B 2.4x, P/S 1.6x), what is Kudla Foods' implied share price? *(Pause — try on your calculator first.)*

- **Key presses (basic calculator):**
  - P/E: `16` `×` `5.25` `=` **`84`** → **₹84.00/share**
  - P/B: `2.4` `×` `35` `=` **`84`** → **₹84.00/share**
  - P/S: `1.6` `×` `50` `=` **`80`** → **₹80.00/share**
- **What it means for price:** Peer tags cluster around **₹80–₹84/share** (Market Cap ₹80–₹84 cr), before applying any private-company illiquidity discount.
- **Check (total-rupee route):** `16 × 5.25 cr = ₹84 cr`; `2.4 × 35 cr = ₹84 cr`; `1.6 × 50 cr = ₹80 cr` (all ÷ 1 cr shares).

### Sum 2: Justified Leading & Trailing P/E and PEG

**Question:** Given Ke = 12%, `g` = 6%, Payout = 40%, find Kudla Foods' justified leading and trailing P/E, implied share price, and PEG (using peer P/E 16x). *(Pause.)*

- **Key presses:**
  - Denominator: `12` `−` `6` `=` `6` (`0.06`)
  - Leading P/E: `0.40` `÷` `0.06` `=` **`6.6667`** → **6.67x**
  - Leading `E1`: `5.25` `×` `1.06` `=` **`5.565`** → Price: `6.6667` `×` `5.565` `=` **`37.10`** → **₹37.10/share**
  - Trailing P/E: `0.40` `×` `1.06` `÷` `0.06` `=` **`7.0667`** → **7.07x** → Price: `7.0667` `×` `5.25` `=` **`37.10`** → **₹37.10/share**
  - PEG (peer P/E 16x, `g` = 6%): `16` `÷` `6` `=` **`2.67`** (vs justified leading PEG: `6.6667` `÷` `6` `=` **`1.11`**)
- **What it means for price:** At 6% growth and 40% payout, Kudla's *own* fundamentals justify only **~₹37.10/share**, far below the peer ₹84 tag—warning Nazeer not to pay a peer multiple blindly.
- **Check:** `Leading P/E × E1 = 6.6667 × 5.565 = ₹37.10` equals `Trailing P/E × E0 = 7.0667 × 5.25 = ₹37.10`.

### Sum 3: Justified P/B — Payout Form vs Short Form

**Question:** Find Kudla Foods' justified leading & trailing P/B using the payout form, and compare with `(ROE − g)/(Ke − g)`. *(Pause.)*

- **Key presses:**
  - Leading P/B (payout form): `0.15` `×` `0.40` `=` `0.06` → `÷` `0.06` `=` **`1.00x`** → Price: `1.00` `×` `35` `=` **₹35.00/share**
  - Trailing P/B (payout form): `1.00` `×` `1.06` `=` **`1.06x`** → Price: `1.06` `×` `35` `=` **`37.10`** → **₹37.10/share**
  - Short form `(ROE − g)/(Ke − g)`: `15` `−` `6` `=` `9` → `÷` `6` `=` **`1.50x`** (diverges because sustainable `g = 0.15 × 0.60 = 9% ≠ 6%`!)
- **What it means for price:** Both formulas only match when `g` equals sustainable growth. If `g = 9%`, both give `(15 − 9) ÷ (12 − 9) = 2.00x` and `(0.15 × 0.40) ÷ (0.12 − 0.09) = 2.00x`.
- **Check:** Trailing P/B × BVPS = `1.06 × 35 = ₹37.10`, identical to Sum 2!

### Sum 4: Justified Trailing P/S

**Question:** Compute Kudla Foods' justified trailing P/S and implied share price (NPM = 10.5%). *(Pause.)*

- **Key presses:**
  - `0.105` `×` `0.40` `=` `0.042` → `×` `1.06` `=` `0.04452` → `÷` `0.06` `=` **`0.742x`**
  - Price: `0.742` `×` `50` `=` **`37.10`** → **₹37.10/share**
- **What it means for price:** Justified P/S of **0.742x** is under half the peer median **1.6x**, confirming the low-margin/low-payout gap.
- **Check:** `Trailing P/E × NPM = 7.0667 × 0.105 = 0.742x` (exact match).

### Sum 5: Ind AS 33 Preference-Dividend EPS, P/CF & Dividend Yield

**Question:** (a) If Kudla Foods had ₹0.25 cr cumulative preference dividend (illustrative), what would Basic EPS be? (b) At ₹84/share (peer P/E 16x), compute simple P/CF (`NI + D&A`) and Dividend Yield. *(Pause.)*

- **Key presses:**
  - (a) `5.25` `−` `0.25` `=` `5.00` → `÷` `1` `=` **₹5.00/share**
  - (b) Cash flow proxy: `5.25` `+` `2` `=` `7.25` cr (`₹7.25/sh`) → P/CF: `84` `÷` `7.25` `=` **`11.59x`**
  - DPS: `5.25` `×` `0.40` `=` `₹2.10` → Div Yield: `2.10` `÷` `84` `=` `0.025` → **`2.50%`**
- **What it means for price:** P/CF ignores working capital and CapEx, so a low P/CF does not guarantee free cash.
- **Check:** `11.586 × 7.25 = ₹84.00`; `2.50% × 84 = ₹2.10`.

### Recalled Exam Key Traps to Watch

- **`C3.2-5` (ABC Ltd P/E):** Printed recalled answer `0.6` is **wrong**. `MPS ÷ EPS = 100 ÷ 20 = 5x`. *(Slip: dividing or shifting decimals wrongly instead of Price/EPS.)*
- **`C3.2-22` (P/B payout form):** Printed recalled answer `1.6` is **wrong**. `(0.20 × 0.80) ÷ (0.15 − 0.08) = 2.29x`. *(Slip: mixing formulas or misreading payout vs retention.)*
- **`C3.2-45` (Higher P/E interpretation):** Printed key *"Stock is overvalued"* is **oversimplified/wrong**—higher P/E may reflect higher growth, higher payout, or lower risk.
- **`C3.2-69` (P/B numerator typo):** Caption wrote retention `b` instead of payout `(1 − b)`.
- **`C3.2-74` (P/E definition):** Printed *"Price / Equity"* is **wrong**—always `Price / EPS`.
- **`C3.2-80` & `C3.2-81` (Units):** Printed *"Rs 50"* and *"Rs 10"* are **wrong units**—P/E and P/B are unitless multiples (`50x`, `10x`).

---

## 6. Case (5-Mark Lawful Case) + 5 Past-Exam Style Questions

### 5-Mark Case Study: Chilika Marine Exports Ltd (Cuttack, Odisha)

Analyst **Sujata** is valuing **Chilika Marine Exports Ltd** for director **Subhash** before a strategic stake sale. Extracted data (latest 12 months):

- PAT = **₹6.30 cr**; cumulative preference dividend for the period (not yet declared) = **₹0.30 cr**
- Equity Share Capital = **₹6.00 cr** (face value **₹10/share** → **0.60 cr shares**, i.e., 60 lakh shares)
- Book Value of Equity = **₹30.00 cr**; Total Sales = **₹60.00 cr**
- Current Market Price (CMP) = **₹120/share**
- Expected annual EPS growth `g` = **8%**; Cost of Equity `Ke` = **14%**; Dividend Payout Ratio = **50%**
- Four comparable listed seafood exporters trade at trailing P/Es of: **10x, 12x, 14x, and 36x**.

**Questions (1 mark each):**

1. Calculate Basic EPS under Ind AS 33.
2. Compute Chilika's trailing P/E, P/B, and P/S multiples, and verify `P/B = P/E × ROE` and `P/S = P/E × NPM`.
3. Calculate Chilika's PEG ratio using its trailing P/E and interpret it.
4. Compare the peer **mean** vs **median** P/E, and find Chilika's implied share value using the more appropriate measure.
5. Calculate Chilika's justified **leading** P/B using the payout form `[ROE × Payout] ÷ (Ke − g)`.

**Worked Answers:**

1. **Basic EPS (Ind AS 33):** Cumulative preference dividend must be deducted *even though undeclared*. Share count = `6.00 cr ÷ 10 = 0.60 cr shares`. `EPS = (6.30 − 0.30) ÷ 0.60 = 6.00 ÷ 0.60 =` **₹10.00/share**.
2. **Multiples & Cross-check:**
   - `BVPS = 30.00 ÷ 0.60 = ₹50.00`; `SPS = 60.00 ÷ 0.60 = ₹100.00`.
   - `P/E = 120 ÷ 10 =` **12.0x**; `P/B = 120 ÷ 50 =` **2.4x**; `P/S = 120 ÷ 100 =` **1.2x**.
   - Check: `ROE = 6.00 ÷ 30.00 = 20%`, so `P/E × ROE = 12.0 × 0.20 =` **2.4x** (`= P/B`). `NPM = 6.00 ÷ 60.00 = 10%`, so `P/E × NPM = 12.0 × 0.10 =` **1.2x** (`= P/S`).
3. **PEG ratio:** `12.0 ÷ 8 =` **1.50** (enter whole-number `8`, not `0.08`). Since `1.50 > 1`, the stock appears *potentially overvalued* relative to growth, assuming equal risk and payout.
4. **Peer Mean vs Median:**
   - `Mean = (10 + 12 + 14 + 36) ÷ 4 = 72 ÷ 4 =` **18.0x** (distorted upward by the 36x outlier).
   - `Median = (12 + 14) ÷ 2 =` **13.0x** (more representative for right-skewed multiples).
   - Implied value at median = `13.0 × ₹10.00 =` **₹130.00/share**.
5. **Justified Leading P/B (payout form):** `(0.20 × 0.50) ÷ (0.14 − 0.08) = 0.10 ÷ 0.06 =` **1.67x**. *(Note: sustainable `g = 0.20 × 0.50 = 10% ≠ 8%`, so the short form `(ROE−g)/(Ke−g)` would diverge.)*

### 5 Past-Exam Style Questions (points the case does not touch)

1. **Justified Forward P/E with derived sustainable growth:** A firm retains 35% of earnings (`b = 0.35`), earns `ROE = 16%`, and faces `Ke = 12%`. Find its justified forward P/E.
   - *Answer:* `g = ROE × b = 0.16 × 0.35 = 0.056 (5.6%)`. `Payout = 1 − 0.35 = 0.65`. `Forward P/E = 0.65 ÷ (0.12 − 0.056) = 0.65 ÷ 0.064 =` **10.16x**.
2. **Justified Trailing P/S:** A company has `NPM = 10%`, payout ratio `0.40`, `g = 14%`, and `Ke = 19%`. Calculate its justified trailing P/S multiple.
   - *Answer:* `P/S = (0.10 × 0.40 × 1.14) ÷ (0.19 − 0.14) = 0.0456 ÷ 0.05 =` **0.912x**.
3. **Consistency Rule (MCQ):** Which of the following is NOT typically considered a valid equity valuation multiple? (a) P/E (b) P/B (c) P/S (d) P/EBIT.
   - *Answer:* **(d) P/EBIT** — Equity price cannot be paired with pre-debt EBIT.
4. **P/B Limitation (MCQ):** Which statement is NOT an advantage of the P/B ratio? (a) BVPS is more stable than EPS (b) Usable when EPS is negative (c) Accounting book value captures brand equity and human capital (d) Fama-French links low P/B to higher long-term returns.
   - *Answer:* **(c)** — Accounting book value *omits* internally generated intangibles; that is a limitation, not an advantage.
5. **Unlisted firm & higher P/E (Conceptual):** (i) When valuing an unlisted firm using listed peer P/E multiples, what key adjustment is required? (ii) Does a higher P/E than peers automatically prove a stock is overvalued?
   - *Answer:* (i) Apply an **illiquidity / marketability discount (DLOM)** (and adjust for size; control premium if majority stake). (ii) **No**—higher P/E may reflect higher expected growth, higher payout, or lower risk (`Ke`).

---

## 7. Homework (exact handoff to C08)

Before our next class, think about this one question: **why can P/E mislead when comparing debt-free Malnad Provisions against Kudla Foods (which carries ₹10 crore debt and ₹2 crore cash), and how can we value the whole operating business before subtracting debt?**

---

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
C07,1,C3.1f1 C3.1f9 C3.1f8,C3.1-1 C3.1-2 C3.1-3 C3.1-6 C3.1-7 C3.1-13 C3.1-15 C3.1-17 C3.1-20 C3.1-21 C3.1-22 C3.1-24 C3.1-25 C3.1-27 C3.1-30
C07,SAME,C3.1f2 C3.1f10,
C07,2,C3.1f3 C3.1f4 C3.1f5 C3.1f6 C3.1f7,C1.4-12 C3.1-4 C3.1-5 C3.1-16 C3.1-18 C3.1-19 C3.1-23 C3.1-26 C3.2-55 C3.2-60 C3.2-87
C07,3,C3.2f14 C3.2f1 C3.2f4 C3.2f10,C3.1-9 C3.1-11 C3.1-12 C3.2-1 C3.2-4 C3.2-6 C3.2-8 C3.2-10 C3.2-14 C3.2-23 C3.2-24 C3.2-25 C3.2-26 C3.2-29 C3.2-31 C3.2-33 C3.2-34 C3.2-35 C3.2-37 C3.2-38 C3.2-39 C3.2-41 C3.2-42 C3.2-43 C3.2-46 C3.2-47 C3.2-48 C3.2-49 C3.2-52 C3.2-57 C3.2-61 C3.2-64 C3.2-70 C3.2-71 C3.2-75 C3.2-78 C3.2-83 C3.2-85
C07,SAME,C3.2f12,
C07,4,C3.2f5,C2.4-51 C3.1-10 C3.2-7 C3.2-12 C3.2-18 C3.2-21 C3.2-28 C3.2-30 C3.2-32 C3.2-44 C3.2-58 C3.2-65 C3.2-67 C3.2-68 C3.2-76 C3.2-77 C3.2-86
C07,5,C3.2f2 C3.2f6 C3.2f13 C3.2f15,C3.2-3 C3.2-11 C3.2-15 C3.2-20 C3.2-36 C3.2-50 C3.2-62 C3.2-72 C3.2-79
C07,6,C3.2f3 C3.2f7 C3.2f16,C3.2-2 C3.2-13 C3.2-16 C3.2-27 C3.2-40 C3.2-51 C3.2-54 C3.2-56 C3.2-59 C3.2-63 C3.2-66 C3.2-73 C3.2-82
C07,7,C3.2f8 C3.2f9 C3.2f11,C3.2-17
C07,CHECK,,C3.2-5 C3.2-22 C3.2-45 C3.2-69 C3.2-74 C3.2-80 C3.2-81 C3.2-84
B2,MOVE,,B2.1-32
C08,MOVE,,C3.3-36 C3.3-42
```

**`CHECK` reasons (1 line each):**

- `C3.2-5`: Printed recalled answer `0.6` is wrong; correct `P/E = 100 ÷ 20 = 5x`.
- `C3.2-22`: Printed recalled answer `1.6` is wrong; payout-form `P/B = (0.20 × 0.80) ÷ (0.15 − 0.08) = 2.29x`.
- `C3.2-45`: Printed key ("Stock is overvalued") is oversimplified/wrong; higher P/E can reflect higher growth, higher payout, or lower risk.
- `C3.2-69`: Recalled caption wrote retention `b` in the numerator instead of payout `(1 − b)`.
- `C3.2-74`: Printed definition ("Price / Equity") is wrong; P/E is always `Price / EPS`.
- `C3.2-80`: Printed answer uses currency unit ("Rs 50") instead of unitless multiple (`50x`).
- `C3.2-81`: Printed answer uses currency unit ("Rs 10") instead of unitless multiple (`10x`).
- `C3.2-84`: Recalled prompt omits numerical figures; formula `Justified Leading P/E = Payout ÷ (Ke − g)` with `g = ROE × b` is taught in Step 4.

---

## 9. NUMBERS WE ADDED & Class Audit (C07)

**NUMBERS WE ADDED (C07):**

- Book Value of Equity = **₹35 cr** (BVPS = **₹35**, ROE = `5.25 ÷ 35 = 15%`)
- Cost of Equity `Ke` = **12%**
- Expected growth `g` = **6%**
- Dividend Payout Ratio = **40%** (retention ratio `b` = **60%**)
- Peer median multiples: **P/E = 16x**, **P/B = 2.4x**, **P/S = 1.6x**
- Illustrative cumulative preference dividend for Ind AS 33 demo only (Sum 5a) = **₹0.25 cr**

**Class Audit (C07):**

- *Needs anything taught later?* C07 uses `Ke` and Gordon growth `(1 − b)/(Ke − g)` already introduced in C04–C06; EV multiples (`C3.3-36`, `C3.3-42`) move cleanly to **C08**, and `B2.1-32` moves to **B2**.
- *Too full or too thin?* Heavy in question volume (**115 questions**, 39× on P/E alone) across **26 facts**, so pacing should keep Steps 1–4 crisp and move Step 7 (P/CF, Dividend Yield) to a rapid 2-minute summary card; if split is ever needed, split cleanly between Step 4 (P/E + PEG) and Step 5 (P/B + P/S + companion multiples).

---

# C08 — Enterprise Value and Its Multiples (C3.3)

**Goal:** Compute Enterprise Value (EV) cleanly, choose the right EV multiple (`EV/EBITDA`, `EV/EBIT`, `EV/Sales`, `EV/IC`, `EV/FCFF`), and verify peer multiples against stable-growth fundamentals.

---

## 1. Opening

At Kudla Foods Limited in Mangaluru, Akash puts down the sheet from C07 and points to a puzzle. Malnad Provisions Ltd is debt-free, while Kudla Foods carries **₹10 cr of debt** and **₹2 cr of cash**.

"If Nazeer compares our **P/E** against a debt-free peer," Akash asks, "why does P/E mislead us?"

Padmini draws a thick line across her notepad. "P/E only counts **equity value** divided by **profit after interest**. Add ₹10 cr of debt, and interest eats ₹1 cr before profit is even measured — so two identical roasting plants with the same sales and the same ₹10 cr EBITDA show different P/E ratios purely because one borrowed more. If Malnad buys Kudla Foods outright, Nazeer takes over the shares *and* the ₹10 cr debt, and he gets to pocket the ₹2 cr cash right away. So we step back from the shareholder slice and price the **whole operating business**:"

> **Enterprise Value (EV) = Market Cap + Total Debt + Preferred Stock + Minority Interest − Cash & Cash Equivalents**

---

## 2. Steps

### Step 1: Why P/E lies & what Enterprise Value (EV) actually measures

- **Link from opening:** Start by building the numerator that covers *every* capital provider, not just equity holders.
- **Depth tag:** **asked often — slow + example** (`C3.3-2` asked 6 times; `C3.3-12`, `C3.3-52` conceptual core; edge cases `C3.3f24` asked once).
- **In Padmini's words:** "Think of EV as the net takeover cheque for the operating assets: pay the equity holders, pay off the debt, pay off preferred holders and minority shareholders, and collect the cash sitting in the till."
- **Rule & edge cases:**
  - **Formula:** `EV = Market Cap + Market Value of Debt + Preferred Stock + Minority Interest − Cash & Marketable Securities`.
  - **Why subtract cash:** (1) An acquirer immediately receives the target's cash to pay down debt (`C3.3f3`); (2) interest income from cash is *excluded* from EBITDA/EBIT, so leaving cash in EV would overstate the multiple (`C3.3f16`).
  - **Why add Minority Interest (MI):** Consolidated EBITDA/EBIT includes **100%** of a majority-owned subsidiary's earnings; EV must therefore include **100%** of the subsidiary's equity value (`C3.3f4`).
  - **Edge cases (`C3.3f24`):**
    1. *Negative EV* happens when cash exceeds `Market Cap + Debt` (e.g., `MCap 200 + Debt 50 − Cash 320 = −70`). It can signal cash burn, trapped cash, or deep value — **never** treat a negative EV/EBITDA as "cheaper" than a positive one.
    2. *Exclude* non-operating equity-method cross-holdings/associates when their earnings are not in EBITDA.
    3. *Add* lease liabilities to EV when lease depreciation/interest are excluded from EBITDA under **Ind AS 116**.
- **Memory hook:** *"Buy the whole house, keep the cash in the cupboard, pay the co-owner (MI)."*
- **When this road leads you wrong:** Adding cash instead of subtracting it, subtracting MI instead of adding it, or forgetting Ind AS 116 lease liabilities.

### Step 2: Building EBITDA from profit or operating income

- **Link from Step 1:** Once the numerator covers all capital providers, we need a clean pre-debt, pre-tax operating denominator.
- **Depth tag:** **asked often — slow + example** (`C3.3-3` asked 5 times).
- **In Padmini's words:** "Strip out financing (interest), government share (tax), and non-cash accounting write-offs (depreciation and amortisation) to see raw operating earning power."
- **Two equivalent formulas (`C3.3f10`):**
  - `EBITDA = Net Income (PAT) + Interest + Taxes + Depreciation + Amortization`
  - `EBITDA = Operating Profit (EBIT) + Depreciation + Amortization`
- **Kudla Foods check:** `5.25 + 1.00 + 1.75 + 2.00 = ₹10.00 cr` (same as `EBIT 8.00 + D&A 2.00 = ₹10.00 cr`).
- **Note:** EBITDA is a **non-GAAP / non-IFRS** metric, not a standardised cash-flow line.
- **Memory hook:** *"Bottom-up adds I-T-D-A; middle-up just adds D-A."*
- **When this road leads you wrong:** Forgetting amortisation, or treating EBITDA as true cash flow after CapEx.

### Step 3: EV/EBITDA — the M&A workhorse, when it shines, and when it misleads

- **Link from Step 2:** Put Step 1's EV over Step 2's EBITDA to get the exam's most frequently tested multiple.
- **Depth tag:** **asked often — slow + example** (`C3.3-1` asked **27 times** across 2023–2026).
- **In Padmini's words:** "EV/EBITDA asks how many years of raw operating profit pay for the whole operating business — regardless of how the seller borrowed or depreciated."
- **Why it is preferred (`C3.3f2`, `C3.3f5`):**
  - Capital-structure neutral (EV includes debt + equity; EBITDA is pre-interest).
  - Unaffected by depreciation policies or tax jurisdictions.
- **Comparable-company valuation (`C3.3f17`):**
  - `Implied Target EV = Target EBITDA × Peer Average EV/EBITDA`
  - `Equity Value = EV − Total Debt − Preferred Stock − Minority Interest + Cash`
  - *(Note: always **add** Debt when going from Equity → EV, and **subtract** Net Debt when going from EV → Equity.)*
- **Where it fits vs fails (`C3.3f19`, `C3.3f20`):**
  - **Best for:** Stable, **mature, capital-intensive** firms whose bulk of infrastructure investment is already built and where depreciation policies differ.
  - **Stability vs FCF:** More stable than `EV/FCF` because lumpy growth CapEx and working-capital swings make FCF volatile or negative.
  - **Poor fit:** High-growth / volatile-FCF businesses, heavy ongoing CapEx firms, or negative-EBITDA startups.
- **When this road leads you wrong:** Treating two identical-EBITDA firms as equal when one needs heavy maintenance CapEx, or subtracting net debt when the question asks for **EV** (not Equity Value).

### Step 4: The stable-growth EV/EBITDA formula (and what breaks it)

- **Link from Step 3:** Peer multiples show what neighbours *pay*; a fundamental formula checks what the firm *deserves*.
- **Depth tag:** **asked often — slow + example** (`C3.3-18` asked 4 times; `C3.3-23`, `C3.3-28` twice each).
- **Formula (`C3.3f15`):**
  - `EV/EBITDA = (1 − D&A/EBITDA) × (1 − t) × (1 − g/ROIC) / (WACC − g)`
- **Pause & check (3 formulas cap):** We now have EV, EBITDA, and stable-growth EV/EBITDA. Notice the three haircut factors in the numerator:
  1. `(1 − D&A/EBITDA)` turns EBITDA into EBIT.
  2. `(1 − t)` turns EBIT into NOPAT (after-tax operating profit).
  3. `(1 − g/ROIC)` turns NOPAT into FCFF (after reinvestment `RIR = g/ROIC`).
- **Memory hook:** *"Haircut 1: D&A. Haircut 2: Tax. Haircut 3: Reinvestment. Then divide by spread (WACC − g)."*
- **When this road leads you wrong:** Using garbled exam-recall captions like `(ROIC − g − D&A − tax) / [(WACC − g) × ROIC]` (`C3.3-49`, `C3.3-55`), or forgetting `(1 − D&A/EBITDA)`.

### Step 5: EV/EBIT & EV/EBIT(1−t) — putting depreciation back

- **Link from Step 4:** If D&A is *not* just accounting noise — if it closely tracks the money spent replacing worn-out machines — use EBIT instead of EBITDA.
- **Depth tag:** **asked often — slow + example** (`C3.3-4` 3x, `C3.3-19` 3x, `C3.3-20` 3x).
- **Why EV/EBIT > EV/EBITDA (`C3.3f6`, `C3.3f25`):** Whenever `D&A > 0`, `EBIT < EBITDA`, so `EV/EBIT` is **always higher** than `EV/EBITDA`, and the gap widens for heavy-CapEx peers.
- **Stable-growth formulas (`C3.3f12`, `C3.3f14`):**
  - **Forward EV/EBIT** = `(1 − t) × (1 − RIR) / (WACC − g)` *(where `RIR = g/ROIC`)*
  - **Forward EV/EBIT(1−t)** = `(1 − RIR) / (WACC − g)` *(also adjusts for tax-rate differences)*
  - *(Watch out: a stray textbook/note typo puts `(1 − t)` in the denominator — always keep `(1 − t)` in the **numerator**.)*
- **Trailing form (`C3.3f12`):** Multiply numerator by `(1 + g)` when using trailing `EBIT` or `EBIT(1−t)`.
- **When this road leads you wrong:** Comparing one peer's `EV/EBITDA` directly against another peer's `EV/EBIT`, or applying `(1 − t)` to `EV/EBIT(1−t)` a second time.

### Step 6: EV/Sales & EV/FCFF — top-line and cash-flow multiples

- **Link from Step 5:** Moving one rung *up* to Sales helps when margins are noisy; moving one rung *down* to FCFF connects multiples straight to DCF.
- **Depth tag:** **asked once — one clear line** (`C3.3-7`, `C3.3-22`, `C3.3-44` on EV/Sales; `C3.3-39` DCF link).
- **EV/Sales (`C3.3f7`, `C3.3f11`, `C3.3f22`):**
  - Superior to `P/S` when leverage differs, because **Sales belong to all capital providers** (debt + equity).
  - **Companion variable:** **After-Tax Operating Margin** = `EBIT(1 − t) / Sales`.
  - **Steady-state formula:** `EV/Sales = After-Tax Operating Margin × (1 − RIR) × (1 + g) / (WACC − g)`.
- **EV/FCFF (`C3.3f9`, `C3.3f26`):**
  - `EV/FCFF = 1 / (WACC − g)` → **DCF link:** `EV = FCFF₁ / (WACC − g)`.
  - Cannot be used when heavy growth CapEx pushes current `FCFF` negative.
- **When this road leads you wrong:** Comparing `EV/Sales` purely on revenue growth while ignoring after-tax operating margin, applying `RIR` to `EV/FCFF` (FCFF is already after reinvestment), or discounting FCFF at `Ke` instead of `WACC`.

### Step 7: EV/Book Value (EV/Invested Capital) — matching firm value to firm capital

- **Link from Step 6:** Finally, compare the whole business's *market* value against the *book* capital invested in it — the firm-level twin of `P/B`.
- **Depth tag:** **asked often — slow + example** (`C3.3-8`, `C3.3-9`, `C3.3-11`, `C3.3-24` 2x, `C3.3-27` 2x).
- **Consistency rule (`C3.3f8`, `C3.3f13`, `C3.3f21`, `C3.3f23`):**
  - `Invested Capital (IC) = BV of Equity + BV of Debt − Cash` *(if EV nets out cash, **always** net cash out of IC too).*
  - `EV/IC = EV / Invested Capital`
  - **Fundamental formula (`C3.3f18`):** `EV/IC = (ROIC − g) / (WACC − g)` *(if `ROIC > WACC`, `EV/IC > 1.0x`)*.
  - **Related terms (`C3.3-9`, `C3.3f13`):** Book value = historical Assets − Liabilities; Stock & Debt = `MV Equity + MV Debt` (no cash netted); Tobin's Q replaces BV of Capital with **replacement cost** of assets.
- **When this road leads you wrong:** Dividing EV by **BV of Equity alone**, or netting cash out of EV (numerator) while leaving cash inside Book Capital (denominator).

---

## 3. Confusions

1. **Enterprise Value vs Equity Value (add vs subtract Net Debt)**
   - *Separating test:* Going **Equity → EV**, *add* Debt + Pref + MI and *subtract* Cash. Going **EV → Equity**, *reverse every sign*.
2. **Adding Cash vs Subtracting Cash in EV**
   - *Separating test:* Ask "if I buy the company, do I *owe* its cash or *receive* its cash?" You receive it — so **subtract** cash (`EV` drops).
3. **EV/EBITDA vs EV/EBIT**
   - *Separating test:* Whenever `D&A > 0`, `EV/EBIT` is **strictly higher** than `EV/EBITDA`. Use `EV/EBIT` when D&A mirrors ongoing maintenance CapEx.
4. **EV/Book Value (EV/IC) vs P/B**
   - *Separating test:* Check the numerator — **EV** divides by **Invested Capital** (`BV Equity + BV Debt − Cash`); **Market Cap** divides by **BV Equity** alone.
5. **EV/FCFF vs EV/EBIT(1−t)**
   - *Separating test:* FCFF is *already* after reinvestment, so `EV/FCFF = 1 / (WACC − g)` (no `1 − RIR` factor). `EV/EBIT(1−t)` is *before* reinvestment, so it needs `(1 − RIR)`.

---

## 4. Mind Map

- **Centre:** **EV & Multiples (C3.3)**
  - **Enterprise Value**
    - MCap + Debt
      + Pref + MI
    - − Cash & Equiv
      + Ind AS 116 leases
    - Negative EV trap
  - **EBITDA**
    - PAT + I + T + D&A
    - EBIT + D&A
    - Non-GAAP metric
    - Not true FCF
  - **EV/EBITDA**
    - Capital-structure neutral
    - Mature, capital-intensive
    - D&A, tax, RIR haircuts
    - Peer EV = EBITDA × m
  - **EV/EBIT & EV/Sales**
    - EBIT > EBITDA multiple
    - Maintenance CapEx proxy
    - Sales: AT op margin
    - Forward vs trailing (1+g)
  - **EV/IC & EV/FCFF**
    - IC = BV Eq + Debt − Cash
    - (ROIC − g)/(WACC − g)
    - EV/FCFF = 1/(WACC − g)
    - Fails if FCFF < 0

---

## 5. Sums (Kudla Foods — basic calculator `+ − × ÷ % √`)

**Base Kudla Foods:** Sales ₹50 cr | EBITDA ₹10 cr | D&A ₹2 cr | EBIT ₹8 cr | Debt ₹10 cr | Interest 10% = ₹1 cr | Tax 25% | Net Profit ₹5.25 cr | Cash ₹2 cr | 1 cr shares. **C08 Added:** BV Equity ₹35 cr | Pref ₹0 | MI ₹0 | IC = `10 + 35 − 2 = ₹43 cr` | Peer EV/EBITDA 9x | EV/EBIT 11x | EV/Sales 1.8x | EV/IC 2.0x | WACC 10% | RIR 40% | g 5%.

### Sum 1: Peer EV/EBITDA → Implied EV, Equity Value & Share Price

- **Question:** Peer median `EV/EBITDA` is **9x**. What is Kudla Foods' implied EV, Equity Value, and price per share?
- *Pause and try before reading keys.*
- **Key presses:** `10 [×] 9 [=]` → **90** (EV = ₹90 cr). Then `90 [−] 10 [+] 2 [=]` → **82** (Equity = ₹82 cr). Then `82 [÷] 1 [=]` → **₹82/share**.
- **Meaning for price:** Every share of Kudla Foods is worth **₹82** on a 9x peer EBITDA multiple.
- **Check (via Net Debt):** `Net Debt = 10 − 2 = 8`; `90 − 8 = ₹82 cr`. ✓

### Sum 2: Peer EV/EBIT → Implied EV, Equity Value & Share Price

- **Question:** Peer median `EV/EBIT` is **11x**. Find implied EV, Equity Value, and price per share.
- **Key presses:** `8 [×] 11 [=]` → **88** (EV = ₹88 cr). Then `88 [−] 10 [+] 2 [=]` → **80** (Equity = ₹80 cr). Then `80 [÷] 1 [=]` → **₹80/share**.
- **Meaning for price:** Once depreciation is deducted, implied equity value tightens by ₹2 cr to **₹80/share**.
- **Check:** `EV/EBITDA` at ₹88 cr = `88 ÷ 10 = 8.80x` (slightly below 9x peer median). ✓

### Sum 3: Justified EV/Sales (Steady State)

- **Question:** Using Kudla Foods' own `EBIT = ₹8 cr`, `t = 25%`, `Sales = ₹50 cr`, `RIR = 40%`, `g = 5%`, `WACC = 10%`, compute justified `EV/Sales` and EV.
- **Key presses:**
  1. `NOPAT = 8 [×] 0.75 [=]` → **6**; `AT Margin = 6 [÷] 50 [=]` → **0.12** (12%).
  2. `0.12 [×] 0.60 [×] 1.05 [÷] 0.05 [=]` → **1.512x**.
  3. `EV = 1.512 [×] 50 [=]` → **₹75.60 cr**.
- **Meaning for price:** Fundamentals support **1.512x** sales (₹75.60 cr EV), below the 1.8x peer median — peers either have higher margins or higher growth.
- **Check (via FCFF₁):** `FCFF₁ = 6 × (1 − 0.40) × 1.05 = 3.78 cr`; `EV = 3.78 ÷ 0.05 = ₹75.60 cr`; `75.60 ÷ 50 = 1.512x`. ✓

### Sum 4: Justified Forward EV/EBIT & Stable-Growth EV/EBITDA

- **Question:** With `t = 25%`, `RIR = 40%`, `WACC = 10%`, `g = 5%`, `D&A/EBITDA = 20%` (`2 ÷ 10`), and consistent `ROIC = g / RIR = 5% ÷ 40% = 12.5%`:
- **Key presses (Forward EV/EBIT):** `0.75 [×] 0.60 [÷] 0.05 [=]` → **9.00x**.
- **Key presses (Stable-Growth EV/EBITDA):** `0.80 [×] 0.75 [×] 0.60 [÷] 0.05 [=]` → **7.20x**.
- **Meaning for price:** `EV/EBIT` (9.00x) > `EV/EBITDA` (7.20x) because `D&A > 0` (`7.20 ÷ 0.80 = 9.00x`).
- **Check:** `(1 − D&A/EBITDA) × EV/EBIT = 0.80 × 9.00 = 7.20x`. ✓

### Sum 5: Actual vs Justified EV/Invested Capital (EV/IC)

- **Question:** At EV = ₹90 cr (from Sum 1) and IC = ₹43 cr, compare actual `EV/IC` against justified `EV/IC` using Kudla's actual `ROIC = NOPAT / IC = 6 / 43`.
- **Key presses (Actual):** `90 [÷] 43 [=]` → **2.09x**.
- **Key presses (ROIC & Justified):** `6 [÷] 43 [=]` → **0.139535** (13.95%). Then `(0.139535 [−] 0.05) [÷] 0.05 [=]` → **1.79x**.
- **Meaning for price:** At ₹90 cr EV, Kudla trades at **2.09x IC** (above the 2.0x peer median and above its own 1.79x justified ratio).
- **Check:** `(6/43 − 0.05) / 0.05 = (6 − 2.15) / 2.15 = 3.85 ÷ 2.15 = 1.7907x`. ✓

### Recalled Exam-Key Slips to Watch For

- **ABC Ltd (`C3.3-10`):** Recalled `EV = ₹350 cr`, `EBITDA = ₹50 cr` → exact `350 ÷ 50 = 7.00x`. Printed key **7.80x is WRONG** (and even option 7.70 is closer to 7.00 than 7.80 is; the separate Q39 recall `C3.3-43`/`C3.3-53` has `EV = ₹390 cr`, where `390 ÷ 50 = 7.80x`).
- **MegaCorp (`C3.3-13`):** `180 cr × ₹285 = ₹51,300 cr`; Debt = `8,500 + 4,200 + 1,800 = ₹14,500 cr`; Cash = `₹3,200 cr`. Exact `EV = 51,300 + 14,500 − 3,200 = ₹62,600 cr`. Printed key **₹62,800 cr is off by ₹200 cr** (arithmetic slip).
- **ABC Ltd mixed recall (`C3.3-46`):** With `EV = 390, Debt = 300, Cash = 10 → MCap = 100`, `EV/EBITDA = 7.80x` and `P/S = 0.20x` hold; however, `EV/BV = 1` forces `BV IC = 390 → BV Equity = 100 → P/B = 1.0`, contradicting printed `P/B = 0.6` and `P/E = 50` (with ROE 12%, NI = 12 → P/E = 8.33x).

---

## 6. Case (5-mark exam style) + 5 Past-Exam Style Questions

### 5-Mark Case: Gomti Packaging Ltd (Kanpur, Uttar Pradesh)

**Analyst:** Farhan | **CFO:** Kavita

Gomti Packaging Ltd (listed in Kanpur) has **2 crore equity shares** trading at **₹150 each**. Its balance sheet shows: **Total Debt ₹110 cr**, **Preferred Stock ₹10 cr**, **Minority Interest ₹15 cr**, **Cash & Marketable Securities ₹35 cr**, and **Book Value of Equity ₹180 cr**. For the year: **Sales ₹200 cr**, **EBITDA ₹50 cr**, **Depreciation & Amortisation ₹10 cr**, and **EBIT ₹40 cr**. Farhan estimates stable-growth assumptions: **tax rate 25%**, **ROIC 15%**, **WACC 11%**, and **growth rate g = 6%**.

**Answer the following (1 mark each):**

1. **Compute Gomti Packaging's Enterprise Value (EV).** *Answer:* `MCap = 2 × 150 = ₹300 cr`. `EV = 300 + 110 + 10 + 15 − 35 = ₹400 cr`.
2. **Compute its EV/EBITDA and EV/EBIT multiples. Why is EV/EBIT higher?** *Answer:* `EV/EBITDA = 400 ÷ 50 = 8.00x`; `EV/EBIT = 400 ÷ 40 = 10.00x`. `EV/EBIT` is higher because `D&A > 0` (`₹10 cr`), making `EBIT < EBITDA`.
3. **Compute its EV/Sales multiple.** *Answer:* `EV/Sales = 400 ÷ 200 = 2.00x`.
4. **Compute its EV/Invested Capital (EV/BV) multiple, keeping cash treatment consistent.** *Answer:* `IC = BV Equity + Debt + Pref + MI − Cash = 180 + 110 + 10 + 15 − 35 = ₹280 cr`. `EV/IC = 400 ÷ 280 = 1.43x`.
5. **Compute the stable-growth justified EV/EBITDA multiple. Is Gomti trading cheap or rich at 8.00x?** *Answer:* `D&A/EBITDA = 10/50 = 20%`. `EV/EBITDA = (1 − 0.20) × (1 − 0.25) × (1 − 0.06/0.15) / (0.11 − 0.06) = 0.80 × 0.75 × 0.60 ÷ 0.05 = 7.20x`. At **8.00x**, it trades **rich** relative to its 7.20x fundamental value.

---

### 5 Past-Exam Style Questions (points not covered in the case above)

1. **Assertion–Reason (`C3.3-12` style):** *Assertion (A):* EV/EBITDA is preferred over P/E when comparing firms with different debt levels. *Reason (R):* EV/EBITDA is capital-structure neutral because EV covers all capital providers and EBITDA is pre-interest. *Answer:* **Both A and R are true, and R correctly explains A.**
2. **Suitability (`C3.3-37` / `C3.3-45` / `C3.3-51` style):** For which type of company is EV/EBITDA *most* suitable? *Answer:* **Stable, mature, capital-intensive companies** whose bulk of infrastructure investment is already completed (not high-growth/volatile-FCF or negative-EBITDA startups).
3. **EBITDA from PAT (`C3.3-3` / `C3.3-40` style):** A firm reports PAT ₹14 cr, Tax ₹6 cr, Interest ₹4 cr, Depreciation ₹5 cr, Amortisation ₹1 cr. Find EBITDA. *Answer:* `EBITDA = 14 + 6 + 4 + 5 + 1 = ₹30 cr`.
4. **Target Equity Value from Peer EV/EBITDA (`C3.3-56` style):** A peer trades at `8x EV/EBITDA`. A target has `EBITDA = ₹15 cr` and `Net Debt = ₹25 cr`. Estimate its **Equity Value**. *Answer:* `EV = 8 × 15 = ₹120 cr`; `Equity Value = 120 − 25 = ₹95 cr`. *(Trap: never leave ₹120 cr as Equity Value.)*
5. **EV/FCFF & DCF Link (`C3.3-39` / `C3.3-20` style):** Forward `EV/EBIT` with `t = 25%`, `RIR = 60%`, `WACC = 10%`, `g = 8%`? *Answer:* `EV/EBIT = (1 − 0.25) × (1 − 0.60) / (0.10 − 0.08) = 0.75 × 0.40 ÷ 0.02 = 15.00x`. *(Check: EBIT=100 → NOPAT=75 → Reinv=45 → FCFF=30 → EV=30/0.02=1,500 → 1,500/100=15x.)*

---

## 7. Homework (handoff to C09)

Padmini now has **equity multiples** (`P/E`, `P/B`, `P/S`) on the left side of her notepad and **enterprise value multiples** (`EV/EBITDA`, `EV/EBIT`, `EV/Sales`) on the right.

Before the next class, pick the right multiple for three very different businesses — **Kudla Foods** (cashew & snacks), **Mandovi Bank** (a commercial bank), and a **loss-making food-delivery startup** — and write one line on why the other multiples break down. Also ask: **what goes wrong if someone relies only on Book Value or Stock & Debt?**

---

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
C08,1,C3.3f1 C3.3f3 C3.3f4 C3.3f16 C3.3f24,C3.3-2 C3.3-5 C3.3-12 C3.3-25 C3.3-30 C3.3-33 C3.3-52
C08,2,C3.3f10,C3.3-3 C3.3-6 C3.3-15 C3.3-40
C08,3,C3.3f2 C3.3f5 C3.3f17 C3.3f19 C3.3f20,A1.1-11 C3.3-1 C3.3-16 C3.3-17 C3.3-21 C3.3-26 C3.3-34 C3.3-37 C3.3-38 C3.3-41 C3.3-43 C3.3-45 C3.3-47 C3.3-51 C3.3-53 C3.3-54 C3.3-56
C08,4,C3.3f15,C3.3-18 C3.3-23 C3.3-28 C3.3-29 C3.3-31 C3.3-35 C3.3-48 C3.3-49
C08,5,C3.3f6 C3.3f12 C3.3f14 C3.3f25,C3.3-4 C3.3-14 C3.3-19 C3.3-20 C3.3-32 C3.3-50
C08,6,C3.3f7 C3.3f9 C3.3f11 C3.3f22 C3.3f26,C3.3-7 C3.3-22 C3.3-39 C3.3-44
C08,7,C3.3f8 C3.3f13 C3.3f18 C3.3f21 C3.3f23,C3.3-8 C3.3-9 C3.3-11 C3.3-24 C3.3-27
C08,CHECK,,C3.3-10 C3.3-13 C3.3-46 C3.3-55
D06,MOVE,,D6.1-19
```

**CHECK reasons:**

- `C3.3-10`: Recalled EV ₹350 cr / EBITDA ₹50 cr = **7.00x**, not printed 7.80x (and 7.70 is closer to 7.00 than 7.80).
- `C3.3-13`: MegaCorp EV = `51,300 + 14,500 − 3,200 = ₹62,600 cr`; printed ₹62,800 cr is off by ₹200 cr.
- `C3.3-46`: Mixed-cycle recall is internally contradictory (`EV/BV = 1` implies `P/B = 1.0`, contradicting printed `P/B = 0.6` and `P/E = 50`).
- `C3.3-55`: Konark recall omits `D&A/EBITDA`, tax rate, and `WACC`, and cites a garbled formula, so the 9x sanity check cannot be verified.

---

## 9. NUMBERS WE ADDED & Class Audit (C08)

**NUMBERS WE ADDED (C08):**

- Book Value of Equity = **₹35 cr**
- Preferred Stock = **₹0**
- Minority Interest = **₹0**
- Invested Capital = Debt (₹10 cr) + Book Equity (₹35 cr) − Cash (₹2 cr) = **₹43 cr**
- Peer median multiples: **EV/EBITDA = 9x**, **EV/EBIT = 11x**, **EV/Sales = 1.8x**, **EV/IC = 2.0x**
- Fundamental drivers: **WACC = 10%**, **Reinvestment Rate (RIR) = 40%**, **expected growth g = 5%**

**Class Audit (C08):**

- *Needs anything taught later?* C08 relies lightly on `WACC` (covered earlier/revisited in C03–C05) and `ROIC` (used here cleanly as `NOPAT / IC` or `g / RIR`). Cross-sector multiple choice (`Kudla Foods` vs `Mandovi Bank` vs startup) and Book Value / Stock & Debt comparisons are intentionally deferred to **C09**, and `ISO 32210` / `ISO 14008` in `D6.1-19` belongs to **D06**.
- *Too full or too thin?* Slightly dense at **26 facts and 56 questions**, but cohesive because 27 exam hits cluster tightly on **EV/EBITDA**. Keeping `CHECK` items quarantined in a short recall-warning note prevents the main lesson from feeling overloaded.
