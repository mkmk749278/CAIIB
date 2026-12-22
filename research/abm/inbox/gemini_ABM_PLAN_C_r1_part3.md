# ABM PLAN C r1 (Part 3 of 3): Module C Lesson Plans — C22 to C31 + End-of-Module Audit

Companion file to from_gemini_ABM_PLAN_C_r1.md (C01–C10) and from_gemini_ABM_PLAN_C_r1_part2.md (C11–C21).

## Lesson C22 — Credit Risk: Factors, Mitigation, and RBI Rules

- **Sub-topics**: C7.1 (Meaning of Credit Risk), C7.2 (Factors Affecting Credit Risk), C7.3 (Steps taken to Mitigate Credit Risks), C7.8 (RBI guidelines on Credit Risk Management)

- **Recalls**: Credit appraisal & exposure norms from C03, security/collaterals from C02, and ECGC/CGTMSE guarantees from C18–C19.

1.  **Goal**: After this lesson, an officer can decompose credit risk into default, migration, concentration, and annihilation risk, compute Expected Credit Loss (EL = PD × LGD × EAD), apply Partial Credit Enhancement (PCE) and collateral/guarantee mitigants, and state RBI's core Credit Risk Management governance rules.

2.  **Opening**: Two corporate accounts in your branch both have ₹50 crore exposure: Account A is an AA-rated textile exporter facing sudden rupee appreciation and single-buyer concentration, while Account B is an unrated real-estate builder seeking a bond issue with Partial Credit Enhancement. Which risks can you diversify, which can you mitigate, and what ceiling does RBI place on PCE?

3.  **Teaches, in order**:

    - **C7.1 — Meaning & Components of Credit Risk**:

      - Risk that a borrower or counterparty fails to meet contractual obligations on time.

      - Core components: **Default Risk**, **Credit Spread / Migration Risk** (rating downgrade), **Concentration Risk** (single borrower, group, sector, geography), **Country/Transfer Risk**, and **Annihilation Risk** (catastrophic tail risk that wipes out bank capital if correlated exposures fail together).

      - Expected Loss formula: EL = PD × LGD × EAD (Probability of Default × Loss Given Default × Exposure at Default); Unexpected Loss (UL) covered by **Capital**, Expected Loss (EL) covered by **Provisions / Pricing**.

    - **C7.2 — Internal vs. External Factors Affecting Credit Risk**:

      - **Internal factors**: weak credit appraisal, poor post-sanction monitoring, over-concentration, defective documentation, excessive reliance on collateral over cash flow.

      - **External factors**: macroeconomic slowdown, interest rate/FX volatility, industry cyclicality, regulatory/policy shifts, natural calamities.

    - **C7.3 — Credit Risk Mitigation (6 verified RBI fact rows)**:

      - Collateral & margin haircuts, third-party/sovereign/ECGC/CGTMSE guarantees, netting, covenants, syndication/consortium sharing, **Partial Credit Enhancement (PCE)** to corporate bonds (RBI PCE norms — aggregate PCE cap by all banks up to **50%** of bond issue size, subject to individual bank caps and rating-upgrade rules), and credit insurance.

    - **C7.8 — RBI Guidelines on Credit Risk Management (15 verified RBI fact rows)**:

      - Board-approved Credit Risk Management Policy, **Credit Risk Management Committee (CRMC)**, separation of credit sanction from credit risk monitoring/review, **Loan Review Mechanism (LRM)**, prudential exposure ceilings (LEF), risk-based pricing, stress testing, and independent credit audit.

4.  **Confusions**:

    - *Wrong belief*: Expected Loss (EL) is absorbed by Tier-1 regulatory capital, while Unexpected Loss (UL) is covered by pricing. → *One-line test*: **EL** is priced into interest/provisions; **Capital** absorbs **Unexpected Loss (UL)**.

    - *Wrong belief*: Partial Credit Enhancement (PCE) can cover 100% of a corporate bond issue like a full Bank Guarantee. → *One-line test*: PCE is *partial* — RBI caps aggregate bank PCE at **50%** of the bond issue size (never 100% full guarantee).

    - *Wrong belief*: Credit risk occurs only when a borrower actually defaults (misses 90 days). → *One-line test*: **Migration risk** (rating downgrade widening credit spreads) causes mark-to-market loss even before default.

    - *Wrong belief*: Taking strong collateral eliminates credit risk completely. → *One-line test*: Collateral reduces **LGD** (loss severity), not **PD** (probability of default) — cash flow repays loans, not collateral.

5.  **Picture**: An **EL = PD × LGD × EAD Equation Bar** above a **Two-Shield Mitigation Diagram** (Shield 1: Pre-Default — Appraisal, Covenants, Diversification \| Shield 2: Post-Default — Collateral, ECGC/CGTMSE, PCE ≤50%).

6.  **Sums**:

    - **Expected Credit Loss (EL)**:

      - *Data*: Corporate loan Exposure at Default (EAD) = **₹80 crore**, Probability of Default (PD) = **2.5%**, Recovery Rate = **60%** → LGD = 100% − 60% = 40%.

      - *Calculation*: EL = 80 × 2.5% × 40% = 80 × 0.025 × 0.40 = ₹0.80 crore (**₹80 lakh**).

      - *Calculator keys*: 80 × 2.5 % × 40 % = 0.8. *Double-check*: 2.5% × 40% = 1%; 1% of ₹80 cr = ₹0.80 cr = ₹80 lakh. Exact.

7.  **How it is asked**:

    - State the aggregate bank limit on **Partial Credit Enhancement (PCE)** (50% of bond issue size). *(MCQ & **without options**; bank \[C7.3\] and cross-tagged \[C9.3\], 7 sources)*

    - Compute Expected Credit Loss (EL = PD × LGD × EAD). *(Numerical; bank \[C7.1\], 2026-12)*

    - Define **annihilation risk**, concentration risk, and internal vs. external credit risk factors. *(MCQ & case; bank \[C7.1\] / \[C7.2\], 45 rows)*

    - Identify RBI's Credit Risk Management governance pillars (CRMC, LRM, exposure ceilings). *(MCQ; bank \[C7.8\], 6 rows)*

8.  **Case**: A bank sanctions ₹60 crore to an infrastructure SPV (PD = 3%, Recovery = 50%) and also proposes to provide 60% Partial Credit Enhancement on the SPV's ₹100 crore bond issue. Questions: (1) Compute Expected Loss on the ₹60 crore loan (60 × 3% × 50% = ₹0.90 crore). (2) Does the 60% PCE proposal comply with RBI's aggregate PCE ceiling (No — max 50%)? (3) Should EL be covered by provisions/pricing or Tier-1 capital?

9.  **Check before the script**: Per C2_status.md, C7.1 and C7.2 are textbook concepts with no RBI primary source yet — cite textbook definitions cleanly without inventing circular numbers; verify RBI's latest PCE circular caps (aggregate 50% and single-bank cap) before locking claims.csv. Note that four NPA+ECGC provisioning questions cross-tagged under \[C7.2\] in bank.csv are taught with full numericals in **C25**.

10. **Homework**: Once you know credit risk exists, how do banks score a borrower from AAA to D — and what is the difference between internal ratings and external ratings? *(Answered in C23 warm-up.)*

## Lesson C23 — Credit Ratings: Internal, External, and Methodology

- **Sub-topics**: C7.4 (Credit Rating — Concept & Uses), C7.5 (Internal vs. External Credit Ratings), C7.6 (Methodology of Credit Rating & Loan Review Mechanism)

- **Recalls**: Credit risk components (PD, LGD) and CRMC from C22.

1.  **Goal**: After this lesson, an officer can distinguish internal bank ratings from SEBI-registered external CRA ratings, explain point-in-time vs. through-the-cycle scoring, list the parameters weighted in a credit rating model, and state the role of the Loan Review Mechanism (LRM).

2.  **Opening**: Your credit committee receives a ₹120 crore term-loan proposal rated "A+" by an external agency (CRISIL), yet your bank's own internal rating model scores the borrower as "BB+ (High Risk)" because of stretched receivables. Which rating drives Basel risk weights, which drives internal pricing/sanction authority, and can an external rating replace internal appraisal?

3.  **Teaches, in order**:

    - **C7.4 — Credit Rating Concept & Uses (1 verified RBI fact row)**:

      - Standardized alphanumeric opinion on relative creditworthiness / timely debt servicing capacity (not a recommendation to buy/sell/hold equity, and not a guarantee against default).

      - Uses: sanction delegation, risk-based pricing (spread over MCLR/EBLR), Basel III risk weighting, portfolio monitoring, and transition/migration matrix tracking.

    - **C7.5 — Internal vs. External Credit Ratings (1 verified RBI fact row)**:

      - **Internal Rating**: Built and maintained by the bank itself (mandatory for all credit exposures above bank threshold); used for sanctioning, pricing, early warning, and IRB approaches; reflects **Point-in-Time (PiT)** borrower condition; **never** includes the rate of interest charged as an input parameter (interest rate is an *output* of the rating!).

      - **External Rating**: Issued by RBI-accredited / SEBI-registered **External Credit Assessment Institutions (ECAIs)** (CRISIL, ICRA, CARE, India Ratings, Acuité, Infomerics, etc.); used for Basel III Standardised Approach risk weights and bond markets; typically **Through-the-Cycle (TTC)**; cannot substitute for the bank's independent internal appraisal.

    - **C7.6 — Rating Methodology & Loan Review Mechanism (LRM)**:

      - Core scoring pillars: **Financial Risk** (leverage, DSCR, ICR, liquidity, profitability), **Business/Industry Risk** (market share, cyclicality, entry barriers), **Management Risk** (integrity, track record, succession), and **Facility/Security Risk** (collateral, structure — in two-dimensional rating: **Obligor Rating \[PD\]** vs. **Facility Rating \[LGD\]**).

      - **Loan Review Mechanism (LRM)**: Independent post-sanction review of large credit portfolios to verify rating accuracy, compliance with sanction terms, early identification of deteriorating accounts, and feedback to top management.

4.  **Confusions**:

    - *Wrong belief*: The rate of interest charged on the loan is an input factor used to calculate a borrower's credit rating. → *One-line test*: Interest rate is an **output** (consequence) of the rating, **never** an input parameter!

    - *Wrong belief*: A strong external rating (AA/AAA) allows the bank to skip its own internal credit rating. → *One-line test*: External ratings **supplement** — never replace — the bank's mandatory internal credit appraisal and rating.

    - *Wrong belief*: Obligor Rating and Facility Rating measure the same thing. → *One-line test*: **Obligor Rating** measures borrower **PD**; **Facility Rating** captures transaction-specific collateral/structure (**LGD**).

    - *Wrong belief*: Loan Review Mechanism (LRM) is performed by the same branch officer who sanctioned the loan. → *One-line test*: LRM must be **independent** of the credit-sanctioning line to prevent bias.

5.  **Picture**: A **Two-Column Internal vs. External Rating Comparison** (Internal: Bank-owned, PiT, Sanction & Pricing, 2D Obligor/Facility vs. External: ECAI, TTC, Basel Standardised Risk Weights) above a **4-Pillar Rating Funnel** (Financial + Business + Management + Facility → Score → Pricing).

6.  **Sums**:

    - **Weighted Credit Rating Score**:

      - *Data*: Bank's internal model weights Financial = **45%**, Business = **25%**, Management = **20%**, Facility/Collateral = **10%**. Borrower scores 80, 70, 60, and 90 respectively (out of 100).

      - *Calculation*: (80 × 0.45) + (70 × 0.25) + (60 × 0.20) + (90 × 0.10) = 36 + 17.5 + 12 + 9 = 74.5.

      - *Check 2*: Weights sum to 45 + 25 + 20 + 10 = 100%; 36 + 17.5 = 53.5; 53.5 + 12 = 65.5; 65.5 + 9 = 74.5. Exact.

7.  **How it is asked**:

    - Spot the invalid parameter in credit rating (interest rate charged is NOT an input). *(MCQ; bank \[C7.4\], 14 rows)*

    - Distinguish internal vs. external credit ratings, ECAI list, and two-dimensional rating (Obligor vs. Facility). *(MCQ & case; bank \[C7.5\], 10 rows)*

    - State the primary objective of the **Loan Review Mechanism (LRM)**. *(MCQ; bank \[C7.6\], 6 rows)*

8.  **Case**: A corporate borrower gets an external rating of "A" from an ECAI, while the bank's LRM team downgrades its internal Obligor Rating by two notches due to falling DSCR and delayed statutory dues, even though collateral value rose. Questions: (1) Why did the Obligor Rating fall despite higher collateral? (2) Which team detected the discrepancy (LRM)? (3) Should the interest spread increase or decrease?

9.  **Check before the script**: Per C2_status.md, C7.6 (methodology & LRM) has no RBI primary source yet — verify the exact RBI Risk Management Systems circular for LRM wording and current accredited ECAI list before locking claims.csv.

10. **Homework**: If a bank wants to transfer credit risk to another market participant without selling the loan — or check a borrower's credit bureau history across all banks — what instruments and institutions does RBI provide? *(Answered in C24 warm-up.)*

## Lesson C24 — Credit Derivatives and Credit Information Companies (CICs)

- **Sub-topics**: C7.7 (Credit Derivatives — CDS, CLN, TRS, RBI Rules), C7.9 (Credit Information Companies — CICs, CRILC, LEI)

- **Recalls**: Credit risk mitigation from C22 and external ratings from C23.

1.  **Goal**: After this lesson, an officer can distinguish Credit Default Swaps (CDS), Credit-Linked Notes (CLNs), and Total Return Swaps (TRS), state RBI's permitted Indian CDS rules, and apply CIC, CRILC (₹5 crore), and Legal Entity Identifier (LEI) reporting rules.

2.  **Opening**: A bank holds ₹100 crore in AA-rated corporate bonds and wants to buy default protection without selling the bonds; meanwhile, a mid-size borrower with ₹6 crore aggregate bank exposure shows 35 days overdue in another bank. Which credit derivative hedges the bond, and which RBI repository flags the ₹6 crore stress?

3.  **Teaches, in order**:

    - **C7.7 — Credit Derivatives (9 verified RBI fact rows)**:

      - **Credit Default Swap (CDS)**: Bilateral contract where **Protection Buyer** pays a periodic premium/fee to **Protection Seller** in exchange for payout if a specified **Credit Event** (bankruptcy, failure to pay, restructuring) occurs on the reference obligation. Under **RBI Master Direction — Reserve Bank of India (Credit Derivatives) Directions**, CDS is permitted on eligible Indian corporate bonds (and rated/unrated specified instruments per current Direction); naked CDS rules and eligible market-makers vs. retail/non-retail users.

      - **Credit-Linked Note (CLN)**: Funded credit derivative — a debt security with an **embedded CDS**; the protection seller pays cash upfront to buy the note and bears credit loss on a credit event (eliminating counterparty risk for the protection buyer).

      - **Total Return Swap (TRS)**: Exchanges the total economic return (coupon + price appreciation/depreciation) of a reference asset for a floating benchmark + spread (transfers *both* credit risk and market risk).

    - **C7.9 — Credit Information Companies (CICs), CRILC & LEI (6 verified RBI fact rows)**:

      - **CICs** (regulated under **Credit Information Companies (Regulation) Act, 2005**): 4 RBI-licensed CICs in India — **TransUnion CIBIL, Equifax, Experian, CRIF High Mark**. Mandatory membership of all Credit Institutions (banks, NBFCs, ARCs) in **all four CICs**; fortnightly/regular data submission rules and borrower dispute resolution (compensation for delayed rectification under RBI's CIC framework).

      - **CRILC (Central Repository of Information on Large Credits)**: RBI repository where banks report all borrowers with aggregate credit exposure of **₹5 crore and above** (quarterly reporting + weekly Friday reporting of SMA-2 / default for large borrowers).

      - **Legal Entity Identifier (LEI)**: **20-character alphanumeric** global code (ISO 17442) mandatory in phases for non-individual borrowers with aggregate exposure of **₹5 crore and above** (and cross-border/large-value RTGS/NEFT ≥ ₹50 crore).

4.  **Confusions**:

    - *Wrong belief*: A Credit Default Swap (CDS) requires the protection seller to pay cash upfront at inception. → *One-line test*: **CDS** is **unfunded** (payout only on credit event); **CLN** is **funded** (cash paid upfront).

    - *Wrong belief*: CRILC tracks all retail and MSME loans down to ₹1 lakh. → *One-line test*: **CRILC** threshold is **₹5 crore and above** aggregate exposure; smaller loans are tracked via **CICs**.

    - *Wrong belief*: A bank only needs to join one CIC (like CIBIL) to comply with RBI rules. → *One-line test*: RBI mandates membership and reporting to **all 4 licensed CICs** (CIBIL, Equifax, Experian, CRIF High Mark).

    - *Wrong belief*: LEI is a 16-digit number issued by CIBIL. → *One-line test*: **LEI** is a **20-character alphanumeric** global code (ISO 17442), issued in India by **LEIL** (CCIL subsidiary).

5.  **Picture**: A **CDS vs. CLN Flow Diagram** (Unfunded CDS: Premium → / Credit-Event Payout ← vs. Funded CLN: Upfront Principal → / Reduced Redemption on Default) beside a **3-Layer Credit Data Pyramid** (CICs: All Loans → CRILC: ≥₹5 cr → LEI: 20-char Global ID ≥₹5 cr).

6.  **Sums**:

    - **CDS Payout on Default**:

      - *Data*: Bank buys CDS protection on **₹50 crore** notional corporate bonds at **120 bps (1.20% p.a.)** annual premium. A credit event occurs and post-default recovery value of the bonds is **35%**.

      - *Calculation*: Annual CDS premium = 50 cr × 1.20% = ₹0.60 crore (₹60 lakh). Cash-settled CDS payout = Notional × (1 − Recovery) = 50 × (1 − 0.35) = 50 × 0.65 = ₹32.50 crore.

      - *Double-check*: 35% × 50 = 17.50 cr recovered from bond + 32.50 cr from CDS seller = 50.00 cr full notional protected. Exact.

7.  **How it is asked**:

    - Define **Credit-Linked Notes (CLNs)** and distinguish funded vs. unfunded credit derivatives. *(MCQ; bank \[C7.7\], 2 rows)*

    - State the **CRILC reporting threshold (₹5 crore)** and **LEI length/threshold (20-char, ≥₹5 crore)**. *(MCQ & **without options**; bank \[C7.9\], 4 rows)*

    - State the current-account reporting threshold / RBI Credit Derivatives eligibility rules. *(**Without options** & MCQ; bank \[C7.7\])*

8.  **Case**: A corporate borrower with ₹12 crore aggregate exposure across two banks fails to obtain an LEI before renewal, while one bank buys a ₹10 crore CDS on the borrower's bonds. Questions: (1) Can the bank renew/enhance the ₹12 crore credit facility without a valid 20-character LEI? (2) Must the ₹12 crore exposure be reported to CRILC? (3) If the borrower defaults with 40% recovery, how much does the CDS protection seller pay (₹6 crore)?

9.  **Check before the script**: Per C2_status.md, verify the exact **15-day** CIC reporting / dispute-compensation rule in RBI 13145 ch. VI-A (one of the 6 status-flagged rows where the figure sits away from the quoted sentence) and current RBI Credit Derivatives Directions before locking claims.csv.

10. **Homework**: When a borrower actually misses an instalment on Day 1, Day 31, Day 61, and Day 91, how does the account travel from Standard to SMA to NPA — and how much profit must the bank set aside as provision? *(Answered in C25 warm-up.)*

## Lesson C25 — Default, SMA, NPA Classification, and Provisioning

- **Sub-topics**: C8.1 (Default, SMA-0/1/2, NPA 90-Day Rule, Out-of-Order CC/OD, Asset Classification & Provisioning Norms, ECGC Cover Provisioning)

- **Recalls**: CRILC ≥₹5 crore reporting from C24 and ECGC/CGTMSE guarantees from C18–C19.

1.  **Goal**: After this lesson, an officer can classify any overdue account into SMA-0/1/2 or NPA (Substandard, Doubtful D1/D2/D3, Loss), apply the "Out of Order" CC/OD test and agricultural crop-season rules, and compute exact RBI NPA provisions (including secured/unsecured splits and ECGC cover) on the basic calculator.

2.  **Opening**: At your branch's 31 March closing, you face four stressed loans: a ₹100L secured Substandard loan, a ₹40L unsecured Substandard loan, a ₹100L Doubtful-2 loan (2 years in Doubtful, ₹60L security), and a ₹20L Loss asset — plus a Cash Credit account whose credits for 90 days didn't even cover the interest debited. How much total provision hits your branch P&L tonight?

3.  **Teaches, in order**:

    - **C8.1 — Complete IRAC (Income Recognition, Asset Classification & Provisioning) Framework (63 verified RBI fact rows)**:

      - **SMA Buckets (Early Stress)**:

        - **SMA-0**: Principal/interest overdue **1 to 30 days** (note: for revolving CC/OD facilities, SMA-0 does *not* apply — revolving facilities start at SMA-1!).

        - **SMA-1**: Overdue **31 to 60 days** (or CC/OD continuously overdrawn \>30 to 60 days).

        - **SMA-2**: Overdue **61 to 90 days** (or CC/OD continuously overdrawn \>60 to 90 days).

      - **NPA Triggers**:

        - Term Loan: interest and/or principal overdue for **more than 90 days** (daily day-end flagging!).

        - CC/OD **"Out of Order"**: balance continuously exceeds sanctioned limit/DP for **\>90 days**, OR no credits for 90 days, OR credits during 90 days are **not enough to cover the interest debited** during the same period.

        - Bills Purchased/Discounted: overdue **\>90 days**.

        - Agricultural loans: **2 crop seasons** (short-duration crops) / **1 crop season** (long-duration crops).

        - **Borrower-wise (not facility-wise)** NPA classification; **upgradation to Standard** only after **entire arrears** of principal and interest are paid!

      - **NPA Asset Categories & Provisioning Rates**:

        - **Standard Assets**: Farm/SME **0.25%**, Commercial Real Estate (CRE) **1.00%**, CRE-Residential Housing **0.75%**, all other standard advances **0.40%**.

        - **Substandard** (NPA ≤ 12 months): **15%** on secured portion; **25%** on unsecured exposures *ab initio* (**20%** for unsecured infrastructure escrow accounts).

        - **Doubtful** (remained Substandard \> 12 months): **100%** on unsecured portion; on **secured** portion: **D1** (up to 1 year) = **25%**, **D2** (1 to 3 years) = **40%**, **D3** (\> 3 years) = **100%**.

        - **Loss Asset**: **100%** (or written off).

      - **Provisioning with ECGC / CGTMSE Cover**: Deduct realizable security first → apply ECGC/CGTMSE % on the *unsecured* balance (no provision on ECGC-guaranteed portion) → provide **100%** on the remaining unguaranteed unsecured balance + applicable secured % on security!

      - **Income Recognition**: Accrual stops on NPA; interest recognized strictly on **cash/realization basis**; earlier unrealized interest must be reversed.

      - **Provisioning Coverage Ratio (PCR)** historical 70% benchmark context.

4.  **Confusions**:

    - *Wrong belief*: Paying just one overdue EMI upgrades an NPA account back to Standard. → *One-line test*: Upgradation requires clearing **100% of entire arrears** (principal + interest) across all facilities of the borrower.

    - *Wrong belief*: A Cash Credit account can be classified as SMA-0. → *One-line test*: **Revolving CC/OD** accounts have **no SMA-0** — they move straight to **SMA-1** (\>30–60 days) and **SMA-2** (\>60–90 days).

    - *Wrong belief*: If a borrower's Term Loan turns NPA, their regular Cash Credit stays Standard. → *One-line test*: NPA classification is **borrower-wise**, not facility-wise (all facilities turn NPA together).

    - *Wrong belief*: Doubtful-2 (1–3 years) has 40% provision on the entire ₹100L balance. → *One-line test*: **40%** applies **only to the secured portion**; the unsecured shortfall always attracts **100%**.

    - *Wrong belief*: ECGC cover percentage is applied to the *entire* loan balance before deducting security. → *One-line test*: Always deduct **realizable security first**, then apply ECGC % to the **unsecured balance**.

5.  **Picture**: A **Day-0 to Year-4 Asset Classification Timeline** (Standard → SMA-0 \[1-30d\] → SMA-1 \[31-60d\] → SMA-2 \[61-90d\] → Substandard \[≤12m: 15%/25%\] → D1 \[25%/100%\] → D2 \[40%/100%\] → D3 \[100%\] → Loss \[100%\]).

6.  **Sums**:

    - **Sum 1 — Multi-Category NPA Provisioning (Python-verified)**:

      - *Data*: (a) Substandard Secured = **₹100L**; (b) Substandard Unsecured = **₹40L**; (c) Doubtful D2 (1–3 yrs) = **₹100L** with realizable security **₹60L**; (d) Loss = **₹20L**.

      - *Calculation*:

        - Substandard Secured: 100 × 15% = ₹15.00L

        - Substandard Unsecured: 40 × 25% = ₹10.00L

        - Doubtful D2: Secured 60 × 40% = ₹24.00L + Unsecured (100 − 60) × 100% = 40 × 100% = ₹40.00L → ₹64.00L

        - Loss: 20 × 100% = ₹20.00L

        - **Total Provision** = 15 + 10 + 64 + 20 = ₹109.00 lakh.

      - *Check 2*: Total gross NPA = 100 + 40 + 100 + 20 = ₹260L; Uncovered/secured net = 15 + 10 + 24 + 40 + 20 = 109. Exact.

    - **Sum 2 — Doubtful-1 Provisioning with 50% ECGC Cover**:

      - *Data*: D1 Loan Balance = **₹100L**, Realizable Security = **₹40L**, ECGC Cover = **50%** of unsecured balance.

      - *Calculation*: Unsecured balance = 100 − 40 = ₹60L. ECGC Cover = 50% × 60 = ₹30L (0% provision). Net Unsecured = 60 − 30 = ₹30L. Provision = (40 × 25%) + (30 × 100%) = 10 + 30 = ₹40.00 lakh. *Check*: 40 + 30 + 30 = 100. Exact.

7.  **How it is asked**:

    - Compute multi-category NPA provisions (Substandard, D1/D2/D3, Loss) with and without ECGC cover. *(**5-mark case study** & **without options**; bank \[C8.1\] **83 rows** + 4 cross-tagged \[C7.2\] ECGC rows — \#1 most tested topic in Module C!)*

    - Classify SMA-0, SMA-1, SMA-2 overdue buckets and CC/OD "Out of Order" test. *(MCQ & case; bank \[C8.1\])*

    - State NPA review frequency, daily day-end flagging, and full-arrears upgradation rule. *(Case study; bank \[C8.1\], 11 sources)*

    - State Standard Asset provisioning rates (0.25%, 0.40%, 0.75%, 1.00%). *(MCQ; bank \[C8.1\])*

8.  **Case**: *(5-mark exam style)* A bank has a borrower with a Term Loan (₹80L, overdue 18 months, security ₹50L, ECGC cover 50%) and a Cash Credit (₹20L, regular). Questions: (1) What is the asset class of BOTH accounts (Doubtful-1, borrower-wise)? (2) Unsecured portion of Term Loan (₹30L) and ECGC cover (₹15L). (3) Total provision on the Term Loan ((50×25%) + (15×100%) = 12.5 + 15 = ₹27.50 lakh). (4) Can the account be upgraded if the borrower pays 6 months' overdue EMIs?

9.  **Check before the script**: Per C2_status.md, explicitly verify two status-flagged RBI rows before locking claims.csv: (1) NPA para 68(1) ("fifty" threshold wording) and (2) the 70% Provisioning Coverage Ratio history in rbi.org.in 13146 paras 121–123, plus confirm the 2026 IRAC Master Direction effective date.

10. **Homework**: What if a borrower isn't just unlucky in business — what if they have the money to pay and deliberately siphon funds away, or refuse to let bank auditors inspect the factory? *(Answered in C26 warm-up.)*

## Lesson C26 — Wilful Defaulters and Non-Cooperative Borrowers

- **Sub-topics**: C8.2 (Wilful Defaulters — RBI Master Direction on Treatment of Wilful Defaulters and Large Defaulters, 2024), C8.3 (Non-Cooperative Borrowers)

- **Recalls**: NPA classification & CRILC reporting from C24–C25.

1.  **Goal**: After this lesson, an officer can apply RBI's 2024 Wilful Defaulter Master Direction (₹25 lakh threshold, 4 wilful-default triggers, 6-month identification timeline, two-tier Identification & Review Committee procedure, penal bars) and explain the Non-Cooperative Borrower concept and its current regulatory status.

2.  **Opening**: A promoter with ₹1.80 crore overdue diverts working-capital loan proceeds to buy personal flats in a sister firm and refuses to submit stock statements or let branch officials inspect the godown. What threshold triggers Wilful Defaulter proceedings, what two-committee procedure is legally mandatory, and what happens to their future credit access?

3.  **Teaches, in order**:

    - **C8.2 — Wilful Defaulters (15 verified RBI fact rows — RBI Master Direction on Treatment of Wilful Defaulters and Large Defaulters, 2024)**:

      - **Threshold**: Default of **₹25 lakh and above** (note: **Large Defaulter** = default of **₹1 crore and above**).

      - **Four Triggers of Wilful Default**: (1) Capacity to pay yet deliberate non-payment; (2) **Diversion** of funds; (3) **Siphoning** of funds; (4) Disposal/removal of movable/immovable **secured assets** without lender's knowledge.

      - **Mandatory Timeline**: Lenders must examine the wilful-default aspect within **6 months** of the account being classified as NPA.

      - **Two-Tier Due Process**: (1) **Identification Committee** issues a **Show Cause Notice** (min **21 days** for borrower/promoter/guarantor to reply); (2) **Review Committee** (chaired by MD/CEO/WTD) passes a reasoned final order after considering written representation / personal hearing.

      - **Penal Measures**: No additional credit facility from any lender; bar on floating new ventures / credit for **1 year** (post removal from LWD) or **5 years** for new ventures as applicable under the 2024 Direction; no restructuring eligibility; criminal action & change of management; reporting to CICs; compromise settlement does *not* automatically erase criminal proceedings.

    - **C8.3 — Non-Cooperative Borrowers**:

      - Concept (RBI's 2014 framework): Borrower with aggregate fund+non-fund exposure of **₹5 crore and above** who deliberately obstructs lender's assessment/recovery (refusing information, denying asset inspection, obstructing takeover of security).

      - Consequences under the classic framework: higher provisioning on fresh exposures to such borrowers/related entities and CRILC reporting — **paired with explicit verification flag** on whether the 2014 circular was repealed/subsumed into the 2024 Wilful & Large Defaulters Master Direction.

4.  **Confusions**:

    - *Wrong belief*: Every NPA borrower above ₹25 lakh is automatically a Wilful Defaulter. → *One-line test*: Genuine business failure is **not** wilful default — one of the **4 deliberate acts** (capacity to pay, diversion, siphoning, unauthorized asset disposal) must be proved.

    - *Wrong belief*: A branch manager can unilaterally declare a borrower a Wilful Defaulter. → *One-line test*: Requires RBI's **two-tier** **Identification Committee** (21-day Show Cause Notice) + **Review Committee** final order.

    - *Wrong belief*: The threshold for Wilful Defaulter is ₹1 crore. → *One-line test*: **₹25 lakh** = Wilful Defaulter; **₹1 crore** = **Large Defaulter**.

    - *Wrong belief*: Non-Cooperative Borrower and Wilful Defaulter have the same ₹25 lakh threshold. → *One-line test*: Classic Non-Cooperative Borrower threshold was **₹5 crore**; Wilful Defaulter is **₹25 lakh**.

5.  **Picture**: A **Two-Gate Due-Process Flowchart** (NPA → Examine ≤6m → Identification Committee + 21-Day SCN → Review Committee Final Order → CIC Reporting + Credit Bar) beside a **₹25L vs. ₹1 cr vs. ₹5 cr Threshold Ladder**.

6.  **Sums**:

    - *No numerical calculation required* (threshold & timeline comparison table: ₹25L Wilful, ₹1 cr Large, ₹5 cr Non-Cooperative, 6 months examination, 21 days SCN).

7.  **How it is asked**:

    - Identify the 4 triggers of wilful default (diversion, siphoning, capacity to pay, unauthorized disposal of security) and ₹25 lakh threshold. *(MCQ & case study; bank \[C8.2\], 21 rows)*

    - State the two-committee due-process mechanism (Identification Committee + Review Committee) and penal consequences. *(Case study; bank \[C8.2\])*

    - Define Non-Cooperative Borrower threshold and obstructive behaviors. *(MCQ; bank \[C8.3\], 10 rows — note 2 DRT rows cross-tagged here are taught in C27)*

8.  **Case**: A borrower with ₹60 lakh NPA sells hypothecated machinery without informing the bank. Seven months after NPA classification, the Zonal Manager directly sends a "Wilful Defaulter" tag to CIBIL without issuing a Show Cause Notice. Questions: (1) Which wilful-default trigger applies? (2) Identify two procedural violations by the bank (missed 6-month review window; bypassed Identification Committee 21-day SCN & Review Committee order). (3) Is ₹60 lakh above the Wilful Defaulter threshold?

9.  **Check before the script**: Per C2_status.md, explicitly verify before locking claims.csv: (1) whether RBI's 2014 **Non-Cooperative Borrowers (C8.3)** framework was repealed/subsumed by the 2024 Master Direction on Wilful Defaulters & Large Defaulters, and (2) exact cooling-off bar durations (1 year / 5 years) in the 2024 Direction.

10. **Homework**: When a stressed corporate is still viable — or when it isn't and you must recover — what restructuring and legal recovery tools (DRT, SARFAESI, Lok Adalat, RBI 7 June 2019 Framework) are on the bank's table? *(Answered in C27 warm-up.)*

## Lesson C27 — Stressed Assets: Recovery Options, Restructuring, and RBI Frameworks

- **Sub-topics**: C8.4 (Options for Dealing with Stressed Assets — DRT, SARFAESI, Lok Adalat, OTS, Write-Off), C8.5 (Restructuring of Advances — RBI Prudential Framework for Resolution of Stressed Assets, 7 June 2019), C8.6 (Special Frameworks & Resolution Tools — ICA, 75%/60% Vote, Additional Provisioning)

- **Recalls**: SMA-0/1/2 and NPA provisioning from C25; Wilful Defaulters from C26.

1.  **Goal**: After this lesson, an officer can match stressed loans to the right legal recovery forum (Lok Adalat ≤₹20L, DRT ≥₹20L, SARFAESI \>₹1L secured), apply RBI's 7 June 2019 Prudential Framework (30-day Review Period, ICA 75% value / 60% number, 180-day implementation, +20%/+15% additional provisioning), and compute loan write-off and restructuring impacts.

2.  **Opening**: A consortium of 5 banks holds ₹150 crore in a stressed steel borrower that defaults on Day 1. Four banks holding 78% of debt want to sign an Inter-Creditor Agreement (ICA) and restructure, while one bank holding 22% refuses. Meanwhile, your branch has a ₹12 lakh unsecured NPA and a ₹45 lakh mortgage NPA. Which legal route fits each account, and is the dissenting bank bound by the ICA?

3.  **Teaches, in order**:

    - **C8.4 — Options for Dealing with Stressed Assets (8 verified RBI fact rows)**:

      - **Lok Adalat**: Compromise/non-adversarial forum; monetary ceiling **up to ₹20 lakh**; no court fee; award is final & binding (no appeal).

      - **DRT (Debt Recovery Tribunal — RDB Act, 1993)**: Minimum pecuniary threshold **₹20 lakh and above** (raised from ₹10L in 2018); appeal to DRAT within 30 days (with pre-deposit).

      - **SARFAESI Act, 2002**: Out-of-court enforcement of **security interest** without court intervention; applies to **secured NPAs \> ₹1 lakh** (and where balance due ≥ 20% of principal+interest; excludes agricultural land); **Section 13(2)** 60-day demand notice → **Section 13(4)** possession/sale; borrower appeal to DRT under **Section 17** within 45 days.

      - **Compromise / One-Time Settlement (OTS)** (RBI June 2023 Framework for Compromise Settlements & Technical Write-offs — minimum **12-month cooling period** for fresh exposure after compromise) and **Technical / Prudential Write-off** (removes asset from balance sheet while retaining legal right to recover!).

    - **C8.5 & C8.6 — RBI Prudential Framework for Resolution of Stressed Assets (7 June 2019, 19 verified RBI fact rows)**:

      - **Early Recognition & Review Period**: Upon default, lenders have a **30-day Review Period** to decide resolution strategy (restructuring, change of ownership, legal/IBC).

      - **Inter-Creditor Agreement (ICA)**: Mandatory for multi-lender resolution; decisions approved by lenders representing **≥75% by value** of total outstanding credit facilities AND **≥60% by number** of lenders bind all signatory lenders (dissenting lenders get not less than liquidation value).

      - **Implementation Timeline & Delayed-Implementation Additional Provisioning**: Resolution Plan (RP) must be implemented within **180 days** from the end of the Review Period (i.e., Day 210 from default). Failure triggers **additional provisioning**: **+20%** if not implemented within 180 days, and a further **+15%** (total **+35%**) if not implemented within **365 days** from end of Review Period!

      - **Independent Credit Evaluation (ICE)**: Mandatory **RP4 or better** rating from RBI-authorized CRA (1 ICE for ≥₹100 cr; 2 ICEs for ≥₹500 cr).

      - **Asset Classification on Restructuring**: Generally downgraded to **Substandard** (except specific DCCO / MSME / natural calamity carve-outs); upgradation only after **satisfactory performance** during the specified monitoring period (at least 10% of principal repaid / no default).

4.  **Confusions**:

    - *Wrong belief*: A bank can file a DRT recovery suit for a ₹15 lakh NPA. → *One-line test*: DRT minimum threshold is **₹20 lakh** (₹15 lakh goes to **Lok Adalat** or Civil Court, or **SARFAESI** if secured).

    - *Wrong belief*: SARFAESI Act can be used to seize and sell mortgaged agricultural land. → *One-line test*: **Section 31(i)** of SARFAESI explicitly **exempts agricultural land** (and loans ≤₹1 lakh or \<20% remaining).

    - *Wrong belief*: A Technical Write-Off means the bank forgives the borrower's debt and stops recovery. → *One-line test*: **Technical Write-Off** removes the NPA from the balance sheet for accounting/tax — **legal recovery continues** in full!

    - *Wrong belief*: Under RBI's 7 June 2019 Framework, ICA approval requires 66% by value (like IBC CoC). → *One-line test*: **ICA** = **75% by value AND 60% by number**; **IBC CoC** = **66%** (or 51% for PPIRP).

    - *Wrong belief*: Additional provisioning for delayed RP implementation is 20% total even after 365 days. → *One-line test*: **+20%** after 180 days + **+15%** more after 365 days = **+35% total additional provision** (capped at 100% total provision).

5.  **Picture**: A **Recovery Forum Threshold Matrix** (Lok Adalat: ≤₹20L \| DRT: ≥₹20L \| SARFAESI: Secured \>₹1L, 60d s.13(2)) beside a **7 June 2019 Prudential Framework Clock** (Day 0 Default → 30d Review/ICA \[75% val / 60% num\] → +180d RP \[+20% prov\] → +365d \[+15% = +35% prov\]).

6.  **Sums**:

    - **Delayed Resolution Plan Additional Provisioning & Write-Off**:

      - *Data*: ₹100 crore secured Doubtful-1 loan (existing normal provision **25%** = ₹25 crore) fails to implement its Resolution Plan within 180 days of the Review Period, and still remains unimplemented at Day 366.

      - *Calculation*:

        - At Day 181: 25% + 20% = 45% → **₹45 crore** total provision.

        - At Day 366: 25% + 20% + 15% = 60% → **₹60 crore** total provision.

      - *Write-Off Check*: If the bank technically writes off ₹40 crore against 100% provision held (₹40 crore), Gross NPA drops by ₹40 crore, Provision drops by ₹40 crore, and **Net NPA stays unchanged (0 impact)**! Exact.

7.  **How it is asked**:

    - State the minimum pecuniary threshold for **DRT (₹20 lakh)**, Lok Adalat ceiling (₹20 lakh), and SARFAESI Section 13(2) 60-day notice / agricultural exemption. *(MCQ & **without options**; bank \[C8.4\] **41 rows** + 2 cross-tagged \[C8.3\] DRT rows)*

    - Solve numerical on **loan write-off** (impact on Gross NPA vs. Net NPA vs. PCR). *(Numerical; bank \[C8.4\], 2025-12)*

    - State RBI 7 June 2019 Framework rules: 30-day Review Period, ICA 75%/60%, 180-day RP, +20%/+15% additional provisioning, and ICE RP4 rating. *(Case study & MCQ; bank \[C8.5\] / \[C8.6\], 27 rows — note 3 PPIRP rows cross-tagged in \[C8.5\] are taught in C31)*

8.  **Case**: *(5-mark exam style)* Five banks lend ₹200 crore (Bank A ₹70 cr, Bank B ₹50 cr, Bank C ₹40 cr, Bank D ₹25 cr, Bank E ₹15 cr) to a borrower that defaults on 1 April. Banks A, B, and C (₹160 cr = 80% by value, 3 of 5 = 60% by number) approve the ICA resolution plan. Questions: (1) Does 3-of-5 / ₹160 cr satisfy the ICA threshold (Yes: ≥75% value & ≥60% number)? (2) When does the 30-day Review Period end? (3) If the plan is not implemented within 180 days of the Review Period, what extra provision applies (+20%)? (4) How many ICE ratings are needed for a ₹200 crore exposure (1 ICE ≥₹100 cr; 2 ICEs only for ≥₹500 cr)?

9.  **Check before the script**: Per C2_status.md, verify the exact **year 2026** status-flagged rows in C8.5/C8.6 and confirm whether any 2026 amendment modified RBI's 7 June 2019 Prudential Framework or June 2023 Compromise Settlement cooling-off periods before locking claims.csv.

10. **Homework**: Instead of restructuring or fighting in DRT for years, what if a bank wants to sell its stressed loan outright for cash or Security Receipts to an Asset Reconstruction Company (ARC) or another bank? *(Answered in C28 warm-up.)*

## Lesson C28 — Selling Stressed Loans (RBI Transfer of Loan Exposures Directions)

- **Sub-topics**: C8.7 (Sale / Transfer of Stressed Loans — RBI Master Direction on Transfer of Loan Exposures \[TLE\], ARCs, NARCL, Security Receipts, Swiss Challenge)

- **Recalls**: NPA provisioning & write-offs from C25 and C27.

1.  **Goal**: After this lesson, an officer can apply RBI's Transfer of Loan Exposures (TLE) Directions to the sale of stressed loans (NPAs and SMAs) to ARCs and permitted transferees, explain the Swiss Challenge method, account for Cash vs. Security Receipts (SRs), and handle shortfall/excess provisioning cleanly.

2.  **Opening**: Your bank wants to offload a ₹120 crore NPA (carrying ₹70 crore provision → Net Book Value ₹50 crore) to an Asset Reconstruction Company (ARC). The ARC offers ₹42 crore — structured as 15% cash and 85% Security Receipts (SRs). Does your bank book a loss or write back provision, and when is a Swiss Challenge auction mandatory?

3.  **Teaches, in order**:

    - **C8.7 — RBI Master Direction on Transfer of Loan Exposures (20 verified RBI fact rows)**:

      - **Scope**: Covers transfer of both **Standard (Not in Default)** loans (with Minimum Holding Period MHP & Minimum Retention Requirement MRR) and **Stressed Loans** (NPAs and SMAs — transferable to ARCs and permitted transferees).

      - **Price Discovery & Swiss Challenge Method**: Bilateral negotiations permitted, **subject to mandatory Swiss Challenge** (open counter-bidding) for stressed loans above the board-approved / RBI-prescribed threshold (mandatory for exposures ≥ **₹100 crore** under TLE Directions).

      - **Clean Transfer / True Sale**: Must be on **"without recourse"** basis; transferor cannot retain economic risk or give repurchase guarantees (no parking/evergreening!).

      - **Sale to ARCs & NARCL**: Cash + **Security Receipts (SRs)** (typically minimum 15% cash by ARC/NARCL, 85% SRs; NARCL/IDRCL government-guaranteed SRs structure).

      - **Accounting for Sale Price vs. Net Book Value (NBV = Gross Loan − Provision)**:

        - If **Sale Price \< NBV**: **Shortfall** must be debited to P&L immediately.

        - If **Sale Price \> NBV**: **Excess provision** may be reversed to P&L **only to the extent of cash received** (never on unrealized Security Receipts!).

      - **Co-lending / Transfer timelines**: Status-flagged 15-day / 5% co-lending transfer rules (rbi.org.in 13151) to verify before script lock.

4.  **Confusions**:

    - *Wrong belief*: If a bank sells a ₹100 cr NPA (NBV ₹40 cr) to an ARC for ₹50 cr paid entirely in Security Receipts, the bank can book ₹10 cr profit immediately. → *One-line test*: Excess over NBV can be reversed to P&L **only up to the CASH received** — never on Security Receipts!

    - *Wrong belief*: Only NPAs can be transferred under RBI's Transfer of Loan Exposures Directions. → *One-line test*: TLE covers **both** Standard loans (not in default) **and** Stressed loans (SMAs + NPAs).

    - *Wrong belief*: A bank can sell an NPA to an ARC with a buyback promise to clean up its March 31 balance sheet. → *One-line test*: TLE requires a **true sale without recourse** — buyback/recourse clauses invalidate derecognition.

    - *Wrong belief*: Under Swiss Challenge, the first bidder automatically wins without any other bank or ARC bidding. → *One-line test*: Swiss Challenge invites **open counter-bids**, giving the anchor bidder only a **right to match** the highest counter-bid.

5.  **Picture**: A **Stressed-Loan Sale Accounting Scale** (NBV = Gross − Provision vs. Sale Price = Cash + SRs: Shortfall → P&L Loss Now \| Excess → Reverse Only Up To Cash Received) beside a **3-Step Swiss Challenge Flow** (Anchor Bid → Open Counter-Bids → Anchor Right-to-Match).

6.  **Sums**:

    - **ARC Sale Accounting (Shortfall vs. Cash-Capped Reversal)**:

      - *Case A (Shortfall)*: Gross NPA = **₹120 cr**, Provision = **₹70 cr** → NBV = 120 − 70 = ₹50 cr. ARC buys for **₹42 cr** (15% cash = ₹6.30 cr, 85% SRs = ₹35.70 cr). Shortfall = 50 − 42 = ₹8 cr → **debit ₹8 crore to P&L**.

      - *Case B (Excess with Cash Cap)*: Same NBV = ₹50 cr. ARC buys for **₹60 cr** (₹9 cr Cash + ₹51 cr SRs). Gross excess = 60 − 50 = ₹10 cr, but **cash received is only ₹9 cr** → maximum reversal to P&L = **₹9 crore** (remaining ₹1 cr stays as provision against SRs until redemption!). *Check*: min(10, 9) = 9. Exact.

7.  **How it is asked**:

    - Currently **0 bank questions** in bank.csv for \[C8.7\], yet it holds **20 verified RBI fact rows** and is a prime emerging CAIIB topic: expect MCQs & 3-mark numericals on **NBV vs. Sale Price accounting (cash cap on excess reversal)**, **Swiss Challenge threshold (₹100 cr)**, **true sale without recourse**, and **NARCL 15:85 Cash:SR structure**.

8.  **Case**: A bank sells a ₹100 crore NPA (carrying ₹60 crore provision → NBV ₹40 crore) to an ARC for ₹50 crore (₹7.50 crore cash + ₹42.50 crore SRs). Questions: (1) Compute NBV (₹40 crore). (2) Compute gross excess over NBV (₹10 crore). (3) How much excess provision can be reversed to P&L immediately (₹7.50 crore, capped at cash received)? (4) Must a ₹100 crore stressed-loan transfer follow the Swiss Challenge process?

9.  **Check before the script**: Per C2_status.md, explicitly verify the status-flagged **15-day** and **5% co-lending** rows in rbi.org.in 13151 (and confirm the exact Swiss Challenge threshold in the current RBI Transfer of Loan Exposures Master Direction) before locking claims.csv.

10. **Homework**: When out-of-court restructuring and loan sales both fail, India has one unified bankruptcy law that shifts control from the defaulting promoter to the creditors: how does the Insolvency and Bankruptcy Code (IBC) — as amended in force from 26 May 2026 — work? *(Answered in C29 warm-up.)*

## Lesson C29 — IBC Foundations: Pillars, Adjudicating Authorities, and Personal Guarantors (2026 Law)

- **Sub-topics**: C9.1 (Objectives, Scope & Coverage of IBC, 2016 as amended in force from 26 May 2026), C9.2 (Institutional Pillars — IBBI, IPAs, IPs, IUs), C9.3 (Adjudicating Authorities — NCLT, DRT, NCLAT, Supreme Court), C9.4 (Part III — Personal Guarantors to Corporate Debtors & Individuals)

- **Recalls**: DRT & SARFAESI from C27; Credit Information Companies from C24 (contrast with Information Utilities).

> **Mandatory 2026 IBC Rule**: Lessons C29–C31 teach **IBC as in force from 26 May 2026** (Notification **S.O. 2625(E)**, IBC Amendment Act, 2026). Superseded pre-2026 rules go explicitly on **Trap Cards**. Chapters enacted in the 2026 Act but **not yet notified** (**CIIRP s. 40, Group Insolvency s. 42, Cross-Border Insolvency & Electronic Portal s. 71, Insolvency & Bankruptcy Fund s. 67**) are explicitly marked **"not in force"**.

1.  **Goal**: After this lesson, an officer can state the scope and ₹1 crore default threshold of IBC, map the four institutional pillars (IBBI, IPAs, IPs, IUs), assign NCLT vs. DRT vs. NCLAT (3-month disposal under 2026 law) vs. Supreme Court jurisdictions, and apply the 2026 Part III Personal Guarantor rules (21-day RP report, no interim moratorium).

2.  **Opening**: A corporate borrower defaults on ₹2.5 crore to your bank, and its Managing Director had signed a personal guarantee. Your bank wants to file against the company AND the MD simultaneously — and the MD's lawyer claims that filing against him triggers an automatic "interim moratorium" blocking your recovery on his personal flat. Under the **26 May 2026 IBC law**, which tribunal handles both, and is the MD's lawyer right?

3.  **Teaches, in order**:

    - **C9.1 — Scope, Threshold & Overriding Effect (5 verified fact rows)**:

      - Consolidates insolvency law for **Corporate Persons** (Part II: companies, LLPs) and **Individuals/Partnership Firms/Personal Guarantors** (Part III). Excludes Financial Service Providers (unless notified by Central Government under s. 227).

      - Minimum default threshold for Corporate Insolvency (CIRP): **₹1 crore** (s. 4, Notification S.O. 1205(E)).

      - **Section 238**: IBC overrides inconsistent laws (SARFAESI, RDB Act, State tax statutes).

      - **Creditor-in-Control** shift (vs. old debtor-in-possession regime).

    - **C9.2 — Four Institutional Pillars (5 verified fact rows)**:

      - **IBBI** (Insolvency and Bankruptcy Board of India — regulator, 10-member board).

      - **IPAs** (Insolvency Professional Agencies — front-line self-regulators) & **IPs** (Insolvency Professionals — act as IRP, RP, Liquidator).

      - **IUs** (Information Utilities — e.g., NeSL — store authenticated financial debt/default records; 2026 Act strengthens IU authentication/submission duties).

    - **C9.3 — Adjudicating & Appellate Authorities (10 verified fact rows)**:

      - **NCLT** (National Company Law Tribunal): Adjudicating Authority for Corporate Persons **AND** for **Personal Guarantors to Corporate Debtors** (s. 60(2)).

      - **DRT**: Adjudicating Authority for other Individuals & Partnership Firms (non-PG).

      - **NCLAT** (National Company Law Appellate Tribunal): Appeal from NCLT within **30 days** (+15 days condonable); under the **26 May 2026 law (s. 61(6))**, NCLAT must **endeavour to dispose of appeals within 3 months**!

      - **Supreme Court**: Appeal from NCLAT on question of law within **45 days** (+15 days condonable).

      - **Trap Card**: NCLT is the **Adjudicating Authority**, **NOT** the Appellate Authority (NCLAT is Appellate).

    - **C9.4 — Part III: Personal Guarantors to Corporate Debtors — 2026 Law (9 verified fact rows)**:

      - **RP Report Timeline (s. 99, 2026 amendment)**: Raised from 10 days to **21 days** *(Trap Card: old 10-day rule!)*.

      - **NO Interim Moratorium for Personal Guarantors (ss. 96(4), 124(4), 2026 amendment)**: The automatic interim moratorium on filing an insolvency/bankruptcy application **does NOT apply** to Personal Guarantors to Corporate Debtors *(Trap Card: old automatic interim moratorium used by promoters to stall SARFAESI!)*.

      - **Not-in-Force Marker**: Explicitly flag **IB Fund (s. 67)** and **Electronic Portal (s. 71)** as enacted in 2026 but **not yet in force**.

4.  **Confusions**:

    - *Wrong belief*: NCLT is the Appellate Authority under IBC. → *One-line test*: **NCLT** = **Adjudicating Authority**; **NCLAT** = **Appellate Authority** (30+15 days to file, **3 months** to dispose under 2026 s. 61(6)).

    - *Wrong belief*: Filing a Part III application against a Personal Guarantor triggers an automatic interim moratorium stopping bank recovery. → *One-line test*: **26 May 2026 Law (ss. 96(4), 124(4))** — **NO interim moratorium** for Personal Guarantors to Corporate Debtors!

    - *Wrong belief*: Under Part III, the Resolution Professional must submit the s. 99 report within 10 days. → *One-line test*: **26 May 2026 Law (s. 99)** extended it from 10 days to **21 days**.

    - *Wrong belief*: Personal Guarantor insolvency cases go to DRT even when CIRP is pending at NCLT. → *One-line test*: Under **s. 60(2)**, Personal Guarantors to Corporate Debtors go to the **same NCLT** handling the Corporate Debtor.

5.  **Picture**: A **4-Pillar IBC Temple** (IBBI \| IPAs & IPs \| IUs \[NeSL\] \| AA: NCLT/DRT → NCLAT \[30+15d, 3m disposal\] → SC \[45+15d\]) with a bright **2026 Law Badge** (PG: NO Interim Moratorium \| RP Report: 21 Days).

6.  **Sums**:

    - *No numerical calculation required* (statutory timeline & threshold comparison card: ₹1 cr CIRP default, 30+15d NCLAT appeal, 3-month NCLAT disposal, 45+15d SC appeal, 21-day Part III RP report).

7.  **How it is asked**:

    - Identify whether **NCLT** is the Adjudicating Authority or Appellate Authority, and state appeal windows to NCLAT (30+15d) and SC (45+15d). *(MCQ; bank \[C9.3\], 10 rows)*

    - State IBC scope, ₹1 crore CIRP default threshold, overriding effect (s. 238), and institutional pillars (IBBI, IPs, IUs). *(MCQ; bank \[C9.1\] / \[C9.2\], 26 rows — note MCLR rows cross-tagged in \[C9.1\] are taught in C17, and PCE rows cross-tagged in \[C9.3\] are taught in C22)*

    - Test Personal Guarantor jurisdiction (NCLT s. 60(2)) and 2026 Part III updates (21-day report, no interim moratorium). *(MCQ & case; bank \[C9.4\], 5 rows)*

8.  **Case**: A corporate borrower defaults on ₹1.50 crore; CIRP is admitted at NCLT. The promoter (personal guarantor) files a voluntary Part III petition in DRT claiming an automatic interim moratorium on his mortgaged bungalow. Questions: (1) Which tribunal has jurisdiction over the Personal Guarantor (NCLT, not DRT)? (2) Does an interim moratorium apply to a Personal Guarantor under the 26 May 2026 IBC law (No — ss. 96(4), 124(4))? (3) How many days does the RP get to file the s. 99 report (21 days)? (4) If the promoter appeals to NCLAT, what is NCLAT's statutory disposal timeline (3 months)?

9.  **Check before the script**: Per C9_status.md, open **Notification S.O. 1205(E)** (24 March 2020 — ₹1 crore default threshold) directly to verify its verbatim wording before locking claims.csv. All 83 rows of ABM_FACTS_C9_r2 (26 May 2026 IBC law) are already verified and accepted in C9_status.md.

10. **Homework**: Once NCLT admits a corporate debtor into CIRP, what happens step by step from Day 1 to Day 330 — who sits on the Committee of Creditors, when can a case be withdrawn, and what protects dissenting banks? *(Answered in C30 warm-up.)*

## Lesson C30 — Corporate Insolvency Resolution Process (CIRP) Step by Step (2026 Law)

- **Sub-topics**: C9.5 (CIRP — Initiation ss. 7/9/10, 14-Day Admission, Moratorium s. 14, CoC s. 21, 90% Withdrawal s. 12A, Resolution Applicant s. 29A, Plan Approval 66% & Dissenting FC Floor s. 30(2)(ba), 180+90/330-Day Timeline, s. 67B Penalties — 2026 Law)

- **Recalls**: IBC ₹1 cr threshold, NCLT, IPs, and IUs from C29.

1.  **Goal**: After this lesson, an officer can walk through the entire CIRP lifecycle under the **26 May 2026 IBC law** — initiation (ss. 7, 9, 10), moratorium (s. 14), CoC voting (66% / 51%), strict s. 12A 90% withdrawal window, s. 29A bar, dissenting FC floor (s. 30(2)(ba)), 180+90/330-day clock, and s. 67B penalties.

2.  **Opening**: Your bank files a Section 7 CIRP petition for a ₹40 crore default. After CoC is formed and the first Request for Resolution Plans (RFRP) has already been issued, the promoter settles with 92% of the CoC and asks NCLT to withdraw CIRP under Section 12A; meanwhile, a dissenting bank with 20% vote demands full liquidation value even though the plan value is lower. Under the **26 May 2026 IBC law**, can CIRP be withdrawn now, and what is the dissenting bank's legal floor?

3.  **Teaches, in order**:

    - **C9.5 — Full CIRP Lifecycle (46 verified fact rows — 2026 Law in force from 26 May 2026)**:

      - **Initiation**: **s. 7** (Financial Creditor — direct default + IU record; 14-day admission clock), **s. 9** (Operational Creditor — 10-day demand notice first, no pre-existing dispute), **s. 10** (Corporate Applicant — special resolution).

      - **Moratorium (s. 14)**: Bars suits, execution, asset transfer, SARFAESI recovery during CIRP; essential goods/services continue; **s. 67B (2026)** imposes heavy penalty for **moratorium breach: ₹1 lakh to ₹2 crore**!

      - **IRP → Public Announcement → Claims → CoC (s. 21)**: CoC comprises **Financial Creditors** (voting share by financial debt; related parties excluded; Operational Creditors have no vote unless no FCs exist). Routine decisions = **51%**; key decisions (RP replacement, resolution plan approval, 90-day extension) = **66%**.

      - **Withdrawal of CIRP (s. 12A, 2026 law)**: Requires **90% CoC voting share** AND is permitted **strictly AFTER CoC constitution and BEFORE the first invitation for submission of resolution plans (RFRP)** *(Trap Card: pre-2026 law allowed pre-CoC or post-RFRP withdrawal!)*.

      - **Ineligible Resolution Applicants (s. 29A)**: Bars wilful defaulters, NPA promoters (\>1 year), undischarged insolvents, disqualified directors, and connected persons (MSME promoter relaxation under s. 240A for non-wilful NPA).

      - **Resolution Plan Approval (s. 30 & s. 31, 2026 law)**:

        - Needs **≥66% CoC vote** + NCLT approval.

        - **Dissenting Financial Creditor Floor (s. 30(2)(ba), 2026 amendment)**: Must receive not less than the **LOWER** of (i) Liquidation Value under s. 53, OR (ii) amount payable if the **Resolution Plan value** were distributed under s. 53 *(Trap Card: old law gave dissenting FCs full Liquidation Value; Operational Creditors still get the **HIGHER** of LV or plan waterfall under s. 30(2)(b)!)*.

        - **Plan Breach Penalty (s. 67B, 2026)**: **₹1 lakh** up to the **HIGHER of ₹1 crore or 20% of the amount to be distributed** under the plan!

      - **CIRP Timeline (s. 12)**: **180 days** + one-time **90-day extension** (66% CoC vote) = 270 days; mandatory outer limit **330 days** (including litigation/extensions).

      - **Not-in-Force Markers (2026 Act)**: Explicitly mark **Creditor-Initiated Insolvency Resolution Process — CIIRP (s. 40)**, **Group Insolvency (s. 42)**, and **Cross-Border Insolvency (s. 71)** as enacted in 2026 but **NOT YET IN FORCE**.

4.  **Confusions**:

    - *Wrong belief*: A 90% CoC vote can withdraw CIRP at any stage — even after RFRP is issued. → *One-line test*: **26 May 2026 s. 12A** allows 90% withdrawal **strictly AFTER CoC formation and BEFORE the first RFRP**!

    - *Wrong belief*: Under the 2026 law, a dissenting Financial Creditor is still guaranteed the higher of Liquidation Value or Plan Value. → *One-line test*: **Dissenting FC (s. 30(2)(ba))** = **LOWER** of LV vs. Plan waterfall; **Operational Creditor (s. 30(2)(b))** = **HIGHER** of LV vs. Plan waterfall!

    - *Wrong belief*: Operational Creditors vote in the Committee of Creditors alongside banks. → *One-line test*: CoC consists strictly of **Financial Creditors** (OCs with ≥10% debt can only *attend*, not vote, unless there are zero FCs).

    - *Wrong belief*: CIRP maximum timeline is 180 days total. → *One-line test*: **180 days** initial + **90 days** one-time extension (66% CoC) + outer cap **330 days** including litigation.

    - *Wrong belief*: CIIRP (Creditor-Initiated IRP) and Group Insolvency are already active from 26 May 2026. → *One-line test*: **CIIRP (s. 40)**, **Group Insolvency (s. 42)**, and **Cross-Border (s. 71)** are **NOT IN FORCE** yet!

5.  **Picture**: A **CIRP 330-Day Horizontal Track** (Day 0 s.7/9/10 → Day 14 Admit + s.14 Moratorium \[s.67B ₹1L-₹2cr\] → CoC Formed → \[s.12A 90% Window CLOSES at First RFRP!\] → s.29A Check → 66% Plan Vote \[Dissenting FC = LOWER of LV/Plan\] → Day 180 / +90 / Cap 330).

6.  **Sums**:

    - **Dissenting FC Floor under 2026 s. 30(2)(ba) (Python-verified from ABM_FACTS_C9_r2)**:

      - *Data*: Dissenting FC holds **25%** secured share in tier s. 53(1)(b). CIRP costs = ₹4 cr; Liquidation Value (LV) = **₹44 cr** (pool after CIRP cost = ₹40 cr → Dissenting FC's LV share = 25% × 40 = ₹10 cr).

      - *Case A (Plan Value ₹64 cr \> LV ₹44 cr)*: Plan pool after ₹4 cr cost = ₹60 cr → Plan waterfall share = 25% × 60 = ₹15 cr. Dissenting FC floor = min(₹10 cr, ₹15 cr) = **₹10 crore**.

      - *Case B (Plan Value ₹36 cr \< LV ₹44 cr)*: Plan pool after ₹4 cr cost = ₹32 cr → Plan waterfall share = 25% × 32 = ₹8 cr. Dissenting FC floor = min(₹10 cr, ₹8 cr) = **₹8 crore** *(old law forced ₹10 cr, killing viable plans!)*. Exact.

7.  **How it is asked**:

    - State CIRP completion timeline (**180 + 90 = 270; max 330 days**) and CoC voting thresholds (**51% routine / 66% plan & extension / 90% s. 12A withdrawal**). *(MCQ & **without options**; bank \[C9.5\], 18 rows)*

    - Test **s. 12A** 90% withdrawal window (after CoC, before first RFRP under 2026 law) and **s. 29A** bar. *(MCQ & case; bank \[C9.5\])*

    - Compute Dissenting FC minimum payout under 2026 s. 30(2)(ba) vs. OC floor. *(New 2026 numerical/case; ABM_FACTS_C9_r2)*

    - State s. 67B penalties for moratorium breach and plan breach. *(New 2026 MCQ; ABM_FACTS_C9_r2)*

8.  **Case**: *(5-mark exam style)* A corporate debtor is admitted under Section 7. CIRP costs are ₹4 cr, LV is ₹44 cr, and a Resolution Plan of ₹36 cr is approved by 75% of the CoC. Bank D (25% secured FC) dissents. Meanwhile, an operational creditor with 15% of total debt demands a vote in CoC. Questions: (1) Can the OC vote in CoC (No — only attend)? (2) Does 75% satisfy the plan approval threshold (Yes, ≥66%)? (3) Under 2026 s. 30(2)(ba), what is Bank D's minimum payout (min(₹10 cr, ₹8 cr) = ₹8 crore)? (4) If the successful resolution applicant later breaches the ₹36 cr plan, what is the maximum s. 67B penalty (max(₹1 cr, 20% × ₹36 cr) = ₹7.20 crore)?

9.  **Check before the script**: All 46 CIRP rows are verified against the 26 May 2026 IBC text (ABM_FACTS_C9_r2 + C9_status.md). Confirm no stale pre-2026 s. 12A or s. 30(2)(b) wording slips into claims.csv outside Trap Cards.

10. **Homework**: What happens if no Resolution Plan passes in 330 days and the company enters Liquidation — who gets paid first in the Section 53 waterfall, and how does the faster 120-day Pre-Pack (PPIRP) work for MSMEs? *(Answered in C31 warm-up.)*

## Lesson C31 — Liquidation Waterfall and Pre-Pack (PPIRP) for MSMEs (2026 Law)

- **Sub-topics**: C9.6 (Liquidation Process — ss. 33–36, 52, 53 Waterfall, 54 Dissolution, 59 Voluntary Liquidation — 2026 Law), C9.7 (Pre-Packaged Insolvency Resolution Process \[PPIRP\] for MSMEs — ss. 54A–54P, 51% FC Vote — 2026 Law; Fast Track ss. 55–58 Omitted Trap Card)

- **Recalls**: CIRP 330-day cap & s. 53 reference from C30; MSME definition from C18.

1.  **Goal**: After this lesson, an officer can distribute any liquidation pool through the **26 May 2026 Section 53 waterfall** (including under-collateralised secured creditor split and Government 2-year dues), state the 2026 **180+90-day liquidation** and **14-day relinquishment** rules, and run the **120-day MSME Pre-Pack (PPIRP)** with its **2026 51% FC vote**.

2.  **Opening**: A company fails CIRP and enters liquidation with ₹140 crore realized. Bank A has a ₹50 crore loan backed by a machine worth only ₹35 crore; the State Tax Department claims ₹12 crore with a "statutory first charge" under state VAT law; and Bank B stays silent for 20 days about whether it will enforce its collateral outside liquidation. Under the **26 May 2026 IBC law**, how much does each get — and how can a distressed MSME avoid liquidation via a 120-day Pre-Pack?

3.  **Teaches, in order**:

    - **C9.6 — Liquidation & Section 53 Waterfall (28 verified fact rows — 2026 Law)**:

      - **Triggers (s. 33)**: No plan in 330 days, plan rejected, CoC votes ≥66% for liquidation, or plan contravened.

      - **Liquidation Timeline (s. 54, 2026 law)**: Complete within **180 days** + **90-day** extension *(Trap Card: old 1-year regulation timeline!)*.

      - **Secured Creditor Election (s. 52, 2026 law)**: Must inform liquidator within **14 days** whether realizing security outside liquidation or relinquishing to estate — **silence = DEEMED RELINQUISHED** to the liquidation estate!

      - **Section 53 Waterfall Priority Order (2026 Law)**:

        1.  **(a)** CIRP costs + Liquidation costs (paid in full first).

        2.  **(b)** Equally (*pari passu*): **(i)** Workmen's dues for **24 months** preceding LCD, AND **(ii)** Debts owed to **secured creditors** who relinquished security — **2026 Explanation to s. 53(1)(b)(ii)**: an **under-collateralised secured creditor** ranks in tier (b) **ONLY up to the value of its security**; the uncovered balance drops to **unsecured tier (d)**!

        3.  **(c)** Wages/unpaid dues to **employees** (other than workmen) for **12 months** preceding LCD.

        4.  **(d)** Financial debts owed to **unsecured creditors** (plus the uncovered shortfall of under-collateralised secured creditors!).

        5.  **(e)** Equally (*pari passu*): **(i)** **Central/State Government dues** for **2 years** preceding LCD (**2026 rule**: stays in tier (e) **regardless of any statutory charge** under tax/state laws!), AND **(ii)** unpaid secured creditor balance after enforcing security outside liquidation.

        6.  **(f)** Any remaining debts & dues (Operational Creditors!).

        7.  **(g)** Preference shareholders.

        8.  **(h)** Equity shareholders / partners.

      - **Voluntary Liquidation (s. 59)**: Solvent corporate person (declaration of solvency + special resolution + 2/3rd creditor approval if debts exist).

    - **C9.7 — Pre-Packaged Insolvency Resolution Process (PPIRP) for MSMEs (14 verified fact rows — 2026 Law)**:

      - **Eligibility (s. 54A)**: Corporate **MSMEs** (under MSMED Act) with minimum default **₹10 lakh** (up to ₹1 crore notification threshold); **Debtor-in-Possession** model (management stays with board unless fraud/mismanagement, supervised by RP).

      - **2026 Lowered FC Approval Threshold (s. 54A)**: Unrelated Financial Creditors' approval to initiate PPIRP lowered from 66% to **51%** *(Trap Card: old 66% initiation threshold!)*.

      - **Timeline (s. 54D)**: Strict **120 days** total (**90 days** for CoC to submit approved plan to NCLT + **30 days** for NCLT approval).

      - **Base Resolution Plan & Swiss Challenge**: MSME promoter submits Base Resolution Plan; if it impairs Operational Creditors, Swiss Challenge bidding is triggered.

      - **Trap Card — Fast Track CIRP (ss. 55–58) OMITTED**: The 2026 Act **OMITTED** Fast Track CIRP (ss. 55–58, the old 90+45-day fast track) — do NOT confuse with PPIRP!

4.  **Confusions**:

    - *Wrong belief*: A State Tax Department with a "statutory first charge" jumps to tier s. 53(1)(b) alongside secured banks. → *One-line test*: **26 May 2026 s. 53(1)(e)(i)** keeps Government 2-year dues in **tier (e)** **regardless of any statutory charge**!

    - *Wrong belief*: A bank with a ₹50 cr loan and ₹35 cr machine puts the whole ₹50 cr into secured tier s. 53(1)(b). → *One-line test*: **2026 s. 53(1)(b)(ii) Explanation** — secured **only up to ₹35 cr** in tier (b); the **₹15 cr shortfall** drops to **unsecured tier (d)**!

    - *Wrong belief*: Workmen's dues and employee wages share the same tier and 24-month lookback. → *One-line test*: **Workmen = 24 months** in **tier (b)** (equal with secured lenders); **Employees = 12 months** in **tier (c)**.

    - *Wrong belief*: PPIRP for MSMEs still requires 66% FC vote to initiate, and Fast Track CIRP (ss. 55–58) is an alternative to PPIRP. → *One-line test*: **2026 law** cut PPIRP initiation vote to **51%** (120-day clock, ₹10L default) and **OMITTED Fast Track CIRP (ss. 55–58)**!

    - *Wrong belief*: If a secured lender ignores the liquidator for 14 days, it keeps its collateral outside liquidation. → *One-line test*: **2026 s. 52** — silence past **14 days** = **DEEMED RELINQUISHED** to the liquidation estate!

5.  **Picture**: A **Section 53 Waterfall Staircase (Tiers a → h)** with callout arrows for **2026 Split (Bank A ₹50 cr → ₹35 cr Tier b + ₹15 cr Tier d)** and **2026 Tax Rule (Govt 2-yr dues = Tier e even with statutory charge)**, beside an **MSME PPIRP 120-Day Card (₹10L default \| 51% FC vote \| 90+30d \| Debtor-in-Possession)**.

6.  **Sums**:

    - **Section 53 Waterfall Distribution under 2026 Law (Python-verified)**:

      - *Data*: Realized Liquidation Pool = **₹140 cr**. Claims:

        - \(a\) CIRP + Liquidation costs = **₹10 cr**

        - \(b\) Workmen (24m) = **₹20 cr**; Bank A secured = **₹50 cr** (relinquished machine worth **₹35 cr** → ₹35 cr in tier (b) + ₹15 cr uncovered shortfall drops to tier (d)); Bank B fully secured = **₹35 cr**

        - \(c\) Employees (12m) = **₹8 cr**

        - \(d\) Unsecured FC = **₹5 cr** (+ Bank A shortfall ₹15 cr = **₹20 cr** total in tier (d))

        - \(e\) State Tax 2-yr dues (with statutory charge) = **₹12 cr** + Outside-liquidation unpaid secured balance = **₹12 cr** (total **₹24 cr** in tier (e))

        - \(f\) Operational Creditors = **₹18 cr**

      <!-- -->

      - *Calculation*:

        - Tier (a) Costs: **₹10 cr** (Remaining = 140 − 10 = ₹130 cr).

        - Tier (b) Pari Passu: 20 + 35 + 35 = ₹90 cr paid in full (Remaining = 130 − 90 = ₹40 cr).

        - Tier (c) Employees (12m): **₹8 cr** paid in full (Remaining = 40 − 8 = ₹32 cr).

        - Tier (d) Unsecured: 15 + 5 = ₹20 cr paid in full (Remaining = 32 − 20 = ₹12 cr).

        - Tier (e) Pari Passu (₹12 cr available vs. ₹24 cr claims → 12 ÷ 24 = 50% pro-rata): **State Tax = ₹6 cr**, **Outside-liq secured = ₹6 cr** (Remaining = ₹0).

        - Tiers (f)–(h) (Operational Creditors, Preference, Equity): **₹0**.

      - *Double-check*: 10 + 90 + 8 + 20 + 6 + 6 = 140 cr. Exact.

<!-- -->

1.  **How it is asked**:

    - Rank the **Section 53 liquidation waterfall** (workmen 24m, secured creditors, employees 12m, unsecured, govt 2-yr dues, preference, equity). *(MCQ & case; bank \[C9.6\], 6 rows)*

    - State **PPIRP** eligibility (MSMEs, ₹10 lakh default), **120-day timeline** (90+30 days), Debtor-in-Possession model, and **2026 51% FC vote**. *(MCQ & **case study**; bank \[C9.7\] 10 rows + pulled-in \[B4.2\] 1 row + 3 cross-tagged \[C8.5\] rows = **14 exam mentions**!)*

    - Test 2026 updates: 14-day deemed relinquishment (s. 52), 180+90-day liquidation (s. 54), under-collateralised split (s. 53(1)(b)(ii)), and omitted Fast Track (ss. 55–58). *(New 2026 MCQs; ABM_FACTS_C9_r2)*

2.  **Case**: *(5-mark exam style)* A corporate MSME defaults on ₹18 lakh to its bank. Its promoter wants to stay in management and resolve via Pre-Pack, securing 55% unrelated FC approval. Meanwhile, another company enters liquidation and Bank X fails to inform the liquidator for 20 days about its mortgaged factory. Questions: (1) Does ₹18 lakh meet the PPIRP default threshold (Yes, ≥₹10 lakh)? (2) Is 55% FC approval enough under the 26 May 2026 IBC law (Yes — threshold lowered from 66% to 51%)? (3) Within how many days must PPIRP finish (120 days: 90+30)? (4) What happens to Bank X's security after 20 days of silence (s. 52 — deemed relinquished to the liquidation estate)?

3.  **Check before the script**: All 42 rows across C9.6 (28) and C9.7 (14) are verified in ABM_FACTS_C9_r2 and C9_status.md. Confirm the PPIRP sum and the s. 53 waterfall sum match the exact ABM_FACTS_C9_r2 numbers before locking claims.csv.

4.  **Homework**: Module C is complete! For your final revision drill, pick one real corporate borrower from your branch and trace it from Appraisal (C01) → Financial Ratios (C08) → MPBF/DP (C11) → Project DSCR (C16) → SMA/NPA Provisioning (C25) → IBC 2026 Waterfall (C31).

# End-of-Module Audit (Module C: Credit Management)

## 1. Order & Dependency Check

- **31 lessons (C01–C31) retained in exact course_plan.md sequence**: Zero artificial splits for length; every lesson groups tightly cohesive syllabus sub-topics.

- **Dependency chain verified cleanly**:

  - **Foundations & Exposure (C01–C03)**: Credit principles & facilities (C01–C02) precede RBI exposure/PSL/statutory rules (C03).

  - **Financial Statements & Ratios (C04–C09)**: Accounting & Balance Sheet (C04–C05) → Fund Flow & Cash Flow (C06) → Balance Sheet Analysis & Ratios (C07–C08) → Creative Accounting & Fraud (C09). *(All ratios introduced in C08 before MPBF/DSCR use them in C11 and C16.)*

  - **Working Capital (C10–C14)**: Operating cycle & NWC (C10) → MPBF/Nayak/Cash Budget/DP (C11) → IT/Loan System (C12) → Bills/TReDS (C13) → BG/LC (C14).

  - **Term Loans & Project Finance (C15–C17)**: Project appraisal & Cost/Means (C15) → BEP/DSCR/IRR/NPV/Sensitivity (C16) → Pricing/MCLR/EBLR & Infrastructure/HAM/BOT (C17).

  - **Priority Sector & Government Schemes (C18–C20)**: MSME/CGTMSE (C18) → Agriculture/KCC (C19) → Retail/Education/Housing/PSL (C20).

  - **Documentation & Monitoring (C21)**: Security creation (CERSAI, ROC) & post-sanction monitoring/EWS (C21) bridge origination (C01–C20) into Credit Risk (C22–C24) and Stressed Assets (C25–C31).

  - **Credit Risk (C22–C24)**: Risk factors/EL/PCE (C22) → Internal/External Ratings & LRM (C23) → Credit Derivatives & CIC/CRILC/LEI (C24).

  - **Stressed Assets & IBC 2026 (C25–C31)**: SMA/NPA/Provisioning (C25) → Wilful Defaulters (C26) → DRT/SARFAESI/7 June 2019 Framework (C27) → Transfer of Loan Exposures/ARCs (C28) → IBC Pillars & PG 2026 (C29) → CIRP 2026 (C30) → Liquidation Waterfall & MSME PPIRP 2026 (C31).

- **One minor cross-reference note**: C22 references ECGC/CGTMSE guarantees (already taught in C18–C19), and C25 teaches NPA provisioning with ECGC cover (building cleanly on C18–C19 and C22). No circular dependencies exist.

## 2. Complete 70-Row Coverage Table

Exact totals across all **70** syllabus sub-topics (C1.1 to C9.7) and **31** lessons (C01 to C31): **524 verified fact rows** (235 from C1_r1 + 172 from C2_r1 non-C9 + 34 from C9_r1 + 83 from C9_r2) and **1,257 bank questions served** (1,256 Module C bank rows + 1 \[B4.2\] IBC MSME row pulled in from Module B into C31).

sub-topic,lesson,number of fact rows,number of bank questions served

C1.1,C01,0,24

C1.2,C01,0,16

C1.3,C01,0,5

C1.4,C02,0,26

C1.5,C02,0,6

C1.6,C02,0,7

C1.7,C03,63,106

C2.1,C04,1,21

C2.2,C04,0,8

C2.3,C04,3,10

C2.4,C04,3,22

C2.5,C04,4,18

C2.6,C05,2,29

C2.7,C05,1,12

C2.8,C06,5,12

C2.9,C06,0,3

C2.10,C07,0,9

C2.11,C07,0,0

C2.12,C07,0,1

C2.13,C08,0,52

C2.14,C09,0,4

C2.15,C09,7,0

C3.1,C10,0,28

C3.2,C10,0,14

C3.3,C10,0,31

C3.4,C11,0,62

C3.5,C12,0,8

C3.6,C13,2,10

C3.7,C13,7,3

C3.8,C13,25,13

C3.9,C14,12,48

C3.10,C12,8,14

C4.1,C15,0,16

C4.2,C15,0,22

C4.3,C15,0,14

C4.4,C16,0,50

C4.5,C17,29,17

C5.1,C18,7,28

C5.2,C18,12,20

C5.3,C19,16,22

C5.4,C19,10,16

C5.5,C20,11,5

C5.6,C20,7,8

C5.7,C20,0,0

C5.8,C20,0,0

C6.1,C21,0,24

C6.2,C21,9,29

C7.1,C22,0,19

C7.2,C22,0,26

C7.3,C22,6,19

C7.4,C23,1,14

C7.5,C23,1,10

C7.6,C23,0,6

C7.7,C24,9,2

C7.8,C22,15,6

C7.9,C24,6,4

C8.1,C25,63,83

C8.2,C26,15,21

C8.3,C26,0,10

C8.4,C27,8,41

C8.5,C27,13,21

C8.6,C27,6,6

C8.7,C28,20,0

C9.1,C29,5,19

C9.2,C29,5,7

C9.3,C29,10,10

C9.4,C29,9,5

C9.5,C30,46,18

C9.6,C31,28,6

C9.7,C31,14,11

## 3. Bank Questions No Lesson Answers (and Cross-Tagged Routing Audit)

- **Uncovered Module C bank questions**: **0**. Every single one of the **1,256** Module C rows in bank.csv (plus the **1** \[B4.2\] IBC MSME row routed in from Module B = **1,257** total) maps to a live Module C syllabus sub-topic and is explicitly answered in a planned lesson.

- **Cross-tagged bank rows inside Module C (explicitly re-routed by content so no question falls between cracks)**:

  1.  **\[C7.2\] NPA provisioning with ECGC cover (4 rows)** → answered with full worked numericals in **C25** (C8.1).

  2.  **\[C8.3\] Debt Recovery Tribunal — DRT (2 rows)** → answered in **C27** (C8.4).

  3.  **\[C8.5\] Pre-Packaged Insolvency Resolution Process — PPIRP (3 rows)** → answered in **C31** (C9.7, with 2026 51% FC vote).

  4.  **\[C9.1\] MCLR & negative carry on CRR (3 rows)** → answered in **C17** (C4.5).

  5.  **\[C9.3\] Partial Credit Enhancement — PCE (2 rows)** → answered in **C22** (C7.3).

  6.  **\[B4.2\] Stressed MSME resolution framework under IBC (1 row pulled from Module B)** → answered in **C31** (C9.7).

<!-- -->

- **Zero-bank-question sub-topics (still taught in full)**: Five sub-topics currently have 0 rows in bank.csv — C2.11 (Window Dressing, taught in C07), C2.15 (Forensic Audit / Fraud Red Flags, 7 RBI fact rows in C09), C5.7 & C5.8 (Other Retail/Priority schemes, taught in C20), and C8.7 (Transfer of Loan Exposures / ARC Sale, 20 RBI fact rows in C28). All five are retained in their planned lessons because they sit on the official syllabus and carry fresh RBI directions likely to be tested in upcoming cycles.
