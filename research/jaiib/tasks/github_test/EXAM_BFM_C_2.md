# EXAM_BFM_C_2: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_C_2.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

You are a student of **CAIIB Bank Financial Management (BFM)**, paper in May 2027 (rules as at 31 December 2026). You know **only** what the classes below say. You have never read anything else on these topics.
Below are first the spoken words of some classes, then questions that students remember from real papers. Some are only a topic ("case on RWA with CCF"): then ask yourself whether you could solve such a question with what the class taught.

**Answer every question from the classes alone.** Do not use what you know yourself, do not search. If the classes do not give it, that is the most useful answer you can write.

One ```csv block, a row for every question in order, first row exactly: `no,answer,class and line,how sure,what was missing`
- `answer`: short, with the figure. For a sum with figures: the result. For a topic: the rule or method in one line.
- `class and line`: such as `B05 N060`. Look it up; the words must really be there.
- `how sure`: `SURE` (the class says it), `HALF` (I had to put pieces together, or only part is taught), `NOT TAUGHT` (no line gives it), `UNREADABLE` (the question itself makes no sense).
- `what was missing`: only for HALF and NOT TAUGHT: what the class should have said, in one line.
Quotation marks round every field with a comma in it.

After the block: the five questions where the class **could mislead** me (its words point to a wrong option, or two classes say different things), with line numbers; and the three topics where I would lose most marks.

## The classes

### Class C01b

**Warm-up**
N001: Three p.m. inside Kaveri Commercial Bank's Mumbai dealing room. Dealer Arjun books a large dollar forward trade, and to beat the settlement cut-off, Arjun's own dealing-room manager signs and sends the counterparty confirmation.
N002: Pause for a second: did that manager just save the bank time, or trigger a serious RBI control breach?
(pause 4 seconds)
N003: That is a major red flag, and we will see why in a moment. First, to close last class's six-month arbitrage sum on two lakh dollars at spot eighty-four and forward eighty-five:
N003a: Seven percent rupee investment yields one crore seventy-three lakh eighty-eight thousand rupees, while four percent dollar repayment costs one crore seventy-three lakh forty thousand rupees, leaving a net gain of forty-eight thousand rupees.
N004: One short recall before we step onto the desk: is FEDAI, the Foreign Exchange Dealers' Association of India, a statutory regulator or a self-regulatory association?
(pause 4 seconds)
N005: A self-regulatory association of authorised dealer banks, set up in nineteen fifty-eight.
N006: Treasury organisation, functional segregation, and RBI's twenty twenty-six rupee limit rules have shown up across recent exam cycles.
N007: Tonight we walk through four parts: how treasury is organised, the three offices, dealing-room limits, and forex risks.

**Opening**
N010: If you wondered whether having the dealing manager sign confirmations just speeds things up, keep watching; RBI draws a hard wall right between trading and confirming.

**Chapter 1 · Two ways to organise the treasury**
N011: Start with where treasury sits inside a bank. Under Accounting Standard seventeen on segment reporting, treasury is one of four primary reportable business segments.
N012: It holds the entire investment portfolio plus money-market and forex operations, headed by a senior executive.
N013: Banks organise treasury either as a Head Office department or as a specialised treasury branch. What separates the two?
(pause 4 seconds)
N014: A Head Office department does not keep its own branch books; a specialised treasury branch runs its own General Ledger and profit-and-loss account.
N015: A specialised branch is usually an Authorised Dealer branch, settling directly with market counterparties, clearing corporations, and RBI.
N016: Large banks prefer a specialised branch for clean profit tracking; smaller banks often use a department.
N017: Either way, the Board approves the Investment Policy and risk policy, while support units back up the dealing desk daily.
N018: Those support units cover the investment cell, accounts, IT systems, and market connectivity through SWIFT, RTGS, NEFT, and CCIL, India's central clearing house that guarantees settlement.
[MIND MAP ON SCREEN: node "Organisation" [F3]]
N019: Test that organisation split before we enter the dealing room. Under Accounting Standard seventeen, which portfolio must always sit inside the Treasury business segment?
(pause 4 seconds)
N020: The bank's entire investment portfolio.
(pause 3 seconds)
N020a: And which treasury form maintains its own General Ledger and settles directly with counterparties and RBI?
(pause 4 seconds)
N021: The specialised treasury branch, because it operates as an independent accounting and Authorised Dealer unit.
N022: Department or specialised branch, the Board sets policy and support units power connectivity.

**Chapter 2 · Front, mid, and back office**
N023: Now step inside the dealing room itself. Before any dealer touches a screen, who approves a commercial bank's comprehensive Investment Policy?
(pause 4 seconds)
N024: The Board of Directors. Now step inside the desk, where one cardinal rule protects the bank: strict functional segregation.
N025: RBI's twenty twenty-five Investment Directions mandate four-way separation: trading, settlement, monitoring and control, and accounting.
N026: In forex dealing, RBI's Internal Control Guidelines split the department into three distinct offices: Front Office, Mid Office, and Back Office.
N027: At a branch, people sometimes picture Back Office as simple filing and Mid Office as another trading desk. Both pictures are wrong.
N028: Front Office is the dealing room: dealers execute trades and primary-auction bids strictly within delegated limits.
N028a: Who generally heads the Front Office?
(pause 3 seconds)
N028c: In most banks, the chief dealer, who runs the dealers and their delegated limits day to day.
N028b: Dealing-room roles and who heads the Front Office came up more than once in December twenty twenty-five, and again in June twenty twenty-six.
N029: Deals go on serially numbered deal slips or automated systems straight to Back Office; dealers never touch accounting or settlement.
N030: Mid Office is the independent risk and compliance watch. It tracks dealer limits, stop-loss triggers, and mark-to-market valuation, meaning revaluing positions at today's market prices.
N030b: Mid Office also oversees accounting policies and sends Management Information System or MIS reports to top management and the Asset-Liability Committee, or ALCO.
N030a: Notice how stop-loss works: the Board approves the overall risk policy, while Mid Office administers the stop-loss limits, watches triggers, and escalates any breach on its own. So when an exam question asks who handles stop-loss limits, pick the Mid Office.
N031: Now test a favourite exam trap: should the Mid Office report to the Head of Treasury?
(pause 4 seconds)
N032: Never. Mid Office must report outside the Head of Treasury, because risk oversight cannot sit under the person who profits from trading.
N033: Under RBI's twenty twenty-five Governance Directions, the Chief Risk Officer reports directly to the MD and CEO or the Board Risk Committee, with zero business targets.
N034: Mid Office, Back Office, and audit pay stays independent of trading profits and weighted toward fixed pay.
N035: Back Office is the operations engine: it handles independent counterparty confirmation, value-date settlement, accounting, and Position and Funds Registers.
N035a: Back Office also reconciles Nostro accounts, our bank's foreign-currency accounts abroad, alongside Public Debt Office or PDO government-bond accounts, and flags operational or rate breaches.
N036: Keep this boundary sharp: Back Office confirms deals independently, and Mid or Back Office values positions, never the dealer.
N036a: The Front-versus-Back-Office line was asked as early as June twenty twenty-three, and in December twenty twenty-five it came back as a full dealing-room case study.
N036b: Recent papers often hide these duties inside multi-statement questions. Watch for one swapped phrase: trade confirmation or Nostro reconciliation handed to Front Office, or trade execution handed to Mid Office.
N037: Look back at Arjun at Kaveri Commercial Bank. When his dealing-room manager signed the counterparty confirmation, Front Office and Back Office collapsed under one boss.
N038: RBI rules state dealers may never sign confirmations, except deals matched automatically through CCIL; Back Office verifies and fixes discrepancies the very same day.
N039: If Mid Office breach reports are also ignored, that structural control failure invites off-market rates, unauthorised positions, and hidden losses.
N040: Good dealers need calm judgment under stress, strict limit discipline, owning mistakes early, and checked background and integrity.
[MIND MAP ON SCREEN: node "Three offices" [F12]]
N040a: Every dealer must also sign written undertakings under the FEDAI and FIMMDA, Fixed Income Money Market and Derivatives Association of India, Codes of Conduct.
N041: Put those three offices to work right away. Which office independently confirms forex trades with the counterparty bank?
(pause 4 seconds)
N042: Back Office, because dealers may never sign confirmations.
(pause 3 seconds)
N042a: Second, to whom must Mid Office and the Chief Risk Officer never report?
(pause 4 seconds)
N043: The Head of Treasury or any business vertical.
(pause 3 seconds)
N043a: Third, which office monitors stop-loss limits and mark-to-market valuation?
(pause 4 seconds)
N044: Mid Office monitors risk, stop-loss, and valuation, while Back Office also flags operational or rate breaches.
N045: Keep one plain line for the three offices: Front deals, Mid watches risk independently outside the Head of Treasury, and Back confirms, settles, and reconciles; no dealer ever signs a confirmation.

**Chapter 3 · The dealing room's positions, limits, and controls**
N046: Now move from people to numbers and limits. Before we open the position sheet, why is control-function staff pay weighted toward fixed compensation?
(pause 4 seconds)
N047: So short-term trading profits cannot compromise their independence. Now let us examine the dealing room's daily numbers, limits, and controls.
N048: Separate two terms Back Office updates continuously: Funds Position and Currency Position. They measure different risks.
N049: Funds Position tracks Nostro cash liquidity for value-date settlements; Currency Position tracks net exchange-rate exposure across spot, forwards, and options.
N050: Purchases above sales mean Overbought or Long; sales above purchases mean Oversold or Short; equal means Square.
N051: Let us work one net currency position step by step. Kaveri Commercial Bank opens the day Overbought four point five zero million dollars.
N052: Four deals hit the desk: buy three point two million from an exporter, sell five point eight million to an importer, buy two point six million spot, and sell one point five million forward.
N053: Add buys and subtract sales: four point five plus three point two minus five point eight plus two point six minus one point five equals plus three million dollars.
N054: Double-check by totals: total longs of ten point three zero minus total shorts of seven point three zero equals plus three million dollars. Never drop the opening balance or the forward leg.
N055: Your turn on euros, and jot the four figures down or pause if you like: the desk opens oversold two million euros, buys four point five million, sells six point two five million, and buys one point two five million. What is the closing position?
(pause 12 seconds)
N056: Buys total five point seven five million; sells plus the opening short total eight point two five million. Net closing position is minus two point five zero million euros, oversold.
(pause 3 seconds)
N057: Now try the shorthand method and RBI's regulatory cap. Suppose a bank has Total Capital of two thousand crore rupees.
N058: Its end-of-day positions in crore rupees are: dollar long one hundred and eighty, euro long seventy, pound short one hundred and forty, and yen short one hundred and sixty.
N059: Two things to find: the overall net open position by the shorthand method, and the highest limit the Board may set for it. Write both down.
(pause 15 seconds)
N060: Add longs together: one hundred and eighty plus seventy gives two hundred and fifty crore. Add shorts together: one hundred and forty plus one hundred and sixty gives three hundred crore. Shorthand never nets longs against shorts.
N061: Take the higher of the two sides: three hundred crore rupees. RBI caps the Net Overnight Open Position Limit, NOOPL, at twenty-five percent of total capital. Twenty-five percent of two thousand crore is five hundred crore, so the bank sits comfortably inside the cap.
N062: Keep the authority clear: the bank's Board, not RBI case by case, fixes dealer limits, and reports the net overnight open position limit and the Aggregate Gap Limit, or AGL, to RBI through CIMS, RBI's Centralised Information Management System.
N063: Dealers work under deal-size, currency-wise, counterparty, stop-loss, daylight, and overnight limits.
N063a: A stop-loss limit is the most loss a dealer may run before he must close the position.
N064: Daylight limit caps the largest open position at any moment during trading hours; overnight limit caps what remains open at close of business. Which limit is larger?
(pause 4 seconds)
N064a: Daylight is larger: during market hours dealers actively watch and square positions, whereas overnight markets abroad move while our desk is closed.
N064b: Tie those two ideas together: Funds position tracks Nostro cash, currency position tracks exchange-rate exposure, shorthand never nets longs against shorts, and daylight limits always sit above overnight.
N065: Now two current twenty twenty-six rules. RBI's direction of twenty-seven March twenty twenty-six caps onshore deliverable Net Open Position in Indian Rupees, or NOP INR, at one hundred million US dollars at the end of each day.
N065a: And since June twenty twenty-six, swaps struck with RBI under its special swap windows for FCNR B deposits, External Commercial Borrowings, and overseas borrowings stay outside that cap.
N067: Also note one issued rule coming into force on the first of April twenty twenty-seven: RBI revamps how the open position is computed, while the forex capital charge stays at nine percent.
N068: Next, the Board-approved Aggregate Gap Limit, which caps maturity mismatches across foreign-currency cash flows, cannot exceed six times total capital.
N068a: Banks with strong risk models may replace that gap limit with Board-approved PV zero one, meaning how much a portfolio moves for a one-hundredth-of-a-percent rate shift, and Value at Risk or VaR limits.
N069: Head Office reports daily forex turnover in Form FTD and gaps, positions, and cash balances in Form GPB through CIMS by the next working day.
N070: Securities trades per approved broker are capped at five percent of annual brokered turnover; Primary Dealers are exempt, and brokers never settle deals.
N071: On daily dealing-room hygiene, keep four controls together: Electronic Data Processing or EDP access set by non-dealers, auto-stamped trade times, two-month voice recordings, and compulsory continuous annual leave for dealers of at least two weeks.
N072: On periodic checks, run rate-scan reports to spot off-market deals, monthly FEDAI revaluation, monthly concurrent audit, and an annual dealing-room system audit.
N073: And on real-time Nostro reconciliation, remember two strict timelines: unreconciled debits over two years need full provision, while unreconciled credits over three years move to a Blocked Account.
[MIND MAP ON SCREEN: node "Dealer limits" [F31]]
N074: Check these limit numbers before our full case. What is the twenty twenty-six end-of-day cap on onshore deliverable NOP INR?
(pause 4 seconds)
N075: One hundred million US dollars at day end.
(pause 3 seconds)
N075a: Second, who fixes the net overnight open position limit, and what is its regulatory ceiling?
(pause 4 seconds)
N076: The bank's Board fixes it, capped at twenty-five percent of total capital.
(pause 3 seconds)
N076a: Third, after how many years do unreconciled Nostro debits require full provision?
(pause 4 seconds)
N077: Over two years, while credits over three years move to Blocked Account. So the Board sets NOOPL within twenty-five percent and AGL within six times capital. The onshore rupee open position caps at one hundred million dollars. And unreconciled Nostro debits over two years take full provision, while credits over three years go to Blocked Account.
N077a: Now let us work a full dealing-room case in recent exam style. Kaveri Commercial Bank has total capital of one thousand six hundred crore rupees and a specialised treasury branch in Mumbai. Chief dealer Mohan heads its Front Office; Mid Office reports to the Chief Risk Officer; Back Office handles confirmations and Nostro reconciliation.
N077b: The desk opens overbought six million dollars, buys fourteen million from exporters, sells eleven million to importers, and sells five million two months forward, with the closing dollar rate at eighty-five rupees.
N077l: In two other currencies, the desk closes oversold three million euros at ninety rupees, and oversold two million pounds at one hundred and ten rupees.
N077c: Just before close, a dealer breaches his dollar stop-loss by twelve lakh rupees, and asks Mohan to sign the counterparty confirmation himself so the deal settles before the cut-off.
N077d: Step one: find the closing dollar position in million dollars, and convert it into crore rupees.
(pause 12 seconds)
N077e: Six plus fourteen minus eleven minus five gives plus four million dollars, overbought. Multiply four by eighty-five and divide by ten, because ten million make one crore, giving thirty-four crore rupees. Remember the forward sale always counts.
N077f: Step two: find the overall net open position by the shorthand method, the Board's maximum N O O P L cap, and the nine percent forex capital charge.
(pause 15 seconds)
N077g: Longs are thirty-four crore in dollars. Shorts are three times ninety over ten, twenty-seven crore in euros, plus two times one hundred and ten over ten, twenty-two crore in pounds, totalling forty-nine crore.
N077m: Take the higher side with no netting: forty-nine crore rupees. Twenty-five percent of one thousand six hundred crore gives a cap of four hundred crore, so the bank is well inside. And nine percent of forty-nine, keyed as forty-nine times zero point zero nine, gives a capital charge of four point four one crore rupees.
N077h: Step three: who handles that twelve lakh stop-loss breach, and can chief dealer Mohan waive it?
(pause 5 seconds)
N077i: The Mid Office records the breach and escalates it outside the treasury line. Mohan heads the Front Office; he cannot waive or bury a Mid Office report.
N077j: Step four: can Mohan sign the counterparty confirmation himself to beat the settlement cut-off?
(pause 4 seconds)
N077k: No. Only the independent Back Office confirms deals, except those matched through CCIL. No dealer, chief dealer included, signs a confirmation.

**Chapter 4 · Risks in forex dealing and the RBI Alert List**
N078: Final part of the session: risks behind every dealing screen. One number to carry over from gap limits: up to how many times total capital may the Board fix the Aggregate Gap Limit?
(pause 4 seconds)
N079: Six times total capital. Now let us map each dealing-room risk clearly.
N080: Exchange risk comes from adverse currency moves on open positions, and gap risk from maturity mismatches in forwards, swaps, and deposits.
N081: Credit risk has two halves: pre-settlement risk is replacement cost, meaning the extra cost of re-booking the trade at today's worse rate if the other side defaults before settlement, while settlement risk loses full principal across time zones.
N082: That settlement principal risk is called Herstatt Risk, named after a German bank failure where counterparties paid one leg across time zones and never received the other. How do banks eliminate Herstatt Risk under Basel guidance?
(pause 4 seconds)
N083: Through Payment-versus-Payment settlement, such as CLS, Continuous Linked Settlement Bank, where one currency moves only if the other moves at the same instant. In India, CCIL guarantees settlement.
N084: Liquidity risk covers funding and market shortages; operational risk covers system breakdowns, fat-finger errors, and misconduct, reduced by straight-through processing where trades flow automatically from screen to settlement with zero manual re-typing.
N085: Legal risk, from unenforceable contracts or netting clauses, is cut using standard international master agreements backed by corporate Board resolutions.
N085a: Keep the three names straight: ISDA, the International Swaps and Derivatives Association, for derivatives; IFEMA, the International Foreign Exchange Master Agreement, for forex; and ICOM, the International Currency Options Market, for options.
N086: Finish with country risk, sovereign risk of government default, and systemic risk of market contagion.
N087: One practical counter warning before we finish: under RBI's twenty twenty-five Electronic Trading Platforms Directions, no trading platform may operate in India without prior RBI authorisation.
N088: Residents may trade forex only with Authorised Persons on RBI-authorised platforms or recognised exchanges; sending margin overseas under the Liberalised Remittance Scheme, or LRS, is strictly banned.
N089: RBI publishes an Alert List of unauthorised forex platforms. Many customers assume that if an app is not on that Alert List, it must be RBI-authorised.
(pause 3 seconds)
N090: Wrong. The Alert List is non-exhaustive; absence from the list never implies authorisation, so always verify directly on RBI's official authorised lists.
[MIND MAP ON SCREEN: node "Forex risks" [F39]]
N091: Check these risk rules. First, which settlement mechanism eliminates Herstatt principal risk?
(pause 4 seconds)
N092: Payment-versus-Payment settlement, because both currency legs settle simultaneously.
(pause 3 seconds)
N092a: Second, which international master agreements cut legal risk in forex and derivatives?
(pause 4 seconds)
N093: ISDA, IFEMA, and ICOM.
(pause 3 seconds)
N093a: Third, can a resident remit margin under LRS to an overseas forex platform?
(pause 4 seconds)
N094: No, it is prohibited under FEMA. Keep this summary sharp: pre-settlement loses replacement cost, settlement or Herstatt risk loses full principal until Payment-versus-Payment removes it, ISDA and IFEMA cut legal risk, and absence from RBI's Alert List never means a platform is authorised.

**Close**
N095: Return to Arjun at Kaveri Commercial Bank. His manager signing confirmations broke functional separation; only independent Back Office staff may confirm deals.
N096: Two mixed checks across tonight's rules. First, suppose a bank's brokered securities turnover is one thousand crore rupees and direct non-brokered deals are five hundred crore. What is the five percent single-broker cap?
(pause 10 seconds)
N097: Fifty crore rupees, five percent of the one thousand crore brokered turnover only, excluding direct deals.
(pause 3 seconds)
N097a: Second, a dealer skips annual leave for two full years. Which internal control rule did the bank breach?
(pause 4 seconds)
N098: The mandatory continuous annual leave of at least two weeks under RBI's Internal Control Guidelines, backed by dealer rotation, designed to uncover concealed positions.
N098a: Five questions now, the way recent papers ask them: statements, negative wording, and a typed numerical.
N098b: Question one, three statements. One: the Front Office executes trades within delegated limits. Two: the Mid Office monitors risk, compliance, and stop-loss limits. Three: the Back Office confirms, settles, and reconciles Nostros. Which statements are correct?
(pause 5 seconds)
N098c: All three. RBI's internal control rules split dealing, independent oversight, and settlement cleanly across the three offices.
N098d: Question two: in a bank's treasury dealing room, who generally heads the Front Office?
(pause 4 seconds)
N098e: The chief dealer, working within Board-approved limits, apart from the Mid and Back Offices.
N098f: Question three, pick the item that is not part of the Mid Office's job: A, monitoring stop-loss limits; B, tracking regulatory compliance; C, confirming deals with counterparties; or D, sending risk MIS to ALCO. Which option is it?
(pause 5 seconds)
N098g: Option C. Confirming deals belongs strictly to the Back Office; the Mid Office watches risk, limits, and compliance.
N098h: Question four, no options. A bank with total capital of one thousand two hundred crore rupees closes long ninety-five crore in dollars and long forty-five crore in Swiss francs, and short one hundred and ten crore in euros and short sixty-five crore in yen. What are its shorthand open position and its maximum Board limit, in crore?
(pause 15 seconds)
N098i: One hundred and seventy-five crore, and three hundred crore. Longs total one hundred and forty crore, shorts total one hundred and seventy-five crore, so the higher side is one hundred and seventy-five; twenty-five percent of one thousand two hundred crore is three hundred crore.
N098j: Question five, pick the statement that is not true: A, Payment-versus-Payment removes Herstatt risk; B, ISDA and IFEMA cut legal risk; C, LRS margin remittances to overseas forex platforms are banned; or D, settlement risk is only the replacement cost of the deal. Which option is it?
(pause 6 seconds)
N098k: Option D. Replacement cost is pre-settlement risk; settlement, or Herstatt, risk can lose the full principal.
N099: Four parts went up on the board tonight. Say each one out loud before we wrap up.
[MIND MAP ON SCREEN: blank Mind Map C branch "The desk" (4 empty slots)]
(pause 6 seconds)
N100: Organisation, Three Offices, Dealer Limits, and Forex Risks. You already worked full Value at Risk calculations back in Module B.
[MIND MAP ON SCREEN: full branch filled "Organisation · Three offices · Dealer limits · Forex risks"]
N100a: As you close your notebook, keep three clean walls in mind: Front trades, Mid reports outside the treasury head, and Back owns every confirmation.
N100b: Separate Nostro cash from currency exposure, never net longs against shorts in shorthand, and expect daylight limits to sit above overnight.
N100c: Remember the Board fixes the net overnight open position limit up to twenty-five percent and AGL up to six times capital, the onshore rupee open position stops at one hundred million dollars, and old Nostro debits over two years take full provision.
N100d: Finally, Payment-versus-Payment shuts down Herstatt principal risk, master agreements shut down legal risk, and a clean Alert List search never proves an app is authorised.
N101: Before our next session, try one multi-currency position sum on paper: in dollars, opening long twelve million, buy eighteen million, sell twenty-two million, at closing rate eighty-five rupees.
N101a: Add euro short four million at ninety-two rupees, and pound short three million at one hundred and eight rupees, and find the overall open position in crore rupees.
N102: And one thought to carry into our next class: when a bank's treasury needs overnight rupee cash at four p.m., which money-market instruments can it tap within minutes?
(pause 3 seconds)
N103: So nobody in that room can hide a trade any more. Rest well; next class, we go into the money market.

### Class C02

**Warm-up**
N001: Deccan Bank is short five hundred crore rupees overnight. Across town, Godavari Textiles holds spare cash it wants to park for three months.
N002: Do Deccan Bank and Godavari Textiles walk into the same money-market rung, or two completely different rungs?
(pause 4 seconds)
N003: Two different rungs, because banks and corporates do not share every shelf. Before we climb that ladder, two brief closures from last class: Back Office always confirms deals independently, never the dealer or Mid Office.
(pause 3 seconds)
N004: And on last class's position sum, dollar longs came to sixty-eight crore rupees while euro and pound shorts totalled sixty-nine point two crore, so the shorthand overall open position is the larger side, sixty-nine point two crore rupees.

**Chapter 1 · Call, Notice, and Term Money**
N009: Now let us walk the money-market ladder, which covers short-term funds up to one year. Start at the bottom with the unsecured interbank rungs.
[MIND MAP ON SCREEN: root node "Money market: instruments"]
N010: Three rungs sit here by tenor. Call Money is unsecured borrowing or lending overnight, repaid on the next working day.
N011: Notice Money is unsecured funds for two to fourteen days, inclusive. Term Money is fifteen days up to one year.
N012: Back to our four p.m. scene. Call Money and Notice Money are restricted strictly to banks and standalone Primary Dealers, specialist dealers authorised by RBI to underwrite government bonds.
N013: Term Money opened wider on thirty November twenty twenty-six: All India Financial Institutions, or AIFIs like NABARD and SIDBI, and most Non-Banking Financial Companies, or NBFCs, may now both borrow and lend there.
N013a: Companies may lend in Term Money, but never borrow. Payments Banks may only borrow there.
N014: So Deccan Bank borrows overnight in Call Money. Godavari Textiles cannot enter Call Money, yet it may lend its three-month surplus in Term Money.
N015: Many officers assume interbank lending is risk-free because both sides are regulated banks. Wrong: because Call, Notice, and Term Money carry zero collateral, the lender takes direct counterparty credit risk.
N017: To contain that risk, RBI sets borrowing limits, and it updated the entire table on thirty November twenty twenty-six.
N018: Older study notes still quote one hundred percent fortnightly average and one hundred and twenty-five percent single-day caps for commercial banks and Small Finance Banks.
N019: Commercial banks moved to Board-approved limits back in June twenty twenty-three, and the November twenty twenty-six directions extended that Board-limit rule to Small Finance Banks too, both within inter-bank liability norms.
N019a: Call borrowing limits came up in July twenty twenty-four, and many recall answers from that cycle still quote the superseded one hundred and one hundred and twenty-five percent rule.
N019b: So if an exam option claims a commercial bank's call borrowing is capped by RBI at one hundred percent of capital funds, recognise it as the outdated rule.
N020: Payments Banks and Regional Rural Banks do keep that one hundred percent average and one hundred and twenty-five percent single-day cap across all three markets.
N022: Co-operative Banks are capped at two percent of their previous financial year's aggregate deposits across all three markets.
N023: Standalone Primary Dealers may borrow up to two hundred and twenty-five percent of Net Owned Fund, or NOF, meaning their own core net worth, in Call and Notice Money.
N023a: In Term Money, a Primary Dealer's term borrowing plus inter-corporate deposits together stay within four hundred percent of NOF.
N023b: And eligible NBFCs may borrow in Term Money up to two hundred percent of their NOF.
N024: On the lending side, RBI sets no fixed percentage cap; each participant's Board sets internal lending limits within exposure norms.
(pause 3 seconds)
N025: Let us run one quick limit sum. A Regional Rural Bank holds capital funds of eight hundred crore rupees.
N026: Its fortnightly average cap is one hundred percent, or eight hundred crore. What is its single-day peak borrowing cap?
(pause 4 seconds)
N027: One thousand crore rupees: eight hundred times one point two five, or simply eight hundred plus one-fourth.
N028: Watch the classic slip: one hundred and twenty-five percent is the single-day peak, never the fortnightly average.
N029: Your turn. A standalone Primary Dealer has Net Owned Fund of four hundred crore rupees. What is its Call and Notice borrowing limit?
(pause 6 seconds)
N030: Nine hundred crore rupees: four hundred times two point two five, which is two hundred and twenty-five percent of four hundred.
N031: Three operational rules close this rung. Deals struck outside NDS Call, the Negotiated Dealing System for Call Money, must be reported there within fifteen minutes.
N031a: Financial Benchmarks India Limited, or FBIL, publishes overnight MIBOR, the Mumbai Interbank Outright Rate, from NDS Call trades; that rate also serves as the floating leg in India's Overnight Index Swaps, contracts where banks swap a fixed rate for the daily overnight rate.
N032: Deals rarely cancel. Notice or Term deals may end early at an agreed price; Term only after fourteen days.
N033: And the call market runs from nine a.m. to seven p.m. on business days.
[MIND MAP ON SCREEN: node "Call, Notice & Term"]
N033a: For call-money interest, multiply principal by the yearly rate and days, then divide by three hundred and sixty-five; rupee money-market deals always use a three hundred and sixty-five day year.
N034: Test these rungs before we add collateral. First, an unsecured interbank loan for ten days belongs to which market?
(pause 4 seconds)
N035: Notice Money, which runs two to fourteen days.
(pause 3 seconds)
N035a: Second, who sets a Small Finance Bank's Call borrowing limit today?
(pause 4 seconds)
N036: Its own Board, within RBI's inter-bank liability norms.
(pause 3 seconds)
N036a: Third, under the November twenty twenty-six rules, can a corporate company borrow in Term Money?
(pause 4 seconds)
N037: No. A company may only lend there.
N038: Call is overnight, Notice two to fourteen days, Term fifteen days to one year. That's the whole unsecured side.
N038a: Commercial and Small Finance Banks set Board caps, RRBs and Payments Banks keep one hundred and one hundred and twenty-five percent, and companies may only lend in Term.

**Chapter 2 · Market Repo and TREPS**
N039: Now add collateral. If Deccan Bank borrows overnight without pledging any security, which rung did it use?
(pause 3 seconds)
N040: Call Money. Now suppose Deccan Bank pledges government securities for cheaper funds. That is Market Repo.
N041: Under Section forty-five U of the RBI Act, a repo is borrowing by selling securities with an agreement to repurchase them.
N042: The buy-back price includes interest. Mirror rule: one side's repo is always the counterparty's reverse repo, which is lending.
N043: Market repos follow RBI's November twenty twenty-five Repo Directions, which exclude RBI's own Liquidity Adjustment Facility, or LAF, and Marginal Standing Facility, or MSF, windows.
N044: Tenor runs one day to one year, and the first leg settles on T plus zero or T plus one on Delivery versus Payment, meaning cash and securities change hands together.
N045: Eligible collateral covers Central and State Government securities, listed corporate bonds, Commercial Paper, Certificates of Deposit, eligible exchange-traded bond funds, called Debt ETFs, and one recent addition.
N046: Since eleven November twenty twenty-five, Municipal Debt Securities also qualify for market repo, with a minimum two percent haircut, meaning a two percent safety margin deducted from the bond's market value.
N047: Watch the sharpest repo trap. Can a bank borrow in market repo by pledging listed bonds issued by its own subsidiary?
(pause 4 seconds)
N048: Never. No participant may borrow against its own securities or a related entity's securities, whether a holding company, subsidiary, or associate.
N049: Eligible repo participants include regulated entities, listed corporates, and all five AIFIs including NaBFID, the National Bank for Financing Infrastructure and Development. Individuals and Hindu Undivided Families, or HUFs, are kept out.
N050: Let us run the haircut math. Deccan Bank pledges two hundred crore rupees of Municipal Debt Securities at the two percent minimum haircut.
N051: Two percent of two hundred crore is four crore rupees; subtracting four leaves one hundred and ninety-six crore rupees in first-leg cash.
N052: Cross-check by keying two hundred times zero point nine eight, which also gives one hundred and ninety-six crore. For Commercial Paper and Certificates of Deposit, the minimum haircut is one point five percent.
N052a: Collateralised borrowing came up in more than one shift of December twenty twenty-six as multi-step repo case blocks rather than single definitions.
N052b: Keep the sequence for those blocks clean: deduct the haircut first to get first-leg cash; compute interest as that cash times the repo rate times days over three hundred and sixty-five; then add interest back for the second-leg repurchase price.
N053: Over-the-counter repos must be reported within fifteen minutes, and borrowings via Government-security repos are exempt from CRR and SLR.
N053a: That relief is only for Government securities. If the bank borrows by a repo in corporate bonds, the money counts as a liability for CRR and SLR.
N053b: Now the case block that came again and again in December twenty twenty-six. Deccan Bank gives Government bonds with a face value of ten crore. The clean price is ninety-nine rupees. The coupon is seven point two percent, and the last coupon was fifty days ago. Haircut two percent, repo rate six percent, ten days.
N053c: Step one, the true price. The bond has earned interest for fifty days, and it goes with the bond. For Government bonds we count a year of three hundred and sixty days here. What is the price with that interest, the dirty price?
(pause 12 seconds)
N053d: Seven point two times fifty, divided by three hundred and sixty, is one rupee. Ninety-nine plus one, one hundred. So the bonds are worth exactly ten crore.
N053e: Step two, the cash today. Take off the haircut of two percent, and Deccan Bank gets nine crore eighty lakh.
N053f: Step three, the interest. Now the year has three hundred and sixty-five days, because this is money market interest. How much must the bank pay back after ten days?
(pause 14 seconds)
N053g: Interest of one lakh sixty-one thousand and ninety-six rupees. So it pays back nine crore eighty-one lakh sixty-one thousand and ninety-six.
N053h: Two different years in one sum, that is the trap. Three hundred and sixty for the bond's own interest, three hundred and sixty-five for the repo.
N054: Now meet TREPS: the Triparty Repo Dealing System. Here a third party manages collateral between borrower and lender.
N055: Clearcorp operates the dealing screen, while CCIL acts as Tri-Party Agent and Central Counterparty, stepping between buyer and seller to guarantee settlement.
N056: TREPS replaced the old Collateralised Borrowing and Lending Obligation, or CBLO, on five November twenty eighteen, with a five-lakh rupee minimum lot against eligible government securities.
[MIND MAP ON SCREEN: node "Repo & TREPS"]
N057: Check these repo rules. First, can a listed firm borrow in repo against its subsidiary's bonds?
(pause 4 seconds)
N058: No, related-entity securities are strictly barred.
(pause 3 seconds)
N058a: Second, what is the first-leg settlement cycle for a market repo?
(pause 4 seconds)
N059: T plus zero or T plus one, settled on Delivery versus Payment.
(pause 3 seconds)
N059a: Third, which older instrument did TREPS replace in twenty eighteen?
(pause 4 seconds)
N060: CBLO. On the secured side, then: market repo runs one day to one year on Delivery versus Payment, never against related-entity securities; Municipal bonds carry a minimum two percent haircut; and TREPS replaced CBLO.

**Chapter 3 · Commercial Paper and Certificate of Deposit**
N061: Moving up the ladder to money-market paper: Commercial Paper and Certificates of Deposit. One link back first: which new security became eligible for market repo in November twenty twenty-five?
(pause 4 seconds)
N062: Municipal Debt Securities. Now let us match Godavari Textiles with those two sibling instruments: Commercial Paper, or CP, and Certificate of Deposit, or CD.
N063: Clear a classic exam trap right away: an A-three rated company can issue a Certificate of Deposit. True or false?
(pause 4 seconds)
N064: False. Companies never issue CDs. Banks and AIFIs issue CDs; companies issue Commercial Paper.
N065: Under RBI's twenty twenty-four Directions, a Commercial Paper is an unsecured dematerialised promissory note issued at a discount to face value.
N066: Tenor is seven days to one year, minimum denomination is five lakh rupees and multiples of five lakh, with primary settlement within T plus four working days.
N067: Eligible CP issuers include companies, NBFCs, Infrastructure and Real Estate Investment Trusts known as InvITs and REITs, and AIFIs.
N067a: Co-operative societies and Limited Liability Partnerships, or LLPs, may also issue CP provided they have at least one hundred crore rupees of net worth.
N068: General trusts are not eligible, and every fund-based credit facility the issuer holds from banks, AIFIs, and NBFCs must be classified as Standard.
N068a: Older notes still quote a four-crore tangible net worth and a sanctioned working-capital limit for CP issuers. Today's rules have no such floor for companies: the one hundred crore net worth applies to co-ops, LLPs, and certain statutory bodies, while every fund-based facility must be Standard.
N069: The minimum credit rating is A-three. Watch this twenty twenty-four trap: old notes teach dual credit ratings when a year's issues reach one thousand crore rupees, adopting the lower rating.
N070: That dual-rating rule belonged to the superseded twenty seventeen Directions. RBI dropped it in twenty twenty-four, so only the A-three minimum stands.
N071: Every CP issue requires an Issuing and Paying Agent, or IPA, which must now be a Scheduled Commercial Bank.
N072: The issuer must fund the IPA by three p.m. on maturity with no grace period; the IPA verifies documents and reports the issue on F-TRAC, FIMMDA's trade reporting platform.
N073: Second twenty twenty-four trap: CP buyback. Old notes say thirty days; today buyback is permitted after just seven days from issue.
N074: Buyback must be offered to all investors on identical terms at prevailing market price, routed through the IPA, and extinguished immediately.
N075: CP proceeds ordinarily fund current assets and operating expenses, certified by the CEO or CFO to the IPA within three months.
N076: Call or put options, underwriting, and co-acceptance are barred, and related parties cannot invest in the CP.
N076a: If an issuer defaults on a CP, it cannot issue a fresh CP until full repayment or six months from default, whichever comes earlier.
N078: Keep this investor cap clear: total primary CP subscription by all individuals and HUFs combined cannot exceed twenty-five percent of the issue size.
N079: Your turn on the numbers. Godavari Textiles issues forty crore rupees of Commercial Paper. What is the maximum allocation to individuals and HUFs, and how many five-lakh lots is that? Stop the video here if you'd like to press the keys yourself.
(pause 12 seconds)
N080: Ten crore rupees, or two hundred lots. Twenty-five percent of forty crore is ten crore, which equals one thousand lakh; divide one thousand lakh by five lakh to get two hundred lots.
(pause 3 seconds)
N080a: One short CP yield sum pairs neatly with this theory: because a CP is bought at a discount, your percentage return is measured on the cash you actually pay. Take face value minus issue price, divide by the issue price rather than face value, multiply by three hundred and sixty-five over days, and multiply by one hundred.
N080b: Try one quickly: on a face value of one hundred rupees, a ninety-day CP issued at ninety-eight rupees forty paise gives a discount of one point six zero. Key one point six zero, divide by ninety-eight point four zero, times three hundred and sixty-five, divide by ninety, times one hundred, giving six point five nine percent a year.
N081: Now Certificates of Deposit, or CDs: negotiable, unsecured promissory notes. Only Scheduled Commercial Banks, Regional Rural Banks, and Small Finance Banks may issue bank CDs.
N082: Bank CDs run seven days to one year, while All-India Financial Institution, AIFI, CDs run one to three years.
N083: Minimum denomination is five lakh rupees, not one lakh. CDs are demat only, issued at a discount or on a fixed or floating rate, and bank CDs attract CRR and SLR.
N084: Banks cannot grant loans against CDs unless RBI specifically permits. There is no early encashment on demand; the only early exit is a buyback by the issuing bank.
N085: Watch tonight's sharpest split on CD buyback. Many older notes claim issuers can never buy back CDs before maturity.
N086: Here is the exact rule: issuing banks may buy back their CDs after seven days, offered to all investors on identical terms at market price, whereas AIFIs are strictly barred from buying back their own CDs.
[MIND MAP ON SCREEN: node "CP & CD"]
N086a: CP and CD rules, including the five-lakh minimum, tenors, and buyback lock-in, appeared across five exam cycles between February twenty twenty-two and June twenty twenty-six. Read every qualifier closely, because thirty days or one lakh often sits among the distractors.
N087: Test that CP-versus-CD split. First, Godavari Textiles holds an A-three rating, yet one of its NBFC loans is substandard. Can it issue a CP?
(pause 4 seconds)
N088: No, every fund-based facility from banks, AIFIs, and NBFCs must be Standard.
(pause 3 seconds)
N088a: Second, what is the CP buyback lock-in period today?
(pause 3 seconds)
N089: Seven days from issue.
(pause 3 seconds)
N089a: Third, can a Small Finance Bank buy back its own CD after ten days?
(pause 4 seconds)
N090: Yes, issuing banks may buy back CDs after seven days at market price offered to all investors; only AIFIs are barred.
N091: Hold the paper rung clearly: CP is corporate discount paper rated at least A-three with a bank IPA and twenty-five percent individual cap.
N091a: CD is bank or AIFI paper with no loans against it, and banks may buy back after seven days while AIFIs never can.

**Chapter 4 · Bill Rediscounting and OMOs**
N092: Final two items on the shelf: bill rediscounting and Open Market Operations. Before we start, what is the minimum denomination for both CP and CD?
(pause 3 seconds)
N093: Five lakh rupees. Suppose Deccan Bank discounted genuine trade bills and wants cash before maturity.
N094: It may rediscount them with another bank: banks may rediscount only usance bills, meaning time trade bills payable at a future date, that are held by other banks.
N095: The discount is collected up-front. Bills discounted by NBFCs qualify for rediscounting only if they arise from sales of commercial vehicles and two- or three-wheelers.
N096: Under RBI's credit-facilities directions, only genuine commercial trade bills qualify; accommodation bills, drawn just to raise finance without real underlying trade, are strictly barred.
N097: Services-sector bills are also ineligible, and banks cannot enter repo transactions using discounted or rediscounted bills as collateral.
N098: Finally, one clean rule on Open Market Operations, or OMO: RBI buys government securities outright to inject durable liquidity, and sells them outright to absorb durable liquidity.
[MIND MAP ON SCREEN: node "BRDS & OMO"]
N099: Check these last two rules. First, whose bills may a bank rediscount?
(pause 4 seconds)
N100: Genuine usance trade bills held by other banks.
(pause 3 seconds)
N100a: Second, can a bank rediscount an accommodation bill or a services-sector bill?
(pause 4 seconds)
N101: No, both are strictly barred.
(pause 3 seconds)
N101a: Third, to absorb durable liquidity through an OMO, does RBI buy or sell government securities?
(pause 4 seconds)
N102: It sells outright. Keep that top shelf clean: rediscounting takes only genuine usance trade bills held by other banks, never accommodation or services bills and never as repo collateral, while RBI buys bonds in OMO to inject liquidity and sells to absorb it.
N102a: Now let us work one full Friday afternoon case at Deccan Bank's treasury, framed like the December twenty twenty-six repo case blocks. Deal one is a fourteen-day market repo, borrowing against one hundred and sixty crore rupees of CP at six point five zero percent with a one point five percent haircut.
N102u: Deal two is one hundred and eighty crore rupees borrowed overnight in Call Money at five point eight five percent. Deal three is buying a sixty-day CP at ninety-eight rupees eighty paise.
N102b: Step one: after the one point five percent haircut, how much cash does Deccan Bank receive on the first leg of the repo?
(pause 8 seconds)
N102c: One hundred and fifty-seven point six crore rupees. Key one hundred and sixty times zero point zero one five to get a two point four crore haircut, and subtract to reach one hundred and fifty-seven point six. Cross-check with one hundred and sixty times zero point nine eight five.
N102d: Step two: compute the fourteen-day repo interest on that cash, and the second-leg repurchase price.
(pause 15 seconds)
N102e: Key one hundred and fifty-seven point six, times zero point zero six five, times fourteen, divided by three hundred and sixty-five: that is thirty-nine lakh twenty-nine thousand rupees, or zero point three nine two nine crore. Adding it back gives a second-leg repurchase price of one hundred and fifty-seven point nine nine two nine crore, or one hundred and fifty-seven crore ninety-nine lakh twenty-nine thousand rupees.
N102f: Step three: calculate one day's interest on the one hundred and eighty crore call borrowing, and state when it is repaid.
(pause 12 seconds)
N102g: Key one hundred and eighty, times zero point zero five eight five, divided by three hundred and sixty-five: that comes to two lakh eighty-eight thousand four hundred and ninety-three rupees. It is repaid on the next working day, so if Saturday is a holiday it settles on Monday and interest runs for three days.
N102h: Step four: find the annualised yield on the sixty-day CP bought at ninety-eight rupees eighty paise.
(pause 12 seconds)
N102i: Discount is one hundred minus ninety-eight point eight zero, which is one point two zero. Divide one point two zero by ninety-eight point eight zero, times three hundred and sixty-five, divided by sixty, times one hundred, giving seven point three eight eight seven, or seven point three nine percent. Always divide by the issue price paid, never by one hundred.
N102j: Let's see how these look in a question paper. Five questions: statement checks, a mini-case, and two typed numericals.
N102k: Question one, three statements. One: Call Money is repaid on the next working day. Two: a commercial bank's call borrowing is still capped by RBI at one hundred percent of capital funds. Three: FBIL publishes overnight MIBOR from NDS Call trades. Which statements are correct: A, one and two; B, one and three; C, two and three; or D, all three?
(pause 6 seconds)
N102l: Option B, one and three. Commercial banks moved to Board limits back in June twenty twenty-three, and RBI's November twenty twenty-six directions extended that rule to Small Finance Banks too; statement two is the outdated rule.
N102m: Question two, no options, rounded to two decimal places, and hit pause if you want extra time. A company issues a one hundred and eighty day CP at ninety-six rupees forty paise. What is its yearly yield?
(pause 15 seconds)
N102n: Seven point five seven percent. Divide three point six zero by ninety-six point four zero, multiply by three hundred and sixty-five over one hundred and eighty, and multiply by one hundred.
N102o: Question three, a mini-case. Krishna Foods has a net worth of three crore rupees, an A-three rating, and every bank and NBFC loan Standard. Can it issue a ninety-day CP today?
(pause 5 seconds)
N102p: Yes. Today's rules set no four-crore net worth floor for companies. It holds the A-three rating, and every fund-based facility is Standard.
N102q: Question four, no options. An eligible NBFC has Net Owned Fund of six hundred and fifty crore rupees. What is its maximum Term Money borrowing limit, in crore?
(pause 8 seconds)
N102r: One thousand three hundred crore rupees: two hundred percent of NOF, which is six hundred and fifty times two.
N102s: Question five, three statements. One: banks may rediscount genuine usance trade bills held by other banks. Two: banks may use rediscounted bills as repo collateral. Three: TREPS replaced CBLO in twenty eighteen, with CCIL as central counterparty. Which statements are correct: A, one and two; B, two and three; C, one and three; or D, all three?
(pause 6 seconds)
N102t: Option C, one and three. Discounted or rediscounted bills can never be used as repo collateral.

**Close**
N107: Close the notebook with four short rungs in mind: unsecured Call, Notice, and Term run by tenor, with Board caps for commercial and Small Finance Banks.
[MIND MAP ON SCREEN: rungs 1–4 fill in bright ink [F1–F3, F23]]
N108: Market repo runs up to a year on Delivery versus Payment and bars related-entity collateral, while TREPS replaced CBLO.
[MIND MAP ON SCREEN: rungs 5–6 fill in bright ink [F31, F38, F41]]
N108a: CP and CD both start at five lakh rupees, and banks may buy back CDs after seven days while AIFIs never can.
N108b: And bill rediscounting accepts only genuine usance trade bills held by other banks, while OMO buys to inject liquidity and sells to absorb it.
N109: You can now place every money-market instrument on its exact rung. Next session adds RBI's policy corridor, followed by Treasury Bill pricing.
N110: Before our next session, work one short limit check: an Urban Co-operative Bank has previous-year aggregate deposits of one thousand five hundred crore rupees. Find its combined Call, Notice, and Term borrowing cap.
N111: And one thought for next class: when the overnight call rate climbs above RBI's policy repo rate, which RBI window puts a ceiling on it?
(pause 3 seconds)
N112: You now know where a bank goes when it is short for one night, or for one year. Rest well tonight; next class, we see how RBI steers all these rates.

## The questions
118. (C01b) Which statements correctly describe dealing room functions of Front Office, Mid Office, and Back Office?
920. (C01b) Question on Treasury Front Office
1079. (C01b) Identify correct descriptions of Front Office, Mid Office, and Back Office functions in dealing room operations.
1130. (C01b) Who generally heads the Front Office in a bank's treasury operations?
1142. (C01b) Question on Dealing Room operations and roles of Front Office, Mid Office, and Back Office.
1146. (C01b) Which office is responsible for setting/dealing with stop-loss limits?
1155. (C01b) Case study and questions on Dealing Room Front Office, Mid Office, and Back Office functions.
1160. (C01b) Who is responsible for setting and dealing with stop-loss limits?
1320. (C01b) Which office in a bank's treasury dealing room is responsible for risk management and compliance monitoring?
1693. (C01b) Question on Front Office versus Back Office functions in Treasury.
33. (C02) Case study on collateralized borrowing
133. (C02) Correct statement about who sets/publishes MIBOR
539. (C02) Case study on collateralized borrowing.
611. (C02) Numerical calculations on Repo.
644. (C02) Case study on market repo operations.
747. (C02) Question on collateralized borrowing.
861. (C02) Question on Commercial Paper (CP) minimum issue denomination
866. (C02) One-mark question on Certificate of Deposit (CD) [figures: 1 mark]
1015. (C02) Minimum denomination for issuing Commercial Papers (CPs) per RBI directions
1023. (C02) Correct description of a Certificate of Deposit (CD)
1268. (C02) After what minimum period can Commercial Paper (CP) be bought back?
1269. (C02) When must funds borrowed by a bank under Call Money be repaid?
1270. (C02) What is the maturity time period for Notice Money?
1386. (C02) Which statement is correct regarding Commercial Paper (CP) guidelines in India?
1400. (C02) What is the floating-rate benchmark used for Overnight Index Swaps (OIS) in India?
1451. (C02) What are the prudential borrowing limits for Scheduled Commercial Banks in the call and notice money market?
1499. (C02) What is the minimum lock-in/buyback period for Commercial Paper (CP)?
1500. (C02) When must funds borrowed by a bank in the call money market be repaid?
1683. (C02) What is the minimum issue amount for a Certificate of Deposit (CD)?
1806. (C02) Eligibility conditions for issuing Commercial Paper (tangible net worth, working capital limit, minimum credit rating) [figures: Rs 4 crore tangible net worth; A3 rating]
1839. (C02) Minimum issue denomination of Commercial Paper (CP) [figures: Rs 5 lakh]
1891. (C02) Prudential borrowing limits for Call Money and Term Money for Scheduled Commercial Banks
1918. (C02) Minimum net worth requirement for issuing Commercial Paper (CP)
2000. (C02) Prudential limit on outstanding borrowing in Call/Notice Money Market for Scheduled Commercial Banks [figures: 100% daily average; 125% any single day]
2064. (C02) Prudential limits for Call, Notice, and Term Money market
2087. (C02) Who sets prudential limits for Call Money?
2322. (C02) Questions on Commercial Paper (CP) and Certificate of Deposit (CD) features, plus Buyback of CP and CD ([14:09]).
2372. (C02) What are the tenures of Call Money, Notice Money, and Term Money? [figures: Call: overnight; Notice: 2–14 days; Term: 15 days to 1 year]
