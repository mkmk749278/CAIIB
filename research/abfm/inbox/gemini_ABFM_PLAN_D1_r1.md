# CAIIB ABFM — Module D Class Plans (`ABFM_PLAN_D1`, Part 1 of 2: D01 & D02)

## Input File Verification (Row Counts & Last IDs)

| File | Verified Rows | Last ID | Status |
| :---- | ----: | :---- | :---- |
| `D01_facts.csv` | 24 | `D1.11f6` | Confirmed |
| `D01_questions.csv` | 39 | `D7.12-3` | Confirmed |
| `D02_facts.csv` | 27 | `D1.12f9` | Confirmed |
| `D02_questions.csv` | 52 | `D1.12-5` | Confirmed |
| `D03_facts.csv` | 23 | `D1.7f7` | Confirmed (covered in Part 2) |
| `D03_questions.csv` | 53 | `D1.7-21` | Confirmed (covered in Part 2) |
| `D04_facts.csv` | 36 | `D1.10f7` | Confirmed (covered in Part 2) |
| `D04_questions.csv` | 33 | `D1.10-1` | Confirmed (covered in Part 2) |

---

# D01: Money between a loan and a share: hybrids and mezzanine finance (D1.1, D1.2, D1.11)

### 1. Goal & Opening

- **Goal:** Understand why companies raise **hybrid and mezzanine capital** between a straight loan and a straight share, how to test and classify each instrument, and how mezzanine returns and Indian regulatory rules work.
- **Opening:** Swathi from Mandovi Bank visits Thulir Dryers Private Limited in Coimbatore, where three-year-old dryers turn onions, chillies, and turmeric clean in one day instead of five. Sales are ₹6 crore, but the company shows a ₹0.50 crore loss with thin collateral, so a normal Mandovi Bank term loan fails credit norms; Yazhini refuses to sell straight equity cheaply out of her 10 lakh shares to raise ₹10 crore, and Kabir refuses any clause that hides ownership loss. Mr. Ponnappa listens and asks Swathi one question: *“When a firm cannot carry a pure loan and will not sell cheap shares, what money sits between the two?”* — introducing **hybrid and mezzanine finance**.

---

### 2. Steps

- **Step 1 — What makes money “hybrid,” and Damodaran’s 5-question test** *(asked often — slow + example)*

  - *Link:* Starting from Mr. Ponnappa’s question, we need a clear test to separate a loan from a share before naming products.
  - Hybrid securities combine **debt features** (fixed or periodic cash flows, priority over equity) with **equity features** (upside participation, perpetual or long tenure, loss absorption); Ind AS 32 splits compound instruments into liability and equity components. (`D1.1f1`)
  - **Damodaran’s 5-question debt-vs-equity test** (`D1.1f2`) — **Memory hook: C-T-F-P-M** (*“**C**ontractual **T**ax-deductible **F**ixed-life **P**riority, no **M**anagement control”*):
    1. **C**ontractual payments? (Debt: yes · Equity: residual)
    2. **T**ax-deductible payout? (Debt: yes · Equity & preference dividends: **no** in India)
    3. **F**ixed life/maturity? (Debt: yes · Equity: infinite)
    4. **P**riority in liquidation? (Debt: senior · Equity: last)
    5. **M**anagement/voting control? (Debt: none · Equity: voting rights)
  - *Recalled Qs:* `D1.1-8`, `D1.1-9`, `D1.2-6`


- **Step 2 — The hybrid shelf: core instruments between a loan and a share** *(asked often — slow + example)*

  - *Link:* With the 5-question test ready, we place every product Thulir could consider on one shelf from debt-like to equity-like.
  - Core categories (`D1.2f1`): preference shares, convertible debentures/bonds, share warrants, FCCBs, mezzanine debt, startup convertible notes, Basel III AT1/Tier 2 bonds, and REITs/InvITs. **FEMA NDI Rules 2019 (as updated 2026):** only *fully, compulsorily, and mandatorily* convertible instruments count as equity (FDI); optionally convertible ones are debt (ECB).
  - **Preference shares** (`D1.2f2`): fixed dividend + winding-up priority, no maturity default trigger, generally no voting; under **Companies Act 2013 s. 55(1)**, Indian companies **cannot** issue irredeemable preference shares. *(Full detail in D02.)*
  - **Convertible debentures — FCD, PCD, CCD, OCD** (`D1.2f3`): start as coupon-paying debt and convert wholly/partly into equity; issuing debentures with a conversion option requires a **Special Resolution** under **s. 71(1) proviso**. *(Full detail in D04.)*
  - **Share warrants** (`D1.2f4`): long-term call options issued directly by the company; exercising them creates **new shares** and brings **fresh cash** into the company. *(Full detail in D03.)*
  - **Mezzanine financing** (`D1.2f5`): subordinated (unsecured/second-lien) debt + equity kicker (warrants, conversion rights, or PIK interest).
  - **DPIIT startup convertible notes** (`D1.2f6`): min **₹25 lakh** single tranche, repayable/convertible within **up to 10 years** (old rule was 5 years); exempt from Deposit Rules 2014.
  - **Innovative hybrids** (`D1.2f7`): Basel III AT1 perpetual bonds (listed primary min lot **₹1 crore**, no maturity, call typically after 5 years with RBI nod), PIK toggle notes, convertible preferred stock, participating debentures.
  - *Recalled Qs:* `D1.2-1`, `D1.2-2`, `D1.2-9`, `D1.2-10`


- **Step 3 — What is NOT a hybrid: boundary traps** *(asked once — one clear line)*

  - *Link:* Knowing what sits *on* the shelf makes it easy to spot exam distractors that belong *off* the shelf.
  - **Floating Rate Note (FRN)** (`D1.2f8`): variable-rate debt whose coupon resets periodically against a market benchmark (RBI Repo, T-Bill, FBIL, SOFR) + spread, keeping interest-rate duration low (e.g., GOI FRSB 2020(T): 6-month reset at NSC + 35 bps). It is **not** an equity-linked hybrid.
  - **Mutual funds & ETFs** (`D1.2f9`): pooled investment vehicles set up as trusts — **not** hybrid corporate financing securities.
  - **Current mutual fund law** (`D1.2f10`): **SEBI (Mutual Funds) Regulations, 2026** (effective **1 April 2026**, amended up to 7 July 2026) repealed the 1996 Regulations under Reg 85(1). Trust structure (sponsor, trustee company, AMC, custodian) under Reg 2(1)(gg); daily NAV (Reg 43); open-ended exit load cap **3% of NAV** (Reg 44(4)); Base/Total Expense Ratio (Regs 66–67); **SIF** (Chapter IX, min **₹10 lakh** except accredited investors, Reg 49(1)); **MF Lite** for passive schemes (Chapter X). *(Existing pre-2026 IDFs continue under 1996 rules until wound up per Reg 85(2)(d).)*
  - *Recalled Qs:* `D1.1-7`, `D1.2-3`, `D1.2-4`, `D1.2-7`, `D1.2-8`, `D1.5-5`, `D1.12-2`


- **Step 4 — Why issuers and investors use hybrids: benefits vs risks** *(asked often — slow + example)*

  - *Link:* Before Yazhini and Kabir sign a term sheet, Mr. Ponnappa shows both sides of the table — what Thulir saves and what it gives away.
  - **Issuer advantages:** lower initial cash coupon outflow (`D1.1f3`, preserves cash flow — though true cost of capital is *not* lower because of the embedded option); **delayed equity / deferred dilution** (`D1.1f4`, avoids issuing shares at depressed prices — though Ind AS 33 includes dilutive convertibles/warrants in Diluted EPS immediately).
  - **Investor advantage:** asymmetric payoff — **fixed-income floor + equity upside** (`D1.1f5`, subject to credit risk; subordinated recovery is lower than senior debt).
  - **Issuer disadvantages** (`D1.1f6`): complex valuation, restrictive covenants, **overhang risk** (anticipated share supply caps share price near conversion price), and “hung” debt if shares never rise.
  - **Investor disadvantages** (`D1.1f7`): lower periodic yield than straight debt, call/forced-conversion risk, subordination in winding-up; Basel III AT1 coupons are non-cumulative, discretionary, and principal can be written down at **Point of Non-Viability (PONV)**.
  - *Recalled Qs:* `D1.1-1`, `D1.1-2`, `D1.1-3`, `D1.1-4`, `D1.1-5`, `D1.1-10`, `D1.1-12`, `D1.2-5`


- **Step 5 — Mezzanine financing: structure, return stack, use cases & maturity** *(asked often — slow + example)*

  - *Link:* For Thulir’s ₹10 crore ask, Swathi zooms into the single most-tested hybrid instrument in ABFM: **mezzanine financing**.
  - **Position in capital stack** (`D1.11f1`): subordinated debt (unsecured or second-lien) + equity kicker (warrants, conversion rights, or co-investment); **junior to senior bank debt, senior to preference and common equity**. Target IRR: **12%–20%+**.
  - **Three return parts** (`D1.11f2`): (1) **Cash coupon** (current pay), (2) **PIK interest** (Payment-in-Kind — added to principal, compounding the final bullet), (3) **Equity kicker** (warrants/conversion).
  - **Use cases** (`D1.11f3`): LBOs, MBOs, growth/expansion capex, recapitalisations, real estate/infrastructure where senior bank debt hits collateral/DSCR limits. **Not** suited to pre-revenue early-stage startups.
  - **Borrower advantages & maturity** (`D1.11f4`): less dilution than pure equity, tax-deductible interest, no first-charge asset pledge, **5–7 year defined tenure (often bullet repayment)** — exam trap says “<5 years” or “no tenure.” Intercreditor agreements add a **standstill period**.
  - *Recalled Qs:* `A1.1-3`, `D1.11-1`, `D1.11-2`, `D1.11-3`, `D1.11-4`, `D1.11-5`, `D1.11-6`, `D1.11-7`, `D1.11-8`, `D1.11-9`, `D1.11-10`, `D1.11-11`, `D1.11-12`, `D1.11-13`, `D1.11-14`


- **Step 6 — Mezzanine costs, traps & India’s regulatory channel** *(asked often — slow + example)*

  - *Link:* Kabir reads the fine print: how expensive is mezzanine really, and who legally lends it in India?
  - **Disadvantages** (`D1.11f5`): **most expensive form of debt** (though cheaper than pure equity), restrictive covenants, possible board observer seats, make-whole/call-protection prepayment penalties, and warrant dilution.
  - **Indian regulatory channel** (`D1.11f6`): **Category II AIFs** (Private Credit/Debt Funds) and **NBFCs** fill the gap because banks face strict statutory/RBI limits on capital market exposure and holding equity kickers. **RBI Investment in AIFs Directions 2025 (eff. 1 Jan 2026):** single bank/RE capped at **10%**, all REs collectively capped at **20%** of an AIF scheme’s corpus.
  - *Recalled Qs:* *(covered jointly under Step 5 mezzanine bundle)*


- **Step 7 — One-card check: Green Shoe Option (SEBI ICDR Reg 57)** *(asked once — one clear line)*

  - *Link:* One extra SEBI hybrid/IPO-linked rule appears inside D1.1’s syllabus card — note it cleanly in one card and move on.
  - **Green Shoe Option** (`D1.1f8`): optional post-listing price stabilisation mechanism under **SEBI (ICDR) Regulations, 2018 — Reg 57** (IPO; formerly Reg 45 of 2009). Lead manager (Stabilising Agent) may borrow and over-allot up to **15% of issue size** and buy shares in the market for up to **30 days** from trading permission; surplus cash goes to **SEBI IPEF**. It does **not** guarantee the listing price.
  - *Recalled Qs:* `D1.1-11` *(Note: `D7.12-3` is moved to D24 — see table note below.)*

---

### 3. Confusions

1. **Lower cash coupon vs lower true cost of capital** — *Test:* Mezzanine/convertibles look cheaper in Year 1 cash outflow, but adding PIK compounding + warrant/conversion upside makes true cost **higher** than senior debt (`D1.1f3`, `D1.11f5`).
2. **Preference dividend vs debt interest (Damodaran test)** — *Test:* Preference dividend is fixed, yet **not tax-deductible** in India, so it fails pure-debt classification (`D1.1f2`).
3. **FRN / Mutual Fund / ETF vs Hybrid security** — *Test:* If the instrument only resets interest against a benchmark (FRN) or pools investors’ money (MF/ETF) with no debt+equity blend, it is **not** a hybrid (`D1.2f8`, `D1.2f9`).
4. **Mezzanine maturity & ranking** — *Test:* Defined **5–7 year bullet** (never “no tenure” or “<5 years”); ranks **below** senior secured bank debt and **above** preference/common equity (`D1.11f1`, `D1.11f4`).
5. **OCD/OCPS vs CCD/CCPS under FEMA** — *Test:* Only *fully, compulsorily, mandatorily* convertible instruments count as **equity (FDI)**; *optional* convertibles are **debt (ECB)** (`D1.2f1`).

---

### 4. Mind map

- **Centre: Hybrids & Mezzanine**
  - **Debt-vs-Equity Test** → C-T-F-P-M 5 questions · Ind AS 32 split · Preference fails tax shield
  - **Core Shelf** → Preference shares (20y cap) · FCD/PCD/CCD/OCD · Share warrants · Startup note (₹25L, 10y) · AT1 perpetual (PONV)
  - **Not Hybrids** → FRN (variable debt) · Mutual funds (2026 Regs) · ETFs (pooled vehicles)
  - **Pros & Cons** → Lower cash coupon · Delayed equity · Floor + upside · Overhang risk · Subordination/call risk
  - **Mezzanine** → Subordinated + kicker · Cash + PIK + warrants · 5–7 yr bullet · Cat II AIF / NBFC · 10%/20% bank AIF cap
  - **Green Shoe (Reg 57)** → 15% over-allotment · 30 days stabilisation · Surplus to IPEF

---

### 5. Sums

**Thulir Dryers Term Sheet (Illustrative):** ₹10 cr (`1,000 lakh`) subordinated mezzanine loan at **14% cash coupon + 2% PIK + 1 lakh warrants** (exercise price **₹200/share**, existing **10 lakh shares**) for **5 years (bullet)**, compared against a **12% senior bank loan**.

- **Sum 1 — Year 1 cash, PIK, and comparison vs 12% bank loan**

  - *Question:* Find Year 1 cash coupon, PIK added, end-of-year principal, and extra total cost over a 12% bank loan.
  - *Pause.*
  - *Key presses (basic calculator):*
    - Cash: `10 × 14 % = 1.40` (₹1.40 cr)
    - PIK: `10 × 2 % = 0.20` (₹0.20 cr)
    - End balance: `10 + 0.20 = 10.20` (₹10.20 cr)
    - Total Yr 1 cost: `1.40 + 0.20 = 1.60` (₹1.60 cr) vs Bank `10 × 12 % = 1.20` → Extra: `1.60 − 1.20 = 0.40` (₹0.40 cr = ₹40 lakh)
  - *Meaning:* Cash outflow looks only ₹20 lakh above the bank loan (`1.40 − 1.20`), but total economic cost is ₹40 lakh higher because ₹20 lakh hides inside the growing principal.
  - *Check (second way):* `(14 + 2 − 12) % × 10 = 4 % × 10 = ₹0.40 cr`. Exact match.


- **Sum 2 — 5-year compounded PIK bullet repayment**

  - *Question:* If Thulir pays cash coupon each year on the growing balance and lets 2% PIK compound for 5 years, what is the Year 5 bullet principal?
  - *Pause.*
  - *Key presses (year by year):*
    - Yr 1: `10 × 1.02 = 10.20`
    - Yr 2: `10.20 × 1.02 = 10.404`
    - Yr 3: `10.404 × 1.02 = 10.61208`
    - Yr 4: `10.61208 × 1.02 = 10.824322`
    - Yr 5: `10.824322 × 1.02 = 11.040808` (₹11.04 cr)
    - Total PIK accrued: `11.040808 − 10 = ₹1.04 cr` (₹104.08 lakh)
  - *Meaning:* The silent 2% PIK adds **₹1.04 crore** to the final bullet cheque. *(Sum of annual cash coupons = ₹7.29 cr: 1.40 + 1.428 + 1.45656 + 1.485691 + 1.515405 = 7.285656 cr.)*
  - *Check (second way):* Compound factor `1.02 × 1.02 = 1.0404`; `1.0404 × 1.0404 = 1.08243216`; `1.08243216 × 1.02 = 1.10408080` × `10` = **₹11.040808 cr**. Exact match.


- **Sum 3 — Equity kicker (1 lakh warrants) dilution vs straight equity**

  - *Question:* Compare ownership dilution from **1 lakh warrants** vs issuing straight equity for ₹10 cr at ₹200/share; find warrant cash inflow and gross gain if shares hit ₹300 at exit.
  - *Pause.*
  - *Key presses:*
    - Warrant dilution: `1 ÷ (10 + 1) × 100 = 9.09%`
    - Straight equity shares: `1000 ÷ 200 = 5` lakh → dilution: `5 ÷ (10 + 5) × 100 = 33.33%`
    - Exercise proceeds to Thulir: `1 × 200 ÷ 100 = ₹2.00 cr`
    - Gross warrant gain at ₹300: `1 × (300 − 200) ÷ 100 = ₹1.00 cr`
  - *Meaning:* Mezzanine cuts dilution from **33.33% to 9.09%**, yet hands the lender **₹1.00 cr** of upside at ₹300/share.
  - *Check (second way):* Straight equity gives `1/3` (33.33%) ownership; warrants give `1/11` (9.09%), saving `24.24` percentage points of founder stake. Exact match.


- **Wrong-key watch:** Do **not** compute 5-year PIK as simple interest `10 × 2 % × 5 = ₹1.00 cr` — PIK **compounds** on the rising balance (`₹1.04 cr`), not just the starting ₹10 cr.

---

### 6. Case

**5-Mark Lawful Case — Brahmaputra Cold Chain Ltd (Guwahati, Assam)** Anirban (Finance Head) needs ₹12 crore to add solar cold rooms. Senior lenders are maxed out on first-charge collateral. Ritika (Category II AIF credit officer) offers a **6-year subordinated mezzanine loan** (13% cash + 2.5% PIK + detachable warrants), while an existing foreign strategic investor asks to buy **optionally convertible debentures (OCDs)** and asks whether Brahmaputra can instead issue **irredeemable preference shares**. The board also considers a **floating-rate bank note** tied to the RBI Repo Rate.

1. **Why does Ritika’s Category II AIF face RBI exposure caps when banks invest in it?** *(1 mark)* → Under RBI Investment in AIFs Directions 2025 (eff. 1 Jan 2026), a single bank/RE is capped at **10%** and all REs collectively at **20%** of an AIF scheme’s corpus.
2. **Can Brahmaputra issue irredeemable preference shares?** *(1 mark)* → **No.** Section 55(1) of the Companies Act, 2013 prohibits Indian companies from issuing irredeemable preference shares.
3. **Under FEMA NDI Rules 2019 (updated 2026), how are the foreign investor’s OCDs classified?** *(1 mark)* → **Debt (ECB)**, not FDI equity — only *fully, compulsorily, and mandatorily* convertible instruments qualify as equity.
4. **What shareholder resolution is required before issuing debentures with a conversion option?** *(1 mark)* → A **Special Resolution** in general meeting under **Section 71(1) proviso**, Companies Act, 2013.
5. **Is the Repo-linked floating-rate bank note a hybrid security?** *(1 mark)* → **No.** An FRN is variable-rate **debt** with periodic coupon resets and low duration, not an equity-linked hybrid.

**5 Past-Exam Style Questions (points not covered by the case above)**

1. **Damodaran’s 5-question test:** Why do preference shares fail to qualify as pure debt despite paying a fixed dividend? → *Answer:* Preference dividends are **not tax-deductible** in India, failing the tax-shield test (`D1.1f2`).
2. **Startup Convertible Note:** What is the minimum single-tranche size and maximum conversion window for a DPIIT-recognised startup convertible note? → *Answer:* **₹25 lakh** minimum single tranche; up to **10 years** (extended from old 5-year cap) (`D1.2f6`).
3. **Hybrid Disadvantages:** Which risk arises when the market anticipates future share supply from convertible instruments and caps the share price near the conversion price? → *Answer:* **Overhang risk** (`D1.1f6`).
4. **Green Shoe Option (SEBI ICDR Reg 57):** What are the maximum over-allotment percentage and stabilisation window, and where does surplus cash go? → *Answer:* Up to **15%** of issue size; up to **30 days** from trading permission; surplus goes to **SEBI IPEF** (`D1.1f8`).
5. **Mutual Funds Law (2026):** Which regulation governs Indian mutual funds as of December 2026, what is the open-ended exit load cap, and what is the minimum SIF investment? → *Answer:* **SEBI (Mutual Funds) Regulations, 2026** (eff. 1 April 2026, repealing 1996 Regs); exit load capped at **3% of NAV** (Reg 44(4)); **SIF** min **₹10 lakh** (Reg 49(1), except accredited investors) (`D1.2f10`).

---

### 7. Homework

Mr. Ponnappa asks: **if Yazhini wants capital that sits above ordinary equity with a fixed return—yet cannot trigger insolvency if Thulir skips a payout in a lean year—what instrument does Indian company law allow, how long can it last, and what happens if two years of payouts go unpaid?** *(Direct handoff to D02: Preference Shares.)*

---

### 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
D01,1,D1.1f1 D1.1f2,D1.1-8 D1.1-9 D1.2-6
D01,2,D1.2f1 D1.2f2 D1.2f3 D1.2f4 D1.2f5 D1.2f6 D1.2f7,D1.2-1 D1.2-2 D1.2-9 D1.2-10
D01,3,D1.2f8 D1.2f9 D1.2f10,D1.1-7 D1.2-3 D1.2-4 D1.2-7 D1.2-8 D1.5-5 D1.12-2
D01,4,D1.1f3 D1.1f4 D1.1f5 D1.1f6 D1.1f7,D1.1-1 D1.1-2 D1.1-3 D1.1-4 D1.1-5 D1.1-10 D1.1-12 D1.2-5
D01,5,D1.11f1 D1.11f2 D1.11f3 D1.11f4,A1.1-3 D1.11-1 D1.11-2 D1.11-3 D1.11-4 D1.11-5 D1.11-6 D1.11-7 D1.11-8 D1.11-9 D1.11-10 D1.11-11 D1.11-12 D1.11-13 D1.11-14
D01,6,D1.11f5 D1.11f6,
D01,7,D1.1f8,D1.1-11
D24,MOVE,,D7.12-3
```

- **CHECK note for `D7.12-3` (moved to D24):** Printed recalled answer *“Offer allowing investors to sell ownership before listing”* is **WRONG** — under SEBI (ICDR) Regulations, 2018 (Reg 57 IPO / Reg 153 FPO / Reg 279 SME), a Green Shoe Option is a post-listing price stabilisation tool (up to 15% over-allotment, 30 days, surplus to SEBI IPEF).

---

### 9. NUMBERS WE ADDED & Class Audit (D01)

- **NUMBERS WE ADDED (D01):**
  - Indicative pre-money valuation: **₹200/share** (₹20 cr equity on 10 lakh founder shares).
  - Illustrative mezzanine term sheet: **₹10 cr** subordinated loan at **14% cash coupon + 2% PIK + 1 lakh warrants** (strike ₹200/share, 5-year bullet) vs **12% straight senior bank loan**.
  - Illustrative exit check price: **₹300/share** (used solely to compute ₹1.00 cr warrant upside in Sum 3).
- **Class Audit (D01):**
  - *Needs anything taught later?* D01 intentionally previews preference shares (`D02`), share warrants (`D03`), and convertibles (`D04`) at shelf level; Green Shoe Option (`D7.12-3`) belongs in full under `D24` IPO/SPAC mechanics.
  - *Too full / too thin?* Well-paced across 7 steps — Step 5 carries 15 recalled questions because mezzanine is tested repeatedly on the exact same 3–4 core points, so one crisp story + three short sums handles all of them cleanly.

---

# D02: Preference shares, and the newer hybrids (D1.3, D1.12)

## 1. Goal & Opening

**Goal:** Master how preference shares work under the Companies Act 2013 and Ind AS 32, how to value them, how banks issue Basel III PNCPS as AT1 capital, and how newer hybrid instruments allocate risk and upside.

**Opening:** Thulir Dryers Private Limited (Coimbatore, 3 years old, sales ₹6 crore, loss ₹0.50 crore, 10 lakh founder shares) needs ₹10 crore to scale its camera-guided solar dryer. Swathi (Mandovi Bank) returns with the answers to Kabir's D01 question about "equity without giving up votes." Mr. Ponnappa opens with a question: "If an investor takes no normal voting rights and a fixed ₹10 per ₹100 share each year, what happens when Thulir cannot pay for two years?" Swathi checks the Companies Act 2013: **s. 43(b)** gives preference shares a fixed dividend and capital-repayment priority ahead of equity (behind all creditors); **s. 55** bars irredeemable shares and caps redemption at 20 years (30 years only for Schedule VI infrastructure projects); and **s. 47(2)** hands holders full voting rights on every resolution once dividends stay unpaid for 2 years or more. Then Swathi turns the table on her own bank: "Unlike Thulir, Mandovi Bank can issue perpetual preference shares—PNCPS—as Basel III AT1 capital, and founders worldwide also use newer hybrids like CoCos, reverse convertibles, iSAFE, and collared FRNs."

---

## 2. Steps

### Step 1: Preference share basics, types & accounting substance

*Link:* Builds directly on the Opening—before checking rules or price, separate the ordinary idea of "first in line, fixed payout" into its legal types and accounting reality.

- **Depth tag:** *asked often — slow + example* (`D1.1-6`, `D1.3-6`, `D1.3-9`, `D1.3-11`, `D1.3-12`, `D1.3-14`, `D1.3-15`, `D1.3-22`, `D1.3-27`, `D1.3-29`, `D1.3-33`, `D1.3-36`, `D1.3-46`).
- **Core points:**
  - **s. 43(b)** (`D1.3f1`): Preferential right to fixed dividend (amount or rate) + preferential capital repayment on winding-up (ahead of equity, behind secured and unsecured creditors). Dividend comes only from distributable profits—skipping it is *not* legal default or insolvency.
  - **Four pairs / default presumption** (`D1.3f5`): Cumulative vs Non-cumulative; Participating (extra share of surplus profits/assets) vs Non-participating; Convertible vs Non-convertible; Redeemable (only allowed form for Indian non-bank companies). Unless Articles say otherwise, presume **cumulative, non-participating, non-convertible**.
  - **Ind AS 32 substance vs form** (`D1.3f7`): Mandatorily redeemable preference shares with a fixed redemption date are a **financial liability** on the balance sheet, and their dividends are **finance cost**—not equity. Fixed-ratio **CCPS** (compulsorily convertible) are **equity**.
- **Memory hook:** *Default = **C-N-N** (Cumulative, Non-participating, Non-convertible); fixed date = debt on Ind AS 32 balance sheet.*

### Step 2: Issue & redemption rules (Section 55 & CRR)

*Link:* Now that we know Thulir's preference shares are redeemable, Kabir asks *how long* Thulir can keep the ₹10 crore and *where* the ₹10 crore comes from at maturity.

- **Depth tag:** *asked often — slow + example* (`D1.3-3`, `D1.3-8`, `D1.3-13`, `D1.3-19`, `D1.3-24`, `D1.3-32`, `D1.3-37`, `D1.3-40`, `D1.3-42`, `D1.3-44`).
- **Core points:**
  - **No irredeemable shares** (`D1.3f2`, `D1.3f10`): s. 55(1) bars any company limited by shares from issuing irredeemable preference shares.
  - **Tenure cap** (`D1.3f2`, `D1.3f10`): s. 55(2) sets max **20 years**. **Exception (Schedule VI infrastructure projects):** >20 years up to **30 years**, redeeming at least **10% annually from the 21st year onwards** at the holders' option.
  - **Redemption sources & CRR** (`D1.3f3`, `D1.3f12`): Only **fully paid-up** shares can be redeemed, and ONLY from (a) **distributable profits** (transfer nominal amount redeemed to **Capital Redemption Reserve, CRR**—usable *only* for fully paid bonus shares) or (b) proceeds of a **fresh issue of shares** made for redemption. Never put securities premium or the fresh-issue portion into CRR.
- **Memory hook:** *s. **55** = **20 / 30** (normal 20 yrs; infra 30 yrs, 10% from yr 21); **CRR** = profits replaced, bonus only.*

### Step 3: Voting rights & the 2-year trigger (Section 47(2))

*Link:* Redemption takes 10 years—so Yazhini asks whether she stays safe in the boardroom if Thulir's ₹0.50 crore loss delays dividends.

- **Depth tag:** *asked often — slow + example* (`D1.3-2`, `D1.3-5`, `D1.3-10`, `D1.3-17`, `D1.3-21`, `D1.3-39`, `D1.3-47`).
- **Core points:**
  - **Restricted vote normally** (`D1.3f4`): Preference holders vote only on resolutions directly affecting their rights, winding-up, or repayment/reduction of capital.
  - **2-year trigger** (`D1.3f4`): If dividend remains unpaid for **2 years or more**, preference holders gain voting rights on **all resolutions**—applies to **both** cumulative and non-cumulative preference shares.
  - **Poll weight** (`D1.3f13`): On a poll, their voting proportion matches their share of **total paid-up capital (equity + preference)**.
- **Memory hook:** *No pay for **2** → vote on **all** (s. **47(2)**, both cum & non-cum).*

### Step 4: Neighbouring Companies Act sections (s. 45, s. 62, s. 42)

*Link:* Three section numbers sit beside s. 43, s. 47, and s. 55 in exam recalls—Kabir checks them once so he does not mix up paperwork when Thulir issues shares.

- **Depth tag:** *asked once — one clear line* (`D1.3-16`, `D1.3-34`; plus `D1.3-35` flagged `CHECK` below).
- **Core points:**
  - **s. 45 — Distinctive numbering** (`D1.3f11`): Every share needs a distinctive number, **except** demat shares held by a beneficial owner in a depository (NSDL/CDSL).
  - **s. 62 — Further issue of share capital** (`D1.3f17`): Rights issue to existing equity holders (Rule 12A w.e.f. 01 Apr 2021 cut minimum offer period from 15 to **7 days**, max 30 days), ESOPs by special resolution, and preferential allotment by special resolution + registered valuer report.
  - **s. 42 — Private placement** (`D1.3f18`): Offer to identified persons (max 50, or **200 per FY per kind of security**, excluding QIBs & ESOPs), via **Form PAS-4**, allotment within **60 days**, **Form PAS-3** within **15 days**; cash subscription barred.
- **Memory hook:** ***42** = Private (200/PAS-4), **45** = Numbering (demat exempt), **62** = Rights/ESOP/Pref (7–30 days).*

### Step 5: Valuing perpetual & redeemable preference shares

*Link:* Knowing the rights, Kabir now asks what an investor should actually pay today for one ₹100 share on Thulir's illustrative 10% term sheet when investors demand `r_p = 12%`.

- **Depth tag:** *asked often — slow + example* (`D1.3-28`, `D1.3-43`).
- **Core points:**
  - **Perpetual** (`D1.3f6`): \$P_0 = D_p / r_p\$ (never use Gordon Growth \$r_p - g\$, because fixed dividend means \$g = 0\$). Note: Indian non-bank companies cannot issue irredeemable shares (s. 55(1)), so exam questions using perpetuity are theoretical or bank PNCPS.
  - **Redeemable** (`D1.3f6`): Finite-life bond formula: \$P_0 = \sum_{t=1}^{n} \frac{D_p}{(1+r_p)^t} + \frac{R}{(1+r_p)^n}\$.
  - On Thulir's ₹10 cr term sheet (10 lakh shares, FV ₹100, 10% = ₹10/yr, 10-yr redemption at par ₹100, `r_p = 12%`), the share prices at **₹88.70** (total ₹8.87 cr)—below par because `r_p (12%) > coupon (10%)`.
- **Memory hook:** *Fixed dividend = **\$g = 0\$**; discount higher than coupon → price below par.*

### Step 6: Bank PNCPS under RBI Basel III (AT1 capital)

*Link:* Swathi compares Thulir's 10-year constraint with Mandovi Bank's own rulebook—RBI lets banks issue **Perpetual Non-Cumulative Preference Shares (PNCPS)** as Additional Tier 1 capital.

- **Depth tag:** *asked often — slow + example* (`D1.3-1`, `D1.3-4`, `D1.3-7`, `D1.3-18`, `D1.3-20`, `D1.3-23`, `D1.3-25`, `D1.3-26`, `D1.3-38`, `D1.3-41`, `D1.3-45`; plus `D1.3-31` flagged `CHECK` below).
- **Core points:**
  - **Key terms** (`D1.3f8`, `D1.3f15`, `D1.3f16`): Indian banks, **INR only**, perpetual (no maturity), **no step-ups** or incentives to redeem; **no put option**—only **issuer call option after min 5 years** with prior **RBI (DoR)** approval. Dividend may be fixed or floating (market-determined rupee benchmark); bank has **full discretion** to cancel at any time (non-cumulative, no dividend pushers, non-payment is not default).
  - **Capital limits** (`D1.3f14`): Within minimum Tier 1 of **7% of RWAs**, **PNCPS + PDI** in AT1 capital **≤ 1.5% of RWAs**. Once min Tier 1 is met, extra counts in total Tier 1 reported, and excess may count in **Tier 2** if Tier 2 **< 2% of RWAs** (within min **9% CRAR**).
  - **Foreign investor caps** (`D1.3f9`): **FII** aggregate **49%** (individual **10%**); **NRI** aggregate **24%** (individual **5%**).
- **Memory hook:** ***5-yr call, 1.5% RWA, 49/10 FII, 24/5 NRI** (2% is Tier 2, NOT AT1!).*

### Step 7: Newer & innovative hybrid instruments (D1.12)

*Link:* Beyond plain preference shares and bank PNCPS, Mr. Ponnappa sketches the newer hybrids founders and banks use when investors demand equity upside, downside buffers, or rate bands.

- **Depth tag:** *asked once — one clear line* (`D1.4-11`, `D1.12-1`, `D1.12-3`, `D1.12-4`, `D1.12-5`).
- **Core points:**
  - **AT1 Perpetual Bonds & CoCos** (`D1.12f1`, `D1.12f4`): Loss-absorbing bank debt with discretionary non-cumulative coupons, no step-up, ~5-yr call; **CoCos** convert/write down at capital trigger (e.g., CET1 < 5.125% or 6.125%) or **PONV** (Yes Bank 2020 AT1 write-down).
  - **Mandatory Convertibles (MCS / PERCS / DECS)** (`D1.12f2`): Auto-convert to equity at maturity with capped/tiered upside for higher interim coupon; higher equity credit, full downside equity risk.
  - **Reverse Convertible Bonds** (`D1.12f3`): **Issuer** chooses cash or fixed shares at maturity (= bond + short put sold by investor) → **above-market coupon**.
  - **SAFE & iSAFE** (`D1.12f5`): Right to future equity at next priced round (valuation cap and/or discount, no interest/maturity). In India, **iSAFE** is structured as **CCPS** to comply with Companies Act 2013 & FEMA.
  - **Other hybrids** (`D1.12f6`, `D1.12f7`, `D1.12f8`): **Tracking stocks** (divisional returns, no spin-off); **participating debentures** (base interest + profit share); **exchangeable bonds** (third-party company's shares); **toggle/PIK notes**; **dual-currency convertibles** (coupon in one currency, principal/conversion in another); **Sustainability-Linked Bonds (SLBs)** (coupon steps up/down on ESG KPIs—unlike Green Bonds' use-of-proceeds).
  - **Collared FRN** (`D1.12f9`): Floating rate note with **both** minimum **floor** (e.g., 7%, protects investor) and maximum **cap** (e.g., 11%, protects issuer). Legacy textbooks cite LIBOR; current markets use **SOFR / MIBOR / FBIL**.
- **Memory hook:** *Normal conv = **investor call** (low coupon); Reverse conv = **issuer put** (high coupon); Collar = **Floor + Cap**.*

---

## 3. Confusions

1. **AT1 cap: 1.5% of RWAs vs 2% of RWAs (or 1.5% of Tier 1)** — *Test:* Check the denominator and tier: **1.5% of RWAs** is the PNCPS+PDI AT1 cap inside 7% Tier 1; **2% of RWAs** is the Tier 2 cap inside 9% CRAR.
2. **Normal convertible vs Reverse convertible vs Exchangeable bond** — *Test:* Who holds the option and whose shares? Normal = **investor** call on **issuer** shares (lower coupon); Reverse = **issuer** put on **issuer** shares (higher coupon); Exchangeable = converts into **third-party** company's shares.
3. **Section 42 vs Section 55 vs Section 62** — *Test:* **42** = private placement (max 200/FY, PAS-4/PAS-3); **55** = preference share issue & redemption (20/30 yrs, CRR); **62** = further issue (rights 7–30 days, ESOP, preferential allotment).
4. **Green Bonds vs Sustainability-Linked Bonds (SLBs)** — *Test:* Green = *where money is spent* (use of proceeds); SLB = *coupon tied to ESG KPI targets*.
5. **Companies Act form vs Ind AS 32 substance (and Voting trigger 1/2/3 yrs)** — *Test:* Mandatorily redeemable preference share = share capital in law, **financial liability** in Ind AS 32; **s. 47(2)** voting trigger is **2 years** (never 1 or 3), for both cumulative and non-cumulative.

---

## 4. Mind map

- **Preference Shares & Hybrids**
  - **Companies Act**
    - s. 43(b) fixed priority
    - s. 45 demat exempt
    - s. 47(2) 2-yr vote
    - s. 55 20/30-yr cap
    - s. 55 CRR bonus-only
    - s. 62 rights 7-30d
    - s. 42 private 200
  - **Types & Accounting**
    - Default: cum non-part non-conv
    - Redeemable = Ind AS liability
    - CCPS = equity
  - **Valuation**
    - Perpetual: D / r
    - Redeemable: PV div + R
    - Fixed dividend: g = 0
  - **Bank PNCPS (AT1)**
    - INR only, perpetual
    - 5-yr issuer call
    - 1.5% RWAs cap
    - FII 49% / 10%
    - NRI 24% / 5%
  - **Newer Hybrids**
    - AT1 & CoCos (PONV)
    - MCS / PERCS / DECS
    - Reverse conv (high coupon)
    - iSAFE = Indian CCPS
    - Tracking, Exchangeable, Dual-ccy
    - SLB (KPI coupon)
    - Collared FRN (floor+cap)

---

## 5. Sums (basic calculator: `+ − × ÷ % √`)

### Sum A — Perpetual preference share (PYQ `D1.3-43`)

*Question:* Non-convertible irredeemable preference share pays ₹12/yr indefinitely; `r_p = 10%`. Find theoretical value. *(Pause.)*

- **Key presses:** `12 ÷ 0.10 =` → **₹120.00**
- **Meaning:** Investor pays ₹120 today so ₹12/yr earns 10% forever. *(Note: Indian non-banks cannot issue irredeemable shares u/s 55(1).)*
- **Check:** `120 × 10 % =` → `12` ✓

### Sum B — Thulir illustrative 10% Redeemable Preference Share (`FV ₹100`, `n = 10`, `R = ₹100`, `r_p = 12%`)

*Question:* Find fair value of 1 share and the 10-lakh-share issue (₹10 cr face value). *(Pause.)*

- **Key presses (factor method):**
  1. Compound factor \$(1.12)^{10}\$: `1.12 × 1.12 = = = = = = = = =` (9 `=` presses after `× 1.12`) → `3.105848`
  2. Discount factor \$DF_{10}\$: `1 ÷ 3.105848 =` → `0.321973`
  3. PV of redemption: `100 × 0.321973 =` → **₹32.20** (`32.1973`)
  4. PVAF: `1 − 0.321973 = ÷ 0.12 =` → `5.650223`
  5. PV of dividends: `10 × 5.650223 =` → **₹56.50** (`56.5022`)
  6. Total \$P_0\$: `56.5022 + 32.1973 =` → **₹88.70** (`88.6996`). Issue value = `10 lakh × 88.6996 =` **₹8.87 cr**.
- **Meaning:** Because required return (12%) beats coupon (10%), investors pay ₹11.30 below par per share.
- **Check (shortcut spread):** Coupon shortfall = `₹2/yr`. PV of shortfall = `2 × 5.650223 = 11.3004`. `100 − 11.3004 =` **₹88.70** ✓

### Sum C — Past question `D1.3-28` (8% RPS, 10% premium, 3 yrs)

*Recalled-key note:* Question prompt omits FV and `r_p`; recalled answer assumes **FV = ₹100** (`D = ₹8`, `R = ₹110`) and **`r_p = 10%`**. *Question:* Find PV of 8% RPS redeemed at 10% premium after 3 years at `r_p = 10%`. *(Pause.)*

- **Key presses (year-by-year):**
  - Yr 1: `8 ÷ 1.1 =` → `7.2727`
  - Yr 2: `8 ÷ 1.1 ÷ 1.1 =` → `6.6116`
  - Yr 3: `118 ÷ 1.1 ÷ 1.1 ÷ 1.1 =` → `88.6551`
  - Sum: `7.2727 + 6.6116 + 88.6551 =` **₹102.54** (`102.5394`)
- **Meaning:** Redemption at ₹110 pulls price above par even though coupon (8%) is below `r_p` (10%).
- **Check (annuity method):** `1.1 × 1.1 × 1.1 = 1.331`; `1 ÷ 1.331 = 0.751315`; `1 − 0.751315 = ÷ 0.1 = 2.486852`. `8 × 2.486852 + 110 × 0.751315 = 19.8948 + 82.6446 =` **₹102.54** ✓

### Sum D — Mandovi Bank Basel III PNCPS (`RWAs = ₹10,000 cr`)

*Question:* Compute AT1 PNCPS+PDI cap, min Tier 1, Tier 2 cap, min CRAR, and FII/NRI limits on a ₹150 cr PNCPS issue. *(Pause.)*

- **Key presses:**
  - Min Tier 1 (7%): `10000 × 7 % =` **₹700 cr**
  - AT1 cap (1.5%): `10000 × 1.5 % =` **₹150 cr**
  - Tier 2 cap (2%): `10000 × 2 % =` **₹200 cr**; Min CRAR (9%): `10000 × 9 % =` **₹900 cr**
  - FII aggregate (49%): `150 × 49 % =` **₹73.50 cr**; single FII (10%): `150 × 10 % =` **₹15.00 cr**
  - NRI aggregate (24%): `150 × 24 % =` **₹36.00 cr**; single NRI (5%): `150 × 5 % =` **₹7.50 cr**
- **Meaning:** On ₹10,000 cr RWAs, Mandovi can pack at most ₹150 cr of PNCPS+PDI into its 7% minimum Tier 1; any excess only helps Tier 2 if Tier 2 is below ₹200 cr.
- **Check:** `700 + 200 = 900 cr` (= 9% CRAR) ✓; `73.50 ÷ 150 = 49%` ✓; `36.00 ÷ 150 = 24%` ✓.

---

## 6. Case Study (5 marks) + 5 Past-Exam Style Questions

### Case: Tungabhadra Infra & Logistics Ltd (Hubballi, Karnataka)

**Tungabhadra Infra & Logistics Ltd** builds cold-chain corridors and highway logistics parks eligible as an **infrastructure project under Schedule VI** of the Companies Act 2013. CFO **Shankar** proposes issuing **₹50 crore of 9% Non-Cumulative Redeemable Preference Shares** (FV ₹100, fully paid) with a **30-year tenure**, redeeming ₹5 crore (10%) each year from Year 21 to Year 30 at holders' option. Bank analyst **Nandini** notes the company skipped dividends for **2 consecutive years** on an older preference issue, and Shankar plans to redeem part of that older issue out of **Securities Premium Account** while recording the 30-year issue as **equity** under Ind AS 32.

1. *(1 mark)* Is the 30-year tenure lawful? State the statutory rule and minimum redemption schedule.
   - **Ans:** **Yes.** Under **s. 55(2) proviso**, Schedule VI infrastructure projects are the sole exception to the 20-year cap and may issue preference shares for >20 years up to **30 years**, redeeming at least **10% annually from the 21st year onwards** at holders' option (here ₹5 cr/yr × 10 yrs = ₹50 cr).
2. *(1 mark)* Can Shankar redeem the nominal value of the older issue out of Securities Premium Account?
   - **Ans:** **No.** Under **s. 55(2)**, only **fully paid-up** shares may be redeemed, and only out of **distributable profits** (creating **CRR**) or proceeds of a **fresh issue of shares**.
3. *(1 mark)* What happens to voting rights on the older non-cumulative issue after 2 consecutive years of unpaid dividends?
   - **Ans:** Under **s. 47(2)**, holders gain voting rights on **all resolutions** (proportioned to total paid-up capital, equity + preference). This applies to **both cumulative and non-cumulative** shares.
4. *(1 mark)* How must the mandatorily redeemable 30-year issue be classified under Ind AS 32?
   - **Ans:** **Financial liability** (not equity), with dividends booked as **finance cost**, because of the fixed mandatory redemption obligation.
5. *(1 mark)* Is a non-payment of the 9% preference dividend a legal default triggering insolvency?
   - **Ans:** **No.** Preference dividend is payable only out of distributable profits (`s. 43(b)`).

### 5 Past-Exam Style Questions (points not touched by the case)

1. **Q:** Under Companies Act 2013 **s. 45**, which shares are exempt from distinctive numbering?
   - **A:** Shares held by a beneficial owner in **dematerialized form** in the records of a depository (NSDL/CDSL).
2. **Q:** What is the maximum number of identified persons per financial year for a private placement under **s. 42** (and its forms/deadlines)?
   - **A:** **200 persons** per FY per kind of security (Rule 14(2), excluding QIBs and ESOP employees), via **Form PAS-4**, allotment in **60 days**, **Form PAS-3** in **15 days**; no cash subscription.
3. **Q:** What minimum offer period applies to a rights issue under **s. 62** (Rule 12A)?
   - **A:** **7 days** (reduced from 15 days w.e.f. 01 Apr 2021; max 30 days unchanged).
4. **Q:** Why does a **Reverse Convertible Bond** pay an *above-market* coupon while a **Collared FRN** sets both a floor and a cap?
   - **A:** In a reverse convertible, the investor sells a **put option** to the issuer (issuer can repay in cash or fixed shares). A **collared FRN** adds a **floor** (protects investor) and a **cap** (protects issuer) around a floating benchmark (e.g., SOFR/MIBOR/FBIL).
5. **Q:** How does an **iSAFE** in India comply with the Companies Act 2013 and FEMA?
   - **A:** It is legally structured as **Compulsorily Convertible Preference Shares (CCPS)**—granting equity on a future priced round with a valuation cap/discount, rather than a US-style contractual SAFE.

---

## 7. Homework (handoff to D03)

Kabir folds Thulir's preference term sheet and asks: *"Even with 10 years, preference shares still need distributable profits for dividend and redemption—what if Thulir raises a lower-coupon debenture sweetened with a separate **right to buy new shares later** that brings fresh cash into the company when exercised?"* Bring that question to **D03** (share warrants).

---

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
D02,1,D1.3f1 D1.3f5 D1.3f7,D1.1-6 D1.3-6 D1.3-9 D1.3-11 D1.3-12 D1.3-14 D1.3-15 D1.3-22 D1.3-27 D1.3-29 D1.3-33 D1.3-36 D1.3-46
D02,2,D1.3f2 D1.3f3 D1.3f10 D1.3f12,D1.3-3 D1.3-8 D1.3-13 D1.3-19 D1.3-24 D1.3-32 D1.3-37 D1.3-40 D1.3-42 D1.3-44
D02,3,D1.3f4 D1.3f13,D1.3-2 D1.3-5 D1.3-10 D1.3-17 D1.3-21 D1.3-39 D1.3-47
D02,4,D1.3f11 D1.3f17 D1.3f18,D1.3-16 D1.3-34
D02,5,D1.3f6,D1.3-28 D1.3-43
D02,6,D1.3f8 D1.3f9 D1.3f14 D1.3f15 D1.3f16,D1.3-1 D1.3-4 D1.3-7 D1.3-18 D1.3-20 D1.3-23 D1.3-25 D1.3-26 D1.3-38 D1.3-41 D1.3-45
D02,7,D1.12f1 D1.12f2 D1.12f3 D1.12f4 D1.12f5 D1.12f6 D1.12f7 D1.12f8 D1.12f9,D1.4-11 D1.12-1 D1.12-3 D1.12-4 D1.12-5
D02,CHECK,,D1.3-31 D1.3-35
```

- **CHECK notes:**
  - `D1.3-31`: Printed answer says "1.5% of Tier 1 capital"; correct RBI Basel III cap is **1.5% of RWAs** (for PNCPS + PDI within min 7% Tier 1).
  - `D1.3-35`: Printed answer says "Issue of fresh shares"; Companies Act 2013 **s. 42** governs **Private Placement** (Form PAS-4 / PAS-3, max 200/FY).

---

## 9. NUMBERS WE ADDED & Class Audit (D02)

**NUMBERS WE ADDED (for D02):**

- **Thulir illustrative Preference Share term sheet:** ₹10 cr of 10% Redeemable Preference Shares, FV ₹100 (10 lakh shares), 10-yr redemption at par, required return `r_p = 12%` → fair value ₹88.70/share (₹8.87 cr total).
- **Mandovi Bank Basel III PNCPS illustration:** RWAs ₹10,000 cr → min Tier 1 (7%) ₹700 cr, AT1 cap (1.5%) ₹150 cr, Tier 2 cap (2%) ₹200 cr, min CRAR (9%) ₹900 cr; on ₹150 cr PNCPS: FII ₹73.50 cr / ₹15.00 cr, NRI ₹36.00 cr / ₹7.50 cr.
- **Tungabhadra Infra & Logistics Ltd (Case Study):** ₹50 cr, 9% non-cum RPS, 30-yr Schedule VI infra tenure, ₹5 cr/yr (10%) redemption in Years 21–30.
- **PYQ `D1.3-28` assumed inputs (omitted in recalled stem):** FV = ₹100, `r_p = 10%`.

**Class Audit (D02):**

- **Needs anything taught later?** Yes—convertibles/warrants cash-inflow comparison is handed off to **D03**, and deeper Basel III Tier 1/Tier 2 capital mechanics pair with Module B/C bank-capital reading. All statutory sections (`s. 42, 43, 45, 47, 55, 62`) are self-contained inside D02.
- **Too full or too thin?** Slightly **full** (27 facts, 52 questions across statutory law + valuation + bank AT1 + 9 newer hybrids), balanced by keeping Step 4 (`s. 45/62/42`) and Step 7 (newer hybrids) tight at one clear line per concept.
