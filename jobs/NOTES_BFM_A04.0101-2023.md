# Write the notes of one class: CAIIB Bank Financial Management · class A04: Cross Rates and the Chain Rule, Solved on a Basic Calculator · 2027-01-01 20:23 IST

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
"id": "A04", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Picture an exporter in Tiruppur walking up to your desk. She ships T-shirts to Germany and gets paid in euros, yet your dealing screen shows only euro-dollar and dollar-rupee. There is no euro-rupee quote on the board.
[15] Forex sums came up in all seven exam cycles we checked, and cross rates sit right inside that core.
[22] That answers the question from our last class, how a bank builds a rate when no direct quote exists. It crosses through a third currency, creating a cross rate.
[33] So what rupee rate does our Tiruppur exporter get for her euros? Keep that picture on the board.
[43] By the end of this class, you'll build any cross rate cleanly in under a minute.
## Chapter 1 · Reading a quote
[48] Every quote is a pair of currencies. Euro-dollar one point zero eight five zero means one euro costs one point zero eight five zero dollars.
[59] The currency on the left is the base. Always one unit. The one on the right is the quote currency. It tells you the price.
[68] Quick check. In dollar-rupee eighty-five point six zero, which currency is the base?
[77] The dollar. One dollar costs eighty-five point six zero rupees. That's a direct quote: so many rupees for one unit of foreign currency. India quotes directly.
[89] Turn it round, and you get an indirect quote: either per one rupee, as we saw earlier, or in exam sums, foreign currency for a hundred rupees. A hundred, divided by eighty-five point six. One point one six eight two dollars per hundred rupees.
[107] With two sides, use two simple words: flip and swap. The indirect bid is where the bank buys rupees and sells dollars, equal to a hundred divided by the direct ask. The indirect ask is where the bank sells rupees and buys dollars, equal to a hundred divided by the direct bid.
[128] Listen carefully to why. Here the rupee is the base. In an indirect quote you are pricing foreign currency per hundred rupees, so when the bank buys dollars it wants more dollars for its hundred rupees, the higher figure one point one six eight two. When it sells dollars it gives fewer dollars, the lower figure. That's why indirect quotes follow buy high, sell low.
[154] And remember the two sides. The bid is where the bank buys the base currency. The ask is where it sells it.
[162] Now the word for today. A cross rate is the rate between two currencies, fixed through a third. Usually the dollar.
[170] Keep two names straight right from the start. Cross rate is the exchange rate you get between two currencies through a third currency when no direct market quote exists; chain rule is the arithmetic method used to work out that cross rate.
[186] You see cross rates in India every working day. Around one-thirty in the afternoon, FBIL, Financial Benchmarks India Limited, publishes reference rates for dollar-rupee, euro-rupee, pound-rupee, and yen-rupee. Those last three are crossed through dollar-rupee, with yen quoted per hundred to two decimals and the others to four, while merchant and exam cross rates go to four decimals.
[210] Let's check three quick points before we touch the keys. First, in pound-dollar, which currency is the base?
[220] The pound. Second, rupees for one dollar, direct or indirect?
[228] Direct. Third, slower this time. The direct quote is eighty-five point six zero, eighty-five point six two. Which figure gives the indirect bid?
[242] The direct ask. A hundred divided by eighty-five point six two. Flip and swap.
[249] Look at the two anchors on the board: base on the left, one unit, and a cross rate travels through a third currency.
## Chapter 2 · Cross rates: multiply or divide
[256] Our Tiruppur exporter's euros are still waiting. Remind me, in euro-dollar, which currency is the base?
[266] The euro. Now look where the dollar sits. In euro-dollar, it's on the right. In dollar-rupee, it's on the left. Opposite sides.
[275] Rule one on the board. Opposite sides multiply, like with like. When the dollar sits on opposite sides, multiply. The dollars cancel out and leave you with euro-rupee.
[285] And multiply like with like: bid with bid, ask with ask. Small times small gives the smallest answer, which is the bank's bid.
[295] Press along. Euro-dollar: bid one point zero eight five zero, ask one point zero eight five five. Dollar-rupee: bid eighty-five point six zero, ask eighty-five point six two.
[308] Bid: key one point zero eight five, you don't need the trailing zero, times eighty-five point six, equals.
[321] Ninety-two point eight seven six zero.
[324] Ask: one point zero eight five five, times eighty-five point six two, equals.
[336] Ninety-two point nine four zero five.
[338] Watch one common slip: multiplying the euro-dollar bid by the dollar-rupee ask gives ninety-two point eight nine seven seven. That's wrong, because bid must go with bid.
[350] A cross rate's spread, in percent, is about the two spreads added. So a cross costs a little more.
[356] By market convention, euro, pound, Australian dollar, and New Zealand dollar are quoted with the dollar on the right, so they always multiply with dollar-rupee.
[365] Pound-rupee and euro-rupee cross sums have come up in past exams again and again: December twenty twenty-four, June twenty twenty-five, December twenty twenty-five, June twenty twenty-six, and December twenty twenty-six.
[380] Notice how the examiner asks it. In December twenty twenty-four the pound-rupee bid came with four-decimal quotes and no options at all: you typed the rate. Other papers use round figures with close options. Either way, the side decides the mark.
[396] So never round either leg before you multiply. Key all four decimals into your twelve-digit calculator, multiply straight through, and round only the final cross rate to four decimal places.
[408] Your turn on your calculator. Your calculator, your pace; pause whenever you need to. Pound-dollar: bid one point two six five zero, ask one point two six six zero. Same dollar-rupee: eighty-five point six zero, eighty-five point six two. Find pound-rupee, bid and ask.
[443] Bid, one point two six five, times eighty-five point six. One hundred eight point two eight four zero. Ask, one point two six six, times eighty-five point six two. One hundred eight point three nine four nine.
[457] Now rule two. Look at dollar-rupee and dollar-yen. Dollar-yen: bid one hundred forty-nine point five zero, ask one hundred forty-nine point six zero. The dollar is the base in both. Same side.
[472] When the dollar sits on the same side in both, divide. Here, rupees per dollar, divided by yen per dollar, gives rupees per yen.
[480] And here the sides cross. For the bid, divide the rupee bid by the yen ask. For the ask, divide the rupee ask by the yen bid.
[490] Why? The bid must be the smallest answer you can make. So put the smaller rupee figure on top, and the bigger yen figure below.
[498] Keep this hook on the board: same side divides, small over big for bid. Small on top, big below gives the smallest answer, the bid. The ask is the reverse: big on top, small below.
[512] Press along. Eighty-five point six, divided by one forty-nine point six, times a hundred, for per hundred yen, equals.
[527] Fifty-seven point two one nine three.
[530] Ask: eighty-five point six two, divided by one forty-nine point five, times a hundred, equals.
[544] Fifty-seven point two seven zero nine.
[547] If you divided bid by bid and ask by ask, you landed on fifty-seven point two five seven five, and fifty-seven point two three two six.
[556] Look. That bid is above that ask. That can't be. So always check: is my bid below my ask?
[568] Same side works on the right too. Euro-dollar and pound-dollar: the dollar is the quote currency in both. Divide, and cross the sides, for euro-pound.
[578] Two classic traps sit right here: dividing bid by bid instead of crossing sides, and forgetting to multiply by a hundred for yen, which leaves you with a per-one-yen figure a hundred times too small.
[592] Let's check the operation before we move on. First, euro-dollar and dollar-rupee: multiply or divide?
[603] Multiply. The dollar sits on opposite sides. Second, dollar-rupee and dollar-yen?
[612] Divide. The dollar is on the same side. Third, the step people mix up most. For the yen-rupee bid, which yen figure do you divide by?
[626] The yen ask, the bigger one. So the bid comes out smaller.
[630] Read both rules back off the board. Opposite sides multiply, like with like. Same side divides, small over big for bid.
[640] One quick bridge before we move on. If an exam gives you forward quotes instead of spot quotes for both legs, the very same two rules apply once you have each leg's forward bid and ask, which we'll build in our next class.
## Chapter 3 · The chain rule
[653] Longer chains next.
[655] Whether a question has two links through the dollar or three or four links across several currencies, the arithmetic method behind it is the chain rule. Think of rings, each holding the next.
[668] The chain rule came up in June twenty twenty-three, December twenty twenty-three, and December twenty twenty-four, including a multi-statement question. Remember what is true about it: it derives an exchange rate indirectly through an intermediary currency, it produces a cross rate, and it is used when a direct quote is absent.
[690] Watch the statement trap here: claiming the chain rule always requires more than three currencies or three-plus links is false, because even a two-link pound-to-dollar-to-rupee cross rate uses the chain rule.
[704] How many rupees for one pound? On another day's rates: one pound is one point one seven euro. One euro is one point zero eight five dollars. One dollar is eighty-five point six zero rupees.
[718] See how each ring starts with the currency the last one ended in? Pound, euro, dollar, rupee.
[725] So multiply along the chain. One point one seven, times one point zero eight five, times eighty-five point six, equals.
[742] One hundred eight point six six four nine.
[745] Sometimes a ring starts with a number other than one, such as a hundred yen. Then keep this hook on the board: right side on top, left side below. Multiply the right-hand numbers, and divide by the left-hand ones.
[759] Your turn. One pound is one point one seven euro. Zero point nine two one seven euro is one dollar.
[766] One dollar is one forty-nine point five yen. A hundred yen is fifty-seven point two two rupees. Rupees for one pound? Press it through yourself first, and pause me if you're mid-way.
[794] Right side: one point one seven, times one forty-nine point five, times fifty-seven point two two. Then divide by zero point nine two one seven, and by a hundred.
[804] One hundred eight point five eight eight nine. If you multiplied by zero point nine two one seven, you got ninety-two point two four nine six. Too small. Check the left side.
[815] One more before we test the logic. At the first chain's rate, one hundred eight point six six four nine rupees per pound, how many pounds do you get for five lakh rupees? Stop and think before pressing multiply. Pause if you like.
[840] Divide. The rate is rupees for one pound. You have rupees and want pounds, so divide. Five lakh, divided by one hundred eight point six six four nine.
[856] Four thousand, six hundred one pounds, thirty pence.
[860] Two quick checks on chains. First, in a chain, what joins each ring to the next?
[869] The same currency. Second, mind the units. A ring starts with a hundred yen. Multiply by that hundred, or divide?
[880] Divide. It's on the left-hand side.
[883] So chains come down to one clean line: link the rings, right side on top, left side below.
## Chapter 4 · Exam case
[890] Now bring our Tiruppur exporter back to the counter. Forty thousand euros come in, so the bank buys euros. Which side of the cross rate applies?
[903] The bid. The bank buys the base, the euro: ninety-two point eight seven six zero. Round the cross rate to four decimals first, as we did in our last class. Before the bank's margin, how many rupees? Pause if you want to key it.
[928] Forty thousand times ninety-two point eight seven six. Thirty-seven lakh, fifteen thousand, forty rupees. Then the bank's margin comes off.
[937] Now the opposite deal. A Coimbatore importer pays twenty lakh yen to Japan. Using our yen-rupee quote, fifty-seven point two one nine three, fifty-seven point two seven zero nine per hundred, the bank sells yen. Which side, and how many rupees? Take a moment with it; pause me if you need.
[968] The ask, fifty-seven point two seven zero nine per hundred. Twenty lakh yen is twenty thousand hundreds. Eleven lakh, forty-five thousand, four hundred eighteen rupees.
[979] Now one with no options. Work backwards. Euro-rupee is ninety-two point eight seven six zero, ninety-two point nine four zero five.
[989] Euro-dollar is one point zero eight five zero, one point zero eight five five. Find dollar-rupee, bid and ask. Pause and press.
[1012] Here the euro is the link, the base in both. Same side, so divide, and cross the sides. Bid: ninety-two point eight seven six, divided by one point zero eight five five.
[1024] Eighty-five point five six zero six. Ask: ninety-two point nine four zero five, divided by one point zero eight five. Eighty-five point six five nine four.
[1035] If you got exactly eighty-five point six zero, you divided bid by bid. It looks right. It's the trap.
[1042] One more. A London bank wants fifty lakh rupees in its rupee Vostro account with us, and pays dollars into our Nostro. Which rate applies?
[1055] The bank is buying its dollars, and they're already in our Nostro. So TT buying, as for any inward remittance.
[1062] Interbank bid eighty-five point six zero, less point zero eight percent. Eighty-five point five three one five. Fifty lakh, divided by that.
[1077] Fifty-eight thousand, four hundred fifty-eight dollars. Divide by the ask, and you'd ask for fewer dollars. Wrong side: the bank is buying.
[1086] Now let's work through a branch case in today's exam style, where you derive the cross rates yourself before touching the customer's amount.
[1094] Picture an afternoon at your branch. A garment exporter in Ludhiana brings in an export remittance of eighty thousand pounds. At the same desk, a machine-parts importer needs to remit fifteen lakh yen to Tokyo.
[1108] Your dealing room screen shows three interbank quotes: dollar-rupee eighty-three point two four zero zero, eighty-three point two six zero zero; pound-dollar one point two six seven zero, one point two six eight zero; and dollar-yen one hundred fifty-four point four zero, one hundred fifty-four point six zero. The bank charges an exchange margin of point one zero percent on both deals.
[1133] Step one. Find the interbank pound-rupee buying rate, rounded to four decimal places. Keep all digits unrounded while multiplying. Pause if you want to try it first.
[1157] The dollar sits on opposite sides in pound-dollar and dollar-rupee, so multiply bid with bid. Key one point two six seven zero, times, eighty-three point two four zero zero, equals. Your calculator shows one hundred five point four six five zero eight. Rounded to four decimals, that is one hundred five point four six five one.
[1179] Step two. Apply the point one zero percent buying margin to get the customer TT buying rate, and find the rupee amount credited to the Ludhiana exporter for eighty thousand pounds. Pause and press.
[1206] On a buying deal, the bank deducts its point one zero percent margin, so times point nine nine nine. Key one hundred five point four six five one, times point nine nine nine, equals one hundred five point three five nine six three and a few extra digits, which rounds to one hundred five point three five nine six. Now key one hundred five point three five nine six, times eighty thousand, equals eighty-four lakh, twenty-eight thousand, seven hundred sixty-eight rupees.
[1238] Step three. Now for the Tokyo importer who needs fifteen lakh yen. First find the interbank yen-rupee selling rate per hundred yen to four decimals, then add the point one zero percent selling margin, and calculate the rupee amount debited. Pause if you want to work all three steps yourself.
[1275] The dollar is on the left in both dollar-rupee and dollar-yen, so divide and cross the sides. For the selling rate, put the higher dollar-rupee ask on top and the lower dollar-yen bid below. Key eighty-three point two six, divided by, one fifty-four point four, times, one hundred, equals. That gives fifty-three point nine two four eight seven, which rounds to fifty-three point nine two four nine per hundred yen.
[1303] Now add the selling margin of point one zero percent, so times one point zero zero one. Key fifty-three point nine two four nine, times one point zero zero one, equals fifty-three point nine seven eight eight two, which rounds to fifty-three point nine seven eight eight. Fifteen lakh yen is fifteen thousand hundreds. Key fifteen thousand, times fifty-three point nine seven eight eight, equals eight lakh, nine thousand, six hundred eighty-two rupees.
[1335] Eight past-exam questions on cross rates now, in the forms recent papers use. Pause the video whenever you want extra time on your calculator.
[1345] Question one, concept check. When no direct quote is available between two currencies, what is the arithmetic method used to work out their exchange rate through a third intermediary currency called?
[1361] The chain rule, and the exchange rate it produces is called a cross rate.
[1366] Question two, statements. One, the chain rule finds a rate through a third currency. Two, it can be used even when a direct quote is available. Three, two links through the dollar are enough for it. Which statements are correct?
[1388] One and three. Statement two is the trap: the chain rule is for when there's no direct quote.
[1395] Question three, watch the word not. Which of the following statements is not correct? A, in an indirect quote, the bank buys high and sells low. B, when the dollar sits on opposite sides, you multiply bid with bid and ask with ask. C, when the dollar is the base in both quotes, you divide bid by bid to get the cross bid. D, a valid cross bid must always be lower than the cross ask.
[1429] Option C is not correct. When the dollar is the base in both quotes, same side divides, small over big for bid, so you divide the rupee bid by the foreign ask.
[1441] Question four, no options, type to four decimal places. Dollar-rupee is eighty-two point five four four five, eighty-two point six zero two five. Pound-dollar is one point two two one two, one point two four one three. What is the pound-rupee bid rate? Think it through; the pause button is yours.
[1474] One hundred point eight zero three three. Multiply one point two two one two by eighty-two point five four four five without rounding early, giving one hundred point eight zero three three four three four, which rounds to one hundred point eight zero three three.
[1490] Question five, spot the slip. Dollar-rupee is eighty-four point one zero zero zero, eighty-four point two zero zero zero. Pound-dollar is one point two five zero zero, one point two five two zero. One candidate gets one hundred five point two five zero zero for the pound-rupee bid, and another gets one hundred five point one two five zero. Which one is right, and why?
[1521] One hundred five point one two five zero is right, because bid times bid is one point two five times eighty-four point one zero. One hundred five point two five zero zero is the bid-times-ask slip.
[1534] Question six, branch deal. A customer sells one lakh pounds to your branch. Pound-dollar is one point two six five zero, one point two six seven zero, and dollar-rupee is eighty-three point two zero, eighty-three point three zero. Ignore margin. What cross rate applies, and how many rupees does the customer receive? Pause and press.
[1568] The bank is buying pounds, so use the bid cross rate: one point two six five times eighty-three point two zero equals one hundred five point two four eight zero. Times one lakh pounds gives one crore, five lakh, twenty-four thousand, eight hundred rupees.
[1584] Question seven, mini-case. An importer needs ten lakh yen. Dollar-rupee is eighty-four point zero zero, eighty-four point one zero, and dollar-yen is one fifty point zero zero, one fifty point two zero. Ignore margin. What yen-rupee selling rate per hundred yen applies, and how many rupees are debited? Pause and press.
[1620] Divide dollar-rupee ask by dollar-yen bid and multiply by a hundred: eighty-four point one zero divided by one fifty equals point five six zero six six seven, times a hundred equals fifty-six point zero six six seven per hundred yen. Ten lakh yen is ten thousand hundreds, so five lakh, sixty thousand, six hundred sixty-seven rupees.
[1644] Question eight, last one, no options. Pound-dollar is one point two eight zero zero, one point two eight two zero, and dollar-rupee is eighty-three point zero zero, eighty-three point one zero. What is the pound-rupee bid cross rate?
[1671] One hundred six point two four zero zero. Dollar is on opposite sides, so multiply bid with bid: one point two eight times eighty-three equals one hundred six point two four.
## Close
[1683] Let's read the board back together before we close. First, which currency sits on the left, and what's our rule for indirect quotes?
[1700] The base sits on the left, one unit, and indirect quotes flip and swap. Next, dollar on opposite sides?
[1714] Opposite sides multiply, like with like. Dollar on the same side?
[1725] Same side divides, small over big for bid. And the chain rule?
[1736] Right side on top, left side below.
[1738] So the next time a Tiruppur exporter brings euros to a screen showing only euro-dollar and dollar-rupee, you know the quote in seconds, and you can solve any cross rate or chain cleanly.
[1750] Homework. Make up your own dollar-yen and dollar-rupee quotes, and find yen-rupee per hundred. Then check: is your bid below your ask?
[1764] Next class: forward rates. Why is the dollar dearer three months from now?
[1773] Solid work with the keys today. Run one yen cross rate tonight, and check that your bid sits below your ask.
[1781] Forward rates are next, right here on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
