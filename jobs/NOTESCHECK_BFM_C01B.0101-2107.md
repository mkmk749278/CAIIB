# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C01b · 2027-01-01 21:07 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "C01b",
 "title": "Treasury offices, open limits & forex risks",
 "line": "Separate the three offices, compute shorthand open positions, and check forex risks.",
 "video": "YvQBNcFaadY",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Treasury controls & forex risk", "arms": [ [ "Treasury setup", [ "AS-17 segment holds entire investment book", "Head Office dept vs specialised AD branch", "Board approves Investment & risk policies" ] ], [ "Three strict offices", [ "Front (chief dealer) trades; never confirms", "Mid watches risk, stop-loss, outside treasury", "Back confirms, settles, reconciles Nostros" ] ], [ "Positions & limits", [ "Funds (Nostro) vs Currency (FX exposure)", "Shorthand: higher of longs or shorts", "NOOPL ≤ 25%; AGL ≤ 6×; NOP INR $100M" ] ], [ "Risks & Alert List", [ "Pre-settlement (replacement) vs Herstatt (principal)", "PvP/CLS/CCIL removes Herstatt; ISDA/IFEMA/ICOM legal", "LRS forex banned; Alert List non-exhaustive" ] ] ] }
    }
   ]
  },
  {
   "t": "Two ways to organise treasury",
   "at": 98,
   "b": [
    { "p": "Under **Accounting Standard 17 (AS-17)**, treasury is one of four primary reportable business segments and holds the bank’s **entire investment portfolio** plus money-market and forex operations."
    },
    { "sides": [ [ "Smaller banks", "Head Office department", "Does not keep its own branch books; Board sets Investment & risk policy." ], [ "Large banks", "Specialised treasury branch", "Runs its own General Ledger & P&L; usually an Authorised Dealer (AD) settling directly with counterparties, CCIL, and RBI." ] ]
    },
    { "p": "Support units cover investment cell, accounts, IT, and SWIFT, RTGS, NEFT, and CCIL connectivity."
    }
   ]
  },
  {
   "t": "Front, Mid and Back Office",
   "at": 217,
   "b": [
    { "p": "RBI’s 2025 Investment Directions mandate 4-way split (trading, settlement, monitoring/control, accounting). Control staff pay is weighted toward fixed pay; CRO has zero business targets."
    },
    { "head": [ "Office", "Core duties & reporting" ], "row": [ [ "Front Office", "Headed by **chief dealer**; executes trades & auction bids within limits; signs FEDAI & FIMMDA Codes" ], [ "Mid Office", "Administers **stop-loss limits**, mark-to-market valuation, compliance, MIS to ALCO; reports **outside Head of Treasury**" ], [ "Back Office", "Independent **counterparty confirmation** (same-day checks), settlement, accounting, Position/Funds Registers, **Nostro & PDO** reconciliation" ] ]
    },
    { "trap": "“A dealer or chief dealer signs a confirmation, or Mid Office reports to Head of Treasury.” Both breach RBI rules! Only **Back Office** confirms (except CCIL auto-matched deals)."
    }
   ]
  },
  {
   "t": "Funds vs Currency Position",
   "at": 573,
   "b": [
    { "sides": [ [ "Cash liquidity", "Funds Position", "Tracks Nostro cash liquidity for value-date settlements." ], [ "FX exposure", "Currency Position", "Tracks net exchange-rate exposure across spot, forwards, and options (Long/Overbought, Short/Oversold, or Square)." ] ]
    },
    { "p": "Kaveri Bank opens Long $4.50M, buys $3.20M, sells $5.80M, buys $2.60M spot, sells $1.50M forward:"
    },
    { "calc": { "t": "Closing USD currency position", "keys": [ "4.5", "+", "3.2", "-", "5.8", "+", "2.6", "-", "1.5", "=" ], "a": "+3.00 million USD", "note": "Overbought. Always include opening balance and forward legs." }
    }
   ]
  },
  {
   "t": "Shorthand method and limits",
   "at": 690,
   "b": [
    { "key": "**Shorthand method**: sum all longs separately, sum all shorts separately (**never net them**), and take the **higher side**."
    },
    { "p": "Example (Total Capital ₹2,000 cr): Longs USD 180 + EUR 70 = ₹250 cr; Shorts GBP 140 + JPY 160 = ₹300 cr -> Shorthand NOP = **₹300 crore**."
    },
    { "head": [ "Board-set limit (via CIMS)", "RBI ceiling & rule" ], "row": [ [ "NOOPL (overnight open)", "Capped at **25% of total capital**; forex capital charge = **9%** of NOP (new method from 1 Apr 2027)" ], [ "AGL (Aggregate Gap Limit)", "Capped at **6× total capital** (or Board PV01 & VaR for strong-model banks)" ], [ "Daylight vs Overnight", "**Daylight limit is always larger** than overnight (active intraday watch)" ] ]
    }
   ]
  },
  {
   "t": "2026 rules, brokers & hygiene",
   "at": 836,
   "b": [
    { "head": [ "Control area", "RBI rule" ], "row": [ [ "Onshore deliverable NOP INR", "Capped at **USD 100 million** at day end (27 Mar 2026); RBI FCNR(B)/ECB special swaps exempt (Jun 2026)" ], [ "Daily CIMS returns", "**Form FTD** (turnover) & **Form GPB** (gaps, positions, cash) by next working day" ], [ "Single-broker cap", "**5%** of annual **brokered** securities turnover only (Primary Dealers exempt; brokers never settle)" ], [ "Dealing-room hygiene", "Non-dealer EDP access, auto-stamped times, **2-month** voice tapes, **≥ 2 weeks** continuous annual leave + rotation" ], [ "Audits & Nostro aging", "Rate-scan, monthly FEDAI reval & concurrent audit, yearly system audit; Nostro **debits > 2y = full provision**; **credits > 3y = Blocked Account**" ] ]
    }
   ]
  },
  {
   "t": "One full case: Kaveri Bank",
   "at": 1042,
   "b": [
    { "p": "Capital ₹1,600 cr. USD: open +$6M, buy $14M, sell $11M, sell $5M forward (₹85). EUR: short 3M (₹90). GBP: short 2M (₹110)."
    },
    { "steps": [ [ "USD closing", "6 + 14 − 11 − 5 = +$4M -> 4 × 85 ÷ 10 = **₹34 cr long** (10M = 1 cr)." ], [ "Shorts in ₹ cr", "EUR 3 × 90 ÷ 10 = ₹27 cr + GBP 2 × 110 ÷ 10 = ₹22 cr = **₹49 cr short**." ], [ "Shorthand & cap", "Higher side = **₹49 cr** (well inside 25% NOOPL cap of ₹400 cr)." ], [ "Controls", "Mid Office escalates ₹12 lakh stop-loss breach; chief dealer cannot waive or sign confirmation." ] ]
    },
    { "calc": { "t": "9% forex capital charge on ₹49 cr", "keys": [ "49", "×", "9", "%", "=" ], "a": "₹4.41 crore" }
    }
   ]
  },
  {
   "t": "Forex risks & RBI Alert List",
   "at": 1255,
   "b": [
    { "sides": [ [ "Before settlement", "Pre-settlement risk", "**Replacement cost** of re-booking a deal at worse rates if counterparty defaults." ], [ "Across time zones", "Settlement (Herstatt) risk", "Loses **full principal**; removed by **Payment-versus-Payment (PvP)** via **CLS** or **CCIL**." ] ]
    },
    { "p": "Legal risk is cut by **ISDA** (derivatives), **IFEMA** (forex), **ICOM** (options); operational risk by straight-through processing. Under 2025 ETP Directions, residents trade only via Authorised Persons; **LRS overseas forex margin is banned**."
    },
    { "trap": "“If a forex app is not on RBI’s Alert List, it is authorised.” Wrong! The Alert List is **non-exhaustive**; verify on RBI’s authorised lists."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1545,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A desk opens oversold 2M euros, buys 4.5M, sells 6.25M, and buys 1.25M. Find the closing position.", "Capital ₹1,200 cr. Positions: USD +₹95 cr, CHF +₹45 cr, EUR −₹110 cr, JPY −₹65 cr. Find shorthand NOP and max NOOPL.", "Brokered securities turnover is ₹1,000 cr and direct deals are ₹500 cr. Find the 5% single-broker cap.", "USD open +$12M, buy $18M, sell $22M (₹85); EUR short 4M (₹92); GBP short 3M (₹108). Find shorthand NOP in crore.", "Who generally heads the Front Office, and which office handles stop-loss limits?", "After how many years do unreconciled Nostro debits need full provision, and credits move to Blocked Account?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1545,
   "b": [
    { "ask": [ "**−2.50 million euros (oversold).** Buys 5.75M minus opening short & sells 8.25M = −2.50M.", "**₹175 crore NOP; ₹300 crore max NOOPL.** Longs ₹140 cr, shorts ₹175 cr (higher = 175); 25% of 1,200 = 300.", "**₹50 crore.** 5% applies to ₹1,000 cr brokered turnover only, excluding direct non-brokered deals.", "**₹69.2 crore.** USD +$8M = ₹68 cr long; shorts = EUR ₹36.8 cr + GBP ₹32.4 cr = ₹69.2 cr (higher side).", "**Chief dealer (Front Office); Mid Office (stop-loss limits).**", "**Debits > 2 years (full provision); credits > 3 years (Blocked Account).**" ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1720,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Who signs counterparty confirmations?", "Independent Back Office only (except CCIL auto-matched)" ], [ "Where must Mid Office report?", "Outside the Head of Treasury" ], [ "Funds Position vs Currency Position?", "Funds: Nostro cash; Currency: net FX exposure" ], [ "NOOPL & AGL regulatory ceilings?", "NOOPL ≤ 25% of capital; AGL ≤ 6× capital" ], [ "2026 onshore deliverable NOP INR cap?", "USD 100 million at day end" ], [ "Daily CIMS forex returns?", "Form FTD (turnover) and Form GPB (gaps/positions/cash)" ], [ "Compulsory dealer leave & voice tapes?", "At least 2 weeks continuous annual leave; 2-month tapes" ], [ "Herstatt risk vs Pre-settlement risk?", "Herstatt: full principal (PvP removes); Pre-settlement: replacement cost" ], [ "Three master agreements for legal risk?", "ISDA (derivatives), IFEMA (forex), ICOM (options)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Three p.m. inside Kaveri Commercial Bank's Mumbai dealing room. Dealer Arjun books a large dollar forward trade, and to beat the settlement cut-off, Arjun's own dealing-room manager signs and sends the counterparty confirmation.
[15] Pause for a second: did that manager just save the bank time, or trigger a serious RBI control breach?
[26] That is a major red flag, and we will see why in a moment. First, to close last class's six-month arbitrage sum on two lakh dollars at spot eighty-four and forward eighty-five:
[38] Seven percent rupee investment yields one crore seventy-three lakh eighty-eight thousand rupees, while four percent dollar repayment costs one crore seventy-three lakh forty thousand rupees, leaving a net gain of forty-eight thousand rupees.
[52] One short recall before we step onto the desk: is FEDAI, the Foreign Exchange Dealers' Association of India, a statutory regulator or a self-regulatory association?
[67] A self-regulatory association of authorised dealer banks, set up in nineteen fifty-eight.
[73] Treasury organisation, functional segregation, and RBI's twenty twenty-six rupee limit rules have shown up across recent exam cycles.
[81] Four things today: how a bank organises its treasury, the three offices, the limits dealers work under, and the risks in forex trading.
## Opening
[90] It looks as if the dealing manager only saved time. But RBI draws a hard wall right between trading and confirming.
## Chapter 1 · Two ways to organise the treasury
[98] Start with where treasury sits inside a bank. Under Accounting Standard seventeen on segment reporting, treasury is one of four primary reportable business segments.
[108] It holds the entire investment portfolio plus money-market and forex operations, headed by a senior executive.
[116] Banks organise treasury either as a Head Office department or as a specialised treasury branch. What separates the two?
[127] A Head Office department does not keep its own branch books; a specialised treasury branch runs its own General Ledger and profit-and-loss account.
[135] A specialised branch is usually an Authorised Dealer branch, settling directly with market counterparties, clearing corporations, and RBI.
[144] Large banks prefer a specialised branch for clean profit tracking; smaller banks often use a department.
[150] Either way, the Board approves the Investment Policy and risk policy, while support units back up the dealing desk daily.
[157] Those support units cover the investment cell, accounts, IT systems, and market connectivity through SWIFT, RTGS, NEFT, and CCIL, India's central clearing house that guarantees settlement.
[172] Test that organisation split before we enter the dealing room. Under Accounting Standard seventeen, which portfolio must always sit inside the Treasury business segment?
[186] The bank's entire investment portfolio.
[192] And which treasury form maintains its own General Ledger and settles directly with counterparties and RBI?
[203] The specialised treasury branch, because it operates as an independent accounting and Authorised Dealer unit.
[210] Department or specialised branch, the Board sets policy and support units power connectivity.
## Chapter 2 · Front, mid, and back office
[217] Now step inside the dealing room itself. Before any dealer touches a screen, who approves a commercial bank's comprehensive Investment Policy?
[229] The Board of Directors. Now step inside the desk, where one cardinal rule protects the bank: strict functional segregation.
[238] RBI's twenty twenty-five Investment Directions mandate four-way separation: trading, settlement, monitoring and control, and accounting.
[247] In forex dealing, RBI's Internal Control Guidelines split the department into three distinct offices: Front Office, Mid Office, and Back Office.
[257] At a branch, people sometimes picture Back Office as simple filing and Mid Office as another trading desk. Neither is true.
[265] Front Office is the dealing room: dealers execute trades and primary-auction bids strictly within delegated limits.
[273] Who generally heads the Front Office?
[278] In most banks, the chief dealer, who runs the dealers and their delegated limits day to day.
[284] Dealing-room roles and who heads the Front Office came up more than once in December twenty twenty-five, and again in June twenty twenty-six.
[292] Deals go on serially numbered deal slips or automated systems straight to Back Office; dealers never touch accounting or settlement.
[301] Mid Office is the independent risk and compliance watch. It tracks dealer limits, stop-loss triggers, and mark-to-market valuation, meaning revaluing positions at today's market prices.
[313] Mid Office also oversees accounting policies and sends Management Information System or MIS reports to top management and the Asset-Liability Committee, or ALCO.
[324] Notice how stop-loss works: the Board approves the overall risk policy, while Mid Office administers the stop-loss limits, watches triggers, and escalates any breach on its own. So when an exam question asks who handles stop-loss limits, pick the Mid Office.
[341] Now test a favourite exam trap: should the Mid Office report to the Head of Treasury?
[351] Never. Mid Office must report outside the Head of Treasury, because risk oversight cannot sit under the person who profits from trading.
[360] Under RBI's twenty twenty-five Governance Directions, the Chief Risk Officer reports directly to the MD and CEO or the Board Risk Committee, with zero business targets.
[371] Mid Office, Back Office, and audit pay stays independent of trading profits and weighted toward fixed pay.
[378] Back Office is the operations engine: it handles independent counterparty confirmation, value-date settlement, accounting, and Position and Funds Registers.
[389] Back Office also reconciles Nostro accounts, our bank's foreign-currency accounts abroad, alongside Public Debt Office or PDO government-bond accounts, and flags operational or rate breaches.
[402] Remember this rule: Back Office confirms deals independently, and Mid or Back Office values positions, never the dealer.
[410] The Front-versus-Back-Office line was asked as early as June twenty twenty-three, and in December twenty twenty-five it came back as a full dealing-room case study.
[420] Recent papers often hide these duties inside multi-statement questions. Watch for one swapped phrase: trade confirmation or Nostro reconciliation handed to Front Office, or trade execution handed to Mid Office.
[434] Look back at Arjun at Kaveri Commercial Bank. When his dealing-room manager signed the counterparty confirmation, Front Office and Back Office collapsed under one boss.
[445] RBI rules state dealers may never sign confirmations, except deals matched automatically through CCIL; Back Office verifies and fixes discrepancies the very same day.
[457] If Mid Office breach reports are also ignored, that structural control failure invites off-market rates, unauthorised positions, and hidden losses.
[466] Good dealers need calm judgment under stress, strict limit discipline, owning mistakes early, and checked background and integrity.
[475] Every dealer must also sign written undertakings under the FEDAI and FIMMDA, Fixed Income Money Market and Derivatives Association of India, Codes of Conduct.
[486] Put those three offices to work right away. Which office independently confirms forex trades with the counterparty bank?
[497] Back Office, because dealers may never sign confirmations.
[504] Second, to whom must Mid Office and the Chief Risk Officer never report?
[513] The Head of Treasury or any business vertical.
[519] Third, which office monitors stop-loss limits and mark-to-market valuation?
[528] Mid Office monitors risk, stop-loss, and valuation, while Back Office also flags operational or rate breaches.
[536] Keep one plain line for the three offices: Front deals, Mid watches risk independently outside the Head of Treasury, and Back confirms, settles, and reconciles; no dealer ever signs a confirmation.
## Chapter 3 · The dealing room's positions, limits, and controls
[550] Now move from people to numbers and limits. Before we open the position sheet, why is control-function staff pay weighted toward fixed compensation?
[563] So short-term trading profits cannot compromise their independence. Now let us examine the dealing room's daily numbers, limits, and controls.
[573] Separate two terms Back Office updates continuously: Funds Position and Currency Position. They measure different risks.
[581] Funds Position tracks Nostro cash liquidity for value-date settlements; Currency Position tracks net exchange-rate exposure across spot, forwards, and options.
[592] Purchases above sales mean Overbought or Long; sales above purchases mean Oversold or Short; equal means Square.
[601] Let us work one net currency position step by step. Kaveri Commercial Bank opens the day Overbought four point five zero million dollars.
[607] Four deals hit the desk: buy three point two million from an exporter, sell five point eight million to an importer, buy two point six million spot, and sell one point five million forward.
[621] Add buys and subtract sales: four point five plus three point two minus five point eight plus two point six minus one point five equals plus three million dollars.
[633] Double-check by totals: total longs of ten point three zero minus total shorts of seven point three zero equals plus three million dollars. Never drop the opening balance or the forward leg.
[645] Your turn on euros, and jot the four figures down or pause if you like: the desk opens oversold two million euros, buys four point five million, sells six point two five million, and buys one point two five million. What is the closing position?
[674] Buys total five point seven five million; sells plus the opening short total eight point two five million. Net closing position is minus two point five zero million euros, oversold.
[690] Now try the shorthand method and RBI's regulatory cap. Suppose a bank has Total Capital of two thousand crore rupees.
[698] Its end-of-day positions in crore rupees are: dollar long one hundred and eighty, euro long seventy, pound short one hundred and forty, and yen short one hundred and sixty.
[710] Two things to find: the overall net open position by the shorthand method, and the highest limit the Board may set for it. Write both down.
[734] Add longs together: one hundred and eighty plus seventy gives two hundred and fifty crore. Add shorts together: one hundred and forty plus one hundred and sixty gives three hundred crore. Shorthand never nets longs against shorts.
[749] Take the higher of the two sides: three hundred crore rupees. RBI caps the Net Overnight Open Position Limit, NOOPL, at twenty-five percent of total capital. Twenty-five percent of two thousand crore is five hundred crore, so the bank sits comfortably inside the cap.
[767] Keep the authority clear: the bank's Board, not RBI case by case, fixes dealer limits, and reports the net overnight open position limit and the Aggregate Gap Limit, or AGL, to RBI through CIMS, RBI's Centralised Information Management System.
[785] Dealers work under deal-size, currency-wise, counterparty, stop-loss, daylight, and overnight limits.
[792] A stop-loss limit is the most loss a dealer may run before he must close the position.
[798] Daylight limit caps the largest open position at any moment during trading hours; overnight limit caps what remains open at close of business. Which limit is larger?
[813] Daylight is larger: during market hours dealers actively watch and square positions, whereas overnight markets abroad move while our desk is closed.
[822] Tie those two ideas together: Funds position tracks Nostro cash, currency position tracks exchange-rate exposure, shorthand never nets longs against shorts, and daylight limits always sit above overnight.
[836] Now two current twenty twenty-six rules. RBI's direction of twenty-seven March twenty twenty-six caps onshore deliverable Net Open Position in Indian Rupees, or NOP INR, at one hundred million US dollars at the end of each day.
[853] And since June twenty twenty-six, swaps struck with RBI under its special swap windows for FCNR B deposits, External Commercial Borrowings, and overseas borrowings stay outside that cap.
[866] And what does this position cost in capital? Nine percent of the overall net open position. RBI changes the way the position is computed from the first of April twenty twenty-seven; that is after your cut-off date, so a May or June paper still uses the method you just learned.
[883] Next, the Board-approved Aggregate Gap Limit, which caps maturity mismatches across foreign-currency cash flows, cannot exceed six times total capital.
[893] Banks with strong risk models may replace that gap limit with Board-approved PV zero one, meaning how much a portfolio moves for a one-hundredth-of-a-percent rate shift, and Value at Risk or VaR limits.
[906] Head Office reports daily forex turnover in Form FTD and gaps, positions, and cash balances in Form GPB through CIMS by the next working day.
[918] Securities trades per approved broker are capped at five percent of annual brokered turnover; Primary Dealers are exempt, and brokers never settle deals.
[928] On daily dealing-room hygiene, remember four controls: Electronic Data Processing or EDP access set by non-dealers, auto-stamped trade times, two-month voice recordings, and compulsory continuous annual leave for dealers of at least two weeks, backed by dealer rotation to uncover concealed positions.
[948] On periodic checks, run rate-scan reports to spot off-market deals, monthly FEDAI revaluation, monthly concurrent audit, and an annual dealing-room system audit.
[960] And on real-time Nostro reconciliation, remember two strict timelines: unreconciled debits over two years need full provision, while unreconciled credits over three years move to a Blocked Account.
[973] Check these limit numbers before our full case. What is the twenty twenty-six end-of-day cap on onshore deliverable NOP INR?
[985] One hundred million US dollars at day end.
[991] Second, who fixes the net overnight open position limit, and what is its regulatory ceiling?
[1001] The bank's Board fixes it, capped at twenty-five percent of total capital.
[1008] Third, after how many years do unreconciled Nostro debits require full provision?
[1018] Over two years, while credits over three years move to Blocked Account. So the Board sets NOOPL within twenty-five percent and AGL within six times capital. The onshore rupee open position caps at one hundred million dollars. And unreconciled Nostro debits over two years take full provision, while credits over three years go to Blocked Account.
[1042] Now let us work a full dealing-room case in recent exam style. Kaveri Commercial Bank has total capital of one thousand six hundred crore rupees and a specialised treasury branch in Mumbai. Chief dealer Mohan heads its Front Office; Mid Office reports to the Chief Risk Officer; Back Office handles confirmations and Nostro reconciliation.
[1063] The desk opens overbought six million dollars, buys fourteen million from exporters, sells eleven million to importers, and sells five million two months forward, with the closing dollar rate at eighty-five rupees.
[1077] In two other currencies, the desk closes oversold three million euros at ninety rupees, and oversold two million pounds at one hundred and ten rupees.
[1087] Just before close, a dealer breaches his dollar stop-loss by twelve lakh rupees, and asks Mohan to sign the counterparty confirmation himself so the deal settles before the cut-off.
[1098] Step one: find the closing dollar position in million dollars, and convert it into crore rupees.
[1117] Six plus fourteen minus eleven minus five gives plus four million dollars, overbought. Multiply four by eighty-five and divide by ten, because ten million make one crore, giving thirty-four crore rupees. Remember the forward sale always counts.
[1134] Step two: find the overall net open position by the shorthand method, the Board's maximum N O O P L cap, and the nine percent forex capital charge.
[1159] Longs are thirty-four crore in dollars. Shorts are three times ninety over ten, twenty-seven crore in euros, plus two times one hundred and ten over ten, twenty-two crore in pounds, totalling forty-nine crore.
[1173] Take the higher side with no netting: forty-nine crore rupees. Twenty-five percent of one thousand six hundred crore gives a cap of four hundred crore, so the bank is well inside. And nine percent of forty-nine, keyed as forty-nine times zero point zero nine, gives a capital charge of four point four one crore rupees.
[1193] Step three: who handles that twelve lakh stop-loss breach, and can chief dealer Mohan waive it?
[1204] The Mid Office records the breach and escalates it outside the treasury line. Mohan heads the Front Office; he cannot waive or bury a Mid Office report.
[1213] Step four: can Mohan sign the counterparty confirmation himself to beat the settlement cut-off?
[1223] No. Only the independent Back Office confirms deals, except those matched through CCIL. No dealer, chief dealer included, signs a confirmation.
## Chapter 4 · Risks in forex dealing and the RBI Alert List
[1234] Final part of the session: risks behind every dealing screen. One number to carry over from gap limits: up to how many times total capital may the Board fix the Aggregate Gap Limit?
[1249] Six times total capital. Now let us map each dealing-room risk clearly.
[1255] Exchange risk comes from adverse currency moves on open positions, and gap risk from maturity mismatches in forwards, swaps, and deposits.
[1264] Credit risk has two halves: pre-settlement risk is replacement cost, meaning the extra cost of re-booking the trade at today's worse rate if the other side defaults before settlement, while settlement risk loses full principal across time zones.
[1279] That settlement principal risk is called Herstatt Risk, named after a German bank failure where counterparties paid one leg across time zones and never received the other. How do banks eliminate Herstatt Risk under Basel guidance?
[1297] Through Payment-versus-Payment settlement, such as CLS, Continuous Linked Settlement Bank, where one currency moves only if the other moves at the same instant. In India, CCIL guarantees settlement.
[1311] Liquidity risk covers funding and market shortages; operational risk covers system breakdowns, fat-finger errors, and misconduct, reduced by straight-through processing where trades flow automatically from screen to settlement with zero manual re-typing.
[1327] Legal risk, from unenforceable contracts or netting clauses, is cut using standard international master agreements backed by corporate Board resolutions.
[1336] Keep the three names straight: ISDA, the International Swaps and Derivatives Association, for derivatives; IFEMA, the International Foreign Exchange Master Agreement, for forex; and ICOM, the International Currency Options Market, for options.
[1353] Finish with country risk, sovereign risk of government default, and systemic risk of market contagion.
[1360] One practical counter warning before we finish: under RBI's twenty twenty-five Electronic Trading Platforms Directions, no trading platform may operate in India without prior RBI authorisation.
[1374] Residents may trade forex only with Authorised Persons on RBI-authorised platforms or recognised exchanges; sending margin overseas under the Liberalised Remittance Scheme, or LRS, is strictly banned.
[1388] RBI publishes an Alert List of unauthorised forex platforms. Many customers assume that if an app is not on that Alert List, it must be RBI-authorised.
[1401] Wrong. The Alert List is non-exhaustive; absence from the list never implies authorisation, so always verify directly on RBI's official authorised lists.
[1413] Check these risk rules. First, which settlement mechanism eliminates Herstatt principal risk?
[1424] Payment-versus-Payment settlement, because both currency legs settle simultaneously.
[1432] Second, which international master agreements cut legal risk in forex and derivatives?
[1442] ISDA, IFEMA, and ICOM.
[1448] Third, can a resident remit margin under LRS to an overseas forex platform?
[1457] No, it is prohibited under FEMA. So pre-settlement loses replacement cost. Settlement or Herstatt risk loses the full principal, until Payment-versus-Payment removes it. ISDA and IFEMA cut legal risk. And a name missing from RBI's Alert List does not mean that the platform is authorised.
## Close
[1478] Return to Arjun at Kaveri Commercial Bank. His manager signing confirmations broke functional separation; only independent Back Office staff may confirm deals.
[1489] Two mixed checks across tonight's rules. First, suppose a bank's brokered securities turnover is one thousand crore rupees and direct non-brokered deals are five hundred crore. What is the five percent single-broker cap?
[1513] Fifty crore rupees, five percent of the one thousand crore brokered turnover only, excluding direct deals.
[1523] Second, a dealer skips annual leave for two full years. Which internal control rule did the bank breach?
[1534] The mandatory continuous annual leave of at least two weeks under RBI's Internal Control Guidelines, backed by dealer rotation, designed to uncover concealed positions.
[1545] Five questions now, the way recent papers ask them: statements, negative wording, and a typed numerical.
[1553] Question one, three statements. One: the Front Office executes trades within delegated limits. Two: the Mid Office monitors risk, compliance, and stop-loss limits. Three: the Back Office confirms, settles, and reconciles Nostros. Which statements are correct?
[1577] All three. RBI's internal control rules split dealing, independent oversight, and settlement cleanly across the three offices.
[1586] Question two: in a bank's treasury dealing room, who generally heads the Front Office?
[1596] The chief dealer, working within Board-approved limits, apart from the Mid and Back Offices.
[1601] Question three, pick the item that is not part of the Mid Office's job: A, monitoring stop-loss limits; B, tracking regulatory compliance; C, confirming deals with counterparties; or D, sending risk MIS to ALCO. Which option is it?
[1624] Option C. Confirming deals belongs strictly to the Back Office; the Mid Office watches risk, limits, and compliance.
[1632] Question four, no options. A bank with total capital of one thousand two hundred crore rupees closes long ninety-five crore in dollars and long forty-five crore in Swiss francs, and short one hundred and ten crore in euros and short sixty-five crore in yen. What are its shorthand open position and its maximum Board limit, in crore?
[1669] One hundred and seventy-five crore, and three hundred crore. Longs total one hundred and forty crore, shorts total one hundred and seventy-five crore, so the higher side is one hundred and seventy-five; twenty-five percent of one thousand two hundred crore is three hundred crore.
[1684] Question five, pick the statement that is not true: A, Payment-versus-Payment removes Herstatt risk; B, ISDA and IFEMA cut legal risk; C, LRS margin remittances to overseas forex platforms are banned; or D, settlement risk is only the replacement cost of the deal. Which option is it?
[1712] Option D. Replacement cost is pre-settlement risk; settlement, or Herstatt, risk can lose the full principal.
[1720] Four parts went up on the board tonight. Say each one out loud before we wrap up.
[1730] Organisation, Three Offices, Dealer Limits, and Forex Risks. You already worked full Value at Risk calculations back in Module B.
[1740] The three walls once more: Front trades, Mid reports outside the treasury head, and Back confirms every deal.
[1747] Separate Nostro cash from currency exposure, never net longs against shorts in shorthand, and expect daylight limits to sit above overnight.
[1757] Remember the Board fixes the net overnight open position limit up to twenty-five percent and AGL up to six times capital, the onshore rupee open position stops at one hundred million dollars, and old Nostro debits over two years take full provision.
[1775] Finally, Payment-versus-Payment shuts down Herstatt principal risk, master agreements shut down legal risk, and a clean Alert List search never proves an app is authorised.
[1787] Before our next session, try one multi-currency position sum on paper: in dollars, opening long twelve million, buy eighteen million, sell twenty-two million, at closing rate eighty-five rupees.
[1801] Add euro short four million at ninety-two rupees, and pound short three million at one hundred and eight rupees, and find the overall open position in crore rupees.
[1812] And one thought to carry into our next class: when a bank's treasury needs overnight rupee cash at four p.m., which money-market instruments can it tap within minutes?
[1825] So nobody in that room can hide a trade any more. Rest well. Next class, we go into the money market.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
