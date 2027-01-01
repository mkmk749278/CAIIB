# Write the notes of one class: CAIIB Bank Financial Management · class B13: Liquidity risk: causes, policy and planning · 2027-01-01 20:23 IST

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
"id": "B13", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
## Warm-up & Homework Check (0:00 – 1:15)
[0] Last class we finished operational risk. Tonight we face a risk that can sink a perfectly profitable bank before lunch, liquidity risk.
[10] First, the seven Basel operational risk event types from last class. How many can you name?
[24] Three are about people and conduct: internal fraud like rogue trading, external fraud like forged cheques, and employment disputes.
[33] Next four, business and systems: client mis-selling, physical asset damage like branch fires, system failures like ATM outages, and execution errors like duplicate transfers.
[46] Liquidity risk came in six of the last eight papers. They ask its forms, its governance, and the stress horizons, and those are our three stops tonight.
## Opening & Branch Moment (1:15 – 2:30)
[57] Picture a Monday morning when a false rumour on social media sends hundreds of depositors queuing outside your branch.
[65] The bank's loans are healthy and profitable. What threatens the bank before lunch today?
[74] Running out of cash at the counter. Solvency means total assets exceed total liabilities, whereas liquidity means having cash right now to honour withdrawals without fire-sale losses.
[87] So a profitable, solvent bank can still fail if it runs out of cash when depositors line up.
## Chapter 1 · Forms, Basel Split & Drivers (2:30 – 5:45)
[94] Operationally, liquidity strain hits a bank through three distinct channels that exams test side by side.
[101] First is funding risk: depositors withdraw unexpectedly or wholesale lenders refuse to roll over maturing deposits.
[109] In exam questions, funding risk is also called rollover risk or refinancing risk, because the bank must replace net outflows or raise fresh funds at a steeper cost when deposits do not renew.
[122] Funding risk also surfaces as maturity mismatch or gap risk whenever a bank borrows short to lend long.
[131] For example, if a bank funds a ten-year term loan with a shorter fixed deposit where only half the loan is repaid when the deposit matures, the cash shortfall at deposit maturity creates funding risk.
[144] Second is time risk: expected loan inflows arrive late or turn non-performing, starving the cash inflow pipe.
[153] Third is call risk: off-balance-sheet guarantees or letters of credit get invoked suddenly, or the bank misses profitable deals for lack of cash.
[162] Remember the exact phrase exams use for call risk: crystallisation of contingent liabilities, such as invoked bank guarantees, letters of credit, or sudden drawdowns on committed credit lines, alongside inability to pursue profitable business opportunities.
[179] This three-way split and call risk from crystallising contingent liabilities have appeared repeatedly across papers from December twenty twenty-three through December twenty twenty-six.
[191] Match-the-following questions plant one favourite decoy here: if a performing loan turns non-performing and delays expected inflows, that is time risk, not funding risk.
[203] Keep the trigger simple: deposit outflows or refinancing gaps are funding risk, delayed asset inflows are time risk, and invoked contingent liabilities or missed profitable deals are call risk.
[217] Alongside those three operational channels, Basel and RBI split liquidity risk into two core types plus intraday risk.
[226] Funding liquidity risk is failing to meet expected or unexpected cash and collateral needs without hurting daily operations.
[235] Market liquidity risk is failing to sell a bond or asset near fair market price because market depth has dried up.
[242] Picture a treasury example: a bank borrows overnight in the call money market to buy ten-year government securities, and the next morning the bond market freezes so the treasurer cannot sell without a steep discount.
[256] Because the bank cannot liquidate the holding near fair value, that freeze is market liquidity risk.
[262] Note also that a bank's trading book carries four risks side by side: market risk, liquidity risk, credit or default risk, and operational risk.
[273] July twenty twenty-four actually gave that call-money and bond-freeze scenario for market liquidity risk, and December twenty twenty-six tested those four trading-book risks together.
[284] Intraday liquidity risk is failing to settle real-time payment and clearing obligations during the business day.
[291] Inside the bank, liquidity stress builds from heavy wholesale funding, negative maturity gaps such as funding long loans with short deposits, rapid illiquid loan growth, and thin liquid buffers.
[303] Bunched deposit maturities and large off-balance-sheet commitments heighten that internal vulnerability further.
[311] Outside the bank, stress arrives through rumour-driven runs, market-wide freezes, economic slowdowns, or a sudden withdrawal of bulk government deposits.
[321] Sound liquidity management tracks deposit volatility, reliance on volatile funds, asset marketability, and off-balance-sheet triggers.
[330] It protects depositor confidence, lowers borrowing costs, and prevents selling good assets at distress discounts.
[337] In multi-question risk-report cases, exams often place liquidity risk alongside four other risks so you must keep the labels separate.
[346] Cash strain is liquidity risk, whereas earnings sensitivity to rate moves is interest rate risk, including basis risk when assets and liabilities reprice on different benchmarks and duration gap risk, meaning how rate shifts alter the market value of the bank's net worth.
[364] Meanwhile, a trading-book price loss is market risk, a borrower defaulting on repayment is credit risk, and an internal system failure is operational risk.
[375] So if a case describes loans linked to the repo rate funded by deposits priced off the bank's own card rate, tag basis risk under interest rate risk, not liquidity risk.
[387] Quick two-part check on liquidity forms. First, a corporate misses a scheduled loan repayment due today. Is that funding, time, or call risk?
[402] Time risk, because an expected asset inflow failed to arrive on schedule.
[407] Second, a customer suddenly invokes a bank guarantee issued by your branch. Which operational form of liquidity risk is that?
[419] Call risk, because a contingent liability has crystallised into an immediate cash outflow.
[425] Solvency is positive net worth; liquidity is ready cash today. In daily work, deposit outflows bring funding risk, delayed loan inflows bring time risk, and invoked guarantees or commitments bring call risk. Basel splits it another way: funding, market, and intraday liquidity.
## Chapter 2 · BCBS Sound Principles & Four Governance Tiers (5:45 – 9:00)
[446] Now move from liquidity forms to the global principles and internal governance that control them.
[451] In September two thousand and eight, the Basel Committee issued seventeen Sound Principles for liquidity risk management and supervision.
[460] Principles one to thirteen guide banks, while principles fourteen to seventeen guide bank supervisors.
[466] They require banks to price liquidity costs into every loan and deposit product, monitor cross-entity flows, and manage intraday liquidity under Principle eight.
[477] Banks must also separate encumbered collateral, assets already pledged, from unencumbered collateral that remains free to pledge for emergency cash, while holding a cushion of high-quality liquid assets.
[490] Under RBI's Asset Liability Management Directions, four governance tiers share responsibility inside every bank.
[497] The Board approves liquidity policy, risk appetite, and the minimum survival horizon; the Board's Risk Management Committee oversees enterprise alignment.
[507] The Asset-Liability Management Committee, ALCO, headed by the CEO, CMD, or an Executive Director, manages balance-sheet mismatches and pricing.
[519] Specifically, ALCO enforces the Board-approved risk tolerance limits and executes the bank's liquidity risk strategy.
[526] Both June twenty twenty-three and December twenty twenty-four tested ALCO responsibilities versus Board-approved liquidity risk tolerance.
[536] Statement questions like to swap these two: the Board sets and approves the policy and risk tolerance, whereas ALCO implements the strategy and enforces those Board limits.
[548] Beneath ALCO, the ALM Support Group compiles data, builds maturity ladders, and prepares management reports.
[555] The Board reviews the liquidity policy at least annually, and teams run behavioural variance checks, comparing how customers actually withdrew or repaid against assumptions, at least once every six months.
[568] Liquidity strategy adapts to the bank's business mix, product complexity, funding markets, and home-versus-host regulatory rules for banks operating overseas branches.
[579] Risk tolerance is expressed through maturity mismatch limits, quantitative limits, and a minimum survival horizon without fresh unsecured market funding.
[589] That minimum survival horizon tells management how many days the bank can honour obligations if unsecured markets shut completely.
[598] In statement questions on liquidity risk tolerance, check two anchors: it must be explicitly approved by the Board of Directors, and it may be expressed as a minimum survival horizon.
[610] Questions often flip a single word by assigning that approval to ALCO or the Risk Management Committee instead of the Board.
[618] Check two governance facts briefly. First, who must head a bank's Asset-Liability Management Committee?
[629] The CEO, the CMD, or an Executive Director.
[633] Second, out of Basel's seventeen Sound Principles, how many apply specifically to supervisors?
[644] Four principles, principles fourteen through seventeen.
[648] Basel has seventeen Sound Principles, thirteen for banks and four for supervisors. RBI has four tiers. The Board approves policy and minimum survival horizon annually, ALCO headed by the CEO, CMD, or Executive Director enforces limits, and behavioural assumptions are checked every six months.
## Chapter 3 · The Flow Approach & Net Funding Requirement (9:00 – 12:30)
[668] Now step into the flow approach, where banks project cash coming in and cash going out before trouble arrives.
[676] Unlike backward-looking balance-sheet ratios, the flow approach projects future cash flows across three dimensions.
[683] First, measuring Net Funding Requirement on a maturity ladder, a timeline slotting expected cash inflows and outflows by day or week; second, diversifying market access; and third, contingency planning.
[699] Items without fixed maturities, such as savings accounts or cash-credit limits, are slotted using behavioural studies of how customers actually withdraw and repay, not just contract dates.
[712] Banks project Net Funding Requirement across three scenarios: normal going-concern, a bank-specific crisis, and a general market crisis.
[720] Picture a fourteen-day maturity ladder. In normal times, nine hundred crore comes in against eight hundred and forty crore going out, leaving a sixty crore surplus.
[732] Now run a bank-specific crisis: inflows shrink to seven hundred and twenty crore while outflows surge to one thousand and fifty crore, flipping that surplus into a three hundred and thirty crore deficit.
[746] And under a general market freeze, inflows slide to six hundred and eighty crore against nine hundred and sixty crore of outflows, opening a two hundred and eighty crore funding gap.
[757] No treasury desk can patch a hole that size by improvising on Monday morning.
[762] To prevent such gaps, banks diversify borrowing across instruments, counterparties, and geographies rather than leaning on a single funding desk.
[771] Over-reliance on one bulk depositor or short-term wholesale market can freeze funding overnight when sentiment turns.
[780] Check one subtle liquidity trap: can a bank count an undrawn inter-bank credit line carrying a Material Adverse Change clause, a fine-print exit clause letting the lender pull the line in trouble, as guaranteed crisis cash?
[799] No, lenders invoke that clause and withdraw the line at the exact moment the bank needs it most.
[806] In short, the flow approach projects Net Funding Requirement across going-concern, bank-specific, and general market scenarios using behavioural maturity ladders, diversified funding sources, and unencumbered buffers while excluding credit lines with Material Adverse Change clauses.
## Chapter 4 · Stress Testing & Contingency Funding Plan (12:30 – 15:00)
[825] Now look at the stress tests and Contingency Funding Plan that backstop those maturity ladders.
[830] RBI requires extreme-but-plausible liquidity stress tests across three scenarios, each with a mandatory minimum horizon.
[839] Institution-specific stress must cover at least five business days, while general market-wide stress and combined stress must each cover at least one calendar month.
[850] Whenever stress tests expose vulnerabilities, management reports them to the Board with an action plan and informs RBI's Department of Supervision immediately.
[860] Behind those stress tests sits the Contingency Funding Plan, the bank's liquidity fire drill.
[867] It spells out emergency funding sources and amounts, escalation triggers, asset liquidation lead times, a named crisis team with alternates, and external communication rules.
[879] The Contingency Funding Plan must be tested regularly for operational readiness and reviewed by the Board at least annually.
[886] Keep three frequent exam mix-ups cleanly separated: first, solvency never guarantees liquidity.
[894] Second, keep the three operational forms, funding, time, and call risk, distinct from Basel's funding versus market liquidity split.
[903] Third, five business days applies only to bank-specific stress, whereas market-wide and combined stress require at least one calendar month.
[913] Quick check on the Contingency Funding Plan: how often must the Board review it?
[922] At least annually, alongside regular operational drills.
[926] Stress tests must span at least five business days for bank-specific stress and one calendar month for market-wide or combined stress, with vulnerabilities reported to the Board and immediately to RBI's Department of Supervision alongside a regularly tested, annually reviewed Contingency Funding Plan.
## Practice, Map Recap & Homework (15:00 – 16:30)
[945] Notice how every piece connects: the Board sets the minimum survival horizon, while behavioural ladders, diversified funding, and stress tests keep the bank safely inside it.
[957] Remember also that banks must price liquidity risk directly into every loan and deposit product rather than treating liquid buffers as free.
[967] Two quick checks before we work a full case. First, expected seven-day inflows are six hundred and fifty crore and outflows are nine hundred and ten crore. What is the net funding deficit?
[985] Two hundred and sixty crore, subtracting six hundred and fifty from nine hundred and ten.
[990] Second, besides the Board, who must be informed immediately when stress tests reveal liquidity vulnerabilities?
[1001] RBI's Department of Supervision.
[1003] Now a four-step liquidity case, with each set of numbers just when you need it. Write along if you can.
[1010] Start with a branch funding mismatch: a branch funds a five-year corporate term loan of eight hundred lakh rupees using a two-year fixed deposit of eight hundred lakh rupees, and because of a one-year moratorium, only thirty-five percent of the loan principal is scheduled for repayment by Year two.
[1027] Step one: find how much loan principal returns by Year two on that eight hundred lakh loan at thirty-five percent, and what funding shortfall hits when the eight hundred lakh deposit matures.
[1051] Eight hundred times thirty-five percent equals two hundred and eighty lakh repaid, leaving eight hundred minus two hundred and eighty, or a five hundred and twenty lakh funding shortfall, a classic funding risk from maturity mismatch.
[1065] Step two moves to the bank's fourteen-day ladder: normal inflows are four hundred and twenty crore and drop by twenty percent under bank-specific stress. Find the stressed inflows first.
[1087] Twenty percent of four hundred and twenty is eighty-four crore, leaving three hundred and thirty-six crore of stressed inflows. On the outflow side, normal outflows of three hundred and ninety crore jump by twenty-five percent, adding ninety-seven point five crore to reach four hundred and eighty-seven point five crore.
[1106] Step three: subtract those stressed inflows of three hundred and thirty-six crore from stressed outflows of four hundred and eighty-seven point five crore to find the stressed fourteen-day net funding deficit.
[1130] Four hundred and eighty-seven point five minus three hundred and thirty-six equals a one hundred and fifty-one point five crore net funding deficit.
[1138] Step four: the bank holds one hundred and sixty crore of unencumbered liquid buffers plus a one hundred crore undrawn inter-bank line carrying a Material Adverse Change clause. Can the bank cover the one hundred and fifty-one point five crore deficit, and with how much cushion?
[1163] Yes, with an eight point five crore cushion: only the one hundred and sixty crore unencumbered buffer counts, because the one hundred crore line carrying a Material Adverse Change clause cannot be relied on as guaranteed crisis cash.
[1177] Seven exam-style questions now, starting with statements. Question one, three brief statements. One: the ALM Support Group heads ALCO. Two: ALCO implements the Board-approved liquidity strategy. Three: behavioural assumptions are checked at least once in six months. Which statements are right?
[1210] Statements two and three only: ALCO is headed by the CEO, CMD, or an Executive Director, never the ALM Support Group.
[1222] Question two: which of these is funding risk: a corporate EMI arrives late, a bulk depositor refuses to renew a maturing deposit, or a letter of credit is invoked?
[1240] The bulk depositor refusing to renew, whereas the late EMI is time risk and the invoked letter of credit is call risk.
[1249] Question three: a bank cannot settle a large RTGS payment at two in the afternoon even though it will be flush by evening. Which Basel type of liquidity risk is that?
[1264] Intraday liquidity risk.
[1266] Question four, no options: a bank funds a six-year corporate loan of six hundred lakh rupees with a two-year fixed deposit of six hundred lakh rupees, and only forty percent of loan principal is scheduled for repayment by Year two. What is the funding shortfall in lakh rupees at deposit maturity?
[1297] Three hundred and sixty lakh rupees: forty percent of six hundred equals two hundred and forty lakh repaid, leaving six hundred minus two hundred and forty, or three hundred and sixty lakh.
[1308] Question five, no options: on a fourteen-day ladder, normal inflows are five hundred crore and normal outflows are four hundred and sixty crore. In a general market crisis, inflows drop by fifteen percent and outflows rise by ten percent. Find the stressed net funding deficit in crore.
[1346] Eighty-one crore: five hundred minus fifteen percent gives four hundred and twenty-five crore inflows, four hundred and sixty plus ten percent gives five hundred and six crore outflows, and five hundred and six minus four hundred and twenty-five equals an eighty-one crore deficit.
[1362] Question six, risk-report case: a quarterly report flags sudden retail deposit runs straining counter cash, plus repo-linked loans funded by deposits priced off the bank's own card rate. Which two risks are flagged?
[1384] Funding liquidity risk for the deposit runs, and basis risk, a form of interest rate risk, for the two different rate benchmarks.
[1393] Question seven: a bank's Board sets a minimum survival horizon. What does that horizon measure?
[1404] The number of days the bank can meet its obligations without fresh unsecured market funding.
[1410] Go back to that Monday morning queue. What kinds of liquidity risk were at work in it?
[1421] Funding, time, and call risk, alongside Basel's funding, market, and intraday split. And remember, solvency differs from liquidity. Next: who governs it, and what does the ladder measure?
[1440] Basel's seventeen Sound Principles, RBI's four tiers and six-monthly behavioural checks. The maturity ladder measures the net funding requirement in three scenarios, with diversified funding behind it. And how long must a stress test run?
[1460] Five business days for bank-specific stress and one calendar month for market-wide or combined stress, backed by immediate reporting to RBI's Department of Supervision and an annually reviewed Contingency Funding Plan.
[1475] Next class we open RBI's quantitative liquidity rulebook: the seven stock ratios, structural liquidity buckets, broad norms, and currency-wise rules.
[1486] For next class, three scenarios and their exact minimum horizons. Say them once tonight without looking.
[1492] Queues, ladders, stress, and a plan for the worst week. Enough for tonight. Next class, RBI puts numbers on all of it.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
