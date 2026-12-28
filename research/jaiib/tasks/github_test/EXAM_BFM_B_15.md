# EXAM_BFM_B_15: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_15.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B14

**Warm-up & Homework Check (0:00 – 1:15)**
N001: Picture a Friday night when funding markets freeze overnight and depositors start pulling money out through UPI and mobile banking apps for thirty straight days.
N002: How much unencumbered liquid buffer must a bank hold on day one to survive thirty calendar days of acute stress without collapsing?
(pause 4 seconds)
N003: Basel Three answers with one ratio: the Liquidity Coverage Ratio, or LCR, where High-Quality Liquid Assets divided by thirty-day net cash outflows must be at least one hundred percent.
N004: Before we unpack LCR, let us briefly close last class's exercise: RBI's four cumulative negative mismatch caps are five, ten, fifteen, and twenty percent, while SLS Parts A one to A three go fortnightly within seven days, Part B monthly within fifteen, and Part C quarterly within twenty-one.

**Opening & Branch Moment (1:15 – 2:30)**
N005: Today we build out Basel Three's thirty-day survival shield, covering the High-Quality Liquid Asset tiers, FALLCR, and RBI's first of April, twenty twenty-six run-off updates.
N008: Keep one core trap in view from the start: in the LCR denominator, you divide by net cash outflows after capping expected inflows at seventy-five percent of gross outflows, never by gross outflows and never using uncapped inflows.
N008a: LCR formula and thirty-day net outflow sums are regulars on the exam, showing up in December twenty twenty-three, December twenty twenty-four, and both twenty twenty-six sittings.
N008b: Watch how the exam frames them: LCR sums often appear without options, so you cannot guess from choices, and gross outflows or uncapped inflows are planted as distractors.

**Chapter 1 · Formula, Stress Scenario & HQLA Features (2:30 – 5:15)**
N009: The thirty-day stress scenario blends bank-specific trouble and a market-wide freeze at the exact same time.
N010: RBI lists seven shocks that hit together. Think of three groups. Money stops coming in: retail depositors run, unsecured lenders stay away, and so do some of the lenders who had security. Markets turn against the bank: its own rating falls by up to three notches, so it must hand over more collateral, and haircuts grow. And customers pull: they draw their unused credit lines, and the bank may even buy back its own debt, only to save its name.
N010a: The July twenty twenty-four sitting checked these stress shocks together in a multi-statement question where every one of them applies at once.
N010b: One exam point inside that list: how far must the rating fall in this scenario?
(pause 4 seconds)
N010c: Up to three notches.
N011: Now look at the numerator: not every bond on a bank's balance sheet qualifies as High-Quality Liquid Assets, or HQLA.
N012: First and foremost, the asset must be unencumbered, meaning completely free of any lien or pledge and never already pledged as collateral elsewhere.
N013: It must also carry low risk, easy valuation, low correlation with risky assets, an active liquid market, low volatility, and central-bank eligibility.
N014: Quick mental test: if thirty-day net cash outflows are five hundred and fifty crore, what minimum HQLA is required to meet the one hundred percent floor?
(pause 4 seconds)
N015: Exactly five hundred and fifty crore, because five hundred and fifty divided by five hundred and fifty equals one hundred percent.
N015a: When a bank targets an LCR above one hundred percent, say one hundred and ten or one hundred and fifteen percent, multiply thirty-day net cash outflows by that LCR ratio to find the HQLA held.
N015b: For example, if thirty-day net cash outflows are six hundred crore and the bank maintains one hundred and fifteen percent LCR, multiply six hundred by one point one five to get six hundred and ninety crore of HQLA.
N015c: In the reverse case, when eligible HQLA falls below thirty-day net cash outflows, the rupee shortfall is net cash outflows minus HQLA, and the percentage shortfall is one hundred percent minus the LCR.
N015d: For instance, five hundred and seventy crore of HQLA against six hundred crore of net cash outflows gives an LCR of ninety-five percent, which is a thirty crore or five percentage-point shortfall.
N016: Check your instinct: can a government bond already pledged under a repo borrowing count inside your HQLA stock?
(pause 4 seconds)
N017: No. Once pledged, it is encumbered, and only unencumbered securities qualify as HQLA.
N018a: One quick inflow-cap test before we open the HQLA tiers: gross outflows are one thousand crore and expected inflows are nine hundred crore. What is thirty-day net cash outflow?
(pause 8 seconds)
N018b: Two hundred and fifty crore. If you got one hundred crore, remember inflows cap at seventy-five percent of gross outflows, or seven hundred and fifty crore, so one thousand minus seven hundred and fifty leaves two hundred and fifty crore.
N018c: Thirty calendar days, one hundred percent floor, unencumbered HQLA on top, and inflows capped at seventy-five percent of gross outflows.
[MIND MAP ON SCREEN: lesson-map node 1 "LCR: 30 days · 100 % · inflow cap 75 %"]

**Chapter 2 · HQLA Levels, Haircuts, Caps & FALLCR/MSF (5:15 – 9:30)**
N019: Now let us sort HQLA into its three regulatory tiers. First, name any three qualifying features that make an asset high-quality and liquid.
(pause 5 seconds)
N020: Unencumbered, low risk, and traded in an active liquid market, along with easy valuation and central-bank eligibility.
N021: HQLA sits in three jars: Level one, Level two-A, and Level two-B.
N022: Level one is the purest cash tier: cash in hand, excess Cash Reserve Ratio balance above the statutory minimum, overnight cash parked in RBI's Standing Deposit Facility, or SDF, and excess Statutory Liquidity Ratio government securities.
N023: Watch the CRR trap closely: mandatory statutory CRR never counts. Only excess CRR sitting above the regulatory minimum enters Level one.
N024: RBI also lets banks count a carve-out of mandatory SLR government bonds inside Level one, measured against Net Demand and Time Liabilities, or NDTL, which is essentially the bank's total deposit base. First comes two percent of NDTL under the Marginal Standing Facility, or MSF, RBI's overnight emergency borrowing window.
N024a: Beside that sits sixteen percent of NDTL under FALLCR, the Facility to Avail Liquidity for Liquidity Coverage Ratio, bringing the combined SLR carve-out to eighteen percent of NDTL.
N025: Keep FALLCR's identity crystal clear: FALLCR is an SLR carve-out counted inside Level one HQLA, never a separate standalone borrowing window outside SLR.
N025a: FALLCR's meaning, its sixteen percent NDTL ceiling, and its ninety-day tenure showed up as recently as June twenty twenty-six.
N025b: In not-true or incorrect-statement questions on FALLCR, watch for distractors calling it a separate loan window outside SLR or swapping the sixteen percent FALLCR share with the two percent MSF share.
N026: Also note a fresh first of April, twenty twenty-six update: Level one government securities must now reflect RBI's margin haircuts from the Liquidity Adjustment Facility, or LAF, and MSF, meaning the safety discount deducted from bond values.
N027: Next come the two Level two jars: Level two-A assets, like double A minus or higher non-financial corporate bonds and twenty percent risk-weight sovereign or multilateral bonds, take a fifteen percent haircut; Level two-B assets, like A-plus to triple B minus corporate bonds and qualifying index equities, take a fifty percent haircut in India.
N027a: Haircuts and the fifteen percent Level two-B cap have shown up in December twenty twenty-three and June twenty twenty-six, often as without-options blanks.
N027b: Under the standard Basel Three haircut table, Level one cash, excess CRR, and SDF take a zero percent haircut, Level two-A takes fifteen percent, and Level two-B takes fifty percent.
N027c: Keep both straight for exam day: standard haircut sums use zero, fifteen, and fifty percent, while from the first of April, twenty twenty-six, Level one government securities also absorb RBI's LAF and MSF margin haircuts.
N028: Two portfolio caps sit on the Level two jars: total Level two cannot exceed forty percent of adjusted HQLA, and Level two-B alone cannot exceed fifteen percent of adjusted HQLA.
N028a: Watch the classic swap trap: never mix up Level two-B's fifteen percent share cap with Level two-B's fifty percent haircut or Level two-A's fifteen percent haircut.
N029: Let us test the forty percent cap with numbers: suppose a bank has six hundred crore of Level one, plus after haircuts three hundred and fifty crore of Level two-A and one hundred crore of Level two-B.
N030: Here is the quick ratio trick: if Level two can be at most forty percent of total HQLA, then Level one must be at least sixty percent, and forty divided by sixty equals two-thirds. So Level two is capped at two-thirds of Level one: two-thirds of six hundred crore is four hundred crore.
N031: Actual Level two is three hundred and fifty plus one hundred, or four hundred and fifty crore. Deduct the fifty crore excess, leaving six hundred plus four hundred, or one thousand crore of adjusted HQLA.
N031a: The smaller cap works the same way. If Level two-B can be at most fifteen percent, then Level one and Level two-A must be at least eighty-five. So take Level one plus two-A, multiply by fifteen, divide by eighty-five.
N031b: Try it. After haircuts, Level one is one thousand five hundred crore, two-A is two hundred, and two-B is four hundred. How much of two-B counts, and what is the total HQLA?
(pause 12 seconds)
N031c: One thousand seven hundred times fifteen, divided by eighty-five, is three hundred. So one hundred crore of two-B is lost, and HQLA is one thousand five hundred plus two hundred plus three hundred, two thousand crore. Three hundred out of two thousand is exactly fifteen percent.
N031d: RBI writes one more test into the formula, fifteen over sixty of Level one alone. It bites only when two-A is so large that the forty percent cap is hit too.
N032: Quick check: combined across MSF and FALLCR, what percentage of NDTL can banks carve out of mandatory SLR into Level one?
(pause 4 seconds)
N033: Eighteen percent of NDTL: two percent MSF plus sixteen percent FALLCR.
N034a: Second check: is FALLCR a separate standalone RBI borrowing window outside SLR?
(pause 4 seconds)
N034b: No. FALLCR is a sixteen percent SLR carve-out counted inside Level one HQLA.
N034c: Third check: a bank holds four thousand crore of mandatory CRR and two hundred crore of excess CRR. How much enters Level one HQLA?
(pause 8 seconds)
N034d: Only two hundred crore of excess CRR. Mandatory CRR is excluded completely.
N034e: Only excess CRR plus eighteen percent SLR carve-out enter Level one. Haircuts run zero, fifteen, fifty. Level two caps at forty percent and Level two-B at fifteen percent.
[MIND MAP ON SCREEN: node 2 "HQLA: 0 · 15 · 50 % | caps 40 · 15 %"]

**Chapter 3 · Run-off Rates (1 Apr 2026) & 75% Inflow Cap (9:30 – 13:00)**
N035: Now we move to the denominator: thirty-day cash outflows and inflows. Before we open the run-off table, what haircut applies to Level two-A assets?
(pause 4 seconds)
N036: Fifteen percent.
N037: Pay close attention to RBI's amendment dated twenty-first April, twenty twenty-five, which took effect from the first of April, twenty twenty-six.
N038: Retail and Small Business Customer deposits enabled with Internet and Mobile Banking, or IMB, including UPI, now carry an extra two point five percent run-off buffer. Remember a Small Business Customer, or SBC, is a non-financial small business with aggregate funding up to seven point five crore rupees.
N039: So digital IMB-enabled stable retail deposits, meaning insured accounts where the customer has an established relationship like a salary account, rise from five percent to seven point five percent; less stable retail deposits, such as uninsured or high-value balances, rise from ten percent to twelve point five percent. Non-IMB deposits remain at five percent and ten percent.
N040: At the same time, unsecured wholesale funding from non-financial entities like trusts, partnerships, limited liability partnerships, and associations of persons drops from one hundred percent to forty percent, unless they qualify as Small Business Customers up to seven point five crore.
N041: On the inflow side, only contractual inflows from fully performing exposures within thirty days count, and they are capped at seventy-five percent of total gross cash outflows, which means net cash outflows can never fall below twenty-five percent of gross outflows.
N042: Let us run a quick calculation: one thousand crore of digital stable retail deposits at seven point five percent, plus eight hundred crore of digital less stable deposits at twelve point five percent, with one hundred and twenty crore of performing thirty-day inflows.
N043: First find gross outflows: one thousand times zero point zero seven five gives seventy-five crore, and eight hundred times zero point one two five gives one hundred crore, totalling one hundred and seventy-five crore.
N043a: Next check the seventy-five percent inflow cap: one hundred and seventy-five times zero point seven five is one hundred and thirty-one point two five crore. Because our one hundred and twenty crore inflows sit below that cap, all one hundred and twenty crore count, leaving fifty-five crore of net outflows.
N044: The logic is plain branch reality: because deposits can leave in seconds over UPI, RBI raised digital run-off buffers to match modern withdrawal speed.
N045: Quick check: from the first of April, twenty twenty-six, what is the run-off factor for IMB-enabled less stable retail deposits?
(pause 4 seconds)
N046: Twelve point five percent.
N047a: And if a large non-SBC corporate trust places one hundred crore of unsecured wholesale funding, what run-off applies from the first of April, twenty twenty-six?
(pause 5 seconds)
N047b: Forty percent, or forty crore, down from the old one hundred percent rate.
N047p: And money that a company must keep with the bank for its clearing, custody or cash management does not run so easily. These operational deposits take twenty-five percent, or only five percent if they are insured.
N047j: April twenty twenty-six changed the denominator in two places. Digital retail pays two point five more, so seven point five and twelve point five. Non-financial entities come down from one hundred to forty. And inflows still cap at seventy-five percent.
[MIND MAP ON SCREEN: node 3 "run-offs 1 Apr 2026: 7.5 · 12.5 · 40 %"]
N048: Now let us cover stress breaches, FALLCR pricing, foreign-currency LCR, and key exam traps.
N050: First, can a bank dip below one hundred percent LCR during genuine liquidity stress?
(pause 4 seconds)
N050a: Yes. HQLA is a shock absorber meant to be used during real stress, not locked in a glass case.
N051: However, any breach below one hundred percent must be reported immediately to RBI's Department of Supervision along with a restoration plan, and banks disclose their LCR in annual financial statements under RBI's prescribed format.
N052: Keep three classic exam traps side by side: first, only excess CRR counts as Level one HQLA, never mandatory CRR.
N053: Second, FALLCR is an SLR carve-out inside HQLA, never a standalone loan facility.
N054: Third, always use the first of April, twenty twenty-six rates of seven point five, twelve point five, and forty percent, never the outdated pre-twenty twenty-six table.
N055: When a bank actually draws liquidity under FALLCR, the borrowing cost is the LAF repo rate plus two hundred basis points, available for up to ninety days.
N056: And a bank may tap FALLCR only after exhausting every other eligible High-Quality Liquid Asset, including its two percent MSF carve-out.
N056a: The bank must even declare to RBI that everything else is used up. And the bonds take the same haircuts as under MSF.
N057: Remember the seven point five crore threshold for Small Business Customers: deposits up to seven point five crore follow retail run-off rates, whereas larger non-financial entities take forty percent.
N058: One more April twenty twenty-six rule: if a non-callable fixed deposit is contractually pledged as collateral for a loan, treat it as callable for LCR.
N059: Keep the corporate bond boundary sharp: double A minus or higher non-financial corporate bonds sit in Level two-A, whereas A-plus to triple B minus bonds and qualifying equities sit in Level two-B.
N060: Commercial banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, maintain at least one hundred percent LCR daily at both solo and consolidated levels, and report it monthly.
N060a: Beyond domestic rupees, banks must also monitor and report LCR separately for every significant foreign currency.
N060b: A foreign currency is significant when aggregate liabilities in that currency equal five percent or more of the bank's total liabilities. For example, on one lakh crore of total liabilities, US dollar liabilities of five thousand crore trigger a separate US dollar LCR.
N061: Operationally, HQLA must sit under the dedicated control of the liquidity management function, free of transfer barriers, and treasury must periodically monetise a small sample via repo or outright sale to verify market access.
N062: Finally, never count contingent credit lines or central bank liquidity facilities as expected thirty-day cash inflows.
N062a: Let us run three quick checks before our full branch case. First: at what percentage of total liabilities does a foreign currency trigger its own separate LCR?
(pause 4 seconds)
N062b: Five percent of the bank's total liabilities.
N062c: Second: if a bank draws HQLA below one hundred percent during stress, who must it inform immediately?
(pause 4 seconds)
N062d: RBI's Department of Supervision, together with a restoration plan.
N062e: Third: under the April twenty twenty-six rules, how is a non-callable fixed deposit treated for LCR if it is pledged as loan collateral?
(pause 4 seconds)
N062f: Treated as callable for LCR purposes.
N062u: So a bank may spend its HQLA in stress, but it must report immediately to RBI's Department of Supervision with a restoration plan. Watch the five percent foreign-currency LCR trigger, and treat pledged non-callable FDs as callable.
[MIND MAP ON SCREEN: node 4 "breach → report at once + plan"]
N047c: Now let us work a complete balance-sheet case for South Bank step by step. Feel free to jot figures down or pause whenever you want.
(pause 8 seconds)
N047k: Step one, Level one HQLA: South Bank holds one thousand crore cash, two thousand five hundred crore mandatory CRR, six hundred crore excess CRR, and two thousand four hundred crore excess SLR already adjusted for margin haircuts. Drop mandatory CRR completely, and Level one totals one thousand plus six hundred plus two thousand four hundred, or four thousand crore.
N047l: Now add Level two: South Bank also holds two thousand crore of double A minus Level two-A bonds and six hundred crore of A-plus Level two-B bonds. Apply the fifteen percent and fifty percent haircuts, check both caps, and find total eligible HQLA.
(pause 14 seconds)
N047d: Six thousand crore. Level two-A takes a fifteen percent haircut, so multiply two thousand by zero point eight five to get one thousand seven hundred crore. Level two-B takes a fifty percent haircut, so multiply six hundred by zero point five zero to get three hundred crore. Total Level two is two thousand crore, well inside two-thirds of four thousand, and Level two-B at three hundred is well inside fifteen percent of six thousand, giving six thousand crore total HQLA.
N047e: Step two, thirty-day gross outflows under the first of April, twenty twenty-six rules. First, retail: South Bank has forty thousand crore of IMB-enabled stable retail deposits and forty thousand crore of IMB-enabled less stable retail deposits.
(pause 8 seconds)
N047m: Second, wholesale: ten thousand crore of unsecured deposits from non-financial trusts, plus thirteen thousand crore of maturing unsecured wholesale funding at one hundred percent run-off. What are total gross cash outflows?
(pause 18 seconds)
N047f: Twenty-five thousand crore. Forty thousand times zero point zero seven five gives three thousand crore; forty thousand times zero point one two five gives five thousand crore; ten thousand times zero point four zero gives four thousand crore; plus thirteen thousand crore wholesale gives twenty-five thousand crore gross outflows.
N047g: Now apply the seventy-five percent inflow cap: South Bank expects nineteen thousand five hundred crore of performing thirty-day inflows. Seventy-five percent of twenty-five thousand crore is twenty-five thousand times zero point seven five, or eighteen thousand seven hundred and fifty crore. Because nineteen thousand five hundred exceeds that cap, cap inflows at eighteen thousand seven hundred and fifty crore. Subtracting eighteen thousand seven hundred and fifty from twenty-five thousand leaves six thousand two hundred and fifty crore of net cash outflows.
N047h: Step three: with six thousand crore of eligible HQLA and six thousand two hundred and fifty crore of net cash outflows, compute South Bank's LCR percentage and its rupee shortfall to reach one hundred percent.
(pause 12 seconds)
N047i: Divide six thousand by six thousand two hundred and fifty and multiply by one hundred to get ninety-six percent LCR. Subtracting six thousand from six thousand two hundred and fifty gives a two hundred and fifty crore HQLA shortfall, or four percentage points below the one hundred percent floor.

**Chapter 4 · Breach Procedure, Stress Use & Traps (13:00 – 15:00)**
N062g: Now a past-exam round of seven questions with fresh numbers and mixed formats. Question one, without options: a bank holds nine hundred crore of HQLA against thirty-day net cash outflows of seven hundred and fifty crore. What is its LCR, and does it pass the floor?
(pause 10 seconds)
N062h: One hundred and twenty percent, calculated as nine hundred divided by seven hundred and fifty times one hundred, so it comfortably passes the one hundred percent floor.
N062i: Question two, three statements on Basel Three LCR. Statement one: the stress horizon is thirty calendar days. Statement two: it blends bank-specific and market-wide shocks. Statement three: mandatory CRR counts as Level one HQLA. Which statements are correct?
(pause 10 seconds)
N062j: One and two only. Statement three is false because only excess CRR enters Level one.
N062k: Question three, spot the false statement about FALLCR. Option A, it can be used only after all other HQLA including the MSF share; Option B, it can be availed for up to ninety days; Option C, it is priced at the LAF repo rate plus one hundred basis points; Option D, its ceiling is sixteen percent of NDTL. Which option is not true?
(pause 14 seconds)
N062l: Option C is not true. FALLCR is priced at the LAF repo rate plus two hundred basis points, not one hundred.
N062m: Question four, without options: up to what aggregate funding amount is a non-financial Small Business Customer treated under retail deposit run-off rates?
(pause 5 seconds)
N062n: Seven point five crore rupees.
N062o: Question five is a small case. A bank holds three thousand two hundred crore of Level one assets, one thousand two hundred crore of Level two-A bonds, and four hundred crore of Level two-B bonds, all before haircuts. Its thirty-day net cash outflows are four thousand crore. What is its LCR? Take your calculator, and pause the video if you need longer.
(pause 18 seconds)
N062p: One hundred and ten point five percent. Level two-A after its fifteen percent haircut is one thousand two hundred times zero point eight five, or one thousand and twenty crore; Level two-B after its fifty percent haircut is two hundred crore. Adding three thousand two hundred gives four thousand four hundred and twenty crore of eligible HQLA, well within both caps. Dividing four thousand four hundred and twenty by four thousand times one hundred gives one hundred and ten point five percent.
N062q: Question six, April twenty twenty-six run-off check: a bank holds five hundred crore of IMB-enabled less stable retail deposits and three hundred crore of unsecured deposits from a non-financial partnership firm. What is the combined thirty-day cash outflow?
(pause 16 seconds)
N062r: One hundred and eighty-two point five crore. Five hundred times zero point one two five gives sixty-two point five crore, plus three hundred times zero point four zero gives one hundred and twenty crore, totalling one hundred and eighty-two point five crore.
N062s: Question seven: a bank with eighty thousand crore in total liabilities holds four thousand four hundred crore in Euro-denominated liabilities. Must it monitor a separate Euro LCR, and what is the threshold?
(pause 10 seconds)
N062t: Yes. Four thousand four hundred divided by eighty thousand times one hundred is five point five percent, which crosses the five percent significant-currency threshold.
N062v: One last look, from memory. The formula first: how many days, what floor, and which cap on inflows?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty boxes]
(pause 8 seconds)

**Practice, Map Recap & Homework (15:00 – 16:30)**
N069: Thirty calendar days, one hundred percent floor, unencumbered HQLA on top, and inflows capped at seventy-five percent of gross outflows. Then the tiers and the new run-offs?
[MIND MAP ON SCREEN: node 1 fills]
(pause 5 seconds)
N069a: Only excess CRR plus eighteen percent SLR carve-out enter Level one, haircuts run zero, fifteen, fifty, Level two caps at forty and Level two-B at fifteen. April twenty twenty-six moves digital retail to seven point five and twelve point five and cuts non-financial entities to forty percent. And if the ratio breaks?
[MIND MAP ON SCREEN: node 2 "tiers" fills, then node 3 "run-offs 1 Apr 2026: 7.5 · 12.5 · 40 %" on "April"]
(pause 4 seconds)
N069b: Spend HQLA in stress but report immediately to RBI's Department of Supervision with a restoration plan. Track any foreign currency at five percent of total liabilities, and treat pledged non-callable FDs as callable.
[MIND MAP ON SCREEN: node 4 "breach → report at once + plan" fills; the whole map glows once; the Module B map's branch 8 adds "LCR"]
(pause 1 seconds)
N070: Next class finishes liquidity and Module B with the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the Basel Three liquidity returns.
N071: One short exercise to carry into next class: write out the April twenty twenty-six run-off table and both Level two HQLA caps from memory.
N072: Check the seventy-five percent inflow cap before you divide, every single time. Let the run-off table sink in; the next class is Module B's last page.

## The questions
46. (B14) 3-4 numericals on Liquidity Coverage Ratio (LCR) calculation (outflows, inflows, net cash outflow) [figures: 3-4 marks]
101. (B14) Question on LCR related to 110% [figures: 110%]
178. (B14) High Quality Liquid Assets (HQLA) Level 2A and Level 2B under Basel III LCR
244. (B14) Haircut percentages on HQLA Level 2A and Level 2B under Basel III LCR
264. (B14) Cash inflow and outflow / net cash outflow for LCR
303. (B14) NPA, Provisioning case study, LCR, inflow/outflow & net cash outflow, bank-related buckets, NIM calculation, EVA
327. (B14) NPA, HQLA, RSA/RSL gap mismatch
359. (B14) Provisions, NPA provision, LCR calculation, Balance sheet, NII/NIM
456. (B14) Maximum share of Level 2B assets in total stock of HQLA
495. (B14) Calculate bank's HQLA given LCR of 100% and 30-day net cash outflow of Rs 550 Cr [figures: LCR 100%; Net cash outflow 550 Cr]
499. (B14) Case study of CRR, Marginal Standing Facility (MSF), option contract case study, ALM (NII/NIM/EER), LCR, HQLA, Basis Risk, NPA crop loan (Shift 2 & 3)
522. (B14) Numerical questions on Liquidity Coverage Ratio (LCR). [figures: 3-4 marks]
558. (B14) Questions on Liquidity Coverage Ratio (LCR) and High Quality Liquid Assets (HQLA).
586. (B14) MCQ on the Liquidity Coverage Ratio (LCR) formula.
587. (B14) Case study or numerical on net cash outflow for LCR.
628. (B14) Case study on calculating net cash outflow for Liquidity Coverage Ratio (LCR).
635. (B14) Question on the Liquidity Coverage Ratio (LCR) formula.
750. (B14) MCQ and numerical on Liquidity Coverage Ratio (LCR), stock of HQLA, and net cash outflows over next 30 days. [figures: 30 days]
775. (B14) Question on HQLA and Liquidity Coverage Ratio (LCR) formula.
783. (B14) Case study on Liquidity Coverage Ratio (LCR) requiring calculation of net cash outflow from inflow/outflow mismatch.
823. (B14) Question on FALLCR (Facility to Avail Liquidity for Liquidity Coverage Ratio)
874. (B14) Question on High Quality Liquid Assets (HQLA) levels and haircuts
889. (B14) Numerical question on High Quality Liquid Assets (HQLA) and LCR
907. (B14) Question on LCR with 110% cash flow and accelerated provisioning [figures: 110%]
909. (B14) Question on FALLCR tenure
966. (B14) Meaning of FALLCR (Facility to Avail Liquidity for Liquidity Coverage Ratio)
1026. (B14) Haircuts applicable to Level 1 and Level 2A HQLA assets under LCR
1046. (B14) Incorrect-statement question on features of FALLCR
1312. (B14) Case study (Popular Bank Ltd - LCR): Calculate the eligible amount of Level 1 HQLA. [figures: Level 1 HQLA = 65,000; Level 2A = 10,000; Level 2B = 5,000; Net cash outflow (30 days) = 79,000]
1313. (B14) Case study (Popular Bank Ltd - LCR): Calculate the eligible amount of Level 2A HQLA after applicable haircut. [figures: Level 2A HQLA = 10,000]
1314. (B14) Case study (Popular Bank Ltd - LCR): Calculate the shortfall in total eligible HQLA required to maintain at least 100% LCR. [figures: Eligible HQLA = 76,000; Net cash outflow = 79,000]
1315. (B14) Case study (Popular Bank Ltd - LCR): Calculate the bank's Liquidity Coverage Ratio (LCR) based on the given data. [figures: Eligible HQLA = 76,000; Net cash outflow = 79,000]
1443. (B14) Which of the following are stress scenarios specified by BCBS for maintaining Liquidity Coverage Ratio (retail deposit run-off, partial loss of unsecured/secured short-term funding, additional contractual outflows)?
1494. (B14) A bank maintains an LCR of 110% with 30-day total net cash outflows of Rs 550 crore. Calculate the HQLA maintained (no options). [figures: LCR = 110%; Net cash outflow = Rs 550 crore]
1524. (B14) Which stress scenarios are specified by BCBS under the Liquidity Coverage Ratio (retail run-off, partial loss of unsecured/secured funding, additional contractual outflows on rating downgrade)?
1535. (B14) What is the haircut applied to Level 2A and Level 2B securities under High Quality Liquid Assets (HQLA)?
1594. (B14) Case study on HQLA / Liquidity Ratio including HQLA.
1610. (B14) Without-options fill-in-the-blank: Level 2B assets should comprise no more than what percent of the total stock of HQLA?
1637. (B14) Level 2B assets should comprise not more than what percentage of the total stock of HQLA?
1733. (B14) Which ultra-short-term liquidity ratio ensures enough cash/HQLA to cover 30 calendar days of stress? [figures: 30 calendar days]
1736. (B14) What are the haircuts for Level 2A and Level 2B assets under HQLA?
1762. (B14) Question on HQLA Level 2A and 2B under Basel III LCR.
1785. (B14) High Quality Liquid Assets (HQLA) and unencumbered HQLA under Liquidity Coverage Ratio (LCR)
1865. (B14) Calculate Liquidity Coverage Ratio (LCR) given HQLA of 50 million and 30-day net cash outflow of 40 million [figures: HQLA 50M; 30-day net cash outflow 40M]
1992. (B14) Stress scenarios specified by BCBS under Liquidity Coverage Ratio (LCR) (retail deposit run-off, partial loss of unsecured wholesale/secured short-term funding, downgrade outflows) [figures: 30 days]
2209. (B14) Calculate High-Quality Liquid Assets (HQLA) given LCR of 110% and 30-day net cash outflow of 550 [figures: LCR 110%; 30-day net cash outflow 550]
2229. (B14) Formula / calculation for LCR and HQLA
2281. (B14) Level 2B assets should comprise no more than what percentage of the total stock of HQLA? (asked without options)
2286. (B14) Calculate Liquidity Coverage Ratio (LCR) from a provided bank balance sheet (also detailed at [5:26]).
2298. (B14) Calculate total HQLA after applying haircuts to Level 1, Level 2A, and Level 2B assets. [figures: L1: Cash 2,000 cr + Excess SLR 6,000 cr (0% haircut); L2A: Corp bonds 3,000 cr + Covered bonds 2,000 cr (15% haircut); L2B: 1,200 cr + 800 cr (50% haircut)]
2314. (B14) Calculate HQLA given Liquidity Coverage Ratio (LCR) and 30-day net cash outflows. [figures: LCR 110%; 30-day net cash outflows Rs 550 cr]
2368. (B14) When is a currency considered a "significant currency" requiring separate LCR calculation? [figures: 5% or more of total liabilities]
