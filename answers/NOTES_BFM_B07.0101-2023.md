{"id": "B07", "title": "Market Risk Capital and Duration Method", "line": "Price bonds, shares, and forex for market risk and build RWA.", "video": "yj1xDnHLySU", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Market risk to RWA", "arms": [
      ["What is charged", ["Bonds & shares: HFT (trading book) only", "Forex & gold: entire bank, daily", "Standardised duration approach; no Tier 3"]],
      ["Bond specific risk", ["Govt 0%; good bonds 0.28 / 1.13 / 1.8%", "Unrated 9%; BB-below & SRs 13.5%", "Derivatives: 0% (except specific-bond futures)"]],
      ["Duration & disallowances", ["Duration × yield shock × market value", "15 bands, 3 zones; 5% vertical first", "Horizontal: 40/30 inside, 40 neighbour, 100 far"]],
      ["Shares, forex & RWA", ["Listed HFT shares: 11.25% + 9% = 20.25%", "Forex: 9% of higher of limit or actual", "Scale 1.2 / 2 / 1.1, then × 12.5"]]]}}]},
  {"t": "What gets charged, and where", "at": 65, "b": [
    {"p": "**Market risk** is price-move loss, met at **every business day’s close** using RBI’s **standardised duration approach**."},
    {"sides": [
      ["HFT (trading book) only", "Bonds & shares", "HTM, AFS, and non-trading FVTPL stay in banking book."],
      ["Entire bank", "Forex & gold", "Charged across both books. Basel 3 abolished Tier 3."]]},
    {"p": "A matured unpaid bond carries **credit risk** only (NPA after 90 days)."}]},
  {"t": "Bond specific risk: the issuer", "at": 282, "b": [
    {"p": "Every HFT bond carries **specific risk** (issuer trouble) plus **general market risk** (rate moves)."},
    {"head": ["Issuer / instrument", "Specific risk charge"], "row": [
      ["Central & State Govt; AAA/AA foreign sov.", "0%"],
      ["State-guaranteed; AAA to BBB corp; A to BBB foreign sov.", "0.28% (up to 6m), 1.13% (6m to 2y), 1.8% (>2y)"],
      ["Unrated corporate; BB to B foreign sov.", "9%"],
      ["BB & below corp; below B/unrated foreign sov.; Security Receipts", "13.5%"]]},
    {"p": "Swaps, FRAs, forex forwards, and general rate futures carry **0%** specific risk (except specific-bond futures). Short selling in India is barred except **derivatives** and **Central Govt** securities."}]},
  {"t": "General risk: duration method", "at": 482, "b": [
    {"p": "Charge = **Modified Duration × Yield Shock × Market Value**. Shock: **1%** (up to 1y) down to **0.6%** (>7.3y). **15 bands** in **3 zones** (4 + 3 + 8)."},
    {"calc": {"t": "₹100 cr Govt bond, MD 4, shock 0.7%", "keys": ["100", "×", "4", "×", "0.007", "="], "a": "₹2.8 crore", "note": "Zero credit/specific risk, still needs ₹2.8 cr capital."}},
    {"p": "Each currency has its own ladder; no cross-currency offset."}]},
  {"t": "Vertical & horizontal offsets", "at": 631, "b": [
    {"p": "Longs and shorts in a band do not move identically (**basis risk**). Disallowances run in fixed order: **vertical first**, then within zones, neighbouring zones, far ends, plus **net position** (and **options** if held)."},
    {"head": ["Offset step", "Disallowance %"], "row": [
      ["1. Vertical (inside each time band)", "5% of matched (smaller side)"],
      ["2. Horizontal within Zone 1", "40%"],
      ["3. Horizontal within Zone 2 or Zone 3", "30%"],
      ["4. Neighbouring zones (1–2 or 2–3)", "40%"],
      ["5. Far ends (Zone 1 vs Zone 3)", "100% (no relief)"]]},
    {"trap": "“Vertical disallowance is 10%.” Wrong. 10% is Basel’s maturity method; India’s duration method uses **5%**."}]},
  {"t": "Shares, forex, and scaling", "at": 987, "b": [
    {"p": "**Listed HFT shares** (gross): **11.25%** specific + **9%** general = **20.25%**. Unlisted shares and subsidiary/associate/JV shares stay in banking book."},
    {"p": "**Forex & gold**: **9%** (100% risk weight) on the **higher of Board overnight limit or actual open position**, on top of credit risk. (From Apr 2027: actual position only; simplified scaling 1.3 / 3.5 / 1.2; separate CVA rules.)"},
    {"head": ["Risk class", "Scaling factor (since Apr 2024)"], "row": [
      ["Interest rate", "× 1.2"],
      ["Equity", "× 2.0"],
      ["Foreign exchange & gold", "× 1.1"]]},
    {"p": "Multiply scaled total by **12.5** (not old 11.11) for **Market-Risk RWA**."}]},
  {"t": "Worked case: full trading desk", "at": 1371, "b": [
    {"p": "Bonds: ₹0.5 + ₹2 = **₹2.5 cr**. HFT shares: **₹20 cr**. Forex: limit **₹100 cr** vs actual **₹60 cr**."},
    {"steps": [
      ["Raw", "Bonds ₹2.5 cr; shares 20 × 20.25% = ₹4.05 cr; forex 100 × 9% = ₹9 cr."],
      ["Scale", "(2.5 × 1.2) + (4.05 × 2) + (9 × 1.1) = 3 + 8.1 + 9.9 = **₹21 cr**."],
      ["RWA", "21 × 12.5 = **₹262.5 crore**."]]}]},
  {"t": "Worked case: zone ladder", "at": 1518, "b": [
    {"p": "Vertical done: **₹0.27 cr**. Leftovers: Z1 (3.5L, 1.5S), Z2 (1L, 2.2S), Z3 (0.5L, 1S)."},
    {"steps": [
      ["In zones", "Z1: 1.5×40%=0.6 (2L left); Z2: 1×30%=0.3 (1.2S); Z3: 0.5×30%=0.15 (0.5S). Sum: **₹1.05 cr**."],
      ["Across", "Z1–Z2: 1.2×40%=**0.48** (Z1 0.8L left). Z1–Z3: 0.5×100%=**0.5** (0.3L left)."],
      ["Total RWA", "0.27 + 1.05 + 0.48 + 0.5 + 0.3 = **₹2.6 cr** -> × 1.2 × 12.5 = **₹39 crore**."]]}]},
  {"t": "Three common market-risk traps", "at": 1214, "b": [
    {"trap": "“Divide market-risk charge by 9% (× 11.11) for RWA.” Wrong. That was old Basel 1; today’s RBI rule multiplies by **12.5**."},
    {"trap": "“AFS bonds carry market-risk capital, and banking-book forex does not.” Wrong. Only HFT bonds carry market risk, while forex and gold are charged across the whole bank."},
    {"trap": "“Charge forex on actual position even when the Board limit is higher.” Wrong. At 31 Dec 2026, charge 9% on whichever of limit or actual is higher."}]},
  {"t": "Your turn: six questions", "at": 1685, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "State-guaranteed HFT bond of ₹50 cr with 3 years left. Specific risk charge?",
      "Bond has 15 years left. Assumed yield change under RBI duration method?",
      "Zone 3 has 0.5 cr net long and 0.3 cr net short. Within-zone disallowance?",
      "Forex limit ₹60 cr, actual open position ₹75 cr. Raw forex capital charge?",
      "Raw charges: interest rate ₹1 cr, equity ₹0.5 cr, forex ₹2 cr. Market-risk RWA?",
      "Security receipts in trading book: what specific risk charge?"]}]},
  {"t": "The answers, with the reason", "at": 1685, "b": [
    {"ask": [
      "**₹0.9 crore (₹90 lakh).** Over 2 years = 1.8%; 50 × 0.018.",
      "**0.6%.** Applies to every band above 7.3 years.",
      "**₹0.09 crore.** Matched 0.3 × 30% (Zone 2/3 within-zone rate).",
      "**₹6.75 crore.** Actual ₹75 cr is higher than ₹60 cr limit; 75 × 9%.",
      "**₹55 crore.** Scaled: 1.2 + 1 + 2.2 = 4.4 cr; × 12.5 = 55.",
      "**13.5%.** Same rate as BB & below corporate bonds."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1836, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["RBI market-risk method?", "Standardised duration approach"],
      ["What is charged where?", "Bonds/shares: HFT only; forex/gold: whole bank"],
      ["Good bond specific ladder?", "0.28% (<=6m), 1.13% (6m to 2y), 1.8% (>2y)"],
      ["Duration ladder structure?", "15 time bands in 3 zones (4 + 3 + 8)"],
      ["Disallowance rates?", "5% vertical; 40/30 in-zone; 40 neighbour; 100 far"],
      ["Listed HFT shares charge?", "20.25% (11.25% specific + 9% general)"],
      ["Forex capital base?", "9% on higher of Board limit or actual"],
      ["Scaling & RWA multiplier?", "× 1.2 (IR), × 2 (Eq), × 1.1 (FX), then × 12.5"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
