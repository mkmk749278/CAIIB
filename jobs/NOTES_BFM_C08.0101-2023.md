# Write the notes of one class: CAIIB Bank Financial Management · class C08: Forwards and futures · 2027-01-01 20:23 IST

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
"id": "C08", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Three desks, three headaches at South Bank, Chennai. Textile exporter Kaveri Cottons expects fifty thousand dollars in sixty days and fears the dollar will fall. Importer Deccan Tools must pay dollars and fears the dollar will rise. Down the hall, Meera holds ten crore rupees of ten-year G-secs and fears interest rates will jump.
[24] How can all three lock their price in advance, either privately with a bank or on a stock exchange, and when prices move, which side pays and how much?
[39] First, last class's practice sum: South Bank's HTM book opened at eight thousand crore rupees, and three hundred crore is already sold. How much more can it sell this year without RBI's approval?
[57] Five percent of eight thousand is four hundred crore, so one hundred crore of room remains.
[62] Selling bonds is one way to handle a rate move. Tonight we meet the other way: lock the price in advance with a derivative.
[72] Derivatives come in almost every sitting, June twenty twenty-three, July twenty twenty-four, December twenty twenty-five, December twenty twenty-six, often as a block of questions, with eight in one full paper.
[86] Imran is the forex dealer exporters and importers call at South Bank, while Farhan audits the day's deals from Mid-Office at close.
## Chapter 1 · What a derivative is, and who sits at the table
[95] Picture a wedding caterer who signs a fixed menu price six months before the wedding.
[100] That signed card is worth nothing by itself. Its value comes entirely from what food prices do by the wedding day.
[108] A derivative works the same way: a contract settled on a future date, whose value comes from something else, called the underlying.
[116] For Kaveri Cottons, the underlying is the dollar-rupee rate. It can also be an interest rate, a bond, a share, a credit rating, or cotton.
[127] Two laws define a derivative: the RBI Act, in section forty-five U, and the Securities Contracts Regulation Act, in section two, clause A C.
[137] People come to these markets for one of three reasons. Hedgers, like Kaveri Cottons, come to cut a risk.
[145] Speculators come to bet on a move. Arbitrageurs come to profit from a price gap between two markets.
[152] Inside South Bank's treasury, derivatives serve three purposes.
[156] One: protecting the bank's own balance sheet, which bankers call Asset Liability Management, matching what the bank owns with what it owes.
[165] Two: serving customers, by selling hedges to clients like Kaveri Cottons. Three: trading for the bank's own profit, within limits.
[174] All three deal with prices that move.
[177] So can a derivative protect the bank when a dealer mistypes a figure, or when it loses a court case?
[188] No. Derivatives cover market risk only: moves in interest rates, exchange rates, and prices.
[195] A typing mistake needs internal controls, and the legal risk needs standard signed agreements.
[202] Now look at who sits across the table from Kaveri Cottons. Think of a bazaar: shopkeepers who quote prices, and customers who come to buy.
[211] RBI calls the shopkeepers market-makers. A market-maker quotes a buying and a selling price, and needs no risk of its own to hedge.
[220] In rupee interest-rate deals, the shopkeepers are scheduled banks, and Primary Dealers, firms that specialise in government bonds.
[229] Also the largest finance companies, and five national finance institutions such as EXIM Bank and NABARD.
[236] In rupee forex deals, the shop is smaller. Banks with a full foreign exchange licence quote, called Authorised Dealer Category-One banks.
[245] So do a few Primary Dealers that hold a forex licence.
[248] The Reserve Bank is the referee: neither a market-maker nor a user.
[253] Everyone else is a user, and users sit in two groups: retail and non-retail.
[260] Non-retail means the big players: regulated financial firms, foreign entities, and Indian companies with five hundred crore net worth or one thousand crore turnover.
[270] Cross either line and the company is non-retail. Everyone else, including a mid-sized firm like Kaveri Cottons, is retail.
[278] A big company may choose to be treated as retail, for more protection.
[282] And a smaller firm may ask to move up, if the bank finds it understands the risks.
[288] That user group decides what you are allowed to do: a retail user may use these contracts only to hedge a real exposure, never to bet.
[297] A non-retail user may take rupee interest-rate positions without any exposure.
[302] But in a rupee forex deal where real currency changes hands, every user needs a real exposure.
[310] Quick check: a company has four hundred crore net worth and twelve hundred crore turnover. Retail or non-retail?
[321] Non-retail. The rule says or, so the turnover alone is enough.
[326] Kaveri Cottons, then, is a retail user with a real export bill, so it may hedge. The only question is where.
[334] Two junior officers on Imran's desk disagree. One says a stock exchange future is just a bank forward with another name.
[341] The other says the daily cash on an exchange changes everything. Let's see who is right.
## Chapter 2 · Privately with the bank, or on a stock exchange
[347] A deal done privately with a bank, anywhere outside a recognised stock exchange, is called over the counter, or OTC.
[356] Even a deal on an online trading screen between banks stays OTC, because no stock exchange stands in the middle.
[364] Think of OTC as a tailored shirt. Imran can write Kaveri Cottons a forward for exactly fifty thousand dollars, due in exactly sixty days.
[374] The catch: each side depends on the other to pay. If one side fails, the other loses. That is counterparty risk.
[383] The bank's rate also carries its own margin, and most OTC deals end with real dollars delivered because the client is hedging a real bill.
[392] An exchange contract is a ready-made shirt: fixed sizes, fixed dates, prices everyone sees on the screen, and an easy exit on any day.
[402] In the middle of every exchange deal stands a clearing house, called the central counterparty, or CCP.
[409] It becomes the buyer to every seller and the seller to every buyer, so nobody depends on the stranger on the other side.
[417] Exchange deals mostly end in cash, not delivery, and most people there are traders, not hedgers.
[424] If the clearing house stands behind everyone, how does it keep itself safe?
[432] First, an upfront deposit called initial margin, plus an extra cushion for extreme days called extreme loss margin.
[441] Second, every evening it marks every contract to that day's settlement price, and the day's gain or loss moves in cash. That is daily mark-to-market.
[451] The cash moves the next working day, written T plus one, where T is the trade day.
[457] So the second officer was right. With a forward, nothing moves until the end. With a future, cash moves every single day.
[466] Daily cash stops losses from piling up unseen. The price: the firm must keep cash ready for a bad day.
[474] Let's watch that cash move. Exchange contracts come in fixed bundles called lots, and one dollar-rupee lot is one thousand dollars.
[482] So Kaveri Cottons' fifty thousand dollars is fifty lots.
[486] It sells fifty lots at eighty-four point five zero. Selling a future is called going short: you lock the rate you will sell at.
[495] If the dollar falls below that rate, the short future gains. If the dollar rises, it loses.
[501] Day one settles at eighty-four point two zero. The dollar fell thirty paise, so Kaveri Cottons gains.
[508] Thirty paise times fifty thousand dollars: fifteen thousand rupees, credited the next day on T plus one.
[515] Day two settles at eighty-four point six five.
[518] Here is the step people miss: measure from yesterday's eighty-four point two zero, not from the starting rate.
[525] The rate rose forty-five paise from yesterday, so this time Kaveri Cottons pays.
[531] Forty-five paise times fifty thousand dollars: twenty-two thousand five hundred rupees, debited.
[537] Over two days: fifteen thousand in, twenty-two thousand five hundred out, a net loss of seven thousand five hundred.
[545] The hedge did not fail. Look at the export bill: the dollar is now fifteen paise above the eighty-four point five zero rate Kaveri locked.
[554] Fifteen paise times fifty thousand dollars: the export dollars are now worth seven thousand five hundred rupees more.
[561] The futures loss and the export gain cancel. Kaveri Cottons is still locked at eighty-four point five zero. That is what a hedge does.
[570] Now the other side: an importer buys one lot, one thousand dollars, at eighty-four point five zero, and the next day it settles at eighty-four point three zero.
[580] Does the importer pay or receive, and how much?
[590] It pays two hundred rupees. A buyer loses when the dollar falls: twenty paise times one thousand dollars.
[597] OTC is custom, with counterparty risk and no daily cash. An exchange is standard, cleared by a CCP, with daily cash on T plus one.
[608] Imran now puts the two contracts side by side, a bank forward and an exchange future, to show how each one ends.
## Chapter 3 · How a forward ends, and how a future ends
[615] Start with the forward. A spot deal settles in two working days.
[620] A forward is the same single deal, pushed further out, at a rate fixed today.
[625] Both sides are bound, and on the due date the real dollars and rupees change hands at that fixed rate.
[632] You met the swap in the forex module: two deals back to back, a near one and a far one.
[638] A forward is just one deal.
[640] The future is the exchange twin.
[643] It also binds both sides, and each paisa the rate moves gives the same gain or loss either way. Books call this a linear payoff.
[652] But it ends differently. No dollars change hands. The future ends in rupees: only the gain or loss is paid.
[660] Deccan Tools, the importer, likes the idea and asks what exactly it would be buying on the exchange.
[666] Imran pulls out the contract sheet. These futures have traded in India since twenty-nine August two thousand eight, when the National Stock Exchange started them.
[675] There are seven currency pairs: four against the rupee, like the dollar, euro, pound and yen, and three pairs without the rupee.
[684] Contracts run up to twelve months.
[686] One dollar-rupee lot is one thousand dollars. The smallest price step, the tick, is a quarter of a paisa.
[693] Trading stops two working days before the last working day of the month. Older notes say the last Wednesday; that is outdated.
[700] The final settlement price is RBI's daily reference rate, published by Financial Benchmarks India Private Limited, the FBIL rate.
[709] Daily mark-to-market cash moves on T plus one. The final settlement at expiry moves on T plus two. Two different clocks.
[719] Deccan Tools buys twenty lots at eighty-four point four zero. Buying a future is called going long.
[726] On the last trading day, the FBIL rate is eighty-five point one five.
[730] Pause if you need a moment: does Deccan Tools receive or pay, and how much?
[743] It receives. The dollar rose, and a buyer gains when the dollar rises.
[749] Eighty-five point one five minus eighty-four point four zero is seventy-five paise.
[754] Twenty lots is twenty thousand dollars. Seventy-five paise times twenty thousand: fifteen thousand rupees.
[761] And its import bill now costs fifteen thousand rupees more. The futures gain pays for it.
[767] A common slip: multiplying seventy-five paise by twenty lots. That gives fifteen rupees, a thousand times too small. Always multiply by the dollars.
[777] Keep the two settlement rules ready. A buyer gains the final price minus the futures price, times the dollars. A seller gains the futures price minus the final price, times the dollars.
[789] And if the final price lands exactly on the futures price, the answer is no profit and no loss. December twenty twenty-five asked all three cases on one contract: above, below and exactly at the price.
[804] Those papers also printed the spot rate on the day of the deal, beside the futures price. That is a distractor. Settlement compares only the futures price with the final price.
[815] One more word you will meet. Before expiry, the futures rate and the spot rate usually differ a little. That gap is called the basis.
[824] On expiry day the two rates meet, so the basis becomes zero. Books call this convergence.
[831] So if a firm closes its future early, some basis may still be left, and its hedge will be a little off.
[838] Lots also come only in thousands of dollars. An odd bill, say fifty thousand five hundred dollars, cannot be matched exactly.
[846] That is why a futures hedge is close, not perfect, while a bank forward can match the exact amount and date.
[855] Both of Imran's clients are now covered. Down the hall, Meera has the same worry, only her price is an interest rate.
## Chapter 4 · Protecting Meera's bond book
[862] You know the bond see-saw: when interest rates in the market rise, the price of an existing bond falls.
[869] So a rate jump hurts Meera's ten-year bonds.
[872] On the exchange, her tool is an Interest Rate Future, or IRF: a future on a standard model government bond defined by the exchange.
[881] For short-term rates there are also futures on ninety-one-day Treasury Bills and on the overnight rate at which banks lend to each other.
[889] Three dates for the exam. Interest Rate Futures first came in June two thousand three.
[894] Ten-year bond futures, settled in cash, came in January two thousand fourteen.
[899] Six-year and thirteen-year bond futures followed in June two thousand fifteen.
[903] One IRF lot has a face value of two lakh rupees: two thousand bonds of one hundred rupees each.
[910] Now the question that trips most people. Meera owns the bonds and fears rates will rise.
[916] To protect her bonds against rising rates, should Meera buy Interest Rate Futures, or sell them short?
[926] Sell them short. If rates rise, bond prices fall, and her bonds lose.
[932] So she needs something that gains when bond prices fall, and a short future does exactly that. Buying would double her loss.
[940] Count the lots: ten crore rupees of bonds divided by two lakh rupees per lot equals five hundred lots.
[947] She sells five hundred lots at one hundred and one rupees fifty paise, the same price as her bonds.
[953] Rates rise. Her bonds and the future both fall to one hundred rupees twenty-five paise, a drop of one rupee twenty-five paise on every hundred.
[963] One rupee twenty-five paise on every hundred of ten crore face value: her bonds lose twelve lakh fifty thousand rupees.
[971] On the future, each lot holds two thousand bonds of one hundred rupees, so one rupee twenty-five times two thousand equals two thousand five hundred rupees gained per lot.
[983] Two thousand five hundred times five hundred lots: twelve lakh fifty thousand rupees gained. Loss and gain cancel.
[992] Meera's five hundred lots worked because her bonds and the future moved by the same amount. Usually they do not. Say her ten crore of bonds has Modified Duration four point five, but the bond behind the future has seven point five. The future moves more. So does she need more lots, or fewer?
[1017] Fewer, because one lot moves more than her bonds do. Bond value times bond duration, divided by one lot times its own duration. Ten crore times four point five, divided by two lakh times seven point five. Three hundred lots.
[1033] That evening, a pension fund client calls Meera.
[1036] It holds government bonds and wants to fix today the price at which it will sell them in three months.
[1042] It does not want an exchange contract. It wants a private deal for its own bonds, a bond forward.
[1049] RBI has allowed these since the second of May twenty twenty-five. Before quoting, Meera checks three things.
[1056] One: the bond must be a dated government bond, meaning a longer-term coupon-paying G-sec, not a short-term Treasury Bill.
[1065] Two: the client must be non-retail, and a pension fund is a regulated big player.
[1071] Three: a client may sell forward only to hedge, and only bonds it already holds. The fund holds them, so Meera can quote.
[1080] Bond forwards may be quoted by commercial banks and bond-specialist Primary Dealers, while small finance banks, payments banks, local area banks, and regional rural banks may not.
[1091] On the due date, the bonds can be delivered through CCIL, the Clearing Corporation of India Limited, or another clearer RBI approves.
[1099] Or the deal can simply be settled in cash.
[1102] And bonds held to cover a forward sale still count for the bank's SLR, the Statutory Liquidity Ratio, and can still be pledged in repo to borrow overnight cash.
[1112] So the bank's liquidity buffer stays intact. And the direction to remember: when rates rise, protect a bond book by selling Interest Rate Futures short.
[1121] So Imran's clients and Meera have all locked their prices, and you can work out who pays in each case.
## Exam cards
[1129] Farhan will audit these deals in the evening. Before that, four questions clients really ask, each answered by an RBI rule your exam tests.
[1139] Your exam follows the rules in force on thirty-one December twenty twenty-six.
[1144] Rule one. Kaveri Cottons asks whether it must show trade papers every time it hedges.
[1150] Since the tenth of October twenty twenty-six, a user may hedge up to five million dollars without showing documents, though the exposure must really exist.
[1161] That five million is counted once across all its banks together, and once more, separately, across all exchanges together.
[1170] Older notes say one hundred million dollars. That limit is gone.
[1174] Also, if a client cancels a rupee forex hedge, the bank may not book it again. Otherwise a hedge could be opened and closed all day like a bet.
[1184] It may only roll a contract over, meaning extend it to a fresh maturity date when the old one matures.
[1191] And a bank may net its exchange trades against opposite OTC deals within its open position limit, the most foreign currency it may leave uncovered.
[1201] Rule two. South Bank asks whether it can trade on the currency exchange as a member instead of through a broker.
[1208] A bank with a full forex licence needs four things. One: five hundred crore net worth.
[1214] Two: net non-performing assets, the bad loans left after provisions, of three per cent or less.
[1221] Three: a net profit in each of the last three years.
[1225] Four: the minimum capital RBI prescribes, including the capital conservation buffer, the extra capital kept aside for bad years.
[1234] Older books say ten per cent capital adequacy for this; the rule now says the minimum capital with the buffer.
[1241] Miss any one, and the bank can join only as a client.
[1245] Rule three. Meera asks whether foreign funds can trade Interest Rate Futures beside domestic banks.
[1252] Yes. Foreign Portfolio Investors, funds from abroad that buy Indian bonds and shares, may.
[1258] Together, all Foreign Portfolio Investors may hold a net long position, futures bought minus futures sold, of at most five thousand crore rupees.
[1268] And each one may sell short only up to the bonds and bought futures it already holds.
[1275] Rule four, and it has come in more than one paper. A client's forward ends in the bank's favour, and the client does not pay. After how long is that money a bad debt?
[1290] Ninety days from the due date, the same as a loan. Two months late is not enough, and that is how the option tries to catch you.
[1299] And once that happens on a forward, a plain swap or an option, the client's loans at the same bank become bad loans too. The bank looks at the borrower, not at one account.
[1310] Before Farhan's evening audit, one case where you build each figure yourself. Coromandel Pharma, an exporter, expects seventy-five thousand dollars at month end. Today's spot rate is eighty-five forty. It sells month-end dollar-rupee futures at eighty-six ten.
[1327] Step one: how many lots, and why sell?
[1336] Seventy-five lots, at a thousand dollars each. An exporter fears a weaker dollar, so it sells, locking the rate it will sell at.
[1344] Step two, pause if you need a calculator: on the last trading day the FBIL rate is eighty-five sixty-two. Does Coromandel receive or pay, and how much?
[1369] It receives. The seller gains eighty-six ten minus eighty-five sixty-two: forty-eight paise, times seventy-five thousand dollars, thirty-six thousand rupees. The eighty-five forty spot rate plays no part.
[1383] Step three: its dollars now fetch less than the eighty-six ten it locked. Does the hedge still work?
[1393] Yes. The thirty-six thousand rupees received makes up what the weaker dollar takes away, so Coromandel ends close to the eighty-six ten it locked.
## Close
[1402] Now Farhan's evening audit. Three requests are on his desk.
[1406] One: an exporter wants to cancel a dollar-rupee forward today and book it again tomorrow.
[1412] Two: a small bank that made a loss two years ago wants to become a member of the currency exchange.
[1418] Three: a trainee wants to buy Interest Rate Futures to protect the bank's bonds from rising rates. How many of the three should Farhan stop?
[1432] All three. Rebooking a cancelled hedge is not allowed, and membership needs a profit in each of the last three years.
[1439] And a bond book is protected by selling Interest Rate Futures, not buying them.
[1445] Five exam-style questions before we close. Question one, no options, pause if you need a calculator: an importer buys thirty lots at eighty-six twenty-five when spot is eighty-five eighty. The final rate is eighty-five ninety. Profit or loss, and how much?
[1477] A loss of ten thousand five hundred rupees. Eighty-five ninety minus eighty-six twenty-five is minus thirty-five paise, times thirty thousand dollars. The spot rate is the distractor.
[1490] Question two, three statements. One: a derivative traded between banks on an electronic trading platform is still over the counter. Two: futures cash moves daily on T plus one and finally on T plus two. Three: currency futures stop trading on the last Wednesday of the month. Which are correct?
[1519] One and two. The last trading day is two working days before the month ends.
[1524] Question three, no options: a treasury holds four crore rupees of ten-year G-secs and sells Interest Rate Futures at one hundred point eight zero. The futures fall to one hundred point three zero. What is the gain on the futures? Try it on the calculator; stop the video if you need longer.
[1554] Two lakh rupees. Four crore divided by two lakh is two hundred lots. Fifty paise times two thousand bonds is a thousand rupees a lot, times two hundred.
[1564] Question four: a regional rural bank wants to quote a bond forward on a ninety-one-day Treasury Bill to a small retail firm. How many rules does that one quote break?
[1581] Three. A regional rural bank cannot quote bond forwards, a Treasury Bill does not qualify, and the client must be non-retail.
[1590] Question five: spot the false statement among these three. One: a retail user may take a rupee interest-rate derivative without any exposure. Two: a non-retail user may. Three: a market-maker needs no exposure to quote. Which one is false?
[1616] The first. A retail user may only hedge a real exposure.
[1620] Could you explain it to a colleague now? What derivatives protect, how an exchange differs from OTC, and how Meera protects her bonds.
[1635] Here is how I would say it. Derivatives protect against market risk only, for the bank's own book, for clients, and for trading.
[1643] OTC is custom with counterparty risk; an exchange is standard, cleared by a CCP, with daily cash on T plus one and final settlement from FBIL on T plus two.
[1655] And when rates rise, a bond book is protected by selling Interest Rate Futures short.
[1660] One practice sum before next time: a trader sells twenty lots of dollar-rupee futures at eighty-four point eight zero.
[1667] The next day, it settles at eighty-four point nine five. Work out whether it is a credit or debit, and how many rupees, and bring that answer next time.
[1677] Today each deal locked one price for one date. Next class, a bank trades a whole stream of interest payments, floating for fixed.
[1686] That covers forwards, futures, and IRFs for the exporter, the importer, and Meera. Take a break; next class we look at FRAs and swaps.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
