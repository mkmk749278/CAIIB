# Write the notes of one class: CAIIB Bank Financial Management · class A10: Letter of Credit Case Study, Exam Style, Solved with a Checklist · 2027-01-01 20:23 IST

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
"id": "A10", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] A Chennai importer phones his branch in a panic: the eighty-thousand-dollar lathe arriving from Singapore is a cheaper model than he ordered, and he tells his banker not to pay. Today, no new rules; we put the rules to work on one full case.
[17] First, a quick check from last class. Documents reach a bank on Thursday. How many days does it get, and what kind?
[28] Five banking days, following the day of presentation. Good. Today we join the last two classes, LC basics and UCP rules, the way the exam does: one case, five questions.
[41] LC questions came in six of the seven exam cycles we studied, often as a case. Some officers freeze when a long case appears. Don't. A case is old rules, in a story.
## Chapter 1 · Read the case
[54] Here's the case. Read along with me.
[56] Anand, an importer in Chennai, buys a CNC lathe, a computer-run machine tool, from Mei, a seller in Singapore. Eighty thousand dollars, CIF Chennai.
[68] His bank in Chennai opens an irrevocable LC, subject to UCP six hundred. It's available by negotiation with a bank in Singapore.
[77] At the Chennai bank's request, the Singapore bank adds its confirmation.
[82] The LC asks for an original bill of lading, an invoice, and insurance for a hundred and ten per cent. Latest shipment, Friday the fourteenth of May. Expiry, Tuesday the fifteenth of June.
[94] Why insurance from Mei? Under CIF, the seller insures, so the policy is one of her documents. Keep that hundred and ten per cent in mind.
[107] Before the questions, a thirty-second checklist. Do it on every case. One: is it subject to UCP six hundred? Yes.
[115] Two: name every bank, and its job. Quick check: who is the beneficiary?
[124] Mei, the one who gets paid under the LC. Anand is the applicant. Chennai issues, Singapore confirms and negotiates.
[133] One more bank role shows up often in cases: an advising bank, usually the exporter's own bank, which only passes the LC to the beneficiary and checks its apparent authenticity, with no obligation to pay.
[146] A December twenty twenty-five case built a multi-statement question around these exact roles. The favourite traps: calling the overseas exporter the applicant, or saying the advising bank guarantees payment.
[159] Three: how is it paid? By negotiation. Singapore buys her documents and pays her early.
[166] Now the rest of the case. Mei ships on Wednesday the twelfth of May. The bill of lading shows that date on board.
[172] She presents the documents to the Singapore bank on Monday the thirty-first of May. It finds them complying, pays her, and sends them to Chennai.
[181] They reach Chennai on Thursday the third of June. The Chennai checker spots one thing: the insurance is dated the thirteenth of May. The day after shipment, with no cover from shipment.
[193] And Anand phones his bank. He's heard the lathe is a cheaper model than he ordered. He says, don't pay. Keep that call in mind.
[205] Back to the checklist. Four: the three dates. Latest shipment, fourteenth of May. Expiry, fifteenth of June. And shipment plus twenty-one days. Five: what the question actually asks. We'll do that with each question.
[221] First pass through the facts. One. Did she ship in time?
[228] Yes, the twelfth is before the fourteenth. Two, count carefully. Was her presentation on the thirty-first in time?
[241] Twelve plus twenty-one is thirty-three. May has thirty-one days, so that's the second of June. Expiry is later, so the thirty-first is fine.
[251] And Chennai got them on the third, after the second. Stale? No. She presented in time to the nominated bank. That's what counts.
[260] Notice how the two presentation ceilings work together: documents must arrive within twenty-one calendar days of shipment, and on or before the LC expiry date, whichever comes earlier.
[272] Say another exporter ships on the first of June under an LC expiring on the fifteenth of June. Twenty-one days would reach the twenty-second of June, yet presenting on the eighteenth of June is still refused: the LC died on the fifteenth of June.
[288] That exact expiry rejection came up as a full case in June twenty twenty-six. Don't mix up twenty-one calendar days for presenting with five banking days for examining. And under UCP six hundred, an ordinary closure moves expiry to the next banking day; force majeure gives no extension at all.
[308] Put one crisp line on the board: checklist first, options second. Run the five-item checklist before you read a single option.
## Chapter 2 · Five questions
[317] Now the buyer complains. What's the first item on the checklist?
[324] Is it subject to UCP six hundred. Now, the questions. Pause before each if you like, and answer first.
[332] Question one. Anand says the lathe is a cheaper model. Must the Chennai bank stop payment?
[341] No. It's natural to think yes, because it's his money. But the LC is separate from the sale, and banks deal in documents, not goods.
[351] Isn't a wrong machine fraud? His word isn't enough. For a goods complaint, only a court order stops payment, for established fraud.
[360] His real remedy is against Mei, under the sale contract.
[364] Question two. The documents reached Chennai on Thursday the third. By when must it decide? The bank shuts on weekends.
[378] Friday is day one. Monday, Tuesday, Wednesday. Thursday the tenth of June is day five.
[385] Question three. Is the insurance date a real discrepancy?
[392] Yes. Insurance must be dated no later than shipment, unless it shows cover from shipment. Here it's a day late, with no such cover.
[403] So now the story joins up. Anand can't refuse over the goods. But the insurance gives his bank a paper reason.
[410] Question four. The bank asks Anand if he'll waive, that is, accept the insurance anyway. He takes a week to reply. Does the bank's clock stop?
[423] No. Asking for a waiver doesn't extend the five days. The bank chooses to ask, and the bank decides after.
[432] So if he hasn't said yes by Thursday the tenth, it sends one notice to Singapore: refused, the discrepancy, and documents held pending waiver.
[441] Held pending waiver means: we're keeping the papers. If Anand later says yes, we may pay.
[447] And if the bank misses Thursday? It can't refuse later. It must pay, discrepancy or not.
[453] Can Mei send a corrected policy instead? No. Her twenty-one days ended on the second of June, though expiry is later.
[461] Question five. Anand refuses to waive, so Chennai won't pay. Singapore already paid Mei. Who bears the loss?
[473] Singapore. Hold one simple rule here: pay on bad paper, carry the loss. Singapore missed the date. Chennai pays back only for complying documents, and Singapore's confirmation covers only complying documents too.
[487] Can Singapore claim the money back from Mei? Only if it paid her with recourse, meaning with the right to recover, or under reserve, or against her written indemnity. That's why checkers take insurance dates seriously.
[501] A bank that only negotiates, without confirming, normally keeps that recourse. So the loss usually goes back to the seller.
[509] Now flip one fact. Suppose the insurance was fine. Anand still says, don't pay. What happens?
[519] The documents comply, so Chennai must honour, that is, pay. It reimburses Singapore. Anand pays his bank, and argues with Mei.
[528] And how does Chennai protect itself? A margin and a limit from Anand. And the bill of lading made out to its order, so it controls the lathe until he pays.
[538] One more risk: local law. UCP is only part of the contract, so a court order or a sanction can still stop payment.
[547] Decide as the bank would. One. Quality dispute: can the bank stop payment?
[555] No. Two, who holds the pen? Who decides whether to accept a waiver: Anand, or his bank?
[565] His bank. The split to keep: the bank decides on paper, the buyer argues on goods.
[572] LC case studies have come up in almost every cycle since December twenty twenty-three, often five questions for five marks. December twenty twenty-six added a second-shipment layer: two separate shipments under one LC. Let's work one.
[588] First, your side of the counter. You sit at the trade desk of South Bank in Pune, the issuing bank. You honour complying documents and refuse discrepant ones within five banking days.
[600] Your branch opened an irrevocable LC under UCP six hundred for one hundred and twenty thousand dollars, CIF Nhava Sheva, partial shipments allowed, insurance at one hundred and ten per cent of invoice value. Latest shipment: Thursday, the twentieth of August. Expiry: Friday, the fourth of September.
[621] Shipment one goes on board on Tuesday, the fourth of August, for fifty thousand dollars, with an insurance policy dated the third of August for fifty-six thousand dollars. Documents reach the nominated bank on Monday, the twenty-fourth of August, and your Pune desk on Wednesday, the twenty-sixth of August.
[640] Step one: two figures. Find the minimum insurance on shipment one, and the LC balance left for shipment two. Run the keys once on your own; I can wait if you pause.
[661] Fifty thousand, times, one point one, equals: fifty-five thousand dollars minimum, so the fifty-six thousand policy, dated before shipment, passes. Then one hundred and twenty thousand, minus, fifty thousand, equals: seventy thousand dollars left for shipment two.
[679] Step two: shipment one's dates. Shipped the fourth of August, presented to the nominated bank on the twenty-fourth of August. Honour or refuse?
[693] Honour the fifty thousand. Four plus twenty-one is the twenty-fifth of August, so the twenty-fourth of August beats both the twenty-one days and the fourth of September expiry. And presentation to the nominated bank counts.
[708] Shipment two goes on board on Wednesday, the nineteenth of August, for the remaining seventy thousand dollars, insured for seventy-seven thousand, policy dated the eighteenth of August. The exporter presents directly at your Pune desk on Monday, the seventh of September.
[725] Step three: nineteen plus twenty-one reaches the ninth of September, so the seventh of September is inside the twenty-one days. Honour or refuse shipment two?
[740] Refuse. Seven September is within twenty-one days of shipment, but the LC expired on Friday, the fourth of September. Presentation must beat whichever ceiling comes first.
[753] Step four: your bank is closed on Saturday and Sunday. By what date must your desk send its single refusal notice?
[769] Monday, the fourteenth of September. Five banking days following Monday the seventh: Tuesday the eighth, Wednesday the ninth, Thursday the tenth, Friday the eleventh, Monday the fourteenth. State the late presentation in that one notice; a bank that misses the notice risks being precluded.
[788] Keep one short line on the board: each shipment runs its own clock, shares one expiry. Judge each shipment on its own documents, its own twenty-one-day clock, and the shared expiry. A clean first shipment never rescues a late second one.
## Chapter 3 · Two variants
[804] Now we change the facts. Complying documents: must the issuing bank honour?
[813] Yes. Now, the exam often keeps the case and changes one thing. Two favourite changes.
[820] Variant one. A Mumbai trader holds a transferable LC for a hundred thousand dollars. Partial shipments allowed.
[827] He wants to pass forty thousand to a Surat mill, and forty-five thousand to a Ludhiana mill. Allowed?
[837] Yes. Two second beneficiaries are fine, because partial drawings or shipments are allowed. And his bank must agree to transfer.
[845] Now Ludhiana wants to pass its part to its own cotton supplier. Allowed?
[854] No. A credit is transferred only once. The mills are the end of the line, though a part may come back to the trader.
[862] Variant two. Anand's bank issues a standby LC under ISP ninety-eight, the International Standby Practices, for fifty thousand dollars, backing his payment to another supplier.
[874] Anand doesn't pay. The supplier sends a signed, dated statement: payment is due, because Anand has defaulted. Does the bank check whether he really defaulted?
[889] No. A standby is documentary and independent. A signed, dated statement of default is enough, if the standby asks for nothing more.
[899] And if the bank refuses the claim? It must tell the supplier in time. Under ISP ninety-eight, a business day is a day the bank is normally open.
[909] Within three business days is always in time. Beyond seven is always too late. In between, it depends on the facts.
[918] Many mix this with UCP. UCP six hundred gives a hard five banking days; ISP ninety-eight has no hard limit: three business days is always safe, and past seven is always too late.
[934] One more ISP difference. If the bank is closed on the standby's last day, the supplier gets thirty calendar days after it reopens, unless the standby says otherwise.
[946] The trap: options give a standby only the next banking day on closure, or a hard limit. ISP ninety-eight gives neither.
[954] Changed facts, fresh answers. One. Transferable LC: how many times?
[963] Once. Two, a standby this time. Does its issuer investigate the default?
[972] No; it checks the statement. That's the drill for every variant: change one fact, then rerun the checklist.
## Close
[979] Back to Anand. Can he stop payment because the lathe is a cheaper model? No. The bank pays on paper. But he can refuse to waive the bad insurance.
[989] Quick mix. One. A confirming bank negotiated complying documents and paid. The issuing bank later fails. Can it recover from the seller?
[1002] No. Without recourse. Two. Refusal notice sent on day three. On day four, a second discrepancy turns up. Can it be added?
[1015] No. One notice, every discrepancy.
[1019] Before we draw the map, four past-exam questions, fresh scenarios, mixed formats.
[1024] Question one, statement check. An Ahmedabad importer opens an LC through its bank in favour of a German machinery exporter, routed through a Frankfurt bank that only forwards the credit. Statement one: the Ahmedabad bank is the issuing bank. Statement two: the German exporter is the applicant. Statement three: the Frankfurt bank is the advising bank with no obligation to pay. Which statements are correct?
[1057] Statements one and three. The German exporter is the beneficiary, not the applicant, and an advising bank only verifies apparent authenticity.
[1065] Question two, no options, the exact date. Goods are shipped on board on the tenth of October under an LC expiring on the twenty-eighth of October. What is the last calendar date to present complying documents?
[1086] The twenty-eighth of October. Ten plus twenty-one reaches the thirty-first of October, but the expiry comes first.
[1093] Question three, short case. Discrepant documents reach the issuing bank on Tuesday, the third of November, and the bank shuts only on Saturday and Sunday. The bank writes to the applicant for a waiver on Thursday, the fifth of November, and hears nothing back. By what date must the bank send its refusal notice?
[1124] Tuesday, the tenth of November. Asking for a waiver never pauses the five banking days: Wednesday the fourth, Thursday the fifth, Friday the sixth, Monday the ninth, Tuesday the tenth.
[1137] Question four, standby case. A standby under ISP ninety-eight expires on a Friday when the bank is closed, and the bank reopens on Monday, the twelfth of October. If the standby says nothing else, how many calendar days after reopening does the beneficiary get to present?
[1161] Thirty calendar days after reopening. UCP six hundred gives the next banking day; ISP ninety-eight gives thirty calendar days.
[1170] Now read the board back yourself. First node: the case checklist?
[1179] Checklist first, options second: UCP, the banks, how paid, the dates, what's asked. Second node: stop payment?
[1193] Only a court, for established fraud; quality goes to the sale contract. Third node: waiver, loss, and two-shipment cases?
[1207] The bank asks, the clock runs, pay on bad paper, carry the loss, and each shipment runs its own clock, shares one expiry. Fourth node: the variants?
[1223] Transfer once, to several only with partial drawings; a standby pays on a statement; UCP six hundred gives five banking days and the next banking day after closure, while ISP ninety-eight gives three safe business days, past seven is late, and thirty calendar days after closure. That wraps up the whole picture.
[1245] Homework. Change one fact in Anand's case, and write the question an examiner would ask.
[1251] Next class, we move from the LC to the exporter's whole journey, starting with what she must set up before she even ships.
[1259] Strong run through both LC cases today. Keep that five-item checklist on the desk, and every long case breaks open fast. See you at the next OfficerOS class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
