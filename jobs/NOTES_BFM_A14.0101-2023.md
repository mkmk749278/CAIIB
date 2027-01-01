# Write the notes of one class: CAIIB Bank Financial Management · class A14: Factoring vs Forfaiting, Gold Card, EEFC and Diamond Dollar Accounts · 2027-01-01 20:23 IST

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
"id": "A14", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Two exporters walk into your branch on the same morning, both wanting their money today without carrying the buyer's risk. Today we see how they sell what they're owed.
[10] First, last class's homework. Bill selling eighty-six point two, fifty thousand dollars, thirty days at ten point nine five. The total?
[26] Forty-three lakh ten thousand, plus thirty-eight thousand seven hundred ninety. Forty-three lakh forty-eight thousand seven hundred ninety rupees.
[35] Put both exporters on the board. First, our Tiruppur exporter sells shirts every month to about twenty buyers in Europe, on ninety days.
[44] And a machine maker in Coimbatore sells one machine to Nairobi: two million dollars, paid over five years.
[51] Both want cash today, and neither wants the buyer's risk. Can they sell what they're owed?
[59] Yes. Selling receivables, the money owed to you: for many small ones, factoring. For one big deferred deal, forfaiting.
[68] Remember our export bill discounting class? The bank discounted her bill; if the buyer didn't pay, it came back to her. That's recourse.
[77] Here's your call: is forfaiting with recourse, like that bank discount, or without recourse? We'll check when we reach Coimbatore.
[89] Factoring, status holders and the Diamond Dollar Account: all asked in recent papers.
## Chapter 1 · Factoring
[94] Factoring means buying someone's receivables, the money her buyers owe her. She signs that right over to the factor. That's assignment.
[103] Three parties. The seller who's owed, the assignor. The buyer who owes, the debtor. And the factor.
[110] What does a factor do? Four things.
[115] Pays part of the invoice now. Keeps her sales ledger, the record of who owes what.
[120] Collects from the buyers. And, without recourse, protects her from bad debts.
[125] With recourse, if a buyer doesn't pay, the factor comes back to the seller. Without recourse, it can't.
[132] Banks may also offer limited recourse. And the bank books its exposure on whoever carries the risk. Hold this one line: recourse follows the risk: with recourse on seller, without on buyer.
[144] Who may factor? Banks, without registering under the Factoring Regulation Act. And NBFC factors, non-banking financial company factors, registered with RBI.
[155] An NBFC factor must earn at least half its income from factoring, and keep at least half its assets in it.
[162] Quick check: is factoring only for exporters?
[168] No. Domestic factoring is common: one Indian firm selling to another. Export factoring is one kind.
[175] For exports, two factors usually work together: the export factor here, and an import factor in the buyer's country.
[183] The invoice tells the buyer: pay the import factor. Under the twenty twenty-six rules, each bank's own policy covers export and import factoring.
[194] Now a sum on the board. This month she assigns sixty thousand dollars of invoices. The factor advances eighty per cent at once. How much?
[207] Forty-eight thousand. Now her costs. Fee: half a per cent of the invoices. Interest: seven per cent a year on the advance, for ninety days.
[217] Note: three sixty. Dollar interest counts a year as three hundred sixty days; rupees, as in our last two classes, three sixty-five.
[227] When the buyers pay, the factor keeps its advance, fee and interest. Pause if you need a moment on your calculator: what does she get then?
[248] Fee, three hundred. Interest, eight hundred forty: on the advance, forty-eight thousand, not on sixty. She gets ten thousand eight hundred sixty more.
[258] One Indian answer for small sellers: TReDS, the Trade Receivables Discounting System.
[265] The seller must be an MSME. Financiers bid, the seller picks the best bid, and it's without recourse to the seller.
[273] And the idea goes back to RBI's study group of nineteen eighty-eight, under C. S. Kalyanasundaram.
[280] That name came up in December twenty twenty-three as a direct one-liner, planted among other RBI committees. Factoring in India: Kalyanasundaram.
[290] Who carries what, tested. One. Without recourse, on whom does the bank book its exposure?
[300] The debtor, the buyer. Two, a licensing question. Must a bank register under the Factoring Act to factor?
[310] No; banks are exempt. Hold that line again: recourse follows the risk: with recourse on seller, without on buyer.
## Chapter 2 · Forfaiting
[318] Now the other tool. First: on TReDS, who must the seller be?
[327] An MSME. Now Coimbatore. Two million dollars in ten promissory notes, the buyer's written promises to pay: two hundred thousand each, every six months.
[338] Each note carries an aval: the Nairobi buyer's bank signs on the note itself, guaranteeing payment.
[345] A forfaiter buys the notes and pays now. If Nairobi never pays, can the forfaiter come back to Coimbatore?
[354] No. Remember my question at the start? Forfaiting is without recourse. The name is French, à forfait: an outright deal, no claim back.
[364] So the risks leave the exporter: the buyer, the buyer's country, the interest rate, and the currency.
[371] Usually: one big deal, about six months to five years or more, up to the full value, at a fixed rate.
[378] First note, for two hundred thousand dollars, due in one hundred eighty days. Discount six point four per cent a year, three-sixty-day year. Pause if you want a moment on your calculator: what does Coimbatore receive?
[404] Discount, six thousand four hundred. It receives a hundred ninety-three thousand six hundred dollars, today, with no risk left.
[413] Your turn. The second note, due in three hundred sixty days, same rate. Think it through; the pause button is yours.
[431] Twelve thousand eight hundred off. A hundred eighty-seven thousand two hundred dollars.
[436] Got a hundred eighty-seven thousand three hundred seventy-five? You divided by three sixty-five. Dollars use three sixty.
[443] Three charges. A commitment fee, from the promise until the notes are bought. The discount. And documentation.
[451] The deal falls through. Does Coimbatore get its commitment fee back?
[458] Usually not. The forfaiter kept money ready for it, and keeping money ready isn't free.
[464] Who forfaits in India? EXIM Bank and authorised dealer banks. The ICC's Uniform Rules for Forfaiting, URF eight hundred, apply only if the contract says so.
[475] Now the full comparison. Fill it in your head first.
[484] Factoring: many invoices, short term, with or without recourse, part paid now, services included.
[490] Forfaiting: one deal, medium term, always without recourse, up to the full value, a negotiable instrument with an aval.
[499] Factoring versus forfaiting. One. Forfaiting: with or without recourse?
[508] Without. Two, the service side. Which one gives sales-ledger management?
[516] Factoring. Write one clean rule beside it: many small is factoring, one big avalised deal is forfaiting.
## Chapter 3 · What exporters get: Gold Card, status, accounts
[524] Last, the exporter's privileges. First: the fee charged from the forfaiter's promise till the purchase?
[533] The commitment fee. Now, what does a bank give its best exporters? RBI's Gold Card scheme.
[540] Who gets one? Creditworthy exporters with a good track record, small ones included, on the bank's own criteria.
[547] Two are kept out. First, exporters on ECGC's Specific Approval List. ECGC insures export credit; this list holds exporters it covers only case by case.
[559] Second, those with overdue bills above ten per cent of last year's turnover.
[563] The limits: in principle for three years, renewed automatically. Plus a standby. How much?
[573] Not less than twenty per cent of the assessed limit, for sudden orders. Say it in one short line: Gold Card means three years, twenty per cent standby, and a clean record with ECGC and on overdues.
[586] Speed: twenty-five days for a fresh application, fifteen for renewal, seven for an ad hoc limit.
[594] And: preference for PCFC, foreign currency packing credit. Collateral, and ECGC's cover for the bank, may be waived.
[603] And the rate is no higher than the bank's normal export-credit rate.
[611] Now, status holders. The government, through DGFT, the Directorate General of Foreign Trade, recognises top exporters by their export performance.
[622] Five ranks, in million dollars: three, fifteen, fifty, two hundred, eight hundred. One Star Export House to Five Star.
[631] Their privileges include clearances on self-declaration, and no bank guarantees under trade-policy schemes.
[638] They may send documents straight to the buyer, but the money still comes through a bank.
[643] And they may export goods free, to promote sales: up to one crore rupees or two per cent of average exports, whichever is lower.
[651] Micro and small firms' exports count double, but only towards the One Star rank.
[656] In December twenty twenty-four, papers asked whether a status holder can write off ten per cent of its bills itself. Is that still the rule today?
[669] That was the old rule: ten per cent of the previous calendar year's realisations for status holders, five per cent for others.
[677] They were superseded on the first of October twenty twenty-six. Today, the bank may allow a reduction for good reasons, under its policy; the old percentages now appear only as wrong statements.
[689] And where the shipping bill is up to ten lakh rupees, the exporter's own declaration is enough, even if nothing came.
[699] Now, the Hamburg buyer pays. Must our exporter convert every dollar to rupees at once?
[708] No. She may keep it in an EEFC account, the Exchange Earners' Foreign Currency account.
[714] Any person resident in India, an individual, a firm or a company, can open one with an authorised dealer here, and credit up to one hundred per cent of eligible foreign-exchange earnings.
[728] Export proceeds, export advances, professional earnings: yes. Foreign loans or investments, and ECGC claims paid in rupees: no.
[738] Does an EEFC account earn interest, like a savings account?
[745] No. It pays no interest. And no loans against the balance. Rupees taken out can't be put back. Keep this line with you: EEFC parks dollars, pays no interest, backs no loan.
[759] And a month's credits must be converted to rupees by the last day of the next month, after approved uses and forward commitments. It is a parking place for trade money, not a permanent dollar store.
[772] She may also keep an account abroad for export money. Use it for imports, or bring it home by the end of next month.
[780] Three months, if that bank is in an International Financial Services Centre, IFSC, like GIFT City.
[786] Diamond traders have their own: the Diamond Dollar Account, for firms dealing in rough, cut or polished diamonds, or diamond and gold jewellery.
[796] To qualify: a three-year track record, and an average annual turnover of at least three crore rupees over the preceding three licensing years.
[805] Notice the word average: one slow year is fine if the three-year average reaches three crore. And the date trap: older books say a two-year track record; the foreign-exchange rules made it three years in April twenty twenty-five. Answer three; if the options offer only two, that question was set on the old rule, so pick two.
[826] A firm can hold up to five Diamond Dollar Accounts in all. Each is a US dollar current account: no interest, and the bank keeps CRR and SLR on it.
[837] A Diamond Dollar Account holder cannot maintain other foreign currency accounts, except an EEFC account.
[844] Diamond Dollar Account questions came up in June twenty twenty-five, and many times in December twenty twenty-six.
[850] Older books list more: commission to a foreign agent who found the buyer, a cap on reducing invoices, and conditions for refunds.
[863] Since October twenty twenty-six those fixed conditions are gone. The bank's own policy decides, within the new regulations.
[871] In the exam, answer by today's rule. If the options offer only the old figure, the question follows the old rule: pick it.
[879] Privileges, tested. One. The Gold Card standby limit?
[887] Not less than twenty per cent. Two, a near miss. A jeweller: three years' record, but two and a half crore turnover. Does she qualify for a Diamond Dollar Account?
[902] No; turnover must be at least three crore. Who gives what: Gold Card, the bank; status, DGFT.
[911] Now a branch case in today's style. You are at South Bank's Surat forex desk. Surat Star Gems, a four-year-old diamond exporter, wants to open two new Diamond Dollar Accounts with your bank, one of them as an interest-bearing dollar deposit, and also wants to park a four hundred thousand dollar export receipt in an EEFC account.
[933] They already hold four Diamond Dollar Accounts with another bank. Their export turnover for the last three licensing years was two point four crore, three point one crore, and three point eight crore rupees.
[945] Step one: do they pass the turnover test? Work it on your own first; the pause button is yours.
[961] Two point four, plus three point one, plus three point eight: nine point three. Divided by three: three point one crore. Above three crore, and four years clears the track record. They qualify.
[974] Step two: they already hold four Diamond Dollar Accounts elsewhere and want two more. How many can your branch actually open?
[986] Only one. Five is the limit in all, wherever the accounts are held.
[991] Step three: can your branch accept their request to keep that new Diamond Dollar Account as an interest-bearing deposit?
[1002] No. It can only be a dollar current account with no interest, and your branch keeps CRR and SLR on the balance.
[1010] Step four: on the four hundred thousand dollar export receipt, how much can go into their EEFC account, and can your branch sanction a rupee overdraft against that balance?
[1025] All four hundred thousand, one hundred per cent, with unused credits converted by the end of the next month. And no overdraft: no fund-based or non-fund-based credit against EEFC balances.
## Close
[1037] Quick mix. One. A machine sold on five-year avalised notes, no recourse wanted. Which product?
[1047] Forfaiting. Two. Twenty buyers, ninety days, someone to chase them. Which product?
[1056] Factoring. Three. An exporter on ECGC's Specific Approval List. Gold Card?
[1065] No.
[1065] Before the closing map, five past-exam questions, fresh numbers, mixed formats.
[1071] One, direct fact. Which RBI study group of nineteen eighty-eight recommended introducing factoring services in India?
[1083] The C. S. Kalyanasundaram study group.
[1085] Two, no options. An exporter's foreign currency account is with a bank in GIFT City, an IFSC. Unused export money must be used or brought home within how long?
[1101] Three months. With a bank elsewhere abroad, by the end of the next month.
[1106] Three, statement check. Consider three statements on an EEFC account. Statement one: resident individuals, firms, and companies may open one. Statement two: up to one hundred per cent of eligible foreign-exchange earnings can be credited. Statement three: the bank pays savings interest on the balance. Which statements are correct?
[1134] One and two only. An EEFC account is strictly non-interest-bearing.
[1140] Four, spot the exception. Which is not true of a Diamond Dollar Account: it is held in US dollars only; it can be opened in any foreign currency the firm earns; it pays no interest; or the bank keeps CRR and SLR on it?
[1162] Any foreign currency: not true. It is US dollars only.
[1167] Five, old rule versus new rule. Under the October twenty twenty-six export regulations, up to what amount per shipping bill can an exporter settle non-realisation on self-declaration alone, and what was the older self write-off percentage for status holders?
[1189] Ten lakh rupees per shipping bill today. The old rule: ten per cent of the previous calendar year's realisations for status holders, five for others.
[1199] Now read the toolkit back off the board. First node: factoring?
[1206] Assignor, debtor, factor; recourse follows the risk, with recourse on seller, without on buyer; banks and NBFC factors; TReDS for small sellers. Second node: forfaiting?
[1224] Many small is factoring, one big avalised deal is forfaiting; without recourse, commitment fee and discount. Third node: Gold Card?
[1238] Gold Card means three years, twenty per cent standby, clean list: not on ECGC's Specific Approval List, overdues not above ten per cent. Fourth node: status holders?
[1254] DGFT, five stars, three to eight hundred million. Fifth node: accounts?
[1263] EEFC parks dollars, pays no interest, backs no loan; Diamond Dollar Account for diamonds. That's the whole board.
[1271] Homework. A third note for two hundred thousand dollars, due in five hundred forty days, at six point four per cent: work out what Coimbatore receives.
[1281] Next class: no one bought the bill, and the buyer's country shuts its doors. Who pays then? ECGC.
[1288] That's the exporter's toolkit, complete. Look after yourselves; next time on OfficerOS, export risk and ECGC.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
