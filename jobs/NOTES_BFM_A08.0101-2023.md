# Write the notes of one class: CAIIB Bank Financial Management · class A08: Letters of Credit, the Parties, Every LC Type and the Risks · 2027-01-01 20:23 IST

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
"id": "A08", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Picture our Tiruppur exporter back at your desk with a brand-new buyer in Hamburg. Sixty thousand dollars of T-shirts, and she has never met him.
[10] Last class we saw her earlier buyer open an LC, a letter of credit. Today we follow the paper, not the goods, and see what that bank promise really is. LC questions came in six of the seven exam cycles we studied.
[25] Keep that Hamburg order on the board: sixty thousand dollars, two strangers across two countries.
[31] Would you advise her to ship first and trust him, or demand the money upfront and risk him walking away?
[41] Keep that open. By the end of the class, you'll give her a third answer, and name the exact kind.
## Chapter 1 · Four ways to get paid
[47] There are four ways to get paid in trade. Put them on a ladder, safest for the exporter at the top.
[53] Top rung: advance payment. The buyer pays before shipment. Safest for her, riskiest for him.
[60] Bottom rung: open account. She ships, and he pays later. Safest for him, riskiest for her.
[67] In between, two rungs where banks handle the documents. Quick check: which is safer for her, a collection or a letter of credit?
[78] The letter of credit. In a collection, banks only pass the documents; the buyer may still refuse. In an LC, a bank promises to pay.
[87] A documentary collection comes in two forms: DP, documents against payment, where the buyer gets the shipping papers only after paying, and DA, documents against acceptance, where he signs a usance bill and pays later. Collections follow a separate ICC rule book called URC, Uniform Rules for Collections, five twenty-two.
[111] Notice the risk trap on this ladder: advance payment puts maximum risk on the importer, while open account puts maximum risk on the exporter.
[120] Here's the promise in one line. An LC is the issuing bank's definite promise to pay, against documents that comply.
[128] Comply means the documents meet the LC's terms. The right description, amounts and dates, on paper.
[135] UCP six hundred is the rule book for LCs from the ICC, the International Chamber of Commerce. Each LC says it follows it. Under it, every LC is irrevocable, even if it doesn't say so.
[148] Irrevocable means it can't be cancelled or changed without the exporter agreeing. There is no revocable credit.
[155] Older papers still contrast the two. Under the older rules, UCP five hundred, a revocable credit could be amended or cancelled by the issuing bank at any moment, without notice to the beneficiary. UCP six hundred dropped revocable credits altogether.
[171] And two ideas carry the whole subject. First, the LC is separate from the sale contract. The bank isn't bound by what buyer and seller agreed.
[182] Second, write one line on the board: documents pay, never the goods. The bank never checks the goods, whatever people assume. Banks deal in documents, not goods.
[193] Climb the ladder for me. One. Which rung is riskiest for the exporter?
[201] Open account. Two, the uncomfortable one. The goods arrive damaged, but the documents comply. Must the bank pay?
[213] Yes. Documents pay, never the goods. So an LC is a bank's promise, paid on documents, separate from the sale.
## Chapter 2 · The relay
[222] Now the cast of banks.
[227] Picture a relay race, with four runners in a row.
[230] On the left, the buyer. He asks his bank to open the LC. He's the applicant.
[236] His bank is the issuing bank. It makes the promise, and it is bound from the moment it issues the LC.
[243] You will also see it called the opening bank in exam options; opening bank and issuing bank mean the exact same bank.
[250] The issuing bank sends the LC to a bank in India, near the exporter. That's the advising bank.
[257] How does that credit travel from the issuing bank to the advising bank? Over SWIFT, using message type MT seven hundred, the standard code for issuing a documentary letter of credit.
[268] This code has come up repeatedly in past exams, including June twenty twenty-three, July twenty twenty-four, and June twenty twenty-six.
[277] And on the right, our exporter, in whose favour the LC is opened. She's the beneficiary.
[283] Quick check. The advising bank passes on the LC. Does it also promise to pay?
[291] No. Hold one simple rule here: advising passes paper, confirming adds a promise. The advising bank only checks that the LC itself looks genuine, and that its advice matches. No promise to pay.
[306] Now watch it run. The LC travels out: buyer, his bank, our Indian bank, the exporter.
[313] She ships, and hands the documents to her bank: invoice, bill of lading, insurance. They run back to the issuing bank, then to the buyer.
[322] And the money runs out to her. The issuing bank pays, and the buyer pays his bank.
[328] Quick check. Who holds the documents at the very end?
[334] The buyer. He needs them to take his goods.
[337] Now, what if she doesn't trust the issuing bank, or its country? She asks the buyer for a confirmed LC. The issuing bank then asks an Indian bank to add its own promise.
[348] The confirming bank's promise is in addition to the issuing bank's. Two banks now promise her. And if it negotiates, meaning it buys her documents early, it's without recourse: it can't claim the money back from her.
[362] And if the Indian bank won't confirm? It tells the issuing bank at once. It may still advise the LC, without its promise.
[370] The nominated bank is the bank where she can present documents and get paid. Often, it's the same Indian bank. Unless it has confirmed, or agreed, it doesn't have to pay.
[382] Negotiation means the nominated bank buys her documents, paying her before the issuing bank pays it back.
[389] Sometimes a third bank pays the nominated bank, for the issuing bank. That's the reimbursing bank, more on it next class. And that's the whole cast of banks.
[403] Watch the negative trap that has come up in past exams, in July twenty twenty-four and December twenty twenty-six: questions asking which party is not part of a letter of credit.
[414] A collecting bank and a remitting bank belong to documentary collections under URC five twenty-two, not to an LC, and a trade agent is not a party either.
[425] Do not get tripped up on the buyer: the buyer is the applicant, and the applicant is definitely a party to the credit.
[432] Who can change the LC? Not the buyer and his bank alone. To amend or cancel, three must agree: issuing bank, confirming bank if any, and beneficiary.
[443] Can she accept half an amendment? No. Accepting part of it means rejecting all of it. And "accepted unless rejected in five days" is simply ignored.
[454] What are banks not responsible for? Whether her shipping papers are genuine, the goods themselves, delays in the post, strikes, wars.
[462] Careful. The advising bank checks the LC looks real. No bank answers for whether the shipping papers are real. Banks still check that they look right on their face.
[473] Name the players. One. Who asks for the LC to be opened?
[480] The applicant, the buyer. Two. Which bank adds a second promise?
[488] The confirming bank. Three, a fairness check. The advising bank finds the documents comply but doesn't pay. Has it broken a promise?
[500] No. It never promised. Keep that line close: advising passes paper, confirming adds a promise, while the issuing bank made the first promise.
## Chapter 3 · How she gets paid
[511] On to how the money is paid. Quick check: who must agree to amend an LC?
[520] Issuing bank, confirming bank, and beneficiary. Now a quick refresher from JAIIB. A bill of exchange, or draft, is a written order to pay.
[531] At sight, it's paid when shown. Usance means paid later, on its due date, the maturity. Every LC must say which of four ways it pays.
[540] Sight: paid when compliant documents are presented. Acceptance: the bank signs her draft, promising to pay at maturity. That's accepting it.
[551] Deferred payment: also paid later, but with no draft. Just the bank's promise to pay on a date. Keep one short line on the board: acceptance signs a draft, deferred has none.
[564] Paying in any of these first three ways, the rules call honour.
[568] One rule on drafts. An LC can't ask for a draft drawn on the applicant. Drafts go on a bank.
[576] Negotiation: a bank buys the documents and pays early. Restricted, if only one named bank may do it. Freely negotiable, if any bank may.
[586] Match the payment. Paid later, but with no draft?
[592] Deferred payment. Two, mind the drawee. Can an LC ask for a draft drawn on the buyer?
[602] No. Drafts go on a bank. Remember the short rule: acceptance signs a draft, deferred has none.
## Chapter 4 · Special types, by story
[609] Special credits next. Back to her documents: a bank buys them and pays early. What is that?
[620] Negotiation. Now, stories. A buyer reorders the same goods every month. Must he open a new LC each time?
[632] No. One LC that refills itself after each use. A revolving LC.
[638] It can refill by time, such as every month, or by value after each drawing, and it may be cumulative, where an unused balance carries forward, or non-cumulative, where it lapses.
[651] She needs cash to buy cotton before she ships. Can the LC help?
[658] Yes. A red clause lets the bank advance her money before shipment. If that advance is secured by goods warehoused in the bank's name, it's a green clause.
[668] Under a green clause credit, the exporter must show the goods stored in a warehouse, usually in the bank's name, with a warehouse receipt, before drawing the advance.
[679] Red clause and green clause credits have come up in past exams from June twenty twenty-three right through December twenty twenty-six, often as a short story about an advance before shipment. Hold this one line: red is advance alone, green adds the warehouse receipt.
[696] Who carries the risk if she takes the red-clause advance and never ships? Think it through.
[705] The issuing bank, and so the buyer who asked for the clause.
[710] Now a trader in Mumbai. He buys from a mill in Coimbatore and sells to Dubai. He has an LC from Dubai. How does the mill get paid?
[723] Two answers. If the Dubai LC says transferable, the trader asks his bank to pass part of it to the mill. He's the first beneficiary; the mill, the second.
[734] It can be transferred only once. To more than one mill? Only if the LC allows partial drawings or shipments.
[741] The transfer may cut the amount, the unit price and the dates. Only the insurance percentage may go up.
[748] The mill's invoice is cheaper. So the trader replaces it with his own invoice, and keeps the difference. That's his margin.
[755] Even when a credit is not marked transferable, the beneficiary can still assign the proceeds to someone else under Article thirty-nine of UCP six hundred; that passes only the right to receive the money, never the right to ship or perform.
[771] Or, his own bank opens a second, new LC for the mill, backed by the Dubai one. That's back-to-back. Two separate credits.
[783] Last type. A standby LC. The buyer pays the seller as usual. The bank pays only if he fails, when the seller sends a statement of default.
[793] So it works like a guarantee. It can follow UCP six hundred, or its own rules, ISP ninety-eight, the International Standby Practices.
[803] Many older notes list special RBI conditions for import standbys. Not any more. Under the twenty twenty-six guarantee rules, two things matter.
[813] The deal behind it must be allowed under FEMA. And the issuing bank reports it every quarter, in Form GRN, RBI's quarterly guarantee return.
[824] Name the credit from the need. One. An advance before shipment?
[831] Red clause. Two. Advance secured by goods in the bank's name?
[839] Green clause. Three, two credits at once. Separate credits, one backing the other?
[848] Back-to-back. That's the method: read the story, then name the LC. Each type answers one need.
[855] Now let's work through a branch case in today's multi-step style, where you derive the middle numbers yourself.
[862] A Dubai importer opens an irrevocable, transferable letter of credit through his bank in Dubai for one hundred fifty thousand dollars, covering ten thousand cotton shirts at fifteen dollars each, with partial shipments allowed, advised by South Bank in Mumbai. The Mumbai trader asks South Bank to transfer part of the credit to two Coimbatore mills: Mill A for six thousand shirts at twelve dollars each, and Mill B for four thousand shirts at eleven point five dollars each.
[891] Step one: who is the applicant, and who is the first beneficiary?
[901] The Dubai importer is the applicant, and the Mumbai trader is the first beneficiary; the Dubai bank is the issuing bank, and South Bank is the advising bank.
[911] Step two: find the total dollar value transferred to both mills. For Mill A, enter six thousand, times, twelve, equals; for Mill B, enter four thousand, times, eleven point five, equals; then add the two totals. Give the keys a go yourself before I go on.
[941] Seventy-two thousand dollars for Mill A, plus forty-six thousand dollars for Mill B, equals one hundred eighteen thousand dollars transferred in total.
[951] Step three: when both mills ship and the Mumbai trader substitutes his own invoice for one hundred fifty thousand dollars, what is his margin? Enter one hundred fifty thousand, minus, one hundred eighteen thousand, equals.
[972] Thirty-two thousand dollars. Notice how the question makes you compute both mill totals first before you can reach the margin.
[980] Step four: Mill A now asks to transfer twenty thousand dollars of its share to a cotton yarn supplier. Should the bank allow it?
[994] No. Splitting between two second beneficiaries is allowed because partial shipments are permitted, but a second beneficiary can never transfer the credit onward to a third party. Mill A could only give it back to the trader, the first beneficiary.
[1010] Step five: before shipment, the Dubai importer hears a rumour of stitching defects and tells the Dubai bank to cancel the credit at once. Can the Dubai bank cancel it?
[1026] No. Under UCP six hundred every credit is irrevocable, so cancellation needs the agreement of the issuing bank, confirming bank if any, and beneficiary, and documents pay, never the goods.
## Chapter 5 · What can go wrong
[1041] Next up: risks and disputes. Transferable: how many times?
[1050] Once. Now, the risks. The biggest for an exporter: documents that don't comply. Then the bank may refuse to pay. She can correct them before expiry. Or the issuing bank may ask the buyer to waive them.
[1065] Second, the issuing bank or its country may fail, or block payments. That's what confirmation covers.
[1072] Third, disputes over bad goods. The goods were bad, so surely the buyer can stop payment? No. Courts stop it only in rare cases: clear fraud the bank knows of, or harm that can't be undone. That's the fraud exception.
[1088] Watch one operational twist if a dispute does reach court and the court actually issues a stay order: the issuing bank cannot ignore a court injunction; it must hold payment and wait for further court orders.
[1102] Fourth, a red-clause advance that is never repaid. The issuing bank, and its buyer, bear that.
[1109] Two on risk. Which risk does confirmation cover?
[1116] Issuing bank and country risk. Two, a common exam trap. The goods are poor, the documents comply, no fraud. Can the buyer stop payment?
[1129] No. Documents pay, never the goods. Everything in this lesson points one way: an LC pays on correct paper. Get the documents right.
## Close
[1140] Back to Tiruppur. Ship first, or money first? Neither. A third way: ask the buyer for an LC. And since she doesn't know his bank, a confirmed one.
[1151] Before we draw the closing map, six past-exam questions in mixed formats.
[1156] Question one: which of these four banks is not a party to a letter of credit: issuing bank, confirming bank, reimbursing bank, or collecting bank?
[1172] Collecting bank; it belongs to a documentary collection under URC five twenty-two, not a letter of credit.
[1179] Question two, no options: which SWIFT message code does an issuing bank use to transmit a newly opened documentary letter of credit?
[1192] MT seven hundred, the standard SWIFT message for issuing a documentary credit.
[1198] Question three, statement check: one, a deferred payment credit pays on a specified future date; two, it requires a usance draft drawn on the buyer; three, honouring it is the issuing bank's definite undertaking. Which statements are correct?
[1221] Only one and three; acceptance signs a draft, deferred has none, and an LC can never call for a draft drawn on the applicant.
[1231] Question four, short case without options: a Surat textile exporter receives an irrevocable credit for ninety thousand dollars allowing a fifteen percent pre-shipment advance with no warehouse receipt required. Name the credit type, and the maximum advance in dollars. Try it on the calculator; stop the video if you need longer.
[1263] Red clause letter of credit, and thirteen thousand five hundred dollars; red is advance alone, green adds the warehouse receipt.
[1272] Question five, branch scenario: a Pune exporter's credit is not transferable. Can she still let her Nashik supplier receive part of the money?
[1285] Yes, by assigning the proceeds, Article thirty-nine: money only, not the right to ship.
[1292] Question six, branch scenario: a Chennai importer finds faulty bearings in imported machinery, though all shipping documents comply with the credit, and asks his issuing bank to stop payment with no court order. What must the bank do?
[1311] Honour the complying documents; banks deal in documents, not goods, and stop payment only if a court issues a stay order for established fraud or irretrievable injustice.
[1322] Now read the board back yourself. First node: the parties, and who promises?
[1332] Applicant, issuing, advising, confirming, nominated, beneficiary, where advising passes paper, confirming adds a promise. Second node: the types?
[1348] Sight, acceptance, deferred, negotiation; revolving, red and green, transferable, back-to-back, standby. Third node: the risks?
[1363] Documents pay, never the goods; plus issuing bank and country risk, fraud, and the red-clause advance. That's the whole board.
[1372] Homework. Draw the relay from memory: three lanes, and one promise badge for each bank that promises.
[1378] Next class, we open the UCP articles that get asked, starting with how many days a bank has to examine the documents.
[1386] Good run through the whole LC picture today. Keep those four hooks on the desk, and we'll examine the documents next time.
[1392] Until the next one, keep studying with OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
