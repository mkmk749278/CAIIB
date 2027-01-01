{"id": "B11b", "title": "Credit risk mitigation and derivatives", "line": "Pass credit risk via securitisation or derivatives, and check India’s 2026 rules.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Passing credit risk on", "arms": [
      ["CRM & residual risks", ["Transaction vs portfolio level mitigation", "Haircuts plus 8% currency mismatch", "Leaves legal, operational, liquidity, market risk"]],
      ["Securitisation rules", ["Bankruptcy-remote SPE slices tranches", "MRR: 5% (≤24m or RMBS), 10% (>24m/bullet)", "MHP: 3m or 6m; 20% originator cap"]],
      ["Four derivatives", ["CDS: credit risk only, unfunded", "TRS: credit + market risk, unfunded", "CLN: funded, double risk; CSO: spread"]],
      ["India’s 2026 rules", ["CDS and TRS allowed; individuals barred", "SFB, PB, LAB, RRB barred as market-makers", "Report OTC trades to CCIL in 30 min"]]]}}]},
  {"t": "Two levels and residual risks", "at": 63, "b": [
    {"sides": [
      ["Single loan", "Transaction level", "Eligible financial collateral (after haircuts + extra 8% currency mismatch), on-balance-sheet netting, or guarantees (direct, explicit, irrevocable, unconditional)."],
      ["Loan pool", "Portfolio level", "Direct loan transfers, securitisation, or credit derivatives."]]},
    {"key": "CRM cuts credit risk but leaves four Pillar 2 residual risks: **legal**, **operational**, **liquidity**, and **market** risk."},
    {"trap": "“Subtract the haircut from the loan exposure, or skip the 8% FX mismatch.” No. Haircuts reduce **collateral value**, never the loan."}]},
  {"t": "Securitisation & barred loans", "at": 213, "b": [
    {"p": "The originator sells performing loans to a bankruptcy-remote **Special Purpose Entity (SPE)**, which slices cash flows into at least two tranches (senior, mezzanine, first-loss equity) and issues Asset-Backed or Mortgage-Backed Securities."},
    {"p": "In a **Collateralised Mortgage Obligation (CMO)**, home-loan tranches stand in a queue for principal: the first tranche is repaid first, the last waits longest."},
    {"key": "Barred by RBI: re-securitisation, synthetic deals, revolving lines (credit cards, cash credit), restructured loans in cooling period, residual maturity < 365 days, and bullet principal-plus-interest loans."}]},
  {"t": "MRR, MHP and exposure limits", "at": 298, "b": [
    {"head": ["Rule", "RBI limit"], "row": [
      ["MRR: original maturity ≤ 24 months", "5% of book value"],
      ["MRR: > 24 months or bullet principal", "10% of book value"],
      ["MRR: RMBS (housing-loan pools)", "5% regardless of maturity (banks & NBFCs)"],
      ["Total originator exposure cap", "20% of deal exposures (interest-only strip excluded)"],
      ["Liquidity facility drawn > 90 days", "Turns NPA with 100% provision"],
      ["Minimum Holding Period (MHP)", "3 months (≤ 2 yr tenor) or 6 months (> 2 yr), from CERSAI registration"]]},
    {"trap": "“20-year RMBS or an NBFC originator needs 10% MRR.” No. RMBS is always **5%**, for banks and NBFCs alike."}]},
  {"t": "Quick MRR sums on calculator", "at": 430, "b": [
    {"p": "Check original maturity and the RMBS exception before multiplying:"},
    {"calc": {"t": "₹400 cr of 36-month auto loans (> 24m -> 10%)", "keys": ["400", "×", "10", "%", "="], "a": "₹40 crore"}},
    {"calc": {"t": "₹600 cr of 20-year housing loans as RMBS (5%)", "keys": ["600", "×", "5", "%", "="], "a": "₹30 crore", "note": "Housing gets the 5% break even at 20 years."}}]},
  {"t": "One full case: four loan pools", "at": 490, "b": [
    {"p": "Desk proposes ₹1,500 cr: Pool A ₹450 cr (30m bullet-principal), B ₹520 cr (15-yr RMBS), C ₹330 cr (18m vehicle), D ₹200 cr (credit cards)."},
    {"steps": [
      ["Filter barred", "Drop Pool D (revolving credit cards). Eligible total = 450 + 520 + 330 = **₹1,300 crore**."],
      ["Pool MRRs", "A: 10% × 450 = ₹45 cr · B (RMBS): 5% × 520 = ₹26 cr · C (≤24m): 5% × 330 = ₹16.5 cr. Total = **₹87.5 crore**."],
      ["Originator cap", "20% of ₹1,300 cr = **₹260 crore** maximum exposure."],
      ["Headroom", "₹260 cr − ₹87.5 cr = **₹172.5 crore** left for credit enhancement or liquidity facility."]]}]},
  {"t": "Four credit derivatives", "at": 740, "b": [
    {"head": ["Instrument", "Funded? & risk transferred"], "row": [
      ["Credit Default Swap (CDS)", "Unfunded; bps fee; **credit risk only** (bond stays on books); physical, cash, or FIMMDA auction"],
      ["Total Return Swap (TRS)", "Unfunded; receiver gets coupons/gains, pays floating + spread, absorbs **credit + market risk**"],
      ["Credit Linked Note (CLN)", "**Funded** (bond + CDS); investor pays upfront, bears **double risk** (issuer + reference)"],
      ["Credit Spread Option (CSO)", "Pays if credit spread widens past strike, **even without default**"]]},
    {"p": "Standardised, exitable by **novation**; non-retail users need not own the bond (unlike insurance or bank guarantees)."},
    {"trap": "“CDS transfers market price risk or sells the bond.” No. Only **TRS** shifts market price risk; CDS keeps the bond on books."}]},
  {"t": "India’s 2026 rules: who deals", "at": 966, "b": [
    {"p": "RBI’s Credit Derivatives Directions 2026 (updated Sept 2026) allow **both CDS and TRS** plus exchange-traded contracts."},
    {"head": ["Category", "Who qualifies / limit"], "row": [
      ["Market-makers", "Scheduled commercial banks, standalone primary dealers, upper/middle NBFCs (incl. HFCs), AIFIs"],
      ["Barred market-makers", "**Small Finance Banks, Payments Banks, Local Area Banks, Regional Rural Banks**"],
      ["Non-retail users", "NBFCs, insurers, pension/mutual funds, AIFs, FPIs, resident firms with **₹500 cr net worth** or **₹1,000 cr turnover** (any purpose)"],
      ["Retail & individuals", "Resident retail: **hedging only** on held asset. **Individuals completely barred**, even to hedge"]]},
    {"key": "Insurers, pension/mutual funds, AIFs, and FPIs may sell CDS (FPI sales capped at **5%** of India’s corporate bond stock)."}]},
  {"t": "Eligible assets & 30-min rule", "at": 1075, "b": [
    {"sides": [
      ["Eligible reference assets", "Allowed", "Money market instruments, rated rupee corporate bonds, unrated infra SPV bonds (**callable and puttable bonds ARE eligible**)."],
      ["Strictly excluded", "Barred", "**ABS, MBS, structured or guaranteed bonds, and convertible bonds**."]]},
    {"key": "Market-makers must report all over-the-counter (OTC) credit derivative trades to **CCIL**’s trade repository within **30 minutes**."},
    {"trap": "“Callable bonds are excluded, or SFBs can be market-makers.” Reversed! Callable/puttable bonds are eligible; convertibles, ABS/MBS, and SFBs are barred."}]},
  {"t": "Your turn: six questions", "at": 1227, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "An NBFC securitises ₹740 crore of 25-year home loans as RMBS. Find minimum MRR in crore.",
      "A bank securitises ₹280 crore of 36-month bullet-principal loans and ₹360 crore of 15-month vehicle loans. Find total MRR.",
      "A corporate bond’s credit spread widens sharply with no default. Which pays: CDS or Credit Spread Option?",
      "A resident firm with ₹600 crore net worth wants to buy CDS without owning the bond. Allowed?",
      "A securitisation liquidity facility stays drawn for 95 days. What happens to it?",
      "Can a Small Finance Bank act as a CDS market-maker under the 2026 Directions?"]}]},
  {"t": "The answers, with the reason", "at": 1227, "b": [
    {"ask": [
      "**₹37 crore.** RMBS always carries 5% MRR regardless of maturity, for NBFCs too: 740 × 5% = 37.",
      "**₹46 crore.** Bullet-principal takes 10% (₹28 cr); 15-month takes 5% (₹18 cr); 28 + 18 = ₹46 crore.",
      "**Credit Spread Option.** A CDS pays only on a credit event; spread widening alone is not one.",
      "**Yes.** Above ₹500 crore net worth it is non-retail and needs no underlying bond.",
      "**Turns NPA with 100% provision.** A liquidity facility drawn beyond 90 days becomes NPA with 100% provisioning.",
      "**No.** SFBs, Payments Banks, Local Area Banks, and RRBs are explicitly excluded as market-makers."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1459, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Four Pillar 2 residual risks of CRM?", "Legal, operational, liquidity, market risk"],
      ["Currency-mismatch collateral haircut?", "Extra 8%, deducted from collateral value"],
      ["MRR slabs (≤24m, >24m, RMBS)?", "5%, 10% (also bullet principal), 5% for RMBS"],
      ["MHP for ≤2 yr and >2 yr loans?", "3 months and 6 months from CERSAI registration"],
      ["Originator total exposure cap?", "20% of deal exposures (interest-only strip excluded)"],
      ["CDS vs TRS risk transfer?", "CDS: credit only; TRS: credit plus market risk"],
      ["Why is CLN double risk?", "Funded upfront: reference entity plus note issuer risk"],
      ["Non-retail corporate thresholds (2026)?", "₹500 crore net worth or ₹1,000 crore turnover"],
      ["OTC trade reporting window?", "Within 30 minutes to CCIL trade repository"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
