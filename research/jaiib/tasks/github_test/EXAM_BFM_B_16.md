# EXAM_BFM_B_16: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_16.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

You are a student of **CAIIB Bank Financial Management (BFM)**, paper in May 2027 (rules as at 31 December 2026). You know **only** what the classes below say. You have never read anything else on these topics.
Below are first the spoken words of some classes, then questions that students remember from real papers. Some are only a topic ("case on RWA with CCF"): then ask yourself whether you could solve such a question with what the class taught.

**Answer every question from the classes alone.** Do not use what you know yourself, do not search. If the classes do not give it, that is the most useful answer you can write.

One ```csv block, a row for every question in order, first row exactly: `no,answer,class and line,how sure,what was missing`
- `answer`: short, with the figure. For a sum with figures: the result. For a topic: the rule or method in one line.
- `class and line`: such as `B05 N060`. Look it up; the words must really be there.
- `how sure`: `SURE` (the class says it), `HALF` (I had to put pieces together, or only part is taught), `NOT TAUGHT` (no line gives it), `UNREADABLE` (the question itself makes no sense).
- `what was missing`: only for HALF and NOT TAUGHT: what the class should have said, in one line.
Quotation marks round every field with a comma in it.

After the block: the five questions where the class **could mislead** me (its words point to a wrong option, or two classes say different things), with line numbers; and the three topics where I would lose most marks.

## The classes

### Class B14b

**Warm-up & Homework Check (0:00 – 1:15)**
N001: Your bank just passed the thirty-day liquidity test, yet suppose funding markets stay tight for an entire year while you are funding ten-year home loans with three-month wholesale deposits.
N002: Can a bank clear the thirty-day Liquidity Coverage Ratio and still sit on a fragile one-year funding mismatch?
(pause 4 seconds)
N003: Yes, easily. That is why Basel Three paired the thirty-day shield with a one-year structural ratio: the Net Stable Funding Ratio, or NSFR.
N004: Before we open NSFR, let us close last class's exercise cleanly: from April twenty twenty-six, digital retail run-offs are seven point five and twelve point five percent, non-financial entities take forty percent, and Level two HQLA caps at forty percent overall with Level two-B capped at fifteen percent.
N005: Tonight finishes both liquidity and Module B with three pieces: the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the seven Basel Three Liquidity Returns.

**Opening & Branch Moment (1:15 – 2:30)**
N009: Start with the formula: Available Stable Funding, the sticky money your bank holds, divided by Required Stable Funding, the sticky funding your assets demand over one year, must reach at least one hundred percent.
N009a: The goal of NSFR is to keep a stable funding profile over a one-year horizon and reduce, never increase, over-reliance on short-term wholesale borrowing. Unlike CRR or SLR, NSFR is never expressed as a percentage of Demand and Time Liabilities, DTL, or NDTL.
N009b: The NSFR formula, its one hundred percent floor, and direct ASF-divided-by-RSF sums have shown up across December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five papers.
N009c: Watch two common traps: multi-statement questions flip reduce to increase on wholesale reliance or swap RSF for NDTL, while no-options numericals expect exact rounding to two decimal places.
N010: One date the exam asks: NSFR took effect in India on the first of October, twenty twenty-one. Basel's target was twenty eighteen, and COVID nineteen pushed RBI's April twenty twenty and April twenty twenty-one dates further.

**Chapter 1 · NSFR Formula, Applicability & ASF Factors (2:30 – 6:00)**
N011: NSFR applies to Scheduled Commercial Banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, at both solo and consolidated levels, plus foreign bank branches operating in India.
N012: Now open the numerator: Available Stable Funding, or ASF, multiplies your capital and liabilities by stability weights over a one-year horizon.
N013: At the top, one hundred percent ASF goes to regulatory capital, excluding Tier two instruments maturing under one year, and to all liabilities with residual maturity of one year or more.
N014: For deposits under one year, stable retail and Small Business Customer deposits get ninety-five percent ASF, while less stable retail and Small Business Customer deposits get ninety percent.
N015: Next is the fifty percent ASF slab: unsecured non-financial corporate funding under one year, operational deposits kept for clearing, custody, or cash management, sovereign or public-sector funding under one year, and other wholesale funds maturing between six months and one year.
N016: At the bottom, zero percent ASF goes to funding under six months from financial institutions or RBI, as well as net derivative liabilities, meaning mark-to-market dues owed on swaps or forwards, because short-term market money can vanish quickly.
N017: Quick check: another bank places a nine-month wholesale deposit with you. Does it earn zero percent or fifty percent ASF?
(pause 4 seconds)
N018: Fifty percent, because its residual maturity sits between six months and one year.
N016a: Watch one sharp RBI carve-out on institutional borrowings: for banks, financial institutions, and RBI, ASF is zero percent under six months, fifty percent from six months to under one year, and one hundred percent at one year or more. However, refinance from India's five national development banks, NABARD, SIDBI, NHB, EXIM Bank, and NaBFID, earns fifty percent ASF for any maturity under one year, even below six months.
N016b: That fifty percent weight on an eight-month NABARD refinance showed up in the December twenty twenty-four sitting.
N016c: Examiners plant an eight-month inter-bank loan to test the six-month line, and a NABARD or SIDBI refinance to check whether you remember it earns fifty percent either way.
N019a: One quick check before we flip to assets: does a four-month inter-bank deposit earn fifty percent ASF or zero percent?
(pause 4 seconds)
N019b: Zero percent, because regular financial-institution funding under six months gets zero stable-funding credit.
N019c: One-year horizon, one hundred percent floor, effective first October twenty twenty-one. ASF steps one hundred, ninety-five, ninety, fifty, zero, and national development banks under one year always get fifty.
[MIND MAP ON SCREEN: lesson-map node 1 "NSFR 1 y · 100 % | ASF 100 · 95 · 90 · 50 · 0"]

**Chapter 2 · RSF Factors & Off-Balance-Sheet Items (6:00 – 9:30)**
N020: Now flip the balance sheet to the denominator: Required Stable Funding, or RSF. Before we open the asset weights, from what date did NSFR take effect in India?
(pause 4 seconds)
N021: First of October, twenty twenty-one.
N022: Required Stable Funding looks at your assets: the harder an asset is to turn into cash over a year, the higher the RSF weight it demands.
N022a: Specifically, RSF is driven by both the liquidity characteristics and the residual maturity of a bank's on-balance-sheet assets and off-balance-sheet exposures, never by regulatory capital alone.
N022b: In incorrect-statement questions, watch for a distractor claiming RSF depends solely on regulatory capital without looking at asset liquidity or maturity.
N023: Walk up the RSF ladder in two halves. First, the low-weight liquid end: cash, total CRR including both mandatory and excess balances, and RBI claims under six months like overnight Standing Deposit Facility balances get zero percent RSF; unencumbered Level one bonds get five percent.
N024: Short-term financial-institution loans under six months secured by Level one assets get ten percent RSF; Level two-A assets and other financial-institution loans under six months get fifteen percent.
N024a: Quick breather on that liquid half before we climb to loans: does mandatory CRR take zero percent or five percent RSF?
(pause 4 seconds)
N024b: Zero percent. Unlike LCR, NSFR puts all CRR, both mandatory and excess, in the zero percent slab. Now step up to the lending half.
N025: Level two-B assets, financial-institution loans of six months to under one year, and performing non-HQLA loans under one year get fifty percent; unencumbered loans of one year or more with risk weight up to thirty-five percent, like qualifying home loans, get sixty-five percent.
N026: Performing loans of one year or more with risk weight above thirty-five percent, gold, non-HQLA securities of one year or more, and upfront cash security, called initial margin, posted to a central counterparty clearing house, or CCP, take eighty-five percent. At the top, non-performing assets, fixed assets, and assets encumbered for one year or more take one hundred percent.
N026a: Put one more item in that one hundred percent RSF bucket: all loans granted to other financial institutions with residual maturity of one year or more, such as an eighteen-month inter-bank or NBFC term loan, because long-term financial-sector lending is treated as illiquid structural exposure.
N026b: Spotting which assets carry a one hundred percent RSF weight, including one-year-plus loans to financial institutions, came up in the June twenty twenty-five paper.
N026c: Keep the contrast sharp: a one-year-plus loan to a financial institution takes one hundred percent RSF, whereas a one-year-plus performing loan to a non-financial corporate takes eighty-five percent.
N027: Do not miss off-balance-sheet exposures: irrevocable or conditionally revocable credit and liquidity facilities carry five percent RSF, while trade-finance guarantees and letters of credit carry three percent.
N027a: And a credit line that the bank may cancel at any time, without a reason? You might expect zero. Here it is five percent too.
N027b: Two more surprises carry the full one hundred percent. One: restructured loans, even if the bank still calls them standard, when they need extra provision or a higher risk weight. Two: assets that are pledged for a year or longer, because the bank cannot use them.
N027c: What if the asset is pledged for a shorter time? Below six months, you treat it as if it were free. From six months up to a year, it gets at least fifty percent.
N028: Just listen along to a quick worked sum so you see how both sides fit together, no calculator needed yet. On liabilities: two hundred crore capital at one hundred percent, five hundred crore stable retail deposits at ninety-five percent, three hundred crore corporate deposits at fifty percent, and one hundred crore short inter-bank debt at zero percent.
N029: That gives Available Stable Funding of two hundred plus four hundred and seventy-five plus one hundred and fifty plus zero, or eight hundred and twenty-five crore.
N030: On assets: one hundred crore cash at zero percent, two hundred crore Level one bonds at five percent, and six hundred crore low-risk-weight mortgages at sixty-five percent.
N031: Add two hundred crore fixed assets at one hundred percent, and two hundred crore committed credit lines at five percent.
N032: Required Stable Funding totals zero plus ten plus three hundred and ninety plus two hundred plus ten, or six hundred and ten crore. Dividing eight hundred and twenty-five by six hundred and ten times one hundred gives one hundred and thirty-five point two five percent, safely above the one hundred percent floor.
N033: Quick check: does the five percent off-balance-sheet RSF factor belong to a committed credit line or a trade bank guarantee?
(pause 4 seconds)
N034: The committed credit line. Trade guarantees and letters of credit carry three percent.
N035a: One more on RSF: what weight applies to unencumbered residential mortgages of one year or more with risk weight up to thirty-five percent?
(pause 4 seconds)
N035b: Sixty-five percent RSF.
N035n: The RSF ladder once more: zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
[MIND MAP ON SCREEN: node 2 "RSF 0 · 5 · 65 · 85 · 100 | +5 · +3"]
N035c: Now let us work a full Coastal Bank case step by step. Grab a scratchpad or pause whenever you want; we will compute ASF first and RSF second.
N035d: Step one, Coastal Bank's liabilities: four hundred and fifty crore of regulatory capital over one year, one thousand two hundred crore of less stable retail deposits under one year, a three hundred crore nine-month refinance from SIDBI, and two hundred and fifty crore of three-month inter-bank deposits.
N035f: What is Coastal Bank's total Available Stable Funding in crore?
(pause 16 seconds)
N035g: One thousand six hundred and eighty crore. Capital gives four hundred and fifty; less stable retail is one thousand two hundred times zero point nine zero, or one thousand and eighty; nine-month SIDBI refinance is three hundred times zero point five zero, or one hundred and fifty; three-month inter-bank gets zero. Adding four hundred and fifty plus one thousand and eighty plus one hundred and fifty gives one thousand six hundred and eighty crore ASF.
N035h: Step two, Coastal Bank's assets in two quick chunks. First, one hundred and eighty crore of total CRR at zero percent, four hundred crore of unencumbered Level one government securities at five percent, and one thousand crore of two-year performing corporate loans at one hundred percent risk weight, which take eighty-five percent RSF.
(pause 5 seconds)
N035o: Second, add a five hundred crore eighteen-month loan to an NBFC at one hundred percent RSF, and three hundred crore of off-balance-sheet trade letters of credit at three percent. What is total Required Stable Funding in crore?
(pause 18 seconds)
N035i: One thousand three hundred and seventy-nine crore. Total CRR is zero; Level one is four hundred times zero point zero five, or twenty; corporate loans are one thousand times zero point eight five, or eight hundred and fifty; the eighteen-month NBFC loan is five hundred; trade letters of credit are three hundred times zero point zero three, or nine. Adding twenty plus eight hundred and fifty plus five hundred plus nine gives one thousand three hundred and seventy-nine crore RSF.
N035j: Step three: divide one thousand six hundred and eighty crore ASF by one thousand three hundred and seventy-nine crore RSF and multiply by one hundred. What is Coastal Bank's NSFR to two decimal places, and does it comply?
(pause 12 seconds)
N035k: One hundred and twenty-one point eight three percent, which complies comfortably with the one hundred percent floor.
N035l: Step four, stress twist: suppose Coastal Bank replaces four hundred crore of less stable retail deposits with four hundred crore of three-month inter-bank funding. What is the new NSFR and compliance status?
(pause 16 seconds)
N035m: Ninety-five point seven two percent, breaching the floor with a fifty-nine crore shortfall. Replacing four hundred crore at ninety percent with zero percent loses four hundred times zero point nine zero, or three hundred and sixty crore of ASF, dropping ASF to one thousand three hundred and twenty crore. Dividing one thousand three hundred and twenty by one thousand three hundred and seventy-nine times one hundred gives ninety-five point seven two percent.

**Chapter 3 · Five Monitoring Tools & Basel III Returns (BLR-1 to BLR-7) (9:30 – 13:15)**
N036: Now let us finish with RBI's five liquidity monitoring tools and seven Basel Three Liquidity Returns.
N038: Beyond LCR and NSFR, RBI prescribes five liquidity monitoring tools to spot funding stress early.
N039: Tool one is Contractual Maturity Mismatch through the Structural Liquidity Statement; tool two is Concentration of Funding above one percent of total liabilities, reported in Basel Three Liquidity Return two, or BLR two.
N040: Tool three tracks Available Unencumbered Assets in BLR three; tool four tracks LCR by Significant Currency, defined as five percent or more of total liabilities, in BLR four.
N041: Tool five monitors market-related warning signals, such as equity prices and credit spreads, in BLR five.
N042: Now line up all seven Basel Three Liquidity Returns with their exact cycles and deadlines.
N043: Five returns are filed monthly within fifteen days of month-end: BLR one for LCR, BLR two for funding concentration, BLR four for currency LCR, BLR five for market tools, and BLR six for intraday liquidity.
N044: Only two returns are filed quarterly within twenty-one days of quarter-end: BLR three for available unencumbered assets and BLR seven for NSFR.
N044a: And what must the public see? The bank publishes its LCR for all four quarters in its yearly accounts, and its NSFR together with its results, or as a clear link on its website.
N045: That gives you the easiest shortcut on the exam: just remember the quarterly pair is three and seven, and every other BLR return runs monthly within fifteen days.
N046: Quick check: what share of total liabilities defines a significant currency in BLR four?
(pause 4 seconds)
N047: Five percent or more of aggregate liabilities.
N048a: Compare that with our earlier Structural Liquidity Statement class: do overseas SLS currency controls and BLR four use the exact same currency threshold?
(pause 4 seconds)
N048b: No. Overseas SLS uses ten percent of the consolidated overseas balance sheet, whereas BLR four uses five percent of total liabilities.
N048c: And which two Basel Three Liquidity Returns are filed quarterly within twenty-one days?
(pause 4 seconds)
N048d: BLR three for available unencumbered assets and BLR seven for NSFR.
N048e: So BLR three and seven go quarterly in twenty-one days; the other five go monthly in fifteen. BLR two flags one percent concentration and BLR four flags five percent foreign currency.
[MIND MAP ON SCREEN: node 3 "BLR 3, 7: quarterly, 21 d | others: monthly, 15 d"]

**Chapter 4 · Key Exam Traps & Interdependent Items (13:15 – 14:45)**
N049: Before our final Module B exam round, let us fill in what sits inside those individual BLR returns. First, which BLR return tracks intraday liquidity?
(pause 4 seconds)
N050: BLR six, filed monthly within fifteen days.
N055: Under BLR two, banks list every funding counterparty, instrument, or currency exceeding one percent of total liabilities, catching single-source rollover risk early.
N056: Under BLR three, available unencumbered assets are reported by currency and value after deducting central-bank safety haircuts, showing real borrowing headroom.
N057: BLR five tracks market signals: the bank's own share price, funding rates on its long-term bonds and certificates of deposit, and any liquidity rule breach.
N058: BLR six captures daily intraday peak usage, start-of-day available intraday liquidity, time-specific obligations, and total payment throughput settled through RBI's Real Time Gross Settlement system, RTGS, and the Clearing Corporation of India, CCIL.
N059: Step back and look at how the two Basel ratios lock together: LCR stops a thirty-day run with liquid assets, while NSFR stops a bank from funding long-term illiquid loans with fragile short-term wholesale borrowing over a full year.
N060: Both ratios apply equally to foreign banks operating through branches in India, and genuine operational deposits for clearing, custody, and cash management earn fifty percent ASF rather than zero.
N062: All seven BLR returns are submitted through RBI's Centralised Information Management System, or CIMS, supervisory portal within fifteen days for monthly filings and twenty-one days for quarterly filings.
N062a: Three quick checks before our final exam round. First: what RSF factor applies to trade-finance letters of credit?
(pause 4 seconds)
N062b: Three percent.
N062c: Second: what threshold triggers BLR two funding concentration reporting?
(pause 4 seconds)
N062d: Any single counterparty, instrument, or currency exceeding one percent of total liabilities.
N062e: Third: under NSFR, does zero percent RSF apply to excess CRR only or total CRR?
(pause 4 seconds)
N062f: Total CRR, covering both mandatory and excess balances.
N062g: LCR guards thirty days with excess CRR only; NSFR guards one year with zero RSF on all CRR. SLS tracks ten percent overseas currency while BLR four tracks five percent of total liabilities. Two pairs, and the exam loves to mix them.
[MIND MAP ON SCREEN: node 4 "two pairs: excess CRR / all CRR · 10 % / 5 %"]

**Practice, Module B Wrap-up & Homework (14:45 – 16:30)**
N068a: Now our final past-exam round of seven questions for Module B. Question one, three statements on NSFR. Statement one: it measures stable funding over a one-year horizon. Statement two: it was implemented in India from the first of April, twenty twenty-one. Statement three: its minimum requirement is one hundred percent. Which statements are correct?
(pause 10 seconds)
N068b: One and three. Statement two is false because NSFR took effect in India on the first of October, twenty twenty-one.
N068c: Question two: a bank borrows two hundred and forty crore from NHB with a residual maturity of seven months. What ASF factor applies, and how much ASF does it contribute?
(pause 10 seconds)
N068d: Fifty percent ASF, contributing one hundred and twenty crore, because funding under one year from a national development bank like NHB always gets fifty percent.
N068e: Question three: which of these four assets does not attract a one hundred percent RSF factor: a non-performing loan, bank premises, a fifteen-month loan to another bank, or a two-year performing corporate loan at one hundred percent risk weight?
(pause 10 seconds)
N068f: The two-year performing corporate loan, which carries an eighty-five percent RSF factor, whereas NPAs, fixed assets, and loans of one year or more to financial institutions all carry one hundred percent.
N068g: Question four, no-options numerical: a bank reports Available Stable Funding of nine hundred and twenty crore and Required Stable Funding of eight hundred crore. What is its NSFR to two decimal places, and does it comply?
(pause 10 seconds)
N068h: One hundred and fifteen point zero zero percent, compliant. Dividing nine hundred and twenty by eight hundred times one hundred gives one hundred and fifteen percent, well above the one hundred percent floor.
N068i: Question five: what RSF factor applies to gold held by the bank, and what factor applies to a performing two-year retail loan at seventy-five percent risk weight?
(pause 6 seconds)
N068j: Eighty-five percent for both.
N068k: Question six is a small case. A bank has six hundred crore of stable retail deposits and one hundred and forty crore of ten-month funding from companies. Its Required Stable Funding is seven hundred crore. What is its NSFR to two decimal places?
(pause 16 seconds)
N068l: Ninety-one point four three percent, non-compliant. Six hundred times zero point nine five is five hundred and seventy crore, plus one hundred and forty times zero point five zero is seventy crore, giving six hundred and forty crore ASF. Dividing six hundred and forty by seven hundred times one hundred equals ninety-one point four three percent.
N068m: Question seven, spot the false statement: Option A, BLR seven is quarterly; Option B, BLR six for intraday liquidity is monthly; Option C, BLR three for available unencumbered assets is monthly. Which option is not true?
(pause 8 seconds)
N068n: Option C is not true. BLR three is quarterly within twenty-one days, paired with BLR seven.
N068o: The last map of the module. Start with NSFR: what horizon, what floor, and how does ASF step down?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty boxes]
(pause 8 seconds)
N069: One year at a one hundred percent floor from first October twenty twenty-one, with ASF stepping down from one hundred to ninety-five, ninety, fifty, and zero, and national development banks always at fifty under one year. And the RSF side?
[MIND MAP ON SCREEN: node 1 fills]
(pause 5 seconds)
N069a: RSF runs zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees. Which returns, how often, and which pairs must stay apart?
[MIND MAP ON SCREEN: node 2 "RSF ladder" fills]
(pause 5 seconds)
N069b: BLR three and seven go quarterly in twenty-one days while the other five go monthly in fifteen. And the two pairs: excess CRR for thirty-day LCR versus all CRR for one-year NSFR, and ten percent overseas SLS versus five percent BLR four.
[MIND MAP ON SCREEN: node 3 fills, then node 4 on "two pairs"; the whole map glows once; the Module B map's branch 8 adds "NSFR · tools · returns" and is complete]
(pause 1 seconds)
N070: Every single topic of Module B is now complete, from risk fundamentals and Basel capital stacks through market, credit, operational, and liquidity risk, and our Module B revision class comes next to pull the whole map together with the high-yield traps.
N071: One short exercise to carry forward: write out the seven BLR returns with their cycles and deadlines on one clean index card.
N072: That was the hardest module of this paper, and you've finished it. Be genuinely proud. Take a well-earned evening off; next class, we pull the whole module together.

## The questions
24. (B14b) Question on Basel III Pillar 3 disclosure tables (DF-1 to DF-18) and reporting frequency
209. (B14b) Which statement about Net Stable Funding Ratio (NSFR) is incorrect
255. (B14b) Net Stable Funding Ratio (NSFR) formula and minimum threshold
351. (B14b) NSFR ratio, LCR, HQLA, NIM, D-Gap
372. (B14b) Shift 2 & 3 combined: Provisioning for Wilful Defaulter, NSFR, Balance Sheet Management
424. (B14b) Case studies on HQLA/liquidity ratios (LCR & NSFR), NDTL, RWA, NPA/SMA, and futures/forward options (Shift 2 & 3)
496. (B14b) Risk arising from negative public opinion (Reputation Risk), Basis Risk, MRR for housing mortgage securitization, Tier II capital limit, Altman Z-score case study, DSIB, CCB, NSFR, CMB
710. (B14b) Question on Basel III Pillar 3 Market Discipline disclosures and DF table publishing frequencies.
820. (B14b) Question on Net Stable Funding Ratio (NSFR)
1209. (B14b) Calculate NSFR and regulatory compliance given ASF of Rs 1,200 and RSF of Rs 1,000. [figures: ASF 1,200; RSF 1,000]
1212. (B14b) Which asset generally attracts a 100% Required Stable Funding (RSF) factor under NSFR? [figures: Residual maturity 18 months]
1247. (B14b) Identify incorrect statements regarding the Net Stable Funding Ratio (NSFR).
1262. (B14b) What Available Stable Funding (ASF) factor applies to an 8-month loan taken from NABARD under NSFR? [figures: 8-month loan]
1347. (B14b) Calculate NSFR and compliance status given ASF items (regulatory capital, stable deposits, wholesale funding) and RSF items (HQLA, loans, other assets) with factors. [figures: ASF: 3000@100%, 30000@95%, 10000@50%; RSF: 8000@5%, 38000@85%, 2000@100%]
1408. (B14b) In Basel III, what does NSFR stand for?
1481. (B14b) Which statements about Net Stable Funding Ratio (NSFR) are INCORRECT (stable funding profile, percentage of NDTL, increases reliance on short-term wholesale funding)?
1492. (B14b) What is the Available Stable Funding (ASF) factor for an 8-month loan taken from NABARD under NSFR? [figures: 8-month loan from NABARD]
1495. (B14b) Calculate NSFR if Available Stable Funding (ASF) is Rs 375 crore and Required Stable Funding (RSF) is Rs 325 crore. [figures: ASF = Rs 375 cr; RSF = Rs 325 cr]
1541. (B14b) What is the formula and minimum required level for Net Stable Funding Ratio (NSFR)?
1596. (B14b) Question on LCR and NSFR (30-day stress survival period for HQLA). [figures: 30 days]
1616. (B14b) Question on Net Stable Funding Ratio (NSFR) formula and threshold.
2210. (B14b) Calculate Net Stable Funding Ratio (NSFR) given ASF = 375 and RSF = 325 [figures: ASF 375; RSF 325]
2230. (B14b) Calculate NSFR given Available Stable Funding (ASF) = 375 and Required Stable Funding (RSF) = 325 [figures: ASF 375; RSF 325]
