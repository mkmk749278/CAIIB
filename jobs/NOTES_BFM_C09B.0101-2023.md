# Write the notes of one class: CAIIB Bank Financial Management · class C09b: RBI’s derivative rules · 2027-01-01 20:23 IST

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
"id": "C09b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] One November morning at South Bank's dealing desk in Chennai, exporter Mr. Thomas cancels his dollar-rupee forward after the rupee moves his way, and immediately asks Imran to book a fresh forward at the better rate.
[14] Can South Bank rebook that cancelled forward under RBI's October twenty twenty-six rule?
[24] Keep your answer in mind for our final part. First, last class's protective put sum: Mr. Iqbal bought one hundred shares at five hundred, bought puts at five hundred for twelve, and the shares ended at four hundred fifty. What was his net result?
[44] A net loss of one thousand two hundred rupees: the shares lose five thousand, the put pays five thousand back, and the premium costs twelve hundred.
[57] And from the futures class: when is a resident company a non-retail user, and how much may it hedge without showing underlying papers?
[71] Five hundred crore net worth, or one thousand crore turnover. And five million dollars without proof, with a separate limit on the exchanges.
[83] In one recent full paper, treasury carried twenty-seven of one hundred questions, and one of them was simply when currency futures began.
[91] And RBI rewrote several of these rules in late twenty twenty-six, the last one in December. Each change gives a clean exam answer.
## Opening Branch Moment (~0.7 min)
## Chapter 1 · Who May Deal and User Protection (~2.9 min)
[101] Part one: who may deal in derivatives in India.
[105] Under Section forty-five V of the RBI Act, an OTC derivative is legally valid only if at least one party is an RBI-regulated entity or authorised central counterparty.
[117] You met the two camps in the futures class: market-makers quote prices and need no underlying; everyone else is a user.
[125] Credit derivatives have four groups of market-makers: scheduled commercial banks, leaving out small finance, payments, local area, and regional rural banks; standalone primary dealers; upper and middle layer NBFCs, the larger RBI-categorised non-bank lenders, including housing finance companies; and five All India Financial Institutions, EXIM Bank, NABARD, NHB, SIDBI, and NaBFID. Regulators like RBI or SEBI never make markets.
[156] December twenty twenty-three asked repeatedly who can be a market-maker in credit derivatives: the answer wanted was NABARD. A commercial bank qualifies too; a regulator never does.
[168] Every user then goes into one of two buckets, retail or non-retail, using the thresholds you just recalled.
[175] Quick check: can a non-retail company choose to be treated as retail?
[184] Yes, freely. A retail user moves up only on request, and only if the bank is satisfied with its risk management.
[193] Before any deal, a retail user must be told the mid-market mark, the fair middle price, and it goes on the confirmation.
[201] Non-retail users may also write covered options, meaning sell options backed by an underlying asset, and take customised structured products; leveraged ones, as you saw last class, are barred for all.
[215] Insurers, mutual funds, pension funds, and Alternative Investment Funds, or AIFs, deal only as far as their own sectoral regulators allow.
[225] Credit default swaps on corporate bonds are allowed too, but never for individuals, and never on a related company.
[233] Part two: protection. Every market-maker needs a Board-approved derivative policy, and a front office kept apart from the back office.
[242] Before a deal, the bank checks suitability, does the product fit the goal, and appropriateness, can this user understand and bear it.
[251] Do suitability and appropriateness checks apply to every forex forward?
[260] They don't. Plain-vanilla forex forwards and European forex options up to thirteen months are exempt.
[267] If a product is unsuitable yet the user insists, the bank must document it and escalate approval on both sides.
[275] Quick check on users and protection.
[277] First: four hundred crore net worth and nine hundred crore turnover. Retail or non-retail?
[287] Retail. It misses both tests, five hundred crore net worth and one thousand crore turnover.
[294] Second: a retail exporter books a six-month plain-vanilla dollar-rupee forward. Is the suitability check mandatory?
[305] No. Plain-vanilla forex forwards up to thirteen months are exempt.
[310] So classify the user, check that the product suits a retail user, and remember the thirteen-month exemption for plain-vanilla forex forwards and European options.
## Chapter 2 · Documents, Market Bodies, and Milestones (~2.6 min)
[320] The papers and the market bodies are next. First, though: can an individual take a credit default swap?
[330] No. Market-makers cannot offer credit default swaps, or total return swaps that pass on a bond's full return and price risk, to individuals.
[340] Part three: legal documents. To control legal risk, RBI expects standard contracts, such as the Master Agreement of ISDA, the International Swaps and Derivatives Association.
[352] The ISDA chain has three layers: the printed Master Agreement, the negotiated Schedule, and each trade's Confirmation.
[359] When the Schedule and the Confirmation clash on a specific trade, which one wins?
[368] Under Section one-b of the ISDA agreement, the Schedule beats the printed Master Agreement, and the Confirmation beats both for its own trade.
[378] Picture a lease: standard printed form, custom schedule, and a signed memo for one room's rent.
[384] That analogy stops at one trade: a Confirmation overrides the Schedule only for that specific transaction.
[392] Part four: three market bodies, FEDAI, FIMMDA, and FBIL.
[399] FEDAI, the Foreign Exchange Dealers' Association of India, set up in nineteen fifty-eight, is the self-regulatory body of India's forex market and its authorised dealers.
[410] FIMMDA, the Fixed Income Money Market and Derivatives Association of India, for bonds, money markets, and derivatives, came forty years later, in nineteen ninety-eight, never fifty-eight.
[422] A favourite trap swaps the years: FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight.
[431] FIMMDA sets market conventions for bonds and rupee derivatives, and accredits brokers in those markets.
[437] FBIL, Financial Benchmarks India Private Limited, was set up in December twenty fourteen by FIMMDA, FEDAI, and the Indian Banks' Association to run benchmarks independently.
[451] RBI regulates FBIL, and its six significant benchmarks include Overnight MIBOR, Modified MIFOR, and the dollar-rupee reference rate.
[460] Two milestones from the futures class: currency futures began on NSE on twenty-ninth August two thousand eight.
[468] Rate futures first arrived in two thousand three and came back in two thousand nine. And before all this, only forwards existed, until nineteen ninety-eight.
[478] Then came rate swaps in ninety-nine, currency options in two thousand three, and rate options in twenty seventeen.
[485] Quick check on documents and bodies.
[488] First: a swap Confirmation clashes with the ISDA Schedule. Which one governs that swap?
[498] The Confirmation. Under section one-b, it wins for its own trade.
[503] Second: which body dates from nineteen fifty-eight, and which publishes the dollar-rupee reference rate?
[513] FEDAI dates from nineteen fifty-eight, and FBIL publishes the reference rate.
[519] The Confirmation wins its trade, FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight, and FBIL runs the benchmarks.
## Chapter 3 · The 2025–2026 RBI Changes and FERR (~4.5 min)
[528] Now the twenty twenty-six rule changes. And which three bodies set up FBIL?
[538] FIMMDA, FEDAI, and the Indian Banks' Association. Now back to Mr. Thomas at Imran's desk.
[545] He cancelled that forward in November, and now he wants to rebook at a better rate.
[550] On tenth October twenty twenty-six, RBI barred banks from letting users rebook any cancelled rupee forex derivative, deliverable or non-deliverable.
[560] So Imran has to say no. What's still allowed is rolling a contract over on maturity.
[567] The same circular set the no-proof limit at five million dollars, not a hundred million, and added an undertaking against double hedging.
[575] Rupee non-deliverable derivative contracts, or NDDCs, which settle in dollars rather than exchanging rupees, run only through banks' units in the International Financial Services Centre, the IFSC, or standalone primary dealers.
[591] And since twelve October twenty twenty-six, non-residents may use them only for hedging.
[597] Since twenty April twenty twenty-six, banks can't do rupee forex derivatives with their own related parties.
[604] Two exceptions: cancelling or rolling over existing deals, and back-to-back deals for unrelated non-resident users.
[613] For reporting, a twenty-character Legal Entity Identifier, or LEI, is already compulsory for every non-individual's OTC deal.
[623] Banks also report these OTC deals to CCIL's trade repository, with rupee rate swaps reported within thirty minutes.
[631] The Unique Transaction Identifier, or UTI, up to fifty-two characters, is issued and takes effect on first January twenty twenty-seven.
[640] Two more changes: on nineteenth October twenty twenty-six, RBI deleted the gross PV zero one cap of zero point two five percent of net worth, which used to limit a bank's total rate-sensitivity risk on swaps.
[654] And since twenty-second September twenty twenty-six, novation, handing a deal to a new counterparty, runs market-maker to market-maker only, never between two users.
[665] It needs the remaining party's consent, the mark-to-market paid upfront, a three-way agreement, and a report to the trade repository.
[675] Now the big numerical of late twenty twenty-six: the Foreign Exchange Risk Reserve, or FERR.
[683] Since tenth October twenty twenty-six, banks keep twenty percent of the rupee notional in zero-interest cash with RBI on certain user hedges.
[693] It applies when a user buys foreign currency against rupees to hedge a current-account payment, such as an import.
[700] October's rule also had a size test: only deals above two million dollars. For deals after the third of December, that line is gone.
[710] Now the reserve applies whatever the size, except on deals with micro and small enterprises.
[717] Banks also keep it on hedges of their own balance sheet where they buy foreign currency, but not on trading positions.
[723] FERR earns no interest, sits on top of CRR, does not count as high-quality liquid assets, and is reported daily.
[733] It sits in the bank's current account with RBI from the next working day until a day after the contract ends, reported to RBI by five in the evening.
[743] A user's hedges on the capital account stay outside it, and so do the outflows that come from them, such as interest on a foreign loan or a dividend.
[752] And an exporter selling dollars is outside it altogether: the user has to be buying foreign currency.
[758] Let's work one. Ms. Kavitha, a large importer, buys three million dollars forward at eighty-six for machinery, in mid-December.
[767] She's buying dollars for a current-account import, and she isn't a small enterprise, so the reserve applies.
[774] Notional first: three million times eighty-six is twenty-five crore eighty lakh rupees.
[780] Then times twenty percent: five crore sixteen lakh rupees, held in cash with RBI.
[786] Commonest slip: still using October's two-million-dollar line. For deals after the third of December, every size counts, on the full notional.
[796] Check it another way: twenty percent of three million is six lakh dollars; times eighty-six, again five crore sixteen lakh.
[804] Your turn: an importer buys four million dollars at eighty-five fifty for a current-account import. What is the FERR reserve?
[825] Thirty-four crore twenty lakh notional, so the reserve is six crore eighty-four lakh rupees.
[831] Now one trade blotter, a desk's daily deal log, in today's exam style: sort first, then calculate. On fifteen December twenty twenty-six, South Bank's forex desk books four dollar forwards, all at eighty-six fifty.
[846] Deal A: a large manufacturer, not a small enterprise, buys one point eight million dollars for raw-material imports. Deal B: a registered micro and small enterprise buys two point four million for a machine import.
[860] Deal C: a software exporter sells three point five million against its receipts. Deal D: South Bank itself buys one point two million to hedge its own foreign-currency borrowing.
[873] Step one: between the large importer, the micro and small enterprise, the exporter, and the bank's own borrowing hedge, which deals carry FERR, and on how many dollars in total?
[897] A and D, three million dollars. A is a buyer of dollars, booked after the third of December, so any size counts. B is a small enterprise, exempt. C sells dollars, outside it. D is the bank's own balance-sheet hedge, which carries it. The capital-account exclusion is for users, not for the bank's own hedges.
[919] Step two: what is the rupee FERR reserve?
[933] Three million times eighty-six fifty is twenty-five crore ninety-five lakh rupees. Twenty percent of that is five crore nineteen lakh rupees, kept from the next working day.
[944] Quick check on the twenty twenty-six rules.
[946] First: what is RBI's cap today on gross PV zero one in rupee swaps?
[956] None. RBI deleted it on nineteenth October twenty twenty-six.
[961] Second: can two group companies novate a swap directly between themselves?
[969] No. Novation moves a deal from one market-maker to another, never from user to user.
[976] So twenty twenty-six changed four things: no rebooking, five million dollars without proof, twenty percent FERR on import-side hedges of any size except MSEs, and no PV zero one cap.
## Close
[989] Five exam-style questions to close Module C. Question one: among RBI, SEBI, the insurance regulator, and NABARD, who may be a market-maker in credit derivatives?
[1005] NABARD. Regulators do not make markets.
[1009] Question two, two statements. One: a non-retail user may choose to be treated as retail. Two: a nine-month plain-vanilla dollar forward needs a full suitability check. Which is correct?
[1027] Only one. Plain-vanilla forwards and European options up to thirteen months are exempt from that check.
[1034] Question three: all of these are outside FERR except one. An exporter selling dollars forward, a hedge of interest on a foreign loan, a micro and small enterprise's import, or a large company buying one million dollars for an import on twentieth December. Which one carries FERR?
[1059] The large company's import hedge. After the third of December, every size counts.
[1064] Question four, no options: on eighteenth December, a large importer buys two point two million dollars forward at eighty-five. What is the FERR reserve, in crore?
[1088] Three point seven four crore rupees. Two point two million times eighty-five is eighteen crore seventy lakh, and twenty percent of that is three crore seventy-four lakh.
[1100] Question five, three statements. One: under the ISDA master agreement, the Schedule overrides a trade's Confirmation. Two: FIMMDA was set up in nineteen fifty-eight. Three: FBIL publishes the dollar-rupee reference rate. Which is correct?
[1125] Only three. The Confirmation wins for its own trade, and nineteen fifty-eight is FEDAI.
[1132] Two last parts, and Module C is taught. What did we cover on benchmarks and bodies, and on twenty twenty-six?
[1145] First, derivative rules: user classes, the thirteen-month exemption, ISDA precedence, and FEDAI, FIMMDA, and FBIL.
[1156] Second, the twenty twenty-six changes: no rebooking, five million dollars, FERR, related parties, novation, LEI and UTI, and no PV zero one cap.
[1168] You're now up to date on India's derivative market bodies and RBI's rules as of thirty-first December twenty twenty-six.
[1176] One practice sum before the next module: a large importer buys one point five million dollars at eighty-seven in late December. Work out whether FERR applies and how much.
[1193] Next class, we don't start anything new. We go through the whole of Module C in one sitting.
[1199] That was the last new class of treasury. Take a proper break. That FERR sum gets its answer when Module D opens.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
