# Write the notes of one class: CAIIB Bank Financial Management · class D01b: ALM, ALCO and transfer pricing · 2027-01-01 20:23 IST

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
"id": "D01b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] At South Bank's Bengaluru branch, market interest rates drop by one full percentage point. Divya's fixed-rate borrowers start prepaying their loans to refinance cheaper elsewhere, while her fixed depositors stay locked at old, higher rates. Whose job was it to see this margin squeeze coming?
[24] Keep your answer ready. First, last class's schedule check: where did NABARD refinance, standard asset provisions, and the income tax provision go?
[37] Refinance: Schedule four, Borrowings. Standard asset provisions and the tax provision: Schedule five, Other Liabilities and Provisions.
[46] And each year's charge for both goes through the profit account's own line, Provisions and Contingencies.
[53] Last class left us asking who manages the mismatch between short deposits and long loans. Today that job gets a name.
[62] Questions on ALCO, the Asset Liability Management Committee, come up in this exam again and again, and near the end we split a margin three ways.
[72] Who steers the balance sheet? Which six policies do they work under? And how is a margin shared three ways? Those are our questions today.
## Opening
## Chapter 1 · What ALM is, and why it matters now
[81] A quick refresher first. A bank takes short deposits and gives long loans. Interest earned minus interest paid is its net interest income, NII.
[92] It is easy to think ALM, asset liability management, means only keeping enough cash for the next few days.
[99] It is wider. ALM covers cash, interest rates, foreign exchange, and market prices together.
[107] ALM, then, manages both shelves together, tying every asset, liability, income, and expense decision to the bank's plan.
[115] It rests on three named pillars: ALM information systems, the data; ALM organisation, a team led by top management; and the ALM process, measuring and managing risk within limits.
[130] ALM matters far more today because rates were freed, competition grew, rates swing harder, products carry customer options, and rules got tighter.
[140] A customer option is a right to change timing: a borrower repays early when rates fall; a depositor breaks a fixed deposit when rates rise.
[150] ALM has three goals: steady earnings, a growing net worth, and every risk kept inside the Board's limits.
[157] Net interest margin, NIM, is that net interest income as a share of the bank's average total assets.
[164] To hit those goals, ALM runs two linked strands: price matching and liquidity matching.
[171] Price matching protects your spread. Liquidity matching groups inflows and outflows by maturity so you meet cash obligations at reasonable cost.
[180] Liquidity risk itself comes in two forms. Funding liquidity risk is not finding the cash or collateral you need at a fair cost. Market liquidity risk is not being able to sell or close a position at the market price, because the market is too thin.
[197] Notice how liquidity risk turns into interest rate risk. A deposit that matures must be replaced at whatever rate the market charges then.
[207] And remember one shock-absorber ratio: Economic Equity Ratio equals owners' funds divided by total assets.
[215] Owners' funds here means net worth, exactly as last class: capital, free reserves and share premium, less losses and intangibles, with no revaluation reserve and no provisions.
[227] A lower ratio means more borrowed money for every rupee of owners' money: a thinner cushion against shocks.
[234] Next, the gap. In any time bucket, gap equals rate sensitive assets minus rate sensitive liabilities: RSA minus RSL.
[244] Rate sensitive means it matures, or its interest rate resets, inside that bucket.
[250] A positive gap gains when rates rise; a negative gap gains when rates fall.
[256] Where does a fixed-rate loan sit in the interest rate sensitivity, or IRS, statement, the ladder of time buckets?
[266] In the bucket for its residual maturity, the time it has left. Items sit by time left or next rate reset, whichever comes first.
[276] Two bucket tables matter. The rate sensitivity statement starts with a one-to-twenty-eight-day bucket and runs up to over fifteen years, with a separate non-sensitive column.
[286] In the structural liquidity statement, the net cumulative negative mismatch, where cumulative cash outflows exceed cumulative inflows up to that bucket, may not cross five per cent of cumulative outflows for the next day, ten per cent for two to seven days, fifteen per cent for eight to fourteen days, and twenty per cent for fifteen to thirty days.
[308] Recent papers asked these buckets too, so keep the two tables apart: the twenty-eight-day bucket belongs to rates, the four caps to liquidity.
[317] Before Divya's squeeze gets its answer, three quick ones for you. One: does ALM look at only the deposit side, or both sides?
[330] Both sides, plus income, expenses, and off-balance-sheet items. Two: if RSA exceeds RSL in a bucket, is the gap positive or negative?
[344] Positive, because assets exceed liabilities. Three: a five-year fixed-rate bond has two and a half years left. Which bucket?
[356] Over one year and up to three years: the time it has left, since a fixed rate never resets.
[362] Remember, ALM is not just about keeping cash for tomorrow, it manages both shelves together to protect earnings and net worth.
## Chapter 2 · ALCO, treasury and derivatives in ALM
[371] Quick bridge: a short deposit matures and must be replaced. What does its liquidity risk turn into?
[382] Interest rate risk, because the new deposit costs whatever the market charges then.
[388] Now back to Divya's squeeze: it was not her branch's job to catch a bank-wide rate move. Watching rate shifts for the whole bank belongs to Head Office.
[397] RBI's asset liability management Directions of twenty twenty-five set four layers to do it.
[403] At the top sits the Board of Directors, holding overall responsibility, approving policies, setting risk tolerance, and reviewing them annually.
[413] Below the Board sits an executive Risk Management Committee: the chief executive and the heads of the credit, market and operational risk committees. It weighs liquidity risk and how it interacts with the other risks. Don't mix it up with the Board's own Risk Management Committee, the one from Module B.
[431] Third is ALCO, headed by the chief executive, the chairman and managing director, or an executive director.
[438] Its members are the heads of investment, credit, treasury, international banking, risk, and economic research. Fourth, an ALM support group prepares the reports and forecasts that ALCO works from.
[452] Farhan's Mid-Office numbers from our treasury classes feed straight into this table.
[457] The Board and ALCO get mixed up easily. The Board approves policies and limits; ALCO carries out the strategy and decides the mix and pricing.
[468] ALCO keeps the bank inside the Board's limits and decides the desired maturity profile, funding mix, deposit and loan pricing, cash-flow projections, stress tests, meaning what-if checks for a bad day, and transfer pricing policy.
[483] ALCO's role is among the most asked points in this lesson, once as a three-mark case.
[488] Watch the swaps examiners set: Board approval passed off as ALCO's job, or credit and operational risk policies slipped into ALCO's list.
[499] One current rule on deposit pricing, from one October twenty twenty-six: banks publish their deposit rates on their website in advance.
[507] A bulk deposit is one of three crore rupees or more. Its rate must be online by ten in the morning, with ten minutes' grace.
[515] And the rate is the same at every branch for similar deposits that day: no bargaining.
[521] Banks may also price bulk deposits by how fast they could run off, meaning leave the bank in a stress event, under the liquidity coverage ratio, LCR. So pricing reflects liquidity risk.
[535] Now meet Mr. Venkat, South Bank's treasury head. ALCO decides the strategy; Treasury runs the bank's central pool of funds and carries it out.
[545] Treasury holds the high quality liquid assets, HQLA, such as cash and unencumbered Government securities, carries out ALCO's decisions in Indian and foreign markets, gives market prices for pricing, and hedges only the mismatch left after natural offsets, where existing assets and liabilities already cancel each other out.
[568] Treasury's core functions have come as a plain theory question.
[571] Should Mr. Venkat remove every maturity mismatch?
[579] No. Earning on long loans from short deposits is how a bank makes money; the extra for lending longer is the term premium.
[588] And if you lock the bank's net worth against every rate move, yearly earnings start to swing instead. So the bank chooses a balance.
[597] To hedge what is left beyond the limits, Treasury uses tools from our derivatives classes. One line each.
[603] An interest rate swap closes a repricing gap over many periods. A forward rate agreement, over the counter, hedges one future period; an interest rate future does the same on an exchange, in standard sizes.
[617] For foreign-currency mismatches, a bank may use currency swaps, interest rate swaps, interest-rate caps and collars, meaning rate ceilings and bands, and forward rate agreements, under a policy top management approves, and the hedge may never be bigger or longer than what it covers.
[635] Careful with the initials: IRS here is the interest rate swap, while the IRS statement from earlier is the ladder of rate-sensitivity buckets.
[644] Three quick ones before we open the policies. One: who heads ALCO?
[654] The chief executive, the chairman and managing director, or an executive director. Two: by what time must bulk deposit rates go up each business day?
[667] By ten in the morning, with grace till ten past ten. Three: can a branch manager bargain a higher bulk rate for a big customer?
[680] No. Rates are uniform across branches for similar deposits on the same day.
[686] Three different jobs, then: the Board approves the policies and limits, ALCO steers the mix and pricing inside them, and Treasury executes and hedges what is left.
## Chapter 3 · The policy environment and market codes
[696] Before the policy folders open: which swap hedges a foreign-currency mismatch on the balance sheet?
[707] A currency swap. Now, Treasury doesn't take any of these calls off the cuff, every move sits inside a written policy.
[716] Most banks keep six written policies under one integrated risk policy: ALM, liquidity, investment, derivatives, foreign exchange and treasury, and transfer pricing.
[729] One line on each. The ALM policy sets ALCO's role, risk measures, pricing rules, and limits on earnings and net worth at risk.
[738] The liquidity policy sets risk tolerance, funding mix, short-term mismatch caps, stress tests, and the contingency funding plan, a written plan for a cash crunch.
[749] The Investment Policy covers objectives, permitted securities, dealing authority, issuer and duration limits, valuation, and half-yearly Board portfolio review.
[760] The derivative policy sets risk appetite and permitted products. A new product needs the chief compliance and chief risk officers' sign-off, then the Board's approval.
[770] The foreign exchange and treasury policy sets dealers' limits: positions held during the day and overnight, and the stop-loss, where a losing deal is cut.
[779] Careful here. Credit risk and operational risk have their own Board policies, watched by the Board's Risk Management Committee.
[787] They are not ALCO's. ALCO looks after cash and interest rates.
[792] The transfer pricing policy, decided by ALCO within the Board's risk tolerance, sets how money is priced between the bank's own units.
[802] Who approves the main risk policies, and how often must the Board review them?
[811] The Board or its committee approves them, and reviews liquidity and ALM policies at least annually.
[817] Dealers also follow two market codes: FIMMDA's, the Fixed Income Money Market and Derivatives Association, for bonds and rupee derivatives.
[827] And FEDAI's, the Foreign Exchange Dealers' Association of India, for foreign exchange.
[833] Two quick ones on the folders. One: how often must the Board review the liquidity policy and the cash-crunch plan?
[844] At least once a year. Two: whose code covers dealing in Government securities and rupee interest rate derivatives?
[856] FIMMDA's. FEDAI's code covers foreign exchange, built on the global code for foreign exchange markets.
[863] So six written policies approved by the Board and reviewed every year, with the FIMMDA and FEDAI market codes alongside them.
## Chapter 4 · Transfer pricing and mixed-risk case
[872] Now a bridge to the policies: a new over-the-counter derivative, a deal made directly between two parties, needs two senior officers to sign off first. Who gives final approval?
[888] The Board of Directors. Now, how does South Bank measure Divya's branch fairly when rates move?
[897] The tool is funds transfer pricing, FTP. Treasury, on paper, buys deposits from branches and sells funds to lending units at internal rates.
[909] Ownership sits at two levels: ALCO decides the transfer pricing policy, while Treasury runs it every day and sets the rates.
[917] In exam options you may see either; both are right at their level.
[921] And yes, transfer pricing itself has been asked.
[925] Banks usually build the transfer rate from three parts: the market rate for that tenor, liquidity and hedging costs, and the cost of reserves.
[933] That reserve cost comes from CRR, the cash reserve ratio, and SLR, the statutory liquidity ratio: money that earns little or nothing.
[943] Look at the big trap. After FTP, which risk stays with the lending branch, and which risks move to Treasury?
[955] Credit risk stays with the lending branch. Interest rate risk and liquidity risk move to Treasury.
[961] Now Divya's squeeze. Each deposit and loan was priced against the transfer rate of the day it was booked, so its slice stays the same.
[970] The rate fall lands on Treasury's slice, where the rate risk belongs. A loan repaid early simply stops earning her slice.
[978] Let us work one three-way split on South Bank's illustrative ten-crore-rupee book.
[983] Divya's deposit unit raises a three-year deposit at six point eight zero per cent. Treasury's three-year transfer rate is seven point six zero.
[992] Press seven point six zero minus six point eight zero equals. Zero point eight zero per cent: eight lakh rupees a year on ten crore.
[1001] The lending unit gives a five-year loan at ten point one zero per cent. Treasury's five-year transfer rate is eight point two zero.
[1009] Press ten point one zero minus eight point two zero equals. One point nine zero per cent: nineteen lakh rupees a year.
[1017] What stays with Treasury is the five-year transfer rate minus the three-year transfer rate.
[1023] Press eight point two zero minus seven point six zero equals. Zero point six zero per cent, or six lakh rupees a year.
[1031] Check both ways. Add the three slices: zero point eight, plus one point nine, plus zero point six.
[1038] That equals three point three zero per cent, or thirty-three lakh rupees.
[1043] Direct check: loan rate ten point one zero minus deposit rate six point eight zero equals three point three zero per cent. Both match.
[1053] A slice can even be negative: if a branch pays more for a deposit than its transfer rate, that branch loses on it.
[1061] Now your turn. Five-year FTP rises to eight point four zero, and the loan is ten point two zero.
[1068] Deposit stays six point eight zero, and three-year FTP stays seven point six zero. Find all three slices. Give the keys a go yourself before I go on.
[1090] Check your slices. Deposit unit: zero point eight zero. Lending unit: one point eight zero.
[1097] Treasury: zero point eight zero. Total spread: three point four zero per cent.
[1102] Watch the common error: subtracting the three-year transfer rate from the five-year loan gives two point six zero and hides Treasury's mismatch spread.
[1112] Back to Divya's case. Rates fell, borrowers repaid five-year loans early, and three-year depositors stayed locked in. Which risks hit together?
[1126] Three risks. First, the loan money comes back years early and must be lent again at lower rates: the borrower's option, and reinvestment risk.
[1136] Second, Treasury's cash plan is now wrong: liquidity risk. Third, old costly deposits against cheaper new loans squeeze the margin: interest rate risk.
[1147] When rates rise instead, the deposit side bites: replacing deposits costs more. That is refinancing risk.
[1155] With transfer pricing, remember two things: the margin splits three ways, and the branch keeps credit risk while rate and liquidity risk move to Treasury.
## Close
[1165] Quick two-part check before our case study. One: who approves the Liquidity Policy, and who decides the Transfer Pricing Policy?
[1178] The Board approves the Liquidity Policy; ALCO decides the Transfer Pricing Policy within Board risk tolerance.
[1185] Two: a fixed-rate deposit has four months left. Does it sit in the three-to-six-month bucket, or non-sensitive?
[1195] Over three to six months, by time left.
[1198] Now one full case, the many-step kind the recent papers set. South Bank's quarterly ALCO pack, in crore rupees: paid-up capital four hundred, free reserves six hundred, revaluation reserve two hundred, total assets twelve thousand five hundred.
[1215] In the one-to-twenty-eight-day rate bucket, rate sensitive assets are thirty-two hundred and rate sensitive liabilities thirty-eight hundred. In the eight-to-fourteen-day liquidity bucket, cumulative inflows are sixteen hundred and forty and cumulative outflows two thousand.
[1231] And a fresh fifty-crore book: a two-year deposit at six point four zero per cent against a two-year transfer rate of seven point one zero, and a four-year loan at nine point seven five against a four-year transfer rate of seven point nine zero.
[1247] Step one: work out the economic equity ratio, watching the capital lines.
[1261] Eight per cent. Net worth is four hundred plus six hundred, one thousand; the revaluation reserve stays out. One thousand, divide, twelve thousand five hundred, multiply, one hundred.
[1274] Step two: what is the one-to-twenty-eight-day gap, and what happens to net interest income if rates rise?
[1287] Minus six hundred crore: thirty-two hundred minus thirty-eight hundred. A negative gap, so if rates rise, liabilities reprice up first and net interest income falls.
[1298] Step three: what is the eight-to-fourteen-day mismatch as a share of outflows, and is it inside the cap? Try it on the calculator; stop the video if you need longer.
[1323] Minus three hundred and sixty crore, which is eighteen per cent of two thousand. The cap is fifteen per cent, three hundred crore, so South Bank is over by sixty crore and ALCO must act.
[1335] Step four: take that fifty-crore book, with deposit at six point four zero, loan at nine point seven five, and transfer prices of seven point one zero and seven point nine zero. Pause the video to work all three slices: split the margin three ways, in per cent and in lakh rupees a year.
[1369] Deposit unit: seven point one zero minus six point four zero, zero point seven zero per cent, thirty-five lakh. Lending unit: nine point seven five minus seven point nine zero, one point eight five per cent, ninety-two and a half lakh. Treasury: seven point nine zero minus seven point one zero, zero point eight zero per cent, forty lakh. Check it both ways: the three slices add to three point three five per cent, the same as nine point seven five minus six point four zero, and to one hundred sixty-seven and a half lakh.
[1403] Then seven questions, each in a form the papers use. One, three statements. Statement one: the Board approves the ALM policy and the overall risk tolerance. Statement two: ALCO decides product pricing and the funding mix. Statement three: ALCO approves the credit risk and operational risk policies. Which are correct?
[1431] One and two only. Credit and operational risk policies sit with the Board and its Risk Management Committee, not ALCO.
[1440] Two, an odd one out. Which is not a pillar of ALM: information systems, organisation, process, or credit rating migration?
[1453] Credit rating migration. The three pillars are information systems, organisation and process.
[1460] Three, no options. Cumulative outflows in the two-to-seven-day bucket are four thousand crore. What is the largest net cumulative negative mismatch allowed?
[1477] Four hundred crore: ten per cent of four thousand.
[1479] Four, no options. In the three-to-six-month bucket, rate sensitive assets are twenty-four fifty crore and liabilities twenty-one hundred. What is the gap, and does net interest income rise or fall if rates drop?
[1501] Plus three hundred and fifty crore, and net interest income falls. With a positive gap, more assets than liabilities reprice down when rates drop.
[1511] Five, a branch moment. A company treasurer offers five crore for a one-year deposit and asks the branch manager for a quarter per cent above the website rate. Can the manager agree?
[1526] No. Five crore is a bulk deposit, and from October twenty twenty-six its rate is the one published that morning, the same at every branch, with no negotiation.
[1537] Six, three statements. One: Treasury removes every maturity mismatch. Two: Treasury may use an exchange-traded interest rate future to hedge a standard future rupee rate gap. Three: a foreign-currency hedge may be larger than the exposure. Which one is correct?
[1560] Only two. Treasury hedges only what is left after natural offsets, and a foreign-currency hedge can never exceed the underlying.
[1568] Seven. A three-year loan at nine point five zero per cent, three-year transfer rate seven point eight zero. What is the lending unit's spread, and which risk stays with the branch?
[1585] One point seven zero per cent, and the credit risk stays with the branch. Rate and liquidity risk move to Treasury.
[1592] Tell Divya, in a few words each, what the five parts of today's map do.
[1602] Check your five: ALM's goals and why now, ALCO, Treasury, the six policies, and FTP.
[1609] You can now explain ALM's role, separate the Board, ALCO and Treasury, list six policies and two codes, and split a margin three ways.
[1620] One practice split before next time: a six per cent deposit and a nine point eight per cent loan.
[1626] Use seven per cent for three-year FTP and seven point five per cent for five-year FTP, and bring the three slices next class.
[1634] Next class moves to loan quality, tracing when a missed instalment turns an account into SMA, special mention account, and then NPA, non-performing asset.
[1646] Draw those three slices once more. Next class we go to a branch and follow a loan from its first missed day.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
