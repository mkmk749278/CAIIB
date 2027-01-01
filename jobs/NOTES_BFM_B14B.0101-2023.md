# Write the notes of one class: CAIIB Bank Financial Management · class B14b: NSFR and the monitoring tools · 2027-01-01 20:23 IST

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
"id": "B14b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
## Warm-up & Homework Check (0:00 – 1:15)
[0] Your bank just passed the thirty-day liquidity test, yet suppose funding markets stay tight for an entire year while you are funding ten-year home loans with three-month wholesale deposits.
[12] Can a bank clear the thirty-day Liquidity Coverage Ratio and still sit on a fragile one-year funding mismatch?
[23] Yes, easily. That is why Basel Three paired the thirty-day shield with a one-year structural ratio: the Net Stable Funding Ratio, or NSFR.
[35] Your run-off table from last class, please. Which rates changed in April twenty twenty-six, and what are the two caps on Level two HQLA?
[51] Digital retail deposits, seven point five and twelve point five percent. Non-financial entities, forty. And Level two at forty percent overall, with Level two-B at fifteen.
[63] Tonight finishes both liquidity and Module B with three pieces: the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the seven Basel Three Liquidity Returns.
## Opening & Branch Moment (1:15 – 2:30)
[76] Start with the formula: Available Stable Funding, the sticky money your bank holds, divided by Required Stable Funding, the sticky funding your assets demand over one year, must reach at least one hundred percent.
[89] The goal of NSFR is to keep a stable funding profile over a one-year horizon and reduce, never increase, over-reliance on short-term wholesale borrowing. Unlike CRR or SLR, NSFR is never expressed as a percentage of Demand and Time Liabilities, DTL, or NDTL.
[109] The NSFR formula, its one hundred percent floor, and direct ASF-divided-by-RSF sums have shown up across December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five papers.
[123] Watch two common traps: multi-statement questions flip reduce to increase on wholesale reliance or swap RSF for NDTL, while no-options numericals expect exact rounding to two decimal places.
[137] One date the exam asks: NSFR took effect in India on the first of October, twenty twenty-one. Basel's target was twenty eighteen, and COVID nineteen pushed RBI's April twenty twenty and April twenty twenty-one dates further.
## Chapter 1 · NSFR Formula, Applicability & ASF Factors (2:30 – 6:00)
[151] NSFR applies to Scheduled Commercial Banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, at both solo and consolidated levels, plus foreign bank branches operating in India.
[165] Now open the numerator: Available Stable Funding, or ASF, multiplies your capital and liabilities by stability weights over a one-year horizon.
[175] At the top, one hundred percent ASF goes to regulatory capital, excluding Tier two instruments maturing under one year, and to all liabilities with residual maturity of one year or more.
[188] For deposits under one year, stable retail and Small Business Customer deposits get ninety-five percent ASF, while less stable retail and Small Business Customer deposits get ninety percent.
[200] Next is the fifty percent ASF slab: unsecured non-financial corporate funding under one year, operational deposits kept for clearing, custody, or cash management, sovereign or public-sector funding under one year, and other wholesale funds maturing between six months and one year.
[218] At the bottom, zero percent ASF goes to funding under six months from financial institutions or RBI, as well as net derivative liabilities, meaning mark-to-market dues owed on swaps or forwards, because short-term market money can vanish quickly.
[234] Quick check: another bank places a nine-month wholesale deposit with you. Does it earn zero percent or fifty percent ASF?
[246] Fifty percent, because its residual maturity sits between six months and one year.
[252] Watch one sharp RBI carve-out on institutional borrowings: for banks, financial institutions, and RBI, ASF is zero percent under six months, fifty percent from six months to under one year, and one hundred percent at one year or more. However, refinance from India's five national development banks, NABARD, SIDBI, NHB, EXIM Bank, and NaBFID, earns fifty percent ASF for any maturity under one year, even below six months.
[282] December twenty twenty-four asked exactly that, an eight-month NABARD refinance at fifty percent.
[289] Examiners plant an eight-month inter-bank loan to test the six-month line, and a NABARD or SIDBI refinance to check whether you remember it earns fifty percent either way.
[299] One quick check before we flip to assets: does a four-month inter-bank deposit earn fifty percent ASF or zero percent?
[311] Zero percent, because regular financial-institution funding under six months gets zero stable-funding credit.
[317] One-year horizon, one hundred percent floor, effective first October twenty twenty-one. ASF steps one hundred, ninety-five, ninety, fifty, zero, and national development banks under one year always get fifty.
## Chapter 2 · RSF Factors & Off-Balance-Sheet Items (6:00 – 9:30)
[331] Now flip the balance sheet to the denominator: Required Stable Funding, or RSF. Before we open the asset weights, from what date did NSFR take effect in India?
[346] First of October, twenty twenty-one.
[348] Required Stable Funding looks at your assets: the harder an asset is to turn into cash over a year, the higher the RSF weight it demands.
[358] Specifically, RSF is driven by both the liquidity characteristics and the residual maturity of a bank's on-balance-sheet assets and off-balance-sheet exposures, never by regulatory capital alone.
[371] In incorrect-statement questions, watch for a distractor claiming RSF depends solely on regulatory capital without looking at asset liquidity or maturity.
[382] Walk up the RSF ladder in two halves. First, the low-weight liquid end: cash, total CRR including both mandatory and excess balances, and RBI claims under six months like overnight Standing Deposit Facility balances get zero percent RSF; unencumbered Level one bonds get five percent.
[403] Short-term financial-institution loans under six months secured by Level one assets get ten percent RSF; Level two-A assets and other financial-institution loans under six months get fifteen percent.
[416] Quick breather on that liquid half before we climb to loans: does mandatory CRR take zero percent or five percent RSF?
[429] Zero percent. Unlike LCR, NSFR puts all CRR, both mandatory and excess, in the zero percent slab. Now step up to the lending half.
[440] Fifty percent covers Level two-B assets, financial-institution loans of six months to under one year, and performing non-HQLA loans under one year. Next, sixty-five percent covers unencumbered loans of one year or more with risk weight up to thirty-five percent, like qualifying home loans.
[459] Performing loans of one year or more with risk weight above thirty-five percent, gold, non-HQLA securities of one year or more, and upfront cash security, called initial margin, posted to a central counterparty clearing house, or CCP, take eighty-five percent. At the top, non-performing assets, fixed assets, and assets encumbered for one year or more take one hundred percent.
[485] Put one more item in that one hundred percent RSF bucket: all loans granted to other financial institutions with residual maturity of one year or more, such as an eighteen-month inter-bank or NBFC term loan, because long-term financial-sector lending is treated as illiquid structural exposure.
[503] June twenty twenty-five went through that one hundred percent list, one-year-plus loans to financial institutions included.
[511] Keep the contrast sharp: a one-year-plus loan to a financial institution takes one hundred percent RSF, whereas a one-year-plus performing loan to a non-financial corporate takes eighty-five percent.
[524] Do not miss off-balance-sheet exposures: irrevocable or conditionally revocable credit and liquidity facilities carry five percent RSF, while trade-finance guarantees and letters of credit carry three percent.
[538] And a credit line that the bank may cancel at any time, without a reason? You might expect zero. Here it is five percent too.
[547] Two more surprises carry the full one hundred percent. One: restructured loans, even if the bank still calls them standard, when they need extra provision or a higher risk weight. Two: assets that are pledged for a year or longer, because the bank cannot use them.
[564] What if the asset is pledged for a shorter time? Below six months, you treat it as if it were free. From six months up to a year, it gets at least fifty percent.
[574] Just listen along to a quick worked sum so you see how both sides fit together, no calculator needed yet. On liabilities: two hundred crore capital at one hundred percent, five hundred crore stable retail deposits at ninety-five percent, three hundred crore corporate deposits at fifty percent, and one hundred crore short inter-bank debt at zero percent.
[596] That gives Available Stable Funding of two hundred plus four hundred and seventy-five plus one hundred and fifty plus zero, or eight hundred and twenty-five crore.
[607] On assets: one hundred crore cash at zero percent, two hundred crore Level one bonds at five percent, and six hundred crore low-risk-weight mortgages at sixty-five percent.
[619] Add two hundred crore fixed assets at one hundred percent, and two hundred crore committed credit lines at five percent.
[626] Required Stable Funding totals zero plus ten plus three hundred and ninety plus two hundred plus ten, or six hundred and ten crore. Dividing eight hundred and twenty-five by six hundred and ten times one hundred gives one hundred and thirty-five point two five percent, safely above the one hundred percent floor.
[648] Quick check: does the five percent off-balance-sheet RSF factor belong to a committed credit line or a trade bank guarantee?
[660] The committed credit line. Trade guarantees and letters of credit carry three percent.
[665] One more on RSF: what weight applies to unencumbered residential mortgages of one year or more with risk weight up to thirty-five percent?
[679] Sixty-five percent RSF.
[681] The RSF ladder once more: zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
[700] Now let us work a full Coastal Bank case step by step. Grab a scratchpad or pause whenever you want; we will compute ASF first and RSF second.
[710] Step one, Coastal Bank's liabilities: four hundred and fifty crore of regulatory capital over one year, one thousand two hundred crore of less stable retail deposits under one year, a three hundred crore nine-month refinance from SIDBI, and two hundred and fifty crore of three-month inter-bank deposits.
[730] What is Coastal Bank's total Available Stable Funding in crore?
[751] One thousand six hundred and eighty crore. Capital gives four hundred and fifty; less stable retail is one thousand two hundred times zero point nine zero, or one thousand and eighty; nine-month SIDBI refinance is three hundred times zero point five zero, or one hundred and fifty; three-month inter-bank gets zero. Adding four hundred and fifty plus one thousand and eighty plus one hundred and fifty gives one thousand six hundred and eighty crore ASF.
[781] Step two, Coastal Bank's assets in two quick chunks. First, one hundred and eighty crore of total CRR at zero percent, four hundred crore of unencumbered Level one government securities at five percent, and one thousand crore of two-year performing corporate loans at one hundred percent risk weight, which take eighty-five percent RSF.
[807] Second, add a five hundred crore eighteen-month loan to an NBFC at one hundred percent RSF, and three hundred crore of off-balance-sheet trade letters of credit at three percent. What is total Required Stable Funding in crore?
[840] One thousand three hundred and seventy-nine crore. Total CRR is zero; Level one is four hundred times zero point zero five, or twenty; corporate loans are one thousand times zero point eight five, or eight hundred and fifty; the eighteen-month NBFC loan is five hundred; trade letters of credit are three hundred times zero point zero three, or nine. Adding twenty plus eight hundred and fifty plus five hundred plus nine gives one thousand three hundred and seventy-nine crore RSF.
[872] Step three: divide one thousand six hundred and eighty crore ASF by one thousand three hundred and seventy-nine crore RSF and multiply by one hundred. What is Coastal Bank's NSFR to two decimal places, and does it comply?
[899] One hundred and twenty-one point eight three percent, which complies comfortably with the one hundred percent floor.
[905] Step four, stress twist: suppose Coastal Bank replaces four hundred crore of less stable retail deposits with four hundred crore of three-month inter-bank funding. What is the new NSFR and compliance status?
[935] Ninety-five point seven two percent, breaching the floor with a fifty-nine crore shortfall. Replacing four hundred crore at ninety percent with zero percent loses four hundred times zero point nine zero, or three hundred and sixty crore of ASF, dropping ASF to one thousand three hundred and twenty crore. Dividing one thousand three hundred and twenty by one thousand three hundred and seventy-nine times one hundred gives ninety-five point seven two percent.
## Chapter 3 · Five Monitoring Tools & Basel III Returns (BLR-1 to BLR-7) (9:30 – 13:15)
[963] Now let us finish with RBI's five liquidity monitoring tools and seven Basel Three Liquidity Returns.
[970] Beyond LCR and NSFR, RBI prescribes five liquidity monitoring tools to spot funding stress early.
[978] Tool one is Contractual Maturity Mismatch through the Structural Liquidity Statement; tool two is Concentration of Funding above one percent of total liabilities, reported in Basel Three Liquidity Return two, or BLR two.
[993] Tool three tracks Available Unencumbered Assets in BLR three; tool four tracks LCR by Significant Currency, defined as five percent or more of total liabilities, in BLR four.
[1005] Tool five monitors market-related warning signals, such as equity prices and credit spreads, in BLR five.
[1013] Now line up all seven Basel Three Liquidity Returns with their exact cycles and deadlines.
[1018] Five returns are filed monthly within fifteen days of month-end: BLR one for LCR, BLR two for funding concentration, BLR four for currency LCR, BLR five for market tools, and BLR six for intraday liquidity.
[1036] Only two returns are filed quarterly within twenty-one days of quarter-end: BLR three for available unencumbered assets and BLR seven for NSFR.
[1047] And what must the public see? The bank publishes its LCR for all four quarters in its yearly accounts, and its NSFR together with its results, or as a clear link on its website.
[1059] That gives you the easiest shortcut on the exam: just remember the quarterly pair is three and seven, and every other BLR return runs monthly within fifteen days.
[1070] Quick check: what share of total liabilities defines a significant currency in BLR four?
[1081] Five percent or more of aggregate liabilities.
[1084] Compare that with our earlier Structural Liquidity Statement class: do overseas SLS currency controls and BLR four use the exact same currency threshold?
[1098] No. Overseas SLS uses ten percent of the consolidated overseas balance sheet, whereas BLR four uses five percent of total liabilities.
[1107] And which two Basel Three Liquidity Returns are filed quarterly within twenty-one days?
[1117] BLR three for available unencumbered assets and BLR seven for NSFR.
[1123] So BLR three and seven go quarterly in twenty-one days; the other five go monthly in fifteen. BLR two flags one percent concentration and BLR four flags five percent foreign currency.
## Chapter 4 · Key Exam Traps & Interdependent Items (13:15 – 14:45)
[1136] Before our final Module B exam round, let us fill in what sits inside those individual BLR returns. First, which BLR return tracks intraday liquidity?
[1151] BLR six, filed monthly within fifteen days.
[1155] Under BLR two, banks list every funding counterparty, instrument, or currency exceeding one percent of total liabilities, catching single-source rollover risk early.
[1166] Under BLR three, available unencumbered assets are reported by currency and value after deducting central-bank safety haircuts, showing real borrowing headroom.
[1177] BLR five tracks market signals: the bank's own share price, funding rates on its long-term bonds and certificates of deposit, and any liquidity rule breach.
[1187] BLR six captures daily intraday peak usage, start-of-day available intraday liquidity, time-specific obligations, and total payment throughput settled through RBI's Real Time Gross Settlement system, RTGS, and the Clearing Corporation of India, CCIL.
[1205] Step back and look at how the two Basel ratios lock together: LCR stops a thirty-day run with liquid assets, while NSFR stops a bank from funding long-term illiquid loans with fragile short-term wholesale borrowing over a full year.
[1221] Both ratios apply equally to foreign banks operating through branches in India, and genuine operational deposits for clearing, custody, and cash management earn fifty percent ASF rather than zero.
[1234] All seven BLR returns are submitted through RBI's Centralised Information Management System, or CIMS, supervisory portal within fifteen days for monthly filings and twenty-one days for quarterly filings.
[1248] Three quick checks before our final exam round. First: what RSF factor applies to trade-finance letters of credit?
[1260] Three percent.
[1261] Second: what threshold triggers BLR two funding concentration reporting?
[1270] Any single counterparty, instrument, or currency exceeding one percent of total liabilities.
[1277] Third: under NSFR, does zero percent RSF apply to excess CRR only or total CRR?
[1288] Total CRR, covering both mandatory and excess balances.
[1293] LCR guards thirty days with excess CRR only; NSFR guards one year with zero RSF on all CRR. SLS tracks ten percent overseas currency while BLR four tracks five percent of total liabilities. Two pairs, and the exam loves to mix them.
## Practice, Module B Wrap-up & Homework (14:45 – 16:30)
[1312] Now our final past-exam round of seven questions for Module B. Question one, three statements on NSFR. Statement one: it measures stable funding over a one-year horizon. Statement two: it was implemented in India from the first of April, twenty twenty-one. Statement three: its minimum requirement is one hundred percent. Which statements are correct?
[1349] One and three. Statement two is false because NSFR took effect in India on the first of October, twenty twenty-one.
[1357] Question two: a bank borrows two hundred and forty crore from NHB with a residual maturity of seven months. What ASF factor applies, and how much ASF does it contribute?
[1379] Fifty percent ASF, contributing one hundred and twenty crore, because funding under one year from a national development bank like NHB always gets fifty percent.
[1390] Question three: which of these four assets does not attract a one hundred percent RSF factor: a non-performing loan, bank premises, a fifteen-month loan to another bank, or a two-year performing corporate loan at one hundred percent risk weight?
[1416] The two-year performing corporate loan, which carries an eighty-five percent RSF factor, whereas NPAs, fixed assets, and loans of one year or more to financial institutions all carry one hundred percent.
[1429] Question four, no-options numerical: a bank reports Available Stable Funding of nine hundred and twenty crore and Required Stable Funding of eight hundred crore. What is its NSFR to two decimal places, and does it comply?
[1454] One hundred and fifteen point zero zero percent, compliant. Dividing nine hundred and twenty by eight hundred times one hundred gives one hundred and fifteen percent, well above the one hundred percent floor.
[1467] Question five: what RSF factor applies to gold held by the bank, and what factor applies to a performing two-year retail loan at seventy-five percent risk weight?
[1483] Eighty-five percent for both.
[1485] Question six is a small case. A bank has six hundred crore of stable retail deposits and one hundred and forty crore of ten-month funding from companies. Its Required Stable Funding is seven hundred crore. What is its NSFR to two decimal places?
[1518] Ninety-one point four three percent, non-compliant. Six hundred times zero point nine five is five hundred and seventy crore, plus one hundred and forty times zero point five zero is seventy crore, giving six hundred and forty crore ASF. Dividing six hundred and forty by seven hundred times one hundred equals ninety-one point four three percent.
[1539] Question seven, spot the false statement: Option A, BLR seven is quarterly; Option B, BLR six for intraday liquidity is monthly; Option C, BLR three for available unencumbered assets is monthly. Which option is not true?
[1567] Option C is not true. BLR three is quarterly within twenty-one days, paired with BLR seven.
[1574] The last map of the module. Start with NSFR: what horizon, what floor, and how does ASF step down?
[1590] One year at a one hundred percent floor from first October twenty twenty-one, with ASF stepping down from one hundred to ninety-five, ninety, fifty, and zero, and national development banks always at fifty under one year. And the RSF side?
[1612] RSF runs zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees. Which returns, how often, and which pairs must stay apart?
[1638] BLR three and seven go quarterly in twenty-one days while the other five go monthly in fifteen. And the two pairs: excess CRR for thirty-day LCR versus all CRR for one-year NSFR, and ten percent overseas SLS versus five percent BLR four.
[1658] Every single topic of Module B is now complete, from risk fundamentals and Basel capital stacks through market, credit, operational, and liquidity risk, and our Module B revision class comes next to pull the whole map together with the high-yield traps.
[1674] And one clean index card for your wallet: the seven BLR returns with their cycles and deadlines.
[1681] That was the hardest module of this paper, and you've finished it. Be genuinely proud. Take a well-earned evening off, and then we pull the whole module together in one sitting.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
