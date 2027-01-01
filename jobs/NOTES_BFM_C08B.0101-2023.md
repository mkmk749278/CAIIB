# Write the notes of one class: CAIIB Bank Financial Management · class C08b: FRAs and swaps · 2027-01-01 20:23 IST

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
"id": "C08b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] At South Bank in Chennai, Meera's desk holds ten-year fixed-rate home loans funded by six-month floating deposits, and the Monetary Policy Committee is hinting at more rate hikes. She wants an Interest Rate Swap to protect her margin.
[15] Should Meera pay fixed and receive floating, or receive fixed and pay floating?
[25] Hold your side in mind while we clear last class's futures sum: twenty lots sold at eighty-four eighty, settling next day at eighty-four ninety-five. Credit or debit, and how much?
[42] A debit of three thousand rupees: fifteen paise times twenty thousand dollars, because a short loses when the rate rises.
[50] And reaching back to monetary policy: after December's policy meeting, where does the repo rate stand?
[60] Six percent, up half a percent. Rising rates are exactly what worries Meera's desk tonight.
[66] A recent paper asked how derivatives hedge a bank's asset-liability mismatch, so we'll build the pay-or-receive rule alongside three worked sums.
## Chapter 1 · FRAs, Interest Rate Swaps, and FBIL
[76] Start with the Forward Rate Agreement, or FRA.
[79] An FRA is a cash-settled over-the-counter contract locking an interest rate on a notional principal for one future period.
[87] Say a bank buys a three by six FRA. That locks a three-month rate starting three months from today.
[93] For many periods in a row, say ten half-years, you use an Interest Rate Swap, or IRS.
[101] In a fifty-crore swap, do both banks wire fifty crore rupees to each other on day one?
[109] No. In an Interest Rate Swap, the notional principal is never exchanged; only the net interest difference changes hands.
[117] One naming convention to lock in: the fixed-rate payer is the swap's buyer, and the fixed-rate receiver is its seller. An FRA buyer pays fixed too.
[128] Swaps keep coming. June twenty twenty-six asked what an interest rate swap is for, and December twenty twenty-six set a five-mark case on its fixed and floating legs.
[138] Work our first sum. Bank A enters a fifty-crore rupee IRS, paying six point four zero percent fixed.
[146] For this one-hundred-eighty-two-day period, the floating benchmark resets at seven point one zero percent. Who pays whom?
[157] Floating is higher, so Bank B pays Bank A the zero point seven zero percent difference.
[163] Key fifty crore times zero point seven zero percent, times one hundred eighty-two, divided by three hundred sixty-five.
[176] Seventeen lakh forty-five thousand two hundred five rupees forty-eight paise. The commonest slip is forgetting the day count.
[183] Your turn. Forty crore notional, Bank A pays six point six zero percent fixed, floating resets at six point one zero percent, for one hundred eighty-two days. Pause the video to key it in: who pays, and how much?
[211] Fixed is higher by half a percent, so Bank A pays nine lakh ninety-seven thousand two hundred sixty rupees twenty-seven paise.
[220] Now one detail that catches people in an FRA sum: an FRA settles at the start of the forward period, not at the end.
[228] Because you receive the cash upfront, we discount the gap back to the start. A bank buys a twenty-crore three by six FRA for ninety-one days.
[237] Fixed rate is six point five zero percent; the reference rate fixes at seven point three zero percent.
[244] First, gross difference: twenty crore times zero point eight zero percent, times ninety-one, divided by three hundred sixty-five.
[252] Three lakh ninety-eight thousand nine hundred four rupees. Next, the discount factor: seven point three percent times ninety-one, divided by three hundred sixty-five, plus one, giving about one point zero one eight two.
[267] Divide the first answer by that factor.
[277] Three lakh ninety-one thousand seven hundred seventy-three rupees eighty-three paise, seller to buyer. Forgetting to discount is the classic FRA trap.
[287] Beyond plain fixed-for-floating, a basis swap exchanges one floating rate for another floating rate in the same currency.
[295] An Overnight Indexed Swap, or OIS, swaps a fixed rate against a daily compounded overnight benchmark: Overnight MIBOR, the Mumbai Interbank Outright Rate, or SORR, the Secured Overnight Rupee Rate.
[311] These benchmarks are published by FBIL, Financial Benchmarks India, authorised by RBI as a benchmark administrator.
[319] Since fourth August twenty twenty-five, Overnight MIBOR uses the first three hours of call trades and publishes at twelve forty-five in the afternoon.
[328] Two older book lines are now traps: MIBOR polled by the stock exchange around nine fifty, and the old one-hour window from nine to ten. Both are gone.
[338] And the old MIFOR, the Mumbai Interbank Forward Outright Rate, linked to LIBOR stopped after thirtieth June twenty twenty-three. Only Modified MIFOR is live today.
[349] SORR, FBIL's secured overnight rate built from repo trades, now has its own OIS too.
[357] Market-makers quoting these swaps are scheduled banks, primary dealers, upper-layer NBFCs, and five All India Financial Institutions.
[365] Market-makers need no underlying risk, so banks can warehouse swaps, meaning hold them on their own book without waiting for a matching client.
[374] One myth to clear: some classes say only banks can use MIBOR swaps, never corporates. True or false?
[386] False. Any resident, including corporates, can enter MIBOR or SORR swaps. Retail users may transact for hedging only.
[395] Non-retail firms, such as companies with at least five hundred crore net worth, face no purpose limit, with one exception: Modified MIFOR is built from the dollar overnight rate and dollar-rupee forward premium, so because it carries foreign-exchange risk, swaps on it are hedging only for everyone. Standard rupee rate swaps are reported to CCIL, the Clearing Corporation of India, within thirty minutes.
[421] Quick check on FRAs and swaps. First: why do we discount an FRA payoff?
[431] Because it settles upfront at the start of the forward period. Second: can a mid-sized manufacturer use a MIBOR OIS to hedge?
[443] Yes. Any resident, even a retail user, can hedge with a MIBOR OIS.
[449] So an FRA covers one period and is paid at the start of it, discounted. An IRS runs over many periods, net, and the principal never moves.
## Chapter 2 · The Decision Grid and Swaps in ALM
[460] Swaps now go to work in Asset Liability Management. But first, which body publishes the floating benchmarks required for Indian rupee swaps?
[473] FBIL. Now let us answer Meera's opening dilemma at South Bank.
[478] Meera has fixed home loans and floating deposits. In a short bucket, rate-sensitive liabilities exceed rate-sensitive assets, creating a negative repricing gap.
[489] When RBI raises rates, deposit costs jump while home-loan income stays flat, squeezing Net Interest Income.
[496] It is tempting to guess that when rates rise you should receive fixed to play safe. Test that.
[502] If Meera receives fixed and pays floating, she pays even more floating on top of her floating deposits. That doubles her pain.
[510] Instead, Meera must pay fixed and receive floating. The floating stream she receives covers her rising deposit cost, locking her spread.
[519] Hold this decision rule: position times rate view gives your swap side every time.
[525] If rising rates hurt you, pay fixed and receive floating, whether you hold a floating liability, a negative gap, or a fixed-rate bond book.
[534] For a fixed-rate bond book, rising yields cut bond prices, so paying fixed in a swap, or shorting an Interest Rate Future, IRF, offsets that loss.
[544] If falling rates hurt you, flip it: receive fixed and pay floating to lock yields on a floating asset, a positive gap, or a fixed liability.
[554] Match the tool to the gap: use an IRS for many repricing periods, and an FRA or IRF for one single future gap.
[563] For a foreign-currency mismatch, use a currency swap, under a Top Management policy, never exceeding the underlying value or maturity.
[572] Quick check on ALM swaps. First: a bank has floating corporate loans funded by fixed deposits, expecting rate cuts. Which side of an IRS should it take?
[587] Receive fixed and pay floating, locking the asset yield. Second: to hedge a bond book against rising yields using futures, do you buy or sell IRF?
[602] Sell, or short, the IRF, which gains as bond prices fall.
[607] Fear rising rates, pay fixed. Fear falling rates, receive fixed.
## Chapter 3 · Currency Swaps, Five Swap Types, and FX Swap Funding
[612] Currency swaps next. One question before we leave the rupee: which derivative closes a multi-period rupee repricing gap?
[624] An interest rate swap. Now a South Bank client, Marina Motors, has a five-year dollar loan and earns only rupees.
[632] They need a currency swap, an over-the-counter contract exchanging interest, principal, or both in two currencies at a pre-agreed exchange rate.
[642] Spot the contrast: an IRS never exchanges principal, whereas a full currency swap usually does, at the start and at maturity.
[651] Notice RBI's wording: interest, principal, or both. That creates three currency-swap types, each removing a different risk.
[660] One: Principal-Only Swap, or POS. Only final principal is swapped, removing principal currency risk while leaving coupon risk open.
[670] Two: Coupon-Only Swap, or COS. Only periodic interest is swapped, removing interest and coupon currency risk while leaving principal risk open.
[680] Three: Principal plus Interest, the full cross-currency swap, removing both currency and interest-rate risk.
[688] Two guardrails: retail firms need a natural hedge to swap a rupee loan into foreign currency, and banks cannot swap their Tier One or Tier Two rupee bonds into floating foreign currency.
[700] Note the five swap types in finance: Interest Rate, Currency, Basis, Zero-Coupon with one fixed lump sum at maturity, and Equity swaps.
[711] December twenty twenty-six asked about the first and second legs of a forex swap. The first leg, the near one, settles now; the second, the far one, reverses it on a fixed future date.
[724] Name the swap by what happens to the dollar first. In the example coming right up, Meera does a sell-buy swap: sell dollars now for rupees, buy them back later. A bank with spare rupees would do the opposite, a buy-sell swap.
[739] Third sum: raising short-term rupees with an FX swap, which exchanges principal only by selling dollars today and buying them back forward.
[748] Meera's desk has one million dollars borrowed abroad at four point five zero percent, and needs rupees for ninety days.
[756] She sells the dollars spot at eighty-five, raising eight crore fifty lakh rupees, and buys dollars back at eighty-five forty-five.
[764] At day ninety she owes the lender principal plus interest: one million, times four point five zero per cent, times ninety over three sixty-five.
[774] That interest comes to eleven thousand ninety-six dollars, so she buys one million eleven thousand ninety-six dollars forward at eighty-five point four five. Pause if you want to key that in, or follow the rupee outflow.
[798] That outflow is about eight crore sixty-three lakh ninety-eight thousand rupees. Subtract the eight crore fifty lakh raised: the rupee cost is about thirteen lakh ninety-eight thousand rupees.
[809] Farhan in Mid-Office annualises it: divide by eight crore fifty lakh, times three sixty-five, divided by ninety, times a hundred.
[826] About six point six seven percent a year.
[829] Quick check: four point five zero dollar cost plus two point one five annualised premium equals roughly six point six five.
[837] Quick check on currency swaps. First: which currency swap hedges only the final principal repayment of a foreign-currency loan?
[849] A Principal-Only Swap. Second: does a ninety-day dollar-rupee FX swap exchange interim interest coupons?
[861] No, an FX swap exchanges principal only on its near and far legs.
[867] Pick POS, COS, or a full cross-currency swap depending on whether principal, coupons, or both are exposed.
[875] Now a full swap case, like the five-mark one in December twenty twenty-six. Coastal Bank has one hundred fifty crore rupees of five-year fixed loans earning nine point two zero percent, funded by six-month deposits moving with a floating benchmark.
[891] Rates are expected to rise. It enters a one-hundred-fifty-crore swap at seven point one zero percent fixed against that benchmark, on an Actual over three sixty-five basis.
[903] Step one: which side of the swap does Coastal Bank take?
[910] It pays fixed and receives floating. Its gap is negative, so rising rates hurt, and the floating it receives covers its deposit cost.
[920] Step two: after one hundred eighty days, the benchmark fixes at seven point six zero percent. That is fifty basis points on one hundred fifty crore, for one hundred eighty days over three sixty-five. Who pays whom, and how much?
[943] The other side pays Coastal Bank thirty-six lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise.
[950] Step three: what net spread has Coastal Bank locked in, and does the one hundred fifty crore principal ever change hands?
[964] Two point one zero percent, nine point two zero minus seven point one zero. And no: only the net interest moves, never the notional.
## Chapter 4 · Mixed Case Check
[973] Before the closing five questions, two quick one-line calls from Meera's desk.
[978] Call one: a bank borrows for six months starting three months from now and fears a hike. Which tool, and which side?
[991] A three by nine FRA, bought: the buyer pays the fixed rate, so it gains if rates rise.
[998] Call two: a company with six hundred crore net worth wants a Modified MIFOR swap for trading, not hedging. Allowed?
[1010] No. It is non-retail, so MIBOR swaps are open for any purpose, but Modified MIFOR is hedging only for everyone.
[1018] Five exam-style questions to close. Question one, three statements. One: in a rupee swap, the notional is exchanged at maturity. Two: an OIS settles against a daily compounded overnight rate. Three: any resident company may use a MIBOR OIS to hedge. Which are correct?
[1045] Two and three. The notional never moves.
[1049] Question two, no options, using the same swap-points idea: a bank has spare rupees for fifteen days and can lend them at five percent. Instead it buys dollars spot at eighty, invests abroad at two point eight zero percent, and sells fifteen days forward at eighty point one two. What is its net annual gain, to two decimals?
[1080] One point four five percent. Twelve paise over eighty, times three sixty-five over fifteen, times one hundred, is three point six five percent. Add two point eight zero, subtract five. A sum just like this came in July twenty twenty-four.
[1096] Question three: in a ninety-day sell-buy dollar-rupee swap, what happens on each leg?
[1107] The first leg sells dollars now for rupees; the second buys the dollars back on day ninety.
[1114] Question four, no options: Bank X is the swap seller at six point eight zero percent fixed on twenty-five crore rupees, for one hundred eighty-two days. Floating resets at seven point two zero percent. Who pays, and how much?
[1143] Bank X pays four lakh, ninety-eight thousand, six hundred thirty rupees and fourteen paise. The seller receives fixed and pays floating, and floating is forty basis points higher.
[1155] Question five: spot the false statement among these three. One: RBI bars banks from swapping Tier Two rupee bonds into floating foreign-currency liabilities. Two: standard rupee rate swaps are reported to CCIL within thirty minutes. Three: a retail firm may swap a rupee loan into foreign currency without a natural hedge. Which one is false?
[1185] The last. A retail firm needs a natural hedge for that, dollar income for example.
## Close
[1190] Four parts today. How many can you name before I do?
[1199] One: FRA, one discounted period. Two: IRS, many net periods with no principal exchange, plus basis swaps and OIS.
[1213] Three: swaps in ALM using the pay-or-receive grid. Four: currency swaps in three kinds, plus FX swap funding.
[1225] You can now price swaps, FRAs, and FX swap funding, and pick the right side of a swap.
[1232] One practice sum before next time: a bank buys a ten-crore six by nine FRA for ninety-two days at six point two zero percent.
[1240] The reference rate fixes at five point eight zero percent. Work out who pays whom, and how much, and bring that figure next time.
[1249] Next class looks at how you lock protection when rates move against you while keeping the freedom to walk away when they move your way.
[1257] If you can say who pays fixed and why, this class has done its work. Next time, we buy the right to say no.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
