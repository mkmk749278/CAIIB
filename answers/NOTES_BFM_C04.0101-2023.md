{"id": "C04", "title": "CRR, SLR, NDTL, penalties & monetary policy", "line": "Strip NDTL cleanly, compute CRR/SLR shortfalls, and know MPC policy rules.", "video": "njkmbEsdgZ0", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "CRR, SLR & monetary policy", "arms": [
      ["NDTL base", ["Liabilities to others + net inter-bank (≥0)", "Strip own funds, DFI refinance, pending claims", "Deduct lower of Eligible Credit or LT Bonds"]],
      ["CRR (3% of NDTL)", ["RBI Act Sec 42(1); 0% interest, no floor/cap", "90% daily floor; 1–15 & 16–end fortnights", "Single Form A on CIMS within 5 days"]],
      ["SLR (18%) & penalties", ["BR Act Sec 24; 40% ceiling, no floor", "Branch cash, SDF, excess CRR, gold, G-secs", "Shortfall: Bank Rate +3% Day 1, +5% Day 2+"]],
      ["MPC & money supply", ["4% CPI ±2% (to Mar 2031); 6-member MPC", "Repo 6%, SDF 5.75%, MSF/Bank Rate 6.25%", "Money multiplier = M3 ÷ M0"]]]}}]},
  {"t": "NDTL: what stays in", "at": 105, "b": [
    {"p": "Under **RBI Act Sec 42**, **Net Demand and Time Liabilities (NDTL)** = Liabilities to others + Net inter-bank liabilities. Demand includes current accounts, overdue FDs, unpaid drafts, credit balances in CC. Time includes FDs, RDs, cash certificates, staff security, bullion deposits."},
    {"p": "**Savings split**: on **31 March & 30 September**, average monthly minimum = time; excess = demand. **ODTL** includes accrued deposit interest, bills payable, unpaid dividends, Tier 2 debt, derivative cash collateral. Foreign borrowings cannot net against foreign lending."},
    {"key": "Excess inter-bank assets stop at **zero** (never cut public deposits). Net domestic inter-bank is **CRR-exempt only**; positive balances still count for **SLR**."}]},
  {"t": "NDTL: 13 exclusions & exempt", "at": 214, "b": [
    {"head": ["Category", "Excluded / exempt items"], "row": [
      ["Own funds & refinance", "Capital, reserves, Tier 1 debt, profit, **RBI & DFI refinance** (NABARD, SIDBI, NHB, EXIM, NaBFID)"],
      ["Claims & tax", "Net tax provision, pending DICGC/ECGC/NCGTC claims, Court Receiver, ad-hoc insurance"],
      ["Special items", "Rural godown / 0% govt subsidies, BAF, rediscounted bills, advance fees, paper MTM gains"],
      ["Exempt liabilities", "ACU dollars & OBU = **CRR exempt**; GIFT City **IBU** & **G-sec repo** = exempt from **both**"],
      ["7-yr infra/housing bonds", "Deduct **lower of Eligible Credit or Long-Term Bonds** (NRE/FCNR-B break ended 31 Aug 2026)"]]},
    {"trap": "“Corporate-bond repo is exempt, or IBU is CRR-exempt only.” Wrong! Only **G-sec repo** is exempt; **IBU** is exempt from **both CRR and SLR**."}]},
  {"t": "CRR: 3%, fortnight & 90% floor", "at": 455, "b": [
    {"p": "**CRR** (RBI Act Sec 42(1)): no statutory floor/ceiling since June 2006; **0% interest**; **3% of NDTL** (completed 29 Nov 2025, not old 4%)."},
    {"p": "**New fortnight** (from 15 Dec 2025): **1st–15th** and **16th–month-end** (replacing alternate Fridays). Base = NDTL on the **last day of the second preceding fortnight** (e.g. 16–31 Dec uses 30 Nov)."},
    {"key": "Daily minimum: **90%** every day (returned 1 Dec 2026 after brief 99% Oct–Nov window) + **100%** fortnight average. Single electronic **Form A** on **CIMS within 5 days**."}]},
  {"t": "CRR shortfall penal interest", "at": 586, "b": [
    {"p": "Day 1 short: **Bank Rate + 3%** (9.25% at 6.25% Bank Rate). Day 2+ consecutive: **Bank Rate + 5%** (11.25%). Next-fortnight default brings Sec 42(3A) fines & deposit ban."},
    {"p": "NDTL ₹40,000 cr -> CRR ₹1,200 cr -> 90% floor ₹1,080 cr. Balance ₹1,040 cr -> **₹40 cr shortfall**:"},
    {"calc": {"t": "Day 1 penal interest at 9.25%", "keys": ["400000000", "×", "9.25", "%", "÷", "365", "="], "a": "₹1,01,369.86"}},
    {"calc": {"t": "Day 2 penal interest at 11.25%", "keys": ["400000000", "×", "11.25", "%", "÷", "365", "="], "a": "₹1,23,287.67"}},
    {"trap": "Using repo rate (6%) instead of Bank Rate (6.25%), or measuring daily shortfall from 100% instead of the 90% floor, is wrong."}]},
  {"t": "SLR: 18%, assets & Form VIII", "at": 734, "b": [
    {"p": "**SLR** (BR Act Sec 24): **18% of NDTL daily**; **40% ceiling**, no floor (25% floor ended Jan 2007). Monthly **Form VIII** on CIMS **before 20th** of next month (same penalties + licence risk)."},
    {"head": ["Eligible SLR assets", "Excluded from SLR"], "row": [
      ["Branch cash, **SDF**, **excess CRR**", "**Mandatory CRR** balance"],
      ["Gold (at or below market price)", "Securities pledged for market borrowing"],
      ["Unencumbered GoI G-secs, T-Bills, CMBs, SDLs (+ MSF carve-out ≤ 2% NDTL)", "Development-bank bonds (not auto-eligible)"]]},
    {"trap": "“Branch vault cash and SDF count for CRR, or mandatory CRR counts for SLR.” Wrong! CRR is **RBI balances only**; branch cash, SDF, and **excess CRR** count for **SLR only**."}]},
  {"t": "MPC, rates & money multiplier", "at": 909, "b": [
    {"p": "Inflation target (RBI Act Sec 45ZA): **4% CPI ± 2%** (retained through **31 Mar 2031**); breach (>6% or <2%) for **3 consecutive quarters** requires report to Govt."},
    {"p": "**MPC** (Sec 45ZB): 6 members (3 RBI, 3 external), **≥ 4 meetings/year**, quorum **4**, **Governor casting vote**; minutes on **14th day** (Sec 45ZL). Dec 2026 rates: **Repo 6.00%**, **SDF 5.75%**, **MSF & Bank Rate 6.25%** (calibrated tightening)."},
    {"key": "**M1** (narrow: cash + demand), **M2** (+ post office), **M3** (Broad, least liquid: + time). **Multiplier = M3 ÷ M0**. Raising CRR cuts liquidity & profit; cutting SLR frees credit."}]},
  {"t": "One full case: Deccan Bank", "at": 1258, "b": [
    {"p": "Fortnight **1–15 Jan 2027** (uses **15 Dec 2026** NDTL). Raw liabilities ₹63,000 cr include ₹3,500 cr capital, ₹1,500 cr SIDBI, ₹4,000 cr infra bonds vs ₹3,000 cr eligible loans; excess inter-bank ₹500 cr."},
    {"steps": [
      ["Adjusted NDTL", "63,000 − 3,500 − 1,500 − 3,000 (lower) = **₹55,000 cr** (net inter-bank = 0)."],
      ["Reserves", "CRR (3%) = ₹1,650 cr; 90% floor = **₹1,485 cr**; SLR (18%) = ₹9,900 cr."],
      ["Short days", "Day 3 ₹1,460 cr (short **₹25 cr**); Day 4 ₹1,435 cr (short **₹50 cr**)."],
      ["Penalties", "Day 3 (9.25%): **₹63,356.16** + Day 4 (11.25%): **₹1,54,109.59** = **₹2,17,465.75**."]]}]},
  {"t": "Your turn: six questions", "at": 1525, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Adjusted NDTL is ₹80,000 cr, CRR 3%, repo 6%, RBI balance ₹2,100 cr. Find shortfall below the 90% floor.",
      "A question prints Bank Rate as 6.75%. What penal rates apply on the first and second short days?",
      "Which date’s NDTL governs the fortnight from 16 to 31 January 2027?",
      "A bank has ₹200 cr surplus SLR earning 6.80% instead of 9.80% in loans. Find annual opportunity cost.",
      "If M0 is ₹50 lakh crore and M3 is ₹275 lakh crore, what is the money multiplier?",
      "On ₹50,000 crore NDTL, find required CRR (3%), 90% daily floor, and required SLR (18%)."]}]},
  {"t": "The answers, with the reason", "at": 1525, "b": [
    {"ask": [
      "**₹60 crore.** Required CRR ₹2,400 cr; 90% floor ₹2,160 cr; 2,160 − 2,100 = ₹60 cr (ignore repo).",
      "**9.75% (Day 1) and 11.75% (Day 2).** Bank Rate + 3% on Day 1, Bank Rate + 5% on Day 2.",
      "**31 December 2026.** Last day of the second preceding fortnight.",
      "**₹6 crore.** (9.80% − 6.80% = 3%) × ₹200 crore = ₹6 crore per year.",
      "**5.50.** Money multiplier = M3 ÷ M0 = 275 ÷ 50 = 5.50.",
      "**CRR ₹1,500 cr; 90% floor ₹1,350 cr; SLR ₹9,000 cr.** (50,000 × 3%, × 90%, and × 18%)."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1700, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["CRR & SLR legal sections?", "CRR: RBI Act Sec 42(1); SLR: BR Act Sec 24"],
      ["Current CRR, daily floor, SLR?", "CRR 3%, 90% daily floor (100% avg), SLR 18%"],
      ["New fortnight calendar (Dec 2025)?", "1st–15th and 16th–month-end; 2nd preceding fortnight"],
      ["Form A & Form VIII deadlines (CIMS)?", "Form A: within 5 days; Form VIII: before 20th"],
      ["Shortfall penal rates (Day 1 / Day 2)?", "Bank Rate + 3% (9.25%), then Bank Rate + 5% (11.25%)"],
      ["7-year infra bond NDTL deduction?", "Lower of Eligible Credit or Long-Term Bonds"],
      ["Where do branch cash & SDF count?", "SLR only, never CRR"],
      ["MPC quorum, tie-breaker, minutes?", "Quorum 4, Governor casting vote, minutes on 14th day"],
      ["CPI target & breach trigger?", "4% ± 2% (to Mar 2031); breach for 3 straight quarters"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
