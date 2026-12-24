# CAIIB ABFM — Class Plans C01 to C03 (`ABFM_PLAN_C1` r1, Part 1 of 1)

## Input File Verification

| File | Rows Seen | Last ID | Status |
| :---- | ----: | :---- | :---- |
| `C01_facts.csv` | 35 | `C1.2f12` | Matches expected (35, `C1.2f12`) |
| `C01_questions.csv` | 47 | `C1.4-4` | Matches expected (47, `C1.4-4`) |
| `C02_facts.csv` | 17 | `C1.4f10` | Matches expected (17, `C1.4f10`) |
| `C02_questions.csv` | 34 | `C2.4-48` | Matches expected (34, `C2.4-48`) |
| `C03_facts.csv` | 17 | `C1.6f7` | Matches expected (17, `C1.6f7`) |
| `C03_questions.csv` | 18 | `C2.2-13` | Matches expected (18, `C2.2-13`) |

All 69 facts and 99 past questions match the handoff counts and last IDs exactly.

---

# C01: What is a company worth? The roads to a value, and the first one: what it owns (`C1.1`, `C1.2`)

## 1. Goal & Opening

- **Goal:** Equip bank officers to distinguish value concepts, apply current IVS 2025 valuation standards and bases, and compute a company's asset-based floor value (Adjusted Book Value, Depreciated Replacement Cost, and Liquidation Value) without falling for book-value or preference-arrears traps.
- **Opening (Module C Story — `story.md`):** In Mangaluru, Rohini Shenoy (64) wants to sell her unlisted cashew-roasting and ready-to-eat snack company, **Kudla Foods Limited** (*Kudla Crisp*, 300 employees; sales ₹50 crore, EBITDA ₹10 crore, depreciation ₹2 crore, EBIT ₹8 crore, debt ₹10 crore at 10% = ₹1 crore interest, tax 25%, net profit ₹5.25 crore, cash ₹2 crore, 1 crore shares). Nazeer, MD of listed **Malnad Provisions Limited** (Shivamogga), is in a hurry to buy and has approached **Mandovi Bank** for an acquisition loan. Akash, credit officer at Mandovi Bank, sees Kudla's balance-sheet net worth of ₹22 crore and wonders why Rohini expects far more. Registered valuer **Padmini** opens her notebook: *"Never give one number before walking three roads. Let us first map the roads — and then walk Road 1: what Kudla owns."*

## 2. Teaching Steps (8 Steps)

- **Step 1 — Book Value vs Market Value vs Intrinsic Value, and the Three Valuation Myths** *(Depth: asked often — teach slowly with Kudla Foods example)*

  - *Link:* Akash asks why Kudla's ₹22 crore balance-sheet net worth cannot simply be the purchase price.
  - *Padmini's sentence -> Sum -> Name:* Accountants record what Rohini paid years ago (historical cost), while buyers pay for the cash Kudla will earn ahead. Equity has no promised coupon or maturity like a bond (`C1.1f7`), so its true **intrinsic value** is the present value of expected future cash flows backed by earnings — never "bigger fool" speculation (`C1.1f2`, `C1.1f3`). Warn Akash of three myths: valuation is never purely objective (`C1.1f4`), never timeless (`C1.1f5`), and obeys the **principle of parsimony** — fewer clean inputs beat a 50-variable spreadsheet (`C1.1f6`). Briefly introduce the three valuation arenas (portfolio management, acquisition analysis, corporate finance — `C1.1f8`) and **Economic Value Added (EVA)** (`C1.1f9`) using Kudla's numbers (`NOPAT ₹6 cr - 12% × ₹32 cr = ₹2.16 cr`), noting accounting profit ignores equity cost.
  - *When this road leads you wrong:* Treating a spreadsheet number as timeless scientific truth or confusing accounting net profit with EVA.


- **Step 2 — International Valuation Standards (IVS 2025) & the Three Core Roads (MIC)** *(Depth: asked very often — teach slowly with ordered story & memory hook)*

  - *Link:* Now that Akash knows value is forward-looking, he asks which formal rulebook governs valuation methods.
  - *Padmini's sentence -> Name & Memory Hook:* Every global valuer walks three roads — **M**arket, **I**ncome, **C**ost (**MIC**; plus Contingent Claim/options as the fourth textbook lens, `C1.1f10`). **Updated rule (effective 31 Jan 2025):** IVS 2025 moved Valuation Approaches from old **IVS 105** to **IVS 103**, added **IVS 104 Data and Inputs**, and reassigned **IVS 105 to Valuation Models**, alongside **IVS 200 Businesses and Business Interests** (`C1.1f1`, `C1.1f11`, `C1.1f12`).
  - *Ordered list memory hook (MIC -> P-A-S):* **"Mice Pass"** — **M**arket = **P**rice equilibrium, **I**ncome = **A**nticipation of benefits, **C**ost = **S**ubstitution (`C1.1f13`). Teach P&L Account Approach as the classic exam distractor that is NOT an IVS approach.
  - *When this road leads you wrong:* Citing pre-2025 IVS 105 as Valuation Approaches without flagging the 31 Jan 2025 renumbering to IVS 103.


- **Step 3 — Bases of Value (IVS 102) & Fair Value (Ind AS 113 vs Indian ICAI Share Average)** *(Depth: asked occasionally — teach clearly with one comparison card)*

  - *Link:* Akash asks whether "value" means the same thing to a willing market buyer, to Nazeer specifically, and in a forced distress sale.
  - *Padmini's sentence -> Sum -> Name:* Define the five **IVS 102 Bases of Value** (renumbered from IVS 104 eff. 31 Jan 2025; `C1.1f17`, `C1.1f21`): **Market Value** (arm's-length willing buyer/seller), **Equitable Value** (identified knowledgeable parties), **Investment Value / worth** (specific owner's objectives, e.g., Nazeer's), **Synergistic Value** (combined > sum of parts), and **Liquidation Value** (compelled sale), plus exam labels Going-Concern, Salvage, and Insurable Value. Contrast **Ind AS 113 / IFRS 13 Fair Value** (orderly market-participant exit price; Level 1 quoted, Level 2 observable, Level 3 unobservable — `C1.1f14`) with the **Indian ICAI share-valuation Fair Value** = `(NAV + Yield Value) / 2` (`C1.1f20`), and cover the algebraic **Cost = Yield / ROI** formula (`C1.1f19`).
  - *When this road leads you wrong:* Mixing Ind AS 113 exit-price fair value with the ICAI average `(NAV + Yield)/2`, or confusing Market Value with Investment Value.


- **Step 4 — Comparing the Three Roads Side-by-Side, Balance-Sheet Identity & Blended View** *(Depth: asked often — teach slowly with side-by-side sum)*

  - *Link:* Akash wants to see how all three roads land on different numbers for the same company before diving into Road 1.
  - *Padmini's sentence -> Sum -> Name:* Show the side-by-side three-road numerical (`C1.1f15`: Cost NAV ₹500 cr < Market Equity ₹600 cr < Income Equity ₹700 cr, deducting Net Debt from EV before comparing to NAV). Show the **balance-sheet identity** (`C1.1f16`): **Asset-Liability Approach** (`Total Assets - Current/Outside Liabilities`) equals **Book-Value Investor Claim Approach** (`Share Capital + Reserves + Long-Term Loans`), both ₹32 cr for Kudla, distinct from market-value Stock & Debt. Explain the **Blended / Football-Field View** (`C1.1f18`) that displays a range across methods rather than betting on one number.
  - *When this road leads you wrong:* Comparing Enterprise Value from Market/Income directly against Equity NAV without deducting Net Debt.


- **Step 5 — Road 1: Adjusted Book Value (Asset-Based / NAV) & Off-Balance-Sheet Items** *(Depth: asked often — teach slowly with Kudla Foods sum)*

  - *Link:* Padmini now walks Road 1 for Kudla Foods: "What if we restate every asset and liability on Rohini's balance sheet to today's value?"
  - *Padmini's sentence -> Sum -> Name:* Historical cost less depreciation lags reality (`C1.2f2`). **Adjusted Book Value (NAV)** restates assets and liabilities to fair/replacement value and subtracts liabilities (`C1.2f1`). Add **surplus/unutilized non-operating assets** (Kudla's unused coastal plot, ₹4 cr) at market value without double-counting (`C1.2f5`), and deduct **unrecorded contingent liabilities** (Kudla's pending ₹2 cr GST dispute — `C1.2f13`). Kudla's Adjusted Book Value of Equity rises from ₹22 cr to **₹30 cr** (₹30/share). State merits (tangible floor for asset-heavy, holding, or real-estate firms — `C1.2f6`) and demerits (misses *Kudla Crisp* brand equity, customer base, and future growth — `C1.2f7`).
  - *When this road leads you wrong:* Using Adjusted Book Value as the primary method for a brand-driven or high-growth SaaS business.


- **Step 6 — IVS Cost Approach Trio: Replacement Cost, Reproduction Cost & Summation Method** *(Depth: asked occasionally — teach clearly with Kudla's roasting line)*

  - *Link:* Akash asks how Padmini actually priced Kudla's 10-year-old cashew roasting machinery.
  - *Padmini's sentence -> Sum -> Name:* Teach the three IVS Cost Approach methods: **Replacement Cost** = modern equivalent asset giving equal utility (`C1.2f3`, `C1.2f8`, plus Tobin's q = Market Value / Replacement Cost); **Reproduction Cost** ("cost to build") = exact physical replica (`C1.2f9`); **Summation Method** (underlying asset method for holding/investment firms) = value each component asset separately and sum (`C1.2f10`).
  - *When this road leads you wrong:* Using Reproduction Cost for obsolete machinery that nobody would ever rebuild identically.


- **Step 7 — Depreciated Replacement Cost (DRC) & Direct + Indirect Costs** *(Depth: asked once — one clear sum + obsolescence checklist)*

  - *Link:* Akash notes that a brand-new modern roaster costs ₹15 crore, whereas Kudla's machine is used.
  - *Padmini's sentence -> Sum -> Name:* Total cost new must include BOTH **direct costs** (materials, labour) AND **indirect costs** (transport, installation, professional fees, overheads, taxes, finance costs, entrepreneurial profit — `C1.2f12`). From Replacement Cost New (₹15 cr), deduct **three obsolescences** to get **Depreciated Replacement Cost (DRC)** (`C1.2f11`): Physical deterioration (₹3 cr) + Functional obsolescence (₹1.5 cr) + External/economic obsolescence (₹0.5 cr) = **₹10 cr**.
  - *When this road leads you wrong:* Subtracting only accounting depreciation (physical wear) while ignoring functional or external obsolescence, or omitting indirect costs.


- **Step 8 — Liquidation Value & Redemption Value Per Equity Share** *(Depth: asked often — teach slowly with preference-arrears trap)*

  - *Link:* Akash asks: "As a banker, what is Mandovi Bank's worst-case recovery if Kudla fails and assets are sold piecemeal?"
  - *Padmini's sentence -> Sum -> Name:* **Liquidation Value** estimates piecemeal sale proceeds under urgency (orderly vs forced) minus ALL outside liabilities AND winding-up expenses (`C1.2f4`): for Kudla, `70% × ₹40 cr - ₹18 cr - ₹2 cr = ₹8 cr` (₹8/share). For equity redemption/intrinsic value per share under NAV (`C1.2f14`), deduct **outside liabilities**, **preference share capital**, AND **cumulative preference dividend arrears** before dividing by equity shares (and take the midpoint if an interest/claim range is given).
  - *When this road leads you wrong:* Forgetting to deduct winding-up costs or cumulative preference dividend arrears, which overstates equity value per share.

## 3. Confusions (5 Pairs)

1. **IVS 105 (pre-2025) vs IVS 103 (IVS 2025, eff. 31 Jan 2025):** *Test:* Since 31 Jan 2025, Valuation Approaches (MIC) live in **IVS 103**, while **IVS 105** is Valuation Models (only pre-2025 textbooks called Approaches IVS 105).
2. **Replacement Cost vs Reproduction Cost:** *Test:* Modern equivalent giving equal utility = **Replacement**; exact physical replica ("cost to build") = **Reproduction**.
3. **Ind AS 113 Fair Value vs Indian ICAI Share Fair Value:** *Test:* Orderly market-participant exit price (Levels 1–3) = **Ind AS 113**; simple average `(NAV + Yield Value) / 2` = **ICAI textbook convention**.
4. **Book-Value Investor Claim vs Market-Value Stock & Debt:** *Test:* Share Capital + Reserves + Long-Term Loans (equals Assets − Current Liabilities) = **Book-Value Investor Claim**; Market Cap + MV Debt = **Stock & Debt**.
5. **Enterprise Value vs Equity NAV:** *Test:* Never compare EV (from Market/DCF) directly with Equity NAV without subtracting **Net Debt** from EV first.

## 4. Mind Map

- **Centre:** `C01 Valuation & Cost Road`
  - **Value Basics:** `Book vs Market` | `Intrinsic Cash Flows` | `Three Valuation Myths` | `Parsimony Beats Complexity` | `EVA Subtract Equity Cost`
  - **IVS 2025 Standards:** `IVS 102 Five Bases` | `IVS 103 MIC Approaches` | `IVS 104 Data Inputs` | `IVS 105 Valuation Models` | `MIC: Price Anticipation Substitution`
  - **Fair & Blended Value:** `Ind AS 113 Exit` | `ICAI Average NAV Yield` | `Cost Equals Yield/ROI` | `Football Field Range`
  - **Adjusted Book (NAV):** `Restate To Fair Value` | `Add Surplus Assets` | `Deduct Contingent Claims` | `Floor Misses Brand`
  - **Cost Trio & DRC:** `Replacement Modern Equivalent` | `Reproduction Exact Replica` | `Summation Holding Companies` | `Direct Plus Indirect` | `Deduct Three Obsolescences`
  - **Liquidation & Redemption:** `Piecemeal Distress Sale` | `Deduct Winding Costs` | `Deduct Pref Arrears` | `Range Uses Midpoint`

## 5. Worked Sums (Kudla Foods Limited — Worked Twice on Basic Calculator)

### Sum 1: Kudla Foods Adjusted Book Value of Equity (NAV)

- **Question:** Kudla Foods has book assets ₹40 cr (factory/machinery ₹24 cr, working capital ₹14 cr, cash ₹2 cr), current liabilities ₹8 cr, long-term debt ₹10 cr, and book equity ₹22 cr (1 cr shares). Factory & land fair value is ₹6 cr above book; an unused coastal plot is worth ₹4 cr; an unrecorded GST claim is estimated at ₹2 cr. Find Adjusted Book Value of Equity and NAV per share.
- **Calculator (Way 1 — Asset-Liability):** `40 + 6 + 4 = 50` (Adjusted Assets) -> `8 + 10 + 2 = 20` (Total Liabilities incl. contingent) -> `50 − 20 = 30` -> `30 ÷ 1 = 30`. **Answer: ₹30 crore (₹30/share).**
- **Check (Way 2 — From Book Equity):** `22 + 6 + 4 − 2 = 30` -> `30 ÷ 1 = 30`. **Matches ₹30 crore.**
- **Price meaning:** ₹30 crore is Kudla's tangible going-concern asset floor — it still values the *Kudla Crisp* brand at zero.

### Sum 2: Kudla Foods Economic Value Added (EVA)

- **Question:** Kudla's EBIT is ₹8 cr, tax rate 25%, invested capital ₹32 cr (`Book Equity 22 + Debt 10`), and WACC is 12%. Compute EVA.
- **Calculator (Way 1 — NOPAT minus Capital Charge):** `8 × 0.75 = 6` (NOPAT) -> `32 × 12 % = 3.84` (Capital Charge) -> `6 − 3.84 = 2.16`. **Answer: ₹2.16 crore.**
- **Check (Way 2 — Spread × Capital):** `6 ÷ 32 = 0.1875` (18.75% ROC) -> `0.1875 − 0.12 = 0.0675` -> `0.0675 × 32 = 2.16`. **Matches ₹2.16 crore.**
- **Price meaning:** Kudla earns ₹2.16 crore above its capital cost each year, explaining why Rohini refuses to sell at book value.

### Sum 3: Depreciated Replacement Cost (DRC) & Forced Liquidation Value

- **Question (a — DRC):** A modern equivalent roasting line costs ₹12 cr direct (materials/labour) + ₹3 cr indirect (installation, fees, finance). Kudla's line suffers ₹3 cr physical wear, ₹1.5 cr functional obsolescence, and ₹0.5 cr external obsolescence. Find DRC.
  - **Calculator (Way 1):** `12 + 3 = 15` -> `3 + 1.5 + 0.5 = 5` -> `15 − 5 = 10`. **Check (Way 2):** `12 − 3 = 9` -> `9 + 3 − 1.5 − 0.5 = 10`. **Answer: ₹10 crore.**
- **Question (b — Liquidation):** In a forced sale, Kudla's ₹40 cr book assets fetch 70%, liabilities are ₹18 cr, and winding-up expenses are ₹2 cr. Find Equity Liquidation Value per share.
  - **Calculator (Way 1):** `40 × 70 % = 28` -> `28 − 18 − 2 = 8` -> `8 ÷ 1 = 8`. **Check (Way 2):** `40 × 0.7 = 28`; `18 + 2 = 20`; `28 − 20 = 8`. **Answer: ₹8 crore (₹8/share).**
- **Price meaning:** Mandovi Bank's worst-case collateral cushion is far below going-concern value.

## 6. Case Study (5 Marks) & 5 Exam-Style Questions

### 5-Mark Case: Zuari Ceramics Limited (Vasco da Gama, Goa)

CFO **Deepak Naik** and registered valuer **Sunita Kamat** are valuing **Zuari Ceramics Limited** (2 crore equity shares) for a restructuring review. Fair value of all assets (including an unused warehouse valued at ₹10 cr) is ₹120 crore. Outside liabilities are ₹45 crore. The company also has ₹15 crore of 8% cumulative preference shares with 2 years of dividend in arrears, and a pending environmental penalty estimated at ₹2.60 crore (not yet on the balance sheet). Separately, Zuari's Yield Value per share is computed at ₹36.50.

1. Calculate the cumulative preference dividend arrears to be deducted. *(Ans: `15 × 8% × 2 = ₹2.40 crore`.)*
2. Compute the Net Asset Value (NAV) available to equity shareholders and NAV per equity share. *(Ans: `120 − 45 − 15 − 2.40 − 2.60 = ₹55 crore`; `55 ÷ 2 = ₹27.50/share`.)*
3. Under the Indian ICAI share-valuation convention, what is Zuari's Fair Value per share? *(Ans: `(27.50 + 36.50) ÷ 2 = ₹32.00/share`.)*
4. Deepak suggests valuing Zuari's old kiln at **Reproduction Cost** because it is 18 years old and uses discontinued oil burners. Is Sunita right to insist on **Replacement Cost** instead? *(Ans: Yes — Replacement Cost prices a modern equivalent kiln of equal utility; Reproduction Cost builds an obsolete replica nobody would construct.)*
5. If Sunita also computes Zuari's Enterprise Value at ₹110 crore using peer multiples and Net Debt is ₹35 crore, can Deepak compare ₹110 crore directly against the ₹55 crore Equity NAV? *(Ans: No — subtract Net Debt ₹35 crore from EV first to get Equity Value ₹75 crore before comparing against ₹55 crore NAV.)*

### 5 Past-Exam Style Questions (Covering Untouched Points)

1. *(Statements 1-2-3)* Under IVS 2025 (effective 31 Jan 2025): (I) IVS 103 covers Valuation Approaches (Market, Income, Cost); (II) IVS 105 covers Valuation Models; (III) IVS 102 covers Bases of Value. Which are correct? *(Ans: All three — I, II, and III.)*
2. *(Match-4)* Match IVS 103 Approaches / Bases: (1) Market Approach, (2) Income Approach, (3) Cost Approach, (4) Investment Value with (P) Substitution, (Q) Price Equilibrium, (R) Anticipation of Benefits, (S) Specific Owner's Objectives. *(Ans: 1-Q, 2-R, 3-P, 4-S.)*
3. *(Which is NOT)* Which of the following is NOT a primary corporate valuation approach under IVS? (A) Market Approach (B) Income Approach (C) Cost Approach (D) Profit & Loss Account Approach. *(Ans: D.)*
4. *(Numerical — Cost from Yield & ROI)* An investment yields ₹18 lakh annually at a required ROI of 12%. What is its cost/capitalized value? *(Ans: `18 ÷ 0.12 = ₹150 lakh = ₹1.50 crore`.)*
5. *(Assertion-Reason)* **Assertion:** Ind AS 113 Fair Value is a market-based exit price, not an entity-specific value. **Reason:** Under Ind AS 113, Level 1 inputs use unadjusted quoted prices in active markets for identical assets. *(Ans: Both Assertion and Reason are true, and Reason supports the market-based hierarchy of Ind AS 113.)*

## 7. Homework

- **Question:** Padmini finished Road 1 and gave Kudla Foods an asset floor of ₹30 crore, yet Rohini smiles and says, *"Check what Nazeer's own listed company, Malnad Provisions, is worth on the stock exchange — and what buyers paid for snack makers like ours."* Why can Padmini use stock-exchange prices directly for Malnad Provisions, and what stops her from doing the exact same sum for Kudla Foods? *(Answered in C02's opening.)*

## 8. Machine-Checked Mapping Table (`C01`)

```
lesson,step,fids,qids
C01,1,C1.1f2 C1.1f3 C1.1f4 C1.1f5 C1.1f6 C1.1f7 C1.1f8 C1.1f9,C1.1-6 C1.1-13 C1.1-18 C1.1-30
C01,2,C1.1f1 C1.1f10 C1.1f11 C1.1f12 C1.1f13,C1.1-5 C1.1-7 C1.1-8 C1.1-10 C1.1-12 C1.1-17 C1.1-21 C1.1-22 C1.1-24 C1.1-26 C1.1-36 C1.1-39 C1.1-42 C1.1-43 C1.4-4
C01,3,C1.1f14 C1.1f17 C1.1f19 C1.1f20 C1.1f21,C1.1-11 C1.1-27 C1.1-37 C1.1-38
C01,4,C1.1f15 C1.1f16 C1.1f18,C1.1-1 C1.1-15 C1.1-23 C1.1-29 C1.1-35 C1.2-15 C1.2-16 C1.2-17 C1.2-19
C01,5,C1.2f1 C1.2f2 C1.2f5 C1.2f6 C1.2f7 C1.2f13,A1.1-5 C1.1-14 C1.1-32 C1.2-2 C1.2-4 C1.2-10 C1.2-12
C01,6,C1.2f3 C1.2f8 C1.2f9 C1.2f10,C1.2-1 C1.2-8
C01,7,C1.2f11 C1.2f12,C1.2-9
C01,8,C1.2f4 C1.2f14,C1.2-11 C1.2-14
C02,MOVE,,C1.2-5 C1.2-6 C1.2-7
```

*Note on `MOVE`:* `C1.2-5`, `C1.2-6`, and `C1.2-7` test synthetic bond valuation of an unlisted loan portfolio (`C1.3f3` / `C3.6f4`), which is taught in C02 Step 2 where `C1.3f3` lives.

---

# C02: What the market says: share price plus debt, and a similar company next door (`C1.3`, `C1.4`)

## 1. Goal & Opening

- **Goal:** Enable officers to compute Firm Value and Enterprise Value using the Stock and Debt Approach (including unlisted loan valuation and convertible bifurcation) and value unlisted firms via Direct Comparison (trading comps vs precedent M&A multiples with control premium and Net Debt bridge).
- **Opening (Module C Story — Answers C01 Homework):** Akash brings back the homework answer: *"Malnad Provisions is listed on the exchange, so its shares and debentures have live market prices — we can add them directly. Kudla Foods is unlisted, so it has no stock quote!"* Padmini nods: *"Exactly. That is why Road 2 — What the Market Says — has two lanes. First, we value listed **Malnad Provisions** using its live securities (Stock & Debt). Second, we value unlisted **Kudla Foods** by looking at listed snack makers and recent snack acquisitions next door (Direct Comparison)."*

## 2. Teaching Steps (7 Steps)

- **Step 1 — Stock & Debt Approach (Market Value of Securities / Investor Claim) & Enterprise Value** *(Depth: asked very often — teach slowly with Malnad Provisions sum)*

  - *Link:* Padmini starts with Lane 1 of Road 2 on listed Malnad Provisions: "If you bought every share and every debenture of Malnad on the exchange today, what would you pay?"
  - *Padmini's sentence -> Sum -> Name:* **Stock and Debt Approach** (also called **Market Value of Securities** or **Investor Claim Approach**) sums the observable market values of ALL traded claims: `Market Cap of Equity (Shares × Market Price) + Market Value of Debt + Market Value of Preference Shares` (`C1.3f1`, `C1.3f2`). For Malnad Provisions: `2 cr × ₹80 + ₹42 cr + ₹8 cr = ₹210 cr`. Subtracting cash & marketable securities (`₹10 cr`) yields **Enterprise Value (EV) = ₹200 cr** (`C1.3f4`). Reinforce why Stock & Debt exceeds historical book value (book ignores inflation and internally generated intangibles; liquidation sells at a discount — answering `C1.3-17`).
  - *When this road leads you wrong:* Adding book value of debt (or book equity) instead of market value — flag the classic Seashore exam trap (`C1.3-8`, where using book debt ₹15 cr gave wrong ₹22.5 cr instead of ₹22.30 cr) and debenture FV typo (`C1.3-15`).


- **Step 2 — Handling Unlisted Debt (Synthetic Bond Valuation) & Convertible Debt** *(Depth: asked occasionally — teach clearly with Kudla's ₹10 cr loan sum)*

  - *Link:* Akash asks: "What if a listed company's bank loan or debentures are not actively traded — or are convertible into shares?"
  - *Padmini's sentence -> Sum -> Name:* For unlisted/thinly traded debt, treat it as a coupon bond and discount promised interest and principal payments at the **current pre-tax cost of debt** (`C1.3f3`). Work Kudla's ₹10 cr loan (10% coupon = ₹1 cr/yr, 3 yrs left, current market rate 12% -> MV = **₹9.52 cr**, lower than ₹10 cr book because rates rose). For **convertible debt**, bifurcate it into its straight-debt component and its equity conversion option (`C1.3f5`).
  - *When this road leads you wrong:* Using historical face value of debt after interest rates shift, or treating convertible bonds as 100% pure debt.


- **Step 3 — Merits & Demerits of Stock & Debt Approach** *(Depth: asked once — one clear contrast card)*

  - *Link:* Akash asks why Padmini still cannot run Stock & Debt on Kudla Foods.
  - *Padmini's sentence -> Name:* **Merit:** Uses real-time observable market prices reflecting collective investor expectations without needing long-term cash-flow forecasts (`C1.3f6`). **Demerit:** Fails for privately held companies (like Kudla), business divisions, or thinly traded/illiquid securities (`C1.3f7`).
  - *When this road leads you wrong:* Treating stale OTC quotes as liquid market values or assuming exchange prices are never hit by panic.


- **Step 4 — Direct Comparison Approach (Relative Valuation): Two Variants & Substitution Principle** *(Depth: asked often — teach slowly with Kudla's peers)*

  - *Link:* Since Kudla has no exchange quote, Padmini turns to Lane 2: "Look at similar snack companies next door."
  - *Padmini's sentence -> Name:* **Direct Comparison Approach** (Relative / Market Approach) estimates value from similar companies or recent deals — and in real estate, from recent sales of nearby properties (`C1.4f1`). It has **two variants** (`C1.4f2`): (1) **Comparable Company Analysis** (trading multiples of listed peers -> minority marketable value) and (2) **Precedent Transaction Analysis** (M&A deal multiples -> includes control premium & synergies). Flag the **Principle of Substitution** nuance (`C1.4f10`): real-estate and CAIIB appraisal texts ground Direct Comparison in Substitution (a buyer won't pay more than an equally desirable substitute), whereas IVS 103 pairs Substitution with Cost and Price Equilibrium with Market.
  - *When this road leads you wrong:* Applying an M&A transaction multiple directly to a minority stock without adjusting for control premium.


- **Step 5 — Two Steps of Direct Comparison: Peer Selection & Standardizing Multiples** *(Depth: asked often — teach with numerator-denominator consistency rule)*

  - *Link:* Akash asks how Padmini picks the right neighbours and compares a ₹500 cr company with ₹50 cr Kudla Foods.
  - *Padmini's sentence -> Name:* **Step 1 (Peer Selection):** Pick truly comparable firms sharing industry, business model, risk profile, growth rate, and size (`C1.4f3`). **Step 2 (Standardize into Multiples):** Convert prices into consistent ratios (`P/E`, `P/B`, `EV/EBITDA`, `EV/Sales`) obeying the **numerator-denominator consistency rule** (`C1.4f4`): Equity numerator (`P` / Market Cap) pairs with equity denominator (`EPS`, `BV`); Firm numerator (`EV`) pairs with firm-level pre-debt denominator (`EBITDA`, `Sales`).
  - *When this road leads you wrong:* Dividing Equity Market Cap by EBITDA (mismatched numerator and denominator) or comparing a tech startup to a mature utility.


- **Step 6 — Trading vs Precedent M&A Numerical, Control Premium & DLOM** *(Depth: asked often — teach slowly with Kudla Foods sum)*

  - *Link:* Padmini puts both variants to work on Kudla Foods' ₹10 crore EBITDA and ₹8 crore Net Debt (`Debt 10 − Cash 2`).
  - *Padmini's sentence -> Sum -> Name:* Peer median trading EV/EBITDA = `7x` -> Trading EV = `₹70 cr` -> Trading Equity = `70 − 8 = ₹62 cr`. Precedent M&A snack-deal median EV/EBITDA = `8.5x` -> Deal EV = `₹85 cr` -> Deal Equity = `85 − 8 = ₹77 cr`. **Precedent transaction multiples normally exceed trading multiples** because acquirers pay a **control premium** and share expected **synergies** (`C1.4f7`, `C1.4f8`). Because listed trading multiples reflect **minority marketable** shares, valuing a 100% controlling stake in unlisted Kudla requires adding a **Control Premium** (never a minority discount!) and adjusting for **lack of marketability (DLOM)** (`C1.4f9`).
  - *When this road leads you wrong:* Forgetting to subtract Net Debt from EV to reach Equity Value, or applying a minority discount on top of listed trading multiples when buying 100% control.


- **Step 7 — Merits & Sector-Bubble Blind Spot of Direct Comparison** *(Depth: asked once — one clear line)*

  - *Link:* Akash asks whether ₹77 crore is now the final answer for Rohini and Nazeer.
  - *Padmini's sentence -> Name:* **Merit:** Fast, intuitive, market-anchored, captures current sector sentiment (`C1.4f5`). **Demerit:** **Sector-bubble blind spot** — if the entire snack sector is in a bubble or crash, peer multiples inherit the sector-wide mispricing (`C1.4f6`). That is why Padmini insists on walking Road 3 (Cash Flows) next.
  - *When this road leads you wrong:* Calling a stock "cheap" just because it trades below peer average during a sector bubble.

## 3. Confusions (5 Pairs)

1. **Market Value of Debt vs Book Value of Debt (in Stock & Debt):** *Test:* Stock & Debt ALWAYS uses **Market Value** of debt (or synthetic PV at current rate) — ignore book value (`C1.3f2`, `C1.3f3`, `C1.3-8`).
2. **Firm Value (Stock & Debt) vs Enterprise Value (EV):** *Test:* `EV = Market Cap + MV Debt + MV Preferred − Cash`; subtract non-operating cash to isolate operating assets (`C1.3f4`).
3. **Trading Multiples vs Precedent Transaction Multiples:** *Test:* Listed trading comps = **minority marketable** value; M&A transaction comps = **control + synergy** value (higher multiple; `C1.4f2`, `C1.4f7`).
4. **Numerator-Denominator Matching (`P/E` vs `EV/EBITDA`):** *Test:* Equity on top -> Equity on bottom (`P/E`, `P/B`); Enterprise Value on top -> Pre-debt flow on bottom (`EV/EBITDA`, `EV/Sales`; `C1.4f4`).
5. **Control Premium vs Minority Discount on Listed Comps:** *Test:* Listed comps are ALREADY minority prices — moving to a 100% unlisted buyout **adds** a Control Premium and adjusts for **DLOM** (`C1.4f9`).

## 4. Mind Map

- **Centre:** `C02 Market & Comps`
  - **Stock & Debt:** `MV Equity Plus Debt` | `Add Preference Shares` | `EV Subtracts Cash` | `Bifurcate Convertible Bonds`
  - **Unlisted Debt & Limits:** `Discount At Current Rate` | `Ignore Book Value` | `Fast Real-Time Prices` | `Fails For Unlisted Firms`
  - **Direct Comparison:** `Trading Comps Minority` | `M&A Comps Control` | `Real Estate Sales` | `Substitution vs Equilibrium`
  - **Two Steps & Bridge:** `Match Industry Growth Size` | `Match Numerator Denominator` | `EV Minus Net Debt` | `Control Premium Plus DLOM`
  - **Merit & Blind Spot:** `Fast Market Anchored` | `Inherits Sector Bubbles`

## 5. Worked Sums (Malnad Provisions & Kudla Foods — Worked Twice on Basic Calculator)

### Sum 1: Malnad Provisions Stock & Debt Firm Value and Enterprise Value

- **Question:** Listed Malnad Provisions has 2 cr shares trading at ₹80, debentures of face value ₹40 cr trading at 105%, preference shares with market value ₹8 cr, and cash ₹10 cr. Find Firm Value and EV.
- **Calculator (Way 1):** `2 × 80 = 160` (MV Equity); `40 × 105 % = 42` (MV Debt); `160 + 42 + 8 = 210` (Firm Value); `210 − 10 = 200` (EV). **Answer: Firm Value ₹210 cr; EV ₹200 cr.**
- **Check (Way 2 — Net Debt):** Net Debt = `42 − 10 = 32`; EV = `160 + 32 + 8 = 200`; Firm Value = `200 + 10 = 210`. **Matches.**
- **Price meaning:** Malnad's operating business is valued by the market at ₹200 crore, more than twice Kudla's size.

### Sum 2: Kudla Foods Unlisted Loan Synthetic Market Value (`C1.3f3`)

- **Question:** Kudla's ₹10 cr bank loan carries 10% annual interest (₹1 cr/yr) with 3 years remaining to maturity. Current pre-tax market borrowing rate for similar risk is 12%. Estimate Market Value of Debt.
- **Calculator (Way 1 — Year-by-year PV):**
  - Yr 1: `1 ÷ 1.12 = 0.8929`
  - Yr 2: `1 ÷ 1.12 ÷ 1.12 = 0.7972`
  - Yr 3: `11 ÷ 1.12 ÷ 1.12 ÷ 1.12 = 7.8296`
  - Sum: `0.8929 + 0.7972 + 7.8296 = 9.5197` -> **₹9.52 crore.**
- **Check (Way 2 — Coupon Shortfall):** `PVIFA(12%, 3) = 0.8929 + 0.7972 + 0.7118 = 2.4019`; annual shortfall = `1.0 − 1.2 = −0.2 cr`; `10 − (0.2 × 2.4019) = 10 − 0.4804 = 9.5196` -> **₹9.52 crore.**
- **Price meaning:** Because market interest rates rose above Kudla's 10% coupon, the debt's market value (₹9.52 cr) is below its ₹10 cr book value.

### Sum 3: Kudla Foods Direct Comparison (Trading vs Precedent M&A)

- **Question:** Kudla's EBITDA is ₹10 cr, Debt ₹10 cr, Cash ₹2 cr (`Net Debt = ₹8 cr`), 1 cr shares. Listed snack peers trade at median `7x EV/EBITDA`; recent snack M&A deals closed at `8.5x EV/EBITDA`. Compute Equity Value under both variants.
- **Calculator (Way 1):**
  - Trading: `7 × 10 = 70` (EV) -> `70 − 8 = 62` -> **₹62 crore (₹62/share).**
  - Precedent M&A: `8.5 × 10 = 85` (EV) -> `85 − 8 = 77` -> **₹77 crore (₹77/share).**
- **Check (Way 2 — Uplift check):** Multiple gap = `8.5 − 7 = 1.5x`; `1.5 × 10 = 15 cr`; `62 + 15 = 77 cr`. **Matches.**
- **Price meaning:** Road 2 lifts Kudla from ₹30 cr (assets) to ₹62 cr (minority trading) and ₹77 cr (controlling buyout) — a ₹15 cr control/synergy uplift.

## 6. Case Study (5 Marks) & 5 Exam-Style Questions

### 5-Mark Case: Chambal Agro-Tools Limited (Kota, Rajasthan)

Analyst **Harish Meena** and finance director **Kavita Joshi** are evaluating **Chambal Agro-Tools Limited** (50 lakh listed equity shares trading at ₹120/share; debentures with book value ₹30 crore trading at 96% of face value; cash ₹4.80 crore; EBITDA ₹12 crore). Listed farm-equipment peers trade at a median `8x EV/EBITDA`, while recent M&A buyouts in the sector averaged `9.5x EV/EBITDA`.

1. Compute Chambal's Total Firm Value under the Stock and Debt Approach (ignoring book value of debt). *(Ans: MV Equity `0.5 cr × 120 = ₹60 cr`; MV Debt `30 × 96% = ₹28.80 cr`; Total Firm Value = **₹88.80 crore**.)*
2. Compute Chambal's Enterprise Value (EV) and current EV/EBITDA multiple. *(Ans: `EV = 88.80 − 4.80 = ₹84.00 crore`; `EV/EBITDA = 84 ÷ 12 = 7.0x`.)*
3. Using the peer median trading multiple (`8x`), what is Chambal's implied Equity Value? *(Ans: Implied EV `8 × 12 = ₹96 cr`; Net Debt `28.80 − 4.80 = ₹24 cr`; Equity Value = `96 − 24 = ₹72 crore`.)*
4. Using precedent M&A deal multiples (`9.5x`), what is Chambal's implied Equity Value, and what does the extra ₹18 crore represent? *(Ans: Deal EV `9.5 × 12 = ₹114 cr`; Equity Value `114 − 24 = ₹90 crore`; the ₹18 cr uplift reflects control premium and shared synergies.)*
5. Harish notices Chambal trades at `7.0x` vs peer median `8.0x` and concludes Chambal is automatically undervalued. What flaw does Kavita point out? *(Ans: Relative valuation cannot confirm undervaluation without checking differences in growth, risk, and capital structure — or whether the entire sector is in a bubble.)*

### 5 Past-Exam Style Questions (Covering Untouched Points)

1. *(Which is NOT)* Which ratio violates the numerator-denominator consistency rule in Direct Comparison? (A) P/E (B) P/B (C) Equity Market Cap / EBITDA (D) EV / Sales. *(Ans: C — Equity Market Cap is an equity numerator whereas EBITDA is a firm-level pre-debt denominator.)*
2. *(Assertion-Reason)* **Assertion:** Convertible bonds cannot be added at full market value as pure debt under the Stock and Debt Approach. **Reason:** Convertible debt must be bifurcated into a straight-debt component and an equity conversion option component. *(Ans: Both true, and Reason correctly explains Assertion.)*
3. *(Concept — Control vs Minority)* A valuer uses listed peer P/E multiples to value a 100% controlling acquisition of an unlisted company. Which adjustment is required? *(Ans: Add a Control Premium — not a minority discount — and adjust for Lack of Marketability / DLOM.)*
4. *(Concept — Real Estate & Principle)* For which asset class is the Direct Comparison Approach most commonly applied via recent comparable sales, and which appraisal principle is cited in real-estate texts? *(Ans: Real estate; Principle of Substitution — while noting IVS 103 pairs Price Equilibrium with Market Approach.)*
5. *(Numerical — Trap Check)* A listed firm has 10 lakh shares trading at ₹60 and debentures with book value ₹10 cr trading at ₹9.40 cr. What is Firm Value under Stock & Debt? *(Ans: `6.00 + 9.40 = ₹15.40 crore` — ignore book value ₹10 cr.)*

## 7. Homework

- **Question:** Padmini now has ₹30 crore on Road 1 and ₹77 crore on Road 2, yet she pauses: *"What if the whole packaged-snacks sector is overpriced right now — how do we find what Kudla Foods is worth purely from the cash its own factory will generate in the future?"* Name the two core inputs Padmini will need before she can walk Road 3. *(Answered in C03's opening.)*

## 8. Machine-Checked Mapping Table (`C02`)

```
lesson,step,fids,qids
C02,1,C1.3f1 C1.3f2 C1.3f4,C1.3-1 C1.3-2 C1.3-3 C1.3-5 C1.3-6 C1.3-7 C1.3-8 C1.3-9 C1.3-10 C1.3-11 C1.3-12 C1.3-13 C1.3-14 C1.3-15 C1.3-16 C1.3-17 C1.4-7
C02,2,C1.3f3 C1.3f5,C1.5-20
C02,3,C1.3f6 C1.3f7,C1.3-4
C02,4,C1.4f1 C1.4f2 C1.4f10,A1.1-4 C1.1-4 C1.4-1 C1.4-3 C1.4-5 C1.4-6 C1.4-8 C1.4-9 C1.4-10 C1.4-11 C1.4-13 C1.4-14 C1.4-15 C2.4-48
C02,5,C1.4f3 C1.4f4,
C02,6,C1.4f7 C1.4f8 C1.4f9,C1.4-2
C02,7,C1.4f5 C1.4f6,
```

*Note on `C02` traps flagged in past recalls:* `C1.3-8` (book debt slip), `C1.3-10` (caption arithmetic mismatch `14,600` vs `4,100`), `C1.3-15` (FV ₹100 vs ₹1,000 10x mismatch), and `C2.4-48` (IVS 103 Price Equilibrium vs real-estate Substitution) are all explicitly taught as traps in Steps 1 and 4 and Confusions.

---

# C03: What it will earn: discounted cash flow, step by step (`C1.5`, `C1.6`)

## 1. Goal & Opening

- **Goal:** Equip bank officers to distinguish DCF from single-period Capitalization of Earnings, enforce the cash-flow-to-discount-rate and nominal-vs-real matching rules, and execute all six steps of a full DCF valuation (including Terminal Value and the EV-to-Equity bridge) on a basic calculator.
- **Opening (Module C Story — Answers C02 Homework):** Akash answers the homework cleanly: *"To value Kudla Foods purely from its own future cash, we need two core inputs: expected future cash flows and a risk-adjusted discount rate."* Padmini smiles: *"Spot on. Now we walk Road 3 — What It Will Earn: the Income Approach. Whether a sector is in a bubble or a slump, cash flows discounted for time and risk keep our feet on the ground."*

## 2. Teaching Steps (7 Steps)

- **Step 1 — Income Approach Core Idea, Two Inputs & Four Fundamental Levers** *(Depth: asked very often — teach slowly with Kudla Foods context)*

  - *Link:* Akash asks what actually moves a company's DCF value up or down once those two inputs are on the board.
  - *Padmini's sentence -> Name:* **DCF Approach** values an asset or firm as the present value of expected future cash flows discounted at a risk-adjusted rate (`C1.5f1`) — explicitly capturing the **time value of money** (never ignoring it!). Four fundamental levers drive DCF value (`C1.5f2`): (1) cash flows from existing assets, (2) expected growth rate, (3) length of the high-growth period, and (4) cost of capital. Note the **going-concern assumption** (`C1.5f3`): standard DCF assumes potentially infinite life, so distressed firms need explicit survival-probability adjustment.
  - *When this road leads you wrong:* Chasing revenue growth when ROIC is below WACC, or applying standard perpetuity DCF to a near-bankrupt firm.


- **Step 2 — Two Unbreakable Matching Rules: Cash-Flow-to-Rate & Nominal-vs-Real** *(Depth: asked often — teach slowly with clear rule table)*

  - *Link:* Akash asks whether he should discount Kudla's firm cash flows at shareholders' required return or at WACC.
  - *Padmini's sentence -> Name:* **Rule 1 (Cash-Flow Matching, `C1.5f5`):** Discount **FCFF** (cash flow to all capital providers) at **WACC** -> gives **Firm / Enterprise Value**. Discount **FCFE or Dividends** (cash flow to shareholders only) at **Cost of Equity (\$K_e\$)** -> gives **Equity Value**. **Rule 2 (Inflation Consistency, `C1.5f4`):** Nominal cash flows (with inflation) MUST be discounted at nominal rates; real cash flows at real rates (Fisher link: `(1 + r_nom) = (1 + r_real)(1 + inflation)`).
  - *When this road leads you wrong:* Discounting FCFF at \$K_e\$, FCFE at WACC, or real cash flows at a nominal WACC.


- **Step 3 — Two Income Variants: Single-Period Capitalization of Earnings vs Multi-Period DCF** *(Depth: asked often — teach slowly with Kudla Foods sum)*

  - *Link:* Akash asks: "If Kudla is already mature and growing steadily at 4% forever, do we even need a multi-year table?"
  - *Padmini's sentence -> Sum -> Name:* Teach both Income Approach variants (`C1.5f10`):
    1. **Capitalization of Earnings (Single-Period):** `Value = Normalized Perpetual Cash Flow / Cap Rate`, where `Cap Rate = r − g`. Best for mature, stable-growth firms (and restructuring cost-savings multiples, e.g., `Cap Rate 20% = 5x` in `C1.5-13`). For Kudla: `₹7.20 cr ÷ (12% − 4%) = ₹7.20 ÷ 0.08 = ₹90 cr EV` -> `₹82 cr Equity`.
    2. **Discounted Cash Flow (Multi-Period):** Forecasts explicit variable cash flows over a finite horizon plus Terminal Value. Best for growing, cyclical, or restructuring firms.
  - *When this road leads you wrong:* Confusing Discount Rate (`r`) with Capitalization Rate (`r − g`) — dividing by `r` ignores perpetual growth.


- **Step 4 — Strategic Missteps, Merits & Terminal-Value Dominance Risk** *(Depth: asked occasionally — teach clearly with statement trap)*

  - *Link:* Akash asks: "If Nazeer makes a strategic blunder after buying Kudla, does it hurt only DCF or also market multiples?"
  - *Padmini's sentence -> Name:* **Strategic missteps** increase risk and raise the required risk premium/discount rate, lowering intrinsic DCF value — AND market multiples also compress downward when errors become visible (`C1.5f8`). **Merit of DCF:** Rooted in economic fundamentals and immune to short-term market bubbles (`C1.5f6`). **Demerit:** Highly sensitive to **Terminal Value** (often 60–80% of total value) and small shifts in WACC or perpetual growth `g` (`C1.5f7`).
  - *When this road leads you wrong:* Assuming multiples ignore firm-specific strategic errors, or setting perpetual `g` higher than nominal GDP growth.


- **Step 5 — The 6 Steps of DCF Valuation in Order (Story + Memory Hook)** *(Depth: asked often — teach as an ordered story with memory hook)*

  - *Link:* Padmini lays out her exact checklist so Akash never misses a step under exam pressure.
  - *Ordered list memory hook (**H-E-D-T-P-B** — "He Eats Dates, Then Pays Bills"):* (`C1.6f1`–`C1.6f7`)
    1. **H**istorical & Operating Analysis (`C1.6f2`): normalize revenues, margins, reinvestment, working capital (strip one-off gains).
    2. **E**xplicit Forecast Period (`C1.6f3`): project annual FCFs (typically 5–10 years, the Competitive Advantage Period) until stable growth.
    3. **D**iscount Rate Estimation (`C1.6f4`): CAPM for \$K_e\$, after-tax \$K_d\$, and **market-value weights** (never book weights!) for WACC.
    4. **T**erminal Value Estimation (`C1.6f5`): at end of Year \$n\$, use **Gordon Growth** `TV_n = FCF_n × (1 + g) / (WACC − g)` OR an **Exit Multiple**.
    5. **P**resent Value Discounting (`C1.6f6`): discount each `FCF_t` by `(1+r)^t` and discount `TV_n` by `(1+r)^n` (NOT `n+1`!).
    6. **B**ridge EV to Equity (`C1.6f7`): `Equity Value = EV + Cash & Non-Operating Assets − MV Debt − Preferred − Minority Interest − ESOP/Warrants`, then divide by shares.
  - *When this road leads you wrong:* Using book-value weights in WACC or extrapolating one-time non-operating gains into recurring cash flow.


- **Step 6 — Full Worked DCF Benchmark (Kudla Foods + Exam Benchmark Check)** *(Depth: asked very often — 17 recalls on DCF case! Teach slowly step by step)*

  - *Link:* Padmini runs the full 6-step DCF on Kudla Foods (`FCFF1=7, FCFF2=8, FCFF3=9; WACC=12%, g=4%`) and also verifies the classic `100 / 110 / 121` exam benchmark (`C1.5f9`).
  - *Padmini's sentence -> Sum -> Name:* Compute `TV_3 = 9 × 1.04 ÷ 0.08 = ₹117 cr`, discount explicit flows + `TV_3` at 12% (`EV = ₹102.31 cr`), and bridge to Equity (`102.31 + 2 − 10 = ₹94.31 cr`, or ₹94.31/share). Show that `TV_3` discounted (`₹83.28 cr`) is 81% of Kudla's EV — proving the terminal-value dominance warning in real numbers!
  - *When this road leads you wrong:* Forgetting `× (1 + g)` in the `TV_n` numerator, or discounting `TV_n` by `(1 + WACC)^(n+1)` instead of `(1 + WACC)^n`.


- **Step 7 — Reconciling Kudla Foods Across All Three Roads** *(Depth: synthesis — 1 minute closing bridge)*

  - *Link:* Padmini puts all three roads on one page for Rohini, Nazeer, and Akash.
  - *Summary:* Road 1 (Assets, C01) = **₹30 cr** floor; Road 2 (Market/Comps, C02) = **₹62 cr** trading / **₹77 cr** M&A control; Road 3 (Income/DCF, C03) = **₹82 cr** (stable cap) to **₹94.31 cr** (growing DCF). Now Akash understands WHY Padmini walks three roads — and why C04–C06 must look deeper into how WACC, FCFF, and FCFE are built.

## 3. Confusions (5 Pairs)

1. **Discounting FCFF vs FCFE:** *Test:* FCFF -> **WACC** -> Enterprise Value; FCFE / Dividends -> **\$K_e\$** -> Equity Value (`C1.5f5`).
2. **Discount Rate (\$r\$) vs Capitalization Rate (\$r - g\$):** *Test:* Multi-period DCF discounts by `(1 + r)^t`; single-period Capitalization divides by **`r − g`** (`C1.5f10`).
3. **Gordon Growth Numerator (`FCF_n` vs `FCF_{n+1}`):** *Test:* Always multiply final explicit cash flow by **`(1 + g)`** before dividing by `(WACC − g)` (`C1.5f9`, `C1.6f5`).
4. **Discounting `TV_n` by `(1+r)^n` vs `(1+r)^{n+1}`:** *Test:* `TV_n` sits at the end of **Year \$n\$**, so discount by **`(1 + WACC)^n`**, never `n + 1` (`C1.5f9`, `C1.6f6`).
5. **EV-to-Equity Bridge Signs (+Cash vs −Debt):** *Test:* `Equity = EV + Cash − Debt` (adding debt instead of subtracting it is a fatal error; `C1.6f7`).

## 4. Mind Map

- **Centre:** `C03 Income & DCF`
  - **Core & Levers:** `PV Future Cash Flows` | `Four Value Drivers` | `Going Concern Assumption` | `Includes Time Value`
  - **Matching Rules:** `FCFF Uses WACC` | `FCFE Uses Ke` | `Nominal Matches Nominal` | `Real Matches Real`
  - **Two Income Variants:** `Cap Earnings: CF/(r-g)` | `DCF Multi-Year + TV` | `Strategic Errors Hit Both` | `TV Dominates 60-80%`
  - **6 DCF Steps:** `1 Historical Normalized` | `2 Explicit 5-10 Yrs` | `3 Market-Weight WACC` | `4 Gordon Or Exit` | `5 Discount By n` | `6 EV To Equity`

## 5. Worked Sums (Kudla Foods Limited — Worked Twice on Basic Calculator)

### Sum 1: Kudla Foods Multi-Period DCF (FCFF at WACC)

- **Question:** Kudla Foods' projected FCFFs are Year 1 = ₹7 cr, Year 2 = ₹8 cr, Year 3 = ₹9 cr. Perpetual growth `g = 4%`, `WACC = 12%`, Debt = ₹10 cr, Cash = ₹2 cr, 1 cr shares. Find EV, Equity Value, and Value per share.
- **Calculator (Way 1 — Year-by-year PV):**
  - `TV_3`: `9 × 1.04 = 9.36` -> `0.12 − 0.04 = 0.08` -> `9.36 ÷ 0.08 = 117.00`
  - PV Yr 1: `7 ÷ 1.12 = 6.2500`
  - PV Yr 2: `8 ÷ 1.12 ÷ 1.12 = 6.3776`
  - PV Yr 3 (FCFF3 + TV3): `9 + 117 = 126` -> `126 ÷ 1.12 ÷ 1.12 ÷ 1.12 = 89.6843`
  - EV: `6.2500 + 6.3776 + 89.6843 = 102.3119` -> **₹102.31 crore.**
  - Equity Value: `102.31 + 2 − 10 = 94.31` -> **₹94.31 crore (₹94.31/share).**
- **Check (Way 2 — Separate Explicit PV + TV PV):**
  - Explicit PV = `6.2500 + 6.3776 + (9 ÷ 1.404928) = 6.2500 + 6.3776 + 6.4060 = 19.0336`
  - TV PV = `117 ÷ 1.404928 = 83.2783`
  - Total EV = `19.0336 + 83.2783 = 102.3119` -> **₹102.31 crore** (`− Net Debt 8 = ₹94.31 crore`). **Matches.**
- **Price meaning:** Kudla's earning power supports up to ₹94.31 crore for equity — showing why Rohini wants well above ₹30 crore, while 81% of that value rests on Terminal Value assumptions.

### Sum 2: Kudla Foods Single-Period Capitalization of Earnings

- **Question:** Suppose Kudla Foods is valued as a mature stable business with normalized next-year FCFF of ₹7.20 cr, WACC 12%, and perpetual growth 4%. Find EV and Equity Value.
- **Calculator (Way 1 — Cap Rate):** `12 − 4 = 8` (8% Cap Rate) -> `7.20 ÷ 0.08 = 90` (EV) -> `90 + 2 − 10 = 82` (Equity). **Answer: EV ₹90 cr; Equity ₹82 cr.**
- **Check (Way 2 — Multiple):** `1 ÷ 0.08 = 12.5` (multiple) -> `7.20 × 12.5 = 90` -> `90 − 8 = 82`. **Matches.**
- **Price meaning:** Even without high-growth years, Kudla's steady cash generation supports ₹82 crore equity value.

## 6. Case Study (5 Marks) & 5 Exam-Style Questions

### 5-Mark Case: Periyar Spice Extracts Limited (Aluva, Kerala)

Finance head **Mathew Kurian** and credit banker **Anjali Nair** are preparing a DCF valuation of **Periyar Spice Extracts Limited** (5 crore equity shares; Total Debt ₹40 crore; Cash ₹10 crore). Explicit FCFF projections are Year 1 = ₹20 cr, Year 2 = ₹22 cr, Year 3 = ₹25 cr. WACC is 10% and perpetual growth rate after Year 3 is 5%.

1. Compute the Terminal Value (`TV_3`) at the end of Year 3 using the Gordon Growth Formula. *(Ans: `25 × 1.05 ÷ (0.10 − 0.05) = 26.25 ÷ 0.05 = ₹525.00 crore`.)*
2. Compute Periyar's Enterprise Value (EV) by discounting explicit FCFFs and `TV_3` at 10%. *(Ans: `20/1.1 + 22/1.21 + (25+525)/1.331 = 18.18 + 18.18 + 413.22 = ₹449.59 crore`.)*
3. Bridge Enterprise Value to Equity Value and calculate Value per Share. *(Ans: `Equity = 449.59 + 10 − 40 = ₹419.59 crore`; `Per share = 419.59 ÷ 5 = ₹83.92`.)*
4. Mathew suggests discounting `TV_3` by `1.10^4` because the numerator uses Year 4 cash flow (`26.25`). Is Anjali right to reject this? *(Ans: Yes — Gordon Growth `FCF_4 / (r − g)` gives the present value as of the END of Year 3, so it must be discounted by `1.10^3`, not `1.10^4`.)*
5. If Periyar later announces a restructuring that delivers permanent annual cost savings of ₹15 crore and the market applies a 20% capitalization rate (5x multiple), by how much does firm value increase? *(Ans: `15 ÷ 0.20 = ₹75 crore`, or `15 × 5 = ₹75 crore`.)*

### 5 Past-Exam Style Questions (Covering Untouched Points)

1. *(Statements 1-2-3 — Strategic Missteps)* Evaluate: (I) Strategic missteps increase firm risk and required risk premium; (II) A higher risk premium lowers intrinsic DCF value; (III) Market multiples completely ignore firm-specific strategic errors. *(Ans: I and II only — market multiples also compress downward when firm-specific errors become visible.)*
2. *(Which is NOT)* Which of the following is NOT a feature of DCF valuation? (A) Discounts future cash flows at a risk-adjusted rate (B) Reflects fundamental cash-flow drivers (C) Ignores the time value of money (D) Sensitive to terminal growth and WACC assumptions. *(Ans: C.)*
3. *(Consistency Rule)* A valuer projects real (inflation-adjusted, constant-rupee) FCFFs for a factory. Which discount rate must be used? *(Ans: Real WACC — never nominal WACC, per the Fisher consistency rule.)*
4. *(Order Steps)* Arrange these DCF steps in proper order: (P) Estimate WACC using market-value weights, (Q) Normalize historical financials, (R) Bridge EV to Equity Value, (S) Estimate Terminal Value at Year \$n\$. *(Ans: Q -> P -> S -> R.)*
5. *(Method Selection)* A manufacturing firm has predictable future cash flows and management wants valuation to capture future earning power rather than historical asset cost or peer multiples. Which approach fits best? *(Ans: Discounted Cash Flow / Income Approach.)*

## 7. Homework

- **Question:** Padmini used `WACC = 12%` and `FCFF = ₹7, ₹8, ₹9 crore` as given inputs for Kudla Foods. Akash asks: *"Wait — where did that 12% WACC and those exact FCFF numbers actually come from? How do we build FCFF from Kudla's ₹8 crore EBIT and ₹2 crore depreciation?"* *(To be answered inside C04's opening story.)*

## 8. Machine-Checked Mapping Table (`C03`)

```
lesson,step,fids,qids
C03,1,C1.5f1 C1.5f2 C1.5f3,C1.5-3 C1.5-7 C1.5-9 C1.5-21 C2.2-7 C2.2-13
C03,2,C1.5f4 C1.5f5,C1.5-2 C1.5-4 C1.5-10
C03,3,C1.5f10,C1.1-31 C1.5-8 C1.5-13
C03,4,C1.5f6 C1.5f7 C1.5f8,C1.5-5 C2.1-24
C03,5,C1.6f1 C1.6f2 C1.6f3 C1.6f4 C1.6f5 C1.6f6 C1.6f7,C1.6-1
C03,6,C1.5f9,C1.5-1 C1.5-15 C1.5-16
```

---

## End-of-Pack Review (C01 to C03)

### Does Any Class Need Something Taught Later?

- **C01** references `WACC = 12%` once for Kudla's EVA illustration (`C1.1f9`) and **C03** takes `WACC = 12%` and `FCFF` as given inputs; both are derived in detail in **C04–C06** (cost of capital and free cash flow build). Also, **C01** moves three loan-portfolio valuation questions (`C1.2-5`, `C1.2-6`, `C1.2-7`) to **C02** (`C1.3f3`), where synthetic bond discounting of unlisted debt is taught.

### Is Any Class Too Full or Too Thin?

- **C01 is at the upper density limit (35 facts, 47 questions)** because it covers both valuation foundations/IVS 2025 standards (`C1.1`) and the full Asset-Based/Cost Approach (`C1.2`). If recording length feels tight, split C01 cleanly into **C01A (Steps 1–4: Value Concepts, IVS 2025 & Three Roads)** and **C01B (Steps 5–8: Adjusted Book Value, Cost Trio, DRC & Liquidation)**.
- **C02 (17 facts, 34 questions)** and **C03 (17 facts, 18 questions)** are well-balanced, focused single classes with zero bloat.

### NUMBERS WE ADDED (For Continuity in C04–C20)

- **C01 (Kudla Foods Limited):** Book Total Assets = ₹40 cr (Factory & Machinery ₹24 cr, Working Capital/Current Assets ₹14 cr, Cash ₹2 cr per `story.md`); Current/Outside Liabilities = ₹8 cr; Long-Term Debt = ₹10 cr (per `story.md`); Book Equity = ₹22 cr (Share Capital ₹10 cr + Reserves ₹12 cr); Invested Capital = ₹32 cr (`22 + 10`); Fair-value uplift on Factory & Land = +₹6 cr; Surplus unused coastal plot = ₹4 cr; Unrecorded GST contingent liability = ₹2 cr; Roasting line modern equivalent = ₹15 cr (₹12 cr direct + ₹3 cr indirect) with ₹5 cr total obsolescence -> DRC ₹10 cr; Forced liquidation asset recovery = 70% of book (₹28 cr) with ₹2 cr winding-up costs; Illustrative WACC = 12% (carried into C03).
- **C02 (Malnad Provisions Limited & Kudla Foods):** Malnad Provisions = 2 cr listed shares at ₹80/share (MV Equity ₹160 cr), Listed Debentures FV ₹40 cr trading at 105% (MV ₹42 cr), Preference Shares MV ₹8 cr, Cash ₹10 cr (Firm Value ₹210 cr, EV ₹200 cr). Kudla Foods loan remaining maturity = 3 years, current market pre-tax borrowing rate = 12% (synthetic Debt MV ₹9.52 cr). Snack-sector peer median trading EV/EBITDA = `7x`; precedent M&A deal median EV/EBITDA = `8.5x`.
- **C03 (Kudla Foods Limited):** Explicit 3-year FCFF projections = Year 1 ₹7 cr, Year 2 ₹8 cr, Year 3 ₹9 cr; WACC = 12%; Perpetual growth rate `g` = 4%; Normalized stable-state next-year FCFF (for Capitalization of Earnings check) = ₹7.20 cr.
