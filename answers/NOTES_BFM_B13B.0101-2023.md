{"id": "B13b", "title": "Liquidity risk: RBI norms, ratios & SLS", "line": "Check seven stock ratios, cumulative SLS mismatch caps, and five RBI returns.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "RBI liquidity norms & SLS", "arms": [
      ["Stock ratios & IBL", ["Core & temp assets up; volatile & illiquid down", "Temp assets ÷ volatile < 1.0 flashes red", "IBL cap: 200% NW (300% at ≥11.25% CRAR)"]],
      ["SLS maturity ladder", ["5%, 10%, 15%, 20% cumulative caps (30 days)", "Always divide cumulative gap by cumulative outflows", "Overseas: 10y, 70% long, 80% long+medium"]],
      ["Currencies & overseas", ["≥10% overseas currency gets its own tank", "Zero inter-currency netting allowed", "Stricter of host/home; subsidiaries self-reliant"]],
      ["Five SLS returns", ["A1, A2, A3: fortnightly within 7 days", "Part B (overseas): monthly within 15 days", "Part C (consolidated): quarterly within 21 days"]]]}}]},
  {"t": "Seven stock ratios: which way?", "at": 80, "b": [
    {"p": "Volatile liabilities can leave fast; temporary assets turn into cash fast; core deposits stay sticky."},
    {"head": ["Stock ratio", "Safer direction"], "row": [
      ["(Volatile liab − Temp assets) ÷ (Earning assets − Temp assets)", "Lower"],
      ["Core deposits ÷ Total assets (50% reference benchmark)", "Higher"],
      ["Illiquid assets (loans + mandatory SLR/CRR + fixed) ÷ Total assets", "Lower"],
      ["Illiquid assets ÷ Core deposits", "Lower"],
      ["Temporary assets ÷ Total assets (excess cash drags NIM)", "Higher"],
      ["Temporary assets ÷ Volatile liabilities (**< 1.0 flashes red**)", "Higher"],
      ["Volatile liabilities ÷ Total assets", "Lower"]]},
    {"trap": "“High illiquid-assets-to-total-assets means more liquidity.” No. Loans and mandatory reserves are hard to sell, so **lower is safer**."}]},
  {"t": "Stock ratio check and IBL cap", "at": 264, "b": [
    {"p": "A ₹1,000 cr bank with ₹600 cr core deposits, ₹250 cr volatile liabilities, and ₹200 cr temporary assets: Core/Total = **60%** (above 50% reference benchmark; Board sets own limit); Temp/Volatile = **0.80** (< 1.0 -> strained cover)."},
    {"head": ["Domestic fund-based IBL rule", "Limit / exclusion"], "row": [
      ["Normal cap (on prev 31 March Net Worth)", "**200%** of Net Worth"],
      ["Higher cap if CRAR ≥ 11.25%", "**300%** of Net Worth"],
      ["Excluded from IBL ceiling", "Collateralised **TREPS** (tri-party repo) and **NABARD / SIDBI** refinance"]]}]},
  {"t": "SLS maturity ladder & slotting", "at": 402, "b": [
    {"p": "Every bank prepares the **Structural Liquidity Statement (SLS)** internally **daily** for domestic rupee cash flows, netting inflows minus outflows and summing cumulative gaps across **11 buckets**: Day 1, 2–7d, 8–14d, 15–30d, 31d–2m, >2–3m, >3–6m, >6m–1y, >1–3y, >3–5y, >5y."},
    {"key": "Slotting rules: non-maturity items (CASA) follow **behavioural studies**; liquid securities enter only **after RBI haircuts**."},
    {"p": "Old RBI illustration (use only if given/asked): savings 10% volatile / 90% core; current 15% volatile / 85% core (volatile in 1–14d, core in 1–3y)."}]},
  {"t": "Four cumulative mismatch caps", "at": 510, "b": [
    {"rungs": [
      ["Next day (Day 1)", "5%", "Max cumulative negative mismatch ÷ cumulative outflows"],
      ["2 to 7 days", "10%", "Max cumulative negative mismatch ÷ cumulative outflows"],
      ["8 to 14 days", "15%", "Max cumulative negative mismatch ÷ cumulative outflows"],
      ["15 to 30 days", "20%", "Beyond 30 days: Board-approved internal limits"]]},
    {"p": "Overseas broad norms: no voluntary risk normally **> 10 years**; long-term funds (> 3y) cover **≥ 70%** of long-term assets; long + medium funds (6m+) cover **≥ 80%** of long + medium assets."},
    {"trap": "“Test a single bucket alone, add percentages, or divide by inflows.” Wrong! Add crore gaps and crore outflows cumulatively from Day 1, and divide by **cumulative outflows**."}]},
  {"t": "Currencies & overseas branches", "at": 754, "b": [
    {"p": "Currency-wise controls apply separately to every currency forming **≥ 10%** of consolidated overseas balance sheet. **Inter-currency netting is strictly forbidden** (FX markets can freeze in stress). Centralised pooling works only if host law allows unrestricted transfers."},
    {"sides": [
      ["Indian banks abroad", "Host or home (stricter)", "Follow whichever regulation is stricter. Branches lean on Head Office only in extreme stress; **subsidiaries stay self-reliant**."],
      ["Foreign branches in India", "Self-reliant", "Must stay self-reliant for Indian liquidity and build parent transfer lags into Contingency Funding Plans."]]}]},
  {"t": "Five SLS returns and MIS", "at": 848, "b": [
    {"head": ["SLS part", "Scope", "Cycle & due date"], "row": [
      ["Part A1", "Domestic currency (India)", "Fortnightly (15th & month-end), within **7 days**"],
      ["Part A2", "Foreign currency (India)", "Fortnightly, within **7 days**"],
      ["Part A3", "Combined Indian operations", "Fortnightly, within **7 days**"],
      ["Part B", "Overseas branch operations", "Monthly, within **15 days**"],
      ["Part C", "Consolidated bank operations", "Quarterly, within **21 days**"]]},
    {"p": "Daily SLS feeds ALCO and Board MIS. An independent internal review checks data integrity, validates behavioural studies, and escalates breaches."},
    {"trap": "“Part B overseas operations are filed fortnightly.” Wrong! Only A1–A3 are fortnightly (7 days); **Part B is monthly (15 days)**."}]},
  {"t": "One full case: 3-bucket SLS", "at": 1065, "b": [
    {"p": "Day 1: in ₹480 cr, out ₹500 cr. Days 2–7: in ₹840 cr, out ₹1,000 cr. Days 8–14: in ₹750 cr, out ₹900 cr."},
    {"steps": [
      ["Day 1", "Gap −₹20 cr ÷ ₹500 cr = **4%** (inside 5% cap)."],
      ["Days 2–7", "Standalone gap −₹160 cr. Cum gap −₹180 cr ÷ cum out ₹1,500 cr = **12%** (**breaches 10% cap**)."],
      ["Days 8–14", "Standalone gap −₹150 cr (16.67%). Cum gap −₹330 cr ÷ cum out ₹2,400 cr = **13.75%** (inside 15% cap)."]]},
    {"calc": {"t": "14-day cumulative mismatch percentage", "keys": ["330", "÷", "2400", "×", "100", "="], "a": "13.75%", "note": "RBI tests only cumulative ratio, never standalone bucket."}}]},
  {"t": "Your turn: six questions", "at": 1267, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A bank has ₹800 crore total assets and ₹360 crore core deposits. Find the ratio vs the 50% benchmark.",
      "Temporary assets are ₹270 crore and volatile liabilities ₹300 crore. Is cover strong or strained?",
      "Day 1 outflows ₹400 cr (gap −₹16 cr); Days 2–7 outflows ₹600 cr (gap −₹94 cr). Does it breach the 7-day cap?",
      "Net Worth ₹500 cr, CRAR 12%. Inter-bank borrowing ₹1,200 cr plus ₹200 cr collateralised TREPS. Within cap?",
      "Which bucket immediately follows 15 to 30 days on RBI’s 11-bucket maturity ladder?",
      "What are the minimum stress-test horizons for bank-specific vs general market or combined stress?"]}]},
  {"t": "The answers, with the reason", "at": 1267, "b": [
    {"ask": [
      "**45%, below 50% benchmark.** 360 ÷ 800 = 45%, showing heavier reliance on volatile funding.",
      "**0.90, strained.** Any temporary-assets-to-volatile-liabilities ratio below 1.0 flashes red.",
      "**Yes, 11% (breaches 10% cap by 1%).** Cum gap 16 + 94 = ₹110 cr ÷ cum out ₹1,000 cr = 11%.",
      "**Yes.** CRAR ≥ 11.25% gives 300% cap (₹1,500 cr); TREPS is excluded, leaving ₹1,200 cr inside.",
      "**31 days to 2 months.** It is the fifth bucket right after 15 to 30 days.",
      "**At least 5 business days (bank-specific) and at least 1 calendar month (general market or combined).**"]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1525, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Temp assets ÷ Volatile liabilities < 1.0?", "Strained cover (flashing red)"],
      ["Domestic IBL cap (normal vs ≥11.25% CRAR)?", "200% vs 300% of prev 31 March Net Worth"],
      ["Two borrowings outside the IBL cap?", "Collateralised TREPS and NABARD / SIDBI refinance"],
      ["Four short-term SLS cumulative caps?", "5% (Day 1), 10% (2–7d), 15% (8–14d), 20% (15–30d)"],
      ["Overseas broad structural norms?", "Max 10y exposure; ≥70% long; ≥80% long+medium"],
      ["Overseas currency-wise control threshold?", "≥10% of consolidated overseas balance sheet; zero netting"],
      ["Indian SLS parts A1, A2, A3 filing?", "Fortnightly (15th & month-end), within 7 days"],
      ["Overseas Part B & Consolidated Part C?", "Part B: monthly (15d); Part C: quarterly (21d)"],
      ["Minimum stress-test horizons?", "5 business days (bank); 1 calendar month (market/combined)"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
