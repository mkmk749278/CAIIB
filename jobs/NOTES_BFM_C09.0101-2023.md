# Write the notes of one class: CAIIB Bank Financial Management · class C09: Options · 2027-01-01 20:23 IST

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
"id": "C09", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Picture Mr. Iqbal, a South Bank customer holding one hundred shares bought at five hundred rupees each. He expects the price to stay flat for a month and wants extra income without selling.
[13] Should he buy a put, or sell a call?
[20] Keep your choice in mind for chapter four. First, a quick directional recall from last class's ten-crore six by nine FRA bought at six point two zero percent, when the reference fixed at five point eight zero percent: who pays whom?
[39] The buyer pays the seller, because rates fell below the FRA rate, and the discounted cheque comes to ninety-nine thousand three hundred sixty-nine rupees twenty-two paise.
[50] And from two classes back: does a futures buyer hold a right, or an obligation?
[60] An obligation, and the seller has one too. Tonight's tool gives one side a right instead.
[66] Calls, puts, moneyness and option payoffs come up in almost every sitting we have recalls for, as quick checks and as full case sets.
[76] In this class we cover calls and puts, split an option premium, separate payoff from net profit, and see how to hedge while keeping upside.
## Chapter 1 · Call, Put, and Option Styles
[85] Start with how an option differs from a forward or a future.
[90] Forwards and futures bind both sides. An option gives the buyer a right, with no obligation.
[97] The seller, or writer, accepts the binding obligation if the buyer chooses to exercise.
[103] For that privilege, the buyer pays an upfront fee called the premium to the seller.
[108] A call option gives the buyer the right to buy the underlying at a fixed strike price.
[114] A put option gives the buyer the right to sell the underlying at a fixed strike price.
[118] Quick check: if you expect a stock or currency to rise, do you buy a call or a put?
[129] Buy a call, because buying at a lower strike pays off when prices climb.
[134] Remember this asymmetry: the buyer can lose at most the premium; the seller can gain at most that same premium.
[143] Now check exercise style. Many learners assume European and American options mean where the contract trades.
[149] Geography has nothing to do with it. Style only tells you when the buyer can exercise.
[155] A European option is exercised only on expiry day; an American one on any day up to expiry.
[163] Which style do India's exchange-traded currency options and equity options use?
[172] European. Exchange currency and equity options in India are European, and so are RBI's plain-vanilla, meaning standard no-frills, OTC options for users.
[184] Seven currency pairs trade there, in lots of one thousand dollars, euros or pounds, or one lakh yen for the yen-rupee pair, with premium and settlement in rupees.
[195] Quick check on option basics. First: who carries the binding obligation in an option contract?
[205] The option seller or writer, because the buyer holds only a right.
[210] Second: can you exercise an Indian exchange dollar-rupee call ten days before expiry?
[220] No, because Indian exchange currency options are European and exercise only on expiry day.
[227] So the buyer holds the right with capped loss, the seller carries the obligation, and India's exchange options are European.
## Chapter 2 · Moneyness and the Two Halves of Premium
[234] Now moneyness. But tell me first: what is the maximum amount an option seller can ever earn?
[245] Only the premium received upfront. Now compare spot price against strike price, which markets call moneyness.
[252] Start with a call, the right to buy at strike price K. When is a call immediately valuable?
[262] When spot exceeds strike. For a call: spot above strike is In-the-Money, equal is At-the-Money, below is Out-of-the-Money.
[272] Watch the classic exam trap. Many assume a put is also In-the-Money when spot exceeds strike.
[279] Flip it. A put is the right to sell at strike price K. Selling at five hundred when market is four eighty wins.
[287] So a put is the mirror: spot below strike is In-the-Money, equal is At-the-Money, above is Out-of-the-Money.
[295] Moneyness came up in December twenty twenty-three, July twenty twenty-four, and repeatedly in December twenty twenty-six.
[302] Those papers print spot, strike and premium together and ask in, at or out of the money. The premium is a distractor; moneyness compares only spot with strike.
[314] And keep in the money apart from breakeven. A call is in the money as soon as spot passes strike, but its buyer breaks even only at strike plus premium.
[324] Now split option premium into two blocks: Premium equals Intrinsic Value plus Time Value.
[331] Intrinsic value is what exercising now would give: spot minus strike for a call, strike minus spot for a put, never below zero.
[340] Every At-the-Money and Out-of-the-Money option has zero intrinsic value; its entire premium is time value.
[347] Time value is Premium minus Intrinsic Value. It pays for the chance of a favourable move before expiry.
[353] Quick sum one: a call with spot five hundred twenty-five, strike five hundred ten, and premium twenty-two rupees.
[361] Five hundred twenty-five minus five hundred ten equals fifteen rupees intrinsic value. Twenty-two minus fifteen equals seven rupees time value.
[370] Intrinsic value came up in July twenty twenty-four, December twenty twenty-five, and December twenty twenty-six. Recent papers also reverse it and ask for the strike.
[381] For a call in the money, strike is spot minus intrinsic value. For a put in the money, strike is spot plus intrinsic value.
[391] As expiry nears, time value melts away, and it's zero on expiry day. It's highest when the option is At-the-Money.
[400] Five things drive the premium: spot, strike, time to expiry, volatility, and interest rates.
[407] Higher volatility lifts both call and put premiums, because wider swings raise payoff odds while losses stay capped.
[416] The direction of each driver matters too. A higher spot lifts a call and lowers a put, so a put's value moves against the share price. A higher strike does the reverse. More time to expiry lifts both. And a higher interest rate lifts the call a little and lowers the put.
[435] Watch one trap: is an option premium calculated like a forward premium, from the interest-rate difference alone?
[446] No. A forward premium is just the interest-rate gap; an option premium also prices strike, time and, above all, volatility.
[456] Old papers also ask for the five Greeks. They are only names for a question: if one thing moves, how much does the premium move?
[465] Delta: the share price moves by one rupee. Gamma: how fast delta itself changes. Theta: one day passes, and the option you bought loses a little value. Vega: volatility changes. Rho: the interest rate changes.
[482] A call's delta is between zero and one, because a call gains when the price rises. A put's delta is between minus one and zero. Now, an option's delta is zero point six, and the share rises by five rupees. How much does the premium rise, roughly?
[505] Three rupees.
[506] There is also a rule that ties a call and a put together, when they have the same strike and the same expiry date. It is called put-call parity. The call, plus today's value of the strike, equals the put, plus the share.
[521] Try it. The call costs seven rupees. The strike is one hundred and five, one year away, and interest is five percent. The share is at one hundred and two. What should the put cost?
[547] First bring the strike back to today: one hundred and five divided by one point zero five is one hundred. Seven plus one hundred is one hundred and seven. Take away one hundred and two, and the put is five rupees.
[560] Quick check on moneyness. First: spot is four hundred eighty, strike five hundred. Is a put In-the-Money or Out-of-the-Money?
[573] In-the-Money, because spot is below strike, giving twenty rupees of intrinsic value.
[579] Second: an Out-of-the-Money call trades at nine rupees. What is its intrinsic value?
[589] Zero, because intrinsic value never goes below zero; all nine rupees are time value.
[596] Puts flip moneyness, intrinsic value stops at zero, and higher volatility lifts both calls and puts.
## Chapter 3 · Payoff, Profit, and the Four Positions
[603] Before the payoffs, one question. On expiry day, what is any option's time value?
[613] Zero. So on expiry day, payoff equals intrinsic value alone.
[618] Now guard against the second big misconception: confusing gross payoff with net profit.
[624] Payoff ignores upfront premium. Buyer net profit is Payoff minus Premium; seller net profit is Premium minus Payoff.
[633] Picture four payoff shapes, flat when the option lapses and sloping once it pays, where Long means buyer and Short means seller: Long Call, Long Put, Short Call, and Short Put.
[646] Long Call breaks even at strike plus premium; loss caps at premium, profit is unlimited.
[652] Long Put breaks even at strike minus premium; loss caps at premium, and the most it can make is strike minus premium, if the price falls to zero.
[661] Short Call and Short Put sit on the opposite side: the writer's gain is capped at the premium received, while losses can run deep.
[669] A short call's loss is unlimited. A short put's loss is large, but it stops at strike minus premium.
[676] Read whether the question asks about the buyer or the seller. On a put, the seller's best case is the premium; the buyer's best case is strike minus premium.
[685] And do not mix a forward with an option. Sell dollars forward at seventy-seven, and if spot ends at seventy-nine you lose two rupees a dollar. Buy a put at seventy-seven instead, and it simply lapses; you lose only the premium.
[700] Sum two, full worked. An importer client of South Bank buys an exchange dollar-rupee call: ten lots, ten thousand dollars.
[709] Strike eighty-four rupees, premium sixty paise per dollar, and the expiry FBIL rate, published by Financial Benchmarks India, is eighty-five twenty.
[721] Unit payoff: eighty-five point two minus eighty-four equals one point two zero rupees.
[727] Net profit per dollar: one point two minus zero point six equals zero point six zero rupees.
[734] Multiply by ten thousand dollars: buyer gains six thousand rupees; seller loses six thousand rupees.
[741] Commonest error: stopping at twelve thousand rupees, which is gross payoff before deducting six thousand premium.
[748] That's the importer's hedge: a dollar call caps his rupee cost. An exporter does the mirror and buys a dollar put.
[756] One more trap: check whether the premium is given per unit or as a total. If it is the total for the whole contract, find the payoff on all the units first, then take the total premium away once.
[768] Sum three, with fewer hints: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four hundred sixty-five. Pause the video if you want a moment: what is the buyer's net profit?
[793] Five hundred minus four sixty-five equals thirty-five payoff. Minus eighteen equals seventeen, times one hundred equals one thousand seven hundred rupees.
[803] Your turn, sum four: a call on one hundred shares, strike five hundred twenty, premium fourteen, expiry spot five hundred five. What is the buyer's net profit?
[823] Spot five zero five sits below strike five twenty, so the call lapses. Payoff is zero; net loss is one thousand four hundred rupees.
[833] Quick check on payoffs. First: a put has strike ninety and premium four. What is breakeven?
[843] Eighty-six, because put breakeven is strike minus premium.
[847] Second: which single option position carries theoretically unlimited loss?
[856] A naked short call, because underlying prices have no ceiling.
[861] Net profit always counts the premium. And a naked call writer's risk has no ceiling.
## Chapter 4 · Hedging, Vanilla vs Structured, and Embedded Options
[866] Last piece, hedging strategies. If a call expires Out-of-the-Money, who keeps the premium?
[876] The seller. Now ask why treasurers pay option premium instead of booking a free forward.
[882] A forward locks both sides; buying an option sets a safety floor while keeping favourable upside open.
[889] Two hedging strategies matter for exams. First, a protective put: hold the asset and buy a put.
[896] Like insurance, the put caps the worst loss and keeps the upside; unlike insurance, it covers only the price.
[903] Second, a covered call: hold the asset and sell a call. That brings us right back to Mr. Iqbal from our opening.
[911] If you picked sell a call, you got it right. Writing a call against shares he already owns is a covered call.
[918] Sum five, his numbers: one hundred shares bought at five hundred, and one hundred calls sold at strike five twenty, premium fifteen.
[928] Scenario A: shares jump to five forty. Stock gains forty per share, four thousand rupees.
[935] On the short call, he pays twenty payoff against fifteen premium, losing five per share, five hundred rupees.
[942] Combined net profit: four thousand minus five hundred, three thousand five hundred rupees. His upside caps at strike minus cost, plus premium.
[952] Scenario B: shares slip to four ninety. The stock loses one thousand rupees, the call lapses, and he keeps the fifteen hundred premium.
[961] Net profit is five hundred rupees; the premium cushioned the drop down to breakeven four eighty-five.
[967] Now one regulatory line from RBI: plain-vanilla versus structured options.
[973] Plain-vanilla European calls and puts, plus interest rate caps and floors, options paying when a floating rate goes above a ceiling or below a floor, are generic derivatives. Retail users may only buy options.
[986] With one exception, on interest rates. A retail user may buy a cap and sell a floor together. That pair is called a collar. The other way round is a reverse collar. It is allowed only if the user does not earn premium on the whole deal.
[1002] Anything else, like a barrier option that switches on or off at a set price, or a digital option that pays a fixed sum or nothing, is structured: allowed only for non-retail users, after deeper risk checks called enhanced due diligence.
[1017] Leveraged derivatives, which can pay out more than the contract's face value, or notional, are barred for users. And bonds that let the issuer repay early or the holder exit early, callable or putable bonds, simply carry options tucked inside the debt.
[1033] Quick check on strategies. First: does a covered call cap your upside or cap your downside?
[1044] It caps your upside at the strike price, while the premium only cushions a small drop.
[1049] Second: can a retail user write a covered dollar call option with an Indian bank?
[1058] No. Writing covered options is for non-retail users only. For dollars, a retail user may only buy options.
## Close
[1066] Mixed check: an exchange dollar-rupee put, strike eighty-five, premium one rupee, expiry spot eighty-four.
[1074] Is it In-the-Money, what is net profit per dollar, and could the buyer exercise a week early?
[1087] In-the-Money, because spot is below strike; net profit is zero, one minus one; and no early exercise, because it is European.
[1097] Now one case with two clients, the way recent papers set it. At South Bank, Client A, an importer, buys pound-rupee calls on twenty thousand pounds, strike one hundred eight fifty, premium one rupee twenty-five a pound.
[1113] Client B, an exporter, buys dollar-rupee puts on fifteen thousand dollars, strike eighty-six forty, paying twelve thousand rupees in total as premium. At expiry, FBIL fixes the pound at one hundred ten sixty and the dollar at eighty-five twenty.
[1130] Step one: is Client A's call in the money, and where does it break even?
[1140] In the money, because spot is above strike. Breakeven is one hundred eight fifty plus one twenty-five: one hundred nine seventy-five.
[1149] Step two: pause the video to key it in: what is Client A's net profit?
[1165] One hundred ten sixty minus one hundred eight fifty is two rupees ten; less one twenty-five premium is eighty-five paise; times twenty thousand pounds: seventeen thousand rupees. The writer loses the same.
[1179] Step three, back to Client B: fifteen thousand dollars of puts at strike eighty-six forty, expiry dollar at eighty-five twenty, and twelve thousand rupees total premium. What is Client B's net profit?
[1205] Eighty-six forty minus eighty-five twenty is one rupee twenty, times fifteen thousand dollars: eighteen thousand. Take the total premium away once: six thousand rupees.
[1216] Step four: if the dollar had fixed at eighty-seven ten instead, what would Client B lose?
[1227] Only the twelve thousand rupees of premium; the put lapses. A forward sale at eighty-six forty would have lost seventy paise on every dollar.
[1236] Five exam-style questions before we close. Question one, three statements. A call has strike six hundred, premium fifty, spot six hundred thirty-five. One: intrinsic value is thirty-five. Two: time value is fifteen. Three: the buyer's maximum loss is six hundred. Which are correct?
[1263] One and two. The buyer can lose only the fifty-rupee premium.
[1268] Question two, no options: an in-the-money call has spot ninety-two forty and intrinsic value one rupee sixty-five. What is the strike?
[1286] Ninety rupees seventy-five paise: spot minus intrinsic value.
[1291] Question three: spot the false statement among these three. One: higher volatility raises both call and put premiums. Two: spot price and put value move in opposite directions. Three: a higher premium turns a call from out of the money to in the money. Which one is false?
[1316] The last. Moneyness depends only on spot and strike.
[1321] Question four: a put has strike four hundred and premium twenty-two. What is the buyer's maximum profit, and the seller's maximum profit?
[1336] The buyer, three hundred seventy-eight, if the price falls to zero. The seller, twenty-two, the premium.
[1343] Question five, no options: a dealer buys a call on two hundred shares at strike three hundred ten, paying two thousand six hundred rupees in total. Expiry spot is three hundred thirty-two. Pause the video and check the trap: what is the net profit?
[1372] One thousand eight hundred rupees. Twenty-two times two hundred is four thousand four hundred, less the total premium once.
[1380] We built this class in four steps. What were they?
[1388] One: calls, puts, and European style. Two: moneyness and premium split. Three: payoffs and profit. Four: hedging strategies and RBI's vanilla-versus-structured rule.
[1401] Calls and puts, premiums, payoffs, covered calls, and vanilla against structured. That is the whole option page of the exam.
[1410] One practice sum before next time: Mr. Iqbal holds one hundred shares bought at five hundred and buys one hundred puts at strike five hundred, premium twelve.
[1420] Work out his net result if the shares fall to four hundred fifty at expiry, and bring that figure next time.
[1432] Next class opens RBI's derivative rulebook to test whether a bank may rebook an exporter's cancelled forward in November twenty twenty-six.
[1441] Do that protective put for Mr. Iqbal before the next class. After that, we read RBI's rules on who may sell him one.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
