{"id": "B10", "title": "Expected Loss, Altman Z-Score, CreditMetrics", "line": "Govern credit risk, compute Expected Loss, and apply three classic credit models.", "video": "02VzyxCZU60", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Credit risk measurement", "arms": [
      ["Sources & governance", ["Five sources; default vs downgrade risk", "Board, RMCB, CRMC, CRMD pyramid", "Independent CRO with zero business targets"]],
      ["Appraisal & rating", ["Five pre-sanction identification tools", "Rate all exposures; separate assign and approve", "Corporate 4 families vs retail scoring"]],
      ["Expected Loss (EL)", ["EL = PD × LGD × EAD", "LGD = 1 − recovery; EAD uses CCF", "Pricing & provisions cover EL; capital covers UL"]],
      ["Three classic models", ["CreditMetrics: JP Morgan transition matrix", "KMV: equity as call option, EDF", "Altman Z-score: 5 ratios, higher is safer"]]]}}]},
  {"t": "Five sources and two parts", "at": 116, "b": [
    {"p": "Credit risk is loss when a borrower’s or counterparty’s credit quality weakens. Under RBI’s 12 Oct 2002 Guidance Note (strictly followed under 2025 Directions, updated 1 Oct 2026), it arises in **five places**: direct loans, crystallised guarantees/LCs, treasury counterparty default, securities settlement failure, and cross-border sovereign transfer curbs."},
    {"sides": [
      ["Cannot or will not pay", "Default risk", "Includes overdue or delayed instalments well before NPA status."],
      ["Quality weakens", "Downgrade / spread risk", "Bond or portfolio value drops without outright default."]]},
    {"trap": "“Delayed borrower instalments are liquidity or operational risk.” No. Link payment delays straight to **credit risk**."}]},
  {"t": "Four tiers and independent CRO", "at": 248, "b": [
    {"p": "Four stages (identify, measure, monitor/control, mitigate) rest on Policy, Structure, and Systems."},
    {"rungs": [
      ["Board", "Risk appetite", "Approves strategy, policy, and aggregate limits"],
      ["RMCB", "Board committee", "Independent director chairs; majority non-executive; quarterly (quorum 3)"],
      ["CRMC", "Prudential limits", "Executive committee; sets large-exposure limits and sanction delegation"],
      ["CRMD", "Independent staff", "Measures risk, enforces limits, designs ratings, runs loan reviews"]]},
    {"key": "Chief Risk Officer (CRO): fixed tenure, **zero business targets**, no dual hatting; RMCB meets CRO quarterly alone if reporting to MD & CEO."},
    {"trap": "“Credit Department sets prudential limits.” No. **CRMC** (Committee) sets them; **CRMD** (Department) enforces them."}]},
  {"t": "Appraisal, rating and scoring", "at": 488, "b": [
    {"p": "Five pre-sanction tools: bank’s own appraisal, KYC, audited financials (promoter equity), credit bureau reports (score cut-offs like 700/750 are bank-internal, not RBI floors), and concentration checks."},
    {"sides": [
      ["Large corporates", "Credit rating", "Weighs 4 families: financial (debt-to-equity, DSCR), business, industry, management. Separate models for real estate, finance, projects."],
      ["Retail & small business", "Credit scoring", "Statistical scorecards used standalone for high-volume loans."]]},
    {"key": "Rate **all exposures** on an internal scale distinct from external grades (e.g. 1 to 9), separate assign from approve, and track **rating migration**."}]},
  {"t": "Expected vs Unexpected Loss", "at": 755, "b": [
    {"sides": [
      ["Average forecast loss", "Expected Loss (EL)", "Normal cost of business; absorbed by **loan pricing (spread) and provisions**."],
      ["Peak tail spikes", "Unexpected Loss (UL)", "Rare severe losses; absorbed by **bank capital** (RAROC prices capital vs hurdle rate)."]]},
    {"key": "**EL = PD × LGD × EAD**. LGD = 1 − recovery rate. EAD = drawn + (undrawn × Credit Conversion Factor, CCF)."},
    {"p": "Portfolio EL is the simple sum of individual ELs (correlation matters for UL, never EL)."},
    {"trap": "“Bank capital covers Expected Loss.” No. Pricing and provisions cover EL; **bank capital covers UL**."}]},
  {"t": "Expected Loss on a calculator", "at": 843, "b": [
    {"calc": {"t": "Hosur Precision: EAD ₹20 cr, PD 1%, LGD 40%", "keys": ["20", "×", "1", "%", "×", "40", "%", "="], "a": "₹0.08 crore", "note": "Equals ₹8 lakh."}},
    {"calc": {"t": "Krishnapatnam: EAD ₹20 cr, PD 5%, LGD 60%", "keys": ["20", "×", "5", "%", "×", "60", "%", "="], "a": "₹0.60 crore", "note": "Equals ₹60 lakh (7.5× higher on same loan)."}},
    {"calc": {"t": "EAD ₹50 cr, PD 2%, recovery 65% (LGD = 35%)", "keys": ["50", "×", "2", "%", "×", "35", "%", "="], "a": "₹0.35 crore", "note": "Equals ₹35 lakh."}},
    {"trap": "Multiplying by 65% recovery directly gives ₹65 lakh (wrong). Always compute **LGD = 100% − recovery** first."}]},
  {"t": "Case: Krishna Polymers EL", "at": 951, "b": [
    {"p": "Three facilities for one borrower, PD = 2%. Find total Expected Loss:"},
    {"steps": [
      ["Term loan", "₹40 cr drawn, 60% recovery (LGD 40%): 40 × 2% × 40% = **₹32 lakh**."],
      ["Cash credit EAD", "₹15 cr drawn + (₹25 cr undrawn × 20% CCF) = ₹20 cr."],
      ["Cash credit EL", "₹20 cr × 2% × 40% LGD = **₹16 lakh**."],
      ["Guarantee", "₹30 cr × 50% CCF = ₹15 cr EAD; 50% recovery (LGD 50%): 15 × 2% × 50% = **₹15 lakh**."],
      ["Total EL", "₹32 lakh + ₹16 lakh + ₹15 lakh = **₹63 lakh** (₹0.63 crore)."]]}]},
  {"t": "Pricing rule and ECL timeline", "at": 1114, "b": [
    {"p": "Under RBI’s Interest Rate on Advances Directions, the credit risk premium reflects borrower rating, Expected Loss, and collateral."},
    {"key": "A bank may raise an existing borrower’s credit risk premium **only** if that borrower’s credit risk profile deteriorates, backed by a full review (never just because funding costs rose)."},
    {"p": "On **27 April 2026**, RBI issued three-stage Expected Credit Loss (ECL) provisioning Directions and revised Basel III Credit Risk Standardised Directions, both effective **1 April 2027**. Current asset-classification and capital rules govern as at 31 December 2026."}]},
  {"t": "CreditMetrics and KMV models", "at": 1275, "b": [
    {"head": ["Model & creator", "Core mechanism"], "row": [
      ["CreditMetrics (JP Morgan, 1997)", "Mark-to-market; 1-year **transition matrix** (upgrades, downgrades, default), forward credit spreads, migration correlations"],
      ["KMV (Moody’s, Merton 1974)", "Structural model; treats **equity as a call option** on assets; computes Distance to Default and Expected Default Frequency (EDF)"],
      ["CreditRisk+ (Credit Suisse, 1997)", "Actuarial/insurance model; counts **default only** and ignores downgrades"]]},
    {"trap": "“CreditMetrics treats equity as a call option or ignores downgrades.” No. Call option is **KMV**; CreditMetrics tracks full rating migration."}]},
  {"t": "Altman Z-Score formula & zones", "at": 1369, "b": [
    {"p": "Edward Altman (1968): multiple discriminant analysis for **listed manufacturers** (never retail borrowers; ~95% accurate 1 year prior, ~72% 2 years prior)."},
    {"p": "**Z = 1.2X₁ + 1.4X₂ + 3.3X₃ + 0.6X₄ + 1.0X₅** (decimals): X₁ working capital/assets, X₂ retained earnings/assets, X₃ **EBIT/assets (top weight 3.3)**, X₄ market equity/book liabilities, X₅ sales/assets."},
    {"key": "Zones: **> 2.99 Safe** · **1.81 to 2.99 Grey** · **< 1.81 Distress**. Variants: Z’ (private, book equity) and Z’’ (non-manufacturers, drops X₅)."},
    {"trap": "“Higher Z-score means higher default risk.” Wrong! Every weight is positive, so **higher Z-score always means safer**."}]},
  {"t": "Scoring Southern Gears Ltd", "at": 1479, "b": [
    {"p": "Listed manufacturer, ₹100 cr assets: X₁ = 0.15, X₂ = 0.20, X₃ = 0.10, X₄ = 60 ÷ 50 = 1.20, X₅ = 1.10."},
    {"steps": [
      ["First three", "1.2 × 0.15 = 0.18 · 1.4 × 0.20 = 0.28 · 3.3 × 0.10 = 0.33"],
      ["Last two", "0.6 × 1.20 = 0.72 · 1.0 × 1.10 = 1.10"]]},
    {"calc": {"t": "Add all five weighted terms", "keys": ["0.18", "+", "0.28", "+", "0.33", "+", "0.72", "+", "1.10", "="], "a": "2.61", "note": "Grey Zone (1.81 to 2.99): monitor closely."}},
    {"trap": "Entering 15 instead of 0.15 inflates the score wildly. Always enter X₁ to X₅ as **decimals**."}]},
  {"t": "Your turn: six questions", "at": 1634, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A term loan has EAD ₹80 crore, PD 4%, and recovery rate 75%. Find Expected Loss in lakh.",
      "A cash credit limit has ₹30 crore drawn, ₹20 crore undrawn at 50% CCF, PD 3%, LGD 50%. Find EL in lakh.",
      "Can a bank’s Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?",
      "A bank’s funding costs rise. May it raise an existing borrower’s credit risk premium for that?",
      "A listed manufacturer has X₁ 0.05, X₂ 0.10, X₃ 0.05, X₄ 0.50, X₅ 0.90. Find its Z-score and zone.",
      "Which of PD, LGD, or EAD does a Credit Conversion Factor (CCF) change?"]}]},
  {"t": "The answers, with the reason", "at": 1634, "b": [
    {"ask": [
      "**₹80 lakh.** LGD = 100% − 75% = 25%; 80 × 4% × 25% = ₹0.80 crore = ₹80 lakh.",
      "**₹60 lakh.** EAD = 30 + (20 × 50%) = 40 crore; 40 × 3% × 50% = ₹0.60 crore = ₹60 lakh.",
      "**No.** RBI strictly prohibits dual hatting for the Chief Risk Officer.",
      "**No.** Credit risk premium rises only if the borrower’s own credit profile deteriorates, backed by a full review.",
      "**1.565, Distress Zone.** 0.06 + 0.14 + 0.165 + 0.30 + 0.90 = 1.565, which is below 1.81.",
      "**EAD.** CCF converts undrawn commitments and guarantees into Exposure at Default."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1857, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["CRMC vs CRMD?", "CRMC (Committee) sets prudential limits; CRMD (Department) enforces them"],
      ["Four corporate rating families?", "Financial, business, industry, management"],
      ["What absorbs EL vs UL?", "EL: pricing and provisions; UL: bank capital"],
      ["Formula for Expected Loss?", "EL = PD × LGD × EAD (LGD = 1 − recovery)"],
      ["Does correlation affect portfolio EL?", "No, portfolio EL is the simple sum of ELs"],
      ["Who developed CreditMetrics?", "JP Morgan (1997), using a transition matrix"],
      ["Which model treats equity as call option?", "Moody’s KMV (Merton 1974)"],
      ["Heaviest weight in Altman Z-score?", "X₃ (EBIT ÷ Total assets) at 3.3"],
      ["Altman Z-score zones?", "> 2.99 Safe, 1.81–2.99 Grey, < 1.81 Distress"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
