{"id": "D01", "title": "The bank’s balance sheet and P&L schedules", "line": "Map bank balance-sheet schedules, avoid placement traps, and compute net worth.", "video": "", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Bank Balance Sheet & P&L", "arms": [
      ["Law & forms", ["BR Act Sec 29: Form A & Form B", "No current/non-current split", "3 copies to RBI in 3m (+3m)"]],
      ["Form A (Sch 1–12)", ["1–5 Sources; 6–11 Uses", "Sch 12 below total (no adding)", "Bills for Collection unnumbered"]],
      ["Placement traps", ["Overdue FD -> Sch 3 Demand", "Refinance -> Sch 4 Borrowings", "Standard asset prov. -> Sch 5"]],
      ["Form B & ratios", ["Sch 13–16; Provisions outside 16", "ROA = Net profit ÷ Total assets", "Net worth drops revaluation"]]]}}]},
  {"t": "Banking Regulation Act rules", "at": 123, "b": [
    {"p": "Under **Sec 29** of the Banking Regulation Act, 1949, banks prepare **Form A** (Balance Sheet) and **Form B** (P&L) in the **Third Schedule** as on the last working day of **31 March** (Indian banks: all business; foreign banks: Indian branches). Form A has **no current/non-current split**."},
    {"head": ["Rule", "Requirement"], "row": [
      ["Amend Third Schedule", "**Central Government only**, via Official Gazette with >=3 months’ notice"],
      ["Signatures", "Indian bank: principal officer + >=3 directors (all if <=3). Foreign bank: manager/agent in India"],
      ["Audit (Sec 30)", "Qualified auditor; appoint/remove needs prior RBI approval"],
      ["Filing (Sec 31)", "**3 copies** to RBI within **3 months** (extendable up to 3 more months)"]]},
    {"p": "Banks still follow older **Accounting Standards** (Ind AS stays deferred)."}]},
  {"t": "Form A: Sources (Schedules 1–5)", "at": 413, "b": [
    {"head": ["Sch", "Head", "Key items"], "row": [
      ["1", "Capital", "Paid-up capital + perpetual pref. shares (permanent, first loss, repaid last)"],
      ["2", "Reserves & Surplus", "Statutory Reserve (**>=25%** RBI vs 20% Sec 17 floor), Capital Reserve (no dividend), Share Premium (IFR scrapped 18 May 2026)"],
      ["3", "Deposits", "Demand (highest withdrawal risk), Savings, Term (India & abroad)"],
      ["4", "Borrowings", "RBI, banks, NABARD, EXIM Bank, abroad, Tier-2 bonds"],
      ["5", "Other Liabilities & Prov.", "Bills payable (DDs/pay orders), net credit inter-office, accrued interest not due, Standard Asset & tax provisions"]]}]},
  {"t": "Form A: Uses (Schedules 6–12)", "at": 561, "b": [
    {"head": ["Sch", "Head", "Key items"], "row": [
      ["6", "Cash & RBI", "Cash in hand + CRR (3% NDTL, earns nothing) + buffer"],
      ["7", "Banks & Call/Short Notice", "Bank balances + lending <=14 days (Call overnight, Notice 2–14d; Term 15d–1yr & reverse repo >14d -> Sch 9)"],
      ["8", "Investments", "G-Secs (18% SLR, repo-able), shares, debentures, subsidiaries"],
      ["9", "Advances", "Loans net of NPA (>90d) provisions; earns most, highest credit risk"],
      ["10 / 11", "Fixed / Other Assets", "Fixed earns nothing; Sch 11 has advance tax, net debit inter-office, non-banking assets (sell in **7 yrs**, Sec 9)"],
      ["12", "Contingent (below total)", "Guarantees, LCs, forwards, **DEA Fund** (unclaimed >10 yrs); **Bills for Collection** unnumbered below"]]},
    {"p": "Regulators limit balance-sheet growth via three norms: **capital, liquidity, and leverage**."}]},
  {"t": "Net worth & balance-sheet total", "at": 474, "b": [
    {"p": "**Net worth (owned funds)** = Paid-up capital + Free reserves + Share premium + Profit balance − Accumulated losses − Intangible assets."},
    {"key": "Exclude Revaluation Reserve, Schedules 4 & 5, and everything below the total."},
    {"calc": {"t": "South Bank left shelf (₹ crore)", "keys": ["500", "+", "1500", "+", "40000", "+", "3000", "+", "1000", "="], "a": "₹46,000 crore", "note": "₹9,000 crore guarantees sit in Sch 12 below the total and are never added."}},
    {"trap": "“Add guarantees to the balance-sheet total, and include revaluation reserve in net worth.” Wrong. Both stay out."}]},
  {"t": "Six classic placement traps", "at": 825, "b": [
    {"head": ["Tricky item", "Correct schedule (not the trap)"], "row": [
      ["Overdue / matured FD", "**Sch 3 Demand Deposits** (not Sch 5)"],
      ["Accrued deposit interest not due", "**Sch 5 Other Liabilities** (not Sch 3; earned not received -> Sch 11)"],
      ["NABARD/EXIM refinance or RBI repo", "**Sch 4 Borrowings** (refinanced loans stay full in Sch 9)"],
      ["Standard Asset provisions", "**Sch 5** (never netted from Sch 9; Stage 1 & 2 ECL name starts 1 Apr 2027)"],
      ["Corporate debentures / bonds", "**Sch 8 Investments** (not Sch 9 Advances)"],
      ["Project rights/licences & card dues", "**Sch 9 Unsecured** (interest-bearing staff loans Sch 9; non-interest Sch 11)"]]},
    {"key": "Ignore branch shorthand; place every item by what it legally is."}]},
  {"t": "Form B: Profit & Loss (Sch 13–16)", "at": 1070, "b": [
    {"head": ["Sch", "Head", "Key items"], "row": [
      ["13", "Interest Earned", "Interest/discount on advances, bond interest, RBI/interbank interest"],
      ["14", "Other Income", "Commission, brokerage, **escrow fees**, net profit on sale/revaluation of investments, forex profit"],
      ["15", "Interest Expended", "Interest on deposits, borrowings, refinance, broken-period interest paid to bond seller"],
      ["16", "Operating Expenses", "Staff, rent & **municipal tax**, publicity brochures (Advertisement), branch forms (Printing), depreciation (incl. leasehold & non-banking), audit fees, **DICGC premium** (Insurance; from Apr 2026 disclose timely payment)"]]},
    {"p": "Annual reports usually add Sch 17 (Accounting Policies) and Sch 18 (Notes to Accounts)."}]},
  {"t": "Provisions & Contingencies trap", "at": 1179, "b": [
    {"p": "**Provisions and Contingencies** (for NPAs, NPIs, standard assets, and **income tax**) is its **own separate line outside Schedule 16**, deducted before net profit. Transfers to reserves happen only **after** net profit."},
    {"sides": [
      ["Schedule 16", "Municipal property tax", "Goes under Rent, Taxes and Lighting; publicity brochures go under Advertisement."],
      ["Provisions & Contingencies", "Income tax & NPA/NPI", "Never inside Sch 16; deducted separately before net profit."]]},
    {"trap": "“Income tax and NPA provisions sit inside Schedule 16 Operating Expenses.” Wrong. They sit on their own line outside Schedule 16."}]},
  {"t": "Bank & borrower ratios", "at": 354, "b": [
    {"p": "**ROA** (Return on Assets) = Net Profit ÷ Total Assets (or average) × 100 (**never include Sch 12 guarantees**). For a bank’s own liquidity, real norms are **CRR, SLR, and LCR** (30-day stress)."},
    {"p": "Borrower ratios: **Current Ratio** = CA ÷ CL; **Liquid Ratio** = (CA − Stock − Prepaid) ÷ CL. **Interest Coverage** = PBIT ÷ Interest (60 ÷ 30 = **2×**; <1.5× worry, <1× cannot pay interest)."},
    {"calc": {"t": "Liquid ratio (CA 600, stock 150, prepaid 30, CL 300)", "keys": ["600", "−", "180", "=", "÷", "300", "="], "a": "1.4", "note": "Current ratio = 600 ÷ 300 = 2."}},
    {"p": "Also know: **Going concern** (business continues for years) and **ERP** (Enterprise Resource Planning software)."}]},
  {"t": "One full case, step by step", "at": 1413, "b": [
    {"p": "Coastal Bank (₹ cr): paid-up capital 800, share premium & free reserves 1,800, revaluation reserve 400, deposits 42,000, borrowings 4,000, other liabilities 1,000 (incl. 150 standard asset prov.), guarantees 6,500, intangibles 100. Uses: cash/RBI 2,500, banks 1,500, investments 13,000, fixed 1,000, other 2,000."},
    {"steps": [
      ["Balance-sheet total", "800 + 1,800 + 400 + 42,000 + 4,000 + 1,000 = **₹50,000 crore** (guarantees out; 150 already inside 1,000)."],
      ["Net worth", "800 + 1,800 − 100 = **₹2,500 crore** (revaluation reserve excluded)."],
      ["Advances (Sch 9)", "50,000 − (2,500 + 1,500 + 13,000 + 1,000 + 2,000) = **₹30,000 crore**."]]}]},
  {"t": "Your turn: six questions", "at": 1544, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Net profit ₹450 crore, balance-sheet total ₹36,000 crore, guarantees ₹4,000 crore. Find Return on Assets (ROA).",
      "Godavari Bank: paid-up capital ₹600 cr, free reserves ₹1,400 cr, revaluation reserve ₹300 cr, accumulated losses ₹200 cr. Find its net worth.",
      "Where do a net debit inter-office balance and a non-interest-bearing staff loan sit on Form A?",
      "Where do bond interest earned and net profit on sale of bonds sit on Form B?",
      "Who holds the statutory power to amend the Third Schedule forms, and with how much notice?",
      "Within how many years must non-banking assets taken from a defaulting borrower be sold?"]}]},
  {"t": "The answers, with the reason", "at": 1544, "b": [
    {"ask": [
      "**1.25%.** 450 ÷ 36,000 × 100 = 1.25%; Schedule 12 guarantees are never included.",
      "**₹1,800 crore.** 600 + 1,400 − 200 = 1,800; revaluation reserve stays out.",
      "**Schedule 11 Other Assets.** Both are asset-side items outside loans/investments.",
      "**Bond interest: Schedule 13. Sale profit: Schedule 14.** Interest Earned vs Other Income.",
      "**Central Government only**, by Official Gazette notice with at least **3 months’** notice.",
      "**7 years**, under Section 9 of the Banking Regulation Act."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1670, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Form A & Form B legal section?", "BR Act Sec 29 (Third Schedule)"],
      ["Audit & RBI filing sections?", "Sec 30 audit; Sec 31: 3 copies in 3m (+3m)"],
      ["Statutory Reserve RBI floor?", "At least 25% of net profit (Sec 17: 20%)"],
      ["Overdue FD & accrued interest?", "Overdue FD: Sch 3 Demand. Accrued: Sch 5"],
      ["NABARD refinance & debentures?", "Refinance: Sch 4. Debentures: Sch 8"],
      ["Standard asset prov. & card dues?", "Std prov.: Sch 5. Card dues: Sch 9 Unsecured"],
      ["Sch 12 & Bills for Collection?", "Both below total; Bills for Collection unnumbered"],
      ["Income tax vs municipal tax?", "Income tax: Provisions line. Municipal: Sch 16"],
      ["Three norms limiting growth?", "Capital, liquidity, and leverage"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None
