# Write the notes of one class: CAIIB Bank Financial Management · class A06: Forward Contract Cancellation, Early Delivery and Rollover, 2026 Rules · 2027-01-01 20:23 IST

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
"id": "A06", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] An exporter booked a three-month forward contract with your bank last month, and today her overseas buyer pays two months early. Does she simply get the contract rate, or does early money carry a price?
[18] First, last class's homework. A bank sale at a discount, delivery in the second month. Which date? The first date, the bank's best. Eighty-five point four two, before the margin.
[34] Remember the full rule for an option delivery period: the bank always prices the date that is best for the bank. When the bank buys at a premium or sells at a discount, it uses the start of the option period; when it buys at a discount or sells at a premium, it uses the end.
[52] Forex sums came in all seven exam cycles we studied, and one recent paper asked straight out which rate cancels a forward contract.
[64] That brings back last class's question. Picture an exporter in Ludhiana. A month ago, she sold the bank a lakh of dollars, three months forward, at eighty-six point zero five.
[73] Her buyer paid two months early. What happens to the bank's purchase contract?
[82] Does the bank just hand her the contract rate, or does she gain if the market moved her way?
[92] Keep that question open. By the end, you'll work out what she actually gets.
## Chapter 1 · Cancellation: the opposite deal
[97] Start with the simplest change. The deal is off, and the customer cancels the contract.
[102] Say it in one short line: cancel means the mirror deal on TT. Cancelling is doing the opposite deal, at today's rate for the same date. The counter flips.
[114] A contract where the bank buys dollars is a purchase contract. Our exporter sold the bank dollars, so for the bank, hers is a purchase contract.
[123] Pause on that wording, because exams love to twist it: when a question says an exporter booked a forward sale, that is the bank's purchase contract; and when an importer books a forward purchase, that is the bank's sale contract.
[138] On a normal maturity with no changes, settlement is simple: multiply the dollar amount by the contracted forward rate. An importer paying one lakh dollars at eighty-seven point five five pays eighty-seven lakh, fifty-five thousand rupees.
[152] To cancel a purchase contract, the bank sells the dollars back. At its TT selling rate.
[159] Quick check. A sale contract, where the bank sells dollars. Cancelled at which rate?
[168] TT buying. The bank buys the dollars back. Then it settles the difference: contract rate against cancellation rate.
[176] Press along. A different exporter: a purchase contract, a lakh of dollars at eighty-six point zero five. His buyer cancels the order. On maturity, spot is eighty-six point three eight, eighty-six point four zero.
[190] TT selling, from the ask, with our point one two percent margin. Eighty-six point four, times one point zero zero one two, equals.
[205] Eighty-six point five zero three seven. Rounded to four places; key that in fresh.
[212] The bank bought at eighty-six point zero five. It sells back at eighty-six point five zero three seven. Who pays the difference?
[223] The exporter. Eighty-six point five zero three seven, minus eighty-six point zero five, times a lakh, equals.
[237] Forty-five thousand, three hundred seventy rupees.
[240] Why him? He must buy the dollars back dearer than he sold them. So the rule. Purchase contract: cancellation rate above the contract rate, the customer pays. Below it, the bank pays him.
[253] Questions on picking the opposite TT rate and working out the cancellation amount came up in June twenty twenty-three, December twenty twenty-five, and June twenty twenty-six.
[263] Your turn on your calculator. The bank's sale contract with an importer, fifty thousand dollars at eighty-six point two zero. Cancelled on maturity. Spot eighty-five point eight zero, eighty-five point eight two. TT buying margin, point zero eight percent. Work it on your own first; the pause button is yours.
[294] TT buying, from the bid. Eighty-five point eight, times point nine nine nine two, equals. Eighty-five point seven three one four. The importer pays the difference: twenty-three thousand, four hundred thirty rupees.
[308] A sale contract is the mirror. Cancellation rate below the contract rate, the customer pays. Above it, the bank pays.
[315] A common slip here is using TT selling because the importer is buying dollars. Stay on the bank's side: the bank cancels its sale by buying back, at TT buying.
[327] Notice how the examiner asks this now. In June twenty twenty-three it was a one-liner: which rate cancels a forward? In December twenty twenty-five it was a five-question case: the spot rate, the cancellation rate with margin, the loss per dollar, the total, and a rebooking rate. And with fifteen to twenty typed-answer questions in recent papers, you must work out the four-decimal rate cleanly, without leaning on choices.
[352] And before maturity? The same opposite deal. Today's rate for the maturity date is the forward TT rate.
[359] A loss can be paid in one go, or in instalments at least once a quarter, until the original maturity.
[365] Test the mirror idea. One. A purchase contract is cancelled at which rate?
[374] TT selling. Two, here's where people slip. Cancelled a month before maturity. Spot rate, or forward?
[386] The forward TT rate. Back to that one line: cancel means the mirror deal on TT, at today's rate for the same date.
## Chapter 2 · Early delivery
[394] Flip it round. A sale contract is cancelled at which rate?
[401] TT buying. Now back to our Ludhiana exporter. Her dollars came two months early. The bank doesn't have to accept early delivery. It's optional. But usually it does.
[412] Here's the problem. When the bank bought her dollars forward, it sold the same dollars forward in the market, to stay safe. That sale is due in two months.
[422] But her dollars came today. So the bank does a swap. It sells today's dollars at spot, and buys dollars forward, to meet its market sale on the original date.
[433] Know the names of those two sides of a forex swap. The spot deal today is the first leg, or near leg; the opposite forward deal on the original maturity date is the second leg, also called the far leg or forward leg.
[447] Questions asking you to name the first leg, the second leg and the forward leg of a swap have come up in past exams, in December twenty twenty-six.
[456] With the dollar at a premium, buying forward costs more than selling spot. That gap is the swap cost. The customer pays it, even if the bank does no actual swap. Keep this line with you: early delivery is a swap plus outlay interest.
[472] Press along. Interbank spot, eighty-five point seven zero, eighty-five point seven two. Two-month points, zero point three six, zero point three nine.
[481] In the market, the bank sells at the bid, eighty-five point seven zero. It buys forward at the ask: eighty-five point seven two plus point three nine. Eighty-six point one one.
[493] Notice the basic formula we just used: forward exchange rate equals spot rate plus forward premium, or spot rate minus forward discount when the dollar is at a discount.
[504] Eighty-six point one one, minus eighty-five point seven, times a lakh, equals.
[515] Forty-one thousand rupees of swap cost.
[518] One more piece. The bank pays her eighty-six point zero five today. But it got only eighty-five point seven zero from the spot sale. That thirty-five paise gap, on one lakh dollars, is thirty-five thousand rupees of outlay: the bank's own money, paid out until the original date.
[536] The bank charges interest on that outlay, for the two months. Say ten percent a year. Thirty-five thousand, times point one, times two, divided by twelve, equals.
[554] Five hundred eighty-three rupees, thirty-three paise. If the swap had brought money in instead, the bank would pay her interest.
[561] And a swap can earn, too. With the dollar at a discount, buying forward is cheaper than selling spot. Then the bank pays the customer a swap gain. Same for an importer taking dollars early at a premium.
[576] Back to her. A lakh of dollars at eighty-six point zero five is eighty-six lakh, five thousand. Less forty-one thousand, less five hundred eighty-three thirty-three, equals.
[592] Eighty-five lakh, sixty-three thousand, four hundred sixteen rupees, sixty-seven paise. Not the full contract amount.
[600] A cousin of early delivery: an export bill paid early. The bank refunds interest for the days left, and settles a notional swap, just like this.
[610] Early delivery, tested. One. Must the bank accept it?
[617] No, it's optional. Two, watch this detail. The bank never actually did a swap. Does it still recover swap cost?
[629] Yes. In all cases. Hold that line again: early delivery is a swap plus outlay interest.
## Chapter 3 · Extension and the 2026 rules
[635] Now, the opposite problem. The buyer will pay late. The customer wants more time: a rollover, carrying the contract on to a later date.
[646] FEDAI's rule: settle the old contract at today's rate, and start a new one at the current rate. The request must come on or before maturity.
[656] Press along. The importer from chapter one, fifty thousand dollars at eighty-six point two zero. On maturity, he asks for one more month.
[665] Step one: settle at TT buying, eighty-five point seven three one four. He pays twenty-three thousand, four hundred thirty, as before.
[675] Step two: a new one-month contract at today's forward TT selling. Take the ask eighty-five point eight two, add a one-month premium of point two zero, and add the point one two percent margin: eighty-five point eight two, plus point two, times one point zero zero one two, equals.
[699] Eighty-six point one two three two. Not his old eighty-six point two zero. A rollover is always at the current rate.
[708] Now, on the tenth of October twenty twenty-six, RBI changed the game. A rupee forward contract cancelled after that can't be rebooked, with any bank.
[719] What's still allowed? A rollover, done on the maturity date itself. He may ask earlier, but it happens on maturity. Priced just as we did.
[729] So FEDAI's method is still how a rollover is priced, and exams ask it. Keep this one-liner in mind: rollover on maturity, never cancel and rebook.
[743] A December twenty twenty-five paper asked students to calculate a one-month rebooking rate after cancelling a forward contract, and that was before the tenth of October twenty twenty-six rule change. Today, an option allowing rebooking after cancellation is a trap; the same forward-rate arithmetic applies only to a rollover done on maturity.
[766] Same circular, one more number. A customer can fix a forward rate without showing papers for the real trade behind it. That's hedging without proving the underlying.
[779] The limit was a hundred million dollars. Now, how much?
[784] Five million dollars, across all banks. And the bank takes an undertaking that the same exposure isn't hedged elsewhere.
[792] A separate limit of five million dollars applies to exchange-traded currency derivatives, across all exchanges. And watch two old textbook figures the examiner still plants: a hundred million dollars without proving the exposure, and the pre-twenty twenty past-performance route, with its separate one-lakh-dollar route for individuals. Both were replaced.
[813] And why book forwards at all? To cover transaction exposure: a known payment in dollars, on a known date.
[820] And what credit risk does the bank itself carry on an over-the-counter forward contract? Counterparty credit exposure, which has two parts: current replacement exposure, the cost of replacing the contract at today's rate if the customer defaults right now, plus potential future exposure, the extra loss if exchange rates move further before maturity.
[844] One line for later. For some contracts, the bank now keeps twenty percent of the rupee value in cash with RBI. We'll work that later, in the derivatives rulebook class.
[854] Rollovers, tested. One. Old rate or current rate?
[861] Current. Two, and the rule changed recently. A contract cancelled with Bank A. Can it be rebooked with Bank B?
[873] No, with no bank. Say that short rule back: rollover on maturity, never cancel and rebook.
## Chapter 4 · When the customer does nothing
[881] Last case: the customer goes quiet.
[884] A customer simply forgets. Maturity passes, no delivery, no instructions. What does the bank do?
[895] It cancels the contract itself, within three working days after maturity. Any swap cost is charged to the customer, with a written note, an advice.
[905] On time, a cancellation gain goes to the customer. But after maturity? Say the market moved in his favour. Does he get the gain?
[917] No. He defaulted, so the gain stays with the bank. A loss, he must pay. The bank may pass the gain only if the delay was beyond his control.
[927] And if a government order makes the deal impossible? The contract still stands. The customer must ask to cancel it.
[935] One question on silence. No instructions after maturity. Within how many days does the bank cancel?
[945] Three working days. Put one crisp line on the board: silence cancels in three working days, he pays the loss, the bank keeps the gain.
[955] Watch the two common examiner traps on automatic cancellation: the window is within three working business days after maturity, not on the maturity date itself and not fifteen days later, and even if the market moved in the customer's favour, a defaulting customer gets no gain unless the bank is satisfied the delay was beyond his control.
[976] Full case studies on forward contracts have come up repeatedly, including in December twenty twenty-three, December twenty twenty-four, and December twenty twenty-five. Let's work one together in today's multi-step style, where you derive each figure yourself.
[991] Picture a textile exporter in Surat whose three-month forward purchase contract with your branch is for one lakh fifty thousand dollars at eighty-six point four zero. On the maturity date, her overseas buyer delays shipment by a month, so she requests a one-month rollover on maturity. Remember, rollover on maturity is allowed, whereas cancelling and rebooking is barred after the tenth of October twenty twenty-six.
[1019] Here is your branch desk's market data on maturity. Interbank spot is eighty-six point one zero, eighty-six point one six. One-month forward premium is zero point two zero, zero point two four. Your bank's TT selling margin is zero point one five percent, and TT buying margin is zero point one zero percent.
[1040] Step one. If she had delivered on maturity as originally planned, how many rupees would she have received? Press one lakh fifty thousand, times eighty-six point four zero, equals.
[1062] One crore, twenty-nine lakh, sixty thousand rupees. Straightforward maturity settlement: dollar amount times contracted forward rate.
[1071] Step two. To settle the maturing contract before the rollover, which rate applies, and what is the cancellation rate to four decimal places? Pause if you want to key it first.
[1094] TT selling. The bank had a purchase contract with her, so the bank undoes it by selling, from the ask: eighty-six point one six, times one point zero zero one five, equals eighty-six point two eight nine two four. Rounded, eighty-six point two eight nine two. Key that four-decimal figure in fresh.
[1116] Step three. What is the exchange difference per dollar, and who pays, the exporter or the bank? Press eighty-six point four zero, minus eighty-six point two eight nine two, equals.
[1135] Zero point one one zero eight rupees per dollar, and the bank pays the exporter. Because the TT selling cancellation rate of eighty-six point two eight nine two is below her contract rate of eighty-six point four zero, she has a gain, and since she requested the rollover on maturity, she gets that gain.
[1155] Step four. What is the total rupee gain your branch pays her on this settlement? Press zero point one one zero eight, times one lakh fifty thousand, equals.
[1173] Sixteen thousand, six hundred twenty rupees.
[1177] Step five. Now price her new one-month forward purchase contract for the rollover, to four decimal places. The bank is buying dollars one month forward, so take the spot bid, add the one-month bid premium, and deduct the zero point one zero percent TT buying margin. Press eighty-six point one zero, plus zero point two zero, equals eighty-six point three zero; then times zero point nine nine nine, equals.
[1217] Eighty-six point two one three seven. Notice how every single step fed the next, with no intermediate figures handed to you.
[1225] Now let's run an eight-question past-exam round in mixed exam formats. Pause the video whenever you want extra time on your calculator.
[1234] Question one, statement check. Statement one: when an exporter cancels his forward sale, the bank undoes its purchase at its TT selling rate. Statement two: if a forward contract is cancelled before maturity, the bank applies the appropriate forward TT rate. Statement three: on automatic cancellation after maturity, any exchange gain must be passed to the customer. Which statements are correct?
[1268] Statements one and two only. Statement three is wrong because after maturity, a defaulting customer is not entitled to an exchange gain unless the bank records that the delay was beyond the customer's control.
[1281] Question two, spot the word not. Which of the following is not permitted under current RBI and FEDAI rules? A: rolling over a rupee forward contract on its maturity date at the current rate. B: rebooking a cancelled rupee forward contract with another bank the next day. C: recovering a cancellation loss in uniform quarterly instalments up to original maturity. D: hedging up to five million dollars across all banks without submitting underlying documents.
[1319] B. Under RBI's directions of the tenth of October twenty twenty-six, a cancelled rupee forward contract cannot be rebooked with any bank.
[1328] Question three, no options, type the exact rupee amount. An importer books a six-month forward purchase of eighty thousand dollars from the bank at eighty-seven point two five. How many rupees are payable at maturity?
[1352] Sixty-nine lakh, eighty thousand rupees. Dollar amount times the contracted forward rate.
[1359] Question four, no options, four decimal places. An exporter cancels a forward sale on maturity when interbank spot is eighty-five point four zero, eighty-five point four six, and the bank's TT margin is zero point two zero percent. What is the cancellation rate?
[1389] Eighty-five point six three zero nine. The bank undoes its purchase by selling: the ask, eighty-five point four six, times one point zero zero two, gives eighty-five point six three zero nine two.
[1403] Question five. In a forex swap arranged for early delivery of an export forward, the bank sells dollars at spot today and buys them back forward. What are those two legs called?
[1421] The first leg, or near leg, is the spot sale today; the second leg, also called the far leg or forward leg, is the forward purchase.
[1429] Question six. What two components make up a bank's counterparty credit exposure on an over-the-counter forex forward contract?
[1444] Current replacement exposure plus potential future exposure.
[1447] Question seven. A customer books an option-period forward sale contract where the bank sells dollars at a forward premium for delivery any time in month three. Does the bank price the start of month three or the end of month three?
[1466] The end of month three. On a bank sale at a premium, the higher end-of-period rate is best for the bank.
[1473] Question eight, mini-case. The bank's sale contract with an importer for forty thousand dollars at eighty-six point five zero matures with no instructions. Two working days later, the bank cancels it automatically at a TT buying rate of eighty-six point eight zero. Who gets the twelve-thousand-rupee difference?
[1499] The bank keeps it. Thirty paise times forty thousand dollars is twelve thousand rupees, normally a gain for an importer when the cancellation rate exceeds the contract rate, but because he defaulted past maturity, the gain stays with the bank.
[1514] That wraps our past-exam round. Now let's close the loop on our opening story.
## Close
[1519] Back to Ludhiana. The contract rate, with no cost? No. She gets the contract rate, less swap cost and interest on the outlay.
[1528] And any market gain? Not here. Early delivery is priced by the swap. Eighty-five lakh, sixty-three thousand, four hundred sixteen rupees, sixty-seven paise.
[1538] Read the four branches back off the board. Cancelling a purchase contract?
[1546] TT selling: cancel means the mirror deal on TT. Branch two. Early delivery?
[1556] Early delivery is a swap plus outlay interest. Branch three. Extension?
[1566] Rollover on maturity, never cancel and rebook. Branch four. No instructions?
[1576] Silence cancels in three working days, he pays the loss, the bank keeps the gain. That's the whole board.
[1583] One drill for tonight. Take our fifty-thousand-dollar bank sale contract at eighty-six point two zero, with TT buying margin point zero eight percent, and suppose the market fell to spot eighty-five point nine zero, eighty-five point nine two. Work out who pays now, and how much.
[1600] Next class, we move to the goods themselves: who pays the freight and where risk passes under Incoterms.
[1607] Steady work through all four forward changes today. Keep those four hooks close, and bring your answer to that market-fall drill next time.
[1616] The Incoterms road opens next, here on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
