# Write the notes of one class: CAIIB Bank Financial Management · class A07: Incoterms 2020, All 11 Rules, Risk, Insurance and the Bank's Desk · 2027-01-01 20:23 IST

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
"id": "A07", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Three letters on a sales contract decide who eats the loss when a ship's container goes overboard in a storm.
[7] A calculator will help today, but only for one small job at the end.
[12] Think back to your branch desk: whether you handle export and import files every day or have never touched one, you're in the right place.
[20] Because today's topic is Incoterms, and the exam keeps coming back to it. Incoterms questions have turned up in almost every recent paper, and in December twenty twenty-three as a full case study.
[34] Only eleven rules, and one road on the board holds all of them.
## Opening
[39] So, picture this. A knitwear exporter from Tiruppur. She has a buyer in Rotterdam, in the Netherlands. The deal is for forty-eight thousand US dollars, and it's backed by a letter of credit opened by the buyer's bank.
[52] In the contract and in the LC, the price is written like this: CIF Rotterdam, Incoterms twenty twenty. Keep that line on the board. We'll come back to it again and again.
[65] Now, she packs the goods, sends them to Chennai port, and the container is loaded on the ship. She gets the bill of lading. Everything looks perfect.
[74] Two days later, there's a storm at sea. And her container goes overboard. Lost. All forty-eight thousand dollars of knitwear, at the bottom of the sea.
[86] Next morning she's at your branch, very worried, asking whether she will still get her money and whose loss this is.
[93] So tell me: under CIF, whose loss is it? The seller's, or the buyer's?
## Chapter 1 · What a three-letter word decides
[103] The name pulls most people one way. CIF means cost, insurance and freight. She paid the freight, she bought the insurance, so the sea journey feels like her job, and the loss feels like hers.
[116] And a few of you are thinking, hmm, wait. Maybe once the goods are on the ship, they're the buyer's problem.
[123] Well, that second group is right. Under CIF, the risk moves to the buyer the moment the goods are on board the ship at the port of shipment. Here, Chennai. After that, the sea is the buyer's risk.
[137] So why does the seller pay for freight and insurance at all? She is paying for a journey that is already at the buyer's risk. She arranges the ship and buys the insurance, but the insurance protects the buyer.
[150] So what happens now? She hands her documents to the bank. The bill of lading, the invoice, the insurance policy. If they match the LC, the bank pays. Remember, banks deal with documents, not goods. That's UCP, Uniform Customs and Practice, six hundred, article five.
[169] And the buyer? He gets the insurance policy along with the documents. So he claims from the insurer. Nobody is left holding the loss. That's the whole point.
[180] If you said "seller", don't feel bad. Almost everybody does the first time. The word "insurance" in the name makes it sound like the seller is carrying the risk. She isn't.
[190] So, what is an Incoterm? It's a set of rules published by the International Chamber of Commerce, the ICC. Three letters, a place, and the version. Like CIF Rotterdam, Incoterms twenty twenty.
[205] And those three letters answer three questions for the buyer and seller: where the seller delivers and risk passes, who pays which costs, and who handles export and import customs.
[217] Listen carefully to this boundary. Incoterms do not decide the price. They don't decide how or when payment is made. And they don't decide when ownership of the goods passes. That's for the sales contract.
[230] Also, Incoterms are not law. They apply only when the parties write them into the contract. That's why we always add the version, Incoterms twenty twenty. An old contract could still say twenty ten.
[244] And the version we follow today is Incoterms twenty twenty. It came into force on the first of January, twenty twenty. ICC has only just begun work on the next version, so for your exam, twenty twenty is the answer.
[258] So the storm at Chennai has taught us the key idea already: risk and cost are two different things. Hold on to that.
[266] Now stretch for a second if you like. Part two is the picture that holds all eleven rules. I need full attention for this one.
## Chapter 2 · The road
[273] So, here's our picture. A road. On the left, the seller's door. On the right, the buyer's door. And seven stops in between. Let me walk you through them.
[284] Stop one, the seller's own premises. Stop two, the goods are handed over to the carrier. Stop three, alongside the ship at the port. Stop four, on board the ship.
[296] Then comes the sea, or the air, or the long road. Stop five, the goods arrive at the destination, ready to be unloaded. Stop six, unloaded. And stop seven, cleared through import customs, with the duty paid.
[310] And two markers move on this road. The red baton is the risk. Wherever the baton is handed over, from there, any loss is the buyer's. The blue line is the cost. It shows how far the seller pays.
[323] Now let's put the eleven rules on the road, from the seller's door to the buyer's door. Just watch, don't write. The card at the end has all of it.
[332] First, EXW. Ex Works. The seller just keeps the goods ready at her own premises. The buyer comes, loads the truck, and does everything after that. Even the export clearance. This is the least the seller can do.
[347] Next, FCA. Free Carrier. The seller hands the goods to the carrier the buyer has chosen. If that happens at the seller's own premises, the seller also loads them. And she clears them for export.
[361] FAS, Free Alongside Ship. The goods are placed next to the ship at the port of shipment. And FOB, Free on Board. The goods are loaded on board the ship. In all these F rules, the buyer pays the main freight.
[378] Now the C rules. These are the clever ones. CFR, cost and freight. And CIF, cost, insurance and freight. The risk passes on board the ship, same place as FOB. But the seller pays the freight all the way to the destination port.
[397] Then CPT, Carriage Paid To. And CIP, Carriage and Insurance Paid To. Here the risk passes when the goods are handed to the first carrier. But again, the seller pays the carriage up to the destination.
[412] So see what happens with the C rules: C rules split the baton from the bill. The baton is handed over at the start, but the blue line keeps running to the end. That's exactly where our Tiruppur exporter's case sits.
[426] And finally, the D rules. Delivered. DAP, Delivered at Place. The goods arrive at the destination, ready to be unloaded, and the buyer unloads them.
[437] DPU, Delivered at Place Unloaded. Same, but the seller also unloads them. It's the only rule where the seller unloads at the destination. And DDP, Delivered Duty Paid. The seller even clears import customs and pays the duty. This is the most the seller can do.
[458] So, EXW at one end, seller does the least. DDP at the other end, seller does the most. Everything else sits in between. December twenty twenty-five asked this three different ways, and one paper turned it round: which rule is the best deal for the buyer? Same answer, DDP.
[478] And customs gives us one clean line: EXW leaves export to the buyer, DDP leaves import to the seller. Export clearance is the seller's job in every rule except EXW. Import clearance is the buyer's job in every rule except DDP.
[496] Easy way to remember the four groups: E for exit, the goods leave from the seller's door. F for free, the seller is free of the main freight. C for carriage paid, but the risk has already gone. And D for delivered, right there at the destination.
[512] Try the road on a new rule. Under CPT, where does the risk pass: at the destination, because carriage is paid till there, or when the goods go to the carrier?
[528] When it's handed to the first carrier. It's a C rule: C rules split the baton from the bill, same story as CIF.
[537] Now look at the road once more for one short rule: four touch the ship, seven travel any way. Four of these rules use the ship itself as the point: FAS alongside the ship, and FOB, CFR and CIF on board. Those four are only for sea and inland waterway transport. The other seven work for any mode, even air, rail or road, or more than one together.
[566] Watch a common trap with containers. A container is usually handed over at the container terminal, before it goes on board. So for container cargo, ICC says FCA and CIP fit better than FOB and CIF.
[582] And how many rules in all? Eleven, in four groups, E, F, C and D. Seven for any mode, four for sea. In July twenty twenty-four that question came up again and again: how many rules, how many groups. Don't let anyone tell you thirteen. Thirteen was the old two thousand set.
[602] One more thing that changed in twenty twenty. There used to be a rule called DAT, Delivered at Terminal. In twenty twenty it became DPU, because now the goods can be unloaded at any place, not only a terminal.
[616] That was the heaviest part. Eleven rules, one road. Now the part that touches your desk at the branch: insurance and the LC.
## Chapter 3 · Insurance and the bank's desk
[625] So, in which rules does the seller have to buy insurance? Only two. CIF and CIP. The letter I in the name is the clue. In every other rule, if anybody insures the goods, it's the buyer, for his own protection.
[643] December twenty twenty-six asked it plainly: under CIF, whose job are the cost, the insurance and the freight? The seller's. Just don't let that pull the risk along with it.
[656] And for the twenty twenty change, keep this line: CIF wears C, CIP wears A, both at one hundred and ten percent. Under CIP, the seller must buy wide cover, the Institute Cargo Clauses A, the all-risks kind. Under CIF, the minimum is still Clauses C, the basic kind, unless the parties agree something else.
[681] Why the difference? ICC's thinking is this. CIF is used a lot for bulk commodities at sea, where basic cover is the custom. CIP is used more for manufactured goods. So CIP got the bigger umbrella.
[697] And how much cover? At least one hundred and ten percent of the contract price. Not one hundred. One hundred and ten. And the cover must be in the currency of the contract.
[707] The LC side says the same thing. Under UCP six hundred, article twenty-eight, if the LC is silent on the amount, the cover must be at least one hundred and ten percent of the CIF or CIP value.
[723] Now let's run the numbers on your calculator. Our exporter's price: her goods on board at Chennai cost forty-five thousand dollars, her FOB value. Sea freight to Rotterdam, two thousand four hundred. Insurance premium, six hundred.
[737] Add them up. Forty-five thousand, plus two thousand four hundred, plus six hundred. Forty-eight thousand dollars. That's her CIF price. Cost, plus insurance, plus freight. The name is the formula.
[751] Now the minimum insurance cover. Forty-eight thousand, into one point one, equals. Fifty-two thousand eight hundred dollars. Simple. The same multiplier habit as before, no percent key needed.
[765] Your turn. A CIP price of thirty thousand euros. What's the minimum cover? Pause the video and press the keys.
[783] Thirty thousand, into one point one. Thirty-three thousand euros.
[788] Watch where people slip here. A common mistake is taking one hundred and ten percent of the FOB value. That's wrong. The base is the CIF or CIP value. On our numbers, FOB would give you forty-nine thousand five hundred, the wrong option.
[805] Now think about what this means at the LC desk. If the LC says CIF or CIP, the seller's documents must include an insurance document. If it says FOB or FCA, the buyer insures, so the seller won't send one.
[821] And the insurance document must not be dated after the shipment date, unless it shows the cover started by then. Cover that starts after the goods have sailed is no cover at all. That's also article twenty-eight.
[834] And the bill of lading usually tells you who paid the freight. Under C and D rules you'd usually see "freight prepaid". Under F rules, "freight collect". It's a quick way to see whether the documents fit the term.
## Recap and practice
[847] So let's go back to Tiruppur. Under CIF, the risk passed on board at Chennai. Her documents comply, so the LC pays her. The buyer claims on the insurance. Her lost container is the buyer's problem, and the buyer is covered.
[862] Three quick ones before the case. Answer each before I do.
[866] One. Under which rule does the seller carry the most obligations?
[875] DDP. Delivered Duty Paid. Even import duty.
[879] Two. Which rule replaced DAT in twenty twenty?
[887] DPU. Delivered at Place Unloaded.
[890] Three. A CIF price of one lakh twenty-five thousand four hundred dollars. The LC says nothing about the insurance amount. What's the minimum cover?
[910] One lakh twenty-five thousand four hundred, into one point one. One lakh thirty-seven thousand nine hundred and forty dollars.
[917] Before the round, one branch file in today's style. A Coimbatore pump maker ships a container to Hamburg on CIP Hamburg, Incoterms twenty twenty, under an LC from the buyer's bank. The container is handed to the carrier at an inland container depot.
[934] Step one: her price to the carrier is thirty-one thousand euros, the carriage to Hamburg one thousand eight hundred, the insurance premium two hundred. What is her CIP price?
[953] Thirty-one thousand plus one thousand eight hundred plus two hundred: thirty-three thousand euros.
[959] Step two: the LC says nothing about the insurance amount. What minimum cover, and what kind of cover, does CIP ask for?
[977] Thirty-three thousand into one point one: thirty-six thousand three hundred euros. And under CIP, wide cover: Institute Cargo Clauses A, unless the parties agree otherwise.
[989] Step three: a forklift drops the container at the depot after the carrier has taken charge. Whose risk?
[999] The buyer's. Under CIP the risk passes when the goods are handed to the first carrier, even though she pays the carriage to Hamburg.
[1008] Step four: her insurance document is dated two days after the shipment date and does not show that cover started earlier. Will the documents pass?
[1022] No. The insurance must be dated no later than the shipment date, unless it shows the cover started by then. UCP six hundred, article twenty-eight.
[1033] Now the past-exam round: five questions in the forms the paper uses today.
[1038] Question one: how many Incoterms twenty twenty rules are there, and in how many groups?
[1048] Eleven rules, four groups: E, F, C and D.
[1053] Question two, three statements. One: under CIF, the risk passes when the goods reach the destination port. Two: under CIP, the seller's default insurance is Institute Cargo Clauses A. Three: FAS may be used for air cargo. Which are correct?
[1080] Only two. CIF risk passes on board at the port of shipment, and FAS is a sea rule.
[1088] Question three, the negative form. Which of these is not a sea-only rule: FAS, FOB, CFR, FCA?
[1103] FCA. It works for any mode.
[1106] Question four: in which single rule is export clearance the buyer's job?
[1116] EXW. In every other rule, the seller clears for export.
[1121] Question five: for container cargo handed over at a terminal, which two rules does the ICC say fit better than FOB and CIF?
[1135] FCA and CIP. The container leaves the seller's hands before it goes on board.
[1142] So here's the whole lesson on one card. Step one: three letters decide three things. Where risk passes, who pays, who clears customs.
[1152] Step two: put the rule on the road. E at the seller's door, F at the carrier or the ship, D at the buyer's end. Four touch the ship, seven travel any way; and EXW leaves export to the buyer, DDP leaves import to the seller.
[1170] Step three: C rules split the baton from the bill. The risk goes early, the cost goes all the way.
[1177] And for insurance: only CIF and CIP, at least one hundred and ten percent. CIF wears C, CIP wears A, both at one hundred and ten percent.
[1189] So next time an LC lands on your desk with three letters on it, you'll know exactly what they mean.
[1195] That's the road for today. Next class, we open the LC itself, and the UCP articles the exam keeps asking.
[1203] One small drill for tonight: draw the road once from memory and place all eleven rules on it, then try the practice questions. Keep the baton and the blue line in your head.
[1214] The LC opens next on OfficerOS; see you there.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
