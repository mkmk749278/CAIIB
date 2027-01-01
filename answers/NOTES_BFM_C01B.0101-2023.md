{"id": "C01b", "title": "Treasury offices, open limits & forex risks", "line": "Separate the three offices, compute shorthand open positions, and check forex risks.", "video": "YvQBNcFaadY", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Treasury controls & forex risk", "arms": [
      ["Treasury setup", ["AS-17 segment holds entire investment book", "Head Office dept vs specialised AD branch", "Board approves Investment & risk policies"]],
      ["Three strict offices", ["Front (chief dealer) trades; never confirms", "Mid watches risk, stop-loss, outside treasury", "Back confirms, settles, reconciles Nostros"]],
      ["Positions & limits", ["Funds (Nostro) vs Currency (FX exposure)", "Shorthand: higher of longs or shorts", "NOOPL ≤ 25%; AGL ≤ 6×; NOP INR $100M"]],
      ["Risks & Alert List", ["Pre-settlement (replacement) vs Herstatt (principal)", "PvP/CLS/CCIL removes Herstatt; ISDA/IFEMA/ICOM legal", "LRS forex banned; Alert List non-exhaustive"]]]}}]},
  {"t": "Two ways to organise treasury", "at": 98, "b": [
    {"p": "Under **Accounting Standard 17 (AS-17)**, treasury is one of four primary reportable business segments and holds the bank’s **entire investment portfolio** plus money-market and forex operations."},
    {"sides": [
      ["Smaller banks", "Head Office department", "Does not keep its own branch books; Board sets Investment & risk policy."],
      ["Large banks", "Specialised treasury branch", "Runs its own General Ledger & P&L; usually an Authorised Dealer (AD) settling directly with counterparties, CCIL, and RBI."]]},
    {"p": "Support units cover investment cell, accounts, IT, and SWIFT, RTGS, NEFT, and CCIL connectivity."}]},
  {"t": "Front, Mid and Back Office", "at": 217, "b": [
    {"p": "RBI’s 2025 Investment Directions mandate 4-way split (trading, settlement, monitoring/control, accounting). Control staff pay is weighted toward fixed pay; CRO has zero business targets."},
    {"head": ["Office", "Core duties & reporting"], "row": [
      ["Front Office", "Headed by **chief dealer**; executes trades & auction bids within limits; signs FEDAI & FIMMDA Codes"],
      ["Mid Office", "Administers **stop-loss limits**, mark-to-market valuation, compliance, MIS to ALCO; reports **outside Head of Treasury**"],
      ["Back Office", "Independent **counterparty confirmation** (same-day checks), settlement, accounting, Position/Funds Registers, **Nostro & PDO** reconciliation"]]},
    {"trap": "“A dealer or chief dealer signs a confirmation, or Mid Office reports to Head of Treasury.” Both breach RBI rules! Only **Back Office** confirms (except CCIL auto-matched deals)."}]},
  {"t": "Funds vs Currency Position", "at": 573, "b": [
    {"sides": [
      ["Cash liquidity", "Funds Position", "Tracks Nostro cash liquidity for value-date settlements."],
      ["FX exposure", "Currency Position", "Tracks net exchange-rate exposure across spot, forwards, and options (Long/Overbought, Short/Oversold, or Square)."]]},
    {"p": "Kaveri Bank opens Long $4.50M, buys $3.20M, sells $5.80M, buys $2.60M spot, sells $1.50M forward:"},
    {"calc": {"t": "Closing USD currency position", "keys": ["4.5", "+", "3.2", "-", "5.8", "+", "2.6", "-", "1.5", "="], "a": "+3.00 million USD", "note": "Overbought. Always include opening balance and forward legs."}}]},
  {"t": "Shorthand method and limits", "at": 690, "b": [
    {"key": "**Shorthand method**: sum all longs separately, sum all shorts separately (**never net them**), and take the **higher side**."},
    {"p": "Example (Total Capital ₹2,000 cr): Longs USD 180 + EUR 70 = ₹250 cr; Shorts GBP 140 + JPY 160 = ₹300 cr -> Shorthand NOP = **₹300 crore**."},
    {"head": ["Board-set limit (via CIMS)", "RBI ceiling & rule"], "row": [
      ["NOOPL (overnight open)", "Capped at **25% of total capital**; forex capital charge = **9%** of NOP (new method from 1 Apr 2027)"],
      ["AGL (Aggregate Gap Limit)", "Capped at **6× total capital** (or Board PV01 & VaR for strong-model banks)"],
      ["Daylight vs Overnight", "**Daylight limit is always larger** than overnight (active intraday watch)"]]}]},
  {"t": "2026 rules, brokers & hygiene", "at": 836, "b": [
    {"head": ["Control area", "RBI rule"], "row": [
      ["Onshore deliverable NOP INR", "Capped at **USD 100 million** at day end (27 Mar 2026); RBI FCNR(B)/ECB special swaps exempt (Jun 2026)"],
      ["Daily CIMS returns", "**Form FTD** (turnover) & **Form GPB** (gaps, positions, cash) by next working day"],
      ["Single-broker cap", "**5%** of annual **brokered** securities turnover only (Primary Dealers exempt; brokers never settle)"],
      ["Dealing-room hygiene", "Non-dealer EDP access, auto-stamped times, **2-month** voice tapes, **≥ 2 weeks** continuous annual leave + rotation"],
      ["Audits & Nostro aging", "Rate-scan, monthly FEDAI reval & concurrent audit, yearly system audit; Nostro **debits > 2y = full provision**; **credits > 3y = Blocked Account**"]]}]},
  {"t": "One full case: Kaveri Bank", "at": 1042, "b": [
    {"p": "Capital ₹1,600 cr. USD: open +$6M, buy $14M, sell $11M, sell $5M forward (₹85). EUR: short 3M (₹90). GBP: short 2M (₹110)."},
    {"steps": [
      ["USD closing", "6 + 14 − 11 − 5 = +$4M -> 4 × 85 ÷ 10 = **₹34 cr long** (10M = 1 cr)."],
      ["Shorts in ₹ cr", "EUR 3 × 90 ÷ 10 = ₹27 cr + GBP 2 × 110 ÷ 10 = ₹22 cr = **₹49 cr short**."],
      ["Shorthand & cap", "Higher side = **₹49 cr** (well inside 25% NOOPL cap of ₹400 cr)."],
      ["Controls", "Mid Office escalates ₹12 lakh stop-loss breach; chief dealer cannot waive or sign confirmation."]]},
    {"calc": {"t": "9% forex capital charge on ₹49 cr", "keys": ["49", "×", "9", "%", "="], "a": "₹4.41 crore"}}]},
  {"t": "Forex risks & RBI Alert List", "at": 1255, "b": [
    {"sides": [
      ["Before settlement", "Pre-settlement risk", "**Replacement cost** of re-booking a deal at worse rates if counterparty defaults."],
      ["Across time zones", "Settlement (Herstatt) risk", "Loses **full principal**; removed by **Payment-versus-Payment (PvP)** via **CLS** or **CCIL**."]]},
    {"p": "Legal risk is cut by **ISDA** (derivatives), **IFEMA** (forex), **ICOM** (options); operational risk by straight-through processing. Under 2025 ETP Directions, residents trade only via Authorised Persons; **LRS overseas forex margin is banned**."},
    {"trap": "“If a forex app is not on RBI’s Alert List, it is authorised.” Wrong! The Alert List is **non-exhaustive**; verify on RBI’s authorised lists."}]},
  {"t": "Your turn: six questions", "at": 1545, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A desk opens oversold 2M euros, buys 4.5M, sells 6.25M, and buys 1.25M. Find the closing position.",
      "Capital ₹1,200 cr. Positions: USD +₹95 cr, CHF +₹45 cr, EUR −₹110 cr, JPY −₹65 cr. Find shorthand NOP and max NOOPL.",
      "Brokered securities turnover is ₹1,000 cr and direct deals are ₹500 cr. Find the 5% single-broker cap.",
      "USD open +$12M, buy $18M, sell $22M (₹85); EUR short 4M (₹92); GBP short 3M (₹108). Find shorthand NOP in crore.",
      "Who generally heads the Front Office, and which office handles stop-loss limits?",
      "After how many years do unreconciled Nostro debits need full provision, and credits move to Blocked Account?"]}]},
  {"t": "The answers, with the reason", "at": 1545, "b": [
    {"ask": [
      "**−2.50 million euros (oversold).** Buys 5.75M minus opening short & sells 8.25M = −2.50M.",
      "**₹175 crore NOP; ₹300 crore max NOOPL.** Longs ₹140 cr, shorts ₹175 cr (higher = 175); 25% of 1,200 = 300.",
      "**₹50 crore.** 5% applies to ₹1,000 cr brokered turnover only, excluding direct non-brokered deals.",
      "**₹69.2 crore.** USD +$8M = ₹68 cr long; shorts = EUR ₹36.8 cr + GBP ₹32.4 cr = ₹69.2 cr (higher side).",
      "**Chief dealer (Front Office); Mid Office (stop-loss limits).**",
      "**Debits > 2 years (full provision); credits > 3 years (Blocked Account).**"]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1720, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Who signs counterparty confirmations?", "Independent Back Office only (except CCIL auto-matched)"],
      ["Where must Mid Office report?", "Outside the Head of Treasury"],
      ["Funds Position vs Currency Position?", "Funds: Nostro cash; Currency: net FX exposure"],
      ["NOOPL & AGL regulatory ceilings?", "NOOPL ≤ 25% of capital; AGL ≤ 6× capital"],
      ["2026 onshore deliverable NOP INR cap?", "USD 100 million at day end"],
      ["Daily CIMS forex returns?", "Form FTD (turnover) and Form GPB (gaps/positions/cash)"],
      ["Compulsory dealer leave & voice tapes?", "At least 2 weeks continuous annual leave; 2-month tapes"],
      ["Herstatt risk vs Pre-settlement risk?", "Herstatt: full principal (PvP removes); Pre-settlement: replacement cost"],
      ["Three master agreements for legal risk?", "ISDA (derivatives), IFEMA (forex), ICOM (options)"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
