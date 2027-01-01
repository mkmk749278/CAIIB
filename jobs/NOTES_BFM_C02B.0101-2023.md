# Write the notes of one class: CAIIB Bank Financial Management · class C02b: LAF Corridor, SDF, MSF, VRR Auctions, SOFR and MIBOR with Sums · 2027-01-01 20:23 IST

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
"id": "C02b", "video" and "rule" exactly as: {"video": "bqvvqqj1obg", "rule": "Rules as at 31 December 2026"}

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
[0] Six forty-five on a Thursday evening. Dealer Raghav watches the overnight call-money screen climb to six point one five percent, fifteen basis points above RBI's six percent policy repo rate.
[14] Cash is tight across the market. Which RBI window puts a hard ceiling on how high Raghav's overnight borrowing cost can climb tonight?
[27] Hold that thought. First, a quick check on last class's practice sum: an urban co-operative bank had fifteen hundred crore rupees of previous-year aggregate deposits. What was its two percent combined borrowing cap?
[46] One thousand five hundred times zero point zero two gives thirty crore rupees. And from our opening Treasury class, what is the core idea of an integrated treasury?
[61] One combined desk managing domestic funds, forex, and investments together instead of separate silos. Tonight we step inside RBI's liquidity desk, connect it to global capital flows, and map the new global and Indian benchmarks.
[77] In a recalled December twenty twenty-five paper, Treasury carried twenty-seven of one hundred questions, so every window and benchmark here earns real marks.
## Opening
[88] Back to Raghav's screen at six forty-five. Is his ceiling the Standing Deposit Facility, or the Marginal Standing Facility?
[100] The Marginal Standing Facility. Place RBI's policy corridor right beside last class's money-market ladder.
## Chapter 1 · The LAF corridor: floor, middle, and ceiling
[108] Picture the Liquidity Adjustment Facility, or LAF, corridor as a three-lane road.
[113] The car driving down that road is the overnight Weighted Average Call Rate, or WACR. That single overnight rate is RBI's operating target of monetary policy.
[125] In the middle lane sits the policy repo rate: six percent from four December twenty twenty-six.
[131] Two guardrails sit twenty-five basis points on either side, making a symmetric fifty-basis-point corridor.
[138] The floor is the Standing Deposit Facility, or SDF, at five point seven five percent. Banks park surplus overnight cash here.
[148] The ceiling is the Marginal Standing Facility, or MSF, at six point two five percent, which is also equal to the Bank Rate.
[156] So Raghav's overnight borrowing cost cannot climb past six point two five percent because eligible banks can always tap MSF at that ceiling.
[166] Now a trap. SDF takes cash from the banks. Does RBI have to hand over Government securities as collateral for it?
[178] No. Fixed-rate reverse repo needed collateral. SDF needs zero collateral, none at all.
[185] SDF replaced fixed-rate reverse repo as the corridor floor in April twenty twenty-two, enabled by the twenty eighteen amendment to Section seventeen of the RBI Act.
[196] Three points on SDF: a one-crore rupee minimum, no upper cap, and balances count toward SLR, the Statutory Liquidity Ratio, never toward CRR, the Cash Reserve Ratio.
[210] All LAF participants, including Standalone Primary Dealers, those specialist bond dealers that underwrite government debt, may place overnight deposits in SDF.
[220] At the ceiling, MSF lets eligible banks borrow overnight by dipping up to two percent of their Net Demand and Time Liabilities, or NDTL, into their stipulated SLR.
[232] That NDTL is taken from the end of the second preceding fortnight, two fortnights back; why so far back, we see in the CRR and SLR class. And dipping up to two percent needs no SLR default waiver.
[246] Watch the Covid trap: the temporary three-percent dip ended in December twenty twenty-one. Two percent is the current rule.
[254] MSF bids start at one crore rupees in one-crore multiples, and Standalone Primary Dealers cannot borrow under MSF.
[262] Both SDF and MSF run daily from seven in the evening to eleven fifty-nine at night, with weekend and holiday reversals allowed.
[274] Let us work a quick sum together. Raghav's bank has NDTL of fifteen thousand crore rupees. What is its maximum two percent SLR dip?
[288] Key fifteen thousand times zero point zero two: three hundred crore rupees.
[293] Now suppose he borrows two hundred crore rupees overnight under MSF at six point two five percent on a three-hundred-sixty-five-day year.
[302] Convert two hundred crore to twenty thousand lakh. Key twenty thousand times zero point zero six two five, divided by three hundred sixty-five: three point four two lakh rupees for that single night.
[314] Your turn. Hit pause if you like. Another bank has NDTL of twenty-two thousand five hundred crore rupees. What is its maximum MSF dip into SLR?
[334] Key twenty-two thousand five hundred times zero point zero two: four hundred fifty crore rupees. If you got six hundred seventy-five crore, you used the old three-percent Covid rule.
[346] Let us check the corridor before we move on. What is RBI's single operating target of monetary policy?
[356] The overnight Weighted Average Call Rate, WACR. Next, does an SDF balance count toward CRR or toward SLR?
[369] SLR only, never CRR. Last check here: can a Standalone Primary Dealer borrow under MSF?
[380] No. Standalone Primary Dealers access SDF and repo auctions, not MSF.
[386] SDF is the collateral-free floor at repo minus twenty-five, and MSF is the two-percent SLR ceiling at repo plus twenty-five. The call rate should stay between them.
## Chapter 2 · The revised liquidity framework and auctions
[399] Now RBI's liquidity auctions. First, which corridor window needs zero collateral?
[409] SDF, at five point seven five percent. Now suppose the call rate drifts away from repo all week. Here is how RBI steers it back.
[417] Older notes still call the fourteen-day Variable Rate Repo RBI's main liquidity operation.
[424] That was the twenty twenty framework. On thirty September twenty twenty-five, RBI discontinued fourteen-day Variable Rate Repo, VRR, and Variable Rate Reverse Repo, VRRR, as the main operation.
[438] Transient liquidity now runs primarily through seven-day VRR and VRRR, backed by discretionary tenors from overnight up to fourteen days.
[448] RBI normally gives at least one day's advance notice, keeping same-day flexibility when market conditions demand it.
[455] Clear one more old trap: fixed-rate overnight repo capped at zero point two five percent of NDTL ended in February twenty twenty.
[464] VRR and VRRR auctions run on e-Kuber, RBI's core banking platform, with a one-crore rupee minimum bid and multiple-price allotment.
[473] Multiple-price means each winner pays or receives its own bid rate, never a single uniform cut-off rate.
[480] In a VRR injection, RBI lends cash, so bids at or below repo are rejected, and remaining bids sort descending so the highest bids win first.
[491] In a VRRR absorption, RBI borrows cash, so bids at or above repo are rejected, and remaining bids sort ascending so the lowest bids win first.
[505] Walk through a VRR auction step by step. RBI notifies fifty thousand crore rupees, and policy repo is six percent.
[513] Bank A bids six point zero eight percent for twenty thousand crore. Bank B bids six point zero six percent for eighteen thousand crore.
[522] Bank C bids six point zero four percent for twenty-four thousand crore. Bank D bids six percent for ten thousand crore. Which bank is rejected outright?
[537] Bank D, because six percent equals the repo rate. Now subtract the top two winners: fifty thousand minus twenty thousand minus eighteen thousand leaves twelve thousand crore.
[548] Bank C receives twelve thousand crore rupees at six point zero four percent, the cut-off, which is fifty percent pro-rata of its twenty-four thousand crore bid.
[557] Watch the trap: Bank A still pays six point zero eight percent, and Bank B pays six point zero six percent, because the auction is multiple-price.
[568] In statement questions, watch for two common swaps: multiple-price allotment quietly changed to uniform-price, and the sort orders flipped between VRR and VRRR.
[580] For durable liquidity, RBI keeps three tools: Open Market Operations, long-term VRR or VRRR beyond fourteen days, and forex swap auctions.
[591] On four November twenty twenty-six, RBI also set up the Technical Consultative Committee for Financial Markets, where it hears the market's advice. It meets at least once a quarter.
[603] Quick check on auctions. In a VRRR absorption auction, do the highest bids or the lowest bids win first?
[615] The lowest bids, because RBI pays less interest when absorbing cash. Now name the three durable liquidity tools.
[628] Open Market Operations, long-term VRR or VRRR beyond a fortnight, and forex swap auctions.
[635] So seven-day auctions lead transient liquidity. And with multiple-price, the highest bid wins VRR while the lowest bid wins VRRR.
[645] Now let us work a linked desk case the way recent papers build one. A commercial bank in Mumbai is short of cash on a Friday evening. Its NDTL at the end of the second preceding fortnight is thirty-six thousand crore rupees. Repo is six percent, SDF five point seven five, and MSF six point two five.
[664] That morning it bid five hundred crore rupees at six point zero five percent in a seven-day VRR auction. The cut-off was six point zero five, with forty percent pro-rata allotment at the cut-off. By evening the bank still needs nine hundred crore rupees overnight, and holds no SLR above the minimum.
[684] Step one, hit pause if you like: how much did the bank receive in the morning auction, and at what rate?
[698] Five hundred times zero point four zero gives two hundred crore rupees, at its own bid of six point zero five percent.
[705] Step two: what is the most it can borrow overnight under MSF by dipping into SLR, and how much of the nine hundred crore rupees remains uncovered? Give the keys a go yourself before I go on.
[731] Thirty-six thousand times zero point zero two gives seven hundred twenty crore rupees. Subtract that from nine hundred crore, and one hundred eighty crore stays uncovered. Using the old three-percent dip would wrongly give one thousand eighty crore and hide the gap.
[749] Step three: if the bank borrows the full seven hundred twenty crore rupees under MSF for one night, what is the interest in lakh rupees to two decimals? Try it on the calculator; stop the video if you need longer.
[775] Seven hundred twenty crore is seventy-two thousand lakh. Key seventy-two thousand times zero point zero six two five, divided by three hundred sixty-five: twelve point three three lakh rupees. MSF is priced at six point two five percent; using the six percent repo distractor gives eleven point eight four lakh.
## Chapter 3 · Domestic and global links
[796] Now let us cross from domestic plumbing to global links. First, how much advance notice does RBI normally give for its Variable Rate Repo auctions?
[810] At least one day. Now zoom out: three bridges connect India's domestic markets with global markets.
[818] Domestic markets trade rupees under RBI and SEBI rules, while global markets trade around the clock priced off global benchmarks.
[826] Bridge one is interest parity and forex swaps, which we met earlier in this module. Shifts in global rates feed straight into rupee forward premia.
[836] Bridge two is Foreign Portfolio Investor, or FPI, debt flows. RBI's Directions of four December twenty twenty-six set three clean lanes.
[846] The General Route now covers government securities only: six percent of Central Government securities and two percent of State securities.
[855] Under the Fully Accessible Route, or FAR, non-residents buy specified Central Government securities with zero investment ceiling until maturity.
[865] Corporate bonds move through the new Single Access Route: no investment ceiling, no issue-wise limit, and no minimum residual maturity.
[874] Old notes still quote a fifteen percent cap for corporate bonds and list the Voluntary Retention Route as open.
[881] Both are gone. On four December twenty twenty-six, the Voluntary Retention Route closed to new money, while existing commitments simply run out their retention period.
[891] Bridge three covers banks and equities. The overseas borrowing cap you know from our first class: one hundred percent of unimpaired Tier One capital, or ten million dollars, whichever is higher.
[904] Borrowing above fifty percent of Tier One requires a Board policy, twelve percent Capital to Risk-weighted Assets Ratio, CRAR, and at least three-year maturity. Export-credit borrowings sit outside this cap.
[920] Quick sum. A bank's Tier One capital is four hundred twenty crore rupees at eighty-four rupees per dollar. Since one crore equals ten million, key four hundred twenty times ten, divided by eighty-four.
[942] Fifty million dollars. Fifty million beats ten million, so fifty million dollars is the borrowing ceiling.
[949] On equities, American Depository Receipts, ADRs, and Global Depository Receipts, GDRs, are foreign-currency receipts backed by Indian rupee shares. Who bears the currency risk?
[965] The overseas holder. Say she pays one thousand dollars for one hundred receipts when the share is eight hundred fifty rupees and the dollar is eighty-five rupees.
[975] The Indian share climbs six percent to nine hundred one rupees, but the dollar strengthens to ninety-one rupees.
[982] Key nine hundred one divided by ninety-one, times one hundred: nine hundred ninety dollars and eleven cents. She takes a dollar loss even though the share rose in Mumbai.
[993] One reminder on the bank's own books: whatever debt and equity a treasury buys sits in Held to Maturity, Available for Sale, or Fair Value Through Profit or Loss, which includes Held for Trading.
[1006] Recognised stock exchanges supply active-market price discovery, liquidity, and mandatory fifteen-minute reporting for over-the-counter corporate bond trades.
[1017] Let us check global links. Which FPI debt route carries zero investment ceiling on specified Central Government securities?
[1029] The Fully Accessible Route, FAR. Next: does overseas borrowing for export credit count inside a bank's Tier One ceiling?
[1042] No. Export-credit borrowings sit outside that ceiling.
[1045] FAR has no cap on specified G-secs, corporate bonds use the Single Access Route, and ADR holders bear the rupee risk. Don't let the paper swap them.
## Chapter 4 · Benchmarks
[1056] Final stretch: benchmarks. First, which route do FPIs now use for Indian corporate bonds?
[1067] The Single Access Route. Older textbooks still speak of LIBOR, the London Interbank Offered Rate, as if banks still price loans off it.
[1075] LIBOR is permanently gone. Panel dollar LIBOR and MIFOR, the Mumbai Interbank Forward Outright Rate, ceased after thirty June twenty twenty-three, and synthetic dollar LIBOR ended on thirty September twenty twenty-four.
[1090] Five overnight Alternative Reference Rates replaced it. SOFR, the Secured Overnight Financing Rate, anchors US dollars. It is secured by Treasury repo and published by the Federal Reserve Bank of New York, part of the US Federal Reserve.
[1107] June twenty twenty-six tested that directly as a one-mark question: what SOFR stands for, and who publishes it.
[1115] Three other global rates are unsecured: SONIA for pounds, euro STR for euros, and TONA for yen.
[1123] The fifth is SARON for Swiss francs, which like SOFR is secured by repo.
[1129] In India, FBIL Modified MIFOR replaced MIFOR, combining compounded Adjusted SOFR, dollar overnight rates compounded over the term, with the FBIL Forward Premia curve.
[1142] FBIL, Financial Benchmarks India Private Limited, is regulated under RBI's twenty twenty-three Financial Benchmark Administrators Directions. Anyone who runs a significant benchmark needs a net worth of at least five crore rupees.
[1158] FBIL administers all six Significant Benchmarks. The first three are Overnight MIBOR, the Dollar-Rupee Reference Rate, and T-Bill rates.
[1167] The other three are G-Sec valuation, State Development Loan valuation, and Modified MIFOR.
[1174] Old books name FIMMDA here. Remember: FIMMDA is a market association, while FBIL administers the benchmarks.
[1184] On seven July twenty twenty-five, FBIL launched SORR, the Secured Overnight Rupee Rate, built from collateralised Basket Repo and triparty TREPS trades.
[1196] From four August twenty twenty-five, Overnight MIBOR also shifted to a three-hour morning window, published at twelve forty-five in the afternoon.
[1205] One myth check: some say MIBOR is usable only by interbank participants. True or false?
[1216] False. Under RBI's twenty twenty-five Rupee Interest Rate Derivatives Directions, mutual funds, NBFCs, insurers, corporates, and non-residents all use MIBOR Overnight Index Swaps, MIBOR-OIS, contracts swapping a fixed rate for floating overnight MIBOR.
[1234] Quick check on benchmarks. Which US dollar benchmark replaced LIBOR, and is it secured or unsecured?
[1245] SOFR, secured by US Treasury repo. And which secured rupee benchmark did FBIL launch in July twenty twenty-five?
[1258] SORR, the Secured Overnight Rupee Rate.
[1262] LIBOR and MIFOR are gone. SOFR leads dollars, Modified MIFOR leads dollar-rupee swaps, and FBIL runs six significant benchmarks plus SORR.
[1276] Quick mixed drill across the whole class. First: what is the SDF rate when policy repo is six percent?
[1288] Five point seven five percent. Second: in a Variable Rate Repo auction, do highest bids or lowest bids win first?
[1300] Highest bids, each paying its own bid rate. Third: who bears exchange-rate risk on an ADR?
[1311] The overseas ADR holder, because the underlying shares are denominated in rupees.
[1316] Now a short exam-style round in our own words.
[1320] Question one: what is the full form of SOFR, and who publishes it?
[1330] Secured Overnight Financing Rate, published by the Federal Reserve Bank of New York.
[1335] Question two: which of these overnight rates is not unsecured? SONIA, euro STR, TONA, or SARON?
[1349] SARON. Like SOFR, the Swiss franc rate is secured by repo, while the other three are unsecured.
[1356] Question three, three statements. One: overnight MIBOR is now published at twelve forty-five in the afternoon from a three-hour morning window. Two: SORR is built from basket repo and TREPS trades. Three: synthetic dollar LIBOR is still published. Which statements are correct?
[1384] One and two. Synthetic dollar LIBOR ended in September twenty twenty-four.
[1389] Question four, pick the false statement: A, the Fully Accessible Route has no ceiling on specified Central G-secs; B, FPI corporate bond money uses the Single Access Route with no issue-wise limit; C, FIMMDA administers India's six significant benchmarks; D, FBIL launched SORR in July twenty twenty-five. Which one is false?
[1422] Option C. FIMMDA is a market body; FBIL administers the significant benchmarks.
[1430] Back to Raghav's six forty-five screen: MSF caps his overnight cost at six point two five percent, and seven-day VRR and VRRR steer the week, while FAR and the Single Access Route carry foreign debt flows, and SOFR, Modified MIFOR, and SORR anchor the benchmarks.
[1455] That finishes the money-market map: the corridor, the auction engine, global links, and the benchmarks.
[1462] One practice sum to try before next class: compute one day's interest on one hundred crore rupees at SDF, five point seven five percent, versus MSF, six point two five percent. Next time we turn a Treasury Bill price into its annualised yield.
[1477] Work out that interest gap before we meet again. The next class starts with it, and then comes the government's auction.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
