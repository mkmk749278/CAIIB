# EXAM_BFM_B_8: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_8.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B07b

**Warm-up**
N001: A teller accidentally credits the wrong account during month-end closing, or a core-banking server crashes for three hours on salary day. There is no defaulting borrower and no bond price moving, yet the bank still takes a real rupee hit.
N002: First, check your three gross-income figures from last class: three hundred crore, three hundred and sixty crore, and four hundred and twenty crore. What is the three-year average?
(pause 4 seconds)
N003: Add them to get one thousand and eighty crore, then divide by three: three hundred and sixty crore. Keep that number handy; in a few minutes we turn it straight into operational-risk capital.
N004: We have already priced two Pillar One buckets: credit risk from loans, and market risk from the trading desk. Today we price the third bucket, operational risk, and then pour all three together to read a bank's full capital adequacy ratios.

**Chapter 1 · What it is, and the income it's measured on**
N005: Start with RBI's exact definition of operational risk: the risk of loss from inadequate or failed internal processes, people, and systems, or from external events.
N006: Picture everyday branch reality: a teller paying the wrong account, an internal staff fraud, a server crash during month-end, or a fire or flood in a branch. None of those has a market price or a borrower, yet each one costs the bank money.
N007: Notice one sharp boundary: one risk sits inside operational risk, and two sit outside. Fines, penalties, and lawsuits, which are legal risk, sit inside. What about losing customers because of bad press: is reputational risk inside operational risk too?
(pause 4 seconds)
N008: No. Reputational risk is excluded, and so is strategic risk, meaning a poor business decision. Neither gets an operational-risk capital charge.
N008a: Before you calculate anything, though, what does the Basel paper want a bank to look at? A recalled question gave three things: how big and complex the bank is, what its risk profile looks like, and how good its internal controls are.
N009: Sizing operational risk poses a puzzle because there is no loan amount or bond value to weigh. Basel's practical answer is that the bigger a bank's day-to-day business, the more can go wrong, so it measures bank size through gross income.
N010: Gross income is net interest income plus net non-interest income from fees, commissions, and trading. Two words decide exam questions here: it is taken before provisions and before operating expenses.
N011: That is why RBI gives a working formula starting from the bottom line of the profit and loss account. Take net profit, add back provisions and contingencies, add back operating expenses, and then subtract a short list of one-off items.
N012: Group those one-off exclusions in two quick threes. First, one-off gains on the books: profit from selling bank property like an old branch building, realised profit from selling banking-book securities such as held-to-maturity bonds, and earlier years' provisions written back. Second, windfalls: money won in a legal settlement, insurance payouts or claims, and any other extraordinary item.
N013: We strip them out because they do not come from running the bank every day, so they tell you nothing about day-to-day operational scale.
N014: Try one on your calculator. Net profit is one hundred and twenty crore, provisions and contingencies are ninety crore, and operating expenses are two hundred and fifty crore. Add the three.
(pause 8 seconds)
N014a: Now the three one-offs sitting inside income to subtract: fifteen crore profit from selling an old building, twenty-five crore from selling held-to-maturity bonds, and ten crore of last year's provision written back. What is the gross income?
(pause 15 seconds)
N015: Check your figure. Add back first: one hundred and twenty plus ninety is two hundred and ten, plus two hundred and fifty gives four hundred and sixty crore. Now subtract the three one-offs, fifteen plus twenty-five plus ten, which is fifty crore. Gross income is four hundred and ten crore.
N016: Notice the bond detail. Held-to-maturity bonds sit in the banking book, so their sale profit comes out; a profit from held-for-trading bonds would stay in. Which items are excluded from gross income came up in December twenty twenty-six.
N016a: Do not let one tricky exam phrase trip you up. Gross of provisions means provisions were never subtracted, so they stay added back to net profit. Even if an option says gross income is taken before provisions and operating expenses, or excludes deductions for them, nothing is cut for provisions or operating costs; only the one-off list is subtracted.
N017: Quick boundary check. A regulatory fine paid by the bank: inside operational risk or outside?
(pause 4 seconds)
N018: Inside, because fines belong to legal risk. And provisions made during the year: added back to net profit, or left out?
(pause 4 seconds)
N019: Added back, because gross income is measured before provisions. So operational risk is people, processes, systems, and outside events; legal is in, strategic and reputational are out. And gross income adds back provisions and expenses, and strips out one-offs.
[MIND MAP ON SCREEN: lesson-map node 1 "operational risk: processes, people, systems, external events · legal in · strategic and reputational out · gross income = net profit + provisions + operating expenses − one-offs"]
(pause 1 seconds)

**Chapter 2 · The approach India uses: the Basic Indicator Approach**
N020: Now turn gross income into an actual capital charge. Today, every commercial bank in India uses the Basic Indicator Approach, BIA, the simplest of Basel's operational-risk methods.
(pause 3 seconds)
N022: The BIA rule is straightforward: fifteen percent of the average annual gross income of the previous three years. That fifteen percent is called alpha, and Basel fixed it.
N023: Bring back your three hundred and sixty crore average from the start of class. What is the BIA capital charge, and what is the operational-risk RWA?
(pause 10 seconds)
N024: Three hundred and sixty times fifteen percent, zero point one five, gives fifty-four crore of capital charge. Multiply fifty-four by twelve point five, just as we did for market risk, and you get six hundred and seventy-five crore of operational-risk RWA.
N024a: Why twelve point five? It is one hundred divided by eight, from Basel's eight percent minimum. India asks for nine, but RBI's rule still uses the same twelve point five.
N025: Now look at what happens when one of the three years goes badly. Suppose gross income was four hundred crore, then minus forty crore, then five hundred crore. What happens to that negative year?
(pause 4 seconds)
N026: It is dropped completely, out of the total and out of the count. Under BIA, only positive years count, and you divide by the number of positive years, which here is two.
N027: Work it cleanly: fifteen percent of four hundred is sixty crore, and fifteen percent of five hundred is seventy-five crore. Sixty plus seventy-five is one hundred and thirty-five crore; divide by two positive years, and the capital charge is sixty-seven point five crore.
N028: Two classic wrong options always wait here: dividing one hundred and thirty-five by three to get forty-five crore, or keeping the minus forty in to get forty-three crore. Both wrongly treat the negative year as if it counted.
N029: Sometimes the exam flips the formula around, just as it did in June twenty twenty-six: if average gross income is three hundred crore and the BIA charge is forty-five crore, what is alpha?
(pause 5 seconds)
N030: Forty-five divided by three hundred is zero point one five, or fifteen percent. Under BIA, alpha is always fifteen percent.
N031: One quick edge check. If a bank's gross income in one year is exactly zero, does that year stay in the three-year count?
(pause 4 seconds)
N032: No, zero is dropped just like a negative year. And what multiplier turns the operational-risk charge into RWA?
(pause 4 seconds)
N033: Twelve point five, matching market risk. So the Basic Indicator Approach is fifteen percent of positive three-year gross income, with zero or negative years dropped from both sum and count, and then twelve point five times that for RWA.
[MIND MAP ON SCREEN: lesson-map node 2 "B-I-A: 15 % × average positive gross income, 3 years · bad years out of sum and count · × 12.5"]
(pause 1 seconds)

**Chapter 3 · Basel's other approaches, and the one coming next**
N034: Now look at Basel Two's other two operational-risk methods, which Indian banks never adopted in practice yet the CAIIB paper still tests regularly. The first is the Standardised Approach, TSA.
(pause 3 seconds)
N036: Under TSA, instead of one flat fifteen percent, the bank splits its operations into eight business lines, and each line's gross income gets its own percentage, called beta: riskier lines carry a higher beta.
N037: Memorise the eight betas as a simple three, two, three pattern: three lines at eighteen percent, two at fifteen, and three at twelve. The three at eighteen percent are corporate finance, trading and sales, and payment and settlement, where deals are big and flows move fast.
N038: The two in the middle at fifteen percent are commercial banking and agency services.
N039: And the three at twelve percent are retail banking, asset management, and retail brokerage, built on many smaller, steadier accounts.
N039a: Keep three frequent mapping clues clear. Corporate finance covers big advisory deals like mergers, underwriting, and public share issues. Commercial banking covers business lending, including project finance, trade finance, factoring, and bank guarantees.
N039c: And agency services covers acting as a neutral caretaker for clients: holding securities in custody, managing escrow accounts, or serving as paying agent on a company's bonds.
N039b: If an activity cannot be mapped cleanly to any single line, it goes to the business line with the highest capital charge, so a bank cannot park it somewhere cheap.
N040: Try one TSA year on your calculator. Retail banking gross income is five hundred crore, commercial banking is four hundred crore, and trading and sales is one hundred crore. What is that year's charge?
(pause 12 seconds)
N041: Retail at twelve percent: five hundred times zero point one two is sixty crore. Commercial banking at fifteen percent: four hundred times zero point one five is sixty crore. Trading and sales at eighteen percent: one hundred times zero point one eight is eighteen crore. Add them: one hundred and thirty-eight crore for that year, and the bank averages three such years.
N042: Spot one sharp difference from BIA. Inside a single year under TSA, a negative business line offsets positive lines in full. If the whole year's combined sum still turns negative, that year counts as zero in the numerator and stays in the three-year divisor. For instance, if three TSA years give charges of one hundred, minus twenty, and eighty crore, you count minus twenty as zero, add one hundred plus zero plus eighty for one hundred and eighty, and divide by three to get sixty crore, whereas BIA would divide by two.
N043: Quick comparison that appeared in December twenty twenty-five: how many percentage points apart are the betas for payment and settlement and agency services?
(pause 5 seconds)
N044: Eighteen percent minus fifteen percent: three percentage points.
N045: Basel Two's third method is the Advanced Measurement Approach, AMA, where a bank builds its own internal loss model using its own loss history, subject to supervisory approval.
N045a: Two headline numbers to remember for AMA: the model must meet a ninety-nine point nine percent confidence level over a one-year holding period, and insurance can cut the capital charge by up to twenty percent. A later operational-risk class picks up the loss-data governance side.
N045c: What goes into such a model? Four kinds of input: the bank's own losses, losses of other banks, scenarios that experts imagine, and how the business and its controls look today. From them the model estimates three things: how likely an event is, how much it could cost, and how much the controls take away.
N045d: And how small a loss must the bank still write down? Under RBI's Advanced Measurement guidelines the cut-off could not be more than fifty thousand rupees. That figure was asked in December twenty twenty-six. In the new rules from April twenty twenty-seven, it is one lakh.
N045b: Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.
N046: Now one future footnote to keep separate from today's BIA sums. From April twenty twenty-seven, RBI replaces BIA with Basel Three's new standardised approach, with no parallel run. It applies to commercial banks, excluding small finance banks, local area banks, payments banks, and regional rural banks.
N047: Instead of gross income, the April twenty twenty-seven method starts from a three-part size measure called the business indicator, built from interest, services and fees, and financial trading gains or losses. That indicator then climbs a three-slab staircase just like income tax.
N048: The three marginal slabs are easy to hear: the first eight thousand crore at twelve percent; the slice above eight thousand up to two lakh forty thousand crore at fifteen percent; and anything above two lakh forty thousand crore at eighteen percent.
N049: Test how that income-tax staircase works on a bank with a business indicator of ten thousand crore. What is its business indicator component?
(pause 10 seconds)
N050: The first eight thousand crore at twelve percent, zero point one two, is nine hundred and sixty crore. Only the remaining two thousand crore pays fifteen percent, zero point one five, which is three hundred crore. Together, one thousand two hundred and sixty crore.
N051: Next, the bank's own ten-year loss record adjusts that component through an internal loss multiplier. If the bank's loss figure equals the component, the multiplier is one; heavier losses push it above one, and a cleaner record pulls it below one.
N051a: Smaller banks in the first slab, and larger banks without five years of high-quality loss data, simply hold the business indicator component itself. Just like before, the final charge multiplies by twelve point five to become RWA.
N052: For a May or June twenty twenty-seven paper, the rules are those of the thirty-first of December twenty twenty-six, so India's active method is BIA at fifteen percent, and this new approach is the one that comes in from April.
N053: Quick contrast check. Under Basel Two's TSA, what is the beta for retail banking?
(pause 4 seconds)
N054: Twelve percent. And under the April twenty twenty-seven approach, what is the slab rate on the first eight thousand crore?
(pause 8 seconds)
N055: Twelve percent again: two twelves from two different rulebooks. Standardised splits eight lines at eighteen, fifteen, and twelve; Advanced uses the bank's own ninety-nine point nine percent model; from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs.
[MIND MAP ON SCREEN: lesson-map node 3 "T-S-A: 8 lines, 18 / 15 / 12 · A-M-A: own model, 99.9 %, insurance 20 % · coming 2027: business indicator, slabs 12 / 15 / 18, loss multiplier"]
(pause 1 seconds)

**Chapter 4 · All three jars together**
N056: Now pour all three Pillar One risks together into one total RWA and check the bank's capital ratios.
(pause 3 seconds)
N057: Total RWA equals credit RWA, plus the market-risk capital charge times twelve point five, plus the operational-risk capital charge times twelve point five.
N058: Watch the one trap that catches tired candidates: credit risk already arrives as RWA, while market and operational risk arrive as capital charges. Multiply only the two charges by twelve point five, never credit RWA.
N058a: So read the label on every figure. If the paper already gives market and operational RWA, not charges, just add the three.
N059: Try one quick build. Credit RWA is five thousand crore, the market-risk charge, already scaled, is twenty crore, and the operational-risk charge is forty crore. What is the bank's total RWA?
(pause 10 seconds)
N060: Add the two charges first: twenty plus forty is sixty crore. Multiply sixty by twelve point five to get seven hundred and fifty crore. Add credit RWA of five thousand crore, and total RWA is five thousand seven hundred and fifty crore.
N061: Adding the two charges before multiplying by twelve point five saves keystrokes and gives the exact same answer.
N062: That exact formula, credit RWA plus twelve point five times the sum of market and operational charges, came up in December twenty twenty-five.
N063: Now lay our capital ratios from the capital-stack class beside total RWA: common equity Tier One at least five and a half percent, Tier One at least seven percent, and total capital at least nine percent.
N064: Add the two and a half percent capital conservation buffer, funded entirely in common equity, and the full marks rise to eight percent, nine and a half percent, and eleven and a half percent.
N065: Quick reminder check: can a bank use Tier Two capital to fill a capital conservation buffer shortfall?
(pause 4 seconds)
N066: No, only common equity can fill the buffer. And whenever a ratio falls short, the rupee shortfall is simply the missing percentage times total RWA.
N067: Credit arrives as RWA already. Multiply only market and operational charges by twelve point five, add them up, and check five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
[MIND MAP ON SCREEN: lesson-map node 4 "total R-W-A = credit + 12.5 × (market + operational charges) · ratios 5.5 / 7 / 9 · with buffer 8 / 9.5 / 11.5 · shortfall = gap × R-W-A"]
(pause 1 seconds)

**A bank's year-end case**
N068: Now put everything together on one year-end bank. Credit RWA is eight thousand seven hundred and fifty crore, the market-risk charge, already scaled, is forty crore, and the operational-risk charge is sixty crore. On the capital side, common equity is seven hundred and fifty crore, additional Tier One is one hundred and fifty crore, and Tier Two is two hundred crore. Let us solve it in three steps.
(pause 1 seconds)
N069: Step one: work out the bank's total RWA from credit eight thousand seven hundred and fifty, market charge forty, and operational charge sixty.
(pause 10 seconds)
N070: Forty plus sixty is one hundred crore of charges. One hundred times twelve point five is one thousand two hundred and fifty crore. Add credit RWA of eight thousand seven hundred and fifty, and total RWA is a clean ten thousand crore.
N071: Step two: calculate all three capital ratios on that ten thousand crore of RWA, using common equity seven hundred and fifty, additional Tier One one hundred and fifty, and Tier Two two hundred.
(pause 12 seconds)
N072: Common equity is seven hundred and fifty over ten thousand: seven and a half percent. Tier One is seven hundred and fifty plus one hundred and fifty, nine hundred crore: nine percent. Total capital is nine hundred plus two hundred, one thousand one hundred crore: eleven percent.
N073: Step three: does this bank clear the minimums, and does it clear the capital conservation buffer? If it falls short, by how many crore, and in which kind of capital?
(pause 10 seconds)
N074: It clears all three minimums comfortably: seven and a half beats five and a half, nine beats seven, and eleven beats nine. With the buffer, however, every single ratio is half a percent short of eight, nine and a half, and eleven and a half. Half a percent of ten thousand crore is fifty crore of common equity needed. Here all three gaps match because additional Tier One and Tier Two are already full; when one ratio lags further behind than the others, the biggest gap sets how much capital the bank must raise, which we drill next class.
N075: Two traps sit in this case: seeing eleven percent total capital, thinking it is safely above nine, and stopping without checking the eleven and a half buffer; and trying to plug a buffer gap with Tier Two instead of common equity.

**Past-exam round**
N076: Now a ten-question exam round across every operational-risk angle. Keep a tally as we go. Question one: gross income over three years is two hundred crore, zero, and three hundred crore. What is the BIA capital charge?
(pause 10 seconds)
N077: Thirty-seven point five crore: drop the zero year, average two hundred and three hundred over two years to get two hundred and fifty crore, then multiply by fifteen percent. Next, question two: under TSA, commercial banking gross income is two hundred and forty crore. What is that line's charge?
(pause 8 seconds)
N078: Thirty-six crore, from two hundred and forty times fifteen percent, zero point one five. Next, question three: a bank finances a power project. Which TSA business line does it belong to, and what is its beta?
(pause 6 seconds)
N079: Commercial banking at fifteen percent, because project finance is business lending. Next, question four: how many business lines does TSA use?
(pause 5 seconds)
N080: Eight business lines. Next, question five: under AMA, what confidence level must the bank's internal model meet?
(pause 5 seconds)
N081: Ninety-nine point nine percent over a one-year horizon. Next, question six: a bank receives an insurance claim payout after a branch fire. Does that stay in gross income?
(pause 5 seconds)
N082: No, insurance claims are stripped out as one-off items. Next, question seven: under TSA, one year's combined total across all eight lines comes out negative. How does that year count in the three-year average?
(pause 6 seconds)
N083: It counts as zero in the sum, and still stays in the three-year divisor. Question eight: from April twenty twenty-seven, what replaces BIA for commercial banks in India?
(pause 6 seconds)
N084: Basel Three's new standardised approach, built on the business indicator. Question nine: which of these is not one of Basel Two's operational-risk methods? Basic Indicator, Standardised, foundation internal ratings-based, or Advanced Measurement?
(pause 6 seconds)
N084a: Foundation internal ratings-based. Last, question ten: one desk of a bank works as escrow agent and paying agent for corporate bonds, with gross income of one hundred and sixty crore. Which business line is it, which beta, and what is that desk's charge for the year?
(pause 12 seconds)
N084b: Agency services, fifteen percent, so twenty-four crore. Check your score; any miss points straight to either the gross-income exclusions or the beta and slab numbers.

**The jars from memory**
N085: Close your notes; I'll only confirm. What is operational risk, and how is gross income built?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 4 seconds)
N086: People, processes, systems, and outside events; legal stays in, strategic and reputational stay out; and gross income adds back provisions and expenses while stripping out one-offs. India's charge today?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N087: The Basic Indicator Approach: fifteen percent of positive three-year gross income, dropping any zero or negative year from both sum and count, then times twelve point five. The other rulebooks?
[MIND MAP ON SCREEN: node 2 fills]
(pause 4 seconds)
N088: TSA splits eight lines in a three, two, three pattern at eighteen, fifteen, and twelve; AMA runs a ninety-nine point nine percent model; and from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs. And all three buckets together?
[MIND MAP ON SCREEN: node 3 fills]
(pause 4 seconds)
N089: Credit is RWA already; multiply only the market and operational charges by twelve point five, then measure against five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
[MIND MAP ON SCREEN: node 4 fills; the map glows once; the Module B map's branch 4 adds "operational RWA · CRAR"]

**Close**
N090: With those four lines, you can pull gross income straight from a bank's profit and loss statement, handle a bad year under BIA, and compute all three capital adequacy ratios cleanly.
N091: One quick sum to carry into next class. Take tonight's year-end bank: total capital of one thousand one hundred crore on total RWA of ten thousand crore. Suppose next year its total RWA grows by twenty-five percent while its capital does not change. Work out its new total capital ratio and check whether it still clears nine percent.
N092: Next class we put one complete bank on a single page and work five full exam-style questions in a row, combining every capital trap from these last four classes.
N093: All three risks are now in one ratio, and our bank is fifty crore short of its buffer. Keep it in mind; in the next class it sits a full exam paper.

## The questions
12. (B07b) Question on operational risk capital charge under Basic Indicator Approach (BIA) and Standardized Approach (TSA)
79. (B07b) Bank has 3-year average gross income of Rs 100 cr; find operational risk capital charge under Basic Indicator Approach (alpha 15%) [figures: Avg GI 100 cr; alpha 15%]
151. (B07b) Key factors a commercial bank must consider when calculating operational RWA and capital charge under Basel III
153. (B07b) Steps to maintain capital adequacy when operational risk rises due to data breach/fraud [figures: Operational RWA INR 1 billion; capital charge 15%]
333. (B07b) CRAR calculation, CET-1 calculation, CCB, Market Risk Capital, Operational Risk Capital, Leverage, Mean/Variance
366. (B07b) Basic Indicator Approach (alpha/beta 15%), CCB under Basel III, Total capital, Capital requirement
370. (B07b) Shift 2 & 3 combined: 10 to 15 questions on RWA Basel III, CRAR, TSA factor, Project Finance, RAROC [figures: 10-15 questions]
381. (B07b) BIA/TSA operational risk, 8 business lines, CCB/CCCB/RWA, CRAR, Tier 1/Tier 2 calculation, D-SIB leverage ratio, MRR, Altman Z-score, Basis risk, Reputation/Operational risk, Risk Management Committee
411. (B07b) Operational RWA and capital charge calculation (5 marks) [figures: 5 marks]
449. (B07b) Calculate AT1 capital under Basel III given credit RWA 75,000 Cr, market RWA 10,000 Cr, and operational RWA 15,000 Cr [figures: Credit RWA 75,000 Cr; Market RWA 10,000 Cr; Operational RWA 15,000 Cr]
619. (B07b) Numerical on Operational Risk calculation using the Basic Indicator Approach (first approach). [figures: alpha = 15%]
639. (B07b) Case study on Operational Risk under the Standardised Approach for the Retail Banking business line.
696. (B07b) Question on Operational Risk capital charge under Basic Indicator Approach (BIA) and Standardised Approach (TSA). [figures: 15% BIA; 3-year positive GI average; 12%/15%/18% TSA]
719. (B07b) Direct question on Gross Income calculation under Operational Risk Basic Indicator Approach and excluded items. [figures: 15% of 3-year positive average GI]
793. (B07b) Question on minimum loss data collection threshold under Advanced Measurement Approach (AMA) for operational risk.
805. (B07b) Questions on Operational Risk under Basic Indicator Approach (BIA) and The Standardised Approach (TSA).
810. (B07b) Operational risk calculation under the Basic Indicator Approach (BIA)
837. (B07b) Operational risk case study covering Basic Indicator Approach (BIA) and Advanced Measurement Approach (AMA)
876. (B07b) Operational risk approaches (BIA 15% alpha and TSA 8 business lines with 12%, 15%, 18% beta)
895. (B07b) Operational risk under The Standardised Approach (TSA) and beta factors for 8 business lines
967. (B07b) Operational risk event-based loss categories under Basel (7 loss events / 8 TSA business lines)
1012. (B07b) Calculate operational risk capital charge under Basic Indicator Approach (BIA) [figures: 3-year average gross income Rs 100 crore]
1013. (B07b) Find the BIA alpha factor given 3-year average gross income and operational risk capital charge [figures: Average gross income Rs 300 crore; Capital charge Rs 45 crore]
1014. (B07b) Purpose of the Advanced Measurement Approach (AMA) in banking
1061. (B07b) TSA operational risk 8 business lines and without-option question on beta factors / difference between two beta factors
1123. (B07b) Calculate Total Risk Weighted Assets (RWA) from Credit RWA and Market and Operational Risk capital charges. [figures: Credit RWA Rs 10,000 crore; Market risk capital charge Rs 200 crore; Operational risk capital charge Rs 1,200 crore; multiplier 12.5]
1124. (B07b) What is the Basel formula for calculating Total Risk Weighted Assets (RWA)? [figures: Multiplier 12.5]
1128. (B07b) Identify the three Basel III approaches for computing Operational Risk capital requirements.
1129. (B07b) What is the alpha factor under the Basic Indicator Approach (BIA) for Operational Risk?
1141. (B07b) Question on Operational Risk alpha factor under Basic Indicator Approach (or beta factor under TSA). [figures: BIA alpha 15%; TSA beta 12%, 15%, 18%]
1154. (B07b) Question asked on the alpha percentage (Operational Risk Basic Indicator Approach).
1191. (B07b) Calculate CRAR given Tier 1 capital, Tier 2 capital, and Credit, Market, and Operational RWAs. [figures: Tier 1 Rs 600 cr; Tier 2 Rs 200 cr; Credit RWA Rs 5,000 cr; Market RWA Rs 1,000 cr; Op RWA Rs 1,000 cr]
1197. (B07b) Calculate Operational Risk capital charge under TSA for Commercial Banking gross income of Rs 240 crore. [figures: Gross income Rs 240 crore; Commercial Banking beta 15%]
1198. (B07b) What does the beta factor represent under the Standardized Approach (TSA) for Operational Risk?
1260. (B07b) What is the value of alpha in the Basic Indicator Approach (BIA) for Operational Risk?
1318. (B07b) What is the alpha factor percentage used in the Basic Indicator Approach (BIA) for operational risk?
1319. (B07b) What are the beta factors for the 8 business lines under the Standardised Approach for operational risk?
1327. (B07b) Calculate operational risk capital charge under Basic Indicator Approach given 3 years' gross income where one year is negative. [figures: Gross incomes = Rs 120 cr, -Rs 30 cr, Rs 180 cr]
1341. (B07b) Calculate operational risk capital charge under Standardised Approach across four business lines given gross incomes and beta factors. [figures: Corporate Finance 100 cr (18%); Retail Banking 250 cr (12%); Commercial Banking 300 cr (15%); Trading & Sales 50 cr (18%)]
1366. (B07b) Under Basel II Standardised Approach for operational risk, escrow accounts and corporate agency activities fall under which business line?
1634. (B07b) What is the percentage of the Alpha factor?
1654. (B07b) Question on Capital Charge for Operational Risk under the Basic Indicator Approach (BIA).
1690. (B07b) Question on Operational Risk Capital Charge.
1723. (B07b) Questions on Realization of Export Bills, Deviation & Variance calculation, Alpha Factor, D-SIB additional capital numerical, EWRM, Credit Derivatives, Integrated Treasury, and IFSC/IBU.
1727. (B07b) Without-options numerical: Calculate total Risk Weighted Assets given credit RWA, market risk capital charge, operational risk capital charge, and 9% CRAR. [figures: Credit RWA 20,000 Cr; Market charge 1,000 Cr; Op risk charge 600 Cr; CRAR 9%]
1770. (B07b) Question on Operational RWA.
1782. (B07b) Identify business line categorization and corresponding beta/alpha factor percentages (12%, 15%, 18%) for operational risk capital charge [figures: 12%, 15%, 18%; 8 business lines]
1990. (B07b) Multiplier used to convert Market Risk and Operational Risk capital charges into equivalent RWA under BCBS 8% norm [figures: 8% CAR; 100/8]
2245. (B07b) Which three approaches were initially introduced under Basel II for operational risk (out of BIA, TSA, FIRB, AMA)? [figures: BIA, TSA, FIRB, AMA]
2258. (B07b) What is the alpha factor percentage applied to average gross income of the last 3 years to compute operational risk capital charge under BIA? [figures: Last 3 years average gross income]
2353. (B07b) Questions on Diamond Dollar Account, AMA operational risk basis, VaR & stress testing, Term Money, effect of SLR reduction, MTM meaning, and identifying ECGC from its formation year ([19:19]).
2364. (B07b) Under the Advanced Measurement Approach (AMA) for operational risk, which three parameters are used to estimate risk?
