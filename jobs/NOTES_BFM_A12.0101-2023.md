# Write the notes of one class: CAIIB Bank Financial Management · class A12: Export Bill Discounting and Crystallisation Solved Step by Step · 2027-01-01 20:23 IST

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
"id": "A12", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Our Tiruppur exporter's second Hamburg bill sits unpaid on its due date. Your branch already paid her rupees in March, and today we find out who carries the risk.
[11] First, a quick check from last class. What normally repays her packing credit?
[19] The export bill, when the bank buys or discounts it. Today we work that discounting sum in full, and then watch what happens when the bill goes unpaid.
[29] Why it matters: this came in the papers we studied as linked case questions. Discounting, then crystallisation.
[36] Put the case on the board: a hundred thousand dollars, payable sixty days after sight, discounted on the first of March.
[44] Her bank discounts it on the first of March. On the due date, Hamburg doesn't pay.
[49] Hamburg doesn't pay on the due date. Does your branch just wait, or turn her dollar debt into rupees?
[60] Keep your answer. We settle it in chapter three, with the rule and the numbers.
## Chapter 1 · Discounting the bill
[65] Banks use three words here. A sight bill is purchased. A usance bill is discounted. A bill under an LC is negotiated. Hold this one line: sight is purchased, usance discounted, LC negotiated.
[81] In exam papers, a sight bill purchase is often shortened to EDBP, Export Documentary Bills Purchased, and a usance bill discount to EBD, Export Bill Discounting.
[93] Both give the exporter money now, before the overseas buyer pays. Cases on export bill rates and discounting came up in June twenty twenty-three, December twenty twenty-three, July twenty twenty-four, as five marks, and June twenty twenty-five.
[107] All three are the same idea. The bank pays her now, and collects from Hamburg later.
[112] Has the bank bought the risk too? No. If Hamburg doesn't pay, she owes the bank those dollars.
[119] Her bill is payable sixty days after sight, not under an LC. Which word fits?
[127] Discounted. It's a usance bill, not under an LC.
[131] Which rate does the bank use? Think back to the counter. The bank receives dollars, so it buys them.
[140] The bill buying rate. Or, if she booked a forward contract, that contracted rate.
[145] Let's build it, as we did before. Spot buying, eighty-five fifty. The bill's sixty days, plus twenty-five in transit: eighty-five days. So two completed months of premium.
[156] Premium forty-three point seven five paise, taking it to eighty-five point nine three seven five. Less a margin of point one six per cent, so multiply by zero point nine nine eight four. Work it out.
[178] Eighty-five rupees eighty paise, exact. That's the bank's bill buying rate.
[186] Her rupee value? A hundred thousand times eighty-five rupees eighty paise.
[194] Eighty-five lakh eighty thousand rupees. Hold on to that number. It's what the bank pays out.
[201] Watch how the examiner frames these rate sums. You are usually given a two-way interbank quote, such as eighty-four seventy, eighty-four eighty, and a percentage exchange margin.
[212] Because the bank is buying dollars from the exporter, always pick the lower, buying side of the quote, and subtract the exchange margin rather than adding it.
[222] For a demand or sight bill there is no forward premium: spot buying minus the margin. For a usance bill, add the premium for the completed months first. Some papers loosely call that the ready rate plus premium.
[236] And if the question asks for it, round the rate to the nearest zero point zero zero two five.
[242] On bills not under an LC, many banks also hold back a margin. That's bank practice; the case will say. Here, none.
[250] The three words, tested. One. A bill under an LC: purchased, discounted, or negotiated?
[261] Negotiated. Two, she hedged. She had booked a forward purchase contract with the bank at eighty-six rupees, illustrative. Which rate now?
[274] Eighty-six, the contracted rate. So: bank receives dollars, bill buying rate, unless there's a forward.
## Chapter 2 · Interest up front
[281] Now the discount sum. First: which rate for discounting, if there's no forward?
[289] Bill buying. Now, the bank pays today but gets the dollars later. So it charges interest, and it takes it up front.
[297] For how many days? Sixty days after sight. But sight happens only when the bill reaches Hamburg.
[304] So we add the normal transit period, NTP, twenty-five days for a foreign currency bill. Sixty plus twenty-five: eighty-five days.
[312] Nobody knows when Hamburg will see the bill, so the bank assumes a date: eighty-five days on. That assumed date is the notional due date.
[322] A bill due a fixed date after shipment needs no transit period. Its due date is already known. Write one clean rule beside it: after sight adds transit, fixed date skips it.
[334] As last class: under RBI directions, post-shipment credit on a usance bill cannot exceed three hundred and sixty-five days from the date of shipment, including the normal transit period and any grace period.
[346] Interest at seven point three per cent a year, illustrative, on eighty-five lakh eighty thousand, for eighty-five days. Try it on the calculator; stop the video if you need longer.
[369] Eighty-five lakh eighty thousand, at seven point three per cent, so times zero point zero seven three, times eighty-five, divided by three sixty-five: one lakh forty-five thousand eight hundred sixty rupees.
[382] So she gets eighty-five lakh eighty thousand, less the interest. Eighty-four lakh thirty-four thousand one hundred forty rupees.
[390] Your turn. A sight bill for sixty thousand dollars, bought at eighty-five rupees fifty paise. First, its rupee value?
[405] Fifty-one lakh thirty thousand. Now interest at seven point three per cent, for the transit period. How many days, and how much?
[422] Twenty-five days: twenty-five thousand six hundred fifty rupees. Her credit, fifty-one lakh four thousand three hundred fifty.
[431] It's easy to forget the transit period for a sight bill. It's paid at sight, but the bill still takes time to reach the buyer.
[438] What if Hamburg pays early? The bank refunds interest for the days it didn't need.
[444] Ten days early, on the eighty-five lakh eighty thousand the bank paid her: seventeen thousand one hundred sixty rupees back.
[451] Check the interest logic. One. Interest on a discounted bill is taken when?
[459] Up front. Two, a fixed-date bill. Payable ninety days from shipment. Do we add the transit period?
[469] No. Its due date is fixed. Say that short rule back: after sight adds transit, fixed date skips it.
## Chapter 3 · Unpaid: crystallisation
[477] Then Hamburg goes silent. Her bill's notional due date was how many days after discounting?
[486] Eighty-five. From the first of March, that's the twenty-fifth of May. Hamburg doesn't pay. From that day, the bill is overdue.
[494] That's the rule for a usance bill: not paid on the due date. A sight bill is overdue if not paid within the transit period, plus any grace.
[506] Remember, she owes the bank those hundred thousand dollars. The bank paid rupees for dollars it still doesn't have. And the rate keeps moving.
[515] So the bank moves that risk to her. It turns her dollar debt into a fixed rupee debt. The exam word is crystallisation.
[523] On which day? Today, FEDAI sets no day. Each bank makes its own policy, and keeps it open to customers.
[531] Older books gave a fixed day: thirty days after the transit period for sight bills, after the due date for usance bills.
[538] A holiday moved it to the next working day. In the exam, the case tells you the day.
[543] What if the buyer's country faces externalisation problems, meaning the buyer's country blocks foreign-currency remittances? Under FEDAI rules, the bill is still crystallised as per the bank's policy, even if a local-currency payment advice has arrived.
[561] Her bank's policy: thirty days after the due date. Twenty-fifth of May plus thirty. Which date?
[572] The twenty-fourth of June. Now the big question. Which rate does your branch apply? Think about which side of the counter the bank is on.
[585] Bill buying again? No. The dollars never came, and she owes them. So the bank sells her the dollars.
[592] The TT selling rate on that day. Say it in one short line: unpaid turns to rupees on TT selling. Here, eighty-six rupees forty paise, illustrative. On her hundred thousand dollars, what's her rupee debt?
[612] Eighty-six lakh forty thousand rupees. Crystallisation cases came up in July twenty twenty-four, and December twenty twenty-five asked the rate from a two-way spot quote and a selling margin.
[624] The favourite trap is the side of the counter. On crystallisation day the bank sells dollars to the exporter, so pick the higher, selling side, and add the margin.
[634] With that eighty-six lakh forty thousand rupee debt against the bank's advance of eighty-five lakh eighty thousand, that sixty thousand gap is her exchange loss, for now.
[645] And interest for the overdue days. The bank takes it on the crystallisation day, from the due date.
[651] Overdue rate ten point nine five per cent, illustrative. Till today the advance was eighty-five lakh eighty thousand. Thirty days. Multiply by zero point one zero nine five, times thirty, divided by three sixty-five. Pause the video and work it out.
[677] Seventy-seven thousand two hundred twenty rupees, paid that day. The eighty-six lakh forty thousand stays as her rupee debt.
[685] So on that day, her total dues are eighty-seven lakh seventeen thousand two hundred twenty rupees.
[691] So our opening question. The bank doesn't simply wait. Unpaid turns to rupees on TT selling, plus overdue interest.
[700] Then Hamburg pays. The dollars land in the bank's Nostro account abroad on the fourteenth of July. Which rate converts them?
[713] TT buying. At eighty-five rupees ninety-five paise, illustrative: eighty-five lakh ninety-five thousand.
[720] Remember that landing date: it's when her bill is realised. Count interest to it, even if the advice reaches the branch later. Keep this line with you: late dollars land on TT buying, value date stops the clock.
[735] Contrast this with a bill sent purely for collection, where the bank made no advance. Because nothing was paid up front, nothing is crystallised; the bank simply converts the proceeds at TT buying, or the contract rate, only after the funds credit its Nostro account.
[751] Her debt is now in rupees, so overdue interest at the same ten point nine five per cent runs on eighty-six lakh forty thousand. Twenty days from the twenty-fourth of June to the fourteenth of July: fifty-one thousand eight hundred forty rupees.
[766] Debt eighty-six lakh forty thousand, dollars bring eighty-five lakh ninety-five thousand, plus fifty-one thousand eight hundred forty in interest. What does she still pay?
[787] Forty-five thousand short, plus fifty-one thousand eight hundred forty. Ninety-six thousand eight hundred forty rupees.
[794] One more case: the bill comes back dishonoured before crystallisation. The bank recovers the bill, plus foreign charges, at TT selling.
[803] And her export entry in EDPMS stays open till Hamburg pays. Paying the bank isn't the same as the export being paid for.
[812] EDPMS stands for Export Data Processing and Monitoring System. Under RBI rules, an exporter may extinguish an overdue rupee post-shipment advance from her own rupee resources to stop interest, yet the EDPMS entry stays open until actual foreign-exchange proceeds are realised.
[831] One more branch situation from December twenty twenty-five: export proceeds arrive after the same customer has defaulted on a performance guarantee the bank issued.
[840] The proceeds first realise her export bill, so its EDPMS entry can close. What she owes the bank on the invoked guarantee, the bank can then recover from those funds under its right of set-off, and it credits her the balance.
[855] Unpaid bills, tested. One. Crystallisation uses which rate?
[863] TT selling. Two, the money turns up late. After crystallisation, the dollars arrive. Which rate?
[873] TT buying. Unpaid turns to rupees on TT selling; late dollars land on TT buying, value date stops the clock.
[882] Now a full branch case in today's style, where you derive every middle number yourself.
[888] A Pune engineering exporter hands South Bank's Pune branch a sixty-day after-sight bill for two hundred thousand US dollars on the first of April, not under an LC and with no forward cover.
[901] Interbank spot is eighty-four point seven zero, eighty-four point eight zero. Two-month forward premium is thirty paise, or zero point three zero. Bank exchange margin is zero point two zero per cent for buying, and zero point two five per cent for selling.
[918] Post-shipment interest is seven point three per cent a year on a three-sixty-five-day year, normal transit period is twenty-five days, and overdue interest is ten point nine five per cent.
[929] Step one: the bill buying rate and the rupee value. Your calculator, your pace; pause whenever you need to.
[949] The bank receives dollars, so it buys. Eighty-four point seven zero, plus the thirty paise premium, is eighty-five. Times zero point nine nine eight: eighty-four point eight three, exactly. Times two hundred thousand: one crore sixty-nine lakh sixty-six thousand.
[967] Step two: find the upfront interest and net credit. Sixty days after sight plus twenty-five days normal transit period is eighty-five days. One crore sixty-nine lakh sixty-six thousand, at seven point three percent, so times zero point zero seven three, times eighty-five, divided by three sixty-five. Pause the video and subtract it from the rupee value.
[1004] Interest: two lakh eighty-eight thousand four hundred and twenty-two rupees. Net credit: one crore sixty-six lakh seventy-seven thousand five hundred and seventy-eight.
[1014] Now the bill goes unpaid on its notional due date. Under bank policy, you crystallise it thirty days later, when interbank spot is eighty-five point nine zero, eighty-six point zero zero.
[1027] Step three: the crystallisation rate and her rupee debt. Press it through yourself first, and pause me if you're mid-way.
[1047] The dollars never came, so the bank sells dollars to her: the selling side, eighty-six, plus zero point two five per cent. Eighty-six, times one point zero zero two five: eighty-six point two one five. Her crystallised debt: one crore seventy-two lakh forty-three thousand.
[1066] Step four: find her exchange loss and the thirty-day overdue interest payable on crystallisation day. Subtract the original advance from the crystallised debt, and run ten point nine five per cent for thirty days on the original advance of one crore sixty-nine lakh sixty-six thousand: times zero point one zero nine five, times thirty, divided by three sixty-five. Run the keys once on your own; I can wait if you pause.
[1108] Exchange loss: two lakh seventy-seven thousand. Overdue interest: one lakh fifty-two thousand six hundred and ninety-four. Total dues on crystallisation day: one crore seventy-three lakh ninety-five thousand six hundred and ninety-four rupees.
## Chapter 4 · The packing-credit statements
[1125] Now the exam case, start to finish. First: who decides the crystallisation day today?
[1134] The bank's own policy. Now the second case the exam likes: five statements on packing credit. True or false? Say it before I do.
[1143] One. Packing credit not closed by export documents in three hundred and sixty days stops being export credit from the start. True or false?
[1157] True. Ab initio. Two. If the export never happens, the bank keeps charging the export credit rate. True or false?
[1170] False. Domestic lending rate, plus penal charges. Three. Packing credit is normally repaid by the export bill's proceeds. True or false?
[1182] True. That's liquidation. Four. Any exporter may have a running account, with no order in hand. True or false?
[1194] False. Only exporters with a good track record, or EOU and SEZ units. Five. RBI fixes the limit as the lower of FOB and cost. True or false?
[1211] False, and it's a sharp one. RBI says need-based. The lower of the two is bank practice, and how exam sums are set.
[1219] Two from across the module. One. The outer limit for packing credit, in days?
[1228] Three sixty. Two, the dollar loan that never shipped. A PCFC where export never happens: which rate settles it?
[1240] TT selling, as she must buy dollars. And in case questions, read every word of a statement.
[1246] Before our closing map, five past-exam questions with fresh numbers, mixed forms.
[1251] Question one, no options: a demand export bill for fifty thousand US dollars arrives when interbank spot is eighty-three point four zero, eighty-three point five zero and bank buying margin is zero point one zero per cent. Find the buying rate rounded to the nearest zero point zero zero two five.
[1280] Eighty-three point three one seven five. A demand bill adds no forward premium; spot buying eighty-three point four zero less zero point one zero per cent gives eighty-three point three one six six, which rounds to eighty-three point three one seven five.
[1296] Question two, no options: a negotiated export bill for eighty thousand US dollars remains unpaid and is crystallised when spot is eighty-four point nine zero, eighty-five point zero zero and selling margin is zero point two five per cent. How many rupees does the customer owe the bank now? Stop the video if you want a few more seconds.
[1327] Sixty-eight lakh seventeen thousand rupees. Crystallisation uses TT selling, so take eighty-five point zero zero plus zero point two five per cent to get eighty-five point two one two five, times eighty thousand.
[1342] Question three, statements one, two, and three. Statement one: export bill discounting gives the exporter immediate liquidity before the buyer pays. Statement two: a fixed-date usance bill requires adding twenty-five days of normal transit period. Statement three: paying off an overdue rupee export advance from the exporter's own rupee funds closes the EDPMS entry. Which statements are correct?
[1375] Only statement one. Fixed-date bills need no transit period, and extinguishing a rupee advance from rupee resources still leaves EDPMS open until export proceeds are realised.
[1388] Question four, pick the one that is not true about crystallisation. A: each bank sets its own published crystallisation policy. B: crystallisation converts the foreign-currency debt at TT selling. C: bills sent purely for collection are crystallised on the thirtieth day if unpaid. D: proceeds arriving after crystallisation are converted at TT buying.
[1418] C. Collection bills involve no bank advance, so nothing is crystallised.
[1424] Question five, rate sum: a ninety-day export bill is presented when spot is eighty-two point six zero, eighty-two point seven zero, three-month forward premium is forty paise, and exchange margin is zero point one five per cent. Find the buying rate rounded to the nearest zero point zero zero two five. Stop the video here if you'd like to press the keys yourself.
[1459] Eighty-two point eight seven five zero. Spot buying eighty-two point six zero plus zero point four zero is eighty-three point zero zero; less zero point one five per cent gives eighty-two point eight seven five five, which rounds to the nearest zero point zero zero two five tick, eighty-two point eight seven five zero.
## Close
[1480] Now trace her bill back off the board. First node: discounting?
[1488] Sight is purchased, usance discounted, LC negotiated, at bill buying or the forward rate. Second node: interest up front?
[1502] After sight adds transit, fixed date skips it; early payment, a refund. Third node: overdue?
[1514] Usance, not paid on the due date; sight, not paid within transit and grace. Fourth node: crystallisation?
[1526] Bank's policy for the day; unpaid turns to rupees on TT selling, plus overdue interest. Fifth node: after crystallisation?
[1539] Late dollars land on TT buying, value date stops the clock; dishonour at TT selling; EDPMS open till paid. That's the whole board.
[1550] Homework. Change the TT selling rate to eighty-seven, and work out her crystallised debt and her exchange loss.
[1557] Next class, we cross the counter: an importer's bill arrives, the bank must pay out dollars, and we see which rate applies.
[1565] That's the full case, start to finish. Breathe out; you've just walked through the hardest sum in exports, and OfficerOS will have the importer's side ready next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
