# Write the notes of one class: CAIIB Bank Financial Management · class B11: SMA, EWS, Large Exposures Framework and Loan Review Mechanism · 2027-01-01 20:23 IST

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
"id": "B11", "video" and "rule" exactly as: {"video": "AYfIWm5iXbA", "rule": "Rules as at 31 December 2026"}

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
[0] Last class we measured credit risk. Tonight we open the branch loan files to see how a bank controls it before and after disbursement.
[10] First, the Altman Zed-score from last class. The five ratios were zero point zero five, zero point one zero, zero point zero five, zero point five zero and zero point nine zero. Multiply each by its weight and add them up. What total do you get?
[34] The five products are zero point zero six, zero point one four, zero point one six five, zero point three, and zero point nine, and together they make one point five six five.
[47] Because one point five six five sits below one point eight one, that borrower lands squarely in the Distress Zone.
[54] One quick warm-up from last class: does bank capital cover Expected Loss, or Unexpected Loss?
[65] Unexpected Loss, while Expected Loss sits in loan pricing and provisions.
[70] Tonight's rules are daily branch bread and butter, and exam favourites too: Special Mention Account buckets, Large Exposure limits, and Loan Review Mechanism.
[81] Tonight we follow one loan file, spot early stress before default, guard the whole portfolio, and end with a review by someone who never sold the loan.
## Opening
[91] Picture a credit reviewer opening Tirupur Textiles' forty-crore loan file six months after sanction.
[98] Three warning lights flash immediately: stock statements are four months old, temporary overdrafts keep repeating, and operating margins have slipped.
[108] The borrower has not crossed the ninety-day overdue mark yet. Should the branch wait for the formal ninety-day NPA tag, or intervene well before default?
## Chapter 1 · Transaction-level credit risk policies
[122] Hold that file in mind; we will come back to Tirupur Textiles right after we lock in the pre-sanction controls. Credit risk control begins at the transaction level, before a single rupee leaves the bank.
[134] Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow the two thousand two Guidance Note on Credit Risk Management.
[147] Rule one is independent, objective credit appraisal: a bank cannot lean on appraisal reports prepared by outside consultants, especially the borrower's own in-house consultants.
[160] For infrastructure projects, banks must run sensitivity tests for time delays and cost overruns, and confirm promoter equity is genuine rather than parent debt disguised as project equity.
[172] Loan policies must also require Credit Information Reports from credit bureaus and a twenty-digit Legal Entity Identifier, LEI, for non-individual borrowers.
[184] At what aggregate banking exposure does that twenty-digit LEI become mandatory for non-individual borrowers: one crore, or five crore?
[198] Five crore and above. Without a valid LEI, a bank cannot sanction new limits, renew existing limits, or grant enhancements.
[208] The Board-approved Loan Policy sets prudential benchmarks too: ratios like debt-to-equity and debt service coverage, plus exposure, industry, and maturity ceilings.
[219] A deviation from policy is allowed only where the Loan Policy explicitly permits it and the designated higher authority approves it.
[227] Above a specified loan threshold, no single officer sanctions alone: an Approval Grid or Committee of at least three or four officers decides, with approval authority escalating as loan size or risk rating worsens.
[242] That Approval Grid must invariably include one officer from the Credit Risk Management Department, CRMD, carrying zero volume and zero profit targets.
[252] A proposal cannot pass without majority agreement on creditworthiness, and any dissenting view must be placed on record.
[260] Watch a common branch misconception: people assume internal credit ratings are updated only when a loan comes up for annual renewal.
[268] Under RBI norms, internal credit ratings must be reviewed quarterly or at least half-yearly, and invariably delinked from regular loan renewal, with shorter cycles for weaker borrowers.
[280] Remember also that assigning a rating and approving it must stay segregated, and loan pricing follows the rating through risk-based pricing and RAROC, risk-adjusted return on capital.
[292] Risk-based pricing builds the interest rate from expected loss probability, the bank's required return on capital, and its margin, factoring in rating, tenor, collateral, and guarantees.
[304] If an A-rated company and a B-rated company both borrow ten crore, the B-rated borrower pays a higher spread so the bank never underprices risk just to win market share.
[316] A December twenty twenty-three exam question listed pricing inputs and slipped in operating income as a decoy: operating income is not a risk-based pricing factor.
[326] Test yourself on three single-loan rules. One: can a bank rely on a credit appraisal written by the borrower's outside consultant?
[339] No, appraisal must be independent. Two: at what aggregate exposure is a twenty-digit LEI mandatory for non-individual borrowers?
[352] Five crore and above. Three: can the CRMD officer sitting on an Approval Grid carry a branch loan-growth target?
[365] No, that CRMD officer must have zero volume and zero profit targets.
[370] Before the money goes out, then: appraise independently, require a twenty-digit LEI at five crore and above, seat a target-free CRMD officer on the Approval Grid, and review internal ratings quarterly or half-yearly delinked from renewal.
## Chapter 2 · Post-disbursement monitoring, EWS, and SMA
[387] Now step past disbursement into post-sanction monitoring. Quick check first: can a branch renew a six-crore corporate limit without a valid LEI?
[401] No, LEI is mandatory from five crore upward. Now return to Tirupur Textiles' file.
[408] Waiting for the ninety-day NPA tag means acting after the damage is done; real credit control lives in active post-disbursement monitoring, including industry studies, site visits, and at least quarterly management reviews of weak accounts.
[423] Start with working-capital discipline: drawing power must be calculated from current stock statements not older than three months.
[431] Any outstanding based on a four-month-old stock statement, like Tirupur Textiles, is already deemed irregular.
[438] Regular and ad-hoc credit limits must be reviewed within three months of their due date; if a limit stays unreviewed for one hundred and eighty days, the account turns NPA.
[449] Check current-account discipline too: where total banking-system exposure is ten crore or more, only banks holding at least a ten percent share may run current or overdraft accounts, while non-eligible banks may keep only collection accounts that remit funds within two working days.
[466] And on the working-capital side, once fund-based limits reach one hundred and fifty crore or more, at least sixty percent must be drawn as a working capital loan component.
[477] Next come Early Warning Signals, EWS. Under RBI's July twenty twenty-six Fraud Risk Management Directions, the Board's Risk Management Committee oversees the EWS framework and approves the alert indicators.
[491] Every EWS alert must be examined within a turnaround time of preferably thirty days or less.
[498] If EWS triggers raise fraud suspicion, the bank tags the account as a Red Flagged Account, RFA. Any account can be red-flagged regardless of its loan size.
[509] However, if aggregate fund and non-fund exposure is three crore or more, the bank must report the RFA on CRILC, RBI's Central Repository of Information on Large Credits, within seven days, and ordinarily finish deciding fraud or lifting the flag within one hundred and eighty days.
[529] Alongside EWS sits Special Mention Account, SMA, classification, tagged immediately on default at day-end to catch incipient stress early.
[540] For term loans and non-revolving facilities, SMA-zero covers one to thirty days overdue, SMA-one covers thirty-one to sixty days, and SMA-two covers sixty-one to ninety days.
[553] Watch the revolving-credit trap that trips up even seasoned officers: does a cash credit or overdraft account have an SMA-zero bucket?
[566] No. Cash credit and overdraft accounts skip SMA-zero completely and start at SMA-one after staying continuously over limit or drawing power for more than thirty days up to sixty days, followed by SMA-two from sixty-one to ninety days.
[583] For borrowers with aggregate exposure of five crore and above, banks report SMA status monthly and defaults weekly every Friday to CRILC.
[593] Once default occurs, a thirty-day Review Period begins: lenders sign an Inter-Creditor Agreement, a joint resolution pact backed by seventy-five percent of lenders by value and sixty percent by number, and for large accounts of one thousand five hundred crore and above, the Resolution Plan must be implemented within one hundred and eighty days.
[614] Keep three rupee thresholds cleanly separated on exam day: three crore triggers seven-day CRILC reporting for Red Flagged Accounts; five crore, sometimes written as fifty million, triggers mandatory LEI and monthly or Friday CRILC SMA reporting; and ten crore triggers the ten-percent-share current-account rule.
[636] And lock in the revolving-credit rule: cash credit and overdraft accounts never have an SMA-zero bucket.
[643] One regulatory timeline note: RBI's Expected Credit Loss Directions issued in April twenty twenty-six replace the twenty twenty-five asset-classification rules from first April twenty twenty-seven, so as at thirty-first December twenty twenty-six they are issued and coming.
[660] Picture three quick files on your branch desk. First, a borrower brings in a four-month-old stock statement. What is the maximum age allowed for drawing power?
[674] Three months. Second, your branch red-flags a four-crore account for fraud suspicion. Within how many days must it go on CRILC?
[687] Seven days. Third, a cash credit account stays over drawing power for twenty days straight. Which SMA bucket is it in?
[699] None, because cash credit has no SMA-zero bucket; SMA-one begins only after thirty days.
[707] After the money goes out: stock statements stay within three months, EWS alerts get examined within thirty days, RFAs at three crore go to CRILC within seven days, monthly CRILC reporting starts at five crore, and revolving cash credit has no SMA-zero.
## Chapter 3 · Portfolio-level control, concentration, and active management
[726] Now zoom out from one loan file to the entire credit portfolio. One fast threshold check: does monthly CRILC SMA reporting start at three crore, or five crore?
[742] Five crore, while three crore is the RFA reporting line. Now look at the whole loan book.
[749] Counting NPAs at year-end tells you what already broke; true portfolio control starts with rating migration.
[755] CRMD tracks upward and downward rating migration across internal grades every quarter or half-year to spot quiet portfolio erosion well before accounts turn bad.
[767] Next come portfolio ceilings: caps on aggregate exposure in lower rating grades, industry and sector limits, and sub-limits on unsecured consumer credit.
[778] Banks also cap exposure to REITs, Real Estate Investment Trusts, at ten percent of eligible capital, and hold aggregate Capital Market Exposure within forty percent of eligible capital, with direct investment capped at twenty percent.
[791] Under RBI's twenty twenty-five Concentration Risk Management Directions, the Large Exposures Framework, LEF, caps single and connected-group borrowers strictly against Tier One capital.
[804] Any exposure at ten percent or more of Tier One capital is defined as a Large Exposure. What is the normal ceiling for a single counterparty?
[817] Twenty percent of Tier One capital, though the Board may allow an extra five percent in exceptional circumstances, taking it to twenty-five percent.
[825] For a group of connected counterparties, linked by more than fifty percent voting control or economic interdependence such as half or more of receipts or spending, the ceiling is twenty-five percent of Tier One capital.
[838] Ignore older textbooks quoting fifteen percent single and forty percent group limits of total capital funds: RBI replaced those old exposure norms in April twenty nineteen.
[850] Examiners still plant fifteen percent, forty percent, or total capital funds as distractors; always anchor current LEF ceilings at twenty and twenty-five percent of Tier One capital only.
[862] Try a quick mental figure: a bank has Tier One capital of eight thousand crore. What is its normal twenty percent single-borrower limit?
[876] One thousand six hundred crore, with exceptional Board approval able to stretch it up to twenty-five percent, or two thousand crore.
[884] Does the limit apply to everybody? Think of the biggest borrower in the country, the Government of India. If the twenty percent ceiling applied there, no bank could keep its SLR bonds. So exposures to the Government of India, the State Governments and the RBI stay outside. So do loans that the Government of India fully guarantees.
[905] Money that banks lend each other within the day is outside too, and so are food credit and the deposits kept with NABARD or SIDBI for a priority sector shortfall.
[916] And a finance company, an NBFC? It is inside, and RBI holds one company to twenty percent of Tier One capital. A gold loan company is much tighter, seven point five percent. That is a separate, older rule, so it is still written on capital funds.
[934] Check yourself. One company borrows with a full guarantee of the Government of India. Does it eat into the bank's large exposure limit?
[947] Outside. Principal and interest are both guaranteed, so for this limit the bank is looking at the Government, not at the company.
[956] Now watch a subtle diversification trap: suppose a bank lends to one steel company and one cement company owned by completely different promoters.
[966] On paper that looks diversified, yet if both depend heavily on government infrastructure spending, a budget slowdown hits both at once. That shared sensitivity is portfolio correlation.
[979] Banks also run macro-economic stress tests to uncover hidden correlation, and use Credit VaR, typically at ninety-nine percent confidence over one year, to estimate extreme unexpected losses in a bad year beyond normal Expected Loss.
[996] Rather than holding every loan passively to maturity, banks also practise active credit portfolio management by selling, securitising, or hedging loans.
[1010] Three forces drive active management: top corporate borrowers raise money directly in bond markets, concentrations build up inside banks, and thinner margins demand sharper capital use.
[1023] The main active tools are secondary-market loan sales, securitisation, and credit derivatives, and we will open securitisation and credit derivatives in our next class.
[1034] Before we run a Large Exposures case, confirm two quick numbers. First, are LEF ceilings measured on Tier One capital, or total capital?
[1047] Tier One capital. And what is the normal ceiling for a connected group of borrowers?
[1056] Twenty-five percent of Tier One capital. One last concept check: does lending to two different industries with different promoters guarantee zero correlation?
[1070] No, shared macro drivers like government capex or interest rates can pull both down together.
[1076] For the whole book: track rating migration, and watch for shared macro correlation. Cap single counterparties at twenty percent and connected groups at twenty-five percent of Tier One capital, never old fifteen or forty percent of capital funds.
[1094] Now work a four-step Large Exposures branch case where you derive every number step by step. Take a bank with paid-up equity capital of four thousand two hundred crore, statutory and free reserves of two thousand eight hundred crore, and Tier Two capital of two thousand five hundred crore.
[1112] The bank lends to Alpha Steel Limited and to Beta Power Limited, in which Alpha Steel holds a sixty percent controlling stake. We will bring in each borrower's exposure at the step you need it.
[1124] Step one: derive the bank's Tier One capital base for Large Exposures limits from paid-up equity four thousand two hundred crore, free reserves two thousand eight hundred crore, and Tier Two two thousand five hundred crore.
[1147] Four thousand two hundred plus two thousand eight hundred equals seven thousand crore of Tier One capital; ignore the two thousand five hundred crore of Tier Two capital completely.
[1157] Step two: Alpha Steel has a one thousand one hundred crore term loan plus four hundred and fifty crore of guarantee exposure after conversion factors. Find Alpha Steel's total exposure and compare it with the normal twenty percent limit on seven thousand crore Tier One.
[1190] Alpha Steel's total exposure is one thousand one hundred plus four hundred and fifty, or one thousand five hundred and fifty crore. Twenty percent of seven thousand is one thousand four hundred crore, so Alpha Steel sits one hundred and fifty crore above the normal limit, needing exceptional Board approval while staying inside the twenty-five percent maximum of one thousand seven hundred and fifty crore.
[1215] Step three: because Alpha Steel owns sixty percent of Beta Power, they form a connected group. Beta Power has a three hundred crore loan. Add it to Alpha Steel's one thousand five hundred and fifty crore and find by how many crore the group breaches the one thousand seven hundred and fifty crore ceiling.
[1244] One thousand five hundred and fifty plus three hundred equals one thousand eight hundred and fifty crore, which breaches the one thousand seven hundred and fifty crore ceiling by one hundred crore. On a calculator, one thousand eight hundred and fifty divided by seven thousand works out to twenty-six point four three percent of Tier One capital.
[1264] Step four: what is the ten percent Large Exposure threshold on seven thousand crore Tier One, and is Beta Power's three hundred crore loan a standalone Large Exposure?
[1286] Ten percent of seven thousand is seven hundred crore. Beta Power's three hundred crore loan is below seven hundred crore, so it is not a standalone Large Exposure, yet combining it with Alpha Steel pushes the connected group one hundred crore over the cap.
## Chapter 4 · Loan Review Mechanism (LRM)
[1302] Now turn to the final safeguard: who audits whether all these transaction and portfolio rules actually happened on the ground? First, one quick echo: above what share of Tier One capital is an exposure called a Large Exposure?
[1321] Ten percent of Tier One capital. Now meet the independent audit arm on the loan book.
[1326] It is the Loan Review Mechanism, LRM, also called Credit Audit: an independent health check across the bank's loan portfolio.
[1336] LRM serves five core objectives: catch early signs of weakness in loan accounts, maintain rating integrity, check adequacy of loan-loss provisions, check compliance with policy and regulations, and keep top management briefed.
[1352] Past papers also ask directly for the primary objective of the Loan Review Mechanism.
[1357] When asked for the main objective of LRM, pick early detection of weakness and deterioration in loan accounts, rather than routine sanction checking or factory inspections.
[1368] Do not fall for two common myths: LRM does not stop at checking the sanction note, and a sanctioning officer can never review their own file.
[1378] Loan Review Officers must have strong credit, legal, and policy expertise, stay completely independent of credit sanction and administration, and report their findings directly to the Board or a Board Committee.
[1391] They operate under a Board-approved Loan Review Policy, which the Board reviews every year.
[1397] Their scope covers both sanction and post-sanction follow-up: documentation, covenant compliance, and whether the branch's internal credit rating was accurate.
[1407] In terms of annual coverage, at least thirty to forty percent of the total loan portfolio must be subjected to LRM every year.
[1415] That coverage includes all accounts above a cut-off limit, their group and associate accounts, plus a five to ten percent random sample of smaller loans including retail.
[1427] Fresh and renewed high-value loans are reviewed within three to six months of sanction, usually within three months for large accounts, and ongoing frequency then follows risk.
[1438] In RBI's illustration, high-risk accounts are reviewed every three months, average-risk accounts every six months, and low-risk accounts once a year.
[1448] Note one practical detail credit auditors appreciate: LRM is carried out on-site at the sanctioning branch, without requiring visits to the borrower's factory or office.
[1459] Check LRM before our final practice round. To whom do Loan Review Officers report their findings directly?
[1471] Directly to the Board or a Board Committee. What minimum share of the loan portfolio must LRM cover each year?
[1483] At least thirty to forty percent. And in RBI's illustration, how often does a high-risk account get reviewed?
[1494] Every three months.
[1496] That rounds out the fourth layer: Loan Review Mechanism runs independently of sanction, reports directly to the Board or a Board Committee, covers at least thirty to forty percent of the portfolio yearly with a five to ten percent sample of smaller loans, and audits on-site at the branch without factory visits.
[1516] Now seven fresh questions across tonight's rules, mixed the way the paper mixes them.
[1522] Question one: an account with a total exposure of two crore throws up EWS fraud signals. Can the bank red-flag it, and must it report it on CRILC?
[1539] Yes, any account can be red-flagged regardless of size, yet no CRILC RFA return is required because CRILC RFA reporting starts at three crore.
[1551] Question two, three brief statements. One: internal credit ratings are reviewed quarterly or half-yearly, delinked from renewal. Two: a bank may rely on the borrower's outside consultant for appraisal. Three: the CRMD officer on an Approval Grid carries zero volume targets. Which statements are right?
[1584] Statements one and three only: appraisal must be independent of borrower consultants, while rating reviews stay delinked from renewal and CRMD carries no business targets.
[1597] Question three, no options: a bank has Tier One capital of six thousand five hundred crore and Tier Two capital of one thousand five hundred crore. What is its normal single-counterparty Large Exposure limit in crore?
[1621] One thousand three hundred crore: twenty percent of six thousand five hundred crore Tier One capital, ignoring Tier Two completely.
[1629] Question four: a term loan's instalment is forty days overdue. Which SMA bucket does it fall into?
[1640] SMA-one, the thirty-one to sixty day bucket.
[1643] Question five: what is the primary objective of a Loan Review Mechanism, and what minimum share of the portfolio must it cover yearly?
[1658] Early detection of weakness and deterioration in loan accounts, covering at least thirty to forty percent of the portfolio each year.
[1665] Question six, no options: a bank has twelve thousand crore in total advances, with nine thousand crore above the LRM cut-off limit and three thousand crore in smaller loans. Under the five to ten percent random-sample rule, what is the minimum value of smaller loans to sample?
[1693] One hundred and fifty crore, which is five percent of the three thousand crore in smaller loans; the nine thousand crore above cut-off is already reviewed in full.
[1703] Question seven, spot the one false statement among three. One: RFAs of three crore and above go on CRILC within seven days. Two: monthly CRILC SMA reporting starts at three crore. Three: an unreviewed credit limit turns NPA after one hundred and eighty days. Which statement is false?
[1737] Statement two is false: monthly CRILC SMA reporting and mandatory LEI start at five crore, whereas three crore is the RFA reporting threshold.
## Close
[1747] One final tie-breaker before we close: a cash credit account stays continuously over drawing power for forty-five days. Which SMA bucket is it in?
[1760] SMA-one, since cash credit skips SMA-zero and enters SMA-one after thirty days.
[1770] The file has four parts now, and the map is empty. Which part comes first, and what is in it?
[1782] At sanction, appraise independently, enforce LEI from five crore, seat a target-free CRMD officer on the Approval Grid, and delink rating reviews from renewal.
[1793] After disbursement, keep stock statements within three months, examine EWS within thirty days, report RFAs at three crore in seven days and SMA at five crore on CRILC, and remember cash credit has no SMA-zero.
[1811] Across the portfolio, watch rating migration and macro correlation while holding single borrowers to twenty percent and connected groups to twenty-five percent of Tier One capital.
[1822] And behind it all, let an independent Loan Review Mechanism audit thirty to forty percent of the book every year and report straight to the Board.
[1831] You can now follow one loan file from sanction to review, tag EWS and SMA accurately, work out Large Exposures limits, and outline an LRM cycle.
[1842] One question stays open until next class. A bank has Tier One capital of ten thousand crore, and one single borrower owes two thousand one hundred crore. Is that inside the normal limit, and if not, what allows it?
[1856] Next class we learn how banks pass credit risk on, through collateral, securitisation, and credit derivatives, and what residual risk still stays on the books.
[1867] That was credit risk control, from one branch file to the whole portfolio. Close the file for now. Next class, we hand some of that risk to others.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
