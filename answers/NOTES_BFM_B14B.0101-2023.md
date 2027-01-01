{"id": "B14b", "title": "NSFR, monitoring tools and BLR returns", "line": "Calculate NSFR from ASF and RSF, and master the seven BLR returns.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "NSFR & monitoring tools", "arms": [
      ["NSFR basics & scope", ["One-year horizon; minimum floor 100%", "Effective in India: 1 October 2021", "SCBs & foreign branches; excludes PB, RRB, LAB"]],
      ["ASF (numerator)", ["Steps: 100%, 95%, 90%, 50%, 0%", "National development banks <1y always 50%", "Regular bank/FI funding <6m gets 0%"]],
      ["RSF (denominator)", ["0% cash & all CRR; 5% Level 1", "65% low-RW home; 85% corporate & gold", "100% NPA & ≥1y FI loans; 5%/3% off-B/S"]],
      ["7 BLR returns (CIMS)", ["BLR-3 & BLR-7: quarterly within 21 days", "Other five BLRs: monthly within 15 days", "BLR-2 flags >1%; BLR-4 flags ≥5% currency"]]]}}]},
  {"t": "NSFR goal, floor and date", "at": 76, "b": [
    {"key": "**NSFR = Available Stable Funding (ASF) ÷ Required Stable Funding (RSF) ≥ 100%** over a **1-year horizon**."},
    {"p": "NSFR maintains a stable funding profile and **reduces** over-reliance on short-term wholesale borrowing. Effective in India: **1 October 2021** (Basel target 2018; COVID-19 pushed Apr 2020 and Apr 2021)."},
    {"p": "Applies to Scheduled Commercial Banks (**excluding Payments Banks, RRBs, Local Area Banks**) at solo & consolidated levels, plus **foreign bank branches in India**."},
    {"trap": "“NSFR is a percentage of NDTL, or started on 1 April 2021.” Wrong! It is **ASF ÷ RSF** (never NDTL), effective **1 October 2021**."}]},
  {"t": "Available Stable Funding (ASF)", "at": 165, "b": [
    {"head": ["ASF %", "Capital and liabilities"], "row": [
      ["100%", "Regulatory capital (excl. Tier 2 < 1y); all liabilities with residual maturity ≥ 1y"],
      ["95%", "Stable retail and Small Business Customer (SBC) deposits (< 1y)"],
      ["90%", "Less stable retail and SBC deposits (< 1y)"],
      ["50%", "Non-financial corporates (< 1y), operational deposits (clearing/custody/cash), sovereign/PSU (< 1y), other wholesale 6m to < 1y"],
      ["0%", "Funding < 6m from banks, FIs, or RBI; net derivative liabilities"]]},
    {"key": "RBI carve-out: Refinance < 1y (even < 6m) from **NABARD, SIDBI, NHB, EXIM Bank, NaBFID** always earns **50% ASF**."},
    {"trap": "“4-month inter-bank gets 50%, or 5-month NABARD gets 0%.” Reversed! Regular bank/FI < 6m gets **0%**; national development banks < 1y get **50%**."}]},
  {"t": "RSF: liquid half to loans", "at": 348, "b": [
    {"p": "RSF depends on **liquidity characteristics and residual maturity** of on- and off-balance-sheet items (never regulatory capital alone)."},
    {"head": ["RSF %", "On-balance-sheet assets"], "row": [
      ["0%", "Cash, **total CRR (mandatory + excess)**, RBI claims < 6m (e.g. overnight SDF)"],
      ["5%", "Unencumbered Level 1 bonds"],
      ["10% / 15%", "10%: FI loans < 6m secured by Level 1; 15%: Level 2A & other FI loans < 6m"],
      ["50%", "Level 2B, FI loans 6m to < 1y, performing non-HQLA loans < 1y"],
      ["65%", "Unencumbered loans ≥ 1y with risk weight ≤ 35% (qualifying home loans)"],
      ["85%", "Performing loans ≥ 1y with RW > 35% (corporate/retail), gold, non-HQLA ≥ 1y, CCP initial margin"],
      ["100%", "NPAs, fixed assets, encumbered ≥ 1y, restructured (extra prov/RW), **loans ≥ 1y to FIs**"]]},
    {"p": "Short encumbrance: < 6m treated as free; 6m to < 1y gets **≥ 50% RSF**."}]},
  {"t": "Off-balance-sheet & quick sum", "at": 524, "b": [
    {"p": "Off-balance-sheet RSF: **5%** for irrevocable, conditionally revocable, AND **unconditionally cancellable** credit/liquidity lines; **3%** for trade-finance guarantees and LCs."},
    {"p": "Quick sum: ASF = 200 (100%) + 500 (95% = 475) + 300 (50% = 150) + 100 (0%) = **₹825 cr**. RSF = 100 cash (0%) + 200 L1 (5% = 10) + 600 mortgages (65% = 390) + 200 fixed (100%) + 200 credit lines (5% = 10) = **₹610 cr**."},
    {"calc": {"t": "NSFR percentage", "keys": ["825", "÷", "610", "×", "100", "="], "a": "135.25%", "note": "Safely above the 100% floor."}},
    {"trap": "“A ≥1y NBFC/bank loan takes 85% RSF, or cancellable lines take 0%.” Wrong! FI loans ≥ 1y take **100%**; cancellable credit lines take **5%**."}]},
  {"t": "One full case: Coastal Bank", "at": 700, "b": [
    {"steps": [
      ["Base ASF", "₹450 cr cap (100%) + ₹1,200 cr less stable retail (90% = 1,080) + ₹300 cr 9m SIDBI (50% = 150) + ₹250 cr 3m inter-bank (0%) = **₹1,680 cr**."],
      ["Base RSF", "₹180 cr total CRR (0%) + ₹400 cr L1 (5% = 20) + ₹1,000 cr 2y corp (85% = 850) + ₹500 cr 18m NBFC (100% = 500) + ₹300 cr trade LCs (3% = 9) = **₹1,379 cr**."],
      ["Base NSFR", "1,680 ÷ 1,379 × 100 = **121.83%** (compliant)."],
      ["Stress twist", "Swap ₹400 cr less stable retail (90%) for 3m inter-bank (0%): loses ₹360 cr ASF -> new ASF **₹1,320 cr**."]]},
    {"calc": {"t": "Stressed NSFR after deposit swap", "keys": ["1320", "÷", "1379", "×", "100", "="], "a": "95.72%", "note": "Breaches 100% floor (₹59 crore shortfall)."}}]},
  {"t": "Five tools and seven BLRs", "at": 963, "b": [
    {"p": "Five monitoring tools: (1) Contractual maturity mismatch (SLS), (2) Funding concentration **> 1%** of total liabilities (BLR-2), (3) Available unencumbered assets after haircuts (BLR-3), (4) LCR by significant currency **≥ 5%** of total liabilities (BLR-4), (5) Market signals — share price, bond/CD rates, breaches (BLR-5)."},
    {"head": ["Filing cycle (CIMS portal)", "Basel III Liquidity Returns"], "row": [
      ["Monthly (within 15 days)", "BLR-1 (LCR), BLR-2 (concentration > 1%), BLR-4 (currency LCR ≥ 5%), BLR-5 (market), BLR-6 (intraday RTGS/CCIL)"],
      ["Quarterly (within 21 days)", "**BLR-3** (unencumbered assets) and **BLR-7** (NSFR)"]]},
    {"p": "Public disclosure: 4-quarter LCR in annual accounts; NSFR with results or website link."}]},
  {"t": "Two pairs exams love to mix", "at": 1205, "b": [
    {"sides": [
      ["CRR in LCR vs NSFR", "Excess vs Total CRR", "30-day **LCR** counts **excess CRR only**; 1-year **NSFR** gives **0% RSF to total CRR** (mandatory + excess)."],
      ["Significant currency", "10% vs 5%", "Overseas **SLS** tracks **≥ 10%** of overseas balance sheet; **BLR-4** tracks **≥ 5%** of total liabilities."]]},
    {"trap": "“BLR-3 is monthly, or BLR-4 uses 10%.” Wrong! The quarterly pair is **3 and 7** (21 days), and BLR-4 uses **5%** of total liabilities."}]},
  {"t": "Your turn: six questions", "at": 1312, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A bank borrows ₹240 crore from NHB for 7 months. What ASF factor and ASF amount apply?",
      "A bank has ₹600 cr stable retail deposits, ₹140 cr 10-month corporate funding, and ₹700 cr RSF. Find NSFR to 2 decimals.",
      "What RSF factor applies to gold held by a bank, and to a 2-year performing retail loan at 75% risk weight?",
      "A bank reports ASF ₹920 crore and RSF ₹800 crore. Find NSFR and compliance status.",
      "Which BLR return tracks intraday liquidity through RTGS and CCIL, and how often is it filed?",
      "What single-counterparty threshold triggers funding concentration reporting in BLR-2?"]}]},
  {"t": "The answers, with the reason", "at": 1312, "b": [
    {"ask": [
      "**50% ASF; ₹120 crore.** Refinance < 1y from national development banks like NHB always gets 50% (240 × 50%).",
      "**91.43%, non-compliant.** ASF = (600 × 95% = 570) + (140 × 50% = 70) = ₹640 cr; 640 ÷ 700 × 100 = 91.43%.",
      "**85% for both.** Gold and performing loans ≥ 1y with risk weight > 35% both take 85% RSF.",
      "**115.00%, compliant.** 920 ÷ 800 × 100 = 115.00%, safely above the 100% floor.",
      "**BLR-6, monthly within 15 days** via RBI’s CIMS portal.",
      "**Exceeding 1% of total liabilities** (single counterparty, instrument, or currency)."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1574, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["NSFR formula, horizon, floor?", "ASF ÷ RSF ≥ 100% over 1 year"],
      ["NSFR effective date in India?", "1 October 2021 (excludes PB, RRB, LAB)"],
      ["ASF for NABARD/SIDBI/NHB < 1y?", "50% even below 6 months (regular FI < 6m is 0%)"],
      ["RSF for mandatory + excess CRR?", "0% for total CRR (unlike LCR)"],
      ["RSF for ≥1y corporate vs FI loan?", "85% corporate (RW > 35%); 100% financial institution"],
      ["Off-B/S RSF: credit lines vs trade LC?", "5% credit lines (even cancellable); 3% trade LCs"],
      ["Which two BLRs are quarterly (21d)?", "BLR-3 (unencumbered assets) and BLR-7 (NSFR)"],
      ["BLR-2 vs BLR-4 thresholds?", "BLR-2: >1% funding; BLR-4: ≥5% significant currency"],
      ["April 2026 LCR digital retail run-off?", "7.5% / 12.5%; non-financial 40%; L2 cap 40%, L2B 15%"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
