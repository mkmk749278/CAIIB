{"id": "C07b", "title": "HTM, AFS, HFT: the investment buckets", "line": "Sort investments into buckets, track P&L hits, and check HTM limits.", "video": "", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Bank investment buckets", "arms": [
      ["Buckets & SPPI", ["HTM, AFS, FVTPL (with HFT)", "SPPI test: principal + interest only", "Subsidiaries/JVs sit outside buckets"]],
      ["Valuation & P&L", ["HTM at cost; AFS to AFS Reserve", "FVTPL quarterly, HFT daily to P&L", "No April shift without Board + RBI"]],
      ["HTM 5% rule", ["No cap on holding (25% gone)", "5% opening value sale cap", "7 excluded sales; repo not a sale"]],
      ["Risk, IFR & NPI", ["Trading book = HFT alone", "Commercial banks dropped IFR May 2026", "NPI >90d; unlisted non-SLR <=10%"]]]}}]},
  {"t": "Three buckets and SPPI test", "at": 76, "b": [
    {"p": "In force from April 2024 (now **Investment Portfolio Directions, 2025**). Securities are held electronically only (demat or RBI SGL), never on paper. The bucket is chosen on purchase day:"},
    {"head": ["Bucket", "Bank’s plan", "SPPI test?"], "row": [
      ["HTM (Held to Maturity)", "Keep till maturity, collect interest", "Must pass SPPI"],
      ["AFS (Available for Sale)", "Collect interest, ready to sell", "Must pass SPPI (equity exception)"],
      ["FVTPL (Fair Value Through P&L)", "Everything else (most shares, MFs); holds **HFT** (Held for Trading) drawer", "No SPPI needed"]]},
    {"p": "**SPPI** (Solely Payments of Principal and Interest): ordinary bonds pass; shares and convertible bonds fail. **Subsidiaries, joint ventures, and associates** sit outside all three buckets."}]},
  {"t": "Valuation and where changes go", "at": 228, "b": [
    {"head": ["Bucket", "Checked", "Where price change goes"], "row": [
      ["HTM", "At cost", "Market changes not booked"],
      ["AFS", "At least quarterly", "**AFS Reserve** (counts in CET1; unrealised gains never paid as dividend). Bond sale gain -> P&L"],
      ["FVTPL", "At least quarterly", "Straight to Profit and Loss"],
      ["HFT (in FVTPL)", "**Every day**", "Straight to Profit and Loss immediately"]]},
    {"p": "Exception: non-traded **shares** may be irrevocably placed in **AFS** on purchase day; when sold, their gain or loss moves to **Capital Reserve**, never P&L."}]},
  {"t": "HTM 5% sale limit & exclusions", "at": 245, "b": [
    {"p": "There is **no cap on holding** in HTM (the old 25% cap ended April 2024). A bank may sell at most **5% of opening HTM carrying value** in a year without RBI approval."},
    {"calc": {"t": "Opening HTM ₹12,000 crore × 5%", "keys": ["12000", "×", "0.05", "="], "a": "₹600 crore"}},
    {"p": "**7 excluded sales** do not count: 4 official (RBI market purchases, Central Govt buybacks/switches, State Govt buybacks/switches, RBI-permitted sales) + 3 issuer/stress (issuer call/buyback, corporate bond sold after downgrade/default, stressed-loan resolution). A **repo** is not a sale; selling for cash **counts**."},
    {"p": "HTM sale profit enters P&L -> tax -> Statutory Reserve -> remainder locked in **Capital Reserve** (not for dividends)."}]},
  {"t": "Reclassification: no April shift", "at": 507, "b": [
    {"p": "Can a bank move falling bonds into HTM every April to hide losses from profit? **No.**"},
    {"steps": [
      ["Approvals", "Needs **both Board approval and RBI’s prior approval**."],
      ["When allowed", "Only rarely, when the bank’s business model truly changes."],
      ["Timing", "Applies **prospectively** from day 1 of the next reporting period, never backwards."]]},
    {"trap": "“Board approval alone lets a bank shift falling bonds into HTM each April.” Wrong. Both Board and RBI prior approval are mandatory, and only prospectively."}]},
  {"t": "Trading book & market risk", "at": 549, "b": [
    {"p": "Since April 2024, the **trading book** is the **HFT drawer alone** (old rule was HFT + AFS). Capital for market risk covers **specific risk** (issuer trouble) and **general market risk** (market-wide move)."},
    {"p": "India uses the **Standardised Duration Method** (15 maturity bands in 3 zones; not Maturity Method). Offsetting long and short bonds in one band still carries **5% vertical disallowance** (more across bands). New Market Risk Directions start 1 April 2027 and keep this method."},
    {"key": "For forex and gold, market-risk capital covers open positions of the **whole bank** (dealing room + branches)."},
    {"trap": "“The trading book is HFT plus AFS, and India uses the Maturity Method.” Wrong. Trading book is HFT alone, and India uses the Standardised Duration Method."}]},
  {"t": "InvITs, REITs, and IFR update", "at": 621, "b": [
    {"p": "**InvITs & REITs** (Infrastructure / Real Estate Investment Trusts) sit in **FVTPL**. Since **22 Sept 2026**: quoted units take exchange price; unquoted take declared **NAV** (Net Asset Value); if no NAV or barely traded, carry at **₹1 per unit**."},
    {"sides": [
      ["Dropped IFR (18 May 2026)", "Commercial & Local Area Banks", "Stopped keeping **IFR** (Investment Fluctuation Reserve); existing balance moved directly to other reserves without touching P&L."],
      ["Still keep IFR", "Smaller banks", "Small Finance Banks, Payments Banks, co-operative banks, and Regional Rural Banks."]]},
    {"trap": "“Commercial banks must still build IFR out of profits.” Wrong. That ended on 18 May 2026."}]},
  {"t": "NPIs and unlisted non-SLR cap", "at": 800, "b": [
    {"p": "A bond with interest or principal unpaid **over 90 days** is a **Non-Performing Investment (NPI)**. An NPI stands apart: its fall cannot be set off against another bond’s gain."},
    {"p": "**Cross-default**: if a company’s loan turns NPA, its bonds become NPI (and a bad bond makes the loan NPA). **One exception**: if only the company’s **preference shares** go bad, other loans and bonds may stay good."},
    {"key": "Unlisted non-SLR bonds may be at most **10%** of non-SLR investments (counted on last 31 March)."}]},
  {"t": "One full case, step by step", "at": 864, "b": [
    {"p": "South Bank opening HTM: **₹15,000 crore** (total book ₹50,000 cr = distractor). Sales: ₹450 cr to RBI, ₹300 cr downgraded corporate bond, ₹520 cr G-secs for cash; ₹400 cr HTM repo."},
    {"steps": [
      ["HTM room left", "5% of ₹15,000 cr = ₹750 cr. RBI & downgrade excluded; repo not a sale. 750 − 520 = **₹230 crore** left."],
      ["Quarter-end P&L hit", "Falls: HTM ₹25 cr (unbooked), AFS ₹18 cr (AFS Reserve), FVTPL MFs ₹7 cr + HFT ₹12 cr = **₹19 crore** hits P&L."],
      ["Forex capital at 9%", "Whole bank: ₹120 cr dealing room + ₹80 cr branches = ₹200 cr × 9% = **₹18 crore**."]]}]},
  {"t": "Your turn: six questions", "at": 1000, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Opening HTM carrying value is ₹8,000 crore; ₹300 crore of non-excluded HTM bonds were sold. How much more can the bank sell this year without RBI approval?",
      "A bank holds 50,000 units of an unlisted REIT bought at ₹100 each; no NAV is declared. At what total value does the bank carry them?",
      "A convertible bond can turn into shares later. Can it go into HTM?",
      "Today, must a Regional Rural Bank keep IFR, and must a large private bank keep IFR?",
      "Which counts in the 5% HTM sale cap: State govt switch, downgraded corporate bond sale, HTM repo, or a sale for quarter-end cash?",
      "A company’s preference shares turn non-performing, while its term loan is regular. Must the term loan become NPA?"]}]},
  {"t": "The answers, with the reason", "at": 1000, "b": [
    {"ask": [
      "**₹100 crore.** 5% of ₹8,000 crore = ₹400 crore; 400 − 300 = ₹100 crore left.",
      "**₹50,000.** With no declared NAV, InvIT/REIT units are carried at ₹1 per unit (50,000 × 1).",
      "**No.** Because it can convert to shares, it fails SPPI and goes to FVTPL.",
      "**RRB: yes. Large private bank: no.** Commercial banks stopped keeping IFR from 18 May 2026; RRBs still keep it.",
      "**Sale for quarter-end cash.** Switches and downgrade sales are excluded, and a repo is not a sale.",
      "**No.** Preference shares are the sole cross-default exception; the regular loan may stay standard."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1112, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["HTM, AFS, FVTPL/HFT falls go to?", "Unbooked; AFS Reserve; Profit & Loss"],
      ["How often is HFT valued?", "Every day"],
      ["HTM holding cap & sale cap?", "No holding cap; 5% opening value sale cap"],
      ["Reclassification needs?", "Board + RBI prior approval, prospectively"],
      ["Trading book since April 2024?", "HFT drawer alone (not AFS)"],
      ["India’s general market risk method?", "Standardised Duration Method (5% vertical)"],
      ["InvIT/REIT with no NAV?", "Carried at ₹1 per unit (FVTPL)"],
      ["Who dropped IFR on 18 May 2026?", "Commercial banks and Local Area Banks"],
      ["Unlisted non-SLR bond cap?", "10% of non-SLR investments (last 31 March)"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None
