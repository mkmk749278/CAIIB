{"id": "C09b", "title": "RBI’s derivative rules, bodies and FERR", "line": "Apply derivative user rules, ISDA precedence, 2026 RBI updates, and FERR.", "video": "", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "RBI derivative rules & FERR", "arms": [
      ["Players & checks", ["Sec 45V needs RBI entity/CCP", "Non-retail: ₹500cr NW or ₹1,000cr TO", "13-month plain-vanilla FX exempt"]],
      ["ISDA & bodies", ["Confirmation > Schedule > Master", "FEDAI 1958, FIMMDA 1998", "FBIL Dec 2014 runs benchmarks"]],
      ["2026 RBI rules", ["No rebooking cancelled forwards", "USD 5M no-proof; no PV01 cap", "Novation MM-to-MM only"]],
      ["FERR 20% reserve", ["Zero-interest cash with RBI", "Any size post-3 Dec (MSEs exempt)", "Excludes exporters & user capital"]]]}}]},
  {"t": "Who may deal in derivatives", "at": 101, "b": [
    {"p": "Under **RBI Act Sec 45V**, an OTC derivative is legally valid only if at least one party is an RBI-regulated entity or authorised central counterparty. **Market-makers** quote prices without an underlying; everyone else is a **user**."},
    {"head": ["Credit derivative market-makers", "Excluded"], "row": [
      ["Scheduled commercial banks", "SFBs, Payments, LABs, RRBs"],
      ["Standalone primary dealers", "Regulators (RBI, SEBI) never make markets"],
      ["Upper & middle layer NBFCs (incl. HFCs)", "Smaller NBFCs"],
      ["5 AIFIs: EXIM, NABARD, NHB, SIDBI, NaBFID", "Individuals barred from CDS & TRS"]]},
    {"p": "Insurers, mutual funds, pension funds, and **AIFs** (Alternative Investment Funds) deal per sectoral regulators. **CDS** (Credit Default Swaps) are also barred on related companies."}]},
  {"t": "Retail vs non-retail & checks", "at": 168, "b": [
    {"p": "Non-retail threshold: **₹500 crore net worth OR ₹1,000 crore turnover**. Non-retail users may freely opt into retail; retail moves up only on request if the bank is satisfied with its risk management."},
    {"p": "Retail users must receive the **mid-market mark** before dealing and on confirmation. Non-retail users may write covered options and take customised structured products; **leveraged products are barred for all**."},
    {"p": "Market-makers need a Board-approved policy and front/back office split. **Suitability and appropriateness checks** apply, **except** plain-vanilla FX forwards and European FX options **up to 13 months**. If a user insists on an unsuitable deal, document and escalate both sides."}]},
  {"t": "ISDA documents and precedence", "at": 340, "b": [
    {"p": "RBI expects standard contracts like the **ISDA** (International Swaps and Derivatives Association) Master Agreement. Under **Sec 1(b)**, precedence runs top down:"},
    {"rungs": [
      ["Confirmation", "Wins for its own trade", "Overrides Schedule and Master Agreement for that specific trade only"],
      ["Schedule", "Beats Master Agreement", "Custom negotiated terms between the two parties"],
      ["Master Agreement", "Base printed form", "Standard legal terms for all trades"]]},
    {"trap": "“The ISDA Schedule overrides a trade’s Confirmation.” Wrong. Under Sec 1(b), the Confirmation always wins for its own trade."}]},
  {"t": "FEDAI, FIMMDA, FBIL & dates", "at": 392, "b": [
    {"head": ["Body", "Founded", "Role"], "row": [
      ["FEDAI (Foreign Exchange Dealers’ Assoc.)", "**1958**", "Forex market & AD self-regulatory body"],
      ["FIMMDA (Fixed Income Money Market & Derivatives Assoc.)", "**1998**", "Bond/money/derivative conventions; accredits brokers"],
      ["FBIL (Financial Benchmarks India Pvt Ltd)", "**Dec 2014**", "Set up by FIMMDA, FEDAI, IBA; RBI-regulated; 6 benchmarks (Overnight MIBOR, Modified MIFOR, USD/INR reference rate)"]]},
    {"p": "Milestones: forwards only till 1998; rate swaps 1999; currency options 2003; rate futures 2003 & 2009; **NSE currency futures 29 Aug 2008**; rate options 2017."},
    {"trap": "“FIMMDA was set up in 1958.” Wrong. 1958 is FEDAI; FIMMDA came 40 years later in 1998."}]},
  {"t": "2026 RBI derivative changes", "at": 545, "b": [
    {"head": ["Rule (2026)", "Effective / Requirement"], "row": [
      ["No rebooking", "10 Oct 2026: cannot rebook cancelled INR FX derivatives (deliverable/NDDC); **rollover on maturity** still allowed"],
      ["No-proof limit", "**USD 5 million** (not USD 100M) + undertaking against double hedging"],
      ["NDDCs (Non-Deliverable)", "Via bank IFSC units or standalone PDs; from 12 Oct 2026 non-residents **hedging only**"],
      ["Related parties", "20 Apr 2026: no INR FX derivatives with bank’s related parties (except cancel/rollover or back-to-back for unrelated non-residents)"],
      ["Gross PV01 cap", "**Deleted** 19 Oct 2026 (was 0.25% of net worth)"],
      ["Novation", "22 Sept 2026: **market-maker to market-maker only** (never user-to-user); needs consent, upfront MTM, 3-way deed, TR report"]]}]},
  {"t": "Reporting: LEI, CCIL, and UTI", "at": 613, "b": [
    {"head": ["Identifier / System", "Rule"], "row": [
      ["LEI (Legal Entity Identifier)", "**20-character** code, compulsory for every non-individual’s OTC deal"],
      ["CCIL Trade Repository", "Banks report OTC deals here; INR interest rate swaps within **30 minutes**"],
      ["UTI (Unique Transaction Identifier)", "Up to **52 characters**; takes effect **1 January 2027**"]]}]},
  {"t": "FERR: 20% cash reserve with RBI", "at": 675, "b": [
    {"p": "**FERR** (Foreign Exchange Risk Reserve, since 10 Oct 2026): **20% of rupee notional** in **zero-interest cash** in bank’s RBI current account, from **next working day** till 1 day after contract ends, reported daily by **5 PM**. Sits **above CRR**; not HQLA."},
    {"sides": [
      ["Carries FERR", "Buying forex", "User buying forex vs INR for a **current-account payment** (any size after **3 Dec 2026**; **MSEs exempt**), plus bank’s **own balance-sheet hedges** buying forex (not trading)."],
      ["Outside FERR", "Exempt deals", "Exporters selling forex, MSEs, and user **capital-account** hedges (incl. foreign loan interest & dividends)."]]},
    {"trap": "“Only import hedges above USD 2 million carry FERR.” Wrong. That October threshold was scrapped after 3 December 2026."}]},
  {"t": "FERR sum: Ms Kavitha’s import", "at": 758, "b": [
    {"p": "In mid-December, Ms Kavitha (large importer, not MSE) buys **USD 3 million** forward at **₹86** for machinery."},
    {"calc": {"t": "Rupee notional (in crore)", "keys": ["3", "×", "86", "÷", "10", "="], "a": "₹25.80 crore", "note": "30 lakh dollars × ₹86 = ₹25,80,00,000."}},
    {"calc": {"t": "FERR reserve at 20%", "keys": ["25.80", "×", "0.20", "="], "a": "₹5.16 crore", "note": "Check: 20% of USD 3M = USD 6 lakh × ₹86 = ₹5.16 crore."}}]},
  {"t": "One full case, step by step", "at": 831, "b": [
    {"p": "15 Dec 2026. South Bank books 4 forwards at **₹86.50**: (A) large manufacturer buys USD 1.8M for raw-material import; (B) registered MSE buys USD 2.4M for machine import; (C) exporter sells USD 3.5M; (D) South Bank buys USD 1.2M to hedge its own foreign borrowing."},
    {"steps": [
      ["Filter deals", "**A** carries FERR (any size post-3 Dec). **B** exempt (MSE). **C** outside (selling). **D** carries FERR (bank’s own balance-sheet hedge; capital exclusion is for users only)."],
      ["Eligible notional", "USD 1.8M + USD 1.2M = **USD 3 million** × ₹86.50 = **₹25.95 crore**."],
      ["FERR at 20%", "₹25.95 crore × 0.20 = **₹5.19 crore**, held from next working day."]]}]},
  {"t": "Your turn: six questions", "at": 989, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "On 18 Dec, a large importer buys USD 2.2 million forward at ₹85. What is the FERR reserve in crore?",
      "In late Dec, a large importer buys USD 1.5 million at ₹87. Does FERR apply, and how much?",
      "An importer (not MSE) buys USD 4 million at ₹85.50 for a current-account import. What is the FERR reserve?",
      "Among RBI, SEBI, IRDAI, and NABARD, who may act as a market-maker in credit derivatives?",
      "A company has ₹400 crore net worth and ₹900 crore turnover. Is it retail or non-retail, and does its 6-month plain-vanilla USD/INR forward need a suitability check?",
      "Can two group companies novate a swap directly between themselves?"]}]},
  {"t": "The answers, with the reason", "at": 989, "b": [
    {"ask": [
      "**₹3.74 crore.** Notional = 2.2M × 85 = ₹18.70 crore; 20% of 18.70 = ₹3.74 crore.",
      "**Yes, ₹2.61 crore.** Post-3 Dec any size counts: 1.5M × 87 = ₹13.05 crore; 20% = ₹2.61 crore.",
      "**₹6.84 crore.** Notional = 4M × 85.50 = ₹34.20 crore; 20% = ₹6.84 crore.",
      "**NABARD.** The 5 AIFIs qualify; regulators never make markets.",
      "**Retail; no suitability check.** Misses both ₹500cr NW and ₹1,000cr TO; plain-vanilla FX forwards up to 13 months are exempt.",
      "**No.** Since 22 Sept 2026, novation is market-maker to market-maker only."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1132, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["OTC validity section?", "RBI Act Sec 45V (RBI entity or CCP)"],
      ["Non-retail user thresholds?", "₹500cr net worth OR ₹1,000cr turnover"],
      ["Suitability check exemption?", "Plain-vanilla FX forwards/European options <=13m"],
      ["ISDA precedence (Sec 1(b))?", "Confirmation > Schedule > Master"],
      ["FEDAI, FIMMDA, FBIL years?", "1958, 1998, Dec 2014"],
      ["NSE currency futures launch?", "29 August 2008"],
      ["Cancelled forward rebooking?", "Barred since 10 Oct 2026 (rollover OK)"],
      ["Gross PV01 cap & LEI/UTI?", "PV01 cap deleted; LEI 20 chars; UTI 52 chars"],
      ["FERR rate & post-3 Dec rule?", "20% zero-interest cash; any size (MSEs exempt)"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None
