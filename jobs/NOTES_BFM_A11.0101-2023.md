# Write the notes of one class: CAIIB Bank Financial Management · class A11: Export Rules Under FEMA 2026, EDF, EDPMS and the Realisation Period · 2027-01-01 20:23 IST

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
"id": "A11", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Our Tiruppur exporter walks up to your forex desk with a fresh Hamburg shirt order shipping in January. Today we follow that shipment from the first form to the last dollar.
[11] First, a quick check from last class. The buyer says the goods are poor and asks the bank to stop paying. Can he?
[22] No. Banks deal in documents; only proven fraud stops payment. Today we leave the LC and walk the export itself.
[31] Why it matters: export rules came up in all seven exam cycles we studied, realisation most of all.
[38] Keep her January shipment on the board: forty thousand shirts, a hundred and twenty thousand dollars.
[43] Here's her question to you: how long does she have to bring the money home? Nine months, or fifteen?
[54] By the end, you'll know which is right now.
## Chapter 1 · Two regulators and the declaration
[56] First, what must she do before she ships? That was last class's question. Two offices watch every export.
[63] Who decides what she may export, and who watches her dollars?
[71] The goods side is the Foreign Trade Policy, run by DGFT, the Directorate General of Foreign Trade, under the Commerce Ministry.
[79] The money side is FEMA, the Foreign Exchange Management Act. RBI writes its regulations, and her bank applies them.
[87] Her bank is an AD bank: an authorised dealer, allowed to deal in foreign exchange.
[92] Hold this one line: DGFT gives the code, RBI tracks the cash. Step one is DGFT's: no export or import of goods without an IEC, the Importer-Exporter Code.
[105] It's a ten-character code, the same as her PAN, but issued separately by DGFT, online.
[111] Who needs an IEC, both importers and exporters, and its ten-character link to PAN came up again and again in July twenty twenty-four.
[119] For services, an IEC is required on the date of rendering services only when the exporter wants to avail Foreign Trade Policy benefits.
[128] An IEC, once issued, needs nothing more? It never expires, but she must update it online every year, April to June.
[136] Even with no change. Miss it, and her code is deactivated.
[140] Step two, declare, is RBI's. Its new rule book: the Export and Import of Goods and Services Regulations, twenty twenty-six. In force from the first of October, twenty twenty-six.
[152] Why new? Fewer fixed RBI limits; more decisions by her bank.
[157] The first RBI duty: declare the full export value. The form is the EDF, the Export Declaration Form.
[164] For goods, she declares to Customs. Shipping from an EDI, or Electronic Data Interchange, port linked to Customs' computer system? The shipping bill itself counts as her EDF.
[175] For Domestic Tariff Area units, meaning regular Indian units outside a Special Economic Zone, the specified authority for goods is the Commissioner of Customs; for Special Economic Zone units, it is the Development Commissioner.
[189] Now her cousin sells software design to a client in Berlin. A service. Does he file an EDF at the port?
[200] No port. He declares to his AD bank, or for software also to STPI, Software Technology Parks of India. Within thirty days from the end of the invoice month.
[211] Older books call the software form SOFTEX, certified at STPI. The new rules call every declaration the EDF.
[219] And a newer relief, notified in November twenty twenty-six. When he gives his bank the payment details, he's deemed to have filed the EDF: treated as filed.
[230] For an individual, at any amount. For a firm or company, if the remittance is up to rupees ten lakh.
[240] Who needn't declare? Older books carried a long exempt list for samples and gifts. The new rules keep just one: a traveller's personal effects.
[251] So a garment firm sending free sample shirts abroad today files the EDF like any other export; the old exempt list for samples and gifts is gone. Questions still pair the old exemptions against the twenty twenty-six rules: check which rule book the option belongs to.
[268] Before the goods move, check yourself. One. Who issues the IEC?
[277] DGFT. Two, a small-ticket case. A company gets a remittance of rupees eight lakh for a service. Must it fill a separate EDF?
[290] No. Up to ten lakh, the payment details to the bank count as the EDF. Keep that line close: DGFT gives the code, RBI tracks the cash.
## Chapter 2 · The money comes in
[300] Now the money comes in. But first: at a port linked to Customs, which document is her EDF?
[310] The shipping bill. She ships. Now Hamburg pays. In which currency may Hamburg pay her?
[320] For most countries, Germany included, any foreign currency, or rupees. Always through a bank.
[327] Two exceptions. Nepal and Bhutan pay in rupees.
[331] And Asian Clearing Union members, central banks of our region like Sri Lanka's and Bangladesh's, settle through that union.
[338] Her bank gets the dollars. Can it credit her account the same minute?
[346] Only after it is satisfied the deal is genuine. At the same moment, it closes or updates her export in EDPMS, RBI's online list of unpaid exports.
[357] What if Hamburg pays in advance, before she ships? The advance, and any balance later, come through the same AD bank.
[365] Older books give a fixed time to ship against an advance. The new rules fix none. Her bank matches the advance to her shipping bill when she ships.
[374] Can someone other than Hamburg pay her, say its parent company in London? Yes, if her bank is satisfied the deal is genuine.
[382] And her shipping documents? Older books say: give them to the bank within twenty-one days, the old RBI rule. Now her bank's own published policy sets the timeline.
[393] That old twenty-one-day time limit from the date of shipment showed up as recently as December twenty twenty-five, before the twenty twenty-six rules took over.
[402] Every AD bank must have that policy: documents, timelines, charges, on its website. And it can't charge her any fee or penalty when she's late under these regulations.
[413] Follow the money. One. Nepal buys from her. In what currency?
[421] Rupees. Two, about timing. Her bank receives the dollars. When does it close the EDPMS entry: after a month, or at once?
[433] At once, with the credit. The flow is simple: the money comes through the bank, and the bank checks before it credits.
## Chapter 3 · The realisation clock
[441] Now the clock. Older books said twenty-one days for documents. Who sets the timeline now?
[449] Her AD bank, in its policy. Now, realisation. That means the money is received and brought into India. The full value, within a fixed time.
[458] For goods: nine months from the date of shipment. For services: nine months from the date of invoice.
[465] She ships on Wednesday the twentieth of January, twenty twenty-seven. Her last day?
[474] The twentieth of October. Count nine months, same date.
[477] Now she invoices Hamburg in rupees, not dollars. Same shipment. Take a guess: last day?
[488] Twelve months: the twentieth of January, twenty twenty-eight. Rupee invoicing gets three months more.
[494] A third case. She ships to her own warehouse in Rotterdam, and sells from there later. When does the clock start?
[504] From the date of sale from the warehouse, not the shipment. Nine months from that sale. Older books say fifteen months from shipment. Not now. Write one clean rule beside it: nine normally, twelve in rupees, warehouse from sale.
[519] Watch the overseas warehouse trap. Older questions paired nine months for normal exports with fifteen months from shipment for warehouse exports, whereas the twenty twenty-six rules run nine months from the date of sale from the warehouse, or twelve months if invoiced or settled in rupees.
[536] And project exports, like building a bridge abroad, follow the contract's payment terms. There's no separate period for special economic zone units.
[545] Hamburg is late. Who can give her more time: RBI, or her bank?
[553] Her AD bank, on her request with reasons. Older books say six months at a time. The new rules set no cap.
[562] Now back to our opening question, nine months or fifteen.
[565] For years it was nine. From November twenty twenty-five to June twenty twenty-six, it was fifteen. Then back to nine.
[574] If your notes still say fifteen, cross it out. At our cut-off, it's nine months, or twelve in rupees.
[581] So both answers, nine and fifteen, were right, just not in the same year.
[586] Because the fifteen-month window briefly existed between November twenty twenty-five and June twenty twenty-six before flipping back to nine months, options can carry both nine and fifteen. At our December twenty twenty-six cut-off: nine months, or twelve in rupees.
[604] Run the clock yourself. One. Software invoiced on the tenth of March, in dollars. Realise by?
[615] The tenth of December. Two, goods parked abroad. Shipped to her warehouse in May, sold from it in August. From when do nine months run?
[629] From August, the sale. Remember the short rule: nine normally, twelve in rupees, warehouse from sale; and her bank can extend.
## Chapter 4 · EDPMS, and when the money doesn't come
[639] And when the money doesn't come? First, who extends the realisation period?
[647] Her AD bank. Now, how does RBI know if her money came? Through EDPMS, the Export Data Processing and Monitoring System.
[657] It's RBI's online system, running since twenty fourteen. Every export sits there as an open entry until it's realised.
[665] Who opens her entry? At a Customs-linked port, the shipping-bill data flows in from Customs.
[671] At a port without that link, the EDF is on paper, a manual EDF. That one, and a services EDF, her bank enters within five working days.
[682] Her bank records the money in, follows her up, and marks the entry off only once it's realised.
[688] Before EDPMS, banks sent RBI statements of outstanding export bills, called XOS. EDPMS replaced them.
[697] Small exports have a short cut. A shipping bill or invoice up to rupees ten lakh? Her bank may close the entry on her own declaration.
[709] Now suppose Hamburg pays only a hundred thousand dollars out of her hundred-and-twenty-thousand-dollar order. Older books say she may write off the rest herself. What now?
[724] She asks her bank, with reasons, to reduce the export value to a hundred thousand. If satisfied, it agrees, and her entry can close.
[733] Her bill is far above rupees ten lakh, so she needs that approval. Up to ten lakh a bill, her declaration alone is enough.
[741] Older editions taught self write-off five per cent, status holders ten. That table went with the old Master Direction.
[749] Under that table, a regular exporter could write off up to five per cent of last calendar year's realised exports, status holders ten, the AD bank ten. Today it's reduction in value, decided by her bank.
[763] Notice ten lakh three times. Say it in one short line: ten lakh on her word for services, closure, and reduction. Services up to ten lakh, payment details count as the EDF; EDPMS up to ten lakh, close on her word; reduction up to ten lakh, on her word.
[786] Another way out. She also buys fabric from Hamburg's sister company. Can the two bills cancel out?
[796] Yes. Her bank may allow set-off against imports from the same buyer, or its group and associate companies. Within the realisation period.
[806] And the set-off can match goods against services. Our exporter can ask her bank to set off her shirt receivable against a design-service invoice payable to Hamburg's group company, as long as it falls inside her nine-month window.
[819] Watch for not-correct statements on set-off: one claiming goods can't be set off against services, or that group companies are excluded. Both are wrong.
[830] And if the money never comes? A full year past her realisation deadline, still unpaid. What happens to her next exports?
[842] Keep this line with you: one year overdue means full advance or irrevocable LC. RBI no longer needs to list her; the rule acts by itself.
[852] Exporters already on RBI's old caution list on the thirtieth of September twenty twenty-six stay on it until removed.
[860] The tracking system, tested. One. A manual EDF reaches her bank. Days to enter it in EDPMS?
[871] Five working days. Two, a set-off. Her bill is still inside the nine months, and she owes Hamburg's sister company for fabric. Allowed?
[883] Yes, group and associates, within the realisation period. And remember who closes the loop: every export stays open in EDPMS until her bank closes it.
[895] Notice also what is not part of realising an export bill: surrendering an import or export licence with DGFT. Realisation is strictly an RBI and AD bank foreign-exchange process tracked in EDPMS, while DGFT sits on the trade-policy side.
[912] In December twenty twenty-three, a trick statement on export bill realisation slipped in surrendering a licence with DGFT as the odd one out. For example, when our Tiruppur exporter receives dollars from Hamburg, her bank checks that the deal is genuine and closes EDPMS: she never surrenders any licence to DGFT to realise the bill.
## Close
[935] Now a branch case in today's style. You sit at the forex desk of South Bank, an AD bank, in April twenty twenty-seven. A garment exporter brings three export files in one morning, and you check each one under the twenty twenty-six regulations.
[951] File one: she shipped four thousand shirts to Milan in March at two dollars fifty a shirt, and the shipping bill used eighty-five rupees a dollar. The buyer paid only nine thousand five hundred dollars, and she asks you to reduce the export value and close EDPMS on her own declaration.
[969] First, find the rupee value of the shipping bill. Is her own declaration enough? Stop the video here if you'd like to press the keys yourself.
[988] Four thousand, times, two point five, equals: ten thousand dollars. Times eighty-five, equals: eight lakh fifty thousand rupees. That is within rupees ten lakh, so her declaration alone is enough, both for the reduction in value and for closing EDPMS.
[1006] File two: she shipped twenty thousand shirts to Paris on the fifteenth of April twenty twenty-seven, invoiced in Indian rupees at six hundred rupees a shirt. What is her realisation due date, and if Paris short-pays by rupees five lakh, can she close the entry on her declaration alone? Take the time you need on the calculator, and pause me if it helps.
[1041] Invoiced in rupees, so twelve months from shipment: the fifteenth of April twenty twenty-eight. And twenty thousand, times, six hundred, equals: one crore twenty lakh rupees, far above ten lakh.
[1057] So her declaration alone is not enough; she must give a reasoned request, and your bank decides whether to approve the reduction.
[1065] File three: an older Berlin bill is still unpaid more than a year after its due date. She now wants to ship a fresh open-account order worth fifteen thousand dollars. Can your branch clear it?
[1082] No. Unpaid beyond one year from the due date, the self-acting rule applies on its own: no open-account shipment. She may export only against full advance payment or an irrevocable LC.
[1095] Now seven past-exam questions, rewritten for the twenty twenty-six rules.
[1101] One, a direct fact. Who must obtain an Importer-Exporter Code from DGFT for trade in goods?
[1113] Both importers and exporters. The ten-character code matches the PAN, and it must be updated online every year, April to June.
[1122] Two, statement check. Statement one: at an EDI port, the shipping bill counts as the EDF. Statement two: a resident individual exporting services is deemed to have filed the EDF on giving payment details to the bank, at any amount. Statement three: trade samples up to rupees ten lakh are exempt from export declaration. Which statements are correct?
[1152] Statements one and two only. Under the twenty twenty-six regulations, the old sample and gift exempt list is gone; only a traveller's personal effects stay outside the exporter definition.
[1165] Three, pick the incorrect statement on export bill realisation. A: proceeds are brought into India through an authorised bank. B: the AD bank closes the EDPMS entry on verifying the receipt. C: the exporter must surrender an export licence with DGFT to realise the bill. D: the AD bank may extend the realisation period on a reasoned request.
[1196] C is incorrect. Realisation is an RBI and AD bank process tracked in EDPMS; surrendering a licence with DGFT is not part of realising an export bill.
[1209] Four, another not-correct check. Under the twenty twenty-six regulations, which statement about set-off of export receivables against import payables is not correct? A: set-off with overseas group or associate companies is permitted. B: set-off must happen within the realisation or extended period. C: export of goods cannot be set off against import of services. D: the AD bank may approve the set-off.
[1244] C is not correct. Goods may be set off against services, and group and associate set-off is allowed, inside the realisation or extended period.
[1254] Five, a branch scenario. An exporter submits shipping documents to her AD bank twenty-five days after shipment and worries about an RBI late penalty. Under the twenty twenty-six regulations, does RBI fix a twenty-one-day cap or allow the bank to charge a regulatory delay penalty?
[1278] Neither. The AD bank's own published policy sets the document timeline, and the bank cannot charge a fee or penalty for a customer's regulatory delay under these regulations.
[1290] Six, no options, the exact number. An exporter hands a paper non-EDI EDF to her AD bank. Within how many working days must the bank enter it in EDPMS?
[1306] Five working days. Both non-EDI paper EDFs and services EDFs must be entered in EDPMS within five working days of receipt.
[1315] Seven, no options. Goods go to a warehouse in Dubai in February, are sold from the warehouse on the first of May, and are invoiced in dollars. From which date does the realisation period run, and how long is it?
[1334] From the date of sale, the first of May, for nine months. Not fifteen months from shipment: that was the old rule.
[1342] Now read the five milestones back off the board. First node: two regulators?
[1351] DGFT gives the code, RBI tracks the cash: the IEC and the twenty twenty-six rules. Second node: declare?
[1364] EDF, full value; shipping bill at a Customs-linked port; services within thirty days, or deemed. Third node: receive?
[1377] Through the bank; genuine first; advance through the same bank. Fourth node: realise?
[1387] Nine normally, twelve in rupees, warehouse from sale; the bank extends. Fifth node: EDPMS?
[1398] Open till realised; ten lakh on her word for services, closure, reduction; set-off allowed; and one year overdue means full advance or irrevocable LC. That's the whole board.
[1411] Homework: draw the export trail, one rule at each milestone.
[1415] Next class, the money before the money: she has the order, no cash to buy fabric, and we see who funds her.
[1423] That's the whole export trail under the twenty twenty-six rules. Keep those four hooks close; here on OfficerOS, export finance comes next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
