# Write the notes of one class: CAIIB Bank Financial Management · class A15: Country Risk Provisioning and ECGC Policies, Solved with Numericals · 2027-01-01 20:23 IST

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
"id": "A15", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Our Tiruppur exporter ships eighty thousand dollars of shirts abroad, the buyer accepts the bill, and then the buyer's government freezes every dollar leaving the country. Today we find out who pays.
[14] First, last class's homework. The third note, five hundred forty days, six point four per cent, two hundred thousand dollars. What did Coimbatore receive?
[30] Discount, nineteen thousand two hundred. It receives a hundred eighty thousand eight hundred dollars.
[37] Put our Tiruppur exporter's shipment on the board: eighty thousand dollars of shirts to a buyer in Country Z, documents against acceptance, or DA, ninety days.
[47] The buyer accepts the bill. Sixty days later, Country Z's government stops all payments abroad.
[53] The buyer is honest and has the money. It still can't reach Tiruppur. Who carries this loss?
[64] The buyer? The exporter? Keep your answer. By the end, a third name joins in.
[70] Country risk and ECGC came up in four of the last seven exams: country grades, the standard policy, even shipping risk.
## Chapter 1 · Risks in trade
[78] What is risk? Simply, the chance that things don't go as agreed, and someone loses money.
[85] In a trade there are always two sides, and each one worries about the other.
[89] The exporter's first worry: the buyer doesn't pay. That's buyer risk, or credit risk.
[96] And the importer's worry? She pays first, and the goods never come, or come short. That's seller risk.
[102] Then risks from outside the deal. Country risk: events in the buyer's country. Exchange risk: the rate moves before conversion.
[111] Transport risk: the goods are lost at sea. That's for cargo insurance. Legal risk: the contract can't be enforced there.
[119] Exams often call transport risk shipping risk or shipment risk: loss, damage, or delay to goods in transit, covered by marine or cargo insurance, never by ECGC. Keep this one-liner in mind: marine insures the cargo, ECGC insures the payment.
[137] Who bears shipping risk? Whoever carries the risk of loss under the agreed Incoterm.
[142] The trap is war along a sea lane. Physical damage or delay to the cargo is shipping risk, for the marine insurer. Extra freight from a forced diversion of the voyage, outside India, is a political risk under ECGC.
[156] Shipping risk has come up in both December twenty twenty-five and June twenty twenty-six, often as a multi-statement check or a war-diversion story.
[165] Insurers group them in two. The buyer's side is commercial risk. The country's side is political risk.
[172] Remember payment methods? With advance payment, who carries the risk?
[179] The importer. With open account or collection, the exporter. With an LC, the issuing bank's promise stands in between.
[188] An old, honest buyer, so no risk. Is that right?
[195] Not quite. Years of trust lower buyer and seller risk. They don't touch country risk. Our Country Z buyer was honest too.
[204] Match each risk to its owner. One. A shipment sinks. Which insurer?
[213] Marine, or cargo, insurance. Two, the uninsured gap. Our DA buyer: whose risk is non-payment, if nobody insured it?
[227] The exporter's. Not the buyer's: he's willing, his government stopped him. Every risk has an owner; find it first.
## Chapter 2 · Country risk
[235] Now risk by country. First: a buyer goes insolvent. Commercial or political risk?
[244] Commercial. Now, country risk. It's a loss caused by the buyer's country, not by the buyer.
[251] Our case has a special name. The buyer can pay, and wants to pay. The government won't let the money out. Any guess?
[263] Transfer risk. One kind of country risk. And if the borrower is the government itself and doesn't pay, sovereign risk.
[271] The example papers love is Greece's debt crisis. In December twenty twenty-four it came as: which risk is this? Country risk.
[280] So every transfer-risk loss is a country-risk loss. Not the other way round: a war is country risk, but not transfer risk.
[288] How do you rate a country? Usually: how stable is its politics, how strong its economy, how much it owes abroad.
[296] ECGC, India's export credit insurer, grades every country. How many grades?
[305] Seven. A-one, A-two, B-one, B-two, C-one, C-two, and D.
[310] A-one is insignificant risk, A-two low. B-one moderately low, B-two moderate.
[317] C-one moderately high, C-two high. And D, very high.
[323] There are two lists: short-term and medium-to-long-term. A country can sit on different rungs in each.
[329] How often? ECGC issues the lists quarter by quarter. Something big happens? It revises in between.
[336] On today's lists, the US and the UK are A-one, the UAE A-two, and Afghanistan and Yemen, D.
[344] Now the bank's side. Her bank has loans and bills in Country Z too. What does RBI ask of the bank?
[355] RBI treats country risk as part of credit risk. Three requirements. First, the bank needs a Board-approved country risk policy, with exit plans.
[365] For watching a country, count everything: funded, like loans; non-funded, like LCs and guarantees. From Indian and foreign branches.
[374] But the hard rules use net funded exposure only: loans, deposits, investments; not LCs. They start at one per cent of total assets.
[384] Two traps here. RBI places country risk inside credit risk, not market or operational risk. And the trigger is one per cent of total assets, on net funded exposure.
[397] Also, never confuse RBI's graded country-risk table of point two five to one hundred per cent with the flat standard-asset provision on ordinary loans.
[407] Second, the bank rates countries itself, at least yearly, never better than an international rating agency. Until then, it may use ECGC's seven grades.
[418] Third, provisions, by grade. A-one and A-two, point two five per cent. B-one, five per cent.
[426] B-two, twenty. C-one, twenty-five. C-two and D, one hundred per cent.
[432] Short-term exposure, under a hundred eighty days? The bank may hold just twenty-five per cent of that provision. And nothing on India itself.
[444] Careful with the words. Until late twenty twenty-five, RBI used other words for the same letters. B-two was high, C-one very high.
[453] C-two was restricted, D off-credit. The letters and percentages never moved. Put one crisp line on the board: grades by ECGC, provisions by RBI, go by the letter.
[467] In the exam, answer by today's rule. If only the old figure is offered, pick it.
[472] A sum on the board. Total assets two lakh crore rupees. Net funded exposure to Country Y, a B-two country, three thousand crore. Is a provision needed?
[491] Three thousand divided by two lakh: one point five per cent. At least one, so yes.
[496] Of the three thousand, one thousand is short-term. Give the keys a go yourself before I go on.
[514] Two thousand at twenty per cent: four hundred. One thousand at twenty per cent, then twenty-five per cent of that: fifty. Four hundred fifty crore.
[523] Your turn. Same bank, Country X, a C-one country. Net funded exposure, one thousand five hundred crore, all long-term. Provision?
[541] Nil. Fifteen hundred over two lakh is point seven five per cent: below one per cent. Easy to jump straight to twenty-five if you skip the trigger check.
[550] The bank still watches that exposure. The provision just doesn't start yet.
[555] Now a full bank-level case in today's style, where you strip out the distractors yourself.
[561] Suppose a commercial bank has total assets of two lakh fifty thousand crore rupees. Across domestic and overseas branches, its gross exposure to Country M, a C-one country, is four thousand six hundred crore rupees.
[574] That four thousand six hundred crore includes one thousand crore of non-funded LCs and guarantees, and three thousand six hundred crore of net funded loans and bills. Of the net funded portion, one thousand two hundred crore matures in under a hundred eighty days.
[591] The same bank also holds eight thousand crore of net funded exposure in India. Step one: which figure do we test against the one per cent trigger for Country M, and what percentage of total assets is it?
[613] Net funded only, so the one thousand crore of LCs and guarantees comes out: three thousand six hundred. Divided by two lakh fifty thousand, times one hundred: one point four four per cent. Above one per cent, so provisions apply.
[629] Step two: grade C-one carries twenty-five per cent, and exposure under a hundred and eighty days may carry twenty-five per cent of the normal requirement. Work out the total provision for Country M.
[654] Long-term: three thousand six hundred minus one thousand two hundred, two thousand four hundred; at twenty-five per cent, six hundred crore. Short-term: one thousand two hundred, at twenty-five per cent, and twenty-five per cent of that: seventy-five crore. Total: six hundred and seventy-five crore rupees.
[674] Step three: what country-risk provision does the bank hold on its eight thousand crore net funded exposure in India, which is three point two per cent of total assets?
[689] Nil. No country-risk provision on the home country, India, however large the exposure.
[696] Country grades, tested. One. How many grades in ECGC's list?
[704] Seven. Two, a blocked payment. A buyer in Country Z is solvent and willing, but the money's blocked. Country risk, transfer risk, or both?
[719] Both. Transfer risk is part of country risk. Say that short rule back: grades by ECGC, provisions by RBI, go by the letter.
## Chapter 3 · ECGC and its policies
[728] Now the insurer. First: grade C-two carries what provision?
[737] One hundred per cent. Now, who protects our exporter? Export credit insurance.
[743] It pays a share of the loss when an export sold on credit isn't paid, for commercial or political reasons.
[750] Does ECGC insure the shirts?
[756] No. Marine insures the cargo, ECGC insures the payment. Shirts lost at sea are for the marine insurer.
[764] ECGC is the Export Credit Guarantee Corporation of India. It began in nineteen fifty-seven as ERIC, the Export Risks Insurance Corporation.
[775] It's fully owned by the Government of India, under the Commerce Ministry, and registered with IRDAI, the insurance regulator.
[784] Three jobs. Policies to exporters. Covers to banks, so exporters get finance. And insurance for Indian investment abroad.
[793] Hold one simple rule here: policies to exporters, covers to banks.
[799] Alongside those three jobs, ECGC also publishes country ratings, shares buyer credit-worthiness information, and helps exporters recover bad debts.
[809] A trap from all three shifts of July twenty twenty-four: ECGC protects Indian exporters and Indian banks against foreign buyers. It never insures a foreign exporter or seller.
[822] What does the policy cover? Commercial risks: the buyer goes insolvent, or simply doesn't pay within four months of the due date.
[830] Or the buyer refuses to accept the goods.
[833] Political risks: the transfer is blocked, a war, a new import ban, or a voyage diverted at extra cost.
[840] How much political cover for each country? For most, open cover: no limit. For riskier ones, restricted: a yearly limit, or case by case.
[851] Not covered: quality disputes, the exporter's own fault, exchange-rate losses, and damage to goods.
[858] Older study material sometimes mentions an Exchange Fluctuation Risk Cover, but it is not on ECGC's product list today; currency risk stays excluded and is hedged with a forward contract.
[869] And two sly ones. The buyer fails to get his own import permit: not covered. The collecting bank or agent defaults: not covered.
[883] Now the standard policy: the Shipments Comprehensive Risks Policy, SCR. For exports above five crore rupees a year, on short credit.
[892] Short means a credit period up to a hundred eighty days. Longer credit is for ECGC's medium-term policies.
[899] Whole turnover: every shipment goes under the policy. She can't insure only the risky buyers.
[906] Now my question. How much of a loss does the standard policy pay?
[915] Ninety per cent. Not a hundred. She keeps ten, so she still chooses buyers carefully. That's risk-sharing.
[923] Our Country Z loss: eighty thousand dollars. What does ECGC pay, and what does she bear?
[935] Seventy-two thousand from ECGC. Eight thousand she bears.
[939] Her side of the deal: declare every shipment by the fifteenth of the next month, and report bills overdue by thirty days.
[947] A few more Standard Policy rules that get asked: it runs for twelve months, shipments under an LC may be excluded, claims must be filed within three hundred sixty days of the due date or five hundred forty days of policy expiry, whichever is earlier, and claim-free exporters earn a five per cent annual no-claim bonus up to fifty per cent.
[970] And the cover starts at shipment. Before shipment, say the buyer cancels? Not under the standard policy. Exams call this pre-shipment and post-shipment risk.
[981] The rest of the shelf, one line each. Exports up to five crore: the Small Exporters Policy, SEP, with a shorter wait.
[989] And richer cover: ninety-five per cent for commercial losses, a hundred for political. The one policy on this shelf that can pay in full.
[998] Specifically, SEP halves the waiting period from four months to two months, gives sixty days instead of thirty to report overdues, caps maximum liability at two crore rupees, and starts at a five thousand rupee minimum premium.
[1014] Very small exporters, up to one crore: MEP, the micro exporters' policy. Large ones, twenty lakh premium or more: the Export Turnover Policy.
[1027] Just one shipment? The Specific Shipment Policy, SSP. Just chosen buyers? The Export Specific Buyers Policy, BWP, buyer-wise. Both pay eighty per cent. Keep one short line on the board: whole turnover pays ninety, pick-and-choose pays eighty, small reaches up to a hundred.
[1047] Many shipments to one buyer: the Buyer Exposure Policy. Many buyers: the Multi-Buyer Exposure Policy. Premium on the most ECGC will pay, not per shipment.
[1058] And policies for consignment exports, services, software, and construction projects abroad.
[1064] One to know by name: the IT-Enabled Services Policy, for an exporter of IT-enabled services to a single overseas customer. Papers have named it.
[1074] The policies, tested. One. ECGC's original name?
[1082] Export Risks Insurance Corporation. Two, a single risky shipment. Can she cover just that one under SCR?
[1093] No. SCR is whole turnover. One shipment: SSP. And ECGC insures payment, usually not all of it.
## Close
[1102] Back to our opening. Country Z blocks the money. Who carries the loss?
[1110] With the standard policy: ECGC, ninety per cent. Our exporter, ten. That's the third name.
[1118] Before we sketch the closing map, six past-exam questions, fresh numbers, mixed formats.
[1124] One, a three-statement check on shipping risk. Statement one: it covers loss, damage, or delay to goods in transit. Statement two: it is insured through marine or cargo insurance, not ECGC. Statement three: it is always solely the importer's responsibility. Which of the three hold true?
[1151] Statements one and two only. Statement three is wrong because transit risk follows the agreed Incoterm, not automatically the importer.
[1160] Two, a scenario. War closes a sea lane. The ship diverts outside India, and the exporter pays extra freight he cannot recover from the buyer. Which risk, and who covers it?
[1176] Political risk, under ECGC's policy. Damage or delay to the cargo itself would be shipping risk, for the marine insurer.
[1184] Three, an except question. An Indian exporter ships under an irrevocable confirmed LC confirmed by a bank in India. This protects the exporter from all of the following except: buyer risk, issuing-bank risk, country risk, or exchange risk?
[1205] Exchange risk. The confirming bank absorbs buyer, issuing-bank, and country risk, while currency movement before conversion stays with the exporter.
[1214] Four, a no-options numerical. A bank has total assets of one lakh fifty thousand crore rupees and net funded exposure of two thousand four hundred crore rupees to a B-one country, all long-term. Work out the country-risk provision in crore rupees. Try it on the calculator; stop the video if you need longer.
[1246] One hundred twenty crore rupees. Two thousand four hundred divided by one lakh fifty thousand is one point six per cent, above the one per cent trigger, and five per cent of two thousand four hundred is one hundred twenty.
[1258] Five, another except question. Which of these is not covered under ECGC's Standard Policy: buyer insolvency, a war blocking payment transfer, a quality dispute raised by the buyer, or a buyer's protracted default after four months?
[1279] A quality dispute raised by the buyer. Commercial disputes, exchange-rate losses, collecting-bank default, and foreign sellers are all outside ECGC's standard cover.
[1289] Six, a quick policy case without options. A small exporter with annual turnover of three crore rupees buys the Small Exporters Policy and suffers a sixty thousand dollar commercial loss when the buyer turns insolvent. How much does ECGC pay, in dollar terms?
[1316] Fifty-seven thousand dollars' worth. Turnover up to five crore qualifies for SEP, which pays ninety-five per cent on commercial losses, and ninety-five per cent of sixty thousand is fifty-seven thousand.
[1329] Now read the risk board back from memory. First node: risks in trade?
[1338] Buyer risk to the exporter, seller risk to the importer; commercial and political; marine insures the cargo, ECGC insures the payment. Second node: country risk?
[1354] Transfer risk inside it; grades by ECGC, provisions by RBI, go by the letter; one per cent, net funded; point two five to a hundred. Third node: ECGC?
[1370] Nineteen fifty-seven, ERIC; Government-owned; policies to exporters, covers to banks. Fourth node: policies?
[1383] Whole turnover pays ninety per cent, pick-and-choose pays eighty, small reaches up to a hundred: SCR ninety per cent, SSP and BWP eighty, SEP ninety-five on commercial and a hundred on political. That's the full set.
[1399] Homework. A loss of fifty thousand dollars under the Specific Shipment Policy: work out what ECGC pays.
[1406] Next class, her bank asks who covers its packing credit: ECGC's covers for banks, claims, and EXIM Bank.
[1414] That's risk, named and shared. Take it easy, let the three owners sink in, and I'll see you back on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
