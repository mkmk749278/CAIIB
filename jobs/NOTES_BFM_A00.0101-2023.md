# Write the notes of one class: CAIIB Bank Financial Management · class A00: Foreign Exchange Basics, Value Dates and Who Sets the Rupee Rate · 2027-01-01 20:23 IST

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
"id": "A00", "video" and "rule" exactly as: {"video": "f5Q3DmhqEmE", "rule": "Rules as at 31 December 2026"}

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
## How to read the cue sheet
## Warm-up
[0] Eleven in the morning at your branch counter. A customer holds up yesterday's receipt and says, Yesterday you gave me dollars at eighty-five twenty, and today your board says eighty-five sixty-five. Who changed it, RBI?
[17] Today we open Module A itself, and that single counter question drives the whole class.
[24] By the end of this session, you will be able to explain how the rupee's rate is set, and name the exact day the money moves in any forex deal.
[32] And the exam asks about this. Questions on what moves exchange rates, and on these settlement days, came up in the June twenty twenty-three exam. Your exam follows the rules in force on the thirty-first of December twenty twenty-six, and that's what we teach.
[49] One quick ground rule before we begin: this class will feel smooth while you watch, and smooth now is not the same as recalled in May.
[58] So I'll stop and ask you questions. When I do, answer out loud, even in a whisper, and then I'll check you. Keep a notebook and pen near you too. This is a class, not a movie.
[73] Let's start with something you already know. At your branch, a customer buys dollars for his son's college fees abroad. He pays you rupees, and he gets dollars.
[83] That's foreign exchange, and you've done it many times. Today we look at what sits behind that simple deal.
## Opening
[89] Now go back to our eleven-o'clock counter customer holding yesterday's receipt.
[94] When he asks who changed the rate overnight, two officers give two opposite answers.
[100] One officer says RBI fixes the rupee rate every morning, and banks just follow it.
[106] Another officer says each bank decides its own rate, any rate it likes. Which side do you back before we go on?
[118] Keep your answer in mind. This whole class is the road to the right one, and we'll settle it at the end. To get there, we need four things: what foreign exchange is, where it's traded and at what price, when the money moves, and what pushes the rate.
## Chapter 1 · What foreign exchange is
[134] First of our four parts: what actually counts as foreign exchange? Try this puzzle. A bank in London writes a draft on an Indian bank, payable in rupees. Is that foreign exchange?
[150] It's natural to say no at first glance: it's in rupees, so how can it be foreign? Hold that thought; we'll test it in a moment.
[158] To test it, we need two terms that sound alike but mean different things: foreign currency, and foreign exchange.
[166] Both are defined in one law, FEMA, the Foreign Exchange Management Act of nineteen ninety-nine. It came into force in June two thousand. It replaced the older law, FERA, the Foreign Exchange Regulation Act of nineteen seventy-three. Regulation became management.
[184] FEMA defines foreign currency very simply: any currency other than Indian currency. The dollar, the euro, the yen, the dirham.
[193] And in FEMA, the word currency is wider than notes. It also covers cheques, drafts, travellers cheques, cards, and trade papers like letters of credit and bills. When the law says currency notes, it means only notes and coins.
[209] So a dollar note and a dollar cheque are both foreign currency. Think of foreign currency as the foreign money itself.
[217] Foreign exchange is wider. It is all of that foreign money, plus three more kinds of claims. Picture a coat: the money is the coat, and it has three pockets.
[228] Pocket one: money kept in a foreign currency. Deposits, credits and balances payable in dollars or any other foreign currency. Like an exporter's dollar account in your bank.
[239] Pocket two: a paper written in rupees, but paid out in a foreign currency. For example, a travellers cheque worded in rupees, but paid out in dollars abroad. The same goes for a draft, a letter of credit, which is a bank's promise to pay a seller, or a bill, which is a written demand for payment. The shape to remember: rupees on paper, foreign money when paid.
[262] Pocket three is the surprise. The same kinds of paper, drawn by someone outside India, but payable in rupees.
[270] Now come back to the puzzle. The London draft, payable in rupees. Is it foreign exchange?
[279] Yes. Pocket three. It says rupees on paper, but it was born abroad: someone outside India drew it. That's why the law counts it.
[288] So here is the difference in one line: foreign currency is the money, and foreign exchange is the money plus the three pockets.
[296] Give the pockets short names, so they stick. One: foreign-currency balances. Two: rupee paper, foreign pay. Three: drawn abroad, rupee pay.
[307] Let's test the three pockets. An Indian exporter's dollar deposit. Foreign exchange, and which pocket?
[316] Yes. Pocket one, a foreign-currency balance.
[320] Next, a rupee draft issued by a bank in Chennai, payable in Mumbai. Foreign exchange?
[329] No. It was drawn in India and is paid in India, in rupees. It fits none of the pockets. Compare it with the London draft: same rupees, but drawn abroad.
[339] And one on the statute. Under FEMA, is a dollar cheque foreign currency, or only the dollar note?
[348] Both. In FEMA, currency includes cheques, drafts and cards. The narrower words, currency notes, cover only notes and coins.
[358] That's the coat: the foreign money itself, and the three pockets stitched around it.
## Chapter 2 · The price, the market and its players
[365] Second part on the board: where is foreign exchange traded, and how is it priced? Price first. The exchange rate is simply the price of one currency in another. In India, we say so many rupees for one dollar.
[379] This way of quoting, the home currency's price for one unit of the foreign one, is called a direct quote. The other way round, dollars for one rupee, is called an indirect quote. India uses the direct quote. Direct and indirect quotes, along with inverse rates, have come up in December twenty twenty-four and again in December twenty twenty-six, so hold on to this one.
[404] To turn a direct quote into an indirect quote, also called the inverse exchange rate, divide one by the given rate. Try eighty-five rupees per dollar. On your calculator, press one, divide, eighty-five, equals: zero point zero one one seven six four seven, which rounds to zero point zero one one eight US dollars per rupee.
[427] Notice how recent papers test this: forex rates now often appear as typed answers with no options, up to four decimal places, so you cannot back-solve from choices. Keep your rounding sharp.
[441] One more exam favourite. Four currencies are quoted the other way round against the US dollar: the British pound, the euro, the Australian dollar and the New Zealand dollar. The market quotes US dollars for one pound, one euro, one Australian or one New Zealand dollar. Seen from Britain or Europe, that's foreign money for one unit of home money, so the exam calls these indirect quotes.
[466] And what if you need a rate between two currencies that aren't quoted against each other? Dealers build it through a third, common currency, usually the US dollar. That's called a cross rate, and we work full cross-rate sums in the cross-rates class ahead.
[481] Quick check on direction. If you need more rupees to buy one dollar, has the rupee become stronger, or weaker?
[491] Weaker. Each rupee buys less of a dollar. So our customer's rate, eighty-five sixty-five, up from eighty-five twenty, means the rupee fell a little overnight.
[501] Reason this next one out. An importer has to pay dollars. Does he want a strong rupee, or a weak one?
[511] Strong. A strong rupee means fewer rupees for each dollar he pays. An exporter who receives dollars likes a weaker rupee, because each dollar brings him more rupees. Same rate, opposite feelings.
[525] That's the price. Now, where is this price made? Not in a building like the stock exchange.
[531] The main foreign exchange market has no building at all. It's an over-the-counter market, OTC. Banks and dealers deal with each other directly, mostly on screens, with no exchange in the middle. Over the counter here does not mean your branch counter; it means no exchange stands between the two sides.
[553] And because it lives on screens, it follows the sun. The day starts in Sydney and Tokyo and ends in New York. So on weekdays, somewhere in the world, the market is always open.
[565] In India, normal hours for onshore FCY to INR deals, where FCY simply stands for foreign currency, are nine in the morning to five in the evening, Monday to Friday.
[577] For the exam, keep two short lists on the board: who trades here, and why. Who first. Six kinds of players: the central bank, RBI; banks; companies; investors and funds; brokers, who bring buyers and sellers together; and individuals, like your customer.
[598] And why do they come to this market? Some to pay for trade. Some to invest. Some to protect themselves from a rate change. Some to bet on one. And some to catch a price gap. These five reasons have short names: trade, investment, hedging, speculation and arbitrage.
[619] Two of them get mixed up. Hedging means protecting yourself from a rate change. Speculation means taking a risk on purpose, to profit from a rate change.
[629] Check these two motives. A company has to pay dollars in three months, and fixes its rate with the bank today. Hedging or speculation?
[642] Hedging. It's protecting itself from a rise in the dollar, not betting on one.
[646] The last motive is arbitrage: buying where something is cheap and selling where it is costly, at the same moment, to lock in a sure gain.
[656] Arbitrage comes in two kinds, named by how many centres or currencies are in the chain. Two, like buying dollars cheap in one city and selling them dear in another, is simple arbitrage. Three or more, like rupee to dollar to euro and back to rupee, is compound arbitrage. And because traders jump on every gap, prices in different centres stay close to each other.
[681] Let's work a quick simple-arbitrage profit on your calculator so the idea is concrete. Suppose a dealer buys US dollars ten thousand in one centre at eighty-four rupees twenty paise and sells them at the exact same moment in another centre at eighty-four rupees thirty-five paise. Press eighty-four point three five, minus, eighty-four point two zero, equals: zero point one five rupees gain per dollar. Now press multiply, ten thousand, equals: one thousand five hundred rupees of locked-in arbitrage profit.
[716] The risk behind all these deals has a formal name you should know: foreign exchange risk, or forex risk. It is the risk that a bank or customer suffers a loss from adverse exchange rate movements on open spot or forward foreign currency positions.
[733] In the exam, foreign exchange risk is also split into three types. Transaction risk is the cash-flow loss on an actual trade bill or loan payment already contracted in foreign currency. Translation risk is the accounting loss when a company restates its overseas branch or foreign-currency balance sheet into home currency at period end. And economic risk is the longer-term hit to future earning power when lasting exchange rate shifts weaken a firm's competitiveness.
[764] One last idea about the market. It has two floors. When banks deal with each other, that's the interbank market, the wholesale floor.
[772] When a bank deals with a customer, that's the merchant market. Merchant here means any customer, not only a trader. And the merchant rate is built on the interbank rate, with the bank's margin added.
[784] Try the market now. Rupee to dollar to euro and back to rupee, for a profit. Simple or compound arbitrage?
[795] Compound, because three currencies are involved. And this one: your branch sells dollars to a student. Interbank, or merchant market?
[806] Merchant. A bank dealing with a customer.
[809] One shorthand you'll meet in interbank questions: dealers and exam papers often write USD mio, MIO, which simply means US dollars in millions. Don't let it slow you down.
[822] Keep this link in view: your counter rate is the interbank rate, plus a margin. Exam sums on a counter rate built from the interbank rate and margin came up in December twenty twenty-five and June twenty twenty-six. We'll use it to answer our customer.
## Chapter 3 · When the money moves
[841] So far we have what foreign exchange is, its price, and where it's traded. Third on the board is the question every exporter asks: when does the money actually move?
[856] Here's a branch story. It's Friday afternoon. An exporter sells you his dollars at today's normal market rate, what dealers call a spot deal. We'll see exactly what spot means in a minute.
[868] He asks, When will the rupees reach my account? I pay salaries on Monday. Monday, or Tuesday? Pick one now.
[880] By the end of this chapter, you'll know. To answer him, you need four words: cash, tom, spot and forward. Each one names the day the money moves.
[891] That day has a name: the value date. It's the day the money actually changes hands, the settlement day.
[899] The four value dates come from FEDAI, the Foreign Exchange Dealers' Association of India, the banks' own body that frames the rules for forex dealing. Cash, also called ready, settles the same day.
[913] Tom, short for tomorrow, settles the next working day.
[917] Spot settles on the second working day after the deal.
[921] So, a deal on Monday. Spot is which day?
[927] Wednesday. Monday is the deal day. Tuesday is working day one. Wednesday is working day two.
[935] Notice what that means. Officers often assume spot means on the spot, so today. It doesn't. A spot deal done on Monday settles on Wednesday. Spot is not on the spot. The same-day deal is the one called cash.
[951] Spot is also the normal deal of the market. So when a dealer gives you a rate without saying more, it's a spot rate.
[959] And forward is any date beyond spot. A forward deal fixes its price today, called the forward rate, for money that moves on that later date. The date is counted from the spot date, not from today. So for a Monday deal, spot is Wednesday, and a one-month forward falls one month after that Wednesday.
[979] If you want these in your notebook, pause the video and jot them down with the shorthand the exam uses. Cash, also called ready, same day, or T plus zero. Tom, next working day, or T plus one. Spot, second working day, or T plus two. Forward, beyond spot.
[1003] Now, the word working. Count with me. A deal on Friday, spot. Saturday doesn't count. Sunday doesn't count. Monday is working day one. Tuesday is working day two.
[1016] Why not Saturday? In India, the forex market itself does not work on Saturday. So when you count working days for a value date, skip Saturday, always.
[1027] Back to our exporter's spot deal on Friday. Do his rupees arrive on Monday, or Tuesday?
[1036] Tuesday, the second working day. If he needs the rupees sooner, he can ask for a cash deal, value today, instead of spot.
[1044] Holidays are skipped too, just like weekends. A Monday deal, with Wednesday a holiday, settles on Thursday.
[1051] Watch two holiday traps on real dates. First, for a two-currency deal like US dollar against rupee, both countries, India and the United States, must be open on the settlement day. Suppose a bank does a Tom deal on Thursday, fourth of May. Friday, fifth of May is a holiday in India; sixth and seventh are the weekend; and Monday, eighth of May is a holiday in the United States. Settlement rolls past every closed day and lands on Tuesday, ninth of May.
[1082] Second, watch for an irrelevant third-country holiday planted as a distractor. Suppose a dollar-rupee spot deal is struck on Wednesday, first of February. Friday, third of February is a US holiday, Saturday and Sunday are the weekend, and Monday, sixth of February is a European Union holiday. Ignore the European holiday completely: it does not touch a dollar-rupee deal. Thursday is working day one, Friday and the weekend are skipped, and Monday, sixth of February is working day two, the settlement date.
[1116] Now you count. A deal on Thursday, spot. Friday is working day one. Which day is working day two?
[1126] Monday. Saturday and Sunday don't count.
[1129] Dates are where marks slip. Value-date questions like this have come up in June twenty twenty-three, July twenty twenty-four, December twenty twenty-four, and again in June twenty twenty-six. Try a harder one: a deal on Wednesday, spot, and Thursday is a holiday. Which day?
[1154] Monday. The Thursday holiday doesn't count, so Friday is day one. Saturday and Sunday don't count either. Monday is day two.
[1162] Spot simply steps past a holiday. But a customer's forward contract has a fixed delivery date, so when that date lands on a holiday, one rule decides it. Forwards get their own class later, but this rule belongs with the dates. If the holiday was known at least three working days before the delivery date, there was time to plan, so delivery moves to the working day before.
[1186] If the holiday is declared suddenly, there's no time to settle early, so delivery moves to the next working day. So: known three working days ahead or more, go back. Sudden, go forward.
[1199] Apply it. A customer's forward contract falls due on a holiday announced a month ago. Deliver before, or after?
[1210] Before. It was known early, so go back. If it had been declared suddenly, the next working day.
[1217] Before we leave value dates, work one short branch case in today's exam style on a basic calculator. Picture Friday, thirteenth of March twenty twenty-six at your branch. An importer books a Tom deal to buy US dollars one lakh fifty thousand at eighty-four rupees forty paise per dollar; Monday is an ordinary working day in both Mumbai and New York. Later that morning, a corporate client asks you two quick things: first, the inverse quote, how many US dollars one rupee buys at eighty-four point four zero, to four decimal places with no options; and second, how many rupees its subsidiary needs to pay five thousand British pounds at one hundred and eight rupees twenty paise per pound.
[1261] Step one: on which date does the importer's Tom deal settle? Watch the weekend.
[1271] Monday, sixteenth of March twenty twenty-six. Tom is T plus one, the next working day, and Saturday and Sunday do not count.
[1280] Step two: how many rupees must the importer pay for US dollars one lakh fifty thousand at eighty-four point four zero? Press one five zero zero zero zero, multiply, eight four point four zero, equals.
[1303] One crore twenty-six lakh sixty thousand rupees. Always check whether the exam asks for the answer in rupees, lakhs, or crores.
[1313] Step three, no-options typed answer: what is the inverse quote for eighty-four point four zero rupees per dollar, to four decimal places? Press one, divide, eight four point four zero, equals.
[1334] Zero point zero one one eight US dollars per rupee. The calculator shows zero point zero one one eight four eight, which rounds cleanly to zero point zero one one eight.
[1345] Step four: how many rupees does the subsidiary need for five thousand British pounds at one hundred and eight rupees twenty paise per pound? Press five zero zero zero, multiply, one zero eight point two zero, equals.
[1367] Five lakh forty-one thousand rupees. Simple direct conversion: units of foreign currency multiplied by the direct rupee rate.
[1376] Keep this rule for value dates: cash is today, tom is next, spot is working day two, and forward counts from spot. And for a customer's forward on a holiday: known early, go back; sudden, go forward.
## Chapter 4 · Why rates move
[1393] So the money moves on fixed days. Now the fourth part, and our customer's real complaint: why the rate itself moves from day to day.
[1402] Think of a see-saw. On one side sit the people who want dollars. Importers paying bills. Students paying fees. Investors taking money out of India.
[1412] On the other side sit the people who have dollars to sell. Exporters. Families receiving money from relatives abroad. Investors bringing money into India.
[1422] When more people want to buy dollars than sell them, the buyers outweigh the sellers. So the price of a dollar goes up, and the rupee weakens.
[1432] When dollars pour in and the sellers outweigh the buyers, the price of a dollar comes down, and the rupee strengthens. That's the whole engine. One limit: the see-saw shows which way the rate moves, not how far.
[1446] So what tips the see-saw? We sort the causes into three groups: fundamental, technical and speculative. A simple way to hold them: the economy, the market's plumbing, and the mood.
[1459] The first group, the economy, needs one term you met in JAIIB. The balance of payments is India's account book with the world. Its current account holds trade, services, income and money sent home.
[1473] Its capital account holds investment and loans, in and out. And no, this current account is not the one at your branch. No cheque book comes with it.
[1483] Now the economy factors. A big current account deficit means India spends more dollars abroad than it earns. More people want dollars, so the rupee weakens.
[1494] Higher interest rates in India pull foreign money in, and that strengthens the rupee. So do strong growth, sound government finances, foreign investment and political stability. Their opposites weaken it.
[1507] The second group, technical, is the market's plumbing. Government controls on the market, and limits on how much money may move in and out of the country, belong here, because they change the pipes the money flows through, not what India earns or spends. So does the day's balance of buyers and sellers: on a quiet day with few sellers, one big order can move the rate more than usual.
[1530] The third group, speculative, is the mood: what traders expect. If they expect the dollar to rise, they buy it now, and their buying makes it rise.
[1540] Now the classic trap. If prices in India rise faster than in the US, meaning India's inflation is higher, does the rupee get stronger or weaker?
[1553] Weaker. If the same basket of goods gets dearer faster in India than in the US, each rupee buys less. So over time, the rupee is worth less against the dollar.
[1564] That idea has a name: purchasing power parity. Today you only need the idea.
[1571] Put the see-saw to work. Which of these strengthens the rupee: a bigger current account deficit, higher inflation in India than in the US, or more foreign investment coming in?
[1587] More foreign investment coming in. The other two weaken it. If you picked inflation, go back to the baskets: each rupee buys less.
[1596] Try a curveball. Which of these does not move the rupee-dollar rate: India's inflation, US interest rates, or Japan's rainfall?
[1608] Japan's rainfall. India's inflation and US rates both move it, because the rupee-dollar rate compares the two countries.
[1616] And one on the three groups. A government limit on how much money can flow out of the country. Fundamental, technical, or speculative?
[1628] Technical. It's a rule on the market's plumbing, not a change in the economy or the traders' mood.
[1633] We've seen what moves today's rate. One last thing: interest rates also set the price for a later date, the forward rate we met with the value dates. The short version first: the extra interest one currency pays is taken back in its forward rate. Now with round numbers. Today, eighty-five rupees a dollar. Rupee deposits pay seven percent a year, dollar deposits four.
[1657] Now a dealer tries three steps. One: change dollars into rupees today. Two: earn seven percent instead of four for a year. Three: change back into dollars at a forward rate he books today. If that forward rate were also eighty-five, he would keep three percent extra, with no risk at all.
[1677] Markets don't leave free money lying around. So the one-year forward rate settles higher, at more rupees for each dollar: roughly three percent above eighty-five, about eighty-seven and a half. That wipes out the extra three percent.
[1691] Eighty-seven and a half is a bigger number than eighty-five, so is the rupee at a premium? Careful. More rupees for the same dollar means each rupee is worth less later. So the rupee, the currency with the higher interest rate, is at a forward discount. The dollar, which now fetches more rupees, is at a forward premium. That rule is called interest rate parity. The full method and the sums come in the class on forward rates.
[1718] So does a higher rupee interest rate make the rupee stronger, or weaker? Think before I answer.
[1728] It depends on the question. Today's rate: stronger, because the higher rate pulls money in. The price fixed for a later date: a discount, to cancel the extra interest. Both are true.
[1741] And what determines that interest rate differential in the first place? In the exam, remember it is driven by all three of these: RBI's policy rates, domestic market demand and supply conditions, and prevailing global interest rates.
[1757] One more rule that catches officers out on forward quotes: under a direct quotation, when the forward foreign currency is at a discount, that discount is deducted from both the buying rate and the selling rate, never from just one side.
[1772] Hold the see-saw in one line: more rupees per dollar means a weaker rupee; a higher interest rate lifts that currency today, and puts that same currency at a forward discount.
## Chapter 5 · Who sets the rate in India?
[1785] Now we have everything we need to answer our customer's real question: who sets the rate in India? To answer it, we first need the three kinds of systems a country can choose.
[1796] A fixed rate is set officially, and the central bank holds it there. A floating rate is set by the market alone.
[1803] And a managed float is in between. The market sets the rate, and the central bank smooths it, with no fixed target. Keep that one in mind: it's where India is today.
[1814] Two words to keep apart. When a fixed rate is officially cut, that's a devaluation. When a floating rate falls in the market, that's a depreciation. And a market rise is an appreciation.
[1827] Now India's road to a market rate. It comes in two stretches: the controlled years, up to nineteen ninety-one, and then four quick reform steps. The controlled years first. After the Second World War, India had a par value system, a fixed official rate. It was part of the Bretton Woods system, a world agreement under which currencies were fixed against the dollar.
[1850] When that system broke down in nineteen seventy-one, the rupee was linked to the pound sterling.
[1855] And from September nineteen seventy-five, it was pegged to a basket of currencies, so that no single currency could pull it around. That ends the controlled years.
[1865] The reform steps begin with a storm. Step one, nineteen ninety-one. India ran short of dollars, and in July the rupee was devalued in two rounds, about eighteen percent in all.
[1878] So was the nineteen ninety-one cut a devaluation, or a depreciation?
[1885] Devaluation, because it was an official cut. A depreciation is a fall in the market.
[1891] Step two. March nineteen ninety-two, LERMS, the Liberalised Exchange Rate Management System. It was a dual rate. Anyone earning foreign exchange, like an exporter, had to sell forty percent of it at an official rate set by RBI. The other sixty percent was converted at the market rate. That was then. Today, RBI sets no official rate.
[1916] Step three. March nineteen ninety-three. The two rates were unified into one. From then on, the rupee's rate is market determined.
[1925] And step four, the next year, is a different kind of freedom. In August nineteen ninety-four, the rupee became convertible on the current account. India accepted Article Eight of the IMF, the International Monetary Fund: a promise to let everyday foreign payments, like trade, travel and money sent home, flow freely.
[1947] Convertible on the current account means you can change rupees into dollars for trade, services or travel without special permission. A few of those items are still banned, a few need approval, and a few have a cap; you'll meet that list in the class on remittances. Capital moves, like investing abroad, are a separate matter, with their own limits.
[1968] If you want the road in your notebook, pause the video and jot it down. Controlled years: par value, nineteen seventy-one sterling, seventy-five basket. Reform steps: ninety-one devaluation, ninety-two dual rate, forty and sixty, ninety-three unified, ninety-four current account convertible.
[1993] Here's the date papers come back to: since when has the rupee's rate been market determined?
[2001] March nineteen ninety-three. Not ninety-one, that was the devaluation. Not ninety-two, that was the dual rate.
[2009] So what does RBI do today? It doesn't fix the rate. In RBI's own words, it acts to keep the market orderly and to contain excessive volatility, which means sudden, wild swings. That's the managed float we met a minute ago.
[2025] When the swings get jerky, RBI sells dollars from its reserves, the dollars it keeps for the country, or buys dollars into them. The see-saw still moves. RBI only calms the wild swings.
[2038] So is there no official rate at all? There is a reference rate, published every working afternoon. Until July twenty eighteen, RBI published it. Since then, it comes from FBIL, Financial Benchmarks India.
[2054] FBIL builds the dollar rate from real deals done in the market around noon, in a random fifteen-minute slice between half past eleven and half past twelve. It publishes the rate at about half past one.
[2066] It's only a benchmark, used for things like converting figures in reports. RBI doesn't force it on your deal, and your counter rate needn't match it.
[2075] Now return to our eleven-o'clock question. Does RBI fix the rate every morning, or does each bank set any rate it likes?
[2087] Neither. RBI doesn't fix it: the rate moves with the market every day. And a bank can't pick any rate it likes either: the rate on its board has to start from the interbank market rate, and the bank only adds its margin.
[2101] Now you take the counter. Your customer asks, Who changed it, RBI? Answer him out loud, in one line.
[2114] Something like this: The market rate has moved since yesterday, sir. RBI only calms wild swings. Our board is the interbank rate, plus our margin.
[2123] In one sentence: India's rate has been market determined since nineteen ninety-three, and RBI steadies it; it doesn't fix it.
## Mixed practice
[2133] Now let's put it to work: five mixed questions first. Answer each before I do. One: a travellers cheque worded in rupees, but paid out in dollars. Foreign exchange, and which pocket?
[2149] Yes. Pocket two: rupee paper, foreign pay. Two: a deal on Friday, tom. Which day?
[2159] Monday. Tom is the next working day, and Saturday and Sunday don't count. Three: LERMS, the dual rate. Which year?
[2172] Nineteen ninety-two. Unified a year later, in ninety-three. Four: a sudden jump in traders' expectations that the dollar will rise. Fundamental, technical, or speculative factor?
[2186] Speculative, the mood. Five, the trap: rupee interest rates are higher than dollar rates. Is the rupee at a forward premium, or a forward discount? And does that higher rate lift the rupee today?
[2203] A forward discount, because the rupee already pays more interest. And yes, today it lifts the rupee, by pulling money in: two different questions. Count your score. Four or five, you're doing well; fewer, replay the part you missed tonight. Next, a quick past-exam round: six questions in recent shapes, statement checks, a negative question, and a typed numerical with no options.
[2228] Past-exam question one, a statement check. Which of these move the gap between two countries' interest rates? Statement one: RBI's policy rates. Statement two: demand and supply in the money market. Statement three: interest rates around the world. Only one and two, or all three?
[2253] All three. Each one moves either domestic or foreign interest rates and therefore shifts the gap between them.
[2260] Question two, watch the word not. Which of these statements is not true about exchange rate quotations? One: India uses the direct quotation method. Two: when the forward dollar is at a discount, you take it off the buying rate but not the selling rate. Three: a higher rupee-per-dollar rate means a weaker rupee.
[2286] Statement two is not true. Under a direct quote, a forward discount is deducted from both the buying rate and the selling rate.
[2294] Question three. On world markets, which is quoted as US dollars per one unit: the Japanese yen, the Swiss franc, or the Australian dollar?
[2307] The Australian dollar. It's one of the four, with the pound, the euro and the New Zealand dollar. The yen and the franc are quoted per dollar.
[2316] Question four, holiday trap. A dollar-rupee spot deal is struck on a Thursday. Friday is a holiday in the United States only, and the following Monday is a holiday in Japan. Pause the video if you need a moment: what is the settlement day?
[2339] Tuesday. Friday is skipped because the dollar's home is closed, Saturday and Sunday are the weekend, Monday is working day one because Japan has nothing to do with a dollar-rupee deal, and Tuesday is working day two.
[2353] Question five. An Indian company's foreign subsidiary shows a lower rupee value on its year-end consolidated balance sheet solely because the foreign currency weakened before closing day, with no actual cash flow. Is that transaction risk, translation risk, or economic risk?
[2374] Translation risk, because it arises from restating foreign-currency accounts into home-currency books rather than settling a cash payment.
[2382] Question six, typed numerical with no options. On Friday, twenty-seventh of March twenty twenty-six, a bank enters a Tom deal for US dollars two lakh at eighty-three rupees fifty paise per dollar, with no public holiday on Monday. Pause if you like, and work out the settlement date and the exact rupee amount.
[2414] Settlement date is Monday, thirtieth of March twenty twenty-six, skipping the weekend; and two lakh multiplied by eighty-three point five zero equals one crore sixty-seven lakh rupees.
## The map, from memory
[2428] Now the map. This time you fill it first. Five branches: our four things, and the answer to our customer. Say each one out loud before I draw it. Branch one: what is foreign exchange?
[2444] The money, plus three pockets. Branch two: what is its price, and where is it traded?
[2454] Rupees per dollar, a direct quote; more rupees means a weaker rupee. An over-the-counter market with no building, six players, and two floors, interbank and merchant. Branch three: the value dates?
[2471] Cash, tom, spot, forward. Spot is the second working day. And a customer's forward on a holiday: known three working days early, go back; sudden, go forward. Branch four: what moves the rate?
[2489] One see-saw, three groups of causes, and two traps: inflation, and the forward discount. Branch five: who sets India's rate?
[2502] The market, since March nineteen ninety-three, and the rupee convertible on the current account since ninety-four. RBI steadies, it doesn't fix. FBIL publishes the reference rate. That's the full picture.
## Close
[2516] So now you can define foreign exchange under FEMA, with its three pockets. You can name the value date of any deal. And you can say which factors push the rupee, and in which direction.
[2528] You can also explain India's road to a market rate, and what RBI and FBIL do. The sums on these ideas come in the forex sums classes ahead.
[2537] Small homework: without looking back at this video, sketch all five branches on paper on your own. Two minutes, that's all.
[2545] And next class, we walk up to the counter itself. One question there trips people up: at a forex counter, the rate on the board, is it the bank buying, or the bank selling?
[2559] That closes our first class of Module A. Rest up tonight, and come back fresh for the counter rates.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
