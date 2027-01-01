# Write the notes of one class: CAIIB Bank Financial Management · class A11b: Export Finance, Packing Credit, Post-shipment Credit and PCFC Solved · 2027-01-01 20:23 IST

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
"id": "A11b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Our Tiruppur exporter walks into your branch with a Hamburg order for forty thousand shirts. She needs fabric today, and Hamburg pays months later.
[10] Before we fund her, one quick check from last class. Goods invoiced in dollars, shipped on the tenth of March. Realise by when?
[22] The tenth of December, nine months. Last class was the rules. Today, the money that keeps her running until then.
[30] Why it matters: packing credit showed up in June twenty twenty-three as a five-mark limit and drawdown case, and again in December twenty twenty-three in statement questions on liquidation and tenure.
[42] Put her Hamburg order on the board: forty thousand shirts, cash needed upfront, export dollars months away.
[49] She asks your branch for a loan. Do you lend the full order value, or only what the shirts cost to make?
[60] Keep your answer. The numbers will settle it in a minute.
## Chapter 1 · Packing credit, and how much
[63] A loan to an exporter before shipment has two names. Pre-shipment credit, or packing credit.
[69] It pays to buy, process, make or pack the goods. For a service exporter, the working costs.
[76] RBI started this export finance scheme in nineteen sixty-seven, to give exporters working capital at rates like the world's.
[83] Before your branch releases a single rupee, what does the bank want to see first?
[92] An LC in her favour, or a confirmed, irrevocable export order. Or other proof of an order.
[99] Banks also check she has an IEC, and isn't on RBI's caution list or the specific approval list of ECGC, the Export Credit Guarantee Corporation of India. That's bank practice.
[111] For exporters with a good record, banks shall waive showing each order. Orders exist; she just sends a regular list of them.
[118] Some exporters must buy cotton in season, before any order arrives. For them there's the running account.
[125] A running account goes further: packing credit before any order exists, for exporters with a good track record, or EOU and SEZ units, that is, export-oriented units and units in special economic zones. Bills mark off the oldest loan first. Running account facility is barred for sub-suppliers of an export house, who receive packing credit against an inland LC for the first stage of production only.
[154] The bank keeps a separate account for each packing credit, and releases it in one go, or in stages.
[160] If a maker supplies an export house, she can still get packing credit. The export house's bank opens an inland LC for her.
[168] And her pre-shipment and post-shipment limits are interchangeable. Banks must allow that.
[173] Now, how much? RBI gives no formula. It says limits must be need-based, and not refused just for want of collateral.
[183] In practice, banks usually lend the lower of two numbers, the FOB value and her domestic cost, less a margin. Hold this short rule: lower of FOB and cost, less margin, never CIF.
[198] The margin is her own share. The bank won't fund every rupee; she puts in some herself. This is the method exam sums use.
[207] FOB, free on board, is the goods' value at our port. No freight, no insurance.
[214] Her order is CIF a hundred and twenty-five thousand dollars. Freight and insurance cost five thousand. What's the FOB?
[225] A hundred and twenty thousand dollars. It's tempting to take the CIF value. Don't: freight and insurance aren't her export.
[234] Take a rate of eighty-five rupees, for illustration. Her domestic cost is ninety lakh, with a ten per cent margin. Work it on your own first; the pause button is yours.
[256] Let's walk the board. FOB in rupees: one twenty thousand times eighty-five, one crore two lakh. Compare with her domestic cost, ninety lakh. The lower figure is ninety lakh.
[269] Less ten per cent: ten per cent of ninety lakh is nine lakh. The bank funds ninety per cent, so on your calculator press ninety lakh, times zero point nine, equals eighty-one lakh.
[281] So our opening question. Neither the full order, nor the full cost. The lower value, less her own margin.
[288] She doesn't take it all at once. Yarn first, thirty-five lakh. Stitching, twenty-eight lakh. Each drawal in its own account.
[297] Now she asks for twenty-five lakh for packing. How much can the branch release?
[309] Thirty-five plus twenty-eight is sixty-three lakh already drawn. Eighty-one minus sixty-three: eighteen lakh, not twenty-five. The margin is already taken; never take it twice.
[322] Watch how the examiner frames these limit sums. You will often get a CIF value with freight and insurance listed separately, so your first job is stripping them out to find FOB.
[333] And when a limit question comes without options, don't round halfway; carry the exact rupee figure to the end.
[340] Now you set the limit. One. Packing credit is given before, or after, shipment?
[349] Before. Two, the numbers flip. Domestic cost ninety-five lakh, FOB value eighty lakh, margin ten per cent. The limit?
[366] Seventy-two lakh: this time the lower is the FOB, eighty lakh less ten per cent. Back to that one line: lower of FOB and cost, less margin, never CIF.
## Chapter 2 · Time, and paying it back
[378] Next, how the loan comes back. First: which value do we never use for the limit?
[386] CIF. Now time. How long may her packing credit run?
[396] The bank sets the period case by case: time to buy, make and ship. It can extend for a genuine delay, but never past the outer line.
[404] If no export bill closes it within three hundred and sixty days from the loan, it stops being export credit from the start. Exam word: ab initio.
[415] Released on the fifteenth of January twenty twenty-seven? Day three sixty is the tenth of January twenty twenty-eight. Miss it, and it fails from the fifteenth.
[425] And if she never exports at all? The bank charges its domestic lending rate, plus any penal charge in its Board policy.
[432] You may have read four hundred and fifty days. Banks could allow that, as trade relief, only on credit disbursed up to thirtieth June twenty twenty-six.
[442] For any new packing credit, it's three sixty.
[446] Under the current RBI directions there is no fixed slab. The bank fixes the period case by case to match buying, making, and shipping, and sets rupee export credit interest under its Board-approved policy.
[458] Some older notes, and recalled answers from twenty twenty-three, still say one-eighty days, extendable by another one-eighty to three-sixty. That split is not in today's directions.
[470] Today's rule: period case by case, three-sixty days from the advance as the outer line. Put one crisp line on the board: three-sixty before shipment, three-sixty-five after.
[482] How is packing credit repaid? Not from her own pocket, normally.
[486] When she ships, the bank buys or discounts her export bill. Those proceeds repay the packing credit. The exam word is liquidation.
[495] By agreement, she may also repay from her EEFC account, her Exchange Earners' Foreign Currency account, or from her rupees, but only as far as she has exported.
[506] Hamburg cancels part of the order. Can a bill for a Dubai order repay this loan?
[516] Yes, for a good-record exporter, if truly unavoidable. It's called substitution of contract. But not with sister or group concerns. Hold one simple rule here: export bill liquidates, never a sister concern.
[530] Liquidation is where the statement questions live, so get every permitted route clear.
[535] First, when the bank buys or discounts the export bill, those proceeds liquidate the packing credit and turn pre-shipment credit into post-shipment credit.
[544] Second, a good-track-record exporter can also mark off packing credit with export documents of another order on which no packing credit was drawn: after the bank checks no packing credit was taken from another bank on those bills. For example, if our Tiruppur exporter funded a separate London shipment from her own cash, her bank can let those bill proceeds close the Hamburg packing credit.
[568] Two traps to watch: substitution is never allowed with sister, associate or group concerns, and repaying from EEFC or rupees is allowed only to the extent exports have actually taken place.
[584] The repayment rules, tested. One. The outer limit for packing credit: three sixty or three sixty-five days?
[595] Three sixty. Two, the bad day. Her export never happens. Which rate?
[604] Domestic lending rate, plus penal charges. In normal life, though, the export bill repays the packing credit.
## Chapter 3 · After shipment
[612] After shipment, a new loan takes over. What normally liquidates, that is, repays, packing credit?
[622] The export bill. Now, post-shipment credit, the finance after she ships. Three main forms. Can you name one?
[634] One, the bank purchases, discounts or negotiates her export bill. Two, an advance against a bill sent for collection. Three, an advance against her duty drawback.
[646] Duty drawback is the Customs refund of duties on her inputs. The bank lends against it once Customs certifies it provisionally.
[655] Let's repay her packing credit on the board. She sold CIF, so her bill is the full hundred and twenty-five thousand dollars. Bill buying rate: eighty-four rupees eighty paise, illustrative. Work out the rupee proceeds.
[679] One crore six lakh. Her packing credit was eighty-one lakh, fully drawn. Add interest of, say, one lakh thirty-five thousand, and she owes eighty-two lakh thirty-five thousand.
[691] So the bank keeps eighty-two lakh thirty-five, and credits her the rest: twenty-three lakh sixty-five thousand.
[698] Suppose she ships only half: a bill of sixty-two thousand five hundred dollars. Proceeds, fifty-three lakh.
[705] That repays part. Eighty-one minus fifty-three leaves twenty-eight lakh as packing credit for her next shipment, inside the three sixty days.
[714] How long can post-shipment credit run? For a sight bill, the normal transit period. FEDAI sets it, for example twenty-five days for a foreign currency bill not under an LC.
[726] For a usance bill, up to three hundred and sixty-five days from shipment, transit and grace included.
[732] Hold that line again: three-sixty before shipment, three-sixty-five after. Keep those two ceilings apart.
[743] Two smaller forms, quickly. First, the undrawn balance. Some trades draw bills for ninety to ninety-eight per cent of FOB; the rest may be financed too.
[753] Second, consignment exports, sent to be sold abroad later. They carry the same interest as cash sales.
[761] Hamburg is late. Can she pay off the overdue loan from her own rupees? Yes. But her export entry stays open in EDPMS until Hamburg pays.
[774] Post-shipment, tested. One. Name the three forms of post-shipment credit.
[784] Bills bought or discounted, advance on collection bills, advance on duty drawback. Two, mind the start date. A usance bill: three sixty-five days from what?
[800] From shipment, not from the bill date. The periods side by side: sight bills get the transit period; usance bills, up to a year from shipment.
[810] Now a full branch case, pre-shipment to post-shipment, the way today's paper sets a five-mark block. A Coimbatore engineering exporter holds a confirmed irrevocable order for machine parts worth CIF one lakh sixty thousand dollars. Ocean freight is six thousand five hundred dollars, and marine insurance is three thousand five hundred dollars. Her domestic cost of production is one crore twenty-five lakh rupees, the bank's margin is fifteen per cent, and the notional conversion rate is eighty-four rupees per dollar.
[843] Step one. Derive her FOB value and calculate her packing credit limit. Give the keys a go yourself before I go on.
[863] Strip freight and insurance: one lakh sixty thousand, minus six thousand five hundred, minus three thousand five hundred, equals one lakh fifty thousand dollars FOB. Times eighty-four, equals one crore twenty-six lakh rupees. Domestic cost is one crore twenty-five lakh, the lower figure. Fifteen percent margin is eighteen point seven five lakh, so the bank funds eighty-five percent: press one twenty-five, times zero point eight five, equals a limit of one hundred and six point two five lakh rupees.
[895] Step two. She draws forty-two lakh rupees for raw steel and thirty-eight lakh rupees for machining, each in a separate account. Now she requests thirty lakh rupees for export packing. How much can the branch release?
[919] Forty-two plus thirty-eight: eighty lakh already drawn. One hundred and six point two five, minus eighty: twenty-six point two five lakh. That is the cap, not thirty, and the margin is not taken again.
[932] Step three. She draws the full one hundred and six point two five lakh and ships the entire CIF one lakh sixty thousand dollar order. The branch purchases her sight bill. Interbank spot is eighty-four point three zero, eighty-four point four zero, and the bank's bill buying margin is zero point one zero rupees. Accrued packing credit interest is two point one five lakh rupees. How much net rupee amount is credited to her current account? Pause the video to run all four steps, and check which side of the counter the bank is on.
[979] She hands over dollars, so the bank buys, at the lower side, eighty-four point three zero, less its margin of ten paise: a bill buying rate of eighty-four point two zero. One lakh sixty thousand, times eighty-four point two, equals one crore thirty-four lakh seventy-two thousand rupees. Dues: one hundred and six point two five plus two point one five, equals one hundred and eight point four lakh. Proceeds minus dues: twenty-six point three two lakh. Twenty-six lakh thirty-two thousand rupees go to her account.
[1012] Step four. Suppose instead she fails to lodge export documents within three-sixty days from the date of advance, and the order is cancelled with zero exports. How does the branch treat the advance?
[1030] It ceases to be export credit ab initio, from day one. And because no export took place, the branch charges its domestic lending rate plus penal charges under its Board-approved policy.
[1042] That chain, FOB, compare with cost, staged drawals, then the bank's buying side to liquidate, is the backbone of a packing credit case.
## Chapter 4 · In foreign currency
[1052] Last, the dollar version. First: a sight bill's post-shipment period is called?
[1061] The normal transit period. Now, her loan could be in dollars, not rupees: PCFC, pre-shipment credit in foreign currency.
[1070] Why? Dollar loans often cost less than rupee loans. Her bank prices it on a dollar benchmark rate, and funds it from foreign currency deposits or lines abroad.
[1080] It covers domestic and imported inputs, for cash exports only. Same three sixty days. Keep one short line on the board: no export on PCFC means TT selling.
[1092] Why selling? No dollars came in. To repay a dollar loan she must buy dollars, and the bank sells them.
[1099] After shipment, her export bill in dollars repays the PCFC. Her bank discounts the bill, then sells it on to a bank abroad.
[1107] That second discount is a rediscount. The scheme is EBR, Export Bills Rediscounting, mainly for usance bills up to a hundred and eighty days.
[1117] That one-eighty-day cap for EBR runs from the date of shipment, including normal transit period and grace period, and is usually with recourse, so the exporter's limit is restored only when the bill is actually realised.
[1131] Dollars in, dollars out; the rupee waits outside.
[1134] Two on PCFC. One. Cash exports only?
[1141] Yes. Two, the failed export again. No export in three sixty days. Which rate settles it?
[1151] TT selling. No export on PCFC means TT selling. In short, PCFC follows the rupee rules, in dollars.
## Close
[1160] Before we draw our closing map, six past-exam questions, fresh numbers, mixed formats.
[1165] Question one, statements. Statement one: purchasing or discounting the export bill liquidates packing credit and converts it into post-shipment credit. Statement two: a good-track-record exporter can mark off packing credit with export documents of another order on which no packing credit was drawn from any bank. Statement three: packing credit may be liquidated using an export order of a sister concern. Which statements are correct?
[1200] Statements one and two only; substitution or cross-liquidation is never allowed with sister, associate, or group concerns.
[1208] Question two, spot the false one. Which of the following is not true about a running account for packing credit? A, credit can be released before a firm export order arrives. B, export bills mark off drawals on a first-in, first-out basis. C, it can be granted to sub-suppliers of an export house. D, each drawal is limited to the sanction period or three-sixty days, whichever is earlier.
[1242] C is not true; running account facility is barred for sub-suppliers, who receive packing credit against an inland LC for the first stage of production only.
[1253] Question three, no options. A Moradabad brassware exporter holds a CIF order of eighty thousand dollars, including five thousand dollars of freight and insurance. The notional rate is eighty-two rupees per dollar, domestic cost is sixty-four lakh rupees, and margin is twenty per cent. How much packing credit can she get, in lakh rupees? Pause here if you'd like a little longer.
[1286] Forty-nine point two zero lakh rupees. FOB is seventy-five thousand dollars, times eighty-two equals sixty-one point five zero lakh, which is lower than sixty-four lakh; less twenty per cent margin of twelve point three zero lakh leaves forty-nine point two zero lakh.
[1304] Question four, no options. An exporter's sanctioned packing credit limit after margin is fifty-four lakh rupees. She has drawn nineteen lakh and twenty-three lakh in two tranches, and now asks for sixteen lakh more. What is the maximum the branch can release, in lakh rupees?
[1330] Twelve lakh rupees. Nineteen plus twenty-three is forty-two lakh already drawn, leaving fifty-four minus forty-two equals twelve lakh; never deduct margin twice.
[1341] Question five, quick ceilings match. State the maximum period for packing credit, for post-shipment usance bills, and for Export Bills Rediscounting abroad.
[1357] Three-sixty days for packing credit, three-sixty-five days from shipment for usance post-shipment credit, and one-eighty days from shipment for EBR, with normal transit period and grace included in the post-shipment caps.
[1372] Question six, foreign currency trap. An exporter draws PCFC of fifty thousand dollars, fails to export within three-sixty days, and settles in rupees. The bank's TT buying rate is eighty-three point nine zero and TT selling rate is eighty-four point three five. Which rate applies, and how many rupees must she pay?
[1403] TT selling rate of eighty-four point three five, giving forty-two lakh seventeen thousand five hundred rupees; because no export dollars arrived, she must buy dollars from the bank to repay the dollar loan.
[1417] Now read the five nodes back off the board. First node: packing credit?
[1425] Before shipment, against an order; running account for good records. Second node: how much?
[1436] Lower of FOB and cost, less margin, never CIF; need-based. Third node: time and repayment?
[1448] Three-sixty before shipment; export bill liquidates, never a sister concern. Fourth node: post-shipment?
[1460] Bills bought, collection, drawback; transit period, or three-sixty-five after shipment. Fifth node: PCFC?
[1473] Dollars, cash exports, no export on PCFC means TT selling; EBR after, up to one-eighty days. That's the whole board.
[1483] Homework. Make up your own order, and work out its packing credit limit.
[1487] Next class, the full case on our Tiruppur exporter: Hamburg doesn't pay on the due date, and we see what your branch does with her bill.
[1496] That's export finance done for today. Keep those four hooks close, give the numbers a night to settle, and come back to OfficerOS for the bills.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
