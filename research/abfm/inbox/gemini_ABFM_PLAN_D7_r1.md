# ABFM_PLAN_D7 r1 — Part 1 (Classes D23 and D24)

## Input CSV Verification (Row Counts & Last IDs)

All eight CSV files in `ABFM_PLAN_D7/` were read in full and match the expected counts and last IDs:

- `D23_facts.csv`: **26 rows**, last ID `D7.6f10` (matches expected 26 / `D7.6f10`)
- `D23_questions.csv`: **39 rows**, last ID `D7.9-7` (matches expected 39 / `D7.9-7`)
- `D24_facts.csv`: **38 rows**, last ID `D7.9f9` (matches expected 38 / `D7.9f9`)
- `D24_questions.csv`: **40 rows**, last ID `D7.9-8` (matches expected 40 / `D7.9-8`)
- `D25_facts.csv`: **21 rows**, last ID `D7.13f9` (matches expected 21 / `D7.13f9`)
- `D25_questions.csv`: **5 rows**, last ID `D7.13-3` (matches expected 5 / `D7.13-3`)
- `D26_facts.csv`: **28 rows**, last ID `D7.12f9` (matches expected 28 / `D7.12f9`)
- `D26_questions.csv`: **18 rows**, last ID `D7.12-5` (matches expected 18 / `D7.12-5`)

This Part 1 covers **D23** and **D24** in full. Part 2 (`from_gemini_ABFM_PLAN_D7_r1_part2.md`) covers **D25** and **D26**.

---

# D23 — The company with no business: what a SPAC is, its good side and its bad side (`D7.1`, `D7.2`, `D7.6`)

## 1. Goal & Opening

- **Goal**: Define a SPAC and distinguish it from an SPV and a traditional IPO, state clearly what India allows today (GIFT City IFSCA vs. no domestic SEBI SPAC regime), and weigh every SPAC advantage, disadvantage, and investor redemption right.
- **Opening (from `story.md`)**: **Thulir Dryers Private Limited** (Coimbatore; sales ₹6 crore, loss ₹0.50 crore, 10 lakh founder shares, looking for ₹10 crore) has just received a surprising email from an overseas sponsor group asking: "Suppose in a few years you want to list abroad fast — would you consider merging with a **SPAC**?" Yazhini reads the letter aloud, baffled: "A listed company with zero factory, zero sales, and only a pile of cash?" Kabir frowns and checks the legal status in India, while Swathi (Mandovi Bank officer) turns to Mr. Ponnappa: "Wait — how is a company with no business allowed to list on a stock exchange, is that even legal in India today, and what is the catch?"

## 2. Steps & 3. Depth

1. **Step 1 — What a SPAC Is & Its Core Characteristics (`D7.6f1`, `D7.6f2`, `D7.6f3`, `D7.6f4`, `D7.6f5`, `D7.6f10`)**
   - *Link*: Mr. Ponnappa answers Yazhini's first question: what exactly is a Special Purpose Acquisition Company?
   - *Content*:
     - **Full form & Core Definition (`D7.6f10`, `D7.6f1`)**: **SPAC = Special Purpose Acquisition Company** — a listed **"blank-check" shell company** with **zero commercial operations**, zero operating revenue, and **no pre-identified target** at IPO (secretly agreeing on a target pre-IPO violates SEC and IFSCA rules!). Its sole asset is cash in a ring-fenced trust/escrow account. *(Note: do not confuse with SFAC = Small Farmers' Agribusiness Consortium.)*
     - **Unit-Based IPO (`D7.6f2`)**: US benchmark = **\$10/unit** (1 Class A common share + fraction of a redeemable warrant like 1/2 or 1/3, trading under `.U` before splitting). Under **IFSCA Reg. 54(13)(a)**, max **1 warrant per equity share**.
     - **Finite Lifespan (`D7.6f3`)**: Mandatory self-liquidation timer — typically **18–24 months** in US; under **IFSCA (Listing) Regulations, 2024 Reg. 54(8)** (amended Oct 2025), max **36 months** from listing (no operating company has this timer!).
     - **Built-In Redemption Option (`D7.6f4`)**: Public shareholders hold a pre-merger "money-back guarantee" to redeem shares for pro-rata trust cash + accrued interest. *(Critical US vs. India/IFSCA rule: in the **US**, ANY public holder may redeem even if voting YES; under **IFSCA Reg. 54(6)**, ONLY a dissenting shareholder who voted AGAINST may redeem!)*
     - **Sponsor Stake (`D7.6f5`)**: Class B founder shares (~20% US; **15%–20%** of post-issue paid-up capital under **IFSCA Reg. 48(2)**) — NOT entitled to trust cash on liquidation.
     - **Wrong Recalled Key Trap (`D7.6-4` & `D7.6-6`)**: Call out explicitly that ALL FOUR statements — (a) shell company with no commercial operations, (b) listed on a stock exchange, (c) raises money via IPO, and (d) limited lifespan (~2 years US / up to 36 months IFSCA) — ARE true SPAC characteristics (whereas "3-year operating history" is FALSE!).
   - *Depth*: **Asked often** (20+ recalls on SPAC definition, full form, and features!) — teach slowly and highlight the wrong recalled key as an explicit trap.
2. **Step 2 — SPAC vs. SPV & What India Allows Today (`D7.1f7`, `D7.1f8`, `D7.1f9`, `D7.2f6`, `D7.6f7`, `D7.6f8`, `D7.6f9`)**
   - *Link*: Kabir asks the lawyer's question: "Is a SPAC the same as an Indian SPV, and can Thulir list via a SPAC on NSE/BSE today?"
   - *Content*:
     - **SPAC vs. SPV (`D7.1f9`)**: An **SPV (Special Purpose Vehicle)** is a separate, thinly capitalised ring-fencing entity created for a narrow purpose (securitisation PTCs, PPP/BOT/HAM infrastructure, InvITs/REITs) to achieve **bankruptcy remoteness** from the originator. India has no standalone SPV statute — structured as a company (Companies Act, 2013), trust (Indian Trusts Act, 1882), LLP (LLP Act, 2008), or mutual-fund-like vehicle; ideal securitisation SPVs are bankruptcy remote, independent, tax neutral (Income-tax Act, 2025 w.e.f. 1 Apr 2026; old IT Act 1961 s. 10(23D)), and activity-limited. A **SPAC**, by contrast, is a **listed blank-check shell** formed specifically to merge with an operating company.
     - **What India Allows Today vs. Does Not (`D7.2f6`, `D7.1f7`, `D7.1f8`)**:
       - **NOT allowed domestically (NSE/BSE)**: As at Dec 2026, **NO domestic SEBI/MCA SPAC framework** has been notified despite **CLC 2022** recommendations (Companies Act s. 248 strike-off for not starting business in 1 year & SEBI track-record norms conflict).
       - **ALLOWED in GIFT City IFSC**: **IFSCA (Listing) Regulations, 2024 (amended Oct 2025, Regs 44–56)** operate a full SPAC regime — fixed-price IPO (`D7.6f7`, NOT book-building), proportionate or discretionary allotment (`D7.6f8`, Reg 52(2)), and mandatory offer-document disclosure of target sector/geography plus express declaration that no target is pre-identified (`D7.6f9`, Reg 47(4)(k)(iii)).
       - **Indian overseas precedent (`D7.1f8`)**: **ReNew Power** listed on **NASDAQ** via an internationally incorporated SPAC in **August 2021** (noted by CLC 2022).
   - *Depth*: **Asked often** (SPV 3 questions, GIFT City vs. domestic status, ReNew Power) — teach with a crisp "US vs. GIFT City IFSCA vs. Domestic India" comparison card.
3. **Step 3 — The Good Side: Six Advantages of a SPAC (`D7.1f1`, `D7.1f2`, `D7.1f3`, `D7.1f4`, `D7.1f5`, `D7.1f6`)**
   - *Link*: Why would a growing company like Thulir — or an IPO investor — ever consider a SPAC instead of a normal IPO?
   - *Content*:
     1. **Speed to market (`D7.1f1`)**: **3–6 months** from LOI to listing vs. **12–18+ months** for a traditional IPO (narrowed slightly post-July 2024 SEC rules).
     2. **Upfront valuation certainty (`D7.1f2`)**: Fixed price negotiated months ahead with sponsor & PIPE (avoids IPO-day swings / "IPO pop" underpricing, unless heavy redemptions force renegotiation).
     3. **Experienced sponsor leadership (`D7.1f3`)**: Industry veterans/PE leaders join the board as strategic partners.
     4. **"Free look" downside protection for IPO investors (`D7.1f4`)**: Redeem for ~\$10 + T-bill interest if unhappy while keeping detached warrants (floor vanishes immediately at de-SPAC closing!).
     5. **Lower roadshow burden & flexible structuring (`D7.1f5`)**: Confidential negotiation with sponsor + PIPE; earn-outs and concurrent PIPE funding.
     6. **Pathway for complex/pre-revenue growth firms (`D7.1f6`)**: Deep-tech/clean-energy firms can pitch multi-year plans to specialized sponsors & PIPE funds. *(Old vs. New Trap: old 2023 textbooks claimed SPACs had a PSLRA "safe harbor" for forward projections; **US SEC Final Rules 33-11265 eff. 1 July 2024 REMOVED the PSLRA safe harbor** for de-SPAC projections!)*
   - *Depth*: **Asked often** (SPAC advantages recalled 10+ times!) — teach slowly with clear contrast against traditional IPOs.
2. **Step 4 — The Bad Side: Six Disadvantages, SEC 2024 Disclosures & the Post-Merger Liquidity Nuance (`D7.2f1`, `D7.2f2`, `D7.2f3`, `D7.2f4`, `D7.2f5`, `D7.2f7`, `D7.6f6`)**
   - *Link*: Kabir closes the laptop and asks Swathi: "If SPACs are so fast, why did so many de-SPACed stocks crash below \$10?"
   - *Content*:
     1. **Severe equity dilution (`D7.2f1`)**: 20% sponsor promote (for ~\$25k nominal capital) + warrants + fees can eat 30%–50%+ of net cash per share — magnified as redemptions shrink the public base!
     2. **Acute sponsor–shareholder conflict (`D7.2f2`)**: Promote becomes **\$0** on liquidation, pushing sponsors to close *any* deal (even if stock drops from \$10 to \$3, sponsor still profits while public holders lose 70%).
     3. **Capital uncertainty from high redemptions (`D7.2f3`)**: US public holders can vote **YES** and still redeem (70%–90% redemptions in 2022–2025), draining trust cash below the target's minimum cash condition.
     4. **Weak post-merger returns & thinner diligence (`D7.2f4`)**: Compressed timelines & SOX/reporting gaps — addressed by SEC 2024 co-registrant s. 11 liability and **SEC Subpart 1600 Reg S-K (`D7.6f6`, eff. Jul 2024; XBRL 30 Jun 2025)** mandating dilution tables at 25%, 50%, 75%, and max redemptions plus sponsor conflict disclosures.
     5. **Tight deadline & liquidation risk (`D7.2f5`)**: Failure within 18–24 mo (US) / 36 mo (IFSCA) forces liquidation — public gets ~\$10 + interest back, while **warrants and sponsor capital expire at \$0**.
     6. **Exam-Key Nuance on Post-Merger Liquidity (`D7.2f7`)**: Because post-de-SPAC shares trade publicly on an exchange, CAIIB exam MCQs (`D7.1-21`, `D7.2-2`) key **"shares may be illiquid after acquisition completes"** as **NOT** a primary SPAC risk (compared to target-finding failure, overpayment, or regulatory failure) — even though in practice thin float/volatility can occur after heavy redemptions and lock-ups.
   - *Depth*: **Asked often** — teach slowly, flagging the `D7.2f7` exam-key nuance and the US vs. IFSCA redemption rule clearly.

## 4. Confusions (5 Pairs)

2. **SPAC vs. SPV**: *Test* — A **SPAC** is a listed blank-check shell formed to acquire an operating company; an **SPV** is a bankruptcy-remote ring-fencing entity for securitisation, PPP infrastructure, or InvITs/REITs.
3. **Domestic India (NSE/BSE) vs. GIFT City (IFSCA)**: *Test* — **GIFT City IFSCA** has a live SPAC regime (Regs 44–56, 2024/2025); **domestic India (SEBI/MCA)** has NO domestic SPAC framework notified as at Dec 2026.
4. **US Redemption Right vs. IFSCA Redemption Right**: *Test* — In the **US**, public shareholders can vote YES and still redeem; under **IFSCA Reg. 54(6)**, ONLY dissenting shareholders who vote AGAINST can redeem.
5. **Old PSLRA Safe Harbor vs. Post-July 2024 SEC Rule**: *Test* — Old 2023 textbooks claimed SPACs had a projection safe harbor; **SEC Final Rules 33-11265 (1 July 2024)** REMOVED the PSLRA safe harbor for de-SPACs.
6. **Fixed Price (IFSCA) vs. Book-Building**: *Test* — An IFSCA SPAC IPO MUST use a **fixed price mechanism** (determined with lead managers), NOT book-building with a price band.

## 5. Mind Map

- **Centre**: SPAC Basics, Pros & Cons
  - **What It Is**
    - Blank-check listed shell
    - Zero operations/target pre-IPO
    - \$10 unit (share + warrant)
    - 18–24 mo US / 36 mo IFSCA
    - SPV = bankruptcy-remote ring-fence
  - **India Status**
    - No domestic SEBI SPAC yet
    - GIFT City IFSCA live (2024/25)
    - Fixed price; ≤1 warrant/share
    - ReNew Power (NASDAQ Aug 2021)
  - **Advantages**
    - Speed (3–6 vs 12–18 mo)
    - Upfront valuation certainty
    - Sponsor leadership & network
    - Free-look trust redemption floor
    - Growth/pre-revenue pathway
  - **Disadvantages & Risks**
    - Dilution (20% promote+warrants)
    - Sponsor conflict (\$0 if liquidates)
    - High-redemption cash drain
    - No PSLRA safe harbor (Jul 2024)
    - SEC Subpart 1600 dilution tables

## 6. Sums

No standalone numerical calculation in D23 (trust value, 80% FMV, voting math, and dilution math are worked in D24–D26). One conceptual timeline contrast is shown on screen:

- **Timeline Check**: Traditional IPO = `12 to 18+ months` vs. De-SPAC from LOI = `3 to 6 months` (saving 6–12 months); Liquidation timer = `18–24 months` (US) vs. `max 36 months` (IFSCA Reg. 54(8)).

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Surat Green-Grid Storage Limited (Surat, Gujarat)

**Surat Green-Grid Storage Limited** (founder **Bhavin Parekh**, CFO **Nidhi Shah**), a 4-year-old battery-storage company, wants to raise growth capital and go public within 6 months. An advisor pitches two options: (A) merge with a US-listed blank-check SPAC, or (B) merge with a GIFT City IFSC-listed SPAC, while Bhavin separately asks if they can list through a domestic SPAC on NSE/BSE or simply use a securitisation **SPV** instead. Nidhi worries about public shareholders voting yes while redeeming their cash, and asks whether the SPAC can still freely publish unvetted 5-year revenue projections under a US "safe harbor."

**Questions (1 mark each)**:

1. Can Surat Green-Grid Storage list via a domestic SPAC on NSE or BSE as at December 2026, and what Indian clean-energy precedent listed on NASDAQ via an overseas SPAC in August 2021?
   - *Answer*: **No** — domestic India (SEBI/MCA) has not yet notified a domestic SPAC framework (GIFT City IFSCA has one under Regs 44–56). Overseas precedent: **ReNew Power** (NASDAQ, August 2021).
2. Explain why a securitisation SPV is NOT a substitute for a SPAC.
   - *Answer*: An **SPV** is a thinly capitalised, bankruptcy-remote ring-fencing vehicle for securitisation, PPP infrastructure, or InvIT/REIT assets, NOT a listed blank-check shell raising IPO capital to merge with an operating company.
3. Contrast Nidhi's redemption concern ("voting YES and still redeeming") under **US SPAC practice** vs. **IFSCA Regulation 54(6)**.
   - *Answer*: In **US SPACs**, public holders CAN vote YES and still redeem for trust cash; under **IFSCA Reg. 54(6)**, ONLY dissenting shareholders who vote **AGAINST** can redeem.
4. Is the advisor right if they claim US SPACs still enjoy a legal PSLRA safe harbor for forward-looking revenue projections?
   - *Answer*: **No.** Under **US SEC Final Rules 33-11265 (effective 1 July 2024)**, the PSLRA safe harbor was **removed** for de-SPAC projections.
5. If a SPAC fails to close a merger within its deadline and liquidates, what do public shareholders receive vs. what happens to warrants and sponsor founder shares?
   - *Answer*: Public shareholders receive pro-rata **trust cash (~100% principal) + accrued interest**; **warrants and sponsor founder shares expire worthless (\$0)**.

### 5 Past-Exam Style Questions (Untouched Points)

1. **IFSCA Pricing Mechanism**: Under IFSCA (Listing) Regulations, 2024, must a SPAC IPO use book-building or a fixed price mechanism?
   - *Answer*: A **fixed price mechanism** determined in consultation with the lead manager(s) (NOT book-building).
2. **IFSCA Warrant Cap & Sponsor Holding**: Under IFSCA (Listing) Regulations, 2024, what is the maximum warrant-per-share ratio (Reg. 54(13)(a)) and the mandatory post-issue sponsor holding band (Reg. 48(2))?
   - *Answer*: At most **1 warrant per equity share**; sponsor holding **15% to 20%** of post-issue paid-up capital.
3. **IFSCA Pre-IPO Disclosure Rule**: Under IFSCA Reg. 47(4)(k)(iii), what must the SPAC offer document disclose regarding targets?
   - *Answer*: The target business sector or geographic area (if applicable) PLUS an **express declaration that no target has been identified prior to the IPO**.
4. **SEC Subpart 1600 Disclosure**: Under SEC Subpart 1600 Reg S-K (effective July 2024), across what redemption scenarios must SPACs disclose standardized net tangible book value dilution tables?
   - *Answer*: **25%, 50%, 75%, and maximum redemption** scenarios (plus sponsor compensation, lock-ups, conflicts, and board fairness determinations).
5. **Exam-Keyed "NOT a Risk" Nuance**: In standard CAIIB MCQs asking which option is *NOT* a primary SPAC risk (target-finding failure, overpayment, regulatory failure, or post-acquisition share illiquidity), which option is keyed as NOT a primary risk and why?
   - *Answer*: **Post-acquisition share illiquidity** (because post-de-SPAC shares trade publicly on a stock exchange — though in practice thin float and volatility can still arise after high redemptions).

## 8. Homework

- **Question**: Suppose a sponsor sets up a SPAC from day one in GIFT City or the US — what legal document creates it, who are all the stakeholders around the table, where does the IPO cash sit, and how do you calculate the exact redemption value per share? *(Answered inside D24's opening story.)*

## Machine-Check CSV (D23)

```
lesson,step,fids,qids
D23,1,D7.6f1 D7.6f2 D7.6f3 D7.6f4 D7.6f5 D7.6f10,D7.1-2 D7.1-11 D7.1-12 D7.1-23 D7.1-27 D7.3-5 D7.5-1 D7.6-1 D7.6-2 D7.6-3 D7.6-4 D7.6-5 D7.6-6 D7.6-7 D7.6-8 D7.6-9 D7.6-11 D7.6-12 D7.6-13 D7.6-14 D7.9-7
D23,2,D7.1f7 D7.1f8 D7.1f9 D7.2f6 D7.6f7 D7.6f8 D7.6f9,D7.1-9 D7.1-17 D7.1-19 D7.1-24
D23,3,D7.1f1 D7.1f2 D7.1f3 D7.1f4 D7.1f5 D7.1f6,D7.1-1 D7.1-3 D7.1-6 D7.1-10 D7.1-13 D7.1-14 D7.1-15 D7.1-16 D7.1-35
D23,4,D7.2f1 D7.2f2 D7.2f3 D7.2f4 D7.2f5 D7.2f7 D7.6f6,D7.1-21 D7.2-1 D7.2-2 D7.2-3 D7.2-4
```

*Note on wrong recalled keys*: `D7.6-4` and `D7.6-6` had defective printed keys in recalled papers (`(a)` / `(b)` marked as "NOT a characteristic" when all four A–D are genuine SPAC characteristics); both are taught on Step 1 with the slip flagged explicitly.

---

# D24 — How a SPAC is born: sponsors, trust account, two years on the clock (`D7.3`, `D7.5`, `D7.7`, `D7.9`)

## 1. Goal & Opening

- **Goal**: Map the 6-step SPAC lifecycle and IFSCA statutory timelines, distinguish every SPAC stakeholder's incentives and restrictions, and apply Trust/Escrow Account custody, investment, and per-share redemption math.
- **Opening (from `story.md`)**: Picking up Swathi's homework question from D23, Kabir spreads a mock SPAC prospectus on Thulir's table in Coimbatore. "Look at all these names," Kabir says: "Sponsors, Underwriters, PIPE investors, Trustees, and an Escrow Account — plus a ticking 24-month or 36-month clock!" Mr. Ponnappa asks Swathi: "Before Thulir ever talks to a SPAC, trace every rupee from day zero — who sets up the shell, who guards the cash, and what happens if the clock hits zero?"

## 2. Steps & 3. Depth

1. **Step 1 — Formation, Charter & IFSCA Entry Thresholds (`D7.3f1`, `D7.3f2`, `D7.3f11`, `D7.3f12`, `D7.7f1`, `D7.7f7`)**
   - *Link*: Every SPAC starts with one foundational legal charter and strict entry thresholds before raising a single dollar.
   - *Content*:
     - **Formation (`D7.3f1`)**: Sponsors incorporate the blank-check shell (zero operations, NO pre-identified target — IFSCA Reg 44(1)), subscribe to founder shares (~20% US for \$25k; **15%–20%** post-issue under **IFSCA Reg. 48(2)**), and file Form S-1 (US) or Offer Document (IFSCA). Pre-IPO sponsor subscription under **IFSCA Reg. 48(3)** (`D7.7f1`): **USD 10 million or 2.5% of issue size, whichever is lower**.
     - **Foundational Document (`D7.3f11`, `D7.3f12`)**: **Certificate of Incorporation (SPAC Charter)** in US — equivalent to **Memorandum & Articles of Association (MAA)** in India/IFSCA — defines governance, Class A/B share rights, anti-dilution conversion, trust-account limits, redemption duty, and sunset deadline (distinct from Underwriting, Trust, and Investor Rights Agreements!).
     - **IPO & IFSCA Thresholds (`D7.3f2`)**: US \$10/unit; **IFSCA** min issue size = **USD 50 million**, min investor application = **USD 100,000**. (Note **CLC 2022 (`D7.7f7`)** recommended enabling domestic SPACs in Companies Act, relaxing s. 248 strike-off, dissenting exits, and commencing s. 23(3)–(4) for foreign listing — requires SEBI consultation.)
   - *Depth*: **Asked often** (Certificate of Incorporation asked twice; IFSCA thresholds USD 50M / USD 100k / 15%–20% asked repeatedly) — teach slowly with a clean "US vs. IFSCA Numbers" card.
2. **Step 2 — The 6-Step SPAC Lifecycle & Timelines (`D7.3f3`, `D7.3f4`, `D7.3f5`, `D7.3f6`, `D7.7f2`, `D7.7f3`, `D7.7f4`, `D7.7f5`, `D7.7f6`)**
   - *Link*: Once incorporated, the SPAC races an unstoppable countdown clock across six exact stages.
   - *Content (taught as an ordered 6-step story with memory hook **F-I-T-P-V-C** — **F**orm, **I**PO/Trust, **T**arget/LOI, **P**IPE/BCA, **V**ote/Redeem, **C**lose/Super 8-K)*:
     1. **Form** (Months 0–2): Charter + sponsor shares (no target talks!).
     2. **IPO & Trust Deposit** (Months 2–4, `D7.7f2`): 100% gross IPO proceeds into Trust/Escrow (units split ~52 days post-IPO in US; working capital comes from sponsor private warrants, NOT trust!).
     3. **Target Search, Due Diligence & LOI** (`D7.7f3`): Must pass 80% FMV test; disclose fairness opinion.
     4. **PIPE Marketing & Definitive Agreement** (`D7.7f4`): Confidential "wall-crossing" NDA pitch to PIPE funds \$\rightarrow\$ sign binding Merger Agreement \$\rightarrow\$ public announcement.
     5. **Regulatory Filings, Proxy & Vote** (`D7.3f4`, `D7.7f5`): Form S-4/F-4 (target co-registrant) \$\rightarrow\$ **mandatory 20-calendar-day minimum dissemination** (SEC 2024 Rule) \$\rightarrow\$ shareholder vote & redemption window.
     6. **Closing (De-SPAC) & Lock-In** (`D7.7f6`, `D7.3f6`): Ticker changes; **Super 8-K** filed within **4 business days** (US); **1-year lock-in** (US: early release if stock \$\ge \$12\$ for 20/30 trading days; **IFSCA**: 1-year lock-in covers **sponsor + controlling shareholders, directors, and KMPs of the resultant entity**).
     - **The Clock & Liquidation Fallback (`D7.3f3`, `D7.3f5`)**: US = **18–24 months** (NOT 1 year!); **IFSCA Reg. 54(8)** = disclosed timeline, **never exceeding 36 months** (no 12-month extension; Reg. 54(9) liquidates escrow & delists). On liquidation: public gets 100% principal + interest; sponsor at-risk capital, promote, warrants, and **deferred underwriting commission (~3.5% US)** are forfeited!
   - *Depth*: **Asked often** (18–24 mo US / 36 mo IFSCA timeline & liquidation asked 12+ times!) — teach slowly using **F-I-T-P-V-C**.
2. **Step 3 — IFSCA Statutory Timelines Card (`D7.3f7`, `D7.3f8`, `D7.3f9`, `D7.3f10`)**
   - *Link*: Swathi jots down the four exact GIFT City procedural clocks that differ from domestic IPOs.
   - *Content*:
     - Offer must open within **12 months** from IFSCA's observations (`D7.3f7`).
     - Offer period: **1 to 10 working days** (`D7.3f8` — NOT 3–10 or 30 days).
     - Allotment, payments & refunds: within **8 working days** from closing (`D7.3f9`, **amended from 5 working days w.e.f. 14 Oct 2025** — flag 5 days as old!).
     - Resultant entity post-combination continuing listing eligibility: within **180 days** (`D7.3f10` — 6 months, NOT 90 days or 1 year).
   - *Depth*: **Asked once** (`D7.1-25`) — one crisp 4-row reference card highlighting the Oct 2025 change (5 \$\rightarrow\$ 8 working days).
3. **Step 4 — Who Sits Around the Table: The Six SPAC Stakeholders (`D7.5f1`, `D7.5f2`, `D7.5f3`, `D7.5f4`, `D7.5f5`, `D7.5f6`, `D7.5f7`, `D7.5f8`, `D7.5f9`, `D7.5f10`)**
   - *Link*: Kabir asks: "Who actually makes money in a SPAC, and who is banned from sponsoring one in GIFT City?"
   - *Content*: Six foundational stakeholders (trap: DAOs and crypto liquidity pools are NOT SPAC stakeholders!):
     1. **Sponsors / Management (`D7.5f1`, `D7.5f7`, `D7.5f8`, `D7.5f9`)**: 15%–20% IFSCA (Reg 48(2)) / ~20% US; IFSCA requires proven track record (Reg 44), bars debarred/wilful defaulters/fugitive economic offenders (`D7.5f7` — applies to issuer or ANY sponsor), bars **pre-combination transfer** of any sponsor specified securities (`D7.5f9`), and imposes 1-year post-combination lock-up on sponsors + resultant insiders (`D7.5f8`).
     2. **Public IPO Investors (`D7.5f2`)**: Often hedge-fund arbitrageurs ("SPAC Mafia") buying \$10 units for T-bill yield + free warrants and redeeming before closing.
     3. **Target Company & Shareholders (`D7.5f3`)**: Private operating firm rolling 60%–80% equity into the combined public entity (joins at de-SPAC, NOT at IPO formation!).
     4. **PIPE Investors (`D7.5f4`)**: Institutional funds buying new shares concurrently at closing (usually \$10) under NDA wall-crossing; **NO redemption right** once subscription is signed.
     5. **Investment Banks / Underwriters & Lead Manager (`D7.5f5`, `D7.5f10`)**: US ~5.5% fee (**2% upfront + 3.5% deferred** in trust); **IFSCA Reg. 47(3)** mandates Lead Manager due diligence on offer-document materiality/veracity/adequacy (and fixed pricing consultation under Reg 49).
     6. **Trustees, Regulators (SEC/IFSCA) & Exchanges (`D7.5f6`)**: Independent trustee/custodian ring-fences cash.
   - *Depth*: **Asked often** (stakeholders asked 7+ times) — teach clearly, contrasting IPO-stage stakeholders (Sponsors, Investors, Underwriters) vs. de-SPAC joiners (Target, PIPE).
2. **Step 5 — The Trust / Escrow Account: Custody, Permitted Investments & Release Triggers (`D7.9f1`, `D7.9f2`, `D7.9f4`, `D7.9f5`, `D7.9f6`, `D7.9f7`, `D7.9f8`, `D7.9f9`)**
   - *Link*: Swathi asks the banker's core safety question: "What stops a sponsor from investing IPO cash in equities or paying office rent out of the trust?"
   - *Content*:
     - **100% Ring-Fenced Escrow (`D7.9f1`, `D7.9f9`)**: **IFSCA Reg. 54(1)** puts **100% of IPO proceeds** in an interest-bearing escrow account **controlled by an independent custodian**; **Reg. 51(2)** defers **\$\ge 50%\$ of underwriting commission** in escrow (US: ~3.5% deferred, forfeited on liquidation `D7.9f6`). Vendors sign "trust-waiver" letters. Overfunded trusts (`D7.9f5`) start at 101%–102% (\$10.10–\$10.20).
     - **Permitted Investments (`D7.9f2`, `D7.9f7`)**: US = ultra-safe short-term US Treasuries (\$\le 185\$-day maturity) / Treasury MMFs only; **IFSCA** = **short-term investment-grade liquid instruments** as disclosed. **NEVER equities, corporate bonds, crypto, or risky loans!**
     - **Strictly Restricted Release Triggers (`D7.9f4`, `D7.9f8`)**: Only for (1) approved merger closing, (2) public shareholder redemptions, (3) liquidation, or (4) taxes on trust interest. Under **IFSCA (`D7.9f8`)**, withdrawing escrow interest for general working capital requires a **prior Special Resolution of shareholders OTHER than sponsors**.
   - *Depth*: **Asked often** (trust custody, investment bans, and interest ownership recalled 8+ times) — hammer the "never equities" and "independent custodian" rules.
2. **Step 6 — Trust Redemption Value per Share Formula (`D7.9f3`)**
   - *Link*: Swathi pulls out her calculator: "If a public investor redeems before closing, how much exact cash per share do they get?"
   - *Content*:
     - \$\text{Trust Value per Share} = \frac{\text{Initial Trust Principal} + \text{Accrued Interest} - \text{Permitted Tax/Dissolution Withdrawals}}{\text{Total Public Class A Shares Outstanding}}\$.
     - **Critical Denominator Trap**: Divide ONLY by **Public Class A shares** — NEVER include Class B founder shares (sponsors waive all trust claims!).
   - *Depth*: **Asked often** (recalled 3 times in June 2026!) — work one clean story sum twice on a basic calculator.

## 4. Confusions (5 Pairs)

1. **Certificate of Incorporation (Charter / MAA) vs. Trust Agreement vs. Underwriting Agreement**: *Test* — **Charter/Certificate of Incorporation** sets share classes, governance, and sunset; **Trust Agreement** governs escrow custody; **Underwriting Agreement** sets IPO pricing/fees.
2. **US Timeline (18–24 mo) vs. IFSCA Timeline (Max 36 mo) vs. "1 Year" Distractor**: *Test* — US = **18–24 months**; IFSCA Reg. 54(8) = **max 36 months** (no 12-mo extension); "delist after 1 year" is ALWAYS the incorrect MCQ option!
3. **Old IFSCA Allotment Period (5 Days) vs. Current (8 Working Days)**: *Test* — Amended w.e.f. **14 October 2025** from 5 working days to **8 working days** (offer open = 1–10 working days; continuing eligibility = 180 days).
4. **Public Class A Denominator vs. Total Shares in Trust Redemption**: *Test* — Divide trust cash ONLY by **Public Class A shares** — founder shares get \$0 from the trust.
5. **IFSCA Escrow Interest Working-Capital Withdrawal**: *Test* — Requires a **Special Resolution** (NOT ordinary) of shareholders **EXCLUDING sponsors**.

## 5. Mind Map

- **Centre**: SPAC Lifecycle, Stakeholders & Trust
  - **Formation & Charter**
    - Cert of Inc / MAA
    - No pre-identified target
    - IFSCA: \$50M / \$100k / 15–20%
    - Pre-IPO: min(\$10M, 2.5%)
  - **6-Step Lifecycle (F-I-T-P-V-C)**
    - Form → IPO → Target/LOI
    - PIPE → Vote (20-day proxy)
    - Close (Super 8-K in 4 days)
    - 1-yr lock-in (IFSCA: insiders too)
  - **Clocks & Liquidation**
    - 18–24 mo US / 36 mo IFSCA
    - Open 1–10d; Allot 8d (Oct 2025)
    - 180d continuing eligibility
    - Liquidate: public paid, warrants \$0
  - **Six Stakeholders**
    - Sponsors (no pre-combo transfer)
    - Public IPO arbs ("SPAC Mafia")
    - Target (60–80% rollover)
    - PIPE (no redemption right)
    - Underwriters (2% + 3.5% def)
    - Custodian / Trustee / Regulator
  - **Trust / Escrow Account**
    - 100% proceeds; indep custodian
    - Only T-bills / IG liquid
    - Never equities or rent
    - Value/sh = Trust ÷ Public Class A

## 6. Sums (Basic Calculator, Worked Twice)

### Sum 1 — Trust Redemption Value per Share (Hypothetical SPAC Pitching Thulir)

- *Question*: Suppose a US SPAC raises **\$200 million** by issuing **20 million** public Class A shares at \$10 (with 5 million sponsor Class B founder shares). Over 18 months, the Trust earns **\$8 million** in T-bill interest and pays **\$1 million** in permitted taxes. Compute the exact Trust Redemption Value per Public Share. *(Pause)*
- *Calculator*:
  - Net Trust Cash: `200 + 8 − 1 = 207` (\$207 million).
  - Divide by Public Class A shares ONLY (`20` million): `207 ÷ 20 = 10.35`.
- *Answer*: **\$10.35 per public Class A share**.
- *Meaning*: Public holders earn a \$0.35/share risk-free yield floor while keeping detached warrants.
- *Second check*: Base `10.00` + net interest per public share `(8 − 1) ÷ 20 = 7 ÷ 20 = 0.35` \$\rightarrow\$ `10.00 + 0.35 = $10.35`.
- *When this road leads you wrong*: Dividing \$207M by total shares `25M` (wrongly giving \$8.28 — founder shares have zero claim on the trust!).

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Indore Med-Devices Private Limited & Malwa Horizon Acquisition Corp (Indore, Madhya Pradesh)

**Indore Med-Devices Private Limited** (founder **Alok Tiwari**, legal counsel **Preeti Verma**) is approached by **Malwa Horizon Acquisition Corp**, a SPAC listed in GIFT City IFSC under IFSCA (Listing) Regulations, 2024 (amended October 2025). Malwa Horizon raised **USD 60 million** via 6 million public shares at USD 10 each (with sponsors holding 18% post-issue paid-up capital). Its escrow account earned **USD 2.4 million** in interest and paid **USD 0.3 million** in permitted taxes. Malwa Horizon's sponsors propose two things: (a) shifting 30% of escrow funds into blue-chip equities to boost returns before a merger, and (b) withdrawing USD 0.5 million of escrow interest for general working capital via a simple Board resolution. Separately, one of Malwa's co-sponsors is later found to be a wilful defaulter.

**Questions (1 mark each)**:

1. Does Malwa Horizon's USD 60 million issue size and 18% sponsor holding comply with IFSCA thresholds, and what is the minimum investor application size?
   - *Answer*: **Yes** — issue size USD 60M \$\ge\$ **USD 50 million** minimum, and 18% sits inside the **15%–20%** sponsor holding band (Reg. 48(2)). Minimum investor application = **USD 100,000**.
2. Compute Malwa Horizon's exact Escrow Redemption Value per public share.
   - *Answer*: \$(60 + 2.4 - 0.3) / 6 = 62.1 / 6 = \mathbf{\text{USD } 10.35\text{ per public share}}\$ (founder shares excluded from denominator).
3. Are proposals (a) investing 30% of escrow in equities and (b) withdrawing escrow interest for working capital by Board resolution lawful under IFSCA Regulations?
   - *Answer*: **Neither is lawful.** (a) Escrow funds may be invested ONLY in **short-term investment-grade liquid instruments**, never equities. (b) Withdrawing escrow interest for general working capital requires a prior **Special Resolution of shareholders OTHER than sponsors**.
4. What is the effect of one co-sponsor being a wilful defaulter under IFSCA Regulations?
   - *Answer*: The SPAC is **ineligible to list** — disqualification (debarred, wilful defaulter, or fugitive economic offender) applies to the issuer and **ANY** of its sponsors.
5. After Malwa Horizon completes its business combination with Indore Med-Devices, within how many days must the resultant entity satisfy continuing listing eligibility criteria, and who is subject to the 1-year post-combination lock-in?
   - *Answer*: Within **180 days** (6 months). The **1-year lock-in** covers **sponsors AND the controlling shareholders, directors, and KMPs of the resultant entity**.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Foundational Formation Document**: During US SPAC formation, which legal document defines governance structure, Class A/B share rights, redemption duty, and acquisition deadline?
   - *Answer*: **Certificate of Incorporation** (SPAC Charter; equivalent to **Memorandum & Articles of Association** in India/IFSCA) — distinct from the Underwriting, Trust, and Investor Rights Agreements.
2. **IFSCA Allotment Timeline (Oct 2025 Amendment)**: Under IFSCA (Listing) Regulations, 2024 as amended effective 14 October 2025, within how many working days from closing must SPAC allotment, payments, and refunds be completed?
   - *Answer*: **8 working days** (amended from the old pre-Oct 2025 rule of 5 working days; offer stays open 1–10 working days).
3. **PIPE Investor Redemption Right**: Can PIPE investors who signed binding subscription agreements redeem their shares for trust cash before closing?
   - *Answer*: **No** — PIPE investors have **NO redemption right** once they sign binding subscription agreements (conditioned only on merger closing).
4. **Deferred Underwriting Fee**: Under IFSCA Regulation 51(2), what minimum percentage of underwriting commission must be deferred and kept in escrow — and what happens to deferred underwriting fees in a US SPAC if it liquidates?
   - *Answer*: At least **50%** deferred in escrow under IFSCA Reg. 51(2); upon US SPAC liquidation, underwriters **forfeit 100%** of their deferred commission (~3.5%) to public shareholders.
5. **Pre-Combination Sponsor Transfer Rule**: Under IFSCA Regulations, can a SPAC sponsor sell part of its securities before completing the business combination?
   - *Answer*: **No** — sponsors are barred from transferring or selling **any** specified securities prior to completion of the business combination.

## 8. Homework

- **Question**: Suppose a SPAC chooses Thulir as its target — how big must Thulir be under the 80% Fair Market Value test, what exact voting percentage is needed to approve the de-SPAC merger (and why is "20%" a famous exam trap), and what SEC 2024 liability rules hit Yazhini when she signs the registration statement? *(Answered inside D25's opening story.)*

## Machine-Check CSV (D24)

```
lesson,step,fids,qids
D24,1,D7.3f1 D7.3f2 D7.3f11 D7.3f12 D7.7f1 D7.7f7,D7.3-8 D7.3-17
D24,2,D7.3f3 D7.3f4 D7.3f5 D7.3f6 D7.7f2 D7.7f3 D7.7f4 D7.7f5 D7.7f6,D7.1-5 D7.1-7 D7.1-20 D7.1-22 D7.1-26 D7.1-31 D7.3-1 D7.3-2 D7.3-3 D7.3-4 D7.3-6 D7.3-7 D7.3-10 D7.3-11 D7.3-12 D7.3-13 D7.3-14 D7.3-15 D7.3-16 D7.3-18 D7.3-19
D24,3,D7.3f7 D7.3f8 D7.3f9 D7.3f10,D7.1-25
D24,4,D7.5f1 D7.5f2 D7.5f3 D7.5f4 D7.5f5 D7.5f6 D7.5f7 D7.5f8 D7.5f9 D7.5f10,D7.1-4 D7.1-28 D7.5-2 D7.5-3 D7.5-4 D7.5-5 D7.5-6 D7.5-7
D24,5,D7.9f1 D7.9f2 D7.9f4 D7.9f5 D7.9f6 D7.9f7 D7.9f8 D7.9f9,D7.1-29 D7.9-1 D7.9-2 D7.9-4 D7.9-5 D7.9-6 D7.9-8
D24,6,D7.9f3,D7.9-3
```

---

## Closing Notes (Part 1 — D23 & D24)

### NUMBERS WE ADDED (for reuse in D25–D26)

- **D24 — Hypothetical ("suppose") Overseas US SPAC Pitching Thulir**: \$200M gross IPO proceeds (20M public Class A shares at \$10 + 5M sponsor Class B founder shares), \$8M accrued T-bill interest, \$1M permitted taxes \$\rightarrow\$ Trust Redemption Value = \$10.35/public share. (Thulir's `story.md` numbers — sales ₹6 cr, loss ₹0.50 cr, 10 lakh shares, ₹10 cr raise — remain untouched.)

### Forward-Dependency & Class Load Notes

- **Need something taught later?** D23 mentions warrant strike price (`$11.50`, `D7.1-3`) and PIPE briefly; full warrant mechanics and FPA/PIPE financing are taught in **D26**, while the 80% FMV test and de-SPAC merger vote live in **D25**.
- **Too full or too thin?** **D23** (26 facts, 4 steps) is well-paced. **D24 has 38 facts (> 35-fact ceiling)** and 40 past questions — we recommend splitting D24 into two classes at **Steps 1–3 (Formation, 6-Step Lifecycle & IFSCA Clocks, 19 facts)** and **Steps 4–6 (Six Stakeholders & Trust/Escrow Account + Redemption Math, 19 facts)**.
