# Write the notes of one class: CAIIB Bank Financial Management · class C01: Integrated Treasury, Arbitrage Sums and the Forex Market · 2027-01-01 18:40 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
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
"id": "C01", "video" and "rule" exactly as: {"video": "XA7_NNOrnUs", "rule": "Rules as at 31 December 2026"}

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
[0] One morning, a sudden rupee liquidity crunch hits the overnight call market. Within minutes the dollar-rupee forward premium jumps and government bond yields climb.
[11] Earlier, Indian banks kept money-market, forex, and bond dealers in three separate rooms. Why did banks knock down those walls and seat all three desks together?
[26] Because a shock in one market spills straight into the other two. Before we unpack that integrated desk, two quick warm-ups from our earlier modules: which function inside a bank controls the stock of High-Quality Liquid Assets, or HQLA?
[47] The treasury's liquidity function, so liquid assets can be sold at once in stress.
[52] And reaching back to international banking: what drives the forward premium or discount between two currencies?
[63] The interest-rate differential between the two currencies, not market volatility. Keep that fact handy, because we will use it in two worked arbitrage sums shortly.
[73] Treasury questions come in almost every paper. Today: why the desks were merged, what treasury does, how it makes money, globalisation, and how the forex desk works.
## Opening
[85] Lower running cost from combining three rooms is a nice side benefit, but market spillover is the real driver.
## Chapter 1 · From separate desks to one integrated treasury
[92] Simply put, an integrated treasury brings a bank's domestic money-market, foreign-exchange, and securities desks together into one coordinated unit.
[102] Exam books group treasury products into four markets. Three are familiar: the forex market, the money market, and the securities market covering Statutory Liquidity Ratio or SLR bonds alongside non-SLR corporate bonds.
[117] The fourth is the global market: American and Global Depository Receipts, known as ADR and GDR, plus External Commercial Borrowings or ECB, and overseas trade credit.
[129] Inside the forex market, keep the four settlement value dates sharp: cash settles the same day, tom settles the next working day, spot settles on the second working day, and forward settles anywhere beyond spot.
[143] That spillover links all four markets in real time: a shift in rupee liquidity immediately moves forex swaps and bond yields.
[152] Seven things pushed banks to put these desks together: cross-currency cash management, arbitrage, capital inflows, corporate hedging, risk management, technology, and reserve management.
[164] Because of that, the bank gets four practical gains: one single view of liquidity and Asset-Liability Management or ALM, desks that pass business to each other, lower running cost, and tighter risk and statutory control.
[180] Now watch the negative-wording exam trap. Dealing in high-leverage products just to chase a higher return on capital is not an advantage of an integrated treasury; integration exists for prudent balance-sheet and client management within limits.
[196] That exact question asking which item is not an advantage appeared in December twenty twenty-three.
[203] At a branch, people often assume treasury only parks spare cash left over at the end of the day. Does an integrated treasury stop at parking spare cash?
[215] Not at all. Under current RBI rules, an integrated treasury runs five active functions across the whole balance sheet.
[224] Function one is statutory reserves: maintaining the Cash Reserve Ratio, or CRR, at three percent of Net Demand and Time Liabilities, or NDTL, which earns zero interest from RBI.
[237] Watch the daily minimum CRR dates closely. From mid-October twenty twenty-six, RBI raised the daily minimum to ninety-nine percent of required CRR.
[247] From the first of December twenty twenty-six, RBI put it back to ninety percent. So today, the daily minimum is ninety percent.
[255] Alongside CRR, treasury maintains the Statutory Liquidity Ratio, or SLR, at eighteen percent of NDTL in cash, gold bullion, or unencumbered approved government securities.
[268] With those reserves, treasury also files regulatory returns to RBI on time covering reserve compliance, forex positions, and liquidity.
[277] Two of these returns have names that you should know. Form A goes to RBI every fortnight and is about the CRR. Form eight goes every month and is about the SLR. Both go online, on RBI's portal CIMS, with the digital signatures of two officers.
[295] Older books still speak of a provisional and a final Form A. Since December twenty twenty-five there is only one.
[303] Function two is global liquidity, Asset-Liability Management or ALM, and internal transfer pricing: the treasury head sits on the Asset-Liability Committee, or ALCO, and sets the internal price of funds between branches and head office.
[319] Function three is merchant and advisory service: quoting customer hedges and, in most banks, clearing foreign-currency funding before a branch sanctions a foreign-currency loan.
[330] Why must treasury clear a foreign-currency loan before the branch signs off?
[338] Because treasury has to verify both the availability and the cost of foreign-currency funds before the bank commits to the borrower.
[346] Function four is investment and trading across RBI's three portfolio buckets: Held to Maturity or HTM, for bonds the bank holds to collect their contractual cash flows, and Available for Sale or AFS, for bonds held to collect cash flows and also to sell.
[365] The third bucket is Fair Value Through Profit and Loss, or FVTPL, which includes the daily-valued Held for Trading, or HFT, book.
[375] Function five is risk management: hedging the bank's own balance-sheet interest-rate and currency risks using permitted derivatives.
[383] Draw one clear line here: arranging insurance for physical cash in transit is a branch administration job, not a function of an integrated treasury.
[394] Examiners rarely ask you to recite all five functions; instead, they ask which item is not a function and slip in a branch job like cash-in-transit insurance. That format showed up repeatedly in December twenty twenty-three, and treasury operations returned as a full case study in December twenty twenty-five.
[414] Papers also love mixing up the three roles and the three books of treasury, so put them in two separate columns.
[421] The three roles are liquidity management, proprietary trading, and risk management.
[426] And the three books: the ALM book for reserves and liquid assets, the merchant book for client deals, and the trading book for the bank's own positions, such as Government Securities or G-secs held for price gains.
[440] So liquidity, trading and risk are the three roles. ALM for reserves, merchant for clients, and trading for the bank's own bets are the three books.
[451] Test that split right away. First, which book holds a corporate exporter's forward hedge?
[461] The merchant book, because it serves an external customer rather than balance-sheet reserves or proprietary bets. If you said trading book, remember the trading book is only for the bank's own risk positions.
[474] Second check, watch the calendar: what is the daily minimum CRR today?
[483] Ninety percent of required CRR. If ninety-nine percent popped into your head, remember that higher floor ran only from mid-October to the end of November twenty twenty-six.
[494] That is how treasury connects the branches to the markets.
## Chapter 2 · Treasury as a profit centre and covered interest arbitrage
[497] Now for the profit side of the desk. Before we trace how treasury earns, suppose a branch wants to sanction a foreign-currency loan: what two things must treasury confirm first?
[513] Availability and cost of foreign-currency funds. Good. Now look at how treasury shifted from a cost centre to a profit centre.
[521] Before the nineteen-nineties reforms, treasury was a cost centre focused mainly on statutory reserves and idle cash.
[528] Once exchange rates and interest rates were freed, treasury began to earn real money, for four reasons.
[536] First, low credit risk, because counterparties are sovereigns, regulated banks, and central clearing houses.
[543] Second, high leverage via money markets and swaps. Third, low cost with few dealers and no branches. And fourth, huge volume over thin margins.
[555] Hold one caution on that word leverage. Leverage explains how a lean treasury earns on thin spreads, yet chasing return through high-leverage products is never an advantage of integration.
[568] Treasury income comes from four sources: merchant spread, money-market deployment, investment coupons and dividends, and trading or arbitrage gains.
[577] Watch two classic exam traps on treasury income. First, are strategic stakes in a bank's own subsidiaries held for short-term trading profit?
[591] No. Under RBI's twenty twenty-five directions, subsidiary, associate, and joint-venture stakes sit separately at cost and cannot enter the HFT trading book.
[603] Second trap: suppose stock prices are sliding. Can a commercial bank's equity desk short-sell listed shares to profit from the fall?
[615] No. RBI prohibits short positions except in permitted derivatives and Central Government dated securities; equity short-selling is barred.
[625] Note one more current update: RBI discontinued the Investment Fluctuation Reserve, a dedicated buffer banks used to hold against bond price falls, from the eighteenth of May twenty twenty-six.
[640] Now let us walk through covered interest arbitrage: borrowing one currency, converting and investing in another, and locking the exit exchange rate forward on day one so there is no open currency gamble.
[653] Here is our Kaveri Bank deal. The desk borrows one million US dollars for six months at four percent per annum; interbank spot is eighty-four rupees per dollar.
[663] It converts those dollars to rupees, invests the rupees for six months at seven percent per annum, and locks in a six-month forward purchase of dollars at eighty-four point eight zero rupees.
[674] Convert at spot first: one million dollars times eighty-four rupees gives eight crore forty lakh rupees.
[681] Step one, dollar repayment after six months: halve the four percent annual rate to two percent. On your calculator, key one million times one point zero two, giving one million twenty thousand dollars to repay.
[696] Step two, rupee maturity after six months: halve seven percent to three point five percent. Key eight crore forty lakh times one point zero three five, giving eight crore sixty-nine lakh forty thousand rupees.
[710] Step three, buy dollars back at the locked forward rate of eighty-four point eight zero: divide eight crore sixty-nine lakh forty thousand by eighty-four point eight zero, giving one million twenty-five thousand two hundred and thirty-five dollars.
[725] Subtract the one million twenty thousand dollars owed: net arbitrage profit is five thousand two hundred and thirty-five dollars, or four lakh forty-four thousand rupees.
[735] The commonest slip in this sum is forgetting to halve the annual interest rates for a six-month tenor; always match the rate to the tenor before you press multiply.
[745] Now check the interest-rate parity rate: parity simply means the forward rate adjusts by the ratio of the two interest returns so neither currency wins. Multiply spot eighty-four by one point zero three five, then divide by one point zero two, giving eighty-five point two three five three rupees per dollar.
[769] If the six-month forward stood at eighty-five point two three five three, dividing our rupee maturity by that rate would leave exactly one million twenty thousand dollars and zero profit. That is why free arbitrage vanishes between freely convertible currencies.
[785] Your turn on the numbers, and feel free to pause the video while you key this in. Borrow five lakh dollars for six months at five percent per annum; spot is eighty-five rupees; rupee deposit pays eight percent per annum; six-month forward is eighty-six rupees. What is the net rupee profit?
[818] Check your rupee leg first. At spot eighty-five, five lakh dollars give four crore twenty-five lakh rupees; halve eight percent to four percent, so rupee maturity is four crore forty-two lakh rupees.
[832] Now check your dollar repayment: halve five percent to two point five percent, giving five lakh twelve thousand five hundred dollars, which at forward eighty-six costs four crore forty lakh seventy-five thousand rupees. Subtracting leaves a net profit of one lakh twenty-five thousand rupees.
[851] On short tenors like seven or fourteen days, we turn the small rupee forward premium into an annualised percentage on a three hundred and sixty-five day year, so we can compare it directly against domestic deposit rates.
[864] The formula is forward minus spot, divided by spot, times three hundred and sixty-five over the number of days, times one hundred; then add the foreign deposit rate and subtract the domestic rupee rate.
[878] Watch two traps here. Using a three hundred and sixty day year shifts the answer by several basis points. And since June twenty twenty-three, some numericals have no options at all: you type the figure directly, so your rounding to two decimal places must be exact.
[895] Let us work one the way the July twenty twenty-four paper framed it as a treasury case. Kaveri Commercial Bank's Mumbai treasury has ten crore rupees spare for fourteen days. It can lend rupees domestically at six point zero zero percent a year, or buy dollars spot, place them abroad for fourteen days at four point two zero percent, and sell them fourteen days forward.
[917] Look at the two-way interbank quotes on screen, or jot them down: spot is eighty-three point four eight by eighty-three point five zero, and fourteen-day forward is eighty-three point six two by eighty-three point six five.
[931] Step one: when Kaveri Bank buys dollars spot in the interbank market, which side does it pay, which side does it receive when selling forward, and what is the forward premium in rupees?
[949] Remember how the quoting bank works: it buys low and sells high, so when we initiate the deal, we pay the higher offer and receive the lower bid. Buying dollars spot, Kaveri Bank pays eighty-three point five zero; selling forward, it receives eighty-three point six two, giving a forward premium of zero point one two rupees.
[970] Step two: turn that zero point one two rupee premium into an annualised percentage on a three hundred and sixty-five day year, rounded to two decimal places.
[992] Key zero point one two, divide by eighty-three point five zero, times three hundred and sixty-five, divide by fourteen, times one hundred, equals three point seven four six eight. That rounds to three point seven five percent a year.
[1008] Step three: add the four point two zero percent foreign deposit rate, and compare the total against lending rupees at six point zero zero percent. What is the net annualised gain?
[1027] Three point seven four six eight plus four point two zero equals seven point nine four six eight, or seven point nine five percent. Subtract six point zero zero and you get one point nine four six eight, a gain of one point nine five percent a year. Notice that a three hundred and sixty day year would have given one point nine zero percent, a favourite wrong option.
[1050] Step four: which of the three books holds this fourteen-day deal, and is it arbitrage or speculation?
[1062] The trading book, because it is the bank's own deal rather than a customer hedge or a statutory reserve holding. And it is arbitrage, because both legs are locked on day one with no open currency risk.
[1074] Keep the contrast clean: arbitrage locks matched legs with near-zero market risk, whereas speculation takes an unhedged open position carrying full market risk.
[1085] What got those sums right? You matched the rate to the tenor first, you counted three hundred and sixty-five days on short deals, and for arbitrage you locked both legs.
[1096] Merchant business earns a client spread, trading takes short-term managed positions, and RBI caps a bank's net overnight open position limit in forex at twenty-five percent of total capital.
[1108] Check the motive. First, a dealer buys dollars overnight hoping the rupee weakens tomorrow. Arbitrage or speculation?
[1120] Speculation, because it is an unhedged directional bet carrying full market risk.
[1126] Second, can a commercial bank short-sell a Central Government dated bond, or a listed company's equity share?
[1136] Only the Central Government dated security within RBI limits; short-selling listed equities is prohibited.
[1143] Volume, spreads, and matched arbitrage: that is where treasury earns. Never from short-selling shares or from trading subsidiary stakes.
## Chapter 3 · Globalisation and the treasury
[1152] Step outside India now. Think back to that parity sum for a second: why does covered interest arbitrage disappear between two freely convertible currencies?
[1165] Because forward swap points, the gap between spot and forward rates, quickly adjust to match the exact interest-rate differential, bringing free profit down to zero.
[1174] Globalisation simply means money, trade, and investment cross borders much more freely.
[1181] Globalisation makes four cross-border movements easier: direct and indirect investment, transfer of wealth, free flow of capital, and exchange of technology and human resources.
[1194] One frequent misconception: does globalisation mean RBI stepped back and deregulated every market?
[1205] No. Globalisation is not deregulation. RBI, the Securities and Exchange Board of India or SEBI, the Insurance Regulatory and Development Authority of India or IRDAI, and Foreign Exchange Management Act or FEMA rules actively regulate markets and cross-border flows.
[1224] The condition that helps globalisation is minimum regulatory intervention: fewer barriers to crossing borders, while regulators keep active watch. Fewer barriers, never zero rules.
[1236] Both points appeared in July twenty twenty-four: a question listing all four cross-border movements where every item was correct, and a question on the condition that helps globalisation.
[1247] Thirty-second refresher: capital-account deals change cross-border assets or liabilities; current-account deals cover trade, services, interest and travel.
[1258] India has current-account convertibility, but only partial capital-account convertibility: capital flows are barred unless expressly permitted under FEMA schedules.
[1268] Sort the capital-account routes in two clean groups. First, Foreign Direct Investment or FDI, Foreign Portfolio Investment or FPI, and External Commercial Borrowings or ECB.
[1281] Second, depository receipts like ADR and GDR, Foreign Currency Convertible Bonds or FCCB, and cross-border mergers are all capital-account routes as well.
[1292] Now test the trap: Kaveri Bank's Bengaluru client remits four lakh dollars abroad for royalty and technical collaboration fees. Capital account or current account?
[1306] Current account. If you picked capital account because it sounds like buying technology, remember royalties, technical collaboration fees, and consultancy all sit in the Current Account Transactions Rules.
[1320] Because of globalisation, three things changed for Indian treasuries. First, domestic yields and the rupee now move with global rates and volatile portfolio flows.
[1332] Second, new market infrastructure arrived: the Clearing Corporation of India Limited, or CCIL, for guaranteed central clearing, and depositories for demat securities.
[1344] Third, the product basket widened: rupee interest-rate derivatives, interest-rate futures, credit default swaps, contracts that insure against a borrower's default, and total return swaps, which pass on both interest and price moves on corporate bonds.
[1361] Now note one key global borrowing limit: a bank's overseas foreign-currency borrowing is capped at one hundred percent of its unimpaired Tier one capital, or ten million US dollars, whichever is higher.
[1375] Older textbooks still print fifty percent of Tier one as the ceiling. Today fifty percent is not the cap; it is the line where extra conditions begin.
[1386] Above fifty percent of Tier one capital, a bank needs a Board-approved policy, a twelve percent Capital to Risk-weighted Assets Ratio or CRAR, and a minimum three-year maturity. Export-credit borrowings stay outside this cap, and so does subordinated debt that a foreign bank's head office places with its Indian branches as Tier two capital.
[1408] Careful with these in the exam: minimum intervention is not deregulation, royalties sit on the current account, overseas borrowing caps at one hundred percent of Tier one or ten million dollars, and extra rules begin past fifty percent.
[1424] Two quick checks on cross-border flows. First, does an Indian company raising an ECB or completing a cross-border merger sit on the capital account or the current account?
[1440] Capital account, because it changes cross-border assets or liabilities, unlike royalties and technical collaboration fees which stay on the current account.
[1450] Second, does overseas borrowing raised specifically for export credit count inside the one hundred percent Tier one ceiling?
[1462] No. Export-credit borrowing sits outside the cap, and so does subordinated debt that a foreign bank's head office places with its Indian branches as Tier two capital.
[1472] Our desk is plugged into global flows, then, but under partial convertibility and active regulation, never deregulation.
## Chapter 4 · The forex market the treasury trades in
[1481] Final leg of the class: the forex market itself. One number to carry across from overseas borrowing: what minimum CRAR does a bank need once it borrows past fifty percent of Tier one capital?
[1499] Twelve percent CRAR, alongside a Board policy and a three-year minimum maturity.
[1504] Six features define the forex market: global, virtual with no physical floor, screen-based, twenty-four-hour, two-way quotes, and narrow spreads.
[1516] A narrow bid-ask spread signals deep liquidity.
[1520] Onshore rupee trading hours run from nine a.m. to five p.m., though banks may deal beyond those hours within position limits. The rupee is partly convertible, yet deeply liquid.
[1531] Now picture Kaveri Bank's Nostro account, which is our bank's own dollar account held with a correspondent bank in New York. Do idle dollars sitting there overnight earn good interest automatically?
[1547] Usually not. A Nostro is a current account, so it typically earns little or nothing unless treasury arranges an overnight sweep or placement.
[1557] Treasury may deploy foreign-currency surplus in overnight placements, or in overseas money-market instruments and sovereign debt with residual maturity, meaning remaining time to maturity, under one year, rated at least double A minus by S and P or Fitch, or double A three by Moody's.
[1576] And unused Foreign Currency Non-Resident Bank, or FCNR B, deposits may be invested in overseas fixed-income instruments matching the deposit maturity.
[1586] Check that credit-rating floor: what is the minimum international rating for overseas money-market instruments under RBI's active Master Direction?
[1599] At least double A minus by S and P or Fitch, or double A three by Moody's, with residual maturity under one year.
[1607] So the forex desk is virtual, runs round the clock, and stays liquid. And idle Nostro money earns almost nothing until it is swept into overnight placements or sub-one-year paper rated double A minus or double A three.
[1622] Before we wrap up, let us run a six-question past-exam round in fresh words: negative wording, statements, a mini-case, and two typed numericals.
[1633] Question one, pick the item that is not a function of an integrated treasury: A, maintaining CRR and SLR; B, managing liquidity and internal transfer pricing; C, arranging insurance for cash in transit at branches; or D, hedging the balance sheet's interest-rate risk with permitted derivatives. Which option is it?
[1661] Option C. Cash-in-transit insurance is a branch administration job, not a treasury function.
[1668] Question two, pick the item that is not an advantage of an integrated treasury: A, one view of liquidity and ALM; B, desks that feed each other; C, dealing in high-leverage products for a higher return on capital; or D, shared systems and stronger risk control. Which option is it?
[1695] Option C. Integration is for coordinated liquidity, hedging, and prudent arbitrage, never for chasing return through leverage.
[1704] Question three, three statements on globalisation. One, it eases investment, wealth transfer, capital flow, and the exchange of technology and people. Two, it is helped by minimum regulatory intervention. Three, it means RBI and FEMA stop regulating capital flows. Which statements are correct?
[1730] One and two only. India still has partial capital-account convertibility under active RBI and FEMA rules.
[1738] Question four, no options, type the answer to two decimal places, and pause the video if you want extra time. A bank can lend rupees domestically for seven days at four percent a year, or buy dollars spot at eighty point zero zero, place them abroad for seven days at one point five zero percent, and sell them seven days forward at eighty point zero seven. What is the yearly arbitrage gain on a three hundred and sixty-five day year?
[1779] Two point zero six percent. The forward premium, zero point zero seven divided by eighty, times three hundred and sixty-five over seven, times one hundred, is four point five six two five percent. Add one point five zero percent to get six point zero six two five percent, then subtract four percent for two point zero six percent.
[1800] Question five, a mini-case. On Monday the forex desk buys dollars for settlement on Wednesday; the global desk arranges an ECB; and the securities desk buys Government securities for its SLR. Name the value date for the dollar deal, and the markets for the other two.
[1826] Spot, in the forex market. The ECB sits in the global market. And the Government securities are SLR securities in the securities market.
[1834] Question six, no options. A bank's unimpaired Tier one capital is eight hundred crore rupees. Up to what amount, in crore, can it borrow foreign currency abroad for non-export purposes before the extra conditions start?
[1857] Four hundred crore rupees. Fifty percent of Tier one is where the Board policy, twelve percent CRAR, and three-year maturity begin; the ceiling itself is the full eight hundred crore.
## Close
[1868] Final mixed check across tonight's traps: a bank remits royalty abroad and short-sells a listed stock. Which one breaks RBI rules?
[1882] The short sale. Royalty is a current-account remittance under FEMA rules; short sales are permitted only in Central Government dated securities and permitted derivatives.
[1893] Five parts went on the board tonight. Say each one out loud before we close.
[1904] Integration, functions, profit centre, globalisation, and the forex market.
[1910] Four things to keep. Three roles and three books run treasury, and branch jobs like cash-in-transit insurance don't belong there.
[1918] Match the rate to the tenor, count three hundred and sixty-five days on short deals, and remember equity short sales and trading subsidiary stakes are barred.
[1927] Globalisation means minimum intervention rather than deregulation, with fifty percent of Tier one triggering extra overseas borrowing rules.
[1937] And an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.
[1946] Before our next session, try one short sum on paper: borrow two lakh dollars at four percent per annum for six months, spot eighty-four rupees, rupee rate seven percent per annum, six-month forward eighty-five rupees, and find the net rupee profit.
[1962] This class opened with three desks sitting together because markets spill over. Next class, a dealer books a large trade and his own manager confirms it. What goes wrong when the same desk checks its own deal?
[1978] That's enough treasury for one evening. In the next class we ask who checks the dealers.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
