# Write the notes of one class: CAIIB Bank Financial Management · class C01b: Front, Mid and Back Office, Open Position Limits and Forex Risks · 2027-01-01 20:23 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   (its first line: "Answer them on paper first. The next page has the answers."), "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
4. **Letters are large, so a page holds little.** Together the blocks of one page hold at most 95 words (a page with a picture or a sum at most 70). Split an idea rather than fill a page.
   Each page has a heading of at most 30 letters that says the idea ("TT sits next to the market"), not a label ("Concept 1").
5. Sums: a basic calculator only. KEYS go from left to right, one number or sign a key, and must give exactly the answer written. Money as ₹34,10,876, dollars as 40,000 dollars or USD 40,000.
6. Every trap block names the wrong idea and why it is wrong. At least three in the notes.

## The form: one JSON file, exactly like the example below
Blocks you may use (each is one object in "b"): {"p": "text"} · {"key": "the one line to remember"} · {"trap": "text"} · {"head": ["…","…"], "row": [["…","…"], …]} a table of two or three columns, 3 to 7 rows ·
{"map": {"root": "…", "arms": [["name", ["leaf", …]], …]}} 4 or 6 arms, 2 or 3 leaves each, a leaf at most 8 words · {"sides": [["small line", "Big words", "text"], ["…", "…", "…"]]} two things against each other ·
{"rungs": [["name", "figure or word", "why"], …], "mid": 2} a ladder or an order, top first, 3 to 6 rungs ("mid" = the number of the rung in the middle, counted from 0; leave it out if there is none) ·
{"calc": {"t": "what we work out", "keys": ["85.40","×","0.9995","="], "a": "85.3573", "note": "only if needed"}} · {"steps": [["Step", "what to do"], …]} · {"ask": ["…", …]} numbered questions or answers · {"gaps": [["question", "short answer"], …]}
**Two stars** make words bold. Inside a text use only ’ “ ” as quote marks, never the straight one. "at" is the second of the video where the idea begins, taken from the lines below. "line" on top: at most 12 words, what the reader can do after this class. "title": at most 45 letters.
"id": "C01b", "video" and "rule" exactly as: {"video": "YvQBNcFaadY", "rule": "Rules as at 31 December 2026"}

Save it as **from_gemini.md** in this folder: the JSON and nothing else before it; under it a line "MODEL:" with which Gemini and model you are, and a line "DOUBTS:" with anything in the class you think is wrong.
Write it yourself, page by page; do not write a program for it. Before you save, read each page as the student: is it clear without the video? Is each sum right, key by key? Is every important point of the class there?

## The example: another class, as it should look (do not copy its words)
{"id": "A01", "title": "Forex buying and selling rates", "line": "Pick the side, build the four rates, name the rate for any deal.", "video": "…", "rule": "FEDAI Rules, 10th edition, as at 31 Dec 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Whose price? The bank’s", "arms": [
      ["Which side?", ["In: the bank buys", "Out: the bank sells", "B for buying, B for below"]],
      ["Which rung?", ["TT: money moves together", "Bill means burden: one rung further out", "Collection means TT buying"]],
      ["Which margin?", ["The bank sets its own", "Buying: taken off the bid", "Selling: added to the ask, then the bill margin on TT selling"]],
      ["Deal undone?", ["Flip the side, on TT", "Unpaid import bill: no flip", "A booked contract beats the board"]]]}}]},
  {"t": "Which side of the counter?", "at": 79, "b": [
    {"p": "The rate on the board is the **bank’s** price, not the customer’s. So ask one thing: is the foreign currency coming in, or going out?"},
    {"sides": [["Dollars come in", "Bank buys", "It pays fewer rupees. An exporter’s bill, money a son sends home."], ["Dollars go out", "Bank sells", "It takes more rupees. College fees abroad, an importer paying his supplier."]]},
    {"key": "B for buying, B for below: the buying rate is the lower number."},
    {"trap": "“The father is **buying** dollars, so he gets the buying rate.” No. His dollars leave the bank, so the bank sells. He pays the higher rate."}]},
  {"t": "The ladder: five rungs", "at": 235, "b": [
    {"p": "Market today: 85.40 bid, 85.42 ask. The bank adds its own margin on both sides."},
    {"rungs": [["Bill selling", "85.6337", "Import bill: documents to handle"], ["TT selling", "85.5054", "Money goes out, nothing more to do"], ["Market", "85.40 / 85.42", "Bid and ask. The gap is the spread: 2 paise"], ["TT buying", "85.3573", "Dollars already in the Nostro"], ["Bill buying", "85.2719", "Bank pays now, dollars come weeks later"]], "mid": 2},
    {"key": "TT sits next to the market. Bill means burden, so one rung further out."}]},
  {"t": "Build the two buying rates", "at": 509, "b": [
    {"p": "Turn the margin into a multiplier: divide it by 100, then take it from 1. Both buying rates come off the **bid**."},
    {"calc": {"t": "TT buying, margin 0.05%", "keys": ["85.40", "×", "0.9995", "="], "a": "85.3573"}},
    {"calc": {"t": "Bill buying, margin 0.15%", "keys": ["85.40", "×", "0.9985", "="], "a": "85.2719"}},
    {"p": "The exporter’s bill of 40,000 dollars, bought today:"},
    {"calc": {"t": "Rupees for the exporter", "keys": ["40000", "×", "85.2719", "="], "a": "₹34,10,876", "note": "Before the interest for the waiting days, which is charged separately."}}]},
  {"t": "Build the two selling rates", "at": 475, "b": [
    {"p": "Selling is a staircase. First the ask becomes TT selling. Then bill selling is built **on TT selling**."},
    {"calc": {"t": "TT selling, margin 0.10%", "keys": ["85.42", "×", "1.001", "="], "a": "85.50542", "note": "On the board: 85.5054. Carry the full figure to the next step."}},
    {"calc": {"t": "Bill selling, margin 0.15%", "keys": ["85.50542", "×", "1.0015", "="], "a": "85.6337"}},
    {"calc": {"t": "The father’s 18,000 dollars", "keys": ["18000", "×", "85.5054", "="], "a": "₹15,39,097.20"}},
    {"trap": "85.5481 means you added the bill margin to the ask. If a question names another base, follow the question."}]},
  {"t": "Which rate for which deal", "at": 694, "b": [
    {"row": [["Money received from abroad", "TT buying"], ["Export bill bought, discounted or negotiated", "Bill buying"], ["Export bill sent on collection, once the dollars arrive", "TT buying"], ["Money sent abroad", "TT selling"], ["Advance payment for an import", "TT selling"], ["Import bill paid (retired)", "Bill selling"], ["Any of these with a forward contract", "The contract rate"]], "head": ["The deal", "The rate"]},
    {"trap": "Collection looks like a bill, so many write bill buying. But the bank pays only after the money has come. It waits for nothing: **TT buying**."}]},
  {"t": "When a deal goes wrong", "at": 809, "b": [
    {"key": "Undo means flip, on TT."},
    {"row": [["Export bill bought, buyer does not pay", "TT selling"], ["His dollars come after all", "TT buying, or the contract rate"], ["Forward purchase contract cancelled on its date or after", "TT selling"], ["Forward sale contract cancelled on its date or after", "TT buying"], ["Import bill paid under an LC, importer does not pay", "Bill selling, or the contract rate"]], "head": ["What happened", "The rate"]},
    {"p": "The last row is **not** an undo: the bank did sell the dollars, and the sale stands."},
    {"p": "Turning unpaid dollars into a rupee debt is called **crystallisation**. Each bank’s own policy sets the day; in a sum, the case gives it."}]},
  {"t": "One full case, as asked today", "at": 1110, "b": [
    {"p": "An importer retires a bill for **25,000 dollars**. No forward contract. Market 84.60 / 84.64. Margins: TT selling 0.15%, bill selling 0.20%, TT buying 0.05%."},
    {"steps": [["Side and rung", "Dollars go out, import bill: bill selling."], ["TT selling", "84.64 × 1.0015 = 84.76696"], ["Bill selling", "× 1.002 = 84.9365"], ["Rupees", "25,000 × 84.9365 = **₹21,23,412.50**"]]},
    {"trap": "The TT buying margin is given only to tempt you. And 84.8093 is the planted option: the bill margin put straight on the ask."}]},
  {"t": "Your turn: six questions", "at": 1255, "b": [
    {"p": "Answer all six on paper first. The next page has the answers."},
    {"ask": ["Market 84.60 / 84.64, TT buying margin 0.05%. A customer receives 10,000 dollars. How many rupees?", "An exporter cancels his forward purchase contract on the due date. Which rate?", "True or false: FEDAI fixes the margin banks charge.", "The bank negotiates an export bill today. Which rate?", "Bill selling margin 0.20%. What do you multiply TT selling by?", "Which rate is the lowest on the board, and why?"]}]},
  {"t": "The answers, with the reason", "at": 1255, "b": [
    {"ask": ["**₹8,45,577.** Dollars come in, already in the Nostro: 84.60 × 0.9995 = 84.5577, then × 10,000.", "**TT selling.** The bank had agreed to buy, so it undoes that by selling.", "**False.** FEDAI says which rate fits which deal. Each bank sets its own margin.", "**Bill buying.** The bank pays now and waits weeks for the dollars.", "**1.002.** Divide the percent by 100 and add it to 1.", "**Bill buying.** The bank carries the bill until the money arrives, so it pays least."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1428, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [["Dollars in, dollars out?", "In: buys. Out: sells"], ["Which number is buying?", "The lower one"], ["Five rungs, top first?", "Bill selling, TT selling, market, TT buying, bill buying"], ["Bill selling is built on?", "TT selling, not the ask"], ["0.15% up, 0.15% down?", "× 1.0015, × 0.9985"], ["Export bill on collection?", "TT buying"], ["A deal is undone?", "Flip the side, on TT"], ["Unpaid import bill?", "No flip: bill selling"], ["He has a booked contract?", "The contract rate"]]}]}
 ]}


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
