# Write the notes of one class: CAIIB Bank Financial Management · class A13: Import Bills, Trade Credit and IDPMS for the Importer · 2027-01-01 20:23 IST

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
"id": "A13", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] A hospital in Madurai orders a German MRI machine for one point two million dollars, and today we walk round the counter to stand with the importer.
[10] First, last class's homework. TT selling at eighty-seven: her crystallised debt and exchange loss?
[22] Eighty-seven lakh; a loss of one lakh twenty thousand.
[26] Last class ended with an importer's bill: the bank pays out dollars. First, which side of the counter is that?
[36] The selling side. The bank sells the importer foreign currency. That's today, from the rules to the rupees.
[43] Import bills and trade credit: both asked in recent papers.
[47] Back to our Madurai hospital and its German MRI machine, one point two million dollars.
[53] The supplier says, pay me in two years. A bank in Frankfurt says, we'll lend you the money.
[58] Same thing? Some say yes, both are credit. Others say both are ECB, external commercial borrowing, a company's foreign loan. Where do you land?
[72] Keep your answer; we'll settle it when we get to trade credit.
## Chapter 1 · The rules for paying
[76] From the first of October twenty twenty-six, imports follow the same new regulations you met for exports.
[82] Two checks first: whether the hospital has an Importer-Exporter Code, IEC, and under the Foreign Trade Policy, whether the machine is free, restricted or prohibited.
[92] How can it pay? In advance, under a letter of credit, or by collection.
[97] In a collection, the bank releases documents only when the importer pays, or accepts the bill.
[103] In which currency? To Nepal or Bhutan, in rupees. To other countries, rupees or any foreign currency.
[109] One special route. Payments to members of the Asian Clearing Union, neighbours such as Bangladesh and Sri Lanka, go through the ACU.
[118] Its units: ACU Dollar, Euro and Yen. The Euro is currently suspended for ACU settlement.
[124] How long may the hospital take to pay? Six months from shipment, as old notes say, or whatever the contract says?
[135] Today, the contract. The bank follows up, and may extend the time if the reasons are good.
[141] Six months from shipment was the old rule.
[143] Now advances. The supplier wants money before shipping. Does the bank need a guarantee from abroad?
[153] The bank checks the advance is genuinely needed. Above an amount the bank itself sets, it may ask for a standby LC or a guarantee.
[161] Older books give fixed numbers: two hundred thousand dollars; five million under a board policy; a hundred thousand for government bodies.
[169] In the exam, answer by today's rule. If the options show only an old figure, the question follows the old rule: pick it.
[177] Two fixed rules stay. First, gold and silver: no advance, except one route.
[184] Qualified jewellers buying through the IIBX, the bullion exchange in GIFT City, may pay up to eleven days ahead.
[191] Second, if the goods never come, the importer must bring the advance back.
[196] If it doesn't, every future advance needs a standby LC or a guarantee from a reputed bank abroad.
[203] Paying rules, tested. One. Who decides today how long the hospital may take to pay?
[211] The contract, and the bank may extend it. Two, the gold exception. An ordinary trader wants to pay for gold in advance. Yes or no?
[224] No. Remember this clean rule: contract sets the clock, and no gold or silver advance outside IIBX. The old fixed numbers are gone; the contract and the bank's policy decide.
## Chapter 2 · Retiring the bill
[238] Now the routes and the rates. First, a payment to a supplier in Sri Lanka goes through which route?
[247] The ACU. Now suppose the hospital also imports spare coils for that MRI machine. They come under a sight LC, and the bill is fifty thousand dollars.
[257] The bank pays abroad; the hospital pays the bank against the import documents. That's retiring the bill.
[264] Which rate? Think about the counter. The bank sells dollars, and handles documents. So?
[273] The bill selling rate. Or, if the hospital booked a forward sale contract with the bank, that contracted rate.
[280] Interbank, eighty-five eighty, eighty-five eighty-two. The bank sells, so start from the higher one. TT selling margin, point one two per cent. Take the time you need on the calculator, and pause me if it helps.
[305] Eighty-five eighty-two times one point zero zero one two. Keep the full figure. Now add the bill selling margin of point one five per cent: multiply by one point zero zero one five.
[324] Eighty-six point zero five one nine. That's the bill selling rate.
[328] It's tempting to add the two margins first: point two seven per cent. That gives eighty-six point zero five one seven. Wrong: multiply in two steps.
[338] Now the rupees. Fifty thousand times eighty-six point zero five one nine?
[349] Forty-three lakh two thousand five hundred ninety-five rupees.
[352] Your turn. Another bill of twenty thousand dollars, on a day when interbank is eighty-five ninety, eighty-five ninety-two. Same margins. Take a moment with it; pause me if you need.
[375] Eighty-six point one five two one. Seventeen lakh twenty-three thousand and forty-two rupees.
[381] Both the meaning of retiring an import bill and four-decimal bill-selling calculations without options came up in June twenty twenty-six.
[389] With no options to eliminate, the trap that costs marks is starting from the lower buying rate instead of the higher selling rate.
[397] Now, the hospital doesn't pay. The bank paid abroad under its LC on the fifth of April. What does it do?
[409] It crystallises: turns the dollar debt into a rupee debt. On which day? The bank's own stated policy decides.
[417] Older books gave the tenth day after the documents arrive; a holiday moved it on. In the exam, the question gives you the day.
[425] Which rate? In the last class, the export bill flipped to TT selling. Here?
[434] No flip. The bank was already selling. Put one crisp line on the board: import bills never flip: bill selling to retire, bill selling to crystallise, or the forward rate.
[446] One more rule if the importer booked a forward contract: its delivery date is the date of retirement or crystallisation, whichever comes earlier.
[455] In this case, the bank's policy is the tenth day: the fifteenth of April. Rates unchanged: forty-three lakh two thousand five hundred ninety-five.
[465] Interest? The bank charges its normal loan rate, say ten point nine five per cent, from the day it paid abroad.
[472] The hospital pays on the fifth of May: thirty days at ten point nine five per cent. On your calculator, multiply forty-three lakh two thousand five hundred ninety-five by zero point one zero nine five, times thirty, divided by three sixty-five. Pause the video and work it out.
[501] Thirty-eight thousand seven hundred twenty-three rupees thirty-six paise. Forty-three lakh forty-one thousand three hundred eighteen rupees thirty-six paise in all.
[510] A loan against the coils? Pledge: the bank holds them. Hypothecation: the hospital keeps them; the bank has a charge.
[519] Rates on the import side. One. Retiring an import bill, no forward. Which rate?
[528] Bill selling. Two, with a hedge. The hospital had a forward contract with the bank. The bill is crystallised. Which rate?
[539] The forward rate. The forward contract delivers on retirement or crystallisation, whichever comes earlier, and on the import side the bank was selling all along.
## Chapter 3 · Trade credit
[550] Credit next. First, does an import bill flip its rate on crystallisation?
[558] No. Now, our two offers. Credit for an import is called trade credit. It comes in two kinds.
[569] Suppliers' credit: the supplier itself waits for its money.
[569] Buyers' credit: a bank abroad lends to the importer, and the supplier is paid now.
[574] So our opening question. Different things, both trade credit. And not an ECB, as long as the credit runs no more than three years.
[583] Who may lend? For suppliers' credit, the supplier abroad. For buyers' credit?
[593] Banks and institutions abroad, foreign equity holders, and institutions in an IFSC, an International Financial Services Centre, like GIFT City.
[603] Overseas branches of Indian banks too, but only in foreign currency. And trade credit can be in rupees.
[610] How long? Counted from the date of shipment. An MRI machine is a capital good. How many years?
[620] Up to three years. For raw materials and other non-capital goods: one year or the operating cycle, whichever is less. Hold one simple rule here: supplier waits, bank lends; three for capital, lesser of year or cycle.
[637] The operating cycle is the time from buying the material to getting paid for what you make with it.
[642] One sector exception: for shipyards and shipbuilders, non-capital goods trade credit can run up to three years.
[650] Non-capital goods tenure and buyer's versus supplier's credit showed up in December twenty twenty-three.
[656] The trap in the options: one year or the operating cycle, whichever is less. Never whichever is more, and never a flat three hundred and sixty days.
[666] How much, per import transaction, under the automatic route? Fifty million dollars. A hundred and fifty million for oil and gas refining and marketing, airline and shipping companies.
[678] The cost is capped, all in: interest plus fees. Foreign-currency credit: a benchmark rate plus three hundred basis points, three per cent.
[688] For rupee credit, the benchmark is the government bond yield, plus two hundred fifty basis points, two point five per cent.
[695] Benchmark four point two per cent, illustrative. The highest the Frankfurt bank may charge, all in?
[707] Seven point two. The twenty twenty-six changes removed the cap for longer ECBs, not for trade credit.
[714] Security? An Indian bank may give a guarantee, within the credit's amount and period. A letter of undertaking or comfort: not allowed.
[724] Two working rules often paired with trade credit. First, banks report trade credit monthly in Form TC, the trade credit return, by the tenth of the next month, including suppliers' credit beyond one hundred and eighty days.
[738] Second, on currency change: foreign-currency trade credit can be switched to another foreign currency or to rupees, but rupee trade credit cannot be converted into foreign currency.
[749] Don't mix it with EXIM Bank's buyer's credit: that lends to a foreign buyer of Indian exports.
[755] Trade credit, tested. One. Raw material, a ninety-day operating cycle. The longest trade credit?
[766] Ninety days: the lesser of a year and the cycle. Two, the banned paper. May the bank issue a letter of comfort for it?
[777] No. Only a bank guarantee is allowed. And keep the two names straight: supplier waits, that's suppliers' credit; bank lends, that's buyers' credit.
## Chapter 4 · Proof of import: IDPMS
[788] Finally, proof that goods arrived. Up to how many years is trade credit not an ECB?
[797] Three. Now, money has left India. How does the bank know the machine really arrived?
[806] The bill of entry: the importer's declaration to Customs when goods land. That's the proof of import.
[812] The bill of entry as the evidence that goods actually entered India came up twice in December twenty twenty-five.
[819] Don't confuse it with the bill of lading. The bill of lading is the shipping line's receipt for the goods; the bill of entry is the importer's declaration to Customs.
[829] IDPMS is the Import Data Processing and Monitoring System. It's the import twin of EDPMS. It puts payments on one pan, bills of entry on the other. Keep one short line on the board: bill of entry proves the goods, IDPMS matches the money.
[845] From an EDI port, one linked electronically to Customs, Customs sends the bill of entry in. From a non-EDI port, the bank enters it within five working days.
[855] The bank debits the hospital only once it's sure the deal is genuine. The entry stays open until payment and bill of entry match.
[864] Small imports get an easy path. Bill of entry up to ten lakh rupees? The importer's own declaration closes it, or one declaration a quarter.
[873] Imported services? An entry only for a business, not a resident individual, and only above ten lakh.
[880] Some of you learnt: proof of import within three months of payment. Still true?
[888] No. That was the old Direction. Today, IDPMS matching and the bank's follow-up.
[898] Last, merchanting. An Indian trader buys in Dubai and sells to Kenya; the goods never touch India.
[905] Payment out and payment in: within six months. The bank closes both EDPMS and IDPMS.
[913] Proof of import, tested. One. What's the proof for goods?
[920] The bill of entry. Two, a small one. A bill of entry for eight lakh rupees. How can the entry close?
[931] On the importer's declaration. Back to that one line: bill of entry proves the goods, IDPMS matches the money.
[939] Before the round, a branch case: trade credit ran as a five-mark case in July twenty twenty-four. Four checks.
[947] An auto-parts maker in Pune, a South Bank customer, imports special steel sheets worth twelve million dollars, with a one-hundred-and-fifty-day operating cycle, plus a robotic press worth forty-five million dollars.
[960] A Tokyo bank offers dollar buyer's credit at a six-month benchmark of four point five per cent plus a spread of three point two, and asks South Bank for a Letter of Comfort. Another lender offers rupee trade credit at the matching Government Securities, or G-sec, yield of six point eight per cent plus two point two five, with an option to switch into dollars later.
[982] Check one: from the shipment date, what is the maximum permissible tenure for the steel sheets and for the robotic press?
[994] Steel sheets are raw materials, so one hundred and fifty days, the lesser of one year and the operating cycle. The press is a capital good: up to three years.
[1004] Check two: does the forty-five-million-dollar press fit the automatic-route limit?
[1013] Yes. Outside oil and gas, airlines and shipping, the cap is fifty million dollars per import transaction.
[1020] Check three: test the all-in-cost ceiling on both offers.
[1036] Dollar credit: benchmark plus three hundred basis points, so the cap is seven point five per cent. Tokyo's seven point seven breaches it: not permitted. Rupee credit: G-sec plus two hundred and fifty, so nine point three. The offer at nine point zero five is within it.
[1053] Check four: can the Indian branch issue a Letter of Comfort, and can the rupee trade credit be converted into dollars later?
[1065] No to both. Letters of Undertaking and Comfort are not allowed for trade credit, only a bank guarantee. And rupee trade credit cannot be converted into foreign currency.
[1076] Before we wrap up, seven past-exam questions, fresh numbers, mixed formats.
[1081] One, definition. In foreign trade finance, what does retiring an import bill mean?
[1092] Payment made by the importer to the bank against the import documents.
[1095] Two, statement check. One: supplier's credit is given by the overseas supplier himself. Two: buyer's credit is given to the Indian importer by a bank or institution abroad. Three: buyer's credit for imports is EXIM Bank's loan to an overseas buyer. Which are correct?
[1121] One and two. Three mixes up the names: EXIM Bank's buyer's credit lends to a foreign buyer of Indian exports.
[1129] Three, pick the one that is not true about import proof and IDPMS. A: Bill of Entry is the primary evidence of physical import of goods. B: At an EDI port, Customs sends Bill of Entry data directly to IDPMS. C: At a non-EDI port, the bank enters import details within five working days. D: Resident individuals importing services above ten lakh rupees must be entered in IDPMS.
[1164] D is not true. Imported services above ten lakh rupees are entered in IDPMS only for business importers other than resident individuals.
[1174] Four, no options, four decimals. An importer retires a forty-thousand-dollar sight bill with no forward cover. Interbank is eighty-four point five zero, eighty-four point five five; TT selling margin zero point one five per cent; bill selling margin zero point two zero per cent. Pause the video to work it out: the bill selling rate, and the rupees payable?
[1209] Eighty-four point eight four six two. From the selling side, eighty-four point five five, times one point zero zero one five, times one point zero zero two. Times forty thousand: thirty-three lakh ninety-three thousand eight hundred and forty-eight rupees.
[1224] Five, short scenario. A shipbuilder imports steel plates, a non-capital good, on supplier's credit. The longest trade credit from the date of shipment?
[1238] Up to three years. Shipyards and shipbuilders are the one exception to a year or the operating cycle.
[1245] Six, no options. An airline imports engines worth one hundred and twenty million dollars on trade credit. Within the automatic route?
[1257] Yes. Oil and gas refining and marketing, airline and shipping companies may go up to one hundred and fifty million dollars per import transaction; others fifty.
[1267] Seven, branch trap. An importer holds a forward sale contract with the bank at eighty-six point one zero for a sight LC bill, and fails to pay on the bank's crystallisation day, when bill selling is eighty-six point eight and TT selling eighty-six point six five. Which rate applies?
[1291] Eighty-six point one zero, the forward rate. The forward delivers on retirement or crystallisation, whichever is earlier, and an import bill never flips to TT selling.
## Close
[1303] Now read the importer's side back off the board. First node: paying rules?
[1313] Contract sets the clock, no gold or silver advance outside IIBX; advances on the bank's policy. Second node: retiring the bill?
[1326] Import bills never flip: bill selling to retire, bill selling to crystallise, or the forward; interest from the bank's payment. Third node: trade credit?
[1341] Supplier waits, bank lends; three for capital, lesser of year or cycle; benchmark plus three hundred. Fourth node: IDPMS?
[1355] Bill of entry proves the goods, IDPMS matches the money; ten lakh declaration. That's the whole board.
[1362] Homework. On crystallisation day, bill selling is eighty-six point two. On the fifty-thousand-dollar bill, work out the rupee debt, and thirty days' interest at ten point nine five per cent.
[1374] Next class, our exporter sells her bills outright through factoring and forfaiting, and we see who carries the risk then.
[1382] That's the importer's side, end to end. Get some rest; the rates will feel familiar when we meet again on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
