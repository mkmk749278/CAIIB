# ABFM_PLAN_C5 r1 — Part 1 (Classes C13 and C14)

## Input CSV Verification (Row Counts & Last IDs)

All eight CSV files in `ABFM_PLAN_C5/` were read in full and match the expected counts and last IDs:

- `C13_facts.csv`: **24 rows**, last ID `C5.2f10` (matches expected 24 / `C5.2f10`)
- `C13_questions.csv`: **65 rows**, last ID `C5.2-20` (matches expected 65 / `C5.2-20`)
- `C14_facts.csv`: **23 rows**, last ID `C5.4f8` (matches expected 23 / `C5.4f8`)
- `C14_questions.csv`: **31 rows**, last ID `C5.14-10` (matches expected 31 / `C5.14-10`)
- `C15_facts.csv`: **17 rows**, last ID `C5.6f7` (matches expected 17 / `C5.6f7`)
- `C15_questions.csv`: **5 rows**, last ID `C5.5-7` (matches expected 5 / `C5.5-7`)
- `C16_facts.csv`: **32 rows**, last ID `C5.9f7` (matches expected 32 / `C5.9f7`)
- `C16_questions.csv`: **37 rows**, last ID `C5.9-2` (matches expected 37 / `C5.9-2`)

This Part 1 covers **C13** and **C14** in full. Part 2 (`from_gemini_ABFM_PLAN_C5_r1_part2.md`) covers **C15** and **C16**.

---

# C13 — Why companies marry: the types of deals and the reasons (`C5.1`, `C5.2`)

## 1. Goal & Opening

- **Goal**: Classify any M&A transaction accurately (by economic relationship, legal form, and cross-border/banking rule) and distinguish value-creating merger motives from illusions, traps, and illegal excuses.
- **Opening (from `story.md`)**: Padmini has finished valuing Kudla Foods Limited (Mangaluru; sales ₹50 crore, EBITDA ₹10 crore, PAT ₹5.25 crore, 1 crore shares) across assets, comparables, cash flows, and intangibles. Now Nazeer, managing director of listed Malnad Provisions Limited (Shivamogga), sits across from Rohini Shenoy and Akash (Mandovi Bank credit officer) with a proposal. Akash asks the first plain question any banker asks before opening a loan file: "Wait — Malnad sells packaged provisions and groceries, while Kudla roasts cashew and sells *Kudla Crisp* snacks. What kind of marriage is this, and why is Nazeer in such a hurry to buy instead of building his own cashew plant?" Padmini smiles: "Before we price a single rupee of synergy, let us name the marriage and test the motive."

## 2. Steps & 3. Depth

1. **Step 1 — Merger vs. Acquisition & Statutory Amalgamation (`C5.1f1`, `C5.1f6`, `C5.1f10`)**
   - *Link*: Before classifying what kind of business combination Nazeer wants, Akash must know whether Kudla Foods disappears or stays alive as a subsidiary.
   - *Content*: Merger (Companies Act, 2013 ss. 230–234, NCLT approval; transferor dissolves without winding up; shares issued to both shareholder groups) vs. Acquisition (share purchase or asset purchase; no court scheme needed unless ss. 230–234 invoked; target may continue as a separate legal subsidiary). Under the Income-tax Act, 2025 (effective 1 April 2026; replacing old s. 2(1B) of IT Act 1961), statutory amalgamation covers both **Absorption** (one surviving company) and **Consolidation** (all combining firms dissolve into a brand-new company). Merely buying 100% shares (wholly-owned subsidiary) is NOT statutory amalgamation.
   - *Depth*: **Asked often** — teach slowly with the Malnad–Kudla example ("suppose Malnad buys 100% of Kudla's shares vs. merges Kudla into Malnad").
2. **Step 2 — Horizontal & Vertical Mergers (`C5.1f2`, `C5.1f3`)**
   - *Link*: Once Akash knows the legal shell, Padmini maps the economic relationship along the value chain — starting with rivals and suppliers.
   - *Content*: **Horizontal** = same line of business, same stage of production (direct competitors combining for scale and market share — e.g., two retail banks or two dairy firms). **Vertical** = successive buyer–seller stages of the supply chain: **Backward integration** buys an upstream supplier (suppose Kudla buys a raw cashew farm), **Forward integration** buys a downstream distributor/retailer (suppose Kudla buys a retail snack chain). Memory hook: **B-U-S / F-D-C** — **B**ackward = **U**pstream **S**upplier; **F**orward = **D**ownstream **C**ustomer/distributor.
   - *Depth*: **Asked often** — teach slowly with clear Kudla supply-chain examples and scenario drills.
3. **Step 3 — Conglomerate, Congeneric & Reverse Mergers (`C5.1f4`, `C5.1f5`, `C5.1f7`)**
   - *Link*: Malnad Provisions and Kudla Foods are neither direct cashew-roasting rivals nor buyer–supplier — so where do they fit?
   - *Content*: **Congeneric (Concentric)** = related technology, production, or customer base, without being direct competitors or vertical suppliers (e.g., Malnad Provisions + Kudla Foods sharing grocery distribution, or a bank + life insurer). **Conglomerate** = completely unrelated business lines (pure, product-extension, market-extension) mainly to diversify earnings or deploy surplus cash — note diversification alone does not lower equity risk for diversified investors. **Reverse Merger** = larger or unlisted private company merges into a smaller or listed shell/loss-making company so the surviving entity retains listing or tax attributes (suppose unlisted Kudla merged into a smaller listed shell and Rohini's group kept control).
   - *Depth*: **Asked often** — teach slowly with side-by-side contrast of Congeneric vs. Conglomerate and Reverse Merger.
4. **Step 4 — Inbound Cross-Border M&A & Indian Banking Amalgamation Landmark (`C5.1f8`, `C5.1f9`, `C5.1f11`, `C5.1f12`, `C5.2f9`, `C5.2f10`)**
   - *Link*: Akash asks: "What if a foreign food giant bids for Kudla, or what if two Indian banks merge instead of two snack companies?"
   - *Content*: **Inbound acquisition** (foreign buyer acquiring Indian target): governed by FDI policy (automatic vs. government route), FEMA/RBI reporting (`FC-GPR` for fresh share issue, `FC-TRS` for share transfer via AD bank), and CCI/SEBI approvals where triggered (vs. Outbound = Indian buyer abroad). **Banking voluntary amalgamation**: governed by **Section 44A of the Banking Regulation Act, 1949** (RBI sanction, not NCLT under Companies Act ss. 230–232). *(Note: RBI's draft Urban Co-operative Banks Voluntary Amalgamation Directions 2025/2026 propose a two-third majority of **total** Board members of both entities plus deposit protection/CRAR; flag explicitly as draft per course rule.)* **SBI 2017 Horizontal Merger**: Gazette Notification 22 Feb 2017, effective **1 April 2017** — 5 associate banks (SBBJ, SBH, SBM, SBP, SBT) + Bharatiya Mahila Bank merged into SBI (earlier: Saurashtra 2008, Indore 2010). Benefits: **Cost Synergy**, **Risk Absorption**, **Technology Integration** (unified CBS/digital), and **Scale Advantage** — lifting SBI into the world's **top 50 banks by assets**. **D-SIBs 2026 list**: SBI Bucket 4 (**0.80%** additional CET1; trap: old 2022 list was Bucket 3 / 0.60%), HDFC Bank Bucket 2 (0.40%), ICICI Bank Bucket 1 (0.20%).
   - *Depth*: **Asked once** per sub-point (SBI 2017 case asked across a 4-question block; inbound & banking rules once each) — teach with one crisp table/card for SBI 2017 + D-SIBs 2026 and one clear line each for inbound FEMA forms (`FC-GPR`/`FC-TRS`) and BR Act s. 44A.
5. **Step 5 — Real Reasons for M&A: Operating Synergy, Real vs. Pecuniary Economies & Complementary Capabilities (`C5.2f1`, `C5.2f2`, `C5.2f6`, `C5.2f11`, `C5.2f12`)**
   - *Link*: Having named the deal, Akash asks Nazeer: "What real value makes Kudla worth more inside Malnad than standing alone?"
   - *Content*: Core valid motives (`C5.2f1`): operating & financial synergies, economies of scale/scope, market power, diversification, lawful tax shields, undervalued targets, vertical supply control, and **strategic realignment / speed-to-market** (`C5.2f6` — buying an established brand like *Kudla Crisp* instead of spending years building one, provided premium does not exceed time-value gain). **Operating synergy** (`C5.2f2`) = cost-saving economies of scale/scope (higher margins) + revenue-enhancing synergy (higher growth/pricing power). Introduce synergy intuitively as \$V(AB) > V(A) + V(B)\$ ("2 + 2 = 5"; full valuation math comes in C14). **Real vs. Pecuniary Economies** (`C5.2f12`): **Real economies** cut physical input per unit of output (production specialization, technical indivisibility, managerial economies like sharing top management, legal, HR); **Pecuniary economies** are strictly monetary price discounts from bulk buying or bargaining power (e.g., 20% bulk cloud storage discount, cheaper raw cashew procurement, lower borrowing rate). **Mark L. Sirower's *The Synergy Trap* (1997)** (`C5.2f11`): synergy must be judged against the acquisition premium (~70% of acquirers fail to recoup big premiums when integration falters); **complementary synergy** arises when distinct capabilities reinforce each other (e.g., a fintech's fast loan-processing tech + a bank's branch network).
   - *Depth*: **Asked often** — teach slowly with clear examples (sharing legal/HR = real; 20% bulk discount = pecuniary; fintech tech + bank branches = complementary synergy).
6. **Step 6 — Financial Synergy & Lawful Tax Shields vs. Illegal Tax Evasion (`C5.2f3`, `C5.2f8`)**
   - *Link*: Beyond factory and sales synergies, Akash checks the balance sheet: "Does combining Kudla's low debt and Malnad's cash create financial value?"
   - *Content*: **Financial synergy** (`C5.2f3`) comes from three sources: (1) **cash slack** (cash-rich firm pairing with capital-constrained high-NPV firm), (2) **higher debt capacity from coinsurance** (diversification alone transfers wealth to bondholders unless debt capacity actually rises), and (3) **lawful tax shields** (unused loss carry-forward strictly gated by **s. 116 of Income-tax Act, 2025**, replacing old s. 72A of IT Act 1961). **Critical Exam Rule** (`C5.2f8`): Lawful tax planning/shields are a valid M&A motive, whereas **illegal Tax Evasion is NEVER a legitimate reason for M&A**.
   - *Depth*: **Asked often** — teach slowly, hammering the lawful tax shield vs. illegal tax evasion distinction (recalled across 6+ cycles).
7. **Step 7 — Differential Efficiency vs. Bad Motives: Hubris, Agency & Bootstrap EPS Illusion (`C5.2f4`, `C5.2f5`, `C5.2f7`)**
   - *Link*: Padmini closes with a banker's warning to Akash: "Not every reason Nazeer gives in a boardroom creates rupee value — watch for three traps."
   - *Content*: **Differential efficiency** (`C5.2f4`): genuine motive where better management improves an underperforming target (or steps in when a founder like Rohini retires). Contrast with **Hubris hypothesis (Roll, 1986)** and **Agency / empire-building / free-cash-flow waste** (`C5.2f7`), which explain why target shareholders capture most gains while acquirers often destroy wealth. **Bootstrap effect (EPS illusion)** (`C5.2f5`): when a high-P/E acquirer buys a lower-P/E target using shares, post-merger EPS rises mechanically without creating any real economic value — if there is no synergy, the market re-rates the combined P/E downward.
   - *Depth*: **Asked once** (each concept tested as MCQ/case distractor) — one crisp example each; full EPS arithmetic is worked in C15.

## 4. Confusions (5 Pairs)

1. **Congeneric (Concentric) vs. Conglomerate Merger**: *Test* — Ask if they share related technology, distribution, or customer base (bank + insurer = Congeneric); if zero operational/market link, it is Conglomerate.
2. **Backward vs. Forward Vertical Integration**: *Test* — Backward buys an **upstream supplier** (raw material); Forward buys a **downstream distributor/customer**.
3. **100% Share Acquisition vs. Statutory Amalgamation**: *Test* — In a 100% share purchase, the target survives as a separate legal subsidiary; in statutory amalgamation (NCLT / IT Act 2025), the transferor dissolves without winding up.
4. **Real Economies vs. Pecuniary Economies**: *Test* — Real cuts **physical inputs per unit** (sharing legal/HR/top management, specialization); Pecuniary cuts **money price per input** (bulk-buying discounts, cheaper borrowing).
5. **Lawful Tax Shields vs. Illegal Tax Evasion**: *Test* — Carrying forward eligible losses under s. 116 IT Act 2025 (old s. 72A) is a valid M&A motive; Tax Evasion is illegal and ALWAYS the "NOT a reason for M&A" answer.

## 5. Mind Map

- **Centre**: M&A Types & Reasons
  - **Legal Form**
    - Merger (NCLT, dissolves)
    - Acquisition (stays subsidiary)
    - Absorption vs Consolidation
    - Inbound (FC-GPR / FC-TRS)
  - **Economic Types**
    - Horizontal (direct rivals)
    - Vertical (backward / forward)
    - Congeneric (related base)
    - Conglomerate (unrelated lines)
    - Reverse (unlisted into listed)
  - **Banking Landmark**
    - BR Act s. 44A
    - SBI 2017 (5+BMB)
    - Global top 50 scale
    - D-SIBs 2026 (0.80% SBI)
  - **Real Motives**
    - Operating synergy (cost/rev)
    - Real vs pecuniary economies
    - Complementary synergy (Sirower)
    - Financial (slack/debt/s.116)
    - Speed & differential efficiency
  - **Traps & Non-Motives**
    - Tax evasion (illegal)
    - Hubris & empire-building
    - Bootstrap EPS illusion
    - Diversification alone fails

## 6. Sums

No standalone numerical formulas are introduced in C13 (synergy valuation math is taught in C14 and bootstrap EPS swap math in C15). One conceptual arithmetic sanity check is shown on screen:

- **Sanity Check (Synergy definition)**: *Question*: If Standalone A = ₹5 crore, Standalone B = ₹5 crore, and Combined AB = ₹15 crore, what is the synergy? *(Pause)* Basic calculator: `5 + 5 = 10`, then `15 − 10 = 5`. *Answer*: ₹5 crore synergy. *Meaning*: Value is created only because the whole exceeds the sum of the parts (\$15 > 10\$). *Second check*: `(15 − 5) − 5 = ₹5 crore`. *(When this road leads you wrong: mistaking a higher combined size for synergy when you paid ₹6 crore extra to get ₹5 crore of synergy.)*

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Kovai Spindles Limited (Coimbatore, Tamil Nadu)

**Kovai Spindles Limited**, a listed cotton-yarn manufacturer in Coimbatore led by founder **Senthil Nathan** and CFO **Ananya Balan**, is evaluating four inorganic expansion proposals:

- **Proposal 1**: Acquire 100% of the shares of **Pollachi Ginning Mills Private Limited**, its primary raw-cotton supplier, keeping Pollachi as a wholly-owned subsidiary.
- **Proposal 2**: Merge with **Tiruppur Looms Limited**, a direct cotton-yarn competitor operating at the same production stage, via an NCLT scheme under Sections 230–232 of the Companies Act, 2013, dissolving Tiruppur Looms without winding up. Combined central legal and HR teams will save 12 staff positions, and bulk electricity/packaging negotiations will yield a 15% supplier discount.
- **Proposal 3**: Merge with **Coromandel Dye-Tech Limited**, which sells eco-friendly textile dyeing chemicals to the same garment-export customer base, pairing Coromandel's patented dye process with Kovai's distributor network.
- **Proposal 4**: Acquire **Nilgiri Cold-Chain Logistics Limited**, a refrigerated seafood-transport company, purely to smooth seasonal earnings.

**Questions (1 mark each)**:

1. Classify Proposal 1 economically and legally: is it a statutory amalgamation under the Income-tax Act, 2025?
   - *Answer*: Economically, **backward vertical integration** (acquiring an upstream supplier). Legally, it is a **share acquisition**, NOT a statutory amalgamation, because Pollachi Ginning Mills continues to exist as a separate legal subsidiary.
2. In Proposal 2, classify the merger type and separately classify (a) sharing central legal/HR teams and (b) the 15% bulk packaging discount.
   - *Answer*: **Horizontal merger** (absorption). (a) Sharing central legal/HR teams = **real economies of scale** (managerial economies reducing physical input per unit). (b) 15% bulk discount = **pecuniary economies** (monetary price discount from bargaining power).
3. Classify Proposal 3 and name the synergy concept (from Mark L. Sirower's framework) created by pairing Coromandel's patented dye process with Kovai's distributor network.
   - *Answer*: **Congeneric (concentric) merger**; **complementary synergy** (distinct, mutually reinforcing capabilities).
4. Classify Proposal 4 and explain why CFO Ananya Balan warns that smoothing earnings alone may not create shareholder value.
   - *Answer*: **Pure conglomerate merger**. Diversification alone does not create shareholder value because equity investors can diversify their own portfolios more cheaply without paying an acquisition premium.
5. Suppose an unlisted private yarn firm instead merged into a smaller listed textile shell company so the unlisted firm's owners gained control while retaining the stock-exchange listing. What is this structure called?
   - *Answer*: **Reverse merger**.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Banking Amalgamation Authority**: Voluntary amalgamation of two commercial banking companies in India is sanctioned under which statute and by which authority?
   - *Answer*: Section 44A of the Banking Regulation Act, 1949, requiring sanction of the **Reserve Bank of India (RBI)** (not NCLT under Companies Act ss. 230–232).
2. **SBI 2017 Merger & D-SIB Status**: Effective April 1, 2017, SBI merged with five associate banks and Bharatiya Mahila Bank. Under RBI's 2026 D-SIB list, which bucket and additional CET1 buffer apply to SBI?
   - *Answer*: **Bucket 4**, requiring **0.80%** additional CET1 over the capital conservation buffer (not the old 2022 Bucket 3 / 0.60%).
3. **Inbound Acquisition Reporting**: A European food company acquires existing shares of an unlisted Indian snacks firm from its promoters. Which FEMA/RBI reporting form is filed through the AD bank?
   - *Answer*: **Form FC-TRS** (for transfer of existing shares; Form FC-GPR applies to fresh issue of shares).
4. **Non-Legitimate M&A Motive**: Which of the following is NOT a legitimate reason for a merger or acquisition: (a) utilizing cash slack, (b) lawful loss carry-forward under s. 116 of the Income-tax Act, 2025, (c) tax evasion, (d) speed-to-market?
   - *Answer*: **(c) Tax evasion** — illegal tax evasion is never a legitimate M&A motive, whereas lawful tax shields under s. 116 IT Act 2025 (old s. 72A) are valid.
5. **Bootstrap Effect**: A company trading at a P/E of 25 acquires a company trading at a P/E of 12 in an all-stock deal with zero synergy, and post-merger EPS rises immediately. Does this prove economic value creation?
   - *Answer*: **No.** This is the **bootstrap effect (EPS illusion)** — purely arithmetic; without real synergy, the market re-rates the combined P/E downward to the weighted average.

## 8. Homework

- **Question**: Suppose Nazeer wants to merge Kudla Foods into Malnad Provisions through an NCLT scheme instead of just buying shares — who gets to vote, who can object, and how do we tell if Nazeer is overpaying for synergy? *(Answered inside C14's opening story.)*

## Machine-Check CSV (C13)

```
lesson,step,fids,qids
C13,1,C5.1f1 C5.1f6 C5.1f10,C5.1-2 C5.1-5 C5.1-8 C5.1-10 C5.1-11 C5.1-13 C5.1-14 C5.1-15 C5.1-27 C5.1-31 C5.1-34 C5.1-38 C5.1-43 C5.1-50
C13,2,C5.1f2 C5.1f3,C5.1-1 C5.1-17 C5.1-24 C5.1-26 C5.1-28 C5.1-29 C5.1-30 C5.1-32 C5.1-42
C13,3,C5.1f4 C5.1f5 C5.1f7,C5.1-3 C5.1-4 C5.1-6 C5.1-7 C5.1-16 C5.1-20 C5.1-21 C5.1-25 C5.1-33 C5.1-36 C5.1-39 C5.1-40 C5.1-41 C5.1-45 C5.1-46 C5.1-47 C5.1-49 C5.1-51 C5.1-52 C5.1-53 C5.1-54 C5.1-55
C13,4,C5.1f8 C5.1f9 C5.1f11 C5.1f12 C5.2f9 C5.2f10,C5.1-22 C5.1-23 C5.1-35 C5.1-48 C5.2-4 C5.2-5
C13,5,C5.2f1 C5.2f2 C5.2f6 C5.2f11 C5.2f12,C5.2-12 C5.2-13 C5.2-17 C5.2-18 C5.2-19
C13,6,C5.2f3 C5.2f8,C5.1-37 C5.2-1 C5.2-2 C5.2-14 C5.2-15 C5.2-20
C13,7,C5.2f4 C5.2f5 C5.2f7,C5.1-9 C5.2-3
C14,MOVE,,C5.1-44
```

*Note on `MOVE`*: `C5.1-44` is a numerical FCFF + Synergy/NPV case study whose M&A valuation formulas (`C5.4f1`, `C5.4f2`, `C5.4f6`, `C5.4f8`) are taught in **C14**.

---

# C14 — How a merger is done, and who gains (`C5.3`, `C5.4`)

## 1. Goal & Opening

- **Goal**: Walk through the statutory approval route for an Indian merger (Companies Act, SEBI, CCI/HHI) and compute merger synergy, cash vs. stock cost, acquirer NPV, maximum walk-away price, NOPAT, and restructuring value uplift.
- **Opening (from `story.md`)**: Picking up Akash's homework question, Padmini lays two folders on the table at Mandovi Bank. "Suppose Nazeer chooses a statutory merger of Kudla Foods into listed Malnad Provisions," she says. "First, the law decides who votes, who can object, and which regulators can stop the wedding. Second, arithmetic decides who actually pockets the gain — Rohini or Nazeer's shareholders — and whether Mandovi Bank's loan is safe."

## 2. Steps & 3. Depth

1. **Step 1 — The NCLT Merger Route (Companies Act, 2013 ss. 230–232) & SEBI Listed-Company Gate (`C5.3f1`, `C5.3f2`, `C5.3f3`, `C5.3f4`, `C5.3f9`)**
   - *Link*: Suppose Nazeer files a merger scheme — what exact sequence of doors must he pass through?
   - *Content (taught as an ordered story with memory hook **A-N-O-V-S** — **A**pply, **N**otify, **O**bjections, **V**ote, **S**EBI checks)*:
     1. **Apply** to NCLT (s. 230) to call meetings of members and creditors (NCLT may dispense with a creditors' meeting if creditors holding \$\ge 90%\$ in value agree by affidavit under s. 230(9)).
     2. **Notify** regulators (s. 230(5)): Central Government, Income-tax authorities, RBI, SEBI, RoC, Stock Exchanges, Official Liquidator, and CCI — **30-day window** for representations (silence = presumed no objection; listed companies must also put notice on website and obtain SEBI/exchange observation letters).
     3. **Objections** (s. 230): only holders of at least **10% shareholding** OR **5% of total outstanding debt** (per latest audited financials) can object.
     4. **Vote** (ss. 230(6), 232): **dual test** — simple **majority in number (headcount)** AND **75% (three-fourths) in value** of creditors or members voting. (Note ss. 235–236: 90% compulsory acquisition / minority squeeze-out.)
     5. **SEBI Master Circular (20 Jun 2023)** for listed companies like Malnad: (a) NOC from lending scheduled commercial banks/FIs/debenture trustees representing **\$\ge 75%\$ of secured creditors in value** (Para I(A)(2)(k)), and (b) e-voting approval by a **simple majority of public shareholders** (votes in favour > votes against) in specified promoter/dilution/non-listed-transfer schemes (Para I(A)(10)(b)).
   - *Depth*: **Asked often** — teach slowly as the 5-step **A-N-O-V-S** story with Akash checking Mandovi Bank's creditor rights.
2. **Step 2 — Fast-Track (s. 233) & Cross-Border (s. 234) Routes (`C5.3f5`, `C5.3f6`, `C5.3f7`)**
   - *Link*: Akash asks: "Does every small or group merger have to queue up at NCLT, and what if a foreign buyer enters?"
   - *Content*: **Section 233 Fast-Track** goes to the **Central Government (Regional Director)** without NCLT (unless RD refers objections to NCLT). Eligible: two or more small companies, holding + WOS, startups, and — per **MCA Amendment Rules dated 4 September 2025 (Rule 25(1A))** — unlisted companies (excluding s. 8) with aggregate loans/debentures/deposits \$\le \text{₹}200\text{ crore}\$ and no default, holding + non-WOS (transferor unlisted), fellow subsidiaries (transferor unlisted), and foreign holding–Indian WOS mergers. Conditions: **30-day notice** to RoC & OL, declaration of solvency, approval by members holding **\$\ge 90%\$ of total shares** (not merely present & voting!), and majority representing **9/10ths (90%) in value of creditors** (21-day meeting notice or written consent). **Section 234 Cross-Border**: requires **prior approval of RBI** (or deemed approval under FEMA Cross Border Merger Regulations); consideration in cash, Depository Receipts, or both.
   - *Depth*: **Asked once / syllabus core** — one sharp comparison card contrasting s. 230–232 (NCLT, 75% voting) vs. s. 233 (RD, 90% of total shares) vs. s. 234 (prior RBI approval).
3. **Step 3 — Competition Gate: CCI Deal Value Threshold & HHI (`C5.3f8`, `C5.3f10`)**
   - *Link*: Even if shareholders and creditors say yes, can the competition regulator block a giant horizontal merger?
   - *Content*: **Competition Act, 2002 s. 5(d) Deal Value Threshold (effective Sept 2024)**: mandatory CCI filing if transaction value **\$> \text{₹}2,000\text{ crore}\$** AND target has **Substantial Business Operations (SBO)** in India (non-digital SBO: \$\ge 10%\$ of global GMV/turnover AND \$> \text{₹}500\text{ crore}\$ in India; overrides small-target de minimis exemption). **Herfindahl-Hirschman Index (HHI)** = sum of squared percentage market shares (\$\max = 10,000\$ for monopoly). Under **US DOJ/FTC 2023 Merger Guidelines**, **HHI \$> 1,800\$** is highly concentrated and **\$\Delta\text{HHI} > 100\$** (or merged share \$> 30%\$ with \$\Delta\text{HHI} > 100\$) triggers structural presumption. *(Exam trap: older textbooks still quote **2010 Guidelines** — \$< 1,500\$ unconcentrated, \$1,500\text{–}2,500\$ moderately concentrated, \$> 2,500\$ highly concentrated, \$\Delta\text{HHI} > 200\$; know both and flag 2010 as old.)*
   - *Depth*: **Asked once** — teach HHI with one quick 4-firm square-and-add example and a 1-line DVT card.
4. **Step 4 — Unlevered Operating Profit (NOPAT) & Synergy Measurement (`C5.3f11`, `C5.4f1`, `C5.4f2`, `C5.4f6`, `C5.4f12`)**
   - *Link*: With the legal doors clear, Padmini opens the valuation sheet: "Before dividing the pie, measure how much bigger the pie gets."
   - *Content*: **NOPAT** = \$\text{EBIT} \times (1 - \text{Tax rate})\$ (`C5.3f11`) — theoretical unlevered operating profit ignoring debt/interest tax shield (starting point for FCFF; unlike FCFF, NOPAT still deducts D&A and omits CapEx/\$\Delta\text{NWC}\$). **Synergy (Economic Benefit / Gain)** = \$V_{AB} - (V_A + V_B)\$ (`C5.4f1`, `C5.4f2`) using market/intrinsic/fair values (never historical book value). Measure by valuing the combined firm with synergy and subtracting both standalone values under consistent assumptions, modeling timing delays and using a risk-appropriate discount rate for synergy cash flows (`C5.4f6`). **Debt & synergy** (`C5.4f12`): operating synergy (cost/revenue) is independent of financing; debt affects only **financial synergy** (interest tax shields and coinsurance debt capacity) plus distress risk.
   - *Depth*: **Asked often** — teach slowly with Kudla's NOPAT (`story.md` EBIT ₹8 cr) and Malnad+Kudla synergy sum. *(Check after 2 formulas — NOPAT and Synergy — before moving to Cost & NPV.)*
5. **Step 5 — Who Gains? Cash Offer vs. Stock Offer Cost, Acquirer NPV & Risk Sharing (`C5.4f3`, `C5.4f4`, `C5.4f5`, `C5.4f7`, `C5.4f10`)**
   - *Link*: Suppose synergy is ₹20 crore — does Nazeer keep all ₹20 crore, or does he hand it to Rohini?
   - *Content*:
     - **Cash offer**: \$\text{Cost}_{\text{cash}} = \text{Cash Paid} - V_B\$. Target locks in that exact gain; **acquirer shareholders bear 100% of synergy-failure risk**.
     - **Stock offer**: Target gets ownership fraction \$\alpha = \frac{N_{\text{new}}}{N_A + N_{\text{new}}}\$ of \$V_{AB}\$, so true \$\text{Cost}*{\text{stock}} = (\alpha \times V*{AB}) - V_B\$ (NOT \$N_{\text{new}} \times P_A - V_B\$, which forgets the synergy handed to target holders!). Both sides share synergy upside and failure risk proportionally.
     - **Acquirer NPV**: \$\text{NPV}_A = \text{Gain (Synergy)} - \text{Cost}\$. Positive synergy does NOT guarantee \$\text{NPV}_A > 0\$: if Premium > Synergy, you fall into the **Synergy Trap** (or **Winner's Curse** in competitive auctions).
     - **Signaling** (`C5.4f7`): acquirers prefer paying **cash** when they think their own stock is **undervalued**, and offering **stock** when they think their stock is **overvalued**.
   - *Depth*: **Asked often** — teach slowly, working Malnad–Kudla in cash AND in stock side by side.
2. **Step 6 — Walk-Away Ceiling Price & Restructuring Value Uplift (`C5.4f9`, `C5.4f11`)**
   - *Link*: Akash asks for two quick ceiling checks on his credit appraisal sheet: "What is Nazeer's absolute walk-away price, and how do we value permanent annual cost savings from restructuring?"
   - *Content*:
     - **Maximum economically justified offer price** (`C5.4f11`) = \$\text{Standalone } V_B + \text{PV(Synergies)} - \text{PV(One-Time Transaction & Integration Costs)}\$ (and minus any minimum benefit \$X\$ the acquirer insists on retaining).
     - **Restructuring Value Increase** (`C5.4f9`): \$\Delta\text{Firm Value} = \text{Expected Annual Cost Savings} \times \text{Capitalization Multiple}\$ (where \$\text{Multiple} = 1 / r\$, i.e., a zero-growth perpetuity \$\text{CF}/r\$). Do NOT add existing firm value when asked only for the *increase*.
   - *Depth*: **Asked often** (both formulas appeared in 2025–2026 cycles) — teach with one crisp worked sum each.

## 4. Confusions (5 Pairs)

1. **s. 230(6) NCLT Vote vs. s. 233 Fast-Track Vote vs. SEBI Public-Shareholder Vote**: *Test* — NCLT s. 230(6) = majority in number + 75% in value *voting*; Fast-Track s. 233 = 90% of *total* shares (via RD, no NCLT); SEBI Para I(A)(10)(b) = simple majority of *public* shareholders via e-voting.
2. **10% Equity Objection vs. 5% Debt Objection (s. 230)**: *Test* — Shareholders need **10%** to object; creditors need only **5%** of total outstanding debt.
3. **Stock-Deal Apparent Cost vs. True Cost**: *Test* — Apparent cost (\$N_{\text{new}} \times P_A - V_B\$) ignores synergy shared with the target; true \$\text{Cost}*{\text{stock}} = (\alpha \times V*{AB}) - V_B\$.
4. **NOPAT vs. FCFF**: *Test* — NOPAT = \$\text{EBIT}(1-t)\$ stops after tax (still deducts D&A, ignores CapEx and \$\Delta\text{NWC}\$); FCFF adjusts NOPAT for \$+ \text{D&A} - \text{CapEx} - \Delta\text{NWC}\$.
5. **Restructuring Value Increase vs. Post-Restructuring Total Value**: *Test* — Value *increase* is just \$\text{Annual Savings} \times \text{Multiple}\$; add existing firm value ONLY when asked for *total* post-restructuring value.

## 5. Mind Map

- **Centre**: Merger Mechanics & Gains
  - **Companies Act Routes**
    - s.230-232 NCLT (75%+headcount)
    - Objections (10% eq / 5% debt)
    - 30-day regulator notices
    - s.233 Fast-Track (RD, 90%)
    - s.234 Cross-Border (RBI)
  - **SEBI & Competition**
    - 75% secured-creditor NOC
    - Public shareholder e-voting
    - CCI DVT (>₹2,000 cr + SBO)
    - HHI (>1,800; old >2,500)
  - **Synergy & NOPAT**
    - NOPAT = EBIT(1 − t)
    - Synergy = V_AB − (V_A+V_B)
    - Use fair/market value
    - Debt = financial synergy only
  - **Who Gains (NPV)**
    - Cash: buyer bears 100% risk
    - Stock: Cost = α·V_AB − V_B
    - NPV_A = Synergy − Cost
    - Cash = undervalued signal
  - **Ceiling & Restructuring**
    - Max = V_B + Syn − IntCost
    - ΔValue = Savings × Multiple

## 6. Sums (Story Numbers, Basic Calculator, Worked Twice)

### Sum 1 — Kudla Foods NOPAT (from `story.md`)

- *Question*: Kudla Foods has EBIT ₹8 crore, interest ₹1 crore, and tax rate 25%. Compute Kudla's NOPAT. *(Pause)*
- *Calculator*: `1 − 0.25 = 0.75` → `8 × 0.75 = 6`.
- *Answer*: **₹6.00 crore**.
- *Meaning*: Kudla generates ₹6 crore of operating profit before debt effects — cleaner for comparing across different capital structures.
- *Second check*: Add back after-tax interest to PAT: `5.25 + (1 × 0.75) = 5.25 + 0.75 = ₹6.00 crore`.
- *When this road leads you wrong*: Treating NOPAT as free cash flow — it ignores CapEx and working-capital needs.

### Sum 2 — Malnad + Kudla Synergy & Cash-Offer NPV

- *Question*: Suppose Malnad Provisions standalone \$V_A = \text{₹}200\text{ crore}\$ (2 crore shares at ₹100), Kudla Foods standalone \$V_B = \text{₹}60\text{ crore}\$, and combined \$V_{AB} = \text{₹}280\text{ crore}\$. Suppose Nazeer offers **₹70 crore cash** for Kudla's equity. Find Synergy, Cash Cost, and Malnad's NPV. *(Pause)*
- *Calculator*:
  - Standalone sum: `200 + 60 = 260`; Synergy: `280 − 260 = 20`.
  - Cash Cost (premium): `70 − 60 = 10`.
  - \$\text{NPV}_A\$: `20 − 10 = 10`.
- *Answer*: Synergy = **₹20 crore**, Cash Cost = **₹10 crore**, \$\text{NPV}_A = \text{₹}10\text{ crore}\$.
- *Meaning*: The ₹20 crore synergy splits evenly — Rohini locks in ₹10 crore premium, Malnad keeps ₹10 crore NPV, and Malnad bears 100% of synergy-failure risk.
- *Second check*: Malnad post-merger wealth \$= 280 - 70 = 210\$; gain \$= 210 - 200 = \text{₹}10\text{ crore}\$.
- *When this road leads you wrong*: Using book value instead of market/fair value for \$V_B\$, or ignoring integration costs.

### Sum 3 — Same Deal Paid in Stock (True Cost vs. Apparent Cost)

- *Question*: Suppose instead of ₹70 crore cash, Nazeer offers **0.70 crore new Malnad shares** (worth ₹70 crore at Malnad's pre-merger ₹100 price). Find \$\alpha\$, True \$\text{Cost}_{\text{stock}}\$, and \$\text{NPV}_A\$. *(Pause)*
- *Calculator*:
  - Total shares: `2 + 0.70 = 2.70`; \$\alpha\$: `0.70 ÷ 2.70 = 0.259259`.
  - Target's post-merger slice: `0.259259 × 280 = 72.5926`.
  - True \$\text{Cost}_{\text{stock}}\$: `72.5926 − 60 = 12.59`.
  - \$\text{NPV}_A\$: `20 − 12.59 = 7.41`.
- *Answer*: \$\alpha = 25.93%\$, True Cost = **₹12.59 crore**, \$\text{NPV}_A = \text{₹}7.41\text{ crore}\$.
- *Meaning*: Paying in shares costs Malnad ₹2.59 crore MORE than cash because Rohini's shareholders now own 25.93% of the ₹20 crore synergy — but they also share downside risk if synergy fails.
- *Second check*: Malnad's share \$(1 - \alpha) \times V_{AB} - V_A = (2 \div 2.70) \times 280 - 200 = 207.41 - 200 = \text{₹}7.41\text{ crore}\$.
- *When this road leads you wrong*: Computing stock cost at pre-merger ₹100 (`70 − 60 = 10`), which hides the synergy shared with target holders.

### Sum 4 — Maximum Walk-Away Price & Restructuring Value Uplift

- *Question A*: With Kudla standalone \$V_B = \text{₹}60\text{ crore}\$, PV of synergies = ₹20 crore, and one-time integration costs = ₹4 crore, what is Malnad's maximum justified price? *(Pause)*
  - *Calculator*: `60 + 20 − 4 = 76`. *Answer*: **₹76 crore**. *Check*: Net synergy \$= 20 - 4 = 16\$; `60 + 16 = ₹76 crore`.
- *Question B*: Suppose warehouse restructuring saves Kudla ₹2 crore per year permanently at a capitalization multiple of 8 (\$r = 12.5%\$). What is the value *increase*? *(Pause)*
  - *Calculator*: `2 × 8 = 16`. *Answer*: **₹16 crore increase**. *Check*: `2 ÷ 0.125 = ₹16 crore`.
- *When this road leads you wrong*: Adding Kudla's existing ₹60 crore value when the question asks only for the *increase*.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Vapi Polymers Limited & Ankleshwar Resins Limited (Vapi, Gujarat)

**Vapi Polymers Limited**, a listed specialty-plastics maker in Vapi (MD **Harshad Desai**, independent director **Farida Patel**), plans to merge with **Ankleshwar Resins Limited** under Sections 230–232 of the Companies Act, 2013. Standalone fair values are \$V_A = \text{₹}400\text{ crore}\$ (Vapi) and \$V_B = \text{₹}120\text{ crore}\$ (Ankleshwar); combined value with synergy is \$V_{AB} = \text{₹}560\text{ crore}\$. One-time integration and legal costs have a PV of ₹8 crore. Vapi offers **₹135 crore cash** for Ankleshwar's equity. In the specialty-resins market, four firms hold shares of 35%, 25% (Vapi), 20% (Ankleshwar), and 20%. At the NCLT-ordered shareholder meeting, 78% in value vote yes, but only 45% of shareholders by headcount vote yes. A minority shareholder holding 6% equity and a lender holding 6% of total outstanding debt both seek to file formal objections before NCLT.

**Questions (1 mark each)**:

1. Calculate total synergy, Vapi's cash-offer NPV (ignoring integration costs), and Vapi's maximum economically justified offer price (including the ₹8 crore integration cost).
   - *Answer*: Synergy \$= 560 - (400 + 120) = \text{₹}40\text{ crore}\$. Cash-offer \$\text{NPV}_A = 40 - (135 - 120) = \text{₹}25\text{ crore}\$. Maximum justified price \$= 120 + 40 - 8 = \text{₹}152\text{ crore}\$.
2. Did the shareholder vote pass Section 230(6) of the Companies Act, 2013?
   - *Answer*: **No.** Section 230(6) requires BOTH a simple majority in number (headcount \$> 50%\$) AND 75% in value voting. Headcount was only 45%, so the resolution fails.
3. Between the 6% equity shareholder and the 6% debt holder, who is legally entitled to file an objection under Section 230?
   - *Answer*: Only the **6% debt holder** (debt objection threshold is \$\ge 5%\$ of total outstanding debt). The 6% shareholder fails the **\$\ge 10%\$ shareholding** threshold.
4. Compute the pre-merger HHI and \$\Delta\text{HHI}\$ for the Vapi–Ankleshwar combination, and state whether it triggers structural presumption under the 2023 US DOJ/FTC Guidelines.
   - *Answer*: Pre-merger HHI \$= 35^2 + 25^2 + 20^2 + 20^2 = 1,225 + 625 + 400 + 400 = \mathbf{2,650}\$. \$\Delta\text{HHI} = 2 \times 25 \times 20 = \mathbf{1,000}\$ (post-merger HHI \$= 3,650\$). Yes — both HHI \$> 1,800\$ and \$\Delta\text{HHI} > 100\$ (and even old 2010 thresholds \$> 2,500\$ and \$> 200\$) are breached.
5. Since Vapi Polymers is a listed company, what additional secured-creditor NOC percentage is mandated under SEBI's Master Circular (20 June 2023)?
   - *Answer*: NOC from lending scheduled commercial banks/FIs/debenture trustees representing **\$\ge 75%\$ of secured creditors in value** (Para I(A)(2)(k)).

### 5 Past-Exam Style Questions (Untouched Points)

1. **Fast-Track Eligibility (Sept 2025 Amendment)**: Under the MCA September 2025 amendment to Rule 25(1A) of Section 233, an unlisted company (other than s. 8) with no default can use the fast-track merger route with the Regional Director if its aggregate outstanding loans, debentures, and deposits do not exceed what limit?
   - *Answer*: **₹200 crore** (with \$\ge 90%\$ of total shares and \$9/10\text{ths}\$ in value of creditors approving).
2. **Cross-Border Merger Approval**: Under Section 234 of the Companies Act, 2013, an Indian company merging with a foreign company in a notified jurisdiction must obtain prior approval from which authority?
   - *Answer*: **Reserve Bank of India (RBI)** (prior approval or deemed approval under FEMA Cross Border Merger Regulations).
3. **CCI Deal Value Threshold**: Under Section 5(d) of the Competition Act, 2002 (effective September 2024), CCI filing is triggered even for a small target if deal value exceeds what figure and what India-nexus test is met?
   - *Answer*: Deal value **\$> \text{₹}2,000\text{ crore}\$** AND target has **Substantial Business Operations (SBO)** in India (non-digital: \$\ge 10%\$ global GMV/turnover and \$> \text{₹}500\text{ crore}\$ in India).
4. **Payment-Method Signaling**: When an acquirer chooses to pay 100% in cash rather than its own shares, what does this signal to the market about management's view of its own stock?
   - *Answer*: Management believes its own stock is **undervalued** (offering stock signals management views its stock as overvalued).
5. **Debt and Synergy**: Does increasing acquisition debt create *operating* synergy?
   - *Answer*: **No.** Operating synergy (cost/revenue) is independent of financing; debt affects only **financial synergy** (interest tax shields and coinsurance debt capacity) while raising financial distress risk.

## 8. Homework

- **Question**: Suppose Nazeer decides to pay Rohini in Malnad Provisions shares instead of cash — how many Malnad shares should Rohini get for every Kudla share, and what if Nazeer only wants to buy Kudla's cashew-roasting plant and leave the rest behind? *(Answered inside C15's opening story.)*

## Machine-Check CSV (C14)

```
lesson,step,fids,qids
C14,1,C5.3f1 C5.3f2 C5.3f3 C5.3f4 C5.3f9,C5.3-1
C14,2,C5.3f5 C5.3f6 C5.3f7,
C14,3,C5.3f8 C5.3f10,C5.3-4
C14,4,C5.3f11 C5.4f1 C5.4f2 C5.4f6 C5.4f12,C5.2-7 C5.2-8 C5.2-16 C5.3-5 C5.3-10 C5.4-2 C5.4-6 C5.4-7 C5.4-11 C5.4-13 C5.4-14 C5.4-17 C5.4-20
C14,5,C5.4f3 C5.4f4 C5.4f5 C5.4f7 C5.4f10,C5.2-6 C5.2-11 C5.4-1 C5.4-3 C5.4-4 C5.4-5 C5.4-9 C5.4-12 C5.4-15
C14,6,C5.4f9 C5.4f11,C5.4-8 C5.4-18 C5.4-19 C5.14-10
C14,SAME,C5.4f8,
C19,MOVE,,C5.3-6 C5.3-7 C5.3-9
```

*Notes*:

- `C5.4f8` (`SAME`) repeats the core synergy & NPV formulas already taught in `C5.4f1`, `C5.4f2`, and `C5.4f5`.
- `C5.3-6`, `C5.3-7`, and `C5.3-9` (`MOVE` to `C19`) test investment banker roles (`C6.1f1`, `C6.1f8`) and post-merger/taxation roles (`C6.3f1`, `C5.11f1–f2`), which are not in `C14_facts.csv` and belong to C19/C18.

---

## Closing Notes (Part 1 — C13 & C14)

### NUMBERS WE ADDED (for reuse in C15–C20)

- **C14 — Kudla Foods Limited** (derived from `story.md`): PBT = ₹7 crore (`8 − 1`), Tax = ₹1.75 crore (`25% of 7`), EPS = ₹5.25 (`5.25 / 1 cr shares`), NOPAT = ₹6 crore (`8 × 0.75`). Added standalone equity value \$V_B = \text{₹}60\text{ crore}\$ (₹60/share).
- **C14 — Malnad Provisions Limited** (listed acquirer): 2 crore shares, market price ₹100/share → standalone equity value \$V_A = \text{₹}200\text{ crore}\$.
- **C14 — Hypothetical ("suppose") Malnad–Kudla Deal Figures**: Combined equity value \$V_{AB} = \text{₹}280\text{ crore}\$ (Synergy = ₹20 crore), one-time integration cost PV = ₹4 crore (walk-away ceiling ₹76 crore); cash-offer illustration ₹70 crore; stock-offer illustration 0.70 crore new Malnad shares; warehouse restructuring illustration ₹2 crore/year at 8× multiple (₹16 crore uplift).

### Forward-Dependency & Class Load Notes

- **Need something taught later?** C13 introduces the bootstrap EPS illusion conceptually (`C5.2f5`), while the full share-swap arithmetic lives in **C15**; `C5.1-44` (FCFF + synergy numerical) moves cleanly from C13 to **C14**, and `C5.3-6`, `C5.3-7`, `C5.3-9` (investment banker roles) move from C14 to **C19**.
- **Too full or too thin?** Both **C13** (24 facts, 7 steps) and **C14** (23 facts, 6 steps) sit comfortably below the 35-fact ceiling with one cohesive story each; neither needs splitting.
