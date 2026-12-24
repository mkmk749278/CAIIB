# ABFM_PLAN_C5 r1 — Part 2 (Classes C15 and C16)

## Input CSV Verification (Row Counts & Last IDs)

All CSV files for Part 2 were read in full and match the expected counts and last IDs:

- `C15_facts.csv`: **17 rows**, last ID `C5.6f7` (matches expected 17 / `C5.6f7`)
- `C15_questions.csv`: **5 rows**, last ID `C5.5-7` (matches expected 5 / `C5.5-7`)
- `C16_facts.csv`: **32 rows**, last ID `C5.9f7` (matches expected 32 / `C5.9f7`)
- `C16_questions.csv`: **37 rows**, last ID `C5.9-2` (matches expected 37 / `C5.9-2`)

This Part 2 covers **C15** and **C16** in full. Part 1 (`from_gemini_ABFM_PLAN_C5_r1_part1.md`) covers **C13** and **C14**.

---

# C15 — Paying in shares: the exchange ratio, and buying only one plant (`C5.5`, `C5.6`)

## 1. Goal & Opening

- **Goal**: Compute and evaluate merger exchange (swap) ratios across market price, EPS, book value, DDM, and Larson–Gonedes bounds, and structure a division/plant purchase as a slump sale vs. itemized asset purchase under Indian company and tax law.
- **Opening (from `story.md`)**: Picking up Akash's homework question from C14, Rohini Shenoy asks Nazeer two practical questions across Padmini's desk: "First, suppose you pay me in Malnad Provisions shares — how many Malnad shares do I get for each Kudla share, and will my earnings per share shrink? Second, what if you only want my cashew-roasting plant and not the rest of Kudla Foods?" Padmini writes two words on the board: **Swap Ratio** on the left, **Slump Sale** on the right.

## 2. Steps & 3. Depth

1. **Step 1 — What Exchange Ratio Means & the Four Basic Yardsticks (`C5.5f1`, `C5.5f2`, `C5.5f4`, `C5.5f9`, `C5.5f10`)**
   - *Link*: Before negotiating, Padmini gives Akash one unbreakable rule: **Target ALWAYS goes on top, Acquirer ALWAYS on the bottom.**
   - *Content*: Exchange (Swap) Ratio (\$\text{ER}\$) = number of acquirer shares issued for each target share. Four bases (all Target \$\div\$ Acquirer):
     1. **Market Price basis**: \$\text{ER}*{\text{market}} = P*{\text{target}} / P_{\text{acquirer}}\$ (or Offer Price per Target Share \$/ P_{\text{acquirer}}\$ when a premium is paid).
     2. **EPS basis**: \$\text{ER}*{\text{EPS}} = \text{EPS}*{\text{target}} / \text{EPS}_{\text{acquirer}}\$.
     3. **Book Value (NAV) basis**: \$\text{ER}*{\text{BV}} = \text{BVPS}*{\text{target}} / \text{BVPS}_{\text{acquirer}}\$ (used for asset-heavy, unlisted, or distressed firms; Adjusted NAV uses fair values — leads you wrong on brand/tech firms with off-balance-sheet intangibles).
     4. **Dividend Discount Model (DDM) basis**: \$\text{ER}*{\text{DDM}} = \text{Intrinsic Value}*{\text{target}} / \text{Intrinsic Value}_{\text{acquirer}}\$ by discounting expected future dividends at cost of equity (do not use raw trailing DPS without discounting growth).
     - Show the quick textbook benchmark (`C5.5f10`, Asha/Tara) on screen as a verification card alongside Malnad/Kudla.
   - *Depth*: **Asked often** — teach slowly with Malnad–Kudla numbers and drill the "Target on top" rule. *(Check after these ratios before moving to Post-Merger EPS & Larson–Gonedes.)*
2. **Step 2 — Post-Merger EPS, Accretion/Dilution & Equivalent EPS (`C5.5f3`, `C5.5f6`)**
   - *Link*: Nazeer wants to know if his EPS goes up, while Rohini wants to know what happens to *her* earnings per old Kudla share.
   - *Content*:
     - \$\text{Post-Merger EPS} = \frac{\text{PAT}_A + \text{PAT}_B + \text{After-tax Synergy}}{N_A + (\text{ER} \times N_B)}\$.
     - **Accretive vs. Dilutive rule**: Post-merger EPS rises (accretive) if Target P/E paid \$<\$ Acquirer P/E (watch the **bootstrap fallacy** — accretion alone does not prove value creation). At \$\text{ER}_{\text{EPS}} = \text{EPS}_B / \text{EPS}_A\$, combined EPS equals Acquirer's pre-merger EPS (zero day-one EPS change if no synergy).
     - **Equivalent EPS for target shareholders** (`C5.5f6`): \$\text{Post-Merger EPS} \times \text{ER}\$, compared against Target's pre-merger EPS (never compare combined EPS directly to Target's old EPS without multiplying by \$\text{ER}\$!). Same for equivalent market value: \$P_{AB} \times \text{ER}\$.
   - *Depth*: **Asked often** — teach slowly with two full calculator sums (at \$\text{ER}*{\text{market}}\$ and at \$\text{ER}*{\text{EPS}}\$).
3. **Step 3 — Larson–Gonedes (1969) Negotiation Zone & Indian Valuation Governance (`C5.5f5`, `C5.5f7`)**
   - *Link*: Nazeer asks "What is the maximum ratio I can pay without hurting my share price?" and Rohini asks "What is the minimum ratio I should accept?" — and who signs off on the final number in India?
   - *Content*: **Larson–Gonedes (1969)** (`C5.5f5`):
     - \$\text{Max ER}*A = \frac{\text{PE}*{AB}(E_A + E_B) - P_A N_A}{P_A N_B}\$ (acquirer's ceiling without price dilution).
     - \$\text{Min ER}*B = \frac{P_B N_A}{\text{PE}*{AB}(E_A + E_B) - P_B N_B}\$ (target's floor).
     - A mutually beneficial negotiation zone exists ONLY if \$\text{Max ER}_A \ge \text{Min ER}*B\$ (if combined \$\text{PE}*{AB}\$ drops too low, no stock ratio works).
     - **Indian Governance (`C5.5f7`)**: Listed-company swap ratios cannot be picked arbitrarily by the Board — India mandates a valuation report from a **Registered Valuer (s. 247 Companies Act, 2013)** PLUS a **fairness opinion from a SEBI-registered merchant banker**, alongside recommendations from the Audit Committee and Independent Directors.
   - *Depth*: **Asked once** — teach Larson–Gonedes with one clean Malnad–Kudla calculation and a 1-line card for s. 247 Registered Valuer + merchant banker fairness opinion.
4. **Step 4 — Buying One Plant: Slump Sale vs. Itemized Asset Purchase (`C5.6f1`, `C5.6f2`, `C5.6f4`)**
   - *Link*: Now Padmini turns to Rohini's second question: "Suppose Nazeer wants only Kudla's cashew-roasting plant and wants to leave unknown corporate liabilities behind."
   - *Content*: Buying a division/plant (asset deal) lets the buyer cherry-pick desired assets, leave unwanted contingent/tax liabilities behind, and get a fresh cost step-up for depreciation — though statutory liabilities like PF/gratuity of transferred workers or pending property charges can still attach (`C5.6f4`). Two structures:
     - **Slump Sale** (`C5.6f1`, `C5.6f2`): entire undertaking transferred as a going concern for a **lump-sum consideration** without assigning individual values to assets/liabilities. Assigning individual prices to land/machinery in the sale deed disqualifies slump sale treatment!
     - **Itemized Asset Purchase**: individual prices assigned to each asset.
   - *Depth*: **Never asked in CSV but in syllabus** — concise comparison card with the Kudla roasting-plant illustration.
5. **Step 5 — Tax, GST, Stamp Duty, Corporate Approval & Valuation of a Division (`C5.6f3`, `C5.6f5`, `C5.6f6`, `C5.6f7`)**
   - *Link*: Akash asks four practical closing questions on the roasting-plant deal: income tax, GST/stamp duty, shareholder approval, and discount rate.
   - *Content*:
     - **Income Tax (`C5.6f3`)**: Under **Section 77 of the Income-tax Act, 2025** (replacing old s. 50B of IT Act 1961), capital gains on a slump sale use the undertaking's **Net Worth** as deemed cost of acquisition, with **no indexation**. \$\text{Net Worth} = \text{WDV of depreciable assets} + \text{Book value of other assets (ignoring upward revaluation)} - \text{Liabilities of the undertaking}\$.
     - **GST & Stamp Duty (`C5.6f7`)**: Slump sale of a going concern is generally **exempt from GST** (Notification 12/2017-CT Rate), whereas itemized sale attracts GST on movable assets — **trap**: state **stamp duty** on immovable property under a Business Transfer Agreement (BTA) STILL applies in a slump sale!
     - **Corporate Approval (`C5.6f6`)**: Under **Section 180(1)(a) of the Companies Act, 2013**, a public company's Board cannot sell/dispose of the whole or substantially the whole of an undertaking (investment \$> 20%\$ of net worth OR generating \$\ge 20%\$ of total income in prior FY) without a **75% Special Resolution** (not Ordinary Resolution).
     - **Divisional Valuation (`C5.6f5`)**: Forecast incremental FCF of the division (adjusted for standalone overhead and working capital) discounted at the **division's risk-matched WACC** (pure-play divisional beta, not the acquirer's or conglomerate seller's overall WACC).
   - *Depth*: **Never asked in CSV but in syllabus** — crisp 4-point reference card + one quick Net Worth / Capital Gain calculation.

## 4. Confusions (5 Pairs)

1. **Target on Top vs. Acquirer on Top**: *Test* — Always divide **Target \$\div\$ Acquirer** (\$P_B / P_A\$ or \$\text{EPS}_B / \text{EPS}_A\$); inverting gives acquirer shares per target share upside down.
2. **Combined EPS vs. Target's Equivalent EPS**: *Test* — Target holders do NOT get 1 combined share each; multiply combined EPS by \$\text{ER}\$ to compare with Target's pre-merger EPS.
3. **Larson–Gonedes Max \$\text{ER}_A\$ vs. Min \$\text{ER}_B\$**: *Test* — Acquirer sets the **ceiling (Max)**; Target sets the **floor (Min)**; deal is possible only when \$\text{Max ER}_A \ge \text{Min ER}_B\$.
4. **Slump Sale vs. Itemized Asset Sale (GST & Stamp Duty)**: *Test* — Slump sale is lump sum (no individual prices) and **GST-exempt**, but immovable property STILL attracts **state stamp duty**.
5. **Slump Sale Net Worth & Revaluation Reserve**: *Test* — Under s. 77 IT Act 2025 (old s. 50B), **ignore upward revaluation reserves** and apply **no indexation**.

## 5. Mind Map

- **Centre**: Swap Ratio & Plant Purchase
  - **Exchange Ratio Bases**
    - Always Target ÷ Acquirer
    - Market price (P_B / P_A)
    - EPS (zero day-1 dilution)
    - Book value (asset-heavy)
    - DDM (discounted dividends)
  - **EPS & Bounds**
    - Accretive if P/E_B < P/E_A
    - Equiv EPS = Combined × ER
    - Larson-Gonedes (Max ≥ Min)
    - Reg Valuer + Fairness Opinion
  - **Buying One Plant**
    - Cherry-pick assets cleanly
    - Slump sale = lump sum
    - Itemized = priced assets
    - Pure-play divisional WACC
  - **Slump Sale Law & Tax**
    - s.77 IT Act 2025 (old 50B)
    - Net Worth (no revaluation)
    - No indexation allowed
    - GST exempt, stamp duty applies
    - s.180(1)(a) Special Resolution

## 6. Sums (Story Numbers, Basic Calculator, Worked Twice)

### Sum 1 — Malnad + Kudla Exchange Ratios & Post-Merger EPS

- *Setup*: Malnad Provisions (Acquirer A): PAT ₹16 crore, 2 crore shares (\$\text{EPS}_A = \text{₹}8.00\$), Market Price ₹100 (\$\text{P/E}_A = 12.5\times\$), BVPS ₹50. Kudla Foods (Target B, `story.md`): PAT ₹5.25 crore, 1 crore shares (\$\text{EPS}_B = \text{₹}5.25\$), standalone equity value ₹60/share (\$\text{P/E}_B = 11.43\times\$), BVPS ₹30. Assume zero synergy on day one.
- *Question*: Compute \$\text{ER}*{\text{market}}\$, \$\text{ER}*{\text{EPS}}\$, post-merger EPS at \$\text{ER}_{\text{market}}\$, and Rohini's equivalent EPS. *(Pause)*
- *Calculator*:
  - \$\text{ER}_{\text{market}}\$: `60 ÷ 100 = 0.60`.
  - \$\text{ER}_{\text{EPS}}\$: `5.25 ÷ 8 = 0.65625`.
  - At \$\text{ER} = 0.60\$: New shares = `1 × 0.60 = 0.60 cr`; Total shares = `2 + 0.60 = 2.60 cr`; Combined PAT = `16 + 5.25 = 21.25 cr`; Post-merger EPS = `21.25 ÷ 2.60 = 8.1731` (₹8.17).
  - Rohini's equivalent EPS: `8.1731 × 0.60 = 4.9038` (₹4.90 vs. ₹5.25 before).
- *Answer*: \$\text{ER}_{\text{market}} = \mathbf{0.60}\$, Post-merger EPS = **₹8.17** (accretive for Malnad), Rohini's equivalent EPS = **₹4.90** (diluted by ₹0.35).
- *Meaning*: Because Malnad's P/E (\$12.5\times\$) exceeds Kudla's (\$11.43\times\$), a market-price swap boosts Malnad's EPS mechanically while cutting Rohini's equivalent EPS.
- *Second check (weighted average)*: `[2 × 8 + 0.60 × (5.25 ÷ 0.60)] ÷ 2.60 = (16 + 5.25) ÷ 2.60 = ₹8.1731`. At \$\text{ER}_{\text{EPS}} = 0.65625\$: `21.25 ÷ 2.65625 = ₹8.00` exact, and Rohini's equivalent EPS = `8 × 0.65625 = ₹5.25` exact.
- *When this road leads you wrong*: Treating Malnad's ₹0.17 EPS jump as real value creation (bootstrap illusion).

### Sum 2 — Larson–Gonedes Negotiation Zone (Malnad + Kudla)

- *Question*: Using the same Malnad–Kudla figures, suppose the market assigns combined \$\text{PE}_{AB} = 12.5\times\$. Find \$\text{Max ER}_A\$ and \$\text{Min ER}_B\$. *(Pause)*
- *Calculator*:
  - Combined value \$\text{PE}_{AB}(E_A + E_B)\$: `12.5 × 21.25 = 265.625 cr`.
  - \$\text{Max ER}_A\$: `(265.625 − 200) ÷ 100 = 65.625 ÷ 100 = 0.65625`.
  - \$\text{Min ER}_B\$: `(60 × 2) ÷ (265.625 − 60) = 120 ÷ 205.625 = 0.58359`.
- *Answer*: Negotiation zone is **\$0.5836 \le \text{ER} \le 0.6563\$**.
- *Meaning*: Any ratio between 0.5836 and 0.6563 leaves both Nazeer and Rohini no worse off on share price if the \$12.5\times\$ P/E holds.
- *Second check*: At \$\text{ER} = 0.65625\$, combined shares = `2.65625 cr`; \$P_{AB} = 265.625 \div 2.65625 = \text{₹}100.00\$ (Malnad's price preserved!). At \$\text{ER} = 0.58359\$, combined shares = `2.58359 cr`; \$P_{AB} = 265.625 \div 2.58359 = \text{₹}102.8125\$; Rohini's value \$= 102.8125 \times 0.58359 = \text{₹}60.00\$ (Kudla's price preserved!).
- *When this road leads you wrong*: Assuming \$\text{PE}_{AB}\$ stays at \$12.5\times\$ when the market actually re-rates the combined P/E lower.

### Sum 3 — Slump Sale Net Worth & Capital Gain (Kudla's Cashew Roasting Plant)

- *Question*: Suppose Nazeer buys only Kudla's roasting plant in a lump-sum slump sale for **₹35 crore**. The plant has WDV of machinery ₹18 crore, book value of land/inventory ₹12 crore (excluding an upward revaluation reserve of ₹5 crore), and transferred unit liabilities of ₹6 crore. Find Net Worth and Capital Gain under s. 77 IT Act 2025. *(Pause)*
- *Calculator*: Net Worth = `18 + 12 − 6 = 24`. Capital Gain = `35 − 24 = 11`.
- *Answer*: Net Worth = **₹24 crore**; Capital Gain = **₹11 crore** (no indexation).
- *Meaning*: The ₹5 crore upward revaluation reserve is ignored by law, so taxable gain is ₹11 crore, not ₹6 crore.
- *Second check*: Total qualifying assets `30` minus liabilities `6` = `24`; `35 − 24 = ₹11 crore`.
- *When this road leads you wrong*: Assigning separate prices to machinery and land in the BTA, which destroys slump-sale status and triggers GST on movable assets.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Kalinga Forgings Limited & Rourkela Precision Gears Limited (Cuttack, Odisha)

**Kalinga Forgings Limited**, a listed auto-components manufacturer in Cuttack (CEO **Biswajit Mohanty**, finance head **Sujata Panda**), has PAT ₹40 crore, 5 crore shares (EPS ₹8.00), market price ₹120 (P/E \$15\times\$), and BVPS ₹60. It proposes a share-swap merger with listed **Rourkela Precision Gears Limited** (PAT ₹12 crore, 2 crore shares, EPS ₹6.00, market price ₹60, P/E \$10\times\$, BVPS ₹30), assuming zero day-one synergy. Separately, Kalinga's Board considers selling its non-core foundry division (which generated 24% of Kalinga's prior-year total income) as a going concern for a lump sum of ₹50 crore. The foundry has WDV of depreciable assets ₹22 crore, book value of other assets ₹16 crore (excluding ₹7 crore upward revaluation reserve), and liabilities ₹8 crore.

**Questions (1 mark each)**:

1. Compute the exchange ratio on Market Price basis and on EPS basis.
   - *Answer*: \$\text{ER}*{\text{market}} = 60 / 120 = \mathbf{0.50}\$; \$\text{ER}*{\text{EPS}} = 6 / 8 = \mathbf{0.75}\$.
2. At \$\text{ER}_{\text{market}} = 0.50\$, compute Kalinga's post-merger EPS and Rourkela shareholders' equivalent EPS.
   - *Answer*: New shares \$= 2 \times 0.50 = 1\text{ cr}\$; total shares \$= 5 + 1 = 6\text{ cr}\$; combined PAT \$= 40 + 12 = \text{₹}52\text{ cr}\$; Post-merger EPS \$= 52 / 6 = \mathbf{\text{₹}8.67}\$. Rourkela equivalent EPS \$= 8.6667 \times 0.50 = \mathbf{\text{₹}4.33}\$ (down from ₹6.00).
3. At \$\text{ER}_{\text{EPS}} = 0.75\$, what will Kalinga's post-merger EPS be?
   - *Answer*: New shares \$= 2 \times 0.75 = 1.5\text{ cr}\$; total shares \$= 6.5\text{ cr}\$; Post-merger EPS \$= 52 / 6.5 = \mathbf{\text{₹}8.00}\$ (zero immediate dilution).
4. Can Kalinga's Board approve the foundry slump sale via an Ordinary Resolution? Cite the governing section.
   - *Answer*: **No.** Because the foundry generates \$\ge 20%\$ of total income (24%), it is an "undertaking" under **Section 180(1)(a) of the Companies Act, 2013**, requiring a **75% Special Resolution**.
5. Compute the foundry's Net Worth and taxable capital gain under Section 77 of the Income-tax Act, 2025 (old s. 50B).
   - *Answer*: Net Worth \$= 22 + 16 - 8 = \mathbf{\text{₹}30\text{ crore}}\$ (₹7 crore revaluation reserve ignored). Capital Gain \$= 50 - 30 = \mathbf{\text{₹}20\text{ crore}}\$ (no indexation).

### 5 Past-Exam Style Questions (Untouched Points)

1. **Indian Swap-Ratio Sign-Off**: For a listed-company merger in India, which two independent external sign-offs are mandatory for the swap ratio?
   - *Answer*: A valuation report from a **Registered Valuer** (s. 247 Companies Act, 2013) AND a **fairness opinion from a SEBI-registered merchant banker** (plus Audit Committee and Independent Directors' recommendation).
2. **DDM Exchange Ratio**: Under the Dividend Discount Model (DDM) basis for exchange ratio, how is each firm's value per share determined?
   - *Answer*: By discounting expected future dividends at the firm's cost of equity (not by taking raw trailing DPS), then taking \$\text{Value}*{\text{target}} / \text{Value}*{\text{acquirer}}\$.
3. **Slump Sale GST vs. Stamp Duty**: A company transfers a manufacturing division as a going concern for a lump sum under a Business Transfer Agreement that includes factory land. Which indirect tax is generally exempt and which levy still applies?
   - *Answer*: **GST** is generally exempt (Notification 12/2017-CT Rate), but **state stamp duty** on immovable property conveyance still applies.
4. **Disqualifying Slump Sale**: What happens if the buyer and seller assign individual prices to land, machinery, and inventory inside the Business Transfer Agreement?
   - *Answer*: It disqualifies slump-sale treatment and turns the deal into an **itemized asset purchase**, triggering itemized capital gains and GST on movable assets.
5. **Discount Rate for a Standalone Division**: A low-risk utility acquires a high-risk specialty-chemicals plant from a conglomerate. Which WACC should the acquirer use to discount the plant's incremental free cash flows?
   - *Answer*: The **division's own risk-matched WACC** (using a pure-play divisional beta), NOT the acquirer's utility WACC or the conglomerate seller's overall WACC.

## 8. Homework

- **Question**: Suppose Rohini turns down Nazeer's offer, or suppose a listed company's Board refuses to sell — how does a hostile bidder try to take over anyway, how can the target defend itself, and can Nazeer ask Mandovi Bank to fund a 75%-debt Leveraged Buyout of Kudla's shares? *(Answered inside C16's opening story.)*

## Machine-Check CSV (C15)

```
lesson,step,fids,qids
C15,1,C5.5f1 C5.5f2 C5.5f4 C5.5f9 C5.5f10,C5.5-1 C5.5-5 C5.5-6
C15,2,C5.5f3 C5.5f6,C5.5-2 C5.5-7
C15,3,C5.5f5 C5.5f7,
C15,4,C5.6f1 C5.6f2 C5.6f4,
C15,5,C5.6f3 C5.6f5 C5.6f6 C5.6f7,
C15,SAME,C5.5f8,
```

*Note*: `C5.5f8` (`SAME`) repeats the Larson–Gonedes max/min exchange ratio already stated in `C5.5f5`.

---

# C16 — Takeovers, buyouts on borrowed money, and who finances them (`C5.7`, `C5.8`, `C5.9`)

## 1. Goal & Opening

- **Goal**: Master hostile takeover defences and SEBI (SAST) Regulations 2011 rules, evaluate Leveraged Buyout (LBO/MBO/MBI) structures and Indian lending limits, and compare acquisition financing instruments.
- **Opening (from `story.md`)**: Picking up Akash's homework question from C15, Nazeer leans forward in Mandovi Bank's conference room: "Suppose Rohini says no — or suppose instead of Kudla, Malnad tries to take over a listed competitor whose Board resists. And for Kudla, can Mandovi Bank lend me 70% of the price secured against Kudla's own cashew factory and cash flows?" Akash freezes; Padmini shakes her head gently: "Today we cover three walls every Indian banker must know by heart — hostile takeovers under SEBI SAST, leveraged buyouts and why Indian banks cannot fund share purchases, and the full menu of acquisition finance."

## 2. Steps & 3. Depth

1. **Step 1 — Friendly vs. Hostile Takeovers & Pre-Bid (Preventive) Defences (`C5.7f1`, `C5.7f4`, `C5.7f6`, `C5.7f10`, `C5.7f11`, `C5.7f12`, `C5.7f13`, `C5.7f16`, `C5.7f17`)**
   - *Link*: When a target Board refuses to negotiate, the bidder bypasses the Board via a tender offer or proxy fight — what walls can the target build *before* a bid arrives?
   - *Content*:
     - **Friendly vs. Hostile (`C5.7f6`)**: Friendly = negotiated with target Board; Hostile = bypasses unwilling Board via tender offer or proxy fight (trap: friendly deals crossing 25% still trigger a SEBI open offer!).
     - **Poison Pill (Shareholder Rights Plan)** (`C5.7f1`, `C5.7f10`, `C5.7f17`): triggers early when raider crosses **10%–20%** (e.g., Twitter's 15% flip-in plan in April 2022). Two variants: **Flip-in** (existing target holders *excluding bidder* buy extra target shares at a discount) vs. **Flip-over** (target holders buy *acquirer* shares at a discount post-takeover). In India, flip-in pills face legal hurdles under Companies Act/SEBI preferential allotment & pricing rules.
     - **Poison Put** (`C5.7f1`, `C5.7f11`, `C5.7f13`): pre-offer bond covenant giving **bondholders** the right to demand immediate repayment upon change of control (distinct from issuer-callable bonds).
     - **Golden Parachute** (`C5.7f1`, `C5.7f12`, `C5.7f16`): heavy executive severance/accelerated equity vesting on CoC. **Single-trigger** = pays on CoC alone; **Double-trigger** (dominant in US) = pays only on CoC + involuntary termination without cause (US IRC s. 280G/4999 imposes 20% excise tax \$\ge 3\times\$ base). **India Companies Act 2013 s. 202**: restricts loss-of-office pay to **MD / WTD / Manager only** (NOT non-executive directors), capped at **shorter of remainder of term or 3 years** at 3-year average; barred on voluntary resignation (non-amalgamation), fraud, s. 167 vacation, or instigating termination (and nil if director continues in amalgamated entity).
     - **Shark Repellents & Dual-Class Shares** (`C5.7f4`, `C5.7f11`): staggered board, **supermajority provisions (70%–90%)**, strategic incorporation, dual-class voting shares.
   - *Depth*: **Asked often** (Poison Pill, Poison Put, Golden Parachute recalled across 15+ exam cycles!) — teach slowly with clear memory hooks (`Pill = equity dilution`, `Put = bond repayment`, `Parachute = CEO severance`).
2. **Step 2 — Post-Bid (Active) Defences, Board Neutrality & Risk Arbitrage (`C5.7f5`, `C5.7f7`, `C5.7f15`)**
   - *Link*: Once a hostile bid lands on the table, what can the target Board do — and what stops Indian Boards from selling the factory overnight?
   - *Content*:
     - **Active Post-Bid Defences (`C5.7f5`)**: **White Knight** (friendly rival acquires control), **White Squire** (friendly minority blocking stake without taking control), **Pac-Man** (target counter-bids for the raider), **Crown Jewel** (selling prized assets), **Greenmail** (buying back raider's shares at a premium — restricted in India by s. 68 buy-back norms & SEBI rules).
     - **Indian Board Neutrality (`C5.7f7`)**: Under **SEBI SAST Regulation 26**, once a public announcement of an open offer is made, the target Board CANNOT alienate material assets, issue new shares, or do buy-backs without a **shareholder Special Resolution via postal ballot** (no unilateral US/Delaware-style crown-jewel defence).
     - **Risk Arbitrage / Merger Arbitrage (`C5.7f15`)**: Event-driven strategy capturing the spread between market price and offer price — **long target** in cash deals; **long target + short acquirer** in stock-for-stock deals. NOT risk-free: deal collapse causes sharp left-tail losses.
   - *Depth*: **Asked often** (defences & risk arbitrage) — teach clearly with White Knight vs. White Squire contrast and Reg 26 check.
3. **Step 3 — SEBI (SAST) Regulations, 2011: Triggers, Disclosures, Pricing, Escrow & Settlement (`C5.7f2`, `C5.7f3`, `C5.7f8`, `C5.7f9`, `C5.7f14`, `C5.7f18`)**
   - *Link*: Whether a listed takeover is friendly or hostile, SEBI's rulebook governs every rupee and every working day.
   - *Content (taught as an ordered timeline story with hook **D-T-P-E-S** — **D**isclose, **T**rigger, **P**rice, **E**scrow, **S**ettle)*:
     1. **Disclose** (Reg 29): \$\ge 5%\$ shareholding within **2 working days**; every \$\pm 2%\$ change thereafter (Reg 31: promoter encumbrances/pledges).
     2. **Trigger** (Regs 3, 4, 6, 7): **25%** voting rights (with PACs) triggers mandatory open offer for **\$\ge 26%\$** additional shares (trap: old 1997 code was 15% / 20%). Creeping acquisition (Reg 3(2)): holders between 25% and 75% may add up to **5% per FY** without triggering an open offer. Voluntary open offer (Reg 6): min **10%**. Control (Reg 4) also triggers open offer.
     3. **Price** (Reg 8(2), frequently traded): **HIGHEST of 4** — (a) highest negotiated price, (b) 52-week VWAP paid by acquirer/PACs, (c) 26-week highest price paid by acquirer/PACs, (d) **60-trading-day VWAMP** on highest-volume exchange (not simple average!).
     4. **Escrow** (Reg 17): created **\$\ge 2\$ working days before Detailed Public Statement (DPS)** — **25% of first ₹500 crore + 10% of balance** (min **1% cash** if using BG/securities; conditional offer = higher of 100% of min acceptance or 50% of total; indirect Reg 13(2)(e) = 100% escrow).
     5. **Settle** (SEBI Circular 13 Apr 2015 + Reg 18(6A), 18(8), 18(10), 18(11A)): tendered & settled via **Stock Exchange Mechanism (Acquisition Window)**; tendering period = **10 working days** (Reg 18(8)); payment within **10 working days** after tendering closes (Reg 18(10)); delay attracts **10% p.a. interest** (Reg 18(11A)).
   - *Depth*: **Asked often** — teach slowly using the **D-T-P-E-S** timeline and one worked Reg 17 escrow calculation.
2. **Step 4 — Leveraged Buyouts (LBO), MBO, MBI & Ideal Target Traits (`C5.8f1`, `C5.8f2`, `C5.8f3`, `C5.8f4`)**
   - *Link*: Now Padmini answers Nazeer's second question: "What is a Leveraged Buyout, and would Kudla Foods even qualify?"
   - *Content*: **LBO** (`C5.8f1`, `C5.8f2`) = acquiring a company using high debt (**typically 60%–80% debt**) secured primarily by the **target's own assets and future cash flows**. **MBO** (Management Buyout) = LBO led by *existing/incumbent* management; **MBI** (Management Buy-In) = led by *outside* managers. **Ideal LBO target** (`C5.8f3`): stable, predictable cash flows, low existing debt, strong tangible collateral, low capex, cost-cutting/non-core divestment upside (NOT cyclical or cash-burning R&D startups — Kudla's steady cashew cash flows fit the textbook profile!). **Capital structure layers** (`C5.8f4`): Senior Secured Bank Debt (first lien, lowest cost) \$\rightarrow\$ Subordinated/Mezzanine Debt (higher coupon + warrants/PIK) \$\rightarrow\$ Sponsor Equity (20%–35%). Three value-creation levers: deleveraging (debt paydown), EBITDA growth, exit multiple expansion.
   - *Depth*: **Asked often** (LBO & MBO recalled across 7 questions) — teach slowly with Kudla's steady cash flows vs. a cyclical startup.
3. **Step 5 — LBO Returns (MOIC / IRR), Risk Magnification & Indian Legal/RBI Roadblocks (`C5.8f5`, `C5.8f6`, `C5.8f7`)**
   - *Link*: Akash pulls out Mandovi Bank's credit policy: "Even if Kudla looks like an ideal LBO target, can an Indian public company pledge its assets for its own share purchase — and can Mandovi Bank legally lend?"
   - *Content*:
     - **Returns & Risk (`C5.8f6`, `C5.8f7`)**: Evaluated over a 3–7 year exit horizon (IPO, strategic sale, secondary buyout) via **Equity IRR** and **MOIC** \$= \text{Exit Equity Value} / \text{Initial Sponsor Equity}\$ (remember: \$\text{Exit Equity Value} = \text{Exit EV} - \text{Remaining Net Debt}\$!). Dividend recapitalization extracts cash mid-hold. High debt magnifies equity ROE in good times (interest tax shield + fixed debt cost; Jensen 1989 free-cash-flow discipline) but leaves **business risk unchanged** while sharply raising **financial distress/bankruptcy risk**.
     - **India's Two Roadblocks (`C5.8f5`)**: (1) **Section 67(2) of the Companies Act, 2013** bars **public companies** from giving financial assistance to buy their own shares (private companies are exempt); (2) **RBI bars Indian commercial banks** from lending for domestic equity share acquisitions (narrow exceptions only) — hence Indian LBOs often use NBFC/NCD/AIF debt at an SPV followed by a reverse merger.
   - *Depth*: **Asked often** — teach slowly; this directly answers Akash's credit-officer dilemma at Mandovi Bank!
2. **Step 6 — The Full Menu of Acquisition Financing (`C5.9f1`, `C5.9f2`, `C5.9f3`, `C5.9f4`, `C5.9f5`, `C5.9f6`, `C5.9f7`)**
   - *Link*: Since Mandovi Bank cannot fund domestic equity shares directly, how *do* acquirers finance M&A deals?
   - *Content*:
     - **Sources (`C5.9f1`, `C5.9f2`)**: Internal cash/reserves, equity (stock swap, QIP, rights), senior debt (term loans/NCDs), mezzanine/hybrids (convertibles, preference shares), and seller financing/earn-outs.
     - **Bridge Loans (`C5.9f3`)**: Short-term interim debt (**6–18 months**) with step-up rates & commitment fees to close fast until permanent long-term debt/equity take-out replaces it (temporary — NOT permanent mezzanine!).
     - **Mezzanine Financing (`C5.9f4`)**: Subordinated/unsecured or second-lien debt (or preferred equity) + **equity kickers** (warrants/conversion), bullet repayment, PIK or cash coupon; fills gap between senior debt and common equity.
     - **ECB Rule (`C5.9f5`)**: Under RBI's ECB Master Direction (MAMP **3 years**), ECB **cannot** fund domestic Indian equity investment (restricted end-use), though it can fund permitted **overseas** acquisitions under ODI rules.
     - **Seller Financing & Earn-Outs (`C5.9f6`)**: Deferred consideration, seller notes, roll-over equity, or milestone earn-outs reduce upfront cash and signal seller confidence (watch post-closing accounting/control disputes and buyer indemnity set-off rights).
     - **Trade-offs (`C5.9f7`)**: Debt keeps voting control and adds tax shields but raises default risk; equity avoids fixed interest but dilutes voting control — never pick purely on initial EPS without checking credit rating and interest coverage.
   - *Depth*: **Asked once** per instrument (financing menu asked 4 times) — crisp comparison table + 1-line ECB/bridge/mezzanine traps.

## 4. Confusions (5 Pairs)

1. **Poison Pill vs. Poison Put vs. Golden Parachute**: *Test* — Pill = **equity** dilution rights (flip-in target / flip-over acquirer); Put = **bondholder** early-repayment right; Parachute = **CEO/MD** severance (India s. 202 cap).
2. **Pre-Bid (Preventive) vs. Post-Bid (Active) Defences**: *Test* — Poison Pill, Poison Put, Golden Parachute, Shark Repellents are built **before** a bid; White Knight, White Squire, Pac-Man, Crown Jewel, Greenmail happen **after** a bid.
3. **White Knight vs. White Squire**: *Test* — White Knight buys **control**; White Squire buys a friendly **minority blocking stake** without taking control.
4. **SEBI SAST 2011 vs. Old 1997 Code (and 5% Disclosure vs. 25% Trigger)**: *Test* — Today's SAST 2011 = **25% trigger / 26% open offer** (old 1997 = 15%/20%); **5%** is only the Reg 29 disclosure threshold (within 2 working days).
5. **Bridge Loan vs. Mezzanine Debt (and Domestic vs. Overseas ECB)**: *Test* — Bridge = **temporary 6–18 mo** take-out loan; Mezzanine = **subordinated/second-lien** debt with equity kickers. ECB can fund **overseas ODI**, NOT domestic Indian equity shares.

## 5. Mind Map

- **Centre**: Takeovers, LBOs & Financing
  - **Pre-Bid Defences**
    - Poison Pill (10–20%, flip-in/over)
    - Poison Put (bond repayment)
    - Golden Parachute (s.202 cap)
    - Shark Repellents (70–90%)
  - **Post-Bid & Arbitrage**
    - White Knight vs Squire
    - Pac-Man, Crown Jewel, Greenmail
    - SEBI Reg 26 neutrality
    - Risk arbitrage (not risk-free)
  - **SEBI SAST 2011**
    - 5% disclose (2 working days)
    - 25% trigger → 26% offer
    - 5% creeping; 10% voluntary
    - Reg 8(2) highest of 4
    - Reg 17 escrow (25%+10%)
    - Reg 18 (10+10 days, 10% int)
  - **LBO / MBO / MBI**
    - 60–80% target-backed debt
    - Stable cash-flow target
    - Senior → Mezz → Equity
    - MOIC = Exit Equity / Equity
    - India: s.67(2) & RBI bar
  - **Acquisition Finance**
    - Cash, equity, senior debt
    - Bridge (6–18 mo temp)
    - Mezzanine (kickers, 2nd lien)
    - ECB (3-yr MAMP; ODI only)
    - Seller notes & earn-outs

## 6. Sums (Basic Calculator, Worked Twice)

### Sum 1 — SEBI SAST Regulation 17 Tiered Escrow Calculation

- *Question*: Suppose a listed acquirer makes a mandatory open offer with total consideration of **₹800 crore**. Compute the required Regulation 17 escrow amount and the minimum cash component if Bank Guarantee/securities are used. *(Pause)*
- *Calculator*:
  - First ₹500 crore at 25%: `500 × 25 % = 125`.
  - Balance: `800 − 500 = 300`; at 10%: `300 × 10 % = 30`.
  - Total Escrow: `125 + 30 = 155`.
  - Minimum cash component (1% of total): `800 × 1 % = 8`.
- *Answer*: Total Escrow = **₹155 crore** (created \$\ge 2\$ working days before DPS); minimum cash component = **₹8 crore**.
- *Meaning*: Tiered escrow lowers upfront lock-up on large offers compared to a flat 25% (which would wrongly give ₹200 crore).
- *Second check*: `0.25 × 500 + 0.10 × 300 = 125 + 30 = ₹155 crore` (`155 ÷ 800 = 19.375%` effective rate).
- *When this road leads you wrong*: Applying 25% flat on the entire ₹800 crore, or forgetting that indirect acquisitions under Reg 13(2)(e) require 100% escrow.

### Sum 2 — LBO Exit Equity Value, MOIC & Approximate Equity IRR

- *Question*: Suppose a PE fund buys a steady ₹100 crore target using ₹70 crore debt and ₹30 crore sponsor equity. Five years later, it exits at an Enterprise Value of ₹140 crore with ₹50 crore of remaining net debt. Compute Exit Equity Value, MOIC, and check an approximate Equity IRR of 24.57%. *(Pause)*
- *Calculator*:
  - Exit Equity Value: `140 − 50 = 90`.
  - MOIC: `90 ÷ 30 = 3.0`.
  - IRR verification on basic calculator (`×` five times): `1.2457 × 1.2457 × 1.2457 × 1.2457 × 1.2457 = 2.9997 ≈ 3.00`.
- *Answer*: Exit Equity Value = **₹90 crore**, MOIC = **3.0×**, Equity IRR \$\approx \mathbf{24.57%}\$.
- *Meaning*: Paying down ₹20 crore of debt plus growing EV by ₹40 crore tripled sponsor equity from ₹30 crore to ₹90 crore.
- *Second check*: Equity gain \$= (140 - 100) + (70 - 50) = 40 + 20 = \text{₹}60\text{ crore}\$; \$\text{Exit Equity} = 30 + 60 = \text{₹}90\text{ crore}\$; \$90 / 30 = 3.0\times\$.
- *When this road leads you wrong*: Dividing Exit EV (₹140 crore) directly by initial equity (₹30 crore = \$4.67\times\$) without subtracting the ₹50 crore remaining net debt!

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Malabar Spices & Extracts Limited (Kochi, Kerala)

**Malabar Spices & Extracts Limited**, a listed spice-oleoresin exporter in Kochi (promoter **Thomas Kurian**, CFO **Lakshmi Menon**), sees **Surya Agro Holdings** acquire 26% of its voting equity in an unsolicited move, triggering a mandatory open offer under SEBI (SAST) Regulations, 2011 for total offer consideration of **₹600 crore**. Upon public announcement of the open offer, Malabar's Board urgently proposes selling its prized Kochi extraction unit (Crown Jewel defence) by a simple Board resolution, and simultaneously considers granting its non-executive chairman a 5-year severance package as a golden parachute. Meanwhile, a separate PE fund, **Kochi Credit Fund**, explores a ₹120 crore buyout of a private spice-packaging firm using ₹84 crore debt and ₹36 crore equity, targeting an exit Enterprise Value of ₹180 crore with ₹36 crore remaining net debt.

**Questions (1 mark each)**:

1. What minimum percentage of additional shares must Surya Agro offer, and how much Regulation 17 escrow must it deposit at least 2 working days before the Detailed Public Statement?
   - *Answer*: Minimum **26%** mandatory open offer (Reg 7(1)). Escrow \$= 25% \text{ of } 500 + 10% \text{ of } 100 = 125 + 10 = \mathbf{\text{₹}135\text{ crore}}\$ (min 1% cash = ₹6 crore if using BG/securities).
2. Can Malabar's Board lawfully sell its Kochi extraction unit by a Board resolution after the open-offer public announcement? Cite the rule.
   - *Answer*: **No.** Under **SEBI SAST Regulation 26 (board neutrality)**, once a public announcement is made, the Board is barred from alienating material assets without a **shareholder Special Resolution via postal ballot**.
3. Is the proposed 5-year severance package for Malabar's *non-executive chairman* lawful under Section 202 of the Companies Act, 2013?
   - *Answer*: **No.** Section 202 permits loss-of-office compensation ONLY for **MD, Whole-Time Director (WTD), or Manager** (NOT non-executive directors) and caps it at the shorter of remainder of term or **3 years** (at 3-year average remuneration).
4. Compute Kochi Credit Fund's Exit Equity Value and MOIC on the packaging-firm buyout.
   - *Answer*: Exit Equity Value \$= 180 - 36 = \mathbf{\text{₹}144\text{ crore}}\$; MOIC \$= 144 / 36 = \mathbf{4.0\times}\$.
5. Can an Indian commercial bank finance the ₹84 crore equity-share purchase in Kochi Credit Fund's domestic LBO? Why or why not?
   - *Answer*: **No.** **RBI restricts Indian commercial banks** from lending for domestic equity share acquisitions (and for public-company targets, **s. 67(2) Companies Act, 2013** also bars financial assistance to buy own shares); domestic LBOs therefore rely on NBFC/NCD/AIF debt at an SPV.

### 5 Past-Exam Style Questions (Untouched Points)

1. **SEBI SAST Open-Offer Settlement Timeline**: Under SEBI SAST Regulations 2011, how long does the tendering period stay open, within how many working days must accepted shares be paid for, and what interest applies on delay?
   - *Answer*: Tendering period = **10 working days** (Reg 18(8)); payment within **10 working days** after tendering closes (Reg 18(10)); delayed payment attracts **10% p.a. interest** (Reg 18(11A)), settled via the Stock Exchange Acquisition Window (Reg 18(6A)).
2. **Minimum Open-Offer Price (Frequently Traded)**: Under SEBI SAST Regulation 8(2), what are the four price benchmarks whose *highest* sets the minimum open-offer price?
   - *Answer*: (a) Highest negotiated price under the agreement, (b) 52-week VWAP paid by acquirer/PACs, (c) 26-week highest price paid by acquirer/PACs, and (d) **60-trading-day VWAMP** on the stock exchange with maximum volume.
3. **Flip-In vs. Flip-Over Poison Pill**: How does a flip-in poison pill differ from a flip-over poison pill?
   - *Answer*: **Flip-in** lets existing *target* shareholders (excluding the bidder) buy extra *target* shares at a discount; **Flip-over** lets target shareholders buy *acquirer* shares at a discount after the takeover.
4. **ECB End-Use Restriction**: Can an Indian company raise External Commercial Borrowings (ECB, 3-year MAMP) to acquire equity shares of a domestic Indian competitor?
   - *Answer*: **No.** Domestic equity / capital-market investment is a restricted end-use under RBI's ECB Master Direction, though ECB may fund permitted **overseas** acquisitions under ODI rules.
5. **Bridge Loan vs. Mezzanine Financing**: How does a bridge loan differ from mezzanine financing in M&A?
   - *Answer*: A **bridge loan** is short-term interim debt (**6–18 months**) with step-up rates meant to be refinanced quickly by permanent debt/equity; **mezzanine financing** is longer-term subordinated/second-lien debt (or preferred equity) with **equity kickers** (warrants/conversion) and bullet repayment.

## 8. Homework

- **Question**: Suppose Nazeer and Rohini decide a full merger is too big a leap — how can two companies team up in a "half-marriage" (joint venture or strategic alliance), or how can a company split off a division cleanly through a demerger? *(Answered inside C17's opening story.)*

## Machine-Check CSV (C16)

```
lesson,step,fids,qids
C16,1,C5.7f1 C5.7f4 C5.7f6 C5.7f10 C5.7f11 C5.7f12 C5.7f13 C5.7f16 C5.7f17,C5.1-19 C5.7-1 C5.7-2 C5.7-3 C5.7-4 C5.7-7 C5.7-8 C5.7-9 C5.7-10 C5.7-11 C5.7-12 C5.7-13 C5.7-14 C5.7-15 C5.7-16 C5.7-17 C5.7-19 C5.7-21 C5.7-22 C5.7-24 C5.7-25
C16,2,C5.7f5 C5.7f7 C5.7f15,C5.7-20
C16,3,C5.7f2 C5.7f3 C5.7f8 C5.7f9 C5.7f14 C5.7f18,C5.2-9 C5.7-5 C5.7-6 C5.7-18
C16,4,C5.8f1 C5.8f2 C5.8f3 C5.8f4,C5.8-1 C5.8-2 C5.8-3 C5.8-4 C5.8-7
C16,5,C5.8f5 C5.8f6 C5.8f7,C5.8-5 C5.8-6
C16,6,C5.9f1 C5.9f2 C5.9f3 C5.9f4 C5.9f5 C5.9f6 C5.9f7,C5.1-18 C5.6-1 C5.9-1 C5.9-2
```

---

## Closing Notes (Part 2 — C15 & C16)

### NUMBERS WE ADDED (for reuse in C17–C20)

- **C15 — Malnad Provisions Limited** (building on C14's 2 crore shares, market price ₹100): Added PAT = ₹16 crore (\$\text{EPS}_A = \text{₹}8.00\$, \$\text{P/E}_A = 12.5\times\$) and BVPS = ₹50.
- **C15 — Kudla Foods Limited** (building on `story.md` PAT ₹5.25 crore, 1 crore shares, and C14's \$V_B = \text{₹}60\text{ crore}\$): Added BVPS = ₹30; hypothetical ("suppose") cashew-roasting plant slump-sale illustration = lump sum ₹35 crore, WDV ₹18 crore, other assets ₹12 crore (excluding ₹5 crore upward revaluation reserve), unit liabilities ₹6 crore (Net Worth ₹24 crore, Capital Gain ₹11 crore).
- **C16 — Hypothetical SEBI Escrow & LBO Illustrations**: Open-offer escrow example ₹800 crore (escrow ₹155 crore, min cash ₹8 crore); LBO example ₹100 crore target (₹70 crore debt + ₹30 crore equity; 5-year Exit EV ₹140 crore, net debt ₹50 crore → MOIC \$3.0\times\$, IRR \$\approx 24.57%\$).

### Forward-Dependency & Class Load Notes

- **Need something taught later?** Neither C15 nor C16 depends on later classes; C16's RBI/s. 67(2) lending restrictions set up the bank-loan credit appraisal in **C20** ("the bank's own loan").
- **Too full or too thin?** **C15** (17 facts, 5 past questions — with `C5.6` having 0 past questions) is on the lighter side, which gives breathing room for the 3 worked sums (swap ratios, Larson–Gonedes, slump-sale Net Worth). **C16** (32 facts, 37 past questions across 3 distinct topics) is dense — while under 35 facts, if recording runs long we recommend splitting at **Steps 1–3 (Takeovers & SEBI SAST, 18 facts)** and **Steps 4–6 (LBOs & Acquisition Financing, 14 facts)**.
