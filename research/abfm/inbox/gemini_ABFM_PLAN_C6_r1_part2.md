# ABFM_PLAN_C6 r1 — Part 2 of 2 (Classes C19 and C20 + Pack Review)

## Input File Verification (Full Pack C17 to C20)

- `C17_facts.csv`: **24 rows**, last id `C5.13f8` (matches expected 24 / `C5.13f8`).
- `C17_questions.csv`: **2 rows**, last id `C5.13-1` (matches expected 2 / `C5.13-1`).
- `C18_facts.csv`: **22 rows**, last id `C5.14f8` (matches expected 22 / `C5.14f8`).
- `C18_questions.csv`: **25 rows**, last id `C5.14-11` (matches expected 25 / `C5.14-11`).
- `C19_facts.csv`: **39 rows**, last id `C6.4f8` (matches expected 39 / `C6.4f8`).
- `C19_questions.csv`: **40 rows**, last id `C6.4-19` (matches expected 40 / `C6.4-19`).
- `C20_facts.csv`: **29 rows**, last id `C6.7f10` (matches expected 29 / `C6.7f10`).
- `C20_questions.csv`: **20 rows**, last id `C6.7-1` (matches expected 20 / `C6.7-1`).

*(This file is Part 2 of 2 and covers **C19**, **C20**, and the end-of-pack review. Part 1 (`from_gemini_ABFM_PLAN_C6_r1_part1.md`) covers **C17** and **C18**.)*

---

# Class C19: At the table: negotiation, payment, law and tax

**Syllabus sub-topics:** `C6.1`, `C6.2`, `C6.3`, `C6.4`

## 1. Goal & Opening

- **Goal:** Negotiate deal structure and payment terms, clear India's overlapping M&A regulators (NCLT, SEBI, CCI, FEMA, RBI), and apply Income-tax Act, 2025 rules on tax-neutral amalgamation and loss carry-forward.
- **Opening (Module C story — answers C18 homework):** Rohini Shenoy and Nazeer finally sit across the conference table in Mangaluru with Padmini and Akash. Answering C18's homework, Padmini puts both sides' cards face up: *"Rohini wants a **share sale**—one level of tax on her gain, clean transfer of Kudla Foods' licences. Nazeer wants an **asset sale**—he steps up the tax cost of the roasting plant for higher depreciation and leaves any hidden claims behind inside Kudla."* That tension is the heart of M&A negotiation. Before a rupee changes hands, they must agree on price protections, payment mix, India's legal approvals, and the tax rules of the Income-tax Act, 2025.

## 2. Steps (8 Steps)

*(Note: C19 has 39 facts—36 after moving the 3 Ind AS 103 facts `C6.3f5`, `C6.3f6`, `C6.3f7` to C20—and 40 past questions. Recommended split if divided into two classes: **C19A = Steps 1–4** [Negotiation, Payment & Indian Law] and **C19B = Steps 5–8** [Income-tax Act 2025: Tax Neutrality, Cost Carryover & Loss Carry-Forward].)*

### Step 1 — Opening the Table: Investment Bankers, NDA, LOI, and ZOPA

- **Link from opening:** Before Rohini shares Kudla Foods' customer list or Nazeer names an offer, who manages the process and what documents open the room?
- **Depth:** **Asked often (`C5.6-2`, `C6.1-1` ×2)** — teach the banker's role clearly (plus the exam's favorite "NOT a role" trap) and the negotiation sequence as a story.
- **Teaching flow:**
  - Memory hook for opening sequence: **"Banker -> Secret -> Sketch -> Zone"** (Investment Banker -> NDA -> Non-binding LOI -> ZOPA).
  - Cover `C6.1f1`, `C6.1f8`: **Investment bankers** advise buy-side and sell-side on buyer/target search, valuation & fairness opinions, deal structuring, arranging financing, regulatory filings, and takeover defences—they do **NOT manage day-to-day operations** of the merged firm (`C5.6-2`).
  - Cover `C6.1f2`: **NDA** (confidentiality) followed by a **non-binding Letter of Intent (LOI) / Term Sheet** setting indicative valuation, deal structure, exclusivity (*no-shop*), and due diligence timeline. Key trap: price in an LOI is non-binding, but confidentiality, exclusivity, and governing-law clauses are usually binding.
  - Cover `C6.1f3`: **Zone of Possible Agreement (ZOPA)** lies between seller's reservation price (stand-alone value or best rival bid) and buyer's ceiling price (stand-alone value + PV of synergy). Synergy is NOT split 50:50 automatically—in competitive bids, target shareholders capture most of it.
  - **When this road leads you wrong:** Skipping legal/financial due diligence before signing a binding agreement, or treating an LOI's indicative price as legally locked.

### Step 2 — Protecting the Price & Allocating Risk: Deal Protections, R&W, Locked-Box, Earn-Outs & Share vs. Asset Sale

- **Link from Step 1:** Once Rohini and Nazeer agree on a ZOPA, Akash asks two banker questions: what if a hidden tax dispute or factory-closure notice surfaces after signing, and how do we settle the Share Sale vs. Asset Sale pull?
- **Depth:** **Asked often (`C6.1-2`, `C6.1-3`, `C6.1-4`) + worked numerical (`C6.1f10`)** — teach slowly with **Sum 1** on Share Sale vs. Asset Sale.
- **Teaching flow:**
  - Cover `C6.1f4`: **Deal protection clauses** — break-up (termination) fees, **no-shop** (target cannot solicit rival bids) vs. **window-shop / go-shop** (short window to solicit higher bids), matching rights, and **Material Adverse Change (MAC)** clause (lets buyer walk away on a severe target-specific shock before closing).
  - Cover `C6.1f5`, `C6.1f6`, `C6.1f7`:
    - **Representations, Warranties & Indemnities (R&W):** allocate unknown pre-closing risks (tax disputes, environmental/plant-closure notices, title defects—directly answering Bhaskar–Navneet `C6.1-3`, `C6.1-4`), backed by escrow holdback or W&I insurance (capped at e.g. 10%–25%, with basket & survival period; disclosed items in Disclosure Letter carve out seller indemnity).
    - **Price adjustment:** **Closing Accounts** (adjusts final price for actual closing cash/debt/working capital; risk passes at closing; favors buyer) vs. **Locked-Box** (fixed price on historical audited accounts + no-leakage covenant; risk passes at historical date; favors seller/PE exits).
    - **Earn-out:** bridges valuation gaps via post-closing revenue/EBITDA/regulatory milestones; under **Ind AS 103**, recognized at **acquisition-date fair value** as part of purchase consideration (NOT ignored until paid!).
  - Cover `C6.1f9`, `C6.1f10`: **Stock Sale vs. Asset Sale** (slump sale under IT Act 2025 s. 77 / old s. 50B). Run **Sum 1 (Share Sale vs. Asset Sale tax & step-up PV)** on Kudla Foods' numbers.
  - **When this road leads you wrong:** Giving a share-sale buyer a stepped-up depreciation base (the company's tax books do NOT change when shares change hands), or assuming R&W replaces due diligence.

### Step 3 — How to Pay: Cash, Shares, Hybrid Mix, and Collars

- **Link from Step 2:** Nazeer now asks how to settle the price: all cash from Mandovi Bank, all Malnad shares, or a mix of both?
- **Depth:** **Asked often (`C6.2-4`, `C6.2-5`, `C6.2-7`, `C6.4-12`)** — teach with clear seller/buyer tax and risk trade-offs.
- **Teaching flow:**
  - Padmini's sentence: *"All cash gives Rohini certainty but triggers capital gains tax today; all shares defer tax and share upside; a part-cash, part-share mix balances liquidity with tax-deferred upside."*
  - Cover `C6.2f2`: Payment modes = all-cash, all-stock (share swap), debt/loan notes, or **mixed (part cash + part equity + earn-out)**. Mixed cash + equity is the classic balanced choice for target shareholders seeking both liquidity and tax-deferred participation (`C6.2-4`, `C6.2-5`, `C6.2-7`). Under **s. 234 Companies Act 2013**, cross-border merger consideration can be cash, Depository Receipts, or both.
  - Cover `C6.2f3`: **Stock-for-stock collars** protect against acquirer share-price swings between signing and closing:
    - **Fixed-exchange-ratio:** share count is fixed -> **target bears** acquirer price risk.
    - **Fixed-value offer/collar:** rupee value is fixed within a band by varying share count -> **acquirer bears** price risk.
  - **When this road leads you wrong:** Ignoring tax deferral (sellers often accept a lower headline price in a tax-free share swap than in taxable cash) or reversing who bears share-price risk in fixed-ratio vs. fixed-value collars.

### Step 4 — India's M&A Legal & Regulatory Map (Companies Act, SEBI, CCI 2024, FEMA, Sectoral)

- **Link from Step 3:** Before Nazeer and Rohini can sign, Malnad is a listed company—which Indian regulators must say yes, and in what order?
- **Depth:** **Asked very often (`C5.7-23`, `C6.2-1` ×2, `C6.2-2`, `C6.2-3`, `C6.2-6`, `C6.2-8`, `C6.2-9`, `C6.2-10`, `C6.3-7`)** — teach slowly as a 5-gate approval story with **2024 CCI numbers**.
- **Teaching flow:**
  - Memory hook for the 5 Indian M&A gates: **"SEBI First, CCI Waits, NCLT Seals, FEMA Prices, Sectoral Checks."**
  - Cover `C6.2f1`, `C6.2f4`, `C6.2f7`, `C6.2f8`, `C6.2f10`:
    1. **Companies Act, 2013 (ss. 230–240, NCLT):** primary corporate statute; under **s. 232(3)**, NCLT's sanction order transfers assets/liabilities, allots shares, **dissolves the transferor without winding up**, and binds dissenting holders/creditors; file certified copy with RoC within **30 days**. Both amalgamating and amalgamated companies must complete statutory compliances in the year of amalgamation (`C6.3-7`).
    2. **SEBI Act, 1992 (s. 30 r/w s. 11(2)(h)):** parent statute governing listed-company M&A in India's securities market (`C5.7-23`, `C6.2-10`) via **SEBI (SAST) Regulations, 2011** (25%/5%/26% open offer) and **SEBI (LODR) Regulations, 2015 (Regs 11, 37, 94)**. Listed firms must get a **stock exchange Observation / No-Objection Letter BEFORE approaching NCLT** and publish it within **24 hours** (exempt for wholly-owned subsidiary merging with listed parent).
    3. **Competition Act, 2002 (ss. 5–6, CCI — mandatory pre-closing standstill; gun-jumping penalized):** (`C6.2f5`, `C6.2f9`)
       - **2024 Revised Thresholds (Mar 2024):** Enterprise India `> ₹2,500 cr` assets / `₹7,500 cr` turnover; Group India `> ₹10,000 cr` / `₹30,000 cr`; **De Minimis target exemption** `<= ₹450 cr` assets or `<= ₹1,250 cr` turnover *(old 2016 traps: ₹2,000/₹6,000 cr and ₹350/₹1,000 cr)*.
       - **2024 Deal Value Threshold (DVT):** `> ₹2,000 crore` + Substantial Business Operations (SBO) in India. Form I fee ₹30 lakh, Form II ₹90 lakh.
       - **2023 Amendment (eff. Sep 2024) timeline:** reduced from **210 days (old)** to **150 days** overall, with **30 days** for prima facie opinion (else deemed approved).
    4. **FEMA, 1999 (s. 6, AD banks):** cross-border equity transfers (`C6.2f6`). Pricing rule: resident selling to non-resident -> **fair value is the FLOOR**; resident buying from non-resident -> **fair value is the CAP**.
    5. **Sectoral regulators & State Stamp Acts:** RBI, IRDAI, TRAI/DoT. **Crucial bank exception:** voluntary amalgamation of banking companies requires **RBI prior approval under s. 44A of the Banking Regulation Act, 1949** (instead of NCLT—`C6.2-9`). All other statutes operate **in parallel** and do NOT replace NCLT!
  - **When this road leads you wrong:** Approaching NCLT before getting the SEBI LODR Reg 37 Observation Letter, treating CCI as post-closing, citing 210 days or old 2016 CCI thresholds, or reversing FEMA's floor/cap pricing rule.

### Step 5 — Tax-Neutral Amalgamation under the Income-tax Act, 2025 (s. 2 & s. 70)

- **Link from Step 4:** Now Rohini asks the question that decides whether she takes Malnad shares: *"If we amalgamate Kudla Foods into Malnad Provisions, will Kudla or I pay capital gains tax?"*
- **Depth:** **Asked very often (`C6.3-1`, `C6.3-4`, `C6.3-5`, `C6.4-3`, `C6.4-4`, `C6.4-5`, `C6.4-6`, `C6.4-8`, `C6.4-9`, `C6.4-10`, `C6.4-11`, `C6.4-12`, `C6.4-13`, `C6.4-17`, `C6.4-18`)** — teach slowly with a clean **1961 -> 2025 Section Bridge Table**!
- **Teaching flow:**
  - Cover `C6.3f1`, `C6.3f2`, `C6.3f3`, `C6.4f8`:
    - **Three statutory conditions for tax-neutral amalgamation** (**IT Act 2025 s. 2 & s. 70**, replacing old IT Act 1961 s. 2(1B) & s. 47(vi)/(vii)):
      1. **100% of property and 100% of liabilities** of the amalgamating company transfer (not 90%!).
      2. Shareholders holding **>= 3/4ths (75%) in value** of the amalgamating company become shareholders of the amalgamated company (excluding shares already held by the amalgamated company/subsidiary/nominee).
      3. The **amalgamated company must be an Indian company** (outbound merger into a foreign company does NOT get s. 70 exemption).
    - **Exam wording note (`C6.4f8`, `C6.4-10`, `C6.4-18`):** "Pay primarily in stock and continue target's core business" is a simplified US continuity-of-interest paraphrase—under Indian law, always verify 100% assets/liabilities + Indian amalgamated company + >=75% shareholder continuity.
    - **Wrong recalled key alert (`C6.4-5`):** A recalled Q52b printed **Section 72A** as the section for *tax neutrality* on amalgamation. That key is **legally wrong**: capital-gains tax neutrality is **IT Act 2025 s. 70 (old s. 47)**, whereas **s. 116 (old s. 72A)** is for *carry-forward of accumulated losses and unabsorbed depreciation*. (In that recalled MCQ, 72A was simply the only amalgamation section among 80C, 72A, 35D, 44AB.)
  - **When this road leads you wrong:** Confusing s. 70 (old s. 47, capital gains exemption) with s. 116 (old s. 72A, loss carry-forward), or assuming an outbound merger into a foreign company is tax-exempt under s. 70.

### Step 6 — Cost of Acquisition Carryover, Holding Period & Slump Sale Tax (s. 73, s. 90, s. 77)

- **Link from Step 5:** Rohini gets Malnad shares tax-free today—so when she sells those Malnad shares three years later, what purchase cost and holding period does she use?
- **Depth:** **Asked in PYQs (`C6.3-2`, `C6.4-12`, `C6.4-15`)** — teach via the exact 1961 -> 2025 section map and decoy-section warning.
- **Teaching flow:**
  - Cover `C6.3f8`, `C6.3f9`, `C6.3f4`, `C6.4f9`:
    - **IT Act 2025 s. 73 (old s. 49):** deemed cost of acquisition of new shares in the amalgamated Indian company = **cost of original shares** in the amalgamating company; original **holding period is tacked on** for STCG vs. LTCG.
    - **IT Act 2025 s. 90 (old s. 55):** meaning of cost of acquisition/improvement:
      - Pre-1 April 2001 assets: actual cost (to assessee/previous owner) **or** FMV on 1 April 2001, at assessee's option.
      - Self-generated goodwill, trademark, brand name, right to manufacture/carry on business: purchase price if bought, else **NIL** (cost of improvement = NIL).
      - Bonus shares allotted without payment and renounced rights entitlements: **NIL**.
      - *(Trap: do not confuse IT Act old s. 55 / new s. 90 with Companies Act 2013 s. 55 on 20-year preference share redemption!)*
    - **Slump sale tax (`C6.3f4`):** under **IT Act 2025 s. 77 (old s. 50B)**, STCG if undertaking held `<= 36 months` (or applicable statutory threshold), LTCG if held longer; full value of consideration = higher of actual consideration or prescribed FMV (never apply the 12-month listed-equity rule!).
    - **Decoy sections (`C6.4f9`, `C6.4-15`):** Old **s. 54** (residential house exemption -> IT Act 2025 **s. 82**) and old **s. 80-IAC** (start-up tax holiday -> IT Act 2025 **s. 140**) are **NOT** amalgamation sections!
  - **When this road leads you wrong:** Lumping s. 73/s. 90 cost rules into s. 70, or falling for decoy sections s. 54 / s. 80-IAC in an amalgamation MCQ.

### Step 7 — Carry-Forward of Accumulated Losses & Unabsorbed Depreciation (s. 112, s. 116, s. 117)

- **Link from Step 6:** Suppose instead of profitable Kudla Foods, Malnad were acquiring a loss-making food factory—could Malnad set off the target's past business losses against Malnad's own profits?
- **Depth:** **Asked very often (`C6.3-6`, `C6.4-1` ×2, `C6.4-2` ×2, `C6.4-14`, `C6.4-16`, `C6.4-19`)** — teach slowly, separating general s. 112 from amalgamation s. 116 and highlighting the **post-1 April 2025 residual 8-year cap**!
- **Teaching flow:**
  - Cover `C6.3f10`, `C6.4f1`, `C6.4f2`, `C6.4f3`, `C6.4f4`, `C6.4f7`:
    - **General business loss (`C6.3f10`, `C6.3-6`):** **IT Act 2025 s. 112(2)** (old s. 72(3)) -> non-speculative business loss carries forward for **8 tax years** (return must be filed by due date under s. 121 / old s. 80; note "tax year" replaces "assessment year" post-1 Apr 2026).
    - **Amalgamation loss carry-forward (`C6.4f1`, `C6.4f2`):** **IT Act 2025 s. 116** (old s. 72A) -> applies ONLY to specified undertakings (**industrial undertaking, ship, hotel, aircraft, bank, PSU**—NOT a plain trading/investment company!).
    - **Continuity conditions (`C6.4f3`):** Memory hook **"3-2 Before, 5-5-4 After"**:
      - *Amalgamating company (before):* in business **>= 3 years**, held **>= 75%** of fixed assets for **2 years** prior.
      - *Amalgamated company (after):* hold **>= 75%** of fixed assets for **5 years**, continue business for **5 years**, achieve **>= 50% of installed production capacity** before end of **Year 4** and maintain till **Year 5**.
    - **Post-1 April 2025 residual-period cap (`C6.4f7`):** Under **s. 116(12) IT Act 2025** (continuing Finance Act 2025 s. 72A(6B)), for any amalgamation effected **on or after 1 April 2025**, accumulated business loss carries forward **only for the remaining unexpired balance of 8 tax years** from when first computed for the predecessor (no fresh 8-year reset!).
    - **Demerger loss split (`C6.4f7`):** directly relatable losses/unabsorbed depreciation move to resulting company; non-relatable losses split in the ratio of assets retained vs. transferred.
    - **Compulsory bank & PSU mergers (`C6.4f4`):** **IT Act 2025 s. 117** (old s. 72AA) covers bank amalgamations sanctioned by Central Government under **s. 45(7) Banking Regulation Act, 1949** and eligible PSU/GIC mergers.
  - **When this road leads you wrong:** Confusing general s. 112 (old s. 72) with amalgamation s. 116 (old s. 72A), citing s. 116 instead of s. 117 (old s. 72AA) for compulsory bank mergers, or promising a fresh 8-year clock on amalgamations after 1 April 2025.

### Step 8 — Amalgamation Expenses (s. 52(1)) & Year-of-Amalgamation Depreciation

- **Link from Step 7:** Two final tax deductions remain for Malnad in the year of amalgamation: who claims Kudla's ₹2 crore depreciation in the merger year, and how are Malnad's legal/advisory amalgamation costs deducted?
- **Depth:** **Asked in PYQs (`C6.3-4`, `C6.3-7`, `C6.4-4`, `C6.4-8`, `C6.4-11`, `C6.4-13`)** — quick, crisp step with **Sum 2**.
- **Teaching flow:**
  - Cover `C6.4f5`, `C6.4f6`:
    - **Amalgamation / demerger expenses (`C6.4f5`):** **IT Act 2025 s. 52(1) (Table Sl. No. 1)** (old s. 35DD) -> Indian company amortizes expenditure incurred wholly and exclusively for amalgamation/demerger over **5 equal tax years**, starting in the tax year of amalgamation/demerger. *(Contrast: for Ind AS 103 accounting books in C20, transaction costs are expensed immediately in P&L!)*
    - **Depreciation in amalgamation year (`C6.4f6`):** apportioned strictly by **number of days assets were used** by amalgamating vs. amalgamated company; tax **WDV of the asset block carries over** with no step-up.
  - Run **Sum 2 (Day-Apportioned Depreciation & s. 52(1) Amortization)** on Kudla Foods' ₹2 crore depreciation.
  - **When this road leads you wrong:** Letting both companies claim full-year depreciation, or stepping up tax WDV to fair value in a tax-neutral amalgamation.

*(Note: `C6.3f5`, `C6.3f6`, `C6.3f7` on Ind AS 103 accounting are moved to **C20** via `MOVE` so Ind AS 103 is taught as one unified story in C20.)*

## 3. Confusions (5 Pairs)

1. **Share Sale vs. Asset Sale:** Sellers and buyers pull opposite ways. *One-line test:* Share sale = single tax on seller, no tax-basis step-up for buyer, hidden liabilities travel along; Asset sale = double-tax risk for seller, buyer gets stepped-up depreciation basis and leaves unwanted liabilities behind.
2. **IT Act 2025 s. 70 (old s. 47) vs. s. 116 (old s. 72A) vs. s. 112 (old s. 72):** Officers mix up amalgamation sections (and recalled Q52b had a wrong key). *One-line test:* s. 70 = capital-gains exemption on amalgamation; s. 116 = amalgamation loss carry-forward (residual 8 yrs post-Apr 2025); s. 112 = general business loss carry-forward (8 tax years); s. 117 = compulsory bank mergers (BR Act s. 45(7)).
3. **Locked-Box vs. Closing Accounts:** Both set the final purchase price. *One-line test:* Locked-box fixes price on historical audited accounts (risk passes early, favors seller); Closing Accounts adjust final price on closing-day cash/debt/working capital (favors buyer).
4. **CCI 2024 Revised Rules vs. Old 2016 Rules:** Officers quote superseded thresholds and review timelines. *One-line test:* De minimis target exemption is ₹450 cr assets / ₹1,250 cr turnover (not ₹350/₹1,000 cr); DVT is `> ₹2,000 cr` + SBO; review clock is **150 days** (not 210 days) with 30-day prima facie deemed approval.
5. **FEMA Inbound vs. Outbound Pricing Rule:** Easy to flip floor and cap. *One-line test:* Resident selling to non-resident = Fair Value is the **FLOOR** (cannot underprice India's shares); Resident buying from non-resident = Fair Value is the **CAP** (cannot overpay abroad).

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Negotiation, Law & Tax
  - **Negotiation & Structure**
    - Banker advises, never operates
    - NDA, LOI, ZOPA
    - No-shop vs go-shop
    - R&W, escrow, MAC
    - Locked-box vs closing accounts
    - Earn-out fair-valued day one
    - Share vs asset sale
  - **Payment & Collars**
    - Cash taxes today
    - Swap defers tax
    - Mixed balances liquidity, tax
    - Fixed-ratio: target risk
    - Fixed-value: acquirer risk
  - **Indian Regulators**
    - NCLT ss.230-232 dissolves
    - SEBI LODR Reg 37
    - SEBI Act 1992 parent
    - CCI 150-day standstill
    - DVT > ₹2,000 crore
    - FEMA floor vs cap
    - Banks: RBI s.44A
  - **IT Act 2025 Tax**
    - s.70: 100%, >=75%, Indian
    - s.73 cost, tacked period
    - s.90 nil self-goodwill
    - s.116: 3-2, 5-5-4 rule
    - s.116(12) residual 8 years
    - s.117 bank mergers
    - s.52(1) 5-year expense
    - Day-ratio depreciation, WDV

## 5. Sums (Worked Twice on Basic Calculator)

### Sum 1 — Share Sale vs. Asset Sale Tax Shield (`C6.1f10`)

- **Question:** Suppose Kudla Foods' assets stand at ₹40 crore in its tax books, Nazeer offers ₹60 crore, corporate tax is 25%, tax depreciation is 15% on WDV (reducing balance), and the discount rate is 10%. In an asset sale, (a) how much tax does Kudla pay on the gain, and (b) what is the present value today of Malnad's extra depreciation tax shield on the ₹20 crore step-up?
- *(Pause for learner)*
- **Basic calculator key presses (Method 1 — Closed-form WDV tax-shield formula):**
  - Gain on asset sale: `60` `−` `40` `=` **₹20 crore**
  - Tax paid by Kudla: `20` `×` `25` `%` `=` **₹5.00 crore** (leaving `60 − 5` = **₹55 crore** inside Kudla before payout to Rohini)
  - PV of Malnad's step-up tax shield: \$\text{Step-up} \times t \times \frac{d}{d + r}\$
    - Denominator: `0.15` `+` `0.10` `=` `0.25`
    - Fraction: `0.15` `÷` `0.25` `=` `0.60`
    - Tax on step-up: `20` `×` `25` `%` `=` `5`
    - PV of tax shield: `5` `×` `0.60` `=` **₹3.00 crore**
- **What it means for the price:** An asset sale costs Kudla ₹5 crore of tax immediately while saving Malnad only ₹3 crore in PV—so they can split the difference in a share sale instead.
- **Second way to check (Declining perpetuity from Year 1):** Year 1 extra depreciation = `20 × 15% = ₹3 crore`; Year 1 tax saved = `3 × 25% = ₹0.75 crore`. Because WDV shrinks by 15% each year (\$g = -0.15\$), PV = `0.75 ÷ (0.10 + 0.15)` = `0.75 ÷ 0.25` = **₹3.00 crore**. Matches!

*(Board check on textbook asset-vs-share case `C6.1f10`: book ₹300 cr, price ₹500 cr, tax 25%, WDV 15%, \$r\$ 12% -> target tax ₹50 cr; buyer PV shield `200 × 0.25 × 0.15 / (0.15 + 0.12)` = ₹27.78 cr.)*

### Sum 2 — Day-Apportioned Depreciation & s. 52(1) Expense Amortization (`C6.4f5`, `C6.4f6`)

- **Question:** Suppose Kudla Foods (full-year depreciation ₹2.00 crore) amalgamates into Malnad Provisions after using its assets for 73 days in a 365-day tax year, while Malnad uses them for the remaining 292 days. Malnad also incurs ₹2.50 crore of legal and NCLT expenses wholly for the amalgamation. Compute (a) each company's depreciation claim in that tax year, and (b) Malnad's annual tax deduction under IT Act 2025 s. 52(1).
- *(Pause for learner)*
- **Basic calculator key presses:**
  - Kudla depreciation: `2` `×` `73` `÷` `365` `=` **₹0.40 crore**
  - Malnad depreciation: `2` `×` `292` `÷` `365` `=` **₹1.60 crore**
  - Annual s. 52(1) (old s. 35DD) deduction over 5 equal tax years: `2.50` `÷` `5` `=` **₹0.50 crore/year**
- **What it means:** Neither company double-counts depreciation, and amalgamation expenses are spread over 5 tax years starting in the amalgamation year.
- **Second way to check:** `73 ÷ 365 = 0.20` (1/5 of year -> `20% of 2 = ₹0.40 cr`); `292 ÷ 365 = 0.80` (4/5 -> `80% of 2 = ₹1.60 cr`); `0.40 + 1.60 = ₹2.00 cr`. `0.50 × 5 = ₹2.50 cr`. Matches!

## 6. Case (5-Mark Style) & 5 Past-Exam Style Questions

### 5-Mark Case — Tungabhadra Paper Mills Limited (Ballari, Karnataka)

Listed **Tungabhadra Paper Mills Limited** (Ballari, Karnataka, MD **Venkatesh Rao**) plans to amalgamate **Pennar Packaging Limited** (Nellore, Andhra Pradesh, promoter **Sujatha Reddy**), a loss-making corrugated-box manufacturer with ₹40 crore of accumulated business losses first computed 3 tax years ago (industrial undertaking in operation for 5 years; held 85% of fixed assets for 4 years). Advised by **Coromandel Advisory**, the deal value is ₹2,400 crore (Pennar has substantial business operations in India, assets ₹380 crore, turnover ₹900 crore). Pennar recently received a state pollution notice on one boiler.

**Case Questions (5 × 1 mark):**

1. Because Pennar's assets (₹380 cr) and turnover (₹900 cr) are below the 2024 CCI de minimis thresholds (₹450 cr / ₹1,250 cr), can Tungabhadra skip CCI notification?
   - *Answer:* **No**—the deal value is **₹2,400 crore** (`> ₹2,000 crore` Deal Value Threshold) and Pennar has Substantial Business Operations (SBO) in India, triggering mandatory **pre-closing CCI notification** (150-day review ceiling; standstill applies).
2. As a listed entity filing a scheme of arrangement, what must Tungabhadra obtain *before* approaching NCLT?
   - *Answer:* An **Observation / No-Objection Letter from the stock exchanges** under **SEBI (LODR) Regulations, 2015 (Reg 37)**, published within 24 hours of receipt.
3. Which contractual clauses should Coromandel Advisory insert to protect Tungabhadra against Pennar's pre-closing boiler pollution notice?
   - *Answer:* Specific **Representations, Warranties, and Indemnities** backed by an **escrow holdback** (or W&I insurance) allocating pre-closing environmental liabilities.
4. For the amalgamation to be capital-gains tax-neutral under **IT Act 2025 s. 70 (old s. 47)**, what three statutory tests must be met?
   - *Answer:* (1) **100%** of Pennar's assets and liabilities transfer, (2) Tungabhadra is an **Indian company**, and (3) shareholders holding **>= 75% (three-fourths) in value** of Pennar become shareholders of Tungabhadra.
5. Assuming the amalgamation takes effect after 1 April 2025 and Tungabhadra meets the 5-year post-merger asset/business/50%-capacity rules under **IT Act 2025 s. 116**, for how many remaining tax years can Tungabhadra carry forward Pennar's ₹40 crore accumulated business loss?
   - *Answer:* **5 remaining tax years** (`8 − 3 = 5`)—under **s. 116(12)** (continuing Finance Act 2025 s. 72A(6B)), amalgamations on/after 1 April 2025 get only the **remaining unexpired balance of 8 tax years**, not a fresh 8-year clock.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Investment bank non-role (`C5.6-2`, `C6.1f8`):** Which of the following is **NOT** a role performed by an investment bank in an M&A transaction?
   - *(a) Issuing a fairness opinion (b) Arranging acquisition financing (c) Advising on hostile-takeover defences (d) Managing day-to-day operations of the merged company.* **Answer: (d)**.
2. **Parent statute for listed takeovers (`C5.7-23`, `C6.2-10`, `C6.2f10`):** Under which parent statute are the SEBI (SAST) Regulations, 2011 framed to regulate takeovers in India's securities market?
   - *Answer:* **SEBI Act, 1992** (Section 30 read with Section 11(2)(h)).
3. **Voluntary bank amalgamation authority (`C6.2-9`, `C6.2f4`):** Voluntary amalgamation of two Indian banking companies requires prior approval from which authority instead of NCLT?
   - *Answer:* **Reserve Bank of India (RBI)** under **Section 44A of the Banking Regulation Act, 1949**.
4. **Tax-neutrality section trap (`C6.4-5`, `C6.3f1`):** Under the Income-tax Act, 2025, which section grants capital-gains tax neutrality on a qualifying amalgamation (old s. 47), and which section governs carry-forward of accumulated losses (old s. 72A)?
   - *Answer:* **Section 70** = capital-gains tax neutrality (old s. 47); **Section 116** = carry-forward of accumulated losses/unabsorbed depreciation (old s. 72A). *(Do not confuse them, and ignore decoy sections s. 54 -> s. 82 and s. 80-IAC -> s. 140.)*
5. **Cost of self-generated goodwill (`C6.3-2`, `C6.3f9`):** Under **Income-tax Act, 2025 Section 90 (old s. 55)**, what is the cost of acquisition of self-generated goodwill of a business or bonus shares allotted without payment?
   - *Answer:* **NIL** (and for pre-1 April 2001 assets, actual cost or 1 April 2001 FMV at the assessee's option).

## 7. Homework (Answered in C20 Opening)

- *"Suppose Malnad Provisions signs the deal to buy Kudla Foods for ₹64 crore and pays ₹2 crore to Padmini and its lawyers for due diligence. When Malnad closes its books under Ind AS 103, does that ₹2 crore fee get added to Goodwill—and can Mandovi Bank legally lend Malnad the money to buy Rohini's domestic shares?"*

## 8. Machine-Checked Coverage Table (C19)

```
lesson,step,fids,qids
C19,1,C6.1f1 C6.1f2 C6.1f3 C6.1f8,C5.6-2 C6.1-1
C19,2,C6.1f4 C6.1f5 C6.1f6 C6.1f7 C6.1f9 C6.1f10,C6.1-2 C6.1-3 C6.1-4
C19,3,C6.2f2 C6.2f3,C6.2-4 C6.2-5 C6.2-7 C6.4-12
C19,4,C6.2f1 C6.2f4 C6.2f5 C6.2f6 C6.2f7 C6.2f8 C6.2f9 C6.2f10,C5.7-23 C6.2-1 C6.2-2 C6.2-3 C6.2-6 C6.2-8 C6.2-9 C6.2-10 C6.3-7
C19,5,C6.3f1 C6.3f2 C6.3f3 C6.4f8,C6.3-1 C6.3-4 C6.3-5 C6.4-3 C6.4-4 C6.4-5 C6.4-6 C6.4-8 C6.4-9 C6.4-10 C6.4-11 C6.4-13 C6.4-17 C6.4-18
C19,6,C6.3f4 C6.3f8 C6.3f9 C6.4f9,C6.3-2 C6.4-15
C19,7,C6.3f10 C6.4f1 C6.4f2 C6.4f3 C6.4f4 C6.4f7,C6.3-6 C6.4-1 C6.4-2 C6.4-14 C6.4-16 C6.4-19
C19,8,C6.4f5 C6.4f6,
C20,MOVE,C6.3f5 C6.3f6 C6.3f7,
```

---

# Class C20: In the books and at the bank: reporting a deal and paying for it, at home and abroad

**Syllabus sub-topics:** `C6.5`, `C6.6`, `C6.7` *(plus `C6.3f5`, `C6.3f6`, `C6.3f7` moved from C19)*

## 1. Goal & Opening

- **Goal:** Account for a business combination under Ind AS 103 (goodwill, bargain purchase, PPA, transaction costs), structure compliant domestic M&A financing, and execute inbound/outbound cross-border deals under RBI's FEMA Overseas Investment and ECB rules.
- **Opening (Module C story — answers C19 homework):** We reach the final class of Module C. Akash answers C19's homework with both halves sharp: *"Under Ind AS 103, Malnad's ₹2 crore due-diligence fee is expensed straight to Profit & Loss—never added to Goodwill. And no, Mandovi Bank cannot directly lend to Malnad to buy Rohini's domestic shares because RBI bars Indian commercial banks from funding domestic share buyouts!"* Nazeer laughs—he will raise domestic NCDs or use internal cash and a share swap for Kudla Foods, and later, when the combined *Malnad–Kudla* group eyes a spice distributor in Europe, Mandovi Bank *can* step in via an overseas SPV loan. Padmini closes the whole 20-class journey by walking through the accounting books, the funding stack, and the cross-border rulebook.

## 2. Steps (7 Steps)

### Step 1 — Ind AS 103 & Roadmap: Acquisition Method, Fair Value, and Scope Exclusions

- **Link from opening:** Once Malnad gains control of Kudla Foods, which accounting standard governs the books—and why did a recalled exam key get the old AS number wrong?
- **Depth:** **Asked very often (`C1.1-40`, `C5.2-10`, `C6.3-3`, `C6.5-1` ×3, `C6.5-2` ×5, `C6.5-3`, `C6.5-5`, `C6.5-6`, `C6.5-7`, `C6.5-8`, `C6.5-9`, `C6.5-10`, `C6.5-11`, `C6.5-12`, `C6.5-13`)** — teach slowly as the #1 exam hotspot in C20!
- **Teaching flow:**
  - Padmini's sentence: *"For any third-party deal, Ind AS 103 uses the Acquisition Method at fair value on the day control passes—book values are used only when two companies already belong to the same parent."*
  - Cover `C6.5f1`, `C6.5f2`, `C6.5f8`, `C6.5f7`, `C6.5f9`, `C6.5f11` (and moved `C6.3f5`, `C6.3f6`):
    - **Four steps of the Acquisition Method** (Memory hook: **"Who – When – Fair – Gap"**): (1) Identify the acquirer (note: in a reverse acquisition, the legal subsidiary is the accounting acquirer), (2) Determine the **acquisition date** (control date, not signing date), (3) Recognize & measure identifiable assets, liabilities, and NCI at **acquisition-date fair value** (`C1.1-40`, `C5.2-10`), (4) Recognize **Goodwill** or **Bargain Purchase gain**.
    - **Common-control exception (Ind AS 103 Appendix C):** uses **Pooling of Interests** at carrying (book) values; difference goes to **Capital Reserve**; no goodwill created; prior-period comparatives restated.
    - **Scope exclusions (`C6.5f7`):** (a) joint arrangements (Ind AS 111), (b) asset acquisition that is not a "business" (no inputs + substantive process -> allocate cost by relative fair values, NO goodwill), (c) common-control combinations (Appendix C).
    - **Old Indian GAAP & wrong recalled key (`C6.5f9`, `C6.5-5`):** Old Indian GAAP standard is **AS 14 (Accounting for Amalgamations)**—recalled Q `C6.5-5` printed **AS 19**, which is **WRONG** because **AS 19 is Leases**! Also under Ind AS 103, goodwill is **tested annually for impairment under Ind AS 36, NEVER amortized** (old AS 14 amortized goodwill over <= 5 years).
    - **Ind AS Roadmap (`C6.5f11`, `C6.5-16`):** Phase I (1 Apr 2016): net worth `>= ₹500 cr` (listed or unlisted); Phase II (1 Apr 2017): all other listed (non-SME) + unlisted `>= ₹250 cr`; NBFCs Phase I/II (1 Apr 2018 / 2019, voluntary barred); **Banks: deferred by RBI until further notice**; Insurers: IRDAI date 1 Apr 2026 *(verify IRDAI live status before claiming started)*. Both amalgamating and amalgamated companies must meet statutory reporting duties (`C6.5-12`).
  - **When this road leads you wrong:** Using Pooling of Interests for a third-party M&A, amortizing goodwill over 5 years under Ind AS 103, or picking AS 19 (Leases) instead of AS 14 / Ind AS 103.

### Step 2 — Goodwill, Bargain Purchase Carve-Out, PPA, Transaction Costs & IVS 2025

- **Link from Step 1:** Now put numbers into Step 4 of the Acquisition Method: what if Malnad pays *more* than fair value (Goodwill), *less* than fair value (Bargain Purchase), or incurs ₹2 crore of advisory fees?
- **Depth:** **Asked very often (`C6.5-4` ×2, `C6.5-6`, `C6.5-14`, `C6.5-15`, `C6.5-16`)** — teach slowly with **Sum 1** on the board.
- **Teaching flow:**
  - Cover `C6.5f3`, `C6.5f4`, `C6.5f5`, `C6.5f6`, `C6.5f10` (and moved `C6.3f7`):
    - **Goodwill formula:** \$\$\text{Goodwill} = (\text{Consideration Transferred} + \text{NCI} + \text{FV of Previously Held Equity}) - \text{Net Identifiable Assets at FV}\$\$
      - NCI measured either at **Fair Value (Full Goodwill)** or **Proportionate Share of net identifiable assets (Partial Goodwill)**. Don't forget previously held equity in a step acquisition!
    - **Bargain Purchase (Negative Goodwill) — major Ind AS 103 vs. IFRS 3 carve-out (`C6.5f4`, `C6.5-4`):** reassess all fair values first, then recognize gain in **Other Comprehensive Income (OCI) and accumulate in Capital Reserve** (or directly in Capital Reserve if no clear evidence of bargain purchase). **Never in P&L** (IFRS 3 puts it in P&L; Ind AS 103 does NOT!).
    - **Purchase Price Allocation (PPA, `C6.5f5`):** separately fair-value identifiable intangibles (brands, customer lists, patents, order backlogs) meeting separability or contractual-legal test; **assembled workforce is NOT separable** and stays inside goodwill.
    - **Measurement Period (`C6.5f6`):** max **12 months** from acquisition date to finalize provisional fair values for acquisition-date facts (adjusting goodwill retrospectively); post-closing events go to P&L.
    - **Transaction costs (`C6.3f7`, `C6.5-14`..`C6.5-16`):** advisory, legal, valuation, and due-diligence fees are **expensed immediately in P&L**—NEVER capitalized into goodwill! (Security-issue costs follow Ind AS 109 / Ind AS 32.)
    - **IVS 2025 (`C6.5f10`, `C6.5-6`):** effective **31 Jan 2025** (7 General Standards IVS 100–106 + 8 Asset Standards IVS 200–500); effective **1 Apr 2026**, **IBBI notified IVS** for IBC valuations (CIRP, liquidation, voluntary liquidation, PPIRP, personal guarantor bankruptcy). Do not confuse IVS Market Value with Ind AS 113 Fair Value (exit price).
  - Run **Sum 1 (Ind AS 103 Partial Goodwill, Full Goodwill, Bargain Purchase & Transaction Costs)** on Kudla Foods.
  - **When this road leads you wrong:** Booking Bargain Purchase gain in P&L (IFRS 3 trap), capitalizing due-diligence fees into goodwill, or recognizing an assembled workforce as a separate intangible.

### Step 3 — Domestic Deal Financing: Capital Stack, Bank Ban, NCDs, Equity Routes & Stapled Financing

- **Link from Step 2:** The books are clear—now Akash puts on his banker hat: how does Malnad legally raise the ₹64 crore in India if commercial banks cannot fund domestic share acquisitions?
- **Depth:** **Never asked directly yet in PYQs, core banker syllabus (`C6.6f1`–`C6.6f8`)** — teach cleanly with a funding-stack table and **Sum 2 (Part A: SEBI SAST Escrow)**.
- **Teaching flow:**
  - Cover `C6.6f1`, `C6.6f2`, `C6.6f3`, `C6.6f5`, `C6.6f6`, `C6.6f7`, `C6.6f8`:
    - **Financing trade-offs:** balance WACC, post-deal leverage (Debt/EBITDA, Interest Coverage), EPS accretion/dilution, interest tax shield, and "certain funds" closing certainty.
    - **Domestic debt & RBI bank rule (`C6.6f3`, `C6.6f7`):** RBI bars Indian commercial banks from directly financing domestic equity share acquisitions; Indian acquirers/SPVs instead issue **NCDs**, **Commercial Paper (CP)**, and syndicated loans subscribed by Mutual Funds, FPIs, and AIFs. Post-closing, **leveraged recapitalization / asset-based lending** refinances expensive step-up bridge debt using target receivables/inventory/real estate (check negative-pledge covenants!).
    - **Hybrid & Equity instruments (`C6.6f5`, `C6.6f6`):** FCCBs, CCDs, CCPS reduce initial cash interest; **FEMA rule:** only **fully and mandatorily convertible** instruments count as FDI equity—**Optionally Convertible Debentures (OCDs)** are treated as **ECB debt**! Listed equity routes: **QIP** (fast, QIBs only), **Preferential Allotment**, **Rights Issue** (no dilution if subscribed proportionately), and **Direct Share Swap** under NCLT schemes.
    - **Stapled Financing (`C6.6f8`):** pre-arranged acquisition debt offered by the **seller's investment bank** to auction bidders to speed bidding and set a floor (buyers not obligated to use it—distinct from a **Seller Note** where the seller itself lends).
  - Cover `C6.6f4`: **SEBI SAST Open Offer Escrow** = **25%** of consideration up to **₹500 crore** + **10%** of balance **above ₹500 crore** (cash, bank guarantee, or securities). Work **Sum 2 (Part A)**.
  - **When this road leads you wrong:** Assuming Indian banks can lend for domestic share buyouts, classifying OCDs as FDI equity, or quoting a flat 25% escrow above ₹500 crore.

### Step 4 — Cross-Border M&A: Inbound, Outbound, Third-Country & s. 234

- **Link from Step 3:** Two years later, suppose the combined Malnad–Kudla group looks beyond India—or a European food giant approaches Malnad. How do we classify cross-border deals?
- **Depth:** **Asked once (`C6.7-1`, 2025-12, Unilever–Wellbeing Nutrition)** — teach with the exact perspective test.
- **Teaching flow:**
  - Cover `C6.7f1`:
    - **Perspective rule (`C6.7-1`):** Take **Unilever (UK/Netherlands) buying Wellbeing Nutrition (India) for \$50M**: from **India's** perspective = **Inbound**; from the **UK's** perspective = **Outbound**; from a third country (e.g., **Singapore**) = simply **Cross-border**.
    - **Companies Act 2013 s. 234:** governs cross-border mergers (requires **prior RBI approval**; consideration can be cash, Depository Receipts, or both).
  - **When this road leads you wrong:** Flipping Inbound (foreign into India) and Outbound (India into foreign country).

### Step 5 — RBI FEMA Overseas Investment (OI) Rules & Regulations, 2022

- **Link from Step 4:** Suppose Malnad–Kudla wants to buy a 100% stake in a snack distributor in Germany. What is ODI vs. OPI, how much can Malnad commit automatically, and what compliance dates does Akash's bank track?
- **Depth:** **Core RBI/FEMA banker rules (`C6.7f2`, `C6.7f3`, `C6.7f5`, `C6.7f9`, `C6.7f10`)** — teach with **Sum 2 (Part B: 400% Net Worth Cap)** and a timeline memory hook.
- **Teaching flow:**
  - Cover `C6.7f10`: **ODI definition (OI Rules 2022):** (1) **any** unlisted equity capital of a foreign entity (even 5% in an unlisted foreign company is ODI, NOT OPI!), (2) subscription to MoA, (3) `>= 10%` of paid-up equity of a listed foreign entity, or (4) `< 10%` of a listed foreign entity **with control**.
  - Cover `C6.7f2`, `C6.7f3`, `C6.7f9`:
    - **Permitted ODI payment modes:** banking-channel remittance, swap of securities, ADR/GDR proceeds or stock swap, and ECB.
    - **Automatic-route Financial Commitment limit:** up to **400% of net worth** (last audited balance sheet), **EXCEPT** any financial commitment **exceeding USD 1 billion** (or equivalent) in a financial year requires **prior RBI approval** even if within 400% of net worth (`C6.7f9`)!
    - **Loans & guarantees to foreign entity:** allowed only if Indian entity has already made ODI and holds **control**; **performance guarantees count at only 50%** toward the 400% cap (financial guarantees count at 100%). Work **Sum 2 (Part B)**.
  - Cover `C6.7f5`: **ODI Compliance Timelines** (Memory hook: **"UIN-0, Cert-6M, Repat-90D, Disinv-30D, APR-31 Dec"**):
    - Obtain **UIN** before remittance -> submit share certificates within **6 months** -> repatriate dues within **90 days** -> report disinvestment within **30 days** -> file **Annual Performance Report (APR)** by **31 December** (delays regularized via Late Submission Fee / LSF within **3 years**).
  - **When this road leads you wrong:** Treating a 5% unlisted foreign stake as OPI, counting 100% of a performance guarantee, or forgetting the USD 1 billion annual RBI prior-approval trigger.

### Step 6 — Cross-Border Financing: Overseas SPV Bank Loans, ECB (Feb 2026) & ADR/GDR

- **Link from Step 5:** Remember how Mandovi Bank was barred from funding domestic share buyouts? Abroad, the rule flips—here is how Indian banks and foreign capital markets fund outbound deals.
- **Depth:** **Core banker syllabus (`C6.7f4`, `C6.7f6`, `C6.7f7`)** — crisp 3-instrument breakdown.
- **Teaching flow:**
  - Cover `C6.7f4`: **Indian banks CAN extend foreign-currency loans** to overseas JV/WOS of Indian companies (and to Indian firms funding overseas acquisitions via offshore SPVs) within prudential exposure limits and ODI rules—often structured as non-recourse/limited-recourse offshore SPV LBOs.
  - Cover `C6.7f6`: **External Commercial Borrowings (ECB)** under **RBI Master Direction 11441 (amended Feb 2026)**: **Minimum Average Maturity Period (MAMP) = 3 years** under automatic route for eligible resident borrowers (shorter 1–3 yr caps for manufacturing); carries currency mismatch risk unless hedged or naturally matched.
  - Cover `C6.7f7`: **ADRs** (trade in the **US** in USD) and **GDRs** (trade on **European/international** exchanges like London/Luxembourg)—allow raising foreign equity or stock-swaps under s. 234(2) without draining domestic forex reserves.
  - **When this road leads you wrong:** Assuming the domestic bank-lending ban blocks offshore SPV financing, or swapping where ADRs (US) and GDRs (Europe/international) trade.

### Step 7 — Cross-Border Risks: FX, DTAA, Transfer Pricing & Consistent Discounting

- **Link from Step 6:** Before Akash signs off on Malnad's European acquisition credit note, what cross-border risks must be priced into the valuation?
- **Depth:** **Never asked yet, short capstone step (`C6.7f8`)** — 1 crisp card tying Module C back to C03–C06 DCF valuation.
- **Teaching flow:**
  - Cover `C6.7f8`: FX translation/transaction exposure, **DTAA** withholding taxes, transfer pricing scrutiny, and political/repatriation risk. Hedge via cross-currency swaps, forwards, or **natural hedge** (borrowing in the target's local currency).
  - **Golden valuation rule:** never discount foreign-currency cash flows at an Indian rupee WACC—keep cash flows and discount rate in the same currency via Interest Rate Parity.
  - **When this road leads you wrong:** Mixing Euro cash flows with a Rupee WACC without currency conversion.

## 3. Confusions (5 Pairs)

1. **Ind AS 103 vs. IFRS 3 on Bargain Purchase Gain:** Both recognize a bargain purchase when net identifiable assets exceed consideration. *One-line test:* **Ind AS 103** routes the gain to **OCI / Capital Reserve**; **IFRS 3** routes it to **Profit & Loss** (never pick P&L for an Indian Ind AS company!).
2. **Ind AS 103 Transaction Costs vs. IT Act 2025 s. 52(1):** Books and tax treat M&A advisory fees differently. *One-line test:* In **Ind AS 103 books**, expense immediately in **P&L** (never capitalize into goodwill); in **Income-tax (s. 52(1))**, amortize over **5 equal tax years**.
3. **AS 14 vs. AS 19 vs. Ind AS 103:** Recalled exam key `C6.5-5` wrongly printed AS 19. *One-line test:* **Ind AS 103** = Business Combinations (Ind AS entities); **AS 14** = Amalgamations (older non-Ind AS GAAP); **AS 19** = Leases (wrong!).
4. **Domestic Bank Lending Ban vs. Overseas SPV Lending:** Officers apply the domestic RBI ban to outbound deals. *One-line test:* Indian banks are **barred** from directly funding domestic share buyouts, but **permitted** to extend foreign-currency loans to overseas JV/WOS and offshore SPVs for outbound acquisitions.
5. **ODI vs. OPI & 400% vs. USD 1 Billion Cap:** Easy to miss unlisted-company and large-deal rules. *One-line test:* **Any** unlisted foreign equity (even 5%) is **ODI**; automatic route caps at **400% of net worth** (performance guarantees at 50%), **but > USD 1 billion/FY always needs prior RBI approval**.

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Reporting, Financing & Cross-Border
  - **Ind AS 103**
    - Acquisition method fair value
    - Common control: pooling, book
    - Goodwill: impairment, no amortization
    - Bargain purchase: OCI/Capital Reserve
    - Transaction costs to P&L
    - 12-month measurement period
    - Assembled workforce stays goodwill
    - IVS 2025, IBBI 2026
    - Banks deferred Ind AS
  - **Domestic Financing**
    - Banks barred domestic shares
    - NCDs, CP, AIFs, FPIs
    - SAST escrow 25%/10%
    - OCDs treated as ECB
    - QIP, Rights, Preferential
    - Stapled vs seller financing
  - **Cross-Border & ODI**
    - Inbound, outbound, cross-border
    - s.234 needs RBI approval
    - Unlisted foreign = ODI
    - 400% cap, \$1B RBI
    - Perf guarantee counts 50%
    - UIN, 6M, 90D, APR
    - 30D disinvestment, 3Y LSF
    - ECB MAMP 3 years
    - ADR US, GDR Europe
    - Match cashflow, WACC currency

## 5. Sums (Worked Twice on Basic Calculator)

### Sum 1 — Ind AS 103 Goodwill (Partial vs. Full), Bargain Purchase & Transaction Costs (`C6.5f3`, `C6.5f4`, `C6.3f7`)

- **Question:** Suppose Malnad Provisions buys 80% of Kudla Foods for ₹64 crore and pays ₹2 crore in due-diligence and legal fees. Kudla's net identifiable assets at acquisition-date fair value are ₹70 crore, and the fair value of the 20% Non-Controlling Interest (NCI) is ₹15 crore. (a) Compute Goodwill under Partial Goodwill and Full Goodwill methods, and state how the ₹2 crore fee is treated. (b) What if Malnad instead bought 100% of Kudla for ₹62 crore?
- *(Pause for learner)*
- **Basic calculator key presses (Method 1 — Ind AS 103 formula):**
  - Transaction costs (₹2 cr): **expensed immediately in P&L** (excluded from goodwill!).
  - (a1) **Partial Goodwill** (NCI = 20% of ₹70 cr): `70` `×` `20` `%` `=` `14`; Goodwill = `64` `+` `14` `−` `70` `=` **₹8 crore**.
  - (a2) **Full Goodwill** (NCI at FV = ₹15 cr): Goodwill = `64` `+` `15` `−` `70` `=` **₹9 crore**.
  - (b) **100% buyout at ₹62 cr:** `62` `−` `70` `=` **−₹8 crore** -> **₹8 crore Bargain Purchase gain**, reassessed and routed to **OCI / Capital Reserve** (NOT P&L).
- **What it means for the books:** Goodwill rises by ₹1 crore under Full Goodwill (representing NCI's share of goodwill), while the ₹2 crore advisory fee reduces Year-1 profit immediately.
- **Second way to check:** (a1) Malnad's 80% share of net assets = `70 × 80% = 56`; `64 − 56 = ₹8 cr`. (a2) Partial goodwill (`8`) + NCI goodwill (`15 − 14 = 1`) = **₹9 cr**. (b) `70 − 62 = ₹8 cr` gain. Matches!

### Sum 2 — SEBI SAST Open Offer Escrow & RBI ODI 400% Financial Commitment Cap (`C6.6f4`, `C6.7f2`, `C6.7f3`, `C6.7f9`)

- **Question:** (a) An acquirer launches a SEBI SAST open offer worth ₹800 crore. Compute the required escrow deposit. (b) Suppose Malnad Provisions has audited net worth of ₹200 crore and plans an outbound acquisition of a wholly-owned European subsidiary with ₹250 crore equity, ₹150 crore loan, ₹100 crore financial guarantee, and ₹200 crore performance guarantee. Is this within the automatic-route ODI cap?
- *(Pause for learner)*
- **Basic calculator key presses:**
  - (a) **SEBI SAST Escrow:**
    - First ₹500 cr at 25%: `500` `×` `25` `%` `=` **₹125 crore**
    - Balance `800 − 500 = 300` at 10%: `300` `×` `10` `%` `=` **₹30 crore**
    - Total escrow: `125` `+` `30` `=` **₹155 crore**
  - (b) **RBI ODI Cap:**
    - Automatic-route 400% limit: `200` `×` `400` `%` `=` **₹800 crore**
    - Performance guarantee reckoned at 50%: `200` `×` `50` `%` `=` **₹100 crore**
    - Total reckoned commitment: `250` `+` `150` `+` `100` `+` `100` `=` **₹600 crore** (`<= ₹800 cr` and well below USD 1 billion -> **Yes, automatic route**!).
- **What it means:** Remembering the 10% second slab saves ₹45 crore of overstated escrow, and counting performance guarantees at 50% keeps Malnad comfortably inside the 400% ODI ceiling.
- **Second way to check:** (a) Flat 10% on ₹800 cr (`80`) + extra 15% on first ₹500 cr (`75`) = **₹155 crore**. (b) Unused ODI headroom = `800 − 600 = ₹200 crore`. Matches!

## 6. Case (5-Mark Style) & 5 Past-Exam Style Questions

### 5-Mark Case — Mahanadi Pharma Limited (Raipur, Chhattisgarh)

Listed **Mahanadi Pharma Limited** (Raipur, Chhattisgarh, net worth ₹650 crore, Finance Director **Anirban Chatterjee**) completes two transactions, advised by banker **Devika Kulkarni**:

- **Deal 1 (Domestic):** Acquires 100% of **Indravati Diagnostics Private Limited** (Bilaspur, Chhattisgarh) for ₹440 crore when Indravati's net identifiable assets at acquisition-date fair value are ₹500 crore (excluding an assembled workforce valued internally at ₹12 crore). Mahanadi pays ₹15 crore to investment bankers and lawyers for due diligence.
- **Deal 2 (Cross-Border):** Acquires an 8% equity stake in an **unlisted** Swiss biotech firm, **AlpenMed AG** (Basel, Switzerland), and considers issuing Optionally Convertible Debentures (OCDs) to a foreign investor in India to fund expansion.

**Case Questions (5 × 1 mark):**

1. Under which accounting standard must Mahanadi Pharma account for Deal 1, and why?
   - *Answer:* **Ind AS 103 (Business Combinations)**—Mahanadi is listed (non-SME) and has net worth `>= ₹500 crore`, so Ind AS applies mandatorily under Companies (Ind AS) Rules, 2015.
2. Calculate the accounting difference on Deal 1 (₹440 crore paid vs. ₹500 crore fair value of net identifiable assets) and state exactly where it is recognized under Ind AS 103.
   - *Answer:* `440 − 500 = −₹60 crore` -> **₹60 crore Bargain Purchase gain**; after reassessing fair values, recognized in **OCI and accumulated in Capital Reserve** (NOT Profit & Loss as in IFRS 3).
3. How should Mahanadi account for (i) the ₹15 crore due-diligence/advisory fee, and (ii) Indravati's ₹12 crore assembled workforce?
   - *Answer:* (i) Expense **₹15 crore immediately in Profit & Loss** (never capitalize into goodwill); (ii) **assembled workforce is NOT separable** under Ind AS 103 PPA and cannot be recognized as a separate intangible asset.
4. Under RBI's FEMA (Overseas Investment) Rules, 2022, is Mahanadi's 8% stake in *unlisted* AlpenMed AG classified as OPI or ODI, and from Switzerland's perspective how is Deal 2 classified?
   - *Answer:* **ODI** (any equity stake in an **unlisted** foreign entity is ODI, regardless of being `< 10%`); from Switzerland's perspective it is an **Inbound** acquisition (Outbound from India's perspective).
5. Under FEMA, are the Optionally Convertible Debentures (OCDs) issued to a foreign investor treated as FDI equity or ECB debt?
   - *Answer:* **ECB debt**—only **fully and mandatorily convertible** instruments (CCDs/CCPS) count as FDI equity under FEMA.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Common-control accounting (`C6.3f6`, `C6.5f8`, `C6.5-9`):** A parent merges its wholly-owned subsidiary into itself. Under Ind AS 103 Appendix C, which accounting method applies and at what values?
   - *Answer:* **Pooling of Interests method** at **carrying (book) values**, with any difference recorded in **Capital Reserve** (no goodwill created).
2. **Measurement period limit (`C6.5f6`):** Under Ind AS 103, what is the maximum Measurement Period from the acquisition date to retrospectively adjust provisional fair values and goodwill for acquisition-date facts?
   - *Answer:* **12 months** (post-closing events go to P&L, not goodwill).
3. **IVS 2025 & IBBI notification (`C6.5f10`, `C6.5-6`):** Effective 31 January 2025, IVS 2025 comprises how many General and Asset Standards, and for which Indian statute did IBBI notify IVS effective 1 April 2026?
   - *Answer:* **7 General Standards (IVS 100–106)** and **8 Asset Standards (IVS 200–500)**; notified by IBBI for valuations under the **Insolvency and Bankruptcy Code (IBC)**.
4. **ODI compliance timelines (`C6.7f5`):** Under RBI's FEMA (OI) Regulations, 2022, match the required deadlines for (a) share certificates, (b) repatriating dues, (c) reporting disinvestment, and (d) Annual Performance Report (APR).
   - *Answer:* (a) **6 months**, (b) **90 days**, (c) **30 days**, (d) **31 December** (LSF regularization window: 3 years).
5. **ECB MAMP & USD 1 billion ODI rule (`C6.7f6`, `C6.7f9`):** Under RBI Master Direction 11441 (amended Feb 2026), what is the general Minimum Average Maturity Period (MAMP) for ECBs, and what annual ODI amount triggers prior RBI approval even within the 400% net-worth limit?
   - *Answer:* ECB general MAMP = **3 years**; ODI financial commitment exceeding **USD 1 billion** in a financial year requires prior RBI approval.

## 7. Homework (Module C Closing Reflection)

- *"Module C is complete—from valuing Kudla Foods' first cashew roaster in C01 to closing Malnad's books and bank loan in C20. Review your own bank's last corporate-restructuring credit memo and check which three Module C rules—valuation multiple, NCLT/RBI approval, or Ind AS 103 goodwill—decided the sanction."*

## 8. Machine-Checked Coverage Table (C20)

```
lesson,step,fids,qids
C20,1,C6.5f1 C6.5f2 C6.5f7 C6.5f8 C6.5f9 C6.5f11,C1.1-40 C5.2-10 C6.3-3 C6.5-1 C6.5-2 C6.5-3 C6.5-5 C6.5-7 C6.5-8 C6.5-9 C6.5-10 C6.5-11 C6.5-12 C6.5-13
C20,2,C6.5f3 C6.5f4 C6.5f5 C6.5f6 C6.5f10,C6.5-4 C6.5-6 C6.5-14 C6.5-15 C6.5-16
C20,3,C6.6f1 C6.6f2 C6.6f3 C6.6f4 C6.6f5 C6.6f6 C6.6f7 C6.6f8,
C20,4,C6.7f1,C6.7-1
C20,5,C6.7f2 C6.7f3 C6.7f5 C6.7f9 C6.7f10,
C20,6,C6.7f4 C6.7f6 C6.7f7,
C20,7,C6.7f8,
```

---

## End-of-Pack Review (C17 to C20)

- **Does any class need something taught later?** Yes—C19's three Ind AS 103 facts (`C6.3f5`, `C6.3f6`, `C6.3f7`) belong in C20 (marked `C20,MOVE`) because C20 already teaches Ind AS 103 (`C6.5f1`–`C6.5f9`) and carries all 16 Ind AS 103 questions including `C6.5-14`..`C6.5-16` on transaction costs (`C6.3f7`). Meanwhile `C6.3-5` in C19 touches both tax neutrality and Ind AS 103, so its accounting leg is completed in C20.
- **Is any class too full?** **C19 is too full** (39 facts / 36 after moving 3 to C20, and 40 past questions across two distinct stories: deal negotiation/law vs. Income-tax Act 2025). Recommended split: **C19A = Steps 1–4** (Negotiation, Payment & Regulators) and **C19B = Steps 5–8** (Income-tax Act 2025 Neutrality, Cost Carryover & Loss Carry-Forward).
- **Is any class too thin?** **C17 is thin on past questions** (only 2 PYQs across 24 facts), though the 24 facts across alliances, holding pyramids, and PMI fill a normal class smoothly. C18 (22 facts, 25 PYQs) and C20 (29 + 3 moved = 32 facts, 20 PYQs) are well-balanced.
- **IRDAI Ind AS live-status flag (`C6.5f11`):** Before recording C20's script, verify with IRDAI whether the 1 April 2026 Ind AS rollout for insurers took effect or was deferred.

## NUMBERS WE ADDED (Part 2: C19–C20)

- *(Kudla Foods' baseline figures from `story.md` remain unchanged: sales ₹50 cr, EBITDA ₹10 cr, depreciation ₹2 cr, EBIT ₹8 cr, debt ₹10 cr, interest 10% = ₹1 cr, tax 25%, net profit ₹5.25 cr, cash ₹2 cr, 1 cr shares.)*
- **C19 (hypothetical "suppose" deal terms for Kudla Foods):** Kudla tax book value of assets ₹40 cr, illustrative offer price ₹60 cr (WDV depreciation 15%, discount rate 10% -> target tax ₹5 cr, buyer PV step-up shield ₹3 cr); amalgamation day-split 73/292 days on Kudla's ₹2 cr depreciation (₹0.40 cr / ₹1.60 cr); illustrative amalgamation legal/NCLT expenses ₹2.50 cr (₹0.50 cr/yr over 5 tax years).
- **C20 (hypothetical "suppose" closing & outbound terms for Malnad–Kudla):** 80% acquisition price ₹64 cr, Kudla net identifiable assets FV ₹70 cr, 20% NCI FV ₹15 cr, due-diligence/advisory fees ₹2 cr (Partial Goodwill ₹8 cr, Full Goodwill ₹9 cr; alternate 100% price ₹62 cr -> ₹8 cr Bargain Purchase gain); Malnad illustrative audited net worth ₹200 cr for RBI ODI 400% cap (₹800 cr ceiling vs. ₹600 cr reckoned commitment).
