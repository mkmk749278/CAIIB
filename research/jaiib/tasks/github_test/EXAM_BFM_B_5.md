# EXAM_BFM_B_5: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_5.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B05

**Warm-up**
N001: Picture two Indian banks with the exact same twelve per cent capital ratio and healthy profits, yet RBI lets only one of them pay out freely to its shareholders. By the middle of this class, you'll calculate why.
N002: Last class ended on this: Basel One's Tier One mixed equity, preference shares and disclosed reserves. Which single piece does Basel Three value most?
(pause 4 seconds)
N003: Common equity: paid-up equity shares and the reserves kept back from profits. It comes first because it absorbs losses immediately on any ordinary day, and the bank never has to repay it.
N004: Now look at our two twelve-per-cent banks. Bank One holds ten per cent in common equity. Bank Two holds only seven and a half per cent in common equity, filling the remaining four and a half per cent with preference shares and bonds, enough to fill their own share of the minimum.
(pause 1 seconds)
N005: Both earn good profits. Which one will RBI let pay out less, and how much less? Keep your guess; you'll work it out yourself in chapter two.
(pause 4 seconds)

**Chapter 1 · What counts as capital**
N006: Picture regulatory capital as a three-layer stack of bricks. At the bottom sits the strongest layer: Common Equity Tier One, CET one for short.
N007: Inside CET one go two familiar buckets: first, paid-up equity shares and share premium; second, disclosed reserves, including statutory reserves, capital reserves from selling assets, other free reserves, last year's profit and loss balance, and the AFS reserve on available-for-sale bonds, where a negative balance comes off.
N008: Current-year profit can also count every quarter if the quarterly accounts are audited or under limited review, after setting aside a pro-rata share for expected dividends.
N009: The next layer up is Additional Tier One, AT one, made of perpetual instruments with no maturity date: perpetual non-cumulative preference shares, PNCPS, and perpetual debt instruments, PDI.
N010: Non-cumulative is the crucial word: if the bank skips a coupon or dividend, it is gone forever and does not pile up. The bank can call these instruments back only after at least five years, and only with RBI's prior approval.
N010w: AT one bonds carry a tripwire. If common equity falls to six point one two five per cent of risk-weighted assets, these bonds are written down or turned into shares, so their holders take the loss while the bank is still open.
N011: CET one and AT one together form Tier One. On top sits Tier Two, with two main pieces: general provisions kept as an unallocated cushion for standard assets, capped at one point two five per cent of credit risk-weighted assets, and subordinated bonds with at least five years' original maturity.
N012: Watch one classic slip: a specific provision against a loan that has already turned bad, a non-performing asset or NPA, is not capital. It is already spoken for; only the general cushion counts.
N012a: And one more thing eats capital. When RBI inspects the bank and finds that provisions on bad loans were too low, the missing amount must be booked. It eats the profit, and so it eats the capital, and the ratio falls.
N013: These layers sit in that order for one clear reason: Tier One is going-concern capital that absorbs losses while the bank keeps operating, while Tier Two is gone-concern capital that absorbs losses only in liquidation. Which layer do depositors want more of?
(pause 4 seconds)
N014: Going-concern capital, of course. A bank that has to be wound up before its cushion works has already failed them.
N015: Tier Two subordinated bonds follow a simple five-year countdown: once a bond enters its last five years, it loses twenty per cent of its capital value every year. So four to five years left knocks off twenty per cent, three to four knocks off forty, two to three sixty, one to two eighty, and under one year nothing counts.
N016: Try one quickly: a Tier Two bond of five hundred crore rupees has two and a half years left to maturity. How much counts as capital?
(pause 10 seconds)
N017: Two hundred crore. Two and a half years sits in the two-to-three-year band, so sixty per cent is knocked off and forty per cent of five hundred crore counts.
N018: Next come deductions, items that look like capital on paper but cannot absorb real losses: goodwill and other intangibles, current and brought-forward losses, deferred tax assets arising from past losses, and any investments in the bank's own shares. All of these are deducted straight from common equity.
N018a: Two smaller ones to know. If two banks buy each other's capital, no new money has come in, so that cross holding is deducted. And tax assets that come only from timing differences are allowed, but only up to ten per cent of common equity.
N019: Revaluation reserves on bank premises are another favourite question: upward gains on a building can count, but after a fifty-five per cent discount, so forty-five per cent counts, provided two independent valuers assess the property at least once every three years. The bank may place the qualifying portion in common equity or Tier Two.
N019a: One small brother of it: a bank with branches abroad keeps a Foreign Currency Translation Reserve, FCTR, for the rate differences in their accounts. It counts as common equity after a twenty-five percent discount, so seventy-five percent counts.
N020: That fifty-five per cent discount came up in December twenty twenty-six. Watch the wording closely: a fifty-five per cent discount means forty-five per cent counts.
N021: And one leftover from nineteen ninety-six: Tier Three short-term bonds for market risk no longer exist. Basel Three eliminated Tier Three completely.
N024: Tier One is going-concern capital while the bank runs; Tier Two is gone-concern capital in liquidation. Goodwill and losses come out of common equity, and property revaluation counts at forty-five per cent.
[MIND MAP ON SCREEN: lesson-map node 1 "layers: C-E-T 1 · A-T 1 · Tier 2 · deductions"]
(pause 1 seconds)
N024a: Two old textbook words, so they don't surprise you. Undisclosed reserves were a Tier Two item in the first Basel rules; under today's RBI rules you do not count them. And risk-weighted assets divided by total assets is called risk-weight density: it tells you how risky the average rupee of the bank is.

**Chapter 2 · The minimums and the conservation buffer**
N025: Now let's put RBI's exact percentages on those three layers, all measured against risk-weighted assets.
(pause 3 seconds)
N027: Minimum CET one is five point five per cent. Minimum Tier One is seven per cent. Minimum total capital, CRAR, is nine per cent.
N028: Subtract those minimums and the caps fall right out: seven minus five point five means AT one can fill at most one point five per cent of the minimum, and nine minus seven means Tier Two can fill at most two per cent.
N028a: Put rupees on it. Say risk-weighted assets are forty thousand crore. One and a half per cent of that is six hundred crore, the most AT one can fill. Two per cent is eight hundred crore, the most Tier Two can fill.
N028b: Papers also ask it backwards. Tier One is three thousand six hundred crore and the Tier One ratio is nine per cent. So what were the risk-weighted assets? Three thousand six hundred, divided by nine, times one hundred: forty thousand crore.
N029: Extra common equity can always step up to fill Tier One or total capital gaps, and extra AT one can fill a Tier Two gap, but nothing lower can ever stand in for common equity.
N030: Two older Basel One and Two limits still appear in some textbooks: Tier Two up to one hundred per cent of Tier One, and perpetual debt up to fifteen per cent of Tier One. Neither exists in today's RBI rules, where the caps are one point five and two per cent of risk-weighted assets; pick a hundred or fifteen only if an exam question names the old rule and offers only the old figure.
N031: Now add the first buffer: the capital conservation buffer, CCB, equal to two point five per cent of risk-weighted assets, held entirely in common equity. Does it sit inside the nine per cent minimum, or on top of it?
(pause 4 seconds)
N032: On top. The nine per cent is the floor and the buffer sits above it. Add two point five to each step: CET one plus buffer is eight per cent, Tier One plus buffer is nine point five per cent, and total capital plus buffer is eleven point five per cent.
N032a: So when the paper shows a table of banks, test each line by itself. A bank can clear nine per cent in total and still fail Tier One at seven, or miss the eleven point five with the buffer.
N033: Basel's global minimums are one percentage point lower at every step: four point five, six, and eight, plus the same two point five buffer, giving ten point five per cent in all. India keeps its bar one full point higher.
N034: That eight per cent figure for common equity plus buffer came up in July twenty twenty-four and again in June twenty twenty-six.
N035: It is called a buffer rather than a minimum because a bank is allowed to dip into it during genuine stress. What it cannot do while the buffer is thin is keep distributing profits freely.
N036: So RBI puts a conservation tap on all distributions: dividends, share buybacks, discretionary staff bonuses, and AT one coupons. The deeper common equity falls inside the buffer, the larger the share of earnings the bank must retain.
N037: You can build the five bands yourself. Start at five point five and step up by zero point six two five each time, to six point one two five, six point seven five, seven point three seven five, and eight. Retention starts at one hundred per cent and drops twenty points a band, eighty, sixty, forty, and then zero above eight.
N039: Now solve our opening puzzle. Bank Two has common equity of seven and a half per cent. Which band is it in, and what share of earnings must it keep back?
(pause 6 seconds)
N040: Seven point five sits between seven point three seven five and eight, so it must retain forty per cent, capping all payouts together at sixty per cent of earnings. Bank One, at ten per cent common equity, has no buffer cap. Same twelve per cent total ratio, very different freedom, and dividends themselves face an even tighter rule that we'll see shortly.
N041: Watch one subtle RBI example: a bank holds nine per cent common equity, with zero AT one and zero Tier Two. Is its conservation buffer full?
(pause 5 seconds)
N042: Empty. Common equity must first fill the one point five per cent AT one slot and the two per cent Tier Two slot inside the nine per cent floor, leaving zero for the buffer and forcing one hundred per cent retention.
N043: Three quick rules on using the buffer: draw it down only under genuine stress rather than to chase market share; put a plan to rebuild it into the bank's ICAAP, its own capital assessment from our Pillar Two class; and when the standalone bank ratio and the consolidated group ratio differ, follow the lower one for payout limits.
N044a: Past papers take this one step further and let two or three years pass. The bank's loans grow, a little profit is added every year, and you must say if common equity still reaches eight per cent. It is only slow work, so let's do one together.
N044b: Risk-weighted assets are eighty thousand crore, and they grow by twenty-five per cent every year. Common equity is seven thousand crore. Each year the bank keeps profits equal to one per cent of that year's closing risk-weighted assets. We want the position after two years.
N044c: Year one. Eighty thousand times one point two five is one lakh. One per cent of that is one thousand, so common equity becomes eight thousand.
N044d: Your turn for year two. Grow the assets first, then add the profit. What is common equity now, and is it eight per cent?
(pause 12 seconds)
N044e: One lakh times one point two five is one lakh twenty-five thousand. One per cent is one thousand two hundred and fifty, so common equity is nine thousand two hundred and fifty. Eight per cent of one lakh twenty-five thousand is ten thousand.
N044f: So the bank is short by seven hundred and fifty crore. It earned a profit in both years, and still it fell behind, because its loans grew faster than its capital.
N044g: Two slips to avoid. Do not add twenty-five and twenty-five and call it fifty per cent; growth sits on growth. And read the profit rate slowly: a recalled question had zero point zero one per cent, and that is one rupee in every ten thousand, not one in a hundred.
N045: Hold those minimums together: India's floor is five point five, seven, and nine, plus two point five of conservation buffer in common equity on top, taking the totals to eight, nine and a half, and eleven point five.
[MIND MAP ON SCREEN: lesson-map node 2 "5.5 · 7 · 9 · C-C-B 2.5 → 8 · 11.5 · payout tap"]
(pause 1 seconds)

**Chapter 3 · Buffers that switch on, and the biggest banks**
N046: Now meet the conservation buffer's cousin: the countercyclical capital buffer, which moves against the credit cycle, building up during a lending boom and releasing during a downturn.
(pause 3 seconds)
N048: Regulators use it for two jobs: slowing down excessive credit growth during a boom, and releasing capital in a slump so banks keep lending to the real economy.
N049: It ranges from zero to two point five per cent of risk-weighted assets, held entirely in common equity.
N050: RBI's main trigger is the credit-to-GDP gap, meaning how far total bank credit as a share of gross domestic product has climbed above its long-term trend, read alongside gross NPA growth.
N051: The buffer activates once that gap crosses three percentage points and reaches the full two point five per cent at fifteen percentage points. Banks normally receive four quarters' advance notice, often in the year's first bi-monthly monetary policy statement.
N052: Today India's countercyclical buffer stands at zero: the framework is in place, and in its May twenty twenty-six review RBI confirmed there is no need to activate it.
N053: Now the biggest banks. Some banks are so large and so tied to everyone else that their fall would shake the whole system. Too big to fail, people say. Basel's answer: make them hold more common equity.
N054: There are two labels to separate: a G-SIB is a global systemically important bank named globally, while a D-SIB is a domestic systemically important bank named by the home regulator, RBI in India.
N055: RBI scores banks each year on four factors: size, interconnectedness, substitutability, meaning how hard it is to replace their services, and complexity. The framework began in twenty fourteen.
N056: The extra common equity surcharge runs in five buckets of zero point two zero per cent each, from bucket one at zero point two zero up to bucket five at one per cent, with bucket five kept empty as a deterrent against growing even more systemic.
N057: Can you name India's three D-SIBs and their current buckets?
(pause 5 seconds)
N058: State Bank of India in bucket four at zero point eight zero per cent, HDFC Bank in bucket two at zero point four zero per cent, and ICICI Bank in bucket one at zero point two zero per cent, confirmed in RBI's November twenty twenty-six list.
N059: Watch older study notes that list SBI at zero point six zero and HDFC Bank at zero point two zero: those applied only until March twenty twenty-five, before the move to buckets four and two took effect on the first of April, twenty twenty-five.
N060: The D-SIB surcharge sits on top of the conservation buffer, in common equity, so just add it to eight per cent. State Bank of India, HDFC Bank, ICICI Bank: how much common equity does each one need to clear all its buffers?
(pause 12 seconds)
N060a: State Bank of India needs eight point eight per cent, HDFC Bank eight point four, and ICICI Bank eight point two.
(pause 1 seconds)
N062: Now for a foreign global bank working in India: if it runs as branches here, it carries its home global surcharge in proportion to its Indian risk-weighted assets, or the higher figure if RBI also names it a D-SIB. If it incorporates here as a wholly owned subsidiary, RBI treats it like a domestic Indian bank with no global surcharge.
N064: Both D-SIB names and buckets came up in December twenty twenty-three and December twenty twenty-six. So remember: countercyclical buffer runs from zero to two point five in common equity and sits at zero today; D-SIBs hold extra common equity, State Bank zero point eight, HDFC Bank zero point four, ICICI Bank zero point two.
[MIND MAP ON SCREEN: lesson-map node 3 "countercyclical 0–2.5, not active · D-S-I-B buckets · S-B-I 4 · H-D-F-C 2 · I-C-I-C-I 1"]
(pause 1 seconds)

**Chapter 4 · The leverage ruler, and what changed in twenty twenty-six**
N065: Now step back from risk weights altogether. Every ratio so far divides by risk-weighted assets, which leaves one big danger if those weights underestimate risk.
(pause 3 seconds)
N067: Before the crisis of two thousand eight, some banks looked well capitalised on risk weights, yet had piled up huge assets on little capital. So Basel Three added a second ruler, with no weights at all. The leverage ratio.
N068: Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commitments.
N069: No risk weights, no netting a loan against a deposit, no collateral taken off. That's the point. It's a simple backstop behind the risk-based ratios.
N070: India's minimums are four per cent for D-SIBs and three and a half per cent for all other banks. Banks disclose it at each quarter end, yet must comply every single day.
N071: Try it forward first: a bank has Tier One of six thousand three hundred crore and an exposure measure of one lakh fifty thousand crore. What is its leverage ratio?
(pause 10 seconds)
N072: Six thousand three hundred divided by one lakh fifty thousand is zero point zero four two, or four point two per cent, comfortably above both minimums.
N073: Now work it backward, the shape exams favour: a non-D-SIB bank has Tier One of four thousand two hundred crore. What is the maximum exposure it can carry at three and a half per cent? Pause or follow along.
(pause 8 seconds)
N074: Divide Tier One by zero point zero three five: four thousand two hundred divided by three point five gives one thousand two hundred, times one hundred gives one lakh twenty thousand crore.
N075: If that same bank were a D-SIB at four per cent, its cap would be tighter: four thousand two hundred divided by four, times one hundred, gives one lakh five thousand crore.
N076: Of everything in this class, the leverage ratio minimums are asked most: June twenty twenty-three, December twenty twenty-three, December twenty twenty-four and June twenty twenty-six, often working backward from Tier One to maximum exposure.
N077: From April twenty twenty-seven, RBI brings in Basel's twenty seventeen gross exposure measure and an extra leverage buffer for foreign G-SIB branches, while the minimums stay at four per cent for D-SIBs and three and a half per cent for every other bank. Keep that second ruler sharp: Tier One over total unweighted exposure.
N078: Before our case study, note four twenty twenty-six RBI changes that can show up on the paper. First, quarterly profits: the old rule checking whether quarterly bad-loan provisions deviated more than twenty-five per cent from their four-quarter average was removed on the eighth of May, twenty twenty-six.
N079: Second, the investment fluctuation reserve, IFR, a reserve banks once built from bond profits against falling bond prices, was discontinued from the eighteenth of May, twenty twenty-six, with its balance shifted into ordinary reserves. Any option claiming IFR still counts in Tier Two is outdated.
N080: Third, from the first of April, twenty twenty-seven, general provisions in Tier Two become provisions for expected future losses on loans that are still performing, called Stage One and Stage Two expected credit loss provisions, keeping the same one point two five per cent cap on credit risk-weighted assets.
N081: Fourth, new dividend rules apply from financial year twenty twenty-six to twenty-seven: dividend eligibility depends on common equity in bands from eight per cent up to twenty, plus zed for the bank's D-SIB surcharge, zero for non-D-SIBs. At eight per cent plus zed or below, no dividend is allowed at all.
N081a: Above eight per cent plus zed, banks may pay a rising share of adjusted profit after deducting half of net NPAs, capped at seventy-five per cent of profit.
N082: Keep the two payout tables separate: the conservation buffer table runs from five point five to eight per cent and caps all distributions together; the dividend table starts right where it ends, allowing zero dividend at eight per cent plus zed or below.
N085: With those four updates clear, let's put the entire capital stack and leverage ratio to work in one realistic case.
[MIND MAP ON SCREEN: lesson-map node 4 "leverage = Tier 1 ÷ exposure · 4 / 3.5 · 2026: quarterly profits, I-F-R gone, ECL provisions 2027, dividend bands"]
(pause 1 seconds)

**A branch case**
N086: Meet Harbour Bank, not a D-SIB, with risk-weighted assets of fifty thousand crore. Its capital layers are easy to hold: common equity three thousand five hundred crore, AT one seven hundred and fifty crore, and Tier Two one thousand crore.
(pause 1 seconds)
N087: Step one: calculate Harbour Bank's CET one, Tier One, and total capital ratios. Pause if you have a calculator, or follow along.
(pause 15 seconds)
N088: Three thousand five hundred divided by fifty thousand is seven per cent for CET one. Add seven hundred and fifty of AT one to get four thousand two hundred and fifty, giving eight point five per cent for Tier One. Add one thousand of Tier Two to get five thousand two hundred and fifty, giving ten point five per cent for total capital.
N089: Step two: Harbour Bank wants to pay a dividend and staff bonuses. At seven per cent common equity, what share of earnings must it conserve under the buffer, can it pay any dividend under the twenty twenty-six rules, and how much more common equity would fill the buffer?
(pause 8 seconds)
N090: AT one is one point five per cent and Tier Two is two per cent, so common equity fills no gaps. At seven per cent CET one, between six point seven five and seven point three seven five, it must retain sixty per cent, capping all distributions at forty per cent. For the dividend itself, since seven is at or below eight per cent, the twenty twenty-six rules allow zero dividend. To reach eight per cent and clear the buffer, it needs one per cent more of fifty thousand crore, which is five hundred crore.
N091: Step three: now bring in its unweighted exposure measure of one lakh fifteen thousand crore. With Tier One of four thousand two hundred and fifty crore, does Harbour Bank pass the leverage ratio today, and would it pass as a D-SIB?
(pause 10 seconds)
N092: Four thousand two hundred and fifty divided by one lakh fifteen thousand is about three point seven zero per cent. That passes the three and a half per cent non-D-SIB minimum, though it would fail the four per cent D-SIB bar.
N093: Watch the two slips in that case: using total capital instead of Tier One for the leverage ratio, and assuming a ten point five per cent total ratio permits a dividend when common equity still sits inside the buffer.

**Past-exam round**
N094: Now ten short exam-style questions on the capital stack. Question one: a bank revalues its premises and creates a reserve of six hundred crore. How much counts as capital?
(pause 5 seconds)
N095: Two hundred and seventy crore, because forty-five per cent of six hundred counts after the fifty-five per cent discount. Next, question two, spot the one false statement. First: minimum CET one is five point five per cent. Second: the conservation buffer is two point five per cent. Third: minimum Tier One is nine per cent. Which statement is false?
(pause 6 seconds)
N096: The third statement, because minimum Tier One is seven per cent. Next, question three: what is India's minimum total capital including the conservation buffer, and what is Basel's global figure?
(pause 5 seconds)
N097: Eleven point five per cent in India, and ten point five per cent under Basel. Next, question four: which of these is not a D-SIB: State Bank of India, Axis Bank, HDFC Bank, or ICICI Bank?
(pause 4 seconds)
N098: Axis Bank. Next, question five: a bank's leverage ratio is five per cent and its Tier One is nine thousand crore. What is its exposure measure? Pause or follow along.
(pause 8 seconds)
N099: One lakh eighty thousand crore: nine thousand divided by five is one thousand eight hundred, times one hundred. Next, question six: what is the primary indicator RBI uses for the countercyclical capital buffer?
(pause 4 seconds)
N100: The credit-to-GDP gap, read alongside gross NPA growth. Next, question seven: a Tier Two bond of two hundred crore has one and a half years remaining. How much counts as capital?
(pause 10 seconds)
N101: Forty crore, because the one-to-two-year band knocks off eighty per cent, leaving twenty per cent of two hundred. Question eight: in the twenty twenty-six dividend rules, what does the letter zed stand for?
(pause 4 seconds)
N102: The bank's D-SIB surcharge, zero if it is not a D-SIB. Question nine, to type without options. Corporate loans of six hundred crore at one hundred per cent, housing loans of six hundred crore at fifty per cent, and common equity of forty-two crore. How much is missing against the five point five per cent minimum?
(pause 20 seconds)
N102a: Seven and a half crore. The risk-weighted assets are six hundred plus three hundred, nine hundred. Five point five per cent of nine hundred is forty-nine and a half, and the bank has forty-two. Last, question ten: Tier One is two thousand eight hundred crore and the Tier One ratio is eight per cent. Find the risk-weighted assets, and the most AT one can fill inside the minimum.
(pause 20 seconds)
N102b: Two thousand eight hundred, divided by eight, times one hundred: thirty-five thousand crore. One and a half per cent of that is five hundred and twenty-five crore. If most of these came easily, the capital stack is solid; if leverage or payout bands slowed you down, replay those two sections.

**Building it back**
N103: Now put the whole stack back up without me. The layers, bottom to top, and what comes out?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 4 seconds)
N104: At the base sits going-concern Tier One, led by common equity and backed by AT one, with gone-concern Tier Two on top; goodwill and losses come straight out of common equity, while qualifying property revaluation counts at forty-five per cent. The minimums and the buffer?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N105: India sets its floor at five point five, seven, and nine, with two point five per cent of conservation buffer in common equity on top, taking the bars to eight, nine and a half, and eleven point five, and payouts tighten whenever common equity is at or below eight. The switch-on buffer and the big banks?
[MIND MAP ON SCREEN: node 2 fills]
(pause 4 seconds)
N106: The countercyclical buffer, zero to two point five per cent in common equity and zero today, plus the D-SIB surcharges of zero point eight for State Bank, zero point four for HDFC Bank, and zero point two for ICICI Bank. And the second ruler?
[MIND MAP ON SCREEN: node 3 fills]
(pause 4 seconds)
N107: Beside the whole stack stands the unweighted leverage ratio, Tier One over total exposure: four per cent for D-SIBs and three and a half for every other bank.
[MIND MAP ON SCREEN: node 4 fills; the map glows once; the Module B map's branch 3 adds "capital stack · buffers · leverage · D-SIBs"]

**Close**
N108: That covers every layer of capital and its deductions, India's minimums and buffers, payout limits, D-SIB surcharges, and the leverage ratio both ways.
N109: One quick calculation to carry into next class: a loan of one hundred crore requires eleven and a half per cent capital on its risk-weighted amount. Work out how much capital it needs at a one hundred per cent risk weight, and how much at a fifty per cent risk weight.
N110: Coming up: where those risk weights come from, loan by loan, and the items that never sit on the balance sheet at all.
N111: That wraps up the capital stack and the leverage ratio. Take a break, and next class we'll see how loans themselves get risk weights.

## The questions
11. (B05) Case study on Basel III minimum capital ratios (CET-1, Tier 1, CRAR, CCB, Tier 2) and deductions
15. (B05) Question on Basel III Leverage Ratio formula, exposure components, and RBI minimum thresholds
67. (B05) Under RBI Basel III Leverage Ratio framework, what is the minimum leverage ratio for banks other than D-SIBs?
68. (B05) Under RBI Basel III framework, what is the percentage range of the Countercyclical Capital Buffer (CCyB)?
72. (B05) Bank has Rs 800 cr corporate loans (100% RW), Rs 400 cr housing loans (50% RW), and Rs 48 cr CET-1 capital; find CET-1 shortfall at 5.5% minimum [figures: 800 cr @ 100%; 400 cr @ 50%; CET-1 48 cr; min 5.5%]
81. (B05) What is the minimum RBI Leverage Ratio prescribed for D-SIBs vs other banks?
82. (B05) What is the minimum CET-1 ratio required for banks?
87. (B05) What is the formula for Leverage Ratio (in duration gap context) and Modified Duration of Equity?
105. (B05) Questions on Capital Conservation Buffer (CCB) and Leverage Ratio
109. (B05) Numerical on Tier 1, AT1, Tier 2 capital and Tier 1 ratio / RWA
149. (B05) Minimum leverage ratio for Systemically Important Banks (D-SIBs) in India
186. (B05) Going concern vs gone concern capital (Tier 1 vs Tier 2)
191. (B05) D-SIB minimum and maximum additional CET1 capital limits in percentage
198. (B05) Minimum leverage ratio for D-SIBs and other banks in India
200. (B05) Which banks are classified as Domestic Systemically Important Banks (D-SIBs) in India
206. (B05) Permissible range for Countercyclical Capital Buffer (CCCB) maintained in the form of CET1 capital
208. (B05) Which statement regarding regulatory capital ratios as % of RWA is incorrect [figures: CET1 5.5%; CCB 2.5%; CET1+CCB 8%; Tier 1 stated as 9%]
212. (B05) Minimum leverage ratio for banks other than D-SIBs (without options)
214. (B05) Which bank is NOT a D-SIB in India
225. (B05) Countercyclical Capital Buffer (CCCB) is maintained in the form of which capital
251. (B05) D-SIB banks and their buckets (SBI Bucket 3: 0.60%; HDFC & ICICI Bucket 1: 0.20%)
271. (B05) Domestic Systemically Important Banks (D-SIBs)
314. (B05) Leverage ratio question
325. (B05) Basel norms, Credit Risk, Strategic Risk, Risk-Weighted Assets (RWA), CCB, CCCB
407. (B05) Minimum Leverage Ratio for D-SIBs vs other banks [figures: 4%; 3.5%]
422. (B05) Capital tier under which Capital Conservation Buffer (CCB) is maintained (Shift 2 & 3)
428. (B05) Leverage ratio requirement for non-D-SIB banks and list of D-SIB banks
429. (B05) Approach adopted per RBI guidelines for calculating capital adequacy for market risk
450. (B05) Leverage ratio requirement for non-D-SIB banks
451. (B05) Banks currently designated as D-SIBs in India
487. (B05) Basel I amendment included which risk; CET1 + CCB total; which bank is not a D-SIB (Shift 2 & 3)
507. (B05) Minimum Leverage Ratio required for D-SIBs
508. (B05) Calculate bank's exposure measure given Leverage Ratio of 4.5% and Tier I capital of Rs 11,550 Cr [figures: Leverage Ratio 4.5%; Tier I capital Rs 11,550 Cr]
512. (B05) Maximum Tier-II capital allowed as a percentage of Tier-I capital
559. (B05) Question on Domestic Systemically Important Banks (D-SIBs).
567. (B05) Question on Leverage Ratio.
612. (B05) One-liner question on Capital Conservation Buffer / Countercyclical Capital Buffer percentage.
614. (B05) Numerical on Leverage Ratio.
621. (B05) Question on haircut/discount applied to revaluation reserves in Tier 2 capital.
632. (B05) Combined 5-mark direct case study on Net Interest Margin (NIM), Net Interest Income (NII), and Leverage Ratio. [figures: 5 marks]
636. (B05) Question on Net Overnight Open Position (NOOP) definition and regulatory limit.
657. (B05) Questions on Capital Conservation Buffer (CCB) and capital charges.
659. (B05) Direct question asking which banks are designated as Domestic Systemically Important Banks (D-SIBs).
694. (B05) Case study on Basel III capital adequacy ratios (CET1, Tier 1, CRAR, CCB, Tier 2, and deductions like DTA/goodwill). [figures: CET1 5.5%; Tier 1 7%; CRAR 9%; CCB 2.5%; Total 11.5%]
698. (B05) Question on Basel III Leverage Ratio formula, minimum thresholds, and exposure components. [figures: 3.5% general; 4% D-SIBs]
721. (B05) Question on Capital Conservation Buffer (CCB) percentage and earnings conservation bands. [figures: 2.5% of RWA; CET1+CCB = 8%]
744. (B05) Question on D-SIB buckets.
764. (B05) Question on Capital Adequacy Ratio (CAR / CRAR).
780. (B05) One-mark direct question on Domestic Systemically Important Banks (D-SIBs). [figures: 1 mark]
784. (B05) Question on Domestic Systemically Important Banks (D-SIBs) — count of D-SIBs in India and bucket classification of SBI, HDFC Bank, and ICICI Bank.
787. (B05) Question on Net Overnight Open Position Limit (NOOPL) covering market risk weight, minimum capital, and exposure limit.
825. (B05) Question on minimum Leverage Ratio
827. (B05) Numerical calculation of CET1 ratio
839. (B05) Question on Capital Conservation Buffer (CCB) and CET1 + CCB
841. (B05) Numerical questions on CET1, AT1, Tier 2 capital, and CRAR [figures: 8 numericals on CET1/CRAR]
887. (B05) Tier 1 + CCB, minimum total capital requirement under Basel III, and numerical on minimum capital requirement
898. (B05) Minimum CET1 + CCB requirement under Basel III in India
928. (B05) Numerical on Tier 1, AT1, Tier 2 capital, Tier 1 ratio, and RWA to total assets ratio
931. (B05) Treatment and cap on General Provisions / General Loss Reserves under Basel III
933. (B05) Maximum limit for Innovative Perpetual Debt Instruments (IPDI) in Tier 1 capital
964. (B05) Concept and purpose of Stress Testing
979. (B05) Calculate minimum CET1 + CCB required as on 31 March 2025 when March 2022 RWA grows by 25% [figures: 2022 RWA Rs 1,25,000 crore; growth 25%; retained earnings 1.1%; 2022 Tier 1 Rs 5,000 crore; Tier 2 Rs 1,500 crore]
980. (B05) Using projected RWA of Rs 1,56,250 crore, calculate total minimum capital including CCB and maximum standard Tier 2 capital for 9% CRAR [figures: Projected RWA Rs 1,56,250 crore; CRAR 9%; CCB 2.5%]
997. (B05) Minimum Leverage Ratio required by RBI for banks other than D-SIBs
998. (B05) Range of the Countercyclical Capital Buffer (CCCB) under RBI's Basel III framework
1001. (B05) Calculate CET1 shortfall at 5.5% minimum given corporate loans, housing loans, and existing CET1 capital [figures: Corporate loans Rs 800 crore (100% RW); Housing loans Rs 400 crore (50% RW); Existing CET1 Rs 48 crore]
1035. (B05) Five-question case study on RSA/RSL, DGAP, Leverage Ratio, Modified Duration of Equity, and equity impact of a 200 bps rate change [figures: 5 questions; 200 bps]
1064. (B05) Case study on CET1 + CCB
1112. (B05) Identify correct statements describing the Leverage Ratio in banking regulation.
1113. (B05) Which of the listed risks (Strategic, Operational, Settlement, Market) are NOT specifically captured under regulatory CRAR?
1116. (B05) Calculate the bank's CET1 capital on 31 March 2024 after adding annual retained earnings of 0.01% of RWA for 2 years. [figures: Initial CET1 Rs 5,000 crore; initial RWA Rs 1,25,000 crore; 25% RWA growth; retained earnings 0.01% of RWA; 2 years]
1117. (B05) Determine the bank's Additional Tier 1 (AT1) capital on 31 March 2025 assuming no additions or deductions. [figures: Opening AT1 Rs 500 crore]
1118. (B05) Calculate the Capital Conservation Buffer (CCB) required on 31 March 2025. [figures: RWA on 31/03/2025 Rs 2,44,140.625 crore; CCB 2.5%]
1119. (B05) Calculate the CET1 capital requirement including CCB on 31 March 2025. [figures: RWA Rs 2,44,140.625 crore; CET1 5.5% + CCB 2.5% = 8%]
1120. (B05) Which risks among Settlement, Credit, Operational, and Systemic risk are well captured under CRAR?
1121. (B05) Calculate CET1 capital from the bank's given equity, reserves, and goodwill figures. [figures: Paid-up equity, statutory/capital/AFS/revaluation reserves, P&L credit (3200, 2800, 100, 1300, 2500, 1200, 90); goodwill 200]
1122. (B05) Calculate Tier 1 capital by adding AT1 instruments (PNCPS and PDI) to CET1 capital. [figures: CET1 Rs 10,890 crore; AT1 (PNCPS + PDI) Rs 16,000 crore]
1145. (B05) Numerical calculation of Tier 1 capital.
1148. (B05) Question on D-SIB bucket classification and additional CET1 requirement (SBI, HDFC, ICICI). [figures: Bucket 1: 0.20%, Bucket 2: 0.40%, Bucket 4: 0.80%]
1196. (B05) At what percentage of RWA is the Capital Conservation Buffer (CCB) maintained under Basel III?
1202. (B05) What is the minimum Tier 1 capital requirement including Capital Conservation Buffer (CCB) under RBI Basel III?
1218. (B05) Given a table of Tier 1 and Total Capital ratios (% of RWA) for Banks A, B, C, and D, identify which bank fails both Tier 1 and Total Capital norms. [figures: Tier 1 ratios 8.2%, 9%, 7.9%, 8.1%; norms stated as 8% Tier 1 and 11.5% Total Capital]
1246. (B05) What is the minimum Leverage Ratio requirement for Domestic Systemically Important Banks (D-SIBs) in India?
1248. (B05) Identify correct statements regarding the Countercyclical Capital Buffer (CCCB). [figures: 0% to 2.5% of RWA]
1254. (B05) Which items are components of Tier 2 (Supplementary) Capital under the Basel Accord?
1258. (B05) Which item is a component of Tier 1 (Core) Capital under the Basel Accord?
1289. (B05) What is the RBI-prescribed Basel III leverage ratio requirement for D-SIBs and other banks, and is it a minimum or maximum threshold? [figures: 4% for D-SIBs; 3.5% for other banks]
1291. (B05) Tier 2 capital can be at most what percentage of Tier 1 capital?
1296. (B05) What is the main indicator used in the Countercyclical Capital Buffer (CCCB) framework?
1298. (B05) Within the minimum 7% Tier 1 capital ratio, what is the maximum Additional Tier 1 (AT1) capital component? [figures: Minimum Tier 1 = 7%; Total CRAR = 9%]
1306. (B05) A bank has a leverage ratio of 4.5% and Tier 1 capital of Rs 11,550 crore. Calculate its total exposure measure. [figures: Leverage ratio = 4.5%; Tier 1 capital = Rs 11,550 crore]
1308. (B05) Case study (Bank Z): Calculate the duration gap (DGAP) given duration of assets, duration of liabilities, and RSL/RSA weight. [figures: Net worth (Tier 1 + Tier 2) = Rs 2,000 cr; RSA = Rs 25,000 cr; RSL = Rs 24,000 cr; DA = 2.10; DL = 1.40; W = 0.96]
1309. (B05) Case study (Bank Z): Calculate the ALM leverage ratio (RSA divided by Tier 1 + Tier 2 capital). [figures: RSA = Rs 25,000 cr; Tier 1 + Tier 2 capital = Rs 2,000 cr]
1310. (B05) Case study (Bank Z): Calculate the modified duration of equity using duration gap and leverage ratio. [figures: DGAP = 0.756; Leverage ratio = 12.5]
1322. (B05) What is the minimum Common Equity Tier 1 (CET1) capital requirement under Basel III in India?
1323. (B05) At 9% total CRAR and RWA of Rs 2,700 crore, what is the maximum amount of Additional Tier 1 (AT1) capital admissible? [figures: Total CRAR = 9%; RWA = Rs 2,700 crore]
1324. (B05) For RWA of Rs 1,00,000 crore, calculate (1) total capital requirement including CCB and (2) CCB amount alone. [figures: RWA = Rs 1,00,000 crore]
1330. (B05) Calculate CRAR given CET1, AT1, Tier 2 capital, credit RWA, and capital charges for operational risk and market risk. [figures: CET1 = 900 cr; AT1 = 150 cr; Tier 2 = 450 cr; Credit RWA = 9,000 cr; Op risk capital = 90 cr; Market risk capital = 180 cr]
1337. (B05) A D-SIB has Tier 1 capital of Rs 3,600 cr and total exposure of Rs 95,000 cr. Calculate its leverage ratio and state whether it complies with RBI's 4% minimum. [figures: Tier 1 = Rs 3,600 cr; Total exposure = Rs 95,000 cr; Minimum = 4%]
1348. (B05) Calculate Tier 1 capital and Total capital given equity/reserves, PNCPS/PDI, subordinated debt, and general provisions. [figures: CET1 items = 3,800 cr; AT1 (PNCPS/PDI) = 1,000 cr; Tier 2 (debt 500 + provisions 200) = 700 cr]
1349. (B05) A bank has RWA of Rs 80,000 cr and CET1 of Rs 5,600 cr. Calculate the CET1 shortfall against combined minimum CET1 (5.5%) + CCB (2.5%). [figures: RWA = Rs 80,000 cr; CET1 = Rs 5,600 cr; Min CET1 = 5.5%; CCB = 2.5%]
1358. (B05) As per RBI's June 6, 2019 circular on Basel III leverage ratio, what is the minimum leverage ratio for D-SIBs and other banks?
1368. (B05) Under Basel III in India, what are the minimum CET1 and total Tier 1 capital requirements excluding CCB?
1380. (B05) If a bank has CET1 of 5.5%, AT1 of 1.5%, and CCB of 2.5%, what is its total Tier 1 capital ratio including the buffer? [figures: CET1 = 5.5%; AT1 = 1.5%; CCB = 2.5%]
1432. (B05) Under Pillar 1 of Basel III in India, Common Equity Tier 1 (CET1) capital must be at least what percentage of RWA?
1433. (B05) Under Pillar 1 of Basel III in India, what is the minimum Total Capital requirement (CRAR excluding CCB)?
1434. (B05) Under Pillar 1 of Basel III in India, Additional Tier 1 (AT1) capital can be admitted up to what maximum percentage of total RWA?
1435. (B05) What is the Capital Conservation Buffer (speaker says CCB/countercyclical) requirement as a percentage of RWA under Basel III?
1480. (B05) What is the minimum Basel III leverage ratio mandated by RBI for Domestic Systemically Important Banks (D-SIBs)?
1482. (B05) Which statements about Countercyclical Capital Buffer (CCCB) are correct (built up in good times for bad times, Credit-to-GDP gap is main indicator, range 0% to 2.5% of RWA)? [figures: 0% to 2.5% of RWA]
1486. (B05) Which items are components of Tier 2 (supplementary) capital (equity & disclosed reserves, undisclosed reserves, asset revaluation reserves)?
1489. (B05) Which item is a component of Tier 1 capital?
1518. (B05) Under Pillar 1 of Basel III in India, what is the minimum Common Equity Tier 1 (CET1) capital ratio?
1520. (B05) Under Pillar 1 of Basel III in India, what is the maximum Additional Tier 1 (AT1) capital percentage of RWA?
1537. (B05) Which banks are designated as Domestic Systemically Important Banks (D-SIBs) in India and what are their bucket/additional CET1 requirements?
1538. (B05) What is the minimum Basel III Leverage Ratio for D-SIBs versus other banks?
1592. (B05) Which capital tier does the Capital Conservation Buffer (CCB) belong to?
1603. (B05) Question on Basel III norms for Capital Adequacy Ratio. [figures: 9% CRAR + 2.5% CCB]
1604. (B05) Countercyclical Capital Buffer (CCCB) is maintained as part of which capital?
1605. (B05) Question on Domestic Systemically Important Banks (D-SIBs) in India (SBI, HDFC, ICICI). [figures: SBI 0.60%; ICICI & HDFC 0.20%]
1606. (B05) What is the Leverage Ratio for banks other than D-SIBs?
1624. (B05) Calculate maximum Additional Tier 1 (AT1) capital given RWA for credit risk (or total RWA), market risk, and operational risk. [figures: RWA 75,000 Cr; Market risk 10,000 Cr; Operational risk 15,000 Cr]
1630. (B05) In what form is the Countercyclical Capital Buffer (CCCB) maintained?
1641. (B05) What is the Leverage Ratio for banks other than Domestic Systemically Important Banks (D-SIBs)?
1659. (B05) Two questions on D-SIBs: names of D-SIB banks and Leverage Ratio for D-SIB vs non-D-SIB.
1684. (B05) Case study on Basel III including minimum Tier 1 capital (7%) and CCB dividend distribution retention table. [figures: CET1 6.6%, 7.3%, 8.1%]
1709. (B05) Question on Capital Charge.
1711. (B05) Question on D-SIB Leverage Ratio and Method for Market Risk (Duration).
1771. (B05) Question on Going Concern capital vs Gone Concern capital (Tier 1 / AT1 / CET1).
1777. (B05) Question on D-SIB minimum and maximum limits (in percentages) and full form of D-SIB.
1783. (B05) Minimum leverage ratio requirement applicable to Domestic Systemically Important Banks (D-SIBs)
1788. (B05) Capital Conservation Buffer (CCB) requirement alongside 9% CRAR and Risk Weighted Assets [figures: 2.5% CCB; 9% CAR]
1814. (B05) 1- or 2-mark question on general loss reserves in capital adequacy
1819. (B05) Minimum leverage ratio for D-SIBs versus other banks [figures: 4% D-SIB; 3.5% other banks]
1821. (B05) Calculate total exposure amount given Leverage Ratio of 4.5% and Tier 1 Capital of Rs 11,500 crore [figures: Leverage ratio 4.5%; Tier 1 capital Rs 11,500 crore]
1855. (B05) Questions on Legal/Compliance Risk and Domestic Systemically Important Banks (D-SIBs)
1857. (B05) Calculate Total Risk Weighted Assets (RWA) given Credit Risk RWA and capital charges for Market and Operational Risk at 9% CAR [figures: Tier 1 2000 Cr; Tier 2 2400 Cr; Credit RWA 20000 Cr; Market charge 1000 Cr; Op charge 600 Cr; CAR 9%]
1912. (B05) Identify which bank among four options is NOT a Domestic Systemically Important Bank (D-SIB)
1913. (B05) Five marks of questions on Basel norms and Tier 1 / Tier 2 capital [figures: 5 marks]
1933. (B05) Combined minimum CET1 plus Capital Conservation Buffer (CCB) under Basel III [figures: CET1 5.5%; CCB 2.5%]
1945. (B05) Capital Conservation Buffer (CCB) is a component of which regulatory capital ratio?
1955. (B05) Question on Tom/Spot settlement and CET1 + Additional Tier 1 / CCB
1983. (B05) Minimum Common Equity Tier 1 (CET1) capital requirement as % of RWA under Basel III Pillar 1 in India [figures: 5.5%]
1985. (B05) Maximum/standard Additional Tier 1 (AT1) capital component as % of RWA under Basel III Pillar 1 in India [figures: 1.5%]
1986. (B05) Capital Conservation Buffer (CCB) requirement as % of RWA under Basel III [figures: 2.5%]
2018. (B05) Identify the four principles of the Supervisory Review Process (SRP) under Basel [figures: 4 principles]
2126. (B05) Questions on Tier 1, Additional Tier 1, and Tier 2 capital
2132. (B05) Question on Countercyclical Capital Buffer (CCCB) (also asked in Shift 2)
2189. (B05) Minimum leverage ratio prescribed for Domestic Systemically Important Banks (D-SIBs)
2193. (B05) Maximum Tier 2 capital allowed relative to Tier 1 capital
2197. (B05) Main indicator used for activating the Countercyclical Capital Buffer (CCCB)
2199. (B05) Maximum Additional Tier 1 (AT1) capital given minimum Tier 1 ratio
2207. (B05) Numerical on bank exposure measure (leverage ratio)
2216. (B05) Question on Capital Conservation Buffer (CCB)
2228. (B05) Calculate bank exposure measure given leverage ratio of 4.5% and Tier 1 capital of 11,550 crore [figures: LR 4.5%; Tier 1 capital 11,550 cr]
2247. (B05) What is the minimum leverage ratio required for Indian banks other than D-SIBs? (asked without options)
2249. (B05) Which of the listed banks is NOT a Domestic Systemically Important Bank (D-SIB)?
2262. (B05) In what form of capital must the Countercyclical Capital Buffer (CCCB) be maintained?
2303. (B05) Evaluate 4 statements on Countercyclical Capital Buffer (CCCB) credit-to-GDP gap activation thresholds and maximum limit. [figures: Lower threshold 3%; upper threshold 15%; max 2.5% of RWA; 1% below 3% (false)]
2306. (B05) Assess capital adequacy compliance of a private bank after deducting an RBI-identified provisioning shortfall from total capital. [figures: Capital Rs 5,400 cr; RWA Rs 60,000 cr (incl. Rs 9,000 cr unsecured personal loans at 100% RW); Tier 1 Rs 3,600 cr; Provisioning shortfall Rs 1,000 cr]
2307. (B05) Assess regulatory capital compliance of a bank meeting CET1 and total CRAR minimums but falling short on Capital Conservation Buffer (CCB). [figures: RWA Rs 70,000 cr; CET1 Rs 4,800 cr (6.86%); Tier 1 Rs 6,000 cr; Total CRAR 10%; CCB 2% vs 2.5% required]
2310. (B05) What is the primary indicator in India's Countercyclical Capital Buffer (CCCB) framework?
2312. (B05) Match Basel III capital components (CCB, CET1+CCB, AT1, Tier 2) with their required RBI minimum percentages. [figures: CCB 2.5%; CET1+CCB 8%; AT1 1.5%; Tier 2 2%]
2313. (B05) Calculate Exposure Measure given Leverage Ratio and Tier 1 Capital. [figures: Leverage ratio 4.5%; Tier 1 capital Rs 11,550]
2332. (B05) Under Basel III, what is the minimum Common Equity Tier 1 (CET1) capital requirement as a percentage of Risk-Weighted Assets?
2343. (B05) Calculation of Leverage Ratio.
