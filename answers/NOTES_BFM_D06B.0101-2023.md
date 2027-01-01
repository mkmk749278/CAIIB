{"id": "D06b", "title": "Managing interest rate risk", "line": "Reshape gaps, hedge with swaps, follow governance, and know RBI rules.", "video": "", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Managing Interest Rate Risk", "arms": [
      ["Two levers", ["Reshape assets and liabilities", "Hedge off balance sheet", "5% HTM sale cap stays"]],
      ["Governance", ["Board sets limits, ALCO executes", "Dealers never measure own risk", "Audit Committee vets model auditor"]],
      ["Today’s RBI rules", ["11 buckets, 200 bps shock", "Deposits: 3+ yrs data, Q1", "Outlier: MVE fall > 20%"]],
      ["Coming IRRBB", ["19 buckets, no start date yet", "6 EVE shocks, INR 250 bps", "Outlier: EVE > 15% Tier 1"]]]}}]},
  {"t": "Why a zero gap is impossible", "at": 0, "b": [
    {"p": "Recap: **Duration Gap (DG)** = **MDA − (RSL ÷ RSA) × MDL**. With RSA ₹5,000 cr (3 yrs) and RSL ₹4,000 cr (1 yr), DG = 2.2 yrs; a +1% shock cuts equity by **₹110 crore**."},
    {"p": "South Bank’s 1.85-year DG meant a +200 bps shock cut **37%** off net worth. Yet you cannot kill both rate risks at once: all long fixed bonds keep earnings steady while value swings; all overnight funds keep value steady while earnings jump. Banks choose risk inside Board limits."}]},
  {"t": "Lever 1: Reshape balance sheet", "at": 94, "b": [
    {"p": "Change the tenor or mix of new loans, deposits, and investments. A liability-sensitive bank expecting rates to rise should **shorten assets or make loans floating**, and **lengthen fixed liabilities**."},
    {"p": "Sales out of **HTM** (Held to Maturity) are capped at **5% of opening carrying value** per year without RBI approval. Keep bonds meant for rate management in **AFS** (Available for Sale); reclassifying needs Board and RBI approval."},
    {"trap": "“Lengthen fixed loans, buy long fixed bonds, or shorten deposits when rates are rising.” Wrong. Those widen liability sensitivity; they help an asset-sensitive bank when rates are expected to fall."}]},
  {"t": "Lever 2: Hedge off the sheet", "at": 210, "b": [
    {"p": "RBI derivatives directions in force from **March 2026** allow hedging the whole balance sheet, a portfolio, or a single item. Tools: **IRS** (interest rate swaps), **FRAs** (forward rate agreements), **IRFs** (interest rate futures), **caps** (ceiling), **floors** (floor), **collars** (band), and **swaptions** (option to enter a swap)."},
    {"head": ["Bank position & view", "Swap action"], "row": [
      ["Liability-sensitive, rates expected UP", "Pay fixed, receive floating"],
      ["Positive gap, rates expected DOWN", "Receive fixed, pay floating"]]},
    {"key": "Swapping an HTM bond does not spoil its HTM label; it is a separate deal."}]},
  {"t": "Styles and deleted PV01 cap", "at": 290, "b": [
    {"sides": [
      ["Defensive", "Keep gap near zero", "Aims for steady NII rather than betting on rate direction."],
      ["Aggressive", "Take a rate view", "Widen positive gap if rates look set to rise; widen negative gap if rates look set to fall."]]},
    {"trap": "“PV01 (rupee value change per 1 bps) of rupee derivatives is capped at 0.25% of net worth.” Wrong. RBI **deleted** that cap on **19 October 2026** (the 5% HTM sale cap stays)."}]},
  {"t": "The four-step governance rule", "at": 358, "b": [
    {"head": ["Level", "Role"], "row": [
      ["Board", "Owns strategy, policies, risk appetite, EaR & MVE limits (with RMC)"],
      ["RMC of Board", "Reviews each risk and how risks interact"],
      ["ALCO (CEO/ED)", "Executes strategy; gives prior approval to DG yields, buckets, studies"],
      ["ALM Support Group", "Analyses, simulates, and reports to ALCO"]]},
    {"p": "Dealers taking positions **must not** measure or report their own risk. An independent risk-control unit reports straight to senior management and the Board. Review policies at least yearly; the **Audit Committee of the Board** vets the model auditor."}]},
  {"t": "RBI rules in force today", "at": 484, "b": [
    {"p": "**IRRBB** (Interest Rate Risk in the Banking Book) is rate risk to capital and earnings outside the trading book. Its three main kinds are **gap risk**, **basis risk**, and **option risk**."},
    {"p": "Under Chapter 7 of **ALM Directions 2025**, banks run repricing gap and duration gap across **11 time buckets** on the whole balance sheet. Non-maturity deposits (like savings) use **at least 3 years** of data, revised **yearly in Q1**."},
    {"key": "Outlier bank today: a 200 bps shock cuts Market Value of Equity (MVE) by more than 20%."}]},
  {"t": "Coming Basel-style IRRBB", "at": 540, "b": [
    {"p": "Issued in **February 2023** under Forthcoming Instructions, with **no start date notified yet** (banks already report quarterly change in EVE and NII). It moves to **19 time buckets**."},
    {"p": "Tests **6 shocks for EVE** (parallel up/down, steeper, flatter, short up, short down) and **2 parallel shocks for NII**. INR shock sizes: **250 bps parallel**, **300 bps short**, **200 bps long**."},
    {"sides": [
      ["EVE (Economic Value)", "Run-off balance sheet", "Positions mature with no replacement; own equity excluded."],
      ["NII (Earnings)", "Constant balance sheet", "Maturing items replaced like-for-like over rolling 12 months."]]}]},
  {"t": "Deposits and coming outlier", "at": 615, "b": [
    {"p": "Under coming IRRBB, split non-maturity deposits into **core** and **non-core** (overnight) using **10 years** of data. Core caps:"},
    {"head": ["Deposit type", "Max core %", "Max maturity"], "row": [
      ["Retail transactional (e.g. salary)", "90%", "5 years"],
      ["Retail non-transactional (idle)", "70%", "4.5 years"],
      ["Wholesale", "50%", "4 years"]]},
    {"p": "Coming outlier line: EVE falls **more than 15% of Tier 1 capital** under any of the 6 shocks. It sits in **Pillar 2** (supervisor may ask for more capital or tighter controls); **Pillar 3** adds yearly disclosures."}]},
  {"t": "One full case: Godavari Bank", "at": 682, "b": [
    {"p": "RSA ₹8,000 cr (duration 3.20), RSL ₹6,000 cr (duration 2.00), equity ₹1,200 cr, shock +200 bps."},
    {"steps": [
      ["Duration Gap", "3.20 − (6,000 ÷ 8,000) × 2.00 = 3.20 − 1.50 = **1.70 years**."],
      ["Equity fall", "1.70 × 8,000 × 2% = **₹272 cr**; 272 ÷ 1,200 × 100 = **22.67%** (>20%: **outlier**)."],
      ["After pay-fixed swap", "DG drops to 1.20 -> 1.20 × 8,000 × 2% = ₹192 cr -> **16%** (safe)."]]},
    {"calc": {"t": "Godavari Bank % equity fall", "keys": ["272", "÷", "1200", "×", "100", "="], "a": "22.67%"}},
    {"trap": "“Divide ₹272 crore by ₹8,000 crore assets, or key 200 bps as 20%.” Wrong. Always divide by equity, and 200 bps is 2% (0.02)."}]},
  {"t": "Your turn: six questions", "at": 789, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "To cut liability sensitivity before rates rise, which step is wrong: shorten loans, lengthen fixed deposits, or replace 2-year fixed loans with 7-year fixed loans?",
      "Who sets risk appetite and limits, and who vets the independent model auditor?",
      "An HTM book opened at ₹18,000 crore and closed at ₹20,000 crore. Find the max yearly sale without RBI approval.",
      "True or false: swapping an HTM bond breaks its HTM label, and rupee derivative PV01 is capped at 0.25% of net worth.",
      "Under coming IRRBB rules, what are the INR parallel shock size and the outlier trigger?",
      "DG is 1.5, RSA ₹6,000 crore, equity ₹600 crore, shock +200 bps. Find the equity loss and check if it is an outlier today."]}]},
  {"t": "The answers, with the reason", "at": 789, "b": [
    {"ask": [
      "**Replace 2-year with 7-year fixed loans.** That lengthens fixed assets and widens liability sensitivity.",
      "**Board (with RMC) sets limits; Audit Committee of the Board vets the model auditor.** ALCO only executes.",
      "**₹900 crore.** 5% of opening carrying value (18,000 × 0.05 = 900); closing value is a distractor.",
      "**Both false.** Swapping keeps the HTM label; RBI deleted the 0.25% PV01 cap on 19 October 2026.",
      "**250 bps parallel; EVE fall > 15% of Tier 1 capital** under any of the 6 shocks.",
      "**₹180 crore (30%), outlier.** 1.5 × 6,000 × 2% = ₹180 cr; 180 ÷ 600 × 100 = 30% (>20%)."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 960, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["HTM yearly sale cap without RBI?", "5% of opening carrying value"],
      ["Liability-sensitive, rates going up: swap?", "Pay fixed, receive floating"],
      ["0.25% net worth PV01 cap status?", "Deleted on 19 October 2026"],
      ["Who approves DG yields and buckets?", "ALCO (prior approval)"],
      ["Who must never measure own risk?", "Dealers who take the positions"],
      ["Time buckets: today vs coming IRRBB?", "11 today vs 19 under coming IRRBB"],
      ["INR shocks under coming IRRBB?", "250 bps parallel, 300 short, 200 long"],
      ["Balance sheet: EVE vs NII?", "EVE: run-off (no equity); NII: constant"],
      ["Outlier: today vs coming IRRBB?", ">20% MVE (200 bps) vs >15% Tier 1 (6 shocks)"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None