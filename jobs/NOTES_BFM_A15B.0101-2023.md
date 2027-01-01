# Write the notes of one class: CAIIB Bank Financial Management · class A15b: ECGC Covers for Banks (ECIB), Claim Deadlines and EXIM Bank · 2027-01-01 20:23 IST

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
"id": "A15b", "video" and "rule" exactly as: {"video": "FA5xhJo70nA", "rule": "Rules as at 31 December 2026"}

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
[0] Your branch just sanctioned fifty lakh rupees of packing credit to our Tiruppur exporter, and today we sit on the bank's side of the desk to ask who protects the lender.
[11] First, last class's homework. A fifty thousand dollar loss under the Specific Shipment Policy. What does ECGC pay?
[25] Eighty per cent: forty thousand dollars. She bears ten thousand.
[29] One from two classes back. In factoring with recourse, who keeps the risk of a buyer not paying?
[39] The seller. The factor can come back to her.
[42] Our Tiruppur exporter again. Her bank gave her a packing credit of fifty lakh rupees to make the shirts.
[48] Last class, her ECGC policy protected her if the buyer didn't pay. Now your branch asks who covers the loan if she doesn't repay.
[57] Her policy, or nobody, leaving the bank alone? Keep your answer.
[66] ECGC came up in four of the last seven exams. EXIM Bank drew four to five questions in one June twenty twenty-six shift, and came back in December twenty twenty-six.
## Chapter 1 · ECGC's covers for banks
[77] Her policy pays when the buyer abroad fails. But who is the bank's borrower?
[85] The exporter herself. So the bank needs its own insurance, against her failing. ECGC calls it ECIB: export credit insurance for banks.
[97] Two words for that failing. Protracted default: she just doesn't repay by the due date. Insolvency: she goes bankrupt.
[105] Does the bank's cover pay when the buyer abroad fails?
[111] No. Hold this one line: her policy covers her buyer's default, ECIB covers her own default.
[119] And the word, from last class. To an exporter, ECGC sells a policy. To a bank?
[129] A cover. And the covers follow the loan. Before shipment, packing credit covers, PC. After shipment, post-shipment covers, PS.
[139] Then a choice. The bank covers all its export accounts in one go: whole turnover. Or it picks accounts one by one: individual.
[147] Whole turnover suits a big exporting bank, generally fifty accounts or more. Because it covers everything, cover is higher and premium lower.
[156] How much does a cover pay? Take a guess for the individual packing credit cover.
[165] Two-thirds. Sixty-six and two-thirds per cent.
[168] Individual post-shipment: seventy-five per cent, if she holds her own whole-turnover policy and the buyer isn't her associate. Otherwise sixty per cent, and nothing at all on an associate buyer if she has no policy.
[182] Whole-turnover covers move in a band, set by the bank's own claims record: before shipment, fifty to seventy-five per cent; after shipment, fifty to ninety-five.
[190] And for eligible small exporters' accounts, whole turnover now offers ninety per cent, so banks can lend to them cheaper.
[197] So when a question says ECIB pays, ask: which cover, which account? Two-thirds, seventy-five and ninety each belong to one.
[207] Watch how the exam frames this. It mixes sixty-six and two-thirds, seventy-five and ninety per cent across covers, or slips in an old name like export performance guarantee where today's name is surety cover.
[221] So check two things first: whether the advance is before or after shipment, and whether the cover is for one exporter or the bank's whole turnover.
[231] Premium is in paise per hundred rupees per month. Individual packing credit: twelve paise, on the highest amount outstanding that month.
[239] Quick sum on the board. Her highest packing credit this month: fifty lakh rupees. The premium at twelve paise per hundred?
[255] Twelve paise is point one two rupees. So, fifty lakh divided by a hundred, times point one two: six thousand rupees.
[263] Got six lakh? You typed twelve, not point one two. Paise first become rupees.
[269] Three more names. Surety cover, once called export performance cover, protects the bank's guarantees for exporters: bid bonds, performance bonds.
[279] Export finance cover: advances against export incentives, like duty drawback. These two pay up to seventy-five per cent.
[286] And buyer's credit cover. Here the bank lends to a buyer abroad. Same rule: the cover is against its own borrower, now the foreign buyer.
[296] Old books say export performance guarantee, export finance guarantee. Today: surety cover, EF cover. Answer with today's names; old ones only if nothing else fits.
[308] Whose default, tested. One. ECIB protects the bank against whose default?
[317] The exporter-borrower's. Two, two exporters, two numbers. Individual post-shipment cover: why seventy-five per cent for one, sixty for another?
[331] She holds her own whole-turnover policy; the other doesn't. Keep that line close: her policy covers her buyer, ECIB covers her.
## Chapter 2 · Duties and claims
[340] Now the paperwork that makes a claim stick. First: the individual packing credit cover pays what share?
[350] Two-thirds. Now, cover isn't automatic. Both sides have duties. The exporter's first.
[356] Her premium is paid in advance, on her projected exports, into a deposit. A shipment with no premium behind it is not insured.
[365] Each buyer needs a credit limit from ECGC. Commercial risk on that buyer is covered only up to that limit.
[372] Want to give a buyer more time, or switch from DP, documents against payment, to DA, documents against acceptance? Ask ECGC first. Without prior approval, that bill isn't covered.
[386] Every month, by the fifteenth, she declares her shipments, and her bills thirty days overdue.
[392] Her bank declares its advances monthly too, with premium: by the tenth for individual covers, by the end of the next month for whole turnover.
[400] Before some steps, the bank needs ECGC's approval: packing credit beyond three hundred sixty days, a compromise, restructuring, or a sale to an ARC, an Asset Reconstruction Company.
[416] Now the bank's clock. Her packing credit falls due, and she doesn't pay. When must the bank report the default?
[428] Within four months of the due date, or within one month of recalling the advance, whichever is earlier.
[434] Then it recalls the whole loan before claiming, and files its claim within six months of the Report of Default. Write one clean rule beside it: report in four months, or one month after recall, whichever is earlier; recall before claim; claim in six.
[451] Claim first, paperwork later. Is that safe?
[458] No. A late report, no recall, or a compromise without approval, and ECGC can refuse the claim. Duties come before money.
[467] The exporter's claim has its own clock. When the buyer simply doesn't pay, ECGC waits four months after the due date.
[475] If the buyer goes insolvent, it can be sooner: one month after the debt is admitted. For a war, four months after the event.
[483] Two "four months", so don't mix them. The bank must report within four months: a deadline. Her claim waits four months: a waiting period.
[493] A trap swaps these two four-month clocks. Another forgets that recovery expenses come off first, before any recovery is shared with ECGC.
[502] After paying, ECGC steps into the insured's shoes. When it asks, she assigns it her rights, bills and securities. That's subrogation, from JAIIB insurance.
[514] Now, money after a claim. On her eighty thousand dollar loss, ECGC paid seventy-two thousand.
[521] Later, twenty thousand dollars is recovered from Country Z. Whose is it?
[530] Shared, in the same ratio as the loss: ninety-ten. ECGC gets eighteen thousand. She keeps two thousand. Say it in one short line: expenses come off first, net recovery splits in the loss ratio.
[544] Your turn, the bank's side. Packing credit loss, thirty lakh rupees, under the individual cover. What does ECGC pay?
[562] Twenty lakh rupees. Thirty lakh, times two, divided by three.
[563] Did you get twenty-two and a half lakh? That's seventy-five per cent: the post-shipment figure.
[568] One more idea. Can she hand her policy to her bank, so the bank gets her claim money?
[576] Yes, but only with ECGC's prior written approval. That's assignment. It's still her policy on her buyer, not the bank's own cover.
[586] Deadlines, tested. One. The exporter's monthly declaration: by which date?
[594] The fifteenth. Two, two dates in play. Packing credit due on the first of March; the bank recalls it on the tenth of April. Report by when?
[608] By the tenth of May. One month after recall comes before four months after the due date, the first of July.
[615] Remember the short rule: report in four months, or one month after recall, whichever is earlier; recall before claim; claim in six. And recoveries are shared.
## Chapter 3 · EXIM Bank
[627] Now the bank behind our exports. First: how are recoveries after a claim shared?
[635] Expenses come off first, net recovery splits in the loss ratio. Now, insurance is one leg. Who lends for exports where ordinary banks hesitate? EXIM Bank.
[646] The Export-Import Bank of India. Set up by its own Act of nineteen eighty-one, in force from January nineteen eighty-two, with operations starting that March, head office Mumbai.
[657] Fully owned by the Government of India. Not a company, not a commercial bank: a statutory corporation.
[664] RBI regulates it as an all-India financial institution, like NABARD and SIDBI.
[669] Keep this line with you: ECGC insures under Commerce, EXIM lends under Finance. ECGC is a Government-owned company, registered with IRDAI as an insurer, under the Ministry of Commerce. EXIM Bank is a statutory corporation under the Ministry of Finance, regulated by RBI.
[687] July twenty twenty-four asked exactly this: which authority governs ECGC.
[693] And the founding-year trap. ECGC began in nineteen fifty-seven, to insure export credit. EXIM Bank came from the nineteen eighty-one Act and started work in nineteen eighty-two, to lend.
[707] So nineteen fifty-seven with export credit insurance points to ECGC, never EXIM Bank.
[714] EXIM Bank only finances exports? Look at its name again.
[722] Export and import. The Act lets it finance imports too, and makes it the principal body co-ordinating export-import finance.
[731] What does it do? Its biggest tool: lines of credit. It lends to a foreign government or bank, so buyers there can import Indian goods.
[741] Many are Government of India lines, under the Indian Development and Economic Assistance Scheme, IDEAS. At least seventy-five per cent of the value must come from India.
[751] Next, buyer's credit: a loan to one overseas buyer, so he pays our exporter in cash, with no recourse to her.
[760] Careful. This isn't the import buyer's credit from our imports class, where an Indian importer borrows abroad. Same name, opposite direction.
[770] And a second pair the examiner likes to swap: buyer's credit and supplier's credit. Always ask who gives the credit, and to whom.
[778] In buyer's credit, EXIM Bank lends to the overseas buyer, and our exporter is paid in cash. In supplier's credit, the Indian exporter, the supplier, extends the credit himself: the overseas buyer gets time to pay, and the exporter may then raise finance from his bank or EXIM Bank against that deferred receivable.
[800] So the credit goes to the overseas buyer either way. What changes is who extends it: a bank in buyer's credit, the supplier in supplier's credit.
[810] For big projects, EXIM Bank gives buyer's credit to foreign governments, backed by the National Export Insurance Account, NEIA, run by ECGC.
[823] At home, it gives exporters packing and post-shipment credit, term loans to export units, and loans to invest in joint ventures abroad.
[832] And for small firms with promise, a programme called Ubharte Sitaare: money plus handholding.
[838] Recalls from July twenty twenty-four name one more scheme: rupee loans to exporters for building up their vendors, called the Export Vendor Development Lending Programme. If that name comes up, the answer is EXIM Bank.
[852] The Act also lets it refinance banks, give guarantees, open LCs, and run research on trade. Its site adds marketing advisory services for exporters.
[863] And it keeps an Export Development Fund, for loans banks wouldn't ordinarily give, each with the Government's prior approval.
[871] Don't mix that fund with the older Export Marketing Fund, EMF, which the World Bank funded and EXIM Bank ran to help exporters open markets abroad.
[882] An exam trap: which facility can't EXIM Bank give: guarantees, or export credit insurance?
[892] Guarantees, it gives: the Act says so. Export credit insurance, it can't: that's ECGC's job.
[900] And two limits in its Act. Deposits only for twelve months or more, no savings or current accounts. And no loans against its own bonds.
[909] EXIM Bank, tested. One. Its Act is of which year?
[917] Nineteen eighty-one, in force from January eighty-two; work started that March. Two, follow the loan. Under a line of credit, whom does it lend to?
[931] The foreign side: a government or bank abroad. Our exporter simply gets paid. Back to that one line: ECGC insures under Commerce, EXIM lends under Finance.
[943] Now a case in today's style. A Pune engineering exporter, banking with South Bank, wins a forty crore rupee machinery contract from a foreign government utility, on deferred payment.
[954] First, EXIM Bank steps in with buyer's credit under NEIA, at the usual ceiling of eighty-five per cent of the contract value. Who is EXIM Bank's borrower, and how much is the loan? Your calculator, your pace; pause whenever you need to.
[980] Eighty-five per cent of forty crore: forty, times eighty-five, divided by a hundred, thirty-four crore rupees. The foreign government utility is the borrower, and our Pune exporter is paid in cash, without recourse.
[994] Second, suppose the same contract came under a Government of India line of credit, under the scheme called IDEAS. What is the least value that must be sourced from India?
[1010] At least seventy-five per cent: forty, times seventy-five, divided by a hundred, thirty crore rupees.
[1017] Third, back to South Bank before shipment. It gives the exporter an eighteen crore rupee packing credit limit under the Individual Packing Credit cover. In October, the highest amount outstanding on any day is fifteen crore. What is the bank's October premium, at twelve paise per hundred rupees?
[1047] Fifteen crore is fifteen followed by seven zeros. Divide by a hundred, times zero point one two: one lakh eighty thousand rupees. The fifteen crore highest outstanding, not the eighteen crore limit.
[1060] Fourth, the exporter defaults, and the eligible packing credit loss is twelve crore. What does ECGC pay?
[1074] Two-thirds of twelve: eight crore rupees. South Bank bears four crore.
[1079] Finally, South Bank later recovers three crore, after spending thirty lakh on recovery. How much of that goes to ECGC?
[1097] Expenses come off first: three minus zero point three, two point seven crore. Two-thirds of that, one point eight crore, goes to ECGC, and zero point nine crore stays with South Bank.
## Close
[1110] Back to the bank manager. If she doesn't repay the packing credit, who covers it?
[1119] ECGC, under the bank's own ECIB cover, not her policy. Two-thirds, with the individual packing credit cover.
[1127] Quick mix. One. A bank's guarantee for an exporter's performance bond: which ECIB cover?
[1137] Surety cover. Two. Under her policy, the buyer simply doesn't pay. When is her claim payable?
[1147] Four months after the due date. Three. Lines of credit to foreign governments: ECGC or EXIM Bank?
[1157] EXIM Bank. Before we map the whole class, a past-exam round of six, in exam-hall rhythm.
[1163] One. The World Bank-funded Export Marketing Fund, EMF: under which Indian institution did it operate?
[1174] EXIM Bank: June twenty twenty-six asked exactly this. And it is not the same as the Export Development Fund in EXIM Bank's Act.
[1183] Two, a statement check on EXIM Bank. One: it gives lines of credit to foreign governments and institutions abroad. Two: it gives marketing advisory and trade research. Three: it sells export credit insurance policies to Indian exporters. Which hold true?
[1205] One and two only. Export credit insurance belongs to ECGC.
[1209] Three, a not-true question. Which is not true? A: ECGC is under the Ministry of Commerce and registered with IRDAI. B: EXIM Bank came from a nineteen eighty-one Act and is regulated by RBI. C: EXIM Bank takes savings accounts and six-month deposits from exporters. D: ECGC began in nineteen fifty-seven, before EXIM Bank.
[1239] C. EXIM Bank takes deposits only for twelve months or more, and has no savings or current accounts.
[1246] Four, spot the parties. An Indian pump maker gives a Kenyan buyer two years to pay, on supplier's credit. To whom is the credit extended, and by whom?
[1260] To the Kenyan buyer, by the Indian supplier. In buyer's credit, a bank lends to the buyer instead. A question like this came up in December twenty twenty-five.
[1269] Five, no options. South Bank holds an Individual Post-shipment cover on an exporter who has her own whole-turnover ECGC policy, and the buyer is not an associate. After the claim, eight lakh rupees is recovered, with no expenses. Work out ECGC's share, in lakh.
[1293] Six lakh. The cover here is seventy-five per cent, so recoveries are shared the same way: eight times seventy-five, divided by a hundred, six lakh.
[1304] Six, no options. A packing credit falls due on ten June, and the bank recalls the advance on twenty August. What is the last date to file the Report of Default?
[1322] Twenty September. One month from the recall comes before four months from the due date, which is ten October.
[1329] Now read the whole board back from memory. First node: bank covers?
[1339] Her policy covers her buyer, ECIB covers her; PC and PS; whole turnover or individual; two-thirds, seventy-five, ninety. Second node: duties?
[1355] Premium in advance, credit limits, approval before extensions, monthly declarations. Third node: claims?
[1367] Report in four months, or one month after recall; recall before claim; claim in six; expenses come off first, net recovery splits in the loss ratio. Fourth node: EXIM Bank?
[1385] ECGC insures under Commerce, EXIM lends under Finance; Act of nineteen eighty-one, RBI-regulated; lines of credit, buyer's credit, Ubharte Sitaare. That's the whole board.
[1398] You can now name the bank's covers, the duties, both clocks, and what EXIM Bank does, and doesn't.
[1405] Homework. The standard policy paid ninety per cent of a forty thousand dollar loss, and later ten thousand is recovered: work out how much goes to ECGC.
[1416] Next class, money goes the other way: a mother in Coimbatore wants to send money to her son abroad, and we see how much she can send.
[1424] That's the lender's safety net, and the bank behind our exports. Sleep well; trade finance is behind you, and OfficerOS turns to remittances next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
