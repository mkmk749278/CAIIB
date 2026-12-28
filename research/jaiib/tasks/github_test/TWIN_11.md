# TWIN_11: Capital, Basel, dividends, large exposures: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_11.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines

### bfm/A02
N029a: Watch one origin slip as well. When asked where SWIFT started or is headquartered, some candidates pick Basel, Switzerland, mixing up SWIFT with the Bank for International Settlements. Keep them separate, because SWIFT is in Belgium, not Switzerland.

### bfm/A19
N016a: If a question gives a bank's Tier One and Tier Two capital, it is most likely asking the bank's own overseas borrowing limit which the money-market lessons teach: one hundred percent of unimpaired Tier One, or ten million dollars, whichever is higher. Tier Two is only a distractor.
N065: Additional Tier One Perpetual Debt Instruments, Tier Two capital, and long-term infrastructure or affordable housing bonds. Watch the October twenty twenty-five rule change on Additional Tier One.
N066: From one October twenty twenty-five, overseas foreign-currency or rupee-bond Additional Tier One PDIs cap at one point five percent of Risk Weighted Assets, replacing forty-nine percent. Keep one short line on the board: Masala Bonds shift currency risk abroad, bank overseas Additional Tier One caps at one point five percent of 
N068: One: Indian Rupees only. Two: one point five percent of Risk Weighted Assets. Remember: ADR and GDR go abroad; IDR comes to India in rupees.
N076: FCCB is ECB until conversion; Masala Bonds shift currency risk abroad; bank overseas Additional Tier One PDIs cap at one point five percent of RWAs.

### bfm/A20
N063: Older books give exposure limits of five and ten percent of the parent's Tier one. Today they follow IFSCA's directions and the parent's home rules.

### bfm/A21
N057b: Four things: net worth of at least five hundred crore rupees, the minimum prescribed capital, net NPA of three per cent or less, and a net profit in each of the last three years. Older lists say CRAR of ten per cent; today's text asks for the minimum prescribed capital, buffer included.
N091: Finally, four global referees. One: BIS, the Bank for International Settlements, in Basel, Switzerland, opened nineteen thirty.
N092: BIS is the bank for central banks and hosts the Basel Committee on Banking Supervision, set up in nineteen seventy-four.
N098: Answers: ICC India; eight rules; at the BIS in Basel, Switzerland. Put one crisp line on the board: Basel at BIS, rules in Paris, messages in Belgium, lenders in Washington.

### bfm/AR
N071r: And a small finance bank that wants a full forex licence, AD Category One? First it must work two years as Category Two. And its capital must be at least fifteen per cent, its net NPA not above six. The rest is on the card. Do not mix it with the list for joining a currency exchange. There the net NPA is three.  [SFB → AD Cat-I: 2 years as AD-II · net worth ₹500 crore · CRAR ≥ 15 % · net NPA ≤ 6 % · 2 years' profit  |  Bank joining a currency exchange: ₹500 cro]

### bfm/B01
N048: Here's what makes it different. On a loan, only the bank can lose. On a deal like a forward contract, the value can swing either way. So either side could be the one that loses. Basel calls it bilateral.
N065e: Basel also splits the price risk of a bond or share in two: general market risk, from moves of the whole market, and specific risk, from a move in one security's price for reasons to do with its issuer alone, such as a company's weak results.

### bfm/B02
N129: RBI updated its stress-testing guidelines in twenty thirteen to align with Basel's principles, and every bank must at least run the shocks RBI prescribes.
N135c: So what does RBI look at before it steps in? Three things. The capital. The bad loans, by the net N-P-A ratio. And the leverage ratio. Profit used to be on this list too. Since January twenty twenty-two it is not.  [PCA watches: Capital (CRAR / CET1) · Net NPA · Leverage]
N135j: So a bank at eight per cent is three and a half points short: step two. The leverage ratio works the same way, with half a point for each step. And the C-E-T one ratio has its own limits too. A fall in either one, total capital or C-E-T one, is enough.

### bfm/B03
N064: In the exam you'll be given the number of SDs for one tail: about one point six five for ninety-five per cent, and two point three three for ninety-nine per cent. Basel's nineteen ninety-six value-at-risk standard uses ninety-nine per cent, one-tailed.
N088: And this rule isn't just for the exam. Basel's nineteen ninety-six market-risk rules let banks work out a short-period value at risk and scale it up to ten days by the square root of time.

### bfm/B04
N003: They never came. Herstatt's New York bank froze its dollar payments, so counterparties who had paid in full got nothing back in the other time zone. That foreign exchange settlement failure still carries the bank's name, Herstatt risk, and by the end of nineteen seventy-four it pushed the Group of Ten central bank governors to s
N015: Hold one pattern as we walk those fifty years: a failure, then a rule. Every Basel accord is the answer to a failure, so watch for the failure each time.
N022: Now the rule-writers. The committee sits at the BIS in Basel, Switzerland. Its aim is to strengthen banking supervision worldwide so the financial system stays stable. It began with ten countries and today has forty-five member institutions from twenty-eight jurisdictions.
N026: Two more names. In nineteen seventy-five came the Basel Concordat. It settles how the home supervisor, where a bank's head office is, and the host supervisor, where its branch abroad is, share the job of supervising it.
N030: Twenty-nine. So the whole foundation is plain: more risk means more capital, and a Basel rule binds an Indian bank only after RBI adopts it.
N031: Now let's put a number on more risk, more capital. Through the nineteen eighties, big international banks let their capital run thin while their lending grew, so Basel One was the answer.
N033: Basel One came in July nineteen eighty-eight. Capital had to be at least eight per cent of risk-weighted assets, with core Tier One at least four per cent, and banks had until the end of nineteen ninety-two to meet it.
N041: Capital itself sits in two layers. Tier One is the core cushion: paid-up equity, disclosed reserves, and perpetual non-cumulative preference shares, meaning preference capital with no maturity date whose skipped dividends do not pile up for later.
N042: Tier Two is the softer supplement: general provisions, hybrid instruments that mix debt and equity, revaluation reserves, and subordinated debt, which is long-term borrowing repaid only after depositors are paid in full.
N042a: Because Tier Two is softer, Basel One put four caps on it: total Tier Two could not exceed Tier One; subordinated debt could not exceed half of Tier One; general provisions could not exceed one point two five percentage points of risk-weighted assets; and latent revaluation reserves, meaning unrealised paper gains on securities 
N043: Your turn. Same bank, risk-weighted assets one hundred and forty crore, but now Tier One is six crore and Tier Two is eight crore. What is the CRAR? Pause the video and work it out.
N044: If you got ten per cent from fourteen over one hundred and forty, watch that slip: Tier Two cannot exceed Tier One, so only six of the eight crore counts, giving total eligible capital of twelve crore.
N045: Twelve divided by one hundred and forty gives about eight point five seven per cent. Cap Tier Two first, then divide.
N046: Basel One worked, but it was blunt. A loan to the best-rated company and to the weakest company both carried one hundred percent. It saw only credit risk. It gave little credit for spreading risk or for most security. And banks could move good assets off the books to look better.
N049: Half. That is Basel One: eight per cent on credit risk alone, with Tier One at least four and Tier Two capped at Tier One.
N064: One more piece from nineteen ninety-six: Tier Three capital. It was short-term subordinated debt of at least two years' original maturity, unsecured and fully paid, allowed to cover market risk only, up to two hundred and fifty per cent of the Tier One used for market risk.
N065: Watch out for one classic slip: Tier Three no longer exists because Basel Three removed it. Any option claiming Tier Three covers credit risk, or that banks still hold it today, is wrong.
N070: Their own internal models. Basel Two carried that idea to credit risk too, issued in June two thousand four with a comprehensive version in June two thousand six, answering Basel One's bluntness of one weight for every company.
N071: Basel Two stands on three pillars. Pillar One, minimum capital. Pillar Two, supervisory review: the bank assesses its own capital, and the supervisor checks it. Pillar Three, disclosure, so the market can judge the bank.
N078: Basel Two also pushed home and host supervisors to cooperate much more closely, with the home supervisor taking the lead, a detail that came up directly in the December twenty twenty-three paper.
N078a: Some answer keys on the internet say Basel Three here. The committee's own history says it about Basel Two. So stay with Basel Two.  [Home–host cooperation 'even greater degree' → Basel II · key 'Basel III' ✗]
N080: India adopted Basel Two in two steps. Foreign banks here, and Indian banks with branches abroad, from the thirty-first of March, two thousand eight. All other commercial banks by the thirty-first of March, two thousand nine. Local area banks and regional rural banks were left out.
N081: Indian banks started at the simple end: Standardised Approach for credit risk and Basic Indicator for operational risk. And RBI kept its minimum CRAR at nine per cent, one percentage point above Basel's eight.
N087: So Basel Three, issued in two thousand ten and finalised in two thousand seventeen, fixed both: higher-quality capital that absorbs losses while the bank is still running, more of it, and a leverage ratio as a simple cap on borrowing regardless of risk weights.
N089: Notice that Basel Three did not replace the pillars; it built on them. Basel Two built three pillars and added operational risk; Basel Three kept the pillars and added stronger capital, leverage, buffers, and liquidity.
N090: In India, Basel Three applies from the first of April, twenty thirteen, phased in over the years after. It started with all scheduled commercial banks except local area banks and regional rural banks, and today small finance banks and payments banks follow their own capital rules too.
N092: One final milestone on the road. The final Basel Three reforms, bringing a new standardised approach for credit risk, new market-risk rules and a new operational-risk approach, have been issued and reach India from April twenty twenty-seven. Each gets its own class later in this module.
N096: Before the practice round, let's work one exam-style case that combines the Basel One risk weights and the nineteen ninety-six market-risk charge. Grab a scrap of paper or hold the figures in two easy pairs.
N102: Step three: Tier One capital is fourteen crore and Tier Two is sixteen crore. What is the CRAR on total risk-weighted assets? Pause and calculate.
N103: Total risk-weighted assets are two hundred plus fifty-six point two five, giving two hundred and fifty-six point two five crore. Tier Two is capped at Tier One, fourteen crore, so eligible capital is twenty-eight crore. Twenty-eight divided by two hundred and fifty-six point two five gives about ten point nine three per cent, sa
N104: Notice the two slips that cost marks in this case: counting all sixteen crore of Tier Two instead of capping it at fourteen, and forgetting to multiply the market-risk charge by twelve point five before adding it to credit risk-weighted assets.
N112: Four times three point two is twelve point eight crore, higher than nine, so the charge is twelve point eight crore; times twelve point five gives one hundred and sixty crore of risk-weighted assets. Eight: which of these is not part of Basel Three? A, a leverage ratio. B, the liquidity coverage ratio. C, Tier Three capital. D, 
N118: Two thousand four brings Basel Two with three pillars and operational risk, reaching India in two thousand eight and nine at nine per cent; and two thousand ten brings Basel Three after the crisis, keeping the pillars while adding stronger capital, leverage, buffers, and liquidity, reaching India from twenty thirteen.
N120: You can now explain why banks are regulated, what each Basel accord added and why, when each reached India, and how to work a Basel One CRAR and a nineteen ninety-six market-risk charge on a basic calculator.  [you can now]
N123: That's fifty years of Basel on one road. Let the timeline settle; next class on OfficerOS, we open Pillars Two and Three.

### bfm/B04b
N006: Start with the purpose. Pillar One is a minimum, for three risks. Pillar Two's job, in Basel's words, is to make sure banks have enough capital for all the risks in their business, and to push them to manage risk better.
N010: And one more idea people miss. More capital is not the only answer to more risk. Basel says a bank can also tighten limits, raise provisions, and fix its controls. Capital can't stand in for a broken process.
N030a: So what does a serious ICAAP look like? Basel looks for five things. The Board watches. Capital is properly assessed. Every risk is counted, not only the easy ones. Results are reported. And someone inside the bank checks the whole process.
N037c: Let us walk through the eight once, like a story. A short summary. The background of the bank. Where it stands today and where it wants to go. How much capital that needs. What could go wrong. How the risks add up. Who has tested it. And how the bank really uses it.  [ICAAP document: 1 Executive summary · 2 Background · 3 Current and projected positions · 4 Capital adequacy · 5 Key sensitivities and future scenarios]
N056: Now the frequency rule that comes up often: Pillar Three disclosures go out at least half-yearly. Three disclosure format tables go out at least every quarter: capital adequacy, general credit risk, and credit risk under the standardised approach, numbered DF two, DF three and DF four.
N056c: The leverage ratio comes with it. Its tables, DF seventeen and DF eighteen, go out every half-year like the rest. But three numbers can't wait so long. Every quarter the bank shows its Tier One capital, its exposure, and the ratio itself.  [Leverage ratio: DF-17, DF-18 half-yearly · every quarter: Tier 1 capital, exposure measure, ratio]
N061: Basel sets five guiding principles for Pillar Three disclosures: clear, comprehensive, meaningful to users, consistent over time, and comparable across banks. The number five itself came up in December twenty twenty-three.
N062b: DF two, three and four, the capital adequacy table and the two credit risk tables. And five guiding principles.
N069: Step two: find its capital ratio, and its headroom above eleven point five per cent, India's combined minimum with the capital conservation buffer that we'll unpack next class. Pause with your calculator or follow along.
N082: The reverse stress test, starting from capital wiped out and working backward to see what could cause it. Question nine: one of these is not a Basel principle of supervisory review. A, a bank should have a process to judge its own capital. B, supervisors should expect banks to stay above the minimum. C, supervisors should step i
N089: One thinking prompt before next class: last class you saw Basel One's Tier One mix of paid-up equity, preference shares and disclosed reserves. Think about which part of that stack Basel Three values most, and why.

### bfm/B05
N006: Picture regulatory capital as a three-layer stack of bricks. At the bottom sits the strongest layer: Common Equity Tier One, CET one for short.
N007: Inside CET one go two familiar buckets: first, paid-up equity shares and share premium; second, disclosed reserves, including statutory reserves, capital reserves from selling assets, other free reserves, last year's profit and loss balance, and the AFS reserve on available-for-sale bonds, where a negative balance comes off.
N009: The next layer up is Additional Tier One, AT one, made of perpetual instruments with no maturity date: perpetual non-cumulative preference shares, PNCPS, and perpetual debt instruments, PDI.
N011: CET one and AT one together form Tier One. On top sits Tier Two, with two main pieces: general provisions kept as an unallocated cushion for standard assets, capped at one point two five per cent of credit risk-weighted assets, and subordinated bonds with at least five years' original maturity.
N015: Tier Two subordinated bonds follow a simple five-year countdown: once a bond enters its last five years, it loses twenty per cent of its capital value every year. So four to five years left knocks off twenty per cent, three to four knocks off forty, two to three sixty, one to two eighty, and under one year nothing counts.
N019: Revaluation reserves on bank premises are another favourite question: upward gains on a building can count, but after a fifty-five per cent discount, so forty-five per cent counts, provided two independent valuers assess the property at least once every three years. The bank may place the qualifying portion in common equity or T
N021: And one leftover from nineteen ninety-six: Tier Three short-term bonds for market risk no longer exist. Basel Three eliminated Tier Three completely.
N024: So hold the stack in one line: Tier One is going-concern capital while the bank runs; Tier Two is gone-concern capital in liquidation; goodwill and losses come out of common equity, and property revaluation counts at forty-five per cent.
N024a: Two old textbook words, so they don't surprise you. Undisclosed reserves were a Tier Two item in the first Basel rules; under today's RBI rules you do not count them. And risk-weighted assets divided by total assets is called risk-weight density: it tells you how risky the average rupee of the bank is.
N027: Minimum CET one is five point five per cent. Minimum Tier One is seven per cent. Minimum total capital, CRAR, is nine per cent.
N028: Subtract those minimums and the caps fall right out: seven minus five point five means AT one can fill at most one point five per cent of the minimum, and nine minus seven means Tier Two can fill at most two per cent.
N028a: Put rupees on it. Say risk-weighted assets are forty thousand crore. One and a half per cent of that is six hundred crore, the most AT one can fill. Two per cent is eight hundred crore, the most Tier Two can fill.
N028b: Papers also ask it backwards. Tier One is three thousand six hundred crore and the Tier One ratio is nine per cent. So what were the risk-weighted assets? Three thousand six hundred, divided by nine, times one hundred: forty thousand crore.
N029: Extra common equity can always step up to fill Tier One or total capital gaps, and extra AT one can fill a Tier Two gap, but nothing lower can ever stand in for common equity.
N030: Two older Basel One and Two limits still appear in some textbooks: Tier Two up to one hundred per cent of Tier One, and perpetual debt up to fifteen per cent of Tier One. Neither exists in today's RBI rules, where the caps are one point five and two per cent of risk-weighted assets; pick a hundred or fifteen only if an exam ques
N032: On top. The nine per cent is the floor and the buffer sits above it. Add two point five to each step: CET one plus buffer is eight per cent, Tier One plus buffer is nine point five per cent, and total capital plus buffer is eleven point five per cent.
N032a: So when the paper shows a table of banks, test each line by itself. A bank can clear nine per cent in total and still fail Tier One at seven, or miss the eleven point five with the buffer.
N033: Basel's global minimums are one percentage point lower at every step: four point five, six, and eight, plus the same two point five buffer, giving ten point five per cent in all. India keeps its bar one full point higher.
N042: Empty. Common equity must first fill the one point five per cent AT one slot and the two per cent Tier Two slot inside the nine per cent floor, leaving zero for the buffer and forcing one hundred per cent retention.
N045: Hold those minimums together: India's floor is five point five, seven, and nine, plus two point five of conservation buffer in common equity on top, taking the totals to eight, nine and a half, and eleven point five.
N060: Because the D-SIB surcharge sits on top of the conservation buffer in common equity, just add it to eight per cent: State Bank of India needs eight point eight per cent common equity to clear all buffer limits, HDFC Bank needs eight point four, and ICICI Bank needs eight point two.
N064: Both D-SIB names and buckets came up in December twenty twenty-three and December twenty twenty-six. So remember: countercyclical buffer runs from zero to two point five in common equity and sits at zero today; D-SIBs hold extra common equity, State Bank zero point eight, HDFC Bank zero point four, ICICI Bank zero point two.
N067: Before the crisis of two thousand eight, some banks looked well capitalised on risk weights, yet had piled up huge assets on little capital. So Basel Three added a second ruler, with no weights at all. The leverage ratio.
N068: Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commi
N070: India's minimums are four per cent for D-SIBs and three and a half per cent for all other banks. Banks disclose it at each quarter end, yet must comply every single day.
N071: Try it forward first: a bank has Tier One of six thousand three hundred crore and an exposure measure of one lakh fifty thousand crore. What is its leverage ratio? Your calculator, your pace; pause whenever you need to.
N073: Now work it backward, the shape exams favour: a non-D-SIB bank has Tier One of four thousand two hundred crore. What is the maximum exposure it can carry at three and a half per cent? Pause or follow along.
N074: Divide Tier One by zero point zero three five: four thousand two hundred divided by three point five gives one thousand two hundred, times one hundred gives one lakh twenty thousand crore.
N075: If that same bank were a D-SIB at four per cent, its cap would be tighter: four thousand two hundred divided by four, times one hundred, gives one lakh five thousand crore.
N076: The leverage ratio minimums are the most frequently asked item in this lesson, appearing in June twenty twenty-three, December twenty twenty-three, December twenty twenty-four and June twenty twenty-six, often working backward from Tier One to maximum exposure.
N077: From April twenty twenty-seven, RBI brings in Basel's twenty seventeen gross exposure measure and an extra leverage buffer for foreign G-SIB branches, while the minimums stay at four per cent for D-SIBs and three and a half per cent for every other bank. Keep that second ruler sharp: Tier One over total unweighted exposure.
N079: Second, the investment fluctuation reserve, IFR, a reserve banks once built from bond profits against falling bond prices, was discontinued from the eighteenth of May, twenty twenty-six, with its balance shifted into ordinary reserves. Any option claiming IFR still counts in Tier Two is outdated.
N080: Third, from the first of April, twenty twenty-seven, general provisions in Tier Two become provisions for expected future losses on loans that are still performing, called Stage One and Stage Two expected credit loss provisions, keeping the same one point two five per cent cap on credit risk-weighted assets.
N081: Fourth, new dividend rules apply from financial year twenty twenty-six to twenty-seven: dividend eligibility depends on common equity in bands from eight per cent up to twenty, plus zed for the bank's D-SIB surcharge, zero for non-D-SIBs. At eight per cent plus zed or below, no dividend is allowed at all.
N082: Keep the two payout tables separate: the conservation buffer table runs from five point five to eight per cent and caps all distributions together; the dividend table starts right where it ends, allowing zero dividend at eight per cent plus zed or below.
N085: With those four updates clear, let's put the entire capital stack and leverage ratio to work in one realistic case.
N086: Meet Harbour Bank, not a D-SIB, with risk-weighted assets of fifty thousand crore. Its capital layers are easy to hold: common equity three thousand five hundred crore, AT one seven hundred and fifty crore, and Tier Two one thousand crore.
N087: Step one: calculate Harbour Bank's CET one, Tier One, and total capital ratios. Pause if you have a calculator, or follow along.
N088: Three thousand five hundred divided by fifty thousand is seven per cent for CET one. Add seven hundred and fifty of AT one to get four thousand two hundred and fifty, giving eight point five per cent for Tier One. Add one thousand of Tier Two to get five thousand two hundred and fifty, giving ten point five per cent for total ca
N090: AT one is one point five per cent and Tier Two is two per cent, so common equity fills no gaps. At seven per cent CET one, between six point seven five and seven point three seven five, it must retain sixty per cent, capping all distributions at forty per cent. For the dividend itself, since seven is at or below eight per cent, 
N091: Step three: now bring in its unweighted exposure measure of one lakh fifteen thousand crore. With Tier One of four thousand two hundred and fifty crore, does Harbour Bank pass the leverage ratio today, and would it pass as a D-SIB? Press it through yourself first, and pause me if you're mid-way.
N092: Four thousand two hundred and fifty divided by one lakh fifteen thousand is about three point seven zero per cent. That passes the three and a half per cent non-D-SIB minimum, though it would fail the four per cent D-SIB bar.
N093: Watch the two slips in that case: using total capital instead of Tier One for the leverage ratio, and assuming a ten point five per cent total ratio permits a dividend when common equity still sits inside the buffer.
N098: Axis Bank. Next, question five: a bank's leverage ratio is five per cent and its Tier One is nine thousand crore. What is its exposure measure? Pause or follow along.
N102a: Seven and a half crore. The risk-weighted assets are six hundred plus three hundred, nine hundred. Five point five per cent of nine hundred is forty-nine and a half, and the bank has forty-two. Last, question ten: Tier One is two thousand eight hundred crore and the Tier One ratio is eight per cent. Find the risk-weighted assets
N107: Beside the whole stack stands the unweighted leverage ratio, Tier One over total exposure: four per cent for D-SIBs and three and a half for every other bank.
N109: One quick calculation to carry into next class: a loan of one hundred crore requires eleven and a half per cent capital on its risk-weighted amount. Work out how much capital it needs at a one hundred per cent risk weight, and how much at a fifty per cent risk weight.

### bfm/B06
N004: So the risk weight decides how much capital a loan eats. Today we trace where those weights come from using one customer file, Godavari Steels: a term loan of one hundred crore, a letter of credit limit of fifty crore, and a guarantee of twenty crore. Keep those three figures on the corner of the board; we will work out their ca
N011: Now loans to other banks, and here is a quiet surprise. A loan to another Indian bank is not weighted by its credit rating. It is weighted by that bank's own capital position. A scheduled Indian bank meeting its minimum common equity and its full conservation buffer gets twenty percent; weaker capital means a higher weight. A fo
N014: Two quick tie-break rules on ratings. A plus or a minus does not change the long-term grade: A plus and A minus are both single A, fifty percent. If two agencies give different ratings, take the higher risk weight; if three or more, take the second lowest risk weight.
N033: Next, loans that have already turned bad, non-performing assets, or NPAs. Here the risk weight depends on how much specific provision the bank has already set aside, applied to the unsecured portion net of provisions. Provisions below twenty percent of the NPA: one hundred and fifty percent weight. At least twenty percent provid
N042: There is real risk, because if the customer defaults, the bank has to pay. Yet not every promise is equally likely to turn into a funded loan. So RBI uses a two-step funnel: first multiply the promise by a credit conversion factor, CCF, to turn it into a loan-like amount, and then apply the borrower's risk weight.
N080: Two recent updates from twenty twenty-five and twenty twenty-six to keep on one mental card. Under the Emergency Credit Line Guarantee Scheme, ECLGS, version five, from June twenty twenty-six, the risk weight is zero percent on seventy-five percent of the guaranteed portion. And a clearing-member bank's trade exposure to a quali
N108: One thought to carry into next class. Suppose your bank's trading desk holds one hundred crore of Government of India bonds held for trading. Their credit risk weight is zero. Think about whether that means they need no capital at all, and what happens to their market value if interest rates rise.

### bfm/B07
N015: One outdated name to cross off. Basel's nineteen ninety-six market-risk amendment created a special Tier Three capital usable only for market risk. Basel Three abolished it. Today, market risk is met from the same capital stack as credit risk.
N042: Watch one classic trap here. Basel's maturity method, which India does not use, charges ten percent for vertical disallowance. India's duration method charges five percent.
N061: Under today's rule, foreign exchange and gold open positions carry a hundred percent risk weight, meaning a nine percent capital charge. And RBI applies that nine percent to the limit or the actual open position, whichever is higher.
N064a: If an exam question asks for the risk weight on forex open positions, answer one hundred percent, since nine percent capital corresponds to a hundred percent weight. If it asks for market-risk RWA, we run that nine percent charge through the two conversion steps coming up next.
N068: Second, multiply that scaled total by twelve point five to get market-risk RWA. Twelve point five is simply one divided by Basel's eight percent minimum, converting a capital charge into an RWA number you can add straight to credit RWA.
N069: Watch out for older study notes that divide by nine percent, using eleven point one one. That was RBI's old Basel One rule. Today's RBI text specifies twelve point five, so if both appear in options, choose twelve point five.
N072: Do not memorise this next footnote for today's calculations, just recognise the direction if a current-affairs question mentions it. From April twenty twenty-seven, RBI's September twenty twenty-six Market Risk Directions introduce the simplified standardised approach, raising scaling factors to one point three, three point five

### bfm/B07b
N004: We have already priced two Pillar One buckets: credit risk from loans, and market risk from the trading desk. Today we price the third bucket, operational risk, and then pour all three together to read a bank's full capital adequacy ratios.
N009: Sizing operational risk poses a puzzle because there is no loan amount or bond value to weigh. Basel's practical answer is that the bigger a bank's day-to-day business, the more can go wrong, so it measures bank size through gross income.
N022: The BIA rule is straightforward: fifteen percent of the average annual gross income of the previous three years. That fifteen percent is called alpha, and Basel fixed it.
N024a: Why twelve point five? It is one hundred divided by eight, from Basel's eight percent minimum. India asks for nine, but RBI's rule still uses the same twelve point five.
N034: Now look at Basel Two's other two operational-risk methods, which Indian banks never adopted in practice yet the CAIIB paper still tests regularly. The first is the Standardised Approach, TSA.
N045b: Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.
N046: Now one future footnote to keep separate from today's BIA sums. From April twenty twenty-seven, RBI replaces BIA with Basel Three's new standardised approach, with no parallel run. It applies to commercial banks, excluding small finance banks, local area banks, payments banks, and regional rural banks.
N063: Now lay our capital ratios from the capital-stack class beside total RWA: common equity Tier One at least five and a half percent, Tier One at least seven percent, and total capital at least nine percent.
N064: Add the two and a half percent capital conservation buffer, funded entirely in common equity, and the full marks rise to eight percent, nine and a half percent, and eleven and a half percent.
N068: Now put everything together on one year-end bank. Credit RWA is eight thousand seven hundred and fifty crore, the market-risk charge, already scaled, is forty crore, and the operational-risk charge is sixty crore. On the capital side, common equity is seven hundred and fifty crore, additional Tier One is one hundred and fifty cr
N071: Step two: calculate all three capital ratios on that ten thousand crore of RWA, using common equity seven hundred and fifty, additional Tier One one hundred and fifty, and Tier Two two hundred.
N072: Common equity is seven hundred and fifty over ten thousand: seven and a half percent. Tier One is seven hundred and fifty plus one hundred and fifty, nine hundred crore: nine percent. Total capital is nine hundred plus two hundred, one thousand one hundred crore: eleven percent.
N074: It clears all three minimums comfortably: seven and a half beats five and a half, nine beats seven, and eleven beats nine. With the buffer, however, every single ratio is half a percent short of eight, nine and a half, and eleven and a half. Half a percent of ten thousand crore is fifty crore of common equity needed. Here all th
N075: Spot the two traps you just beat: seeing eleven percent total capital, thinking it is safely above nine, and stopping without checking the eleven and a half buffer; and trying to plug a buffer gap with Tier Two instead of common equity.
N090: With those four lines, you can pull gross income straight from a bank's profit and loss statement, handle a bad year under BIA, and compute all three capital adequacy ratios cleanly.  [you can now]

### bfm/B08
N011: If an older answer key shows a smaller total RWA, it divided the charges by nine percent using RBI's outdated Basel One rule. Today's RBI text multiplies by twelve point five, so always pick twelve point five when both appear. And read every row label carefully so you multiply only the charges, never ready RWA.
N014: Further down the sheet sit four more lines that we will sort with their exact rupee figures in a moment: perpetual non-cumulative preference shares, general provisions on standard assets, a Tier Two bond with three and a half years left, and specific provisions on bad loans.
N019: Question one: calculate Godavari's common equity Tier One after the goodwill deduction. Take equity shares three hundred and share premium two hundred and fifty; add statutory reserves two hundred and eighty and free reserves two hundred and forty-five; then deduct goodwill of fifty. Pause if you need a second.
N022: One thousand and twenty-five plus two hundred and fifty equals one thousand two hundred and seventy-five crore of Tier One capital.
N027: Two hundred and fifty times zero point six is one hundred and fifty crore. Add capped general provisions of one hundred and twenty-five crore plus one hundred and fifty crore for the bond, and Tier Two capital is two hundred and seventy-five crore.
N029: Question four: compute all three ratios on twelve thousand five hundred crore of total RWA, using common equity one thousand and twenty-five, Tier One one thousand two hundred and seventy-five, and Tier Two two hundred and seventy-five. Feel free to pause while you run the three divisions.
N030: Check your three percentages. Common equity: one thousand and twenty-five divided by twelve thousand five hundred is eight point two percent. Tier One: one thousand two hundred and seventy-five over twelve thousand five hundred is ten point two percent. Total capital is one thousand two hundred and seventy-five plus two hundred 
N031a: Notice the exam sometimes runs this backwards: it gives Tier One, Additional Tier One, and the Tier One ratio, and asks for common equity and total RWA. Common equity is simply Tier One minus Additional Tier One, and total RWA is Tier One divided by its ratio. If total assets are printed as a decoy, ignore them, because total as
N033: Yes, both stay in once the minimum Tier One is met: extra Additional Tier One counts in Tier One, and extra Tier Two adds to total capital. What extra Tier Two can never do is fill a shortfall in Tier One, because the seven percent Tier One bar catches that.
N034: Remember where the capital conservation buffer comes from: only common equity left over after the minimums are met. Godavari's eight point two minus five point five leaves two point seven percent, and its Additional Tier One and Tier Two already fill their own slots, so two point seven comfortably clears the two point five perce
N035: If Godavari had zero Additional Tier One, its common equity would first have to plug that one point five percent Tier One gap, shrinking its leftover buffer from two point seven down to one point two percent: same eight point two common equity, yet a broken buffer.
N036: That exact slot came up in December twenty twenty-three, giving three RWA figures and asking for the maximum Additional Tier One admitted inside minimum Tier One: one point five percent of total RWA.
N041: Keep the two payout tables cleanly apart: the conservation buffer restriction bites at eight percent common equity or below, whereas the twenty twenty-six dividend bands start above eight plus zed and step upward.
N043: No, because the seven percent Tier One bar requires common equity and Additional Tier One. Hold one clean rule for building the layers: goodwill out of common equity, specific provisions out of Tier Two, general provisions capped at one point two five percent of credit RWA, and last-five-year bonds discounted twenty percent per 
N044: Now comes the examiner's favourite twist: keep Godavari Bank's exact capital of one thousand and twenty-five common equity, one thousand two hundred and seventy-five Tier One, and one thousand five hundred and fifty total, then push one variable at a time.
N047: Twelve thousand five hundred plus twenty percent is fifteen thousand crore. Divide each layer by fifteen thousand: common equity drops to six point eight three percent, Tier One to eight point five percent, and total capital to ten point three three percent.
N048: All three minimums of five and a half, seven, and nine are still met, yet the conservation buffer is broken, so the exam next asks how many crore of fresh capital Godavari needs, and of which kind.
N049: Work all three rupee gaps against fifteen thousand crore of RWA: eight percent for common equity, nine and a half percent for Tier One, and eleven and a half percent for total capital, subtracting what Godavari already holds. Pause the video to run all three gaps.
N050: Start with common equity: eight percent of fifteen thousand is one thousand two hundred, minus one thousand and twenty-five gives a one hundred and seventy-five crore shortfall. For Tier One, nine and a half percent is one thousand four hundred and twenty-five, minus one thousand two hundred and seventy-five gives one hundred an
N051: When gaps differ, the largest gap decides, and it must be raised in common equity because the buffer accepts only common equity. Raising one hundred and seventy-five crore of common equity lifts all three ratios back to the bar at once, since common equity counts inside Tier One and total capital too.
N052: Until Godavari raises that equity, check which quarter of the two point five percent conservation buffer six point eight three percent falls into. Each quarter steps up by zero point six two five percent from five and a half, so six point eight three sits in the third quarter, above six point seven five and up to seven point thr
N055: No. Tier One would climb to nine and a half percent, yet common equity would stay stuck at six point eight three, still short of eight. Only common equity fixes a buffer breach.
N060: Zero point four percent extra common equity on top of the conservation buffer, raising the common-equity bar from eight to eight point four percent.
N063: Notice what that same D-SIB bucket does to Godavari's dividend: with zed equal to zero point four, the zero-dividend floor rises from eight to eight point four percent, and eight point two now falls inside it.
N066: December twenty twenty-six tested D-SIB surcharges in the same exam as an RWA and capital-ratio case, so be ready to combine both on one sheet.
N067: One quick audit check. A colleague's worksheet for Godavari shows total RWA of twelve thousand two hundred and twenty-two crore, Tier Two of four hundred and ninety crore, and a row labelled Tier Three capital nil. What three slips did your colleague make? Press it through yourself first, and pause me if you're mid-way.
N068: First, twelve thousand two hundred and twenty-two came from dividing the charges by nine percent instead of multiplying by twelve point five, which gives twelve thousand five hundred. Second, four hundred and ninety counted all three Tier Two items at face value instead of two hundred and seventy-five. Third, Tier Three was abol
N070: Growth by far: one hundred and seventy-five crore of common equity, against twelve point five crore for Pillar Two and twenty-five crore for the D-SIB bucket. Keep one line for stress pushes: when RWA grows or a Pillar Two or D-SIB bar rises, price every shortfall in rupees; the largest gap governs, and a buffer gap takes only c
N073: Tier One divided by exposure: one thousand two hundred and seventy-five over thirty-four thousand gives three point seven five percent.
N074: Watch how the floor changes by bank type: for a non-D-SIB the floor is three point five percent, so Godavari passes; as a D-SIB the floor is four percent, so Godavari fails with the exact same Tier One.
N074a: Read negative wording carefully in the exam: banks other than D-SIBs means three point five percent, not four.
N076: One thousand two hundred and seventy-five divided by zero point zero four gives thirty-one thousand eight hundred and seventy-five crore. Godavari is carrying thirty-four thousand crore, over two thousand crore above what its Tier One supports.
N077: And to support thirty-four thousand crore of exposure at four percent, Godavari needs four percent of thirty-four thousand, which is one thousand three hundred and sixty crore of Tier One, leaving it eighty-five crore short.
N078: Keep two leverage traps out of your way: the numerator is always Tier One, never total capital; and the denominator is always the unweighted exposure measure, never RWA. Dividing by twelve thousand five hundred RWA gives ten point two percent, which is the Tier One ratio, not leverage.
N079: Banks need both rulers because CRAR trusts risk weights while the leverage ratio trusts no weights at all, counting every rupee of exposure equally. A bank can look healthy at twelve point four percent total capital and still breach a four percent leverage floor.
N089: Tier One on top, unweighted exposure below. Keep this closing rule crisp: leverage is Tier One over unweighted exposure, four percent for D-SIBs and three and a half for others; Pillar One covers only credit, market, and operational, leaving settlement and strategic in Pillar Two.
N096: Up to twenty percent of adjusted profit: bucket one sets zed at zero point two, shifting the first paying band to above eight point two up to ten point two, and ten point one sits inside it. Next, question seven, working backwards: Tier One is one thousand three hundred and fifty crore, Additional Tier One inside it is two hundr
N098: Ten thousand crore, from one thousand one hundred and fifty divided by zero point one one five. Tally your score; any miss points straight to the step to revisit, whether Tier Two caps, shortfall gaps, or leverage.
N103: Leverage is Tier One over unweighted exposure, four percent for D-SIBs and three and a half for others, and Pillar One covers only credit, market and operational risk, leaving settlement and strategic risk in Pillar Two.

### bfm/B09b
N019a: Under the classic Basel nineteen ninety-six Market Risk Amendment, internal VaR models use a ninety-nine percent one-tailed confidence level, a ten-trading-day holding period, and at least one year, or two hundred and fifty trading days, of historical data.
N019b: Ten days gives a bank time to unwind illiquid positions under stress, while one full year captures a broader market cycle rather than one quiet month. A bank computing regulatory VaR under Basel cannot pick a three-day horizon or six months of calm prices.
N019c: That exact Basel quantitative standard appeared in past exams, including December twenty twenty-five.
N019d: Keep two horizons cleanly apart: ten days is the Basel internal VaR holding period, whereas one day is used later for back-testing, and confidence is ninety-nine percent one-tailed, not ninety-five.
N088: Under Basel rules, banks compare one-day VaR against both hypothetical clean profit and loss, meaning yesterday's static portfolio revalued with no intraday trades, and actual dirty profit and loss including intraday trading, excluding fees and commissions. The higher exception count governs.
N090: Basel's traffic-light table sorts those two hundred and fifty days into three zones. Green is zero to four exceptions: plus factor zero, keeping the capital multiplier at three.
N094: Globally, because VaR ignores how deep losses go beyond the cut-off, Basel's Fundamental Review of the Trading Book, FRTB, replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent, which averages all losses beyond that cut-off.
N098: Keep both RBI frequencies straight: the twenty twenty-five Guidance Note expects stress tests preferably quarterly, while the twenty twenty-five Capital Adequacy Directions Annex Four require Internal Capital Adequacy Assessment Process, ICAAP, stress tests at least half-yearly with an annual framework review.

### bfm/B10
N023: Tier two is the Risk Management Committee of the Board, RMCB, which must have a majority of non-executive directors and meet at least quarterly with a quorum of three members.
N077: Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.

### bfm/B11
N060: Under RBI's twenty twenty-five Concentration Risk Management Directions, the Large Exposures Framework, LEF, caps single and connected-group borrowers strictly against Tier One capital.
N062: Twenty percent of Tier One capital, though the Board may allow an extra five percent in exceptional circumstances, taking it to twenty-five percent.
N063: For a group of connected counterparties, linked by more than fifty percent voting control or economic interdependence such as half or more of receipts or spending, the ceiling is twenty-five percent of Tier One capital.
N064a: Examiners still plant fifteen percent, forty percent, or total capital funds as distractors; always anchor current LEF ceilings at twenty and twenty-five percent of Tier One capital only.
N077: Keep the portfolio picture clear: track rating migration, cap single counterparties at twenty percent and connected groups at twenty-five percent of Tier One capital, never old fifteen or forty percent of capital funds, and watch for shared macro correlation.
N077a: Now work a four-step Large Exposures branch case where you derive every number step by step. Take a bank with paid-up equity capital of four thousand two hundred crore, statutory and free reserves of two thousand eight hundred crore, and Tier Two capital of two thousand five hundred crore.
N077c: Step one: derive the bank's Tier One capital base for Large Exposures limits from paid-up equity four thousand two hundred crore, free reserves two thousand eight hundred crore, and Tier Two two thousand five hundred crore.
N077d: Four thousand two hundred plus two thousand eight hundred equals seven thousand crore of Tier One capital; ignore the two thousand five hundred crore of Tier Two capital completely.
N077e: Step two: Alpha Steel has a one thousand one hundred crore term loan plus four hundred and fifty crore of guarantee exposure after conversion factors. Find Alpha Steel's total exposure and compare it with the normal twenty percent limit on seven thousand crore Tier One. Work it on your own first; the pause button is yours.
N077h: One thousand five hundred and fifty plus three hundred equals one thousand eight hundred and fifty crore, which breaches the one thousand seven hundred and fifty crore ceiling by one hundred crore. On a calculator, one thousand eight hundred and fifty divided by seven thousand works out to twenty-six point four three percent of 
N077j: Ten percent of seven thousand is seven hundred crore. Beta Power's three hundred crore loan is below seven hundred crore, so it is not a standalone Large Exposure, yet combining it with Alpha Steel pushes the connected group one hundred crore over the cap.
N079: Ten percent of Tier One capital. Now meet the independent audit arm on the loan book.
N095g: One thousand three hundred crore: twenty percent of six thousand five hundred crore Tier One capital, ignoring Tier Two completely.
N100b: Across the portfolio, watch rating migration and macro correlation while holding single borrowers to twenty percent and connected groups to twenty-five percent of Tier One capital.
N102: One quick number to carry to next class: a bank has Tier One capital of ten thousand crore, and one single borrower owes two thousand one hundred crore. Check whether that sits inside the normal limit, and if not, what allows it.

### bfm/B11b
N002: First, checking the Large Exposures number from last class: a bank has ten thousand crore of Tier One capital and lends two thousand one hundred crore to one borrower.
N010a: Remember from capital adequacy: collateral counts only after haircuts, with an extra eight percent deducted whenever the loan and the collateral sit in different currencies.

### bfm/B12
N012: Next, picture Basel's seven loss-event types in two quick groups. The first three involve people and conduct: internal fraud, external fraud, and employment practices and workplace safety.
N014: Now recall Basel's eight business lines and their betas in a clean three-two-three pattern, because exams test these betas again under operational risk.
N022: Commercial banking at fifteen percent. Anchor this first layer cleanly: operational risk includes legal risk and excludes strategic and reputational risk, mapped across four causes, six effects, seven Basel event types, and eight business lines at eighteen, fifteen, and twelve percent betas with project finance sitting in commer
N025: In March twenty twenty-one, Basel updated its Principles for the Sound Management of Operational Risk to twelve principles.
N035: The second line of defence. Keep this governance rule steady: operational risk governance rests on Basel's twelve principles and RBI's seventeen principles across three resilience pillars, enforced by three lines of defence where business units manage daily risk, independent ORMD challenges them, and internal audit provides assu
N052: For the new Basel Three Standardised Approach, RBI issued the final amendment in October twenty twenty-six, taking effect from first April twenty twenty-seven.
N054: For Basel background knowledge, remember the older Standardised Approach, TSA, using eight business-line betas, and the Advanced Measurement Approach, AMA, built on four inputs: internal loss data, external loss data, scenario analysis, and business environment and internal control factors.
N055: Do not mix up the insurance rule either: Basel's AMA allowed insurance to cut the capital charge by up to twenty percent, yet that is a Basel AMA rule, not an Indian BIA rule.
N058d: Twenty percent under Basel AMA, and remember it does not apply under India's Basic Indicator Approach.
N058j: The maximum acceptable age of data loss before systems recover. Keep this capital-and-resilience rule steady: Indian banks currently hold fifteen percent BIA capital on positive gross income with Basel Three Standardised Approach arriving on first April twenty twenty-seven, insurance complements controls without an Indian BIA ca
N060h: Forty point five times twelve point five equals five hundred and six point two five crore. That twelve point five factor comes from Basel's eight percent minimum capital floor, never one hundred over nine.
N064a: Six questions in the paper's own style now. Question one: a forex dealer instructed to sell two lakh fifty thousand euros accidentally enters a buy order in the system. Name the error type and Basel event category.
N064d: Statements one and three only, because Basel explicitly excludes strategic and reputational risk from operational risk.
N067: Governance and tools: twelve Basel principles and seventeen RBI principles across three resilience pillars, three lines of defence, process mapping, RCSA, loss data, live KRIs, and scenario analysis.
N068: Measurement and resilience: fifteen percent BIA in force today, Basel Three Standardised Approach arriving first April twenty twenty-seven, controls backed by insurance, and tested BCP with RTO and RPO.
N069: One short exercise to carry to next class: jot down all seven Basel event types from memory with one real branch example beside each.

### bfm/B13
N013: Alongside those three operational channels, Basel and RBI split liquidity risk into two core types plus intraday risk.
N027: In September two thousand and eight, the Basel Committee issued seventeen Sound Principles for liquidity risk management and supervision.
N041c: Liquidity governance pairs Basel's seventeen Sound Principles, thirteen for banks and four for supervisors, with RBI's four tiers where the Board approves policy and minimum survival horizon annually, ALCO headed by the CEO, CMD, or Executive Director enforces limits, and behavioural assumptions are checked every six months.
N076a: Governance links Basel's seventeen Sound Principles to RBI's four tiers and six-monthly behavioural checks, backed by three-scenario maturity ladders and diversified funding.

### bfm/B13b
N021: If a bank's Capital to Risk-weighted Assets Ratio, CRAR, is eleven point two five percent or higher, that domestic inter-bank cap rises to three hundred percent of Net Worth.
N025c: Keep one short line for stock rules: core and temporary assets up, volatile and illiquid down; cover below one flashes red; inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR.
N072f: Question six, a branch case. A bank has a Net Worth of five hundred crore and a CRAR of twelve percent. It has borrowed one thousand two hundred crore from other domestic banks, and two hundred crore more through collateralised TREPS. Is it within RBI's inter-bank liability cap? Think it through; the pause button is yours.
N072g: Yes. Because CRAR is at or above eleven point two five percent, the ceiling is three hundred percent of Net Worth, or one thousand five hundred crore. Collateralised TREPS is excluded, leaving one thousand two hundred crore safely inside the cap.
N073: Stock ratios: core and temporary assets up, volatile and illiquid down; cover below one flashes red; inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR.
N074: Next class, we move to Basel Three's thirty-day survival test: the Liquidity Coverage Ratio and the April twenty twenty-six run-off changes.

### bfm/B14
N003: Basel Three answers with one ratio: the Liquidity Coverage Ratio, or LCR, where High-Quality Liquid Assets divided by thirty-day net cash outflows must be at least one hundred percent.
N005: Today we build out Basel Three's thirty-day survival shield, covering the High-Quality Liquid Asset tiers, FALLCR, and RBI's first of April, twenty twenty-six run-off updates.
N027b: Under the standard Basel Three haircut table, Level one cash, excess CRR, and SDF take a zero percent haircut, Level two-A takes fifteen percent, and Level two-B takes fifty percent.
N070: Next class finishes liquidity and Module B with the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the Basel Three liquidity returns.

### bfm/B14b
N003: Yes, easily. That is why Basel Three paired the thirty-day shield with a one-year structural ratio: the Net Stable Funding Ratio, or NSFR.
N005: Tonight finishes both liquidity and Module B with three pieces: the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the seven Basel Three Liquidity Returns.
N010: Lock in the India effective date: after COVID nineteen deferrals from the original Basel twenty eighteen target and RBI's April twenty twenty and April twenty twenty-one dates, NSFR took effect in India on the first of October, twenty twenty-one.
N013: At the top, one hundred percent ASF goes to regulatory capital, excluding Tier two instruments maturing under one year, and to all liabilities with residual maturity of one year or more.
N025: Level two-B assets, financial-institution loans of six months to under one year, and performing non-HQLA loans under one year get fifty percent; unencumbered loans of one year or more with risk weight up to thirty-five percent, like qualifying home loans, get sixty-five percent.
N026: Performing loans of one year or more with risk weight above thirty-five percent, gold, non-HQLA securities of one year or more, and upfront cash security, called initial margin, posted to a central counterparty clearing house, or CCP, take eighty-five percent. At the top, non-performing assets, fixed assets, and assets encumbere
N027b: Two more surprises carry the full one hundred percent. One: restructured loans, even if the bank still calls them standard, when they need extra provision or a higher risk weight. Two: assets that are pledged for a year or longer, because the bank cannot use them.  [100 % RSF: standard restructured loans with extra provision or risk weight · assets encumbered 1 year or more]
N035h: Step two, Coastal Bank's assets in two quick chunks. First, one hundred and eighty crore of total CRR at zero percent, four hundred crore of unencumbered Level one government securities at five percent, and one thousand crore of two-year performing corporate loans at one hundred percent risk weight, which take eighty-five percen
N036: Now let us finish with RBI's five liquidity monitoring tools and seven Basel Three Liquidity Returns.
N039: Tool one is Contractual Maturity Mismatch through the Structural Liquidity Statement; tool two is Concentration of Funding above one percent of total liabilities, reported in Basel Three Liquidity Return two, or BLR two.
N042: Now line up all seven Basel Three Liquidity Returns with their exact cycles and deadlines.
N059: Step back and look at how the two Basel ratios lock together: LCR stops a thirty-day run with liquid assets, while NSFR stops a bank from funding long-term illiquid loans with fragile short-term wholesale borrowing over a full year.

### bfm/BR
N012: Seven o'clock. A young officer asks, who invented all these rules? An old story. In nineteen seventy-four a German bank, Herstatt, was closed before it had paid its side of the day's deals, and the other banks lost their money. After that the Basel Committee was born.
N015: One old thing to forget. There was once a Tier Three capital, for market risk only. Basel Three took it away.
N019: What is in the stack? Tier One takes the losses while the bank is still alive. Inside it, common equity is the best part, and five and a half per cent must be that. Tier Two helps when the bank is already dead.
N021: And one name has gone this year. The Investment Fluctuation Reserve ended in May twenty twenty-six. If it is in an answer as Tier Two, that answer is old.
N027: Nine o'clock. The Managing Director wants one number. Do we still have enough capital? That number is the CRAR, the capital against all the risks together. So bring your calculator.
N031: The capital of the bank is one thousand two hundred crore. Now find the CRAR.
N045: Twenty per cent for one, and twenty-five for a group. And always of Tier One. The old books say fifteen and forty of the total capital. That is over.
N085: No. It only gives a line that we should rarely cross. How deep it goes behind the line, it does not say. That is why Basel now looks at the expected shortfall, the average of all the losses behind it.

### bfm/C01
N080: Now note one key global borrowing limit: a bank's overseas foreign-currency borrowing is capped at one hundred percent of its unimpaired Tier one capital, or ten million US dollars, whichever is higher.
N080a: Older textbooks still print fifty percent of Tier one as the ceiling. Today fifty percent is not the cap; it is the line where extra conditions begin.
N081: Above fifty percent of Tier one capital, a bank needs a Board-approved policy, a twelve percent Capital to Risk-weighted Assets Ratio or CRAR, and a minimum three-year maturity; export-credit borrowings stay outside this cap.
N081a: Carry this across into your exam sheet: minimum intervention is not deregulation, royalties sit on the current account, overseas borrowing caps at one hundred percent of Tier one or ten million dollars, and extra rules begin past fifty percent.
N088: Twelve percent CRAR, alongside a Board policy and a three-year minimum maturity.
N101m: Four hundred crore rupees. Fifty percent of Tier one is where the Board policy, twelve percent CRAR, and three-year maturity begin; the ceiling itself is the full eight hundred crore.
N105c: Globalisation means minimum intervention rather than deregulation, with fifty percent of Tier one triggering extra overseas borrowing rules.

### bfm/C02b
N072: Bridge three covers banks and equities. A bank's overseas borrowing cap is one hundred percent of unimpaired Tier One capital, or ten million dollars, whichever is higher.
N073: Borrowing above fifty percent of Tier One requires a Board policy, twelve percent Capital to Risk-weighted Assets Ratio, CRAR, and at least three-year maturity. Export-credit borrowings sit outside this cap.
N074: Quick sum. A bank's Tier One capital is four hundred twenty crore rupees at eighty-four rupees per dollar. Since one crore equals ten million, key four hundred twenty times ten, divided by eighty-four. Your calculator, your pace; pause whenever you need to.

### bfm/C04
N023: Group one is own funds and refinance: paid-up capital, reserves, Tier One borrowings, profit balance, and refinance from RBI and Development Finance Institutions, or DFIs, such as NABARD, SIDBI, NHB, EXIM, and NaBFID.

### bfm/C07b
N059a: One more line: the AFS Reserve counts in the bank's core capital, Common Equity Tier One, but its unrealised gains can never be paid out as dividend.
N090: Its details, fifteen maturity time bands in three zones, sit in the Basel capital lessons of Module B and your notes.

### bfm/C08
N157: Four: the minimum capital RBI prescribes, including the capital conservation buffer, the extra capital kept aside for bad years.
N158: Older books say ten per cent capital adequacy for this; the rule now says the minimum capital with the buffer.

### bfm/C08b
N069: Two guardrails: retail firms need a natural hedge to swap a rupee loan into foreign currency, and banks cannot swap their Tier One or Tier Two rupee bonds into floating foreign currency.
N087j: The last. Banks cannot swap their Tier one or Tier two bonds that way.

### bfm/D03
N028a: They also count as Tier two capital, the bank's second layer of strength, up to one point two five per cent of credit risk-weighted assets.
N034: Above seventy-five per cent, add eighty basis points and raise the borrower's risk weight by twenty-five percentage points.
N034a: Risk weight is how heavily a loan counts when the bank works out its capital. Fifty becomes seventy-five.
N039: Medium, zero point four zero. Builder's flats, zero point seven five. Above seventy-five per cent, eighty basis points plus twenty-five points of risk weight.
N086b: Until used, they reduce net NPA or count in Tier two, within the one point two five per cent cap.
N087: Let us work out PCR. Gross NPAs four hundred crore, specific provisions two sixty crore, floating provisions not counted in Tier two, twenty crore, plus fifteen crore of standard provisions on the books.

### bfm/D06
N064: That eight per cent matches the common equity a bank holds with its conservation buffer: five and a half plus two and a half per cent.

### bfm/D06b
N059: Issued and coming next are the Basel-style IRRBB rules, issued in February twenty twenty-three and now in the Forthcoming Instructions Directions. The start date is not yet notified.
N067: The outlier line tightens: a fall in economic value of more than fifteen per cent of Tier one capital, under any of the six shocks.
N069: Examiners swap the two columns: eleven buckets with nineteen, two hundred basis points with two hundred fifty, twenty per cent of equity value with fifteen per cent of Tier one.

### bfm/D07
N018: And the part of an NPA that is unsecured, after provisions, can carry a risk weight as high as one hundred fifty per cent.
N031: A payments bank needs one hundred crore of equity, a fifteen per cent capital ratio, and a leverage ratio, Tier one capital over total exposure, of at least three per cent.
N051: Two capital numbers are easy to mix up. Regulatory capital is RBI's floor: nine per cent CRAR, the capital to risk-weighted assets ratio, plus the two and a half per cent capital conservation buffer, eleven and a half in all.
N076: In the rules, this sits in Pillar two, the supervisory review: every bank keeps a Board-approved eye-cap, its internal capital adequacy assessment process, reviewed at least once a year. It covers risks beyond Pillar one's minimum capital and allocates capital by each line's risk, not its size.

### bfm/D07b
N023: Two more traps to watch. Check crore against lakh before dividing. And ignore planted figures like the bank's CRAR, its capital to risk-weighted assets ratio, or its total assets: RAROC uses only the capital allocated to this risk.
N068a: Capital eight hundred crore, half equity, half debt. The bank's CRAR is twelve per cent. The desk's operating profit after tax, before interest, is eighty-six crore.
N068d: Twelve minus six is six. Times one point two is seven point two. Plus six gives thirteen point two per cent. The twelve per cent CRAR plays no part.

### bfm/DR
N051: There is a newer version of this, with fifteen per cent of Tier One capital. Some notes say it began in twenty nineteen. It did not. It has no starting date even now.

### abm/A13
N002: Keep that bell curve right beside your notebook, because today probability leaves the classroom and sits down at three real banking desks.  [CAIIB Advanced Bank Management · Module A · Expected Loss, Value at Risk & Option Valuation (BIS Basel Framework CRE35 & MAR30 · UT Austin Financial M]

### abm/A20
N005: Look at what that single deposit line is doing all at once: across five years the baseline climbs steadily upward, every festival quarter jumps sharply and drops back, a three-year industry slowdown drags the whole line lower before recovery, and one sudden city flood month punches a deep one-off dent.

### abm/B16
N040: Tier One — Descriptive Analytics asks: "What happened?" It summarises historical records — headcount, average tenure, or last year's attrition percentage.

### abm/C03
N068d: And fifth, a hospital, in a smaller town, which means Tier two to Tier six. It counts up to twelve crore. The girls' school was eight, remember. So the hospital gets more than the school.  [Health care, Tier II to VI: ₹12 crore · Schools, water, sanitation: ₹8 crore]

### abm/C03b
N008: That is why the Reserve Bank of India, RBI for short, sets its Large Exposure Framework on Tier One capital alone, never adding Tier Two capital.  [Eligible capital base = Tier 1 capital only (Tier 2 excluded) · N Hook: 'Tier One stands alone when the giant falls']
N009: Why exclude Tier Two? Because Tier One is the bank's permanent, loss-absorbing cushion, whereas Tier Two debt cannot absorb losses smoothly while the bank is still open.
N009a: A little background first, and you need no sum with it today. Against its loans, weighted by how risky they are, a bank must hold capital of at least nine per cent, plus a buffer. Seven of those nine must be Tier One, and five and a half of the seven must be common equity, which is mainly the bank's plain shares and reserves.  [Minimum: CET1 5.5 % · Tier 1 7 % · total 9 % of RWA · capital conservation buffer extra]
N010: First, RBI defines a Large Exposure as any exposure to a borrower or group that reaches ten per cent or more of the bank's Tier One capital.  [Large Exposure threshold = 10% of Tier 1 capital]
N011: Second, the normal ceiling for a single counterparty is twenty per cent of the bank's Tier One capital at all times.  [Single counterparty cap = 20% of Tier 1 capital]
N012: In an exceptional case, the bank's Board may approve an extra five per cent, lifting that single borrower up to twenty-five per cent of Tier One capital.  [Exceptional Board approval = +5% (max 25% of Tier 1)]
N014: Bhima Bank has Tier One capital of eight thousand crore rupees and Tier Two capital of two thousand crore rupees.  [Bhima Bank: Tier 1 = ₹8,000 cr · Tier 2 = ₹2,000 cr (distractor)]
N018: He added Tier Two capital. Under the Large Exposure Framework, we ignore Tier Two completely and work strictly on the eight thousand crore rupees of Tier One capital.
N019: On your basic calculator, type eight thousand, multiply by ten, press per cent: that gives eight hundred crore rupees, so anything from eight hundred crore rupees upward is a Large Exposure.  [Calc: 8000 × 10 % = ₹800 cr (Large Exposure)]
N024: For a group of connected counterparties, RBI caps total exposure at twenty-five per cent of Tier One capital, with no extra five per cent Board window.  [Group of connected counterparties cap = 25% of Tier 1 (no +5% extra)]
N024x: Older papers give fifteen per cent for one borrower and forty for a group. That was the rule before. Now it is twenty and twenty-five, and it is counted on Tier One alone.  [Old: 15 % single · 40 % group ✗ → today: 20 % (+5 % Board) · 25 % of Tier One]
N025: On Bhima Bank's eight thousand crore rupees of Tier One capital, type eight thousand, multiply by twenty-five, press per cent: the group ceiling is two thousand crore rupees.  [Calc: 8000 × 25 % = ₹2,000 cr (Group cap)]
N028: Your turn now with a smaller bank. Suppose a bank has Tier One capital of five hundred crore rupees and Tier Two capital of two hundred fifty crore rupees.  [Learner Sum: Tier 1 = ₹500 cr · Tier 2 = ₹250 cr]
N030: Ignore the two hundred fifty crore rupees of Tier Two capital. Five hundred multiplied by twenty per cent gives one hundred crore rupees for a single borrower, and five hundred multiplied by twenty-five per cent gives one hundred twenty-five crore rupees for a connected group.  [Answer: Single = ₹100 cr (500 × 20 %) · Group = ₹125 cr (500 × 25 %) · C Reference Card (not read in full): NBFC limits — Single non-gold NBFC 20% Tie]
N030a: What if the borrower is itself a finance company, an NBFC? For a single NBFC, the ceiling is twenty per cent of Tier One. Old papers say fifteen, but that has changed. For a group with NBFCs in it, the ceiling is twenty-five per cent.  [Single NBFC: 20 % of Tier 1 (old 15 %) · Group with NBFCs: 25 % of Tier 1]
N030b: But for an NBFC that lends mostly against gold jewellery, the ceiling is much lower: seven and a half per cent — and notice the base here — of total capital, meaning Tier One plus Tier Two. If that gold-loan NBFC lends the extra money onward to infrastructure, the ceiling rises by five per cent to twelve and a half per cent.  [Gold-loan NBFC (gold loans ≥ 50 % of assets): 7.5 % of Tier 1 + Tier 2 · up to 12.5 % if on-lent to infrastructure]
N033: Under RBI's amended twenty twenty-six Directions, a bank's total Capital Market Exposure cannot exceed forty per cent of its eligible capital base, which is Tier One capital.  [Aggregate CME ≤ 40% of eligible capital base (Tier 1)]
N034: Within that overall forty per cent roof, direct investment in shares and equity-linked instruments cannot exceed twenty per cent of Tier One capital.  [Direct CME (investments) ≤ 20% of eligible capital base (Tier 1)]
N035: Careful here on an exam habit: older textbooks measured that forty per cent on the bank's net worth, so keep the current Tier One base clear in your head.  [Trap Card: Old rule = 40% of Net Worth · Current (w.e.f. 1 Jul 2026) = 40% of Eligible Capital Base (Tier 1)]
N036: Alongside RBI's market cap sits an older law passed by Parliament: the Banking Regulation Act, nineteen forty-nine. And its base is different. Here we count on paid-up share capital and reserves, not on Tier One.
N081: Sarang Pumps has annual sales of twenty crore rupees and seeks a modest one crore rupee term loan for its pump business—nowhere near Bhima Bank's large exposure limits.  [Sarang Pumps: Sales ₹20 cr · Term loan ₹1 cr (clean small-business file)]
N085: Nira Bank has Tier One capital of one thousand two hundred crore rupees, Tier Two capital of three hundred crore rupees, and its own paid-up share capital and reserves total eight hundred crore rupees.  [Nira Bank Data: Tier 1 = ₹1,200 cr · Tier 2 = ₹300 cr · Own paid-up capital & reserves = ₹800 cr]
N087: Work strictly on the one thousand two hundred crore rupees of Tier One capital, ignoring Tier Two. Type one thousand two hundred, multiply by twenty, press per cent: the normal single-borrower ceiling is two hundred forty crore rupees.  [Calc: 1200 × 20 % = ₹240 cr (normal single cap)]
N100: Tier One capital alone—never adding Tier Two.

### abm/C12
N041: Under the Reserve Bank of India Prudential Norms on Capital Adequacy Directions, two thousand twenty-five, for borrowers with aggregate fund-based working capital limits of one hundred fifty crore rupees and above, the bank must count twenty per cent of the undrawn Cash Credit or Overdraft as if it were already lent, and keep ca  [Undrawn CC/OD (borrowers ≥ ₹150 cr): 20% Credit Conversion Factor (CCF)]

### abm/C22
N072: There is a second limit. All such lines of one bank together cannot be more than twenty per cent of its Tier One capital, its own core capital.  [PCE Bank-Wide Cap: Total PCE exposure ≤ 20% of bank's Tier 1 capital]
N084: Both stand on Tier One capital, not on the total capital: twenty per cent for one borrower, twenty-five for a group.  [LEF Base: Eligible Capital Base = Effective Tier 1 Capital (NOT Tier 1 + Tier 2)]
N084a: One more threshold to remember: RBI calls an exposure a large exposure once it reaches ten per cent of Tier One capital. So ten is only the definition. Twenty and twenty-five are the ceilings.  [10% of Tier 1 = 'large exposure' · 20% single, 25% group = ceilings]
N119: Capital is for the Unexpected Loss. And twenty per cent for one borrower, twenty-five for a group, of Tier One capital.

### abm/C23
N057: Now the capital. For each loan RBI gives a risk weight. The higher the weight, the more capital the bank keeps. For a company, triple A is twenty per cent, double A thirty, single A fifty, triple B one hundred. Double B and below is one hundred fifty.  [Long-term Corporate & NBFC (excl. CIC) Risk Weights: AAA 20% · AA 30% · A 50% · BBB 100% · BB & below 150%]
N059: And a company with no rating at all? Its risk weight is one hundred per cent. Now look at that carefully. Double B gets one hundred fifty. So a weak company may think: better to have no rating.

### abm/C28
N008a: RBI also wants it to be strong. Its own funds must be at least three hundred crore rupees, and its capital at least fifteen per cent of its risk weighted assets.  [ARC: net owned fund ₹300 crore · capital adequacy 15 %]
N048: But a part of that ten is not cash. That part must be subtracted from the bank's best capital, Common Equity Tier One, CET One in short. And no dividend can be paid from it.  [Non-cash part: deducted from CET1 · no dividend from it]
N070: Twenty-eight minus twenty is eight crore, all to profit. And from CET One, nothing. The extra is eight, and the cash of twelve is more than that.  [28 − 20 = ₹8 crore · 8 − 12 → no deduction]

### abm/D02
N076d: And the prior letter to RBI now gets a fixed timeline. It must go at least five working days before. In the very biggest banks, the ones the whole country depends on, that is not enough. There RBI must first say yes.  [Intimation: at least 5 working days before · D-SIBs: RBI's prior approval]

### abm/D06
N026: In nineteen ninety-eight the Basel Committee, the club of the bank supervisors of the world, wrote down what a good control system needs. It has five parts. You can see all five in one day at a branch.  [Basel Committee 1998: five parts of an internal control system]
N026a: The same club has also written the Core Principles for good supervision, and there are twenty-nine of them. This number has come up in past papers. It is for the supervisors, not for your branch.  [Basel Core Principles: 29 · for bank supervisors]

### abm/D11
N057: Capital first. A bank needs nine per cent plus a buffer. A finance company from the Middle Layer upwards needs fifteen, and ten of it must be the best kind, Tier One.  [Middle Layer and above: CRAR 15 % · Tier 1 10 %]
N058: In the Upper Layer, at least nine per cent must be pure share capital and reserves, CET One. And on the ground floor? There RBI gives only a leverage limit: do not borrow more than seven times your own money.  [Upper Layer: CET1 9 % · Base Layer: leverage not more than 7]
N058a: There is one special guest, the gold loan company. It needs Tier One of twelve per cent, wherever it lives.  [Gold-loan NBFC: Tier 1 12 % · total 15 %]
N060: The second notebook rule is lending limits: do not put all your eggs into one basket. In the Middle Layer one borrower may get at most twenty-five per cent of the Tier One capital, and one group forty per cent.  [Middle: single party 25 % · group 40 % of Tier 1]

### abfm/B03
N027: Perpetual, it never ends. Non-cumulative, a lost dividend stays lost. So the bank can lose it like its own money. And that's why it counts as good capital, additional Tier one.  [Never repaid + missed dividend lost → counts as ADDITIONAL TIER 1 (AT1)]

### abfm/D02
N038: Its name says everything, if you read it slowly. Perpetual, so it has no end. Non-cumulative, a missed dividend's gone. Preference share. P-N-C-P-S. It counts as capital of the bank, in the part that's called additional tier one.  [PNCPS = PERPETUAL NON-CUMULATIVE PREFERENCE SHARES · ADDITIONAL TIER 1, AT1]
N046a: And if the bank has sold more of these shares than that? Once the minimum is full, they still count in its tier one. And if its tier two capital is below two per cent, the extra ones may count there.  [ABOVE 1.5%: counts in TIER 1 once the minimum is met · may fill TIER 2 if it is below 2% of RWA]

### abfm/D06
N034: Because there's enough there. It goes to the second and third tier of cities. This was asked eight times, and the wrong sentence always says, tier one.  [TIER 2 and TIER 3 cities · ✗ TIER 1]

### brbl/A03b
N068: Then the finance company on a good day. A certificate, money of its own, twenty per cent into the reserve, and it reads its letters.  [Recall 2: Ch. IIIB baseline — s. 45H · s. 45-IA · s. 45-IC (20%) · s. 45JA]

### brbl/A05
N029: The pen in Anasuya's hand has become very still. One thousand crore? My book says five hundred. That was the rule of twenty sixteen, says Mubina. For the first three years, the bank must hold thirteen per cent capital against its risks. And within six years it has to go to the stock exchange. All the sums of money we do in our n  [Universal Bank: minimum ₹1,000 crore (old, 2016: ₹500 crore) · CRAR 13% for first 3 years · listing within 6 years]

### brbl/A06
N005: Two more things travel with the thousand. For the first three years, the bank must hold thirteen rupees of its own money for every hundred of risk that it takes. This is the capital ratio, the CRAR. And within six years its shares must be on the stock exchange.  [New Universal Bank: CRAR 13% for first 3 years · listing within 6 years]
N009: A small bank is riskier, so it needs a thicker cushion, fifteen per cent. And sixty out of every hundred rupees of its lending go to farmers, small firms and the like. That is priority sector lending. It was seventy-five before.  [SFB: CRAR 15% · priority sector lending 60% (old: 75%)]
N063: How much of the rest you may then pay out has its own table, and that comes in a later class, with the safety nets. The old papers ask there about a capital ratio of nine per cent, and a net NPA of five or seven. That rule is gone since twenty twenty-six.  [How much dividend? → later class · old test (CRAR 9%, net NPA 5% / 7%) repealed in 2026]

### brbl/A11
N021: Because the wonderful companies fall as well. And if half of your money is there, you fall with them. So there is a ceiling. At most twenty per cent of the bank's best capital to one customer. We call it tier one.  [LARGE EXPOSURES: ONE counterparty: up to 20% of eligible TIER 1 capital …]

### brbl/A12
N025: A co-operative bank can do it as well, also with approval. It needs core banking, enough capital for its rules, and a net worth of fifty crore. If its licence asks for more than fifty, then that.  [CO-OPERATIVE BANK, transactional: prior approval · core banking, IPv6-ready · minimum CRAR · net worth: ₹50 CRORE or the licence requirement, the HIGH]
N026: In old papers, the bank also had to have a capital ratio of ten per cent, and bad loans under seven per cent. This was the old list. If a question still has only the old figures, you know them.  [Older list: CRAR ≥ 10% · net worth ₹50 crore · gross NPA < 7%, net NPA ≤ 3% · profit last year and in 3 of the last 4]

### brbl/A13
N053: You compare the best capital, tier one, with everything that the bank has lent or promised, its total exposure, without any weighting for risk. This is the leverage ratio. The world rules of Basel ask for three per cent. In India, three and a half per cent is the minimum for a normal bank. For the biggest ones it is four.  [LEVERAGE RATIO = TIER 1 capital ÷ total EXPOSURE · India: 3.5% · D-SIBs: 4% · (world minimum 3%)]
N061: And how much of it? It depends on the best capital, common equity Tier one, or C-E-T one. Up to eight per cent, nothing may be paid. Above eight up to ten per cent, up to twenty per cent of adjusted profit. From there, every two points more of C-E-T one allow ten per cent more. So above ten it's thirty and above twelve it's fort  [CET1: ≤ 8%: 0 · to 10%: 20% · to 12%: 30% · to 14%: 40% · to 16%: 50% · to 17%: 60% · to 18%: 70% · to 19%: 80% · to 20%: 90% · above: 100% (D-SIB: + ]
N063: A bank earns one thousand crore. Its net bad loans are four hundred. So half of them, two hundred, goes away. Eight hundred. Its C-E-T one is thirteen per cent.  [PAT ₹1,000 cr − 50% × ₹400 cr = ₹800 cr · CET1 13% → 40%]
N066: In many old papers you see something different. Nine per cent capital in the last two years and in this year too, and net bad loans under seven per cent. Or nine only this year, if the net bad loans are under five. And at most forty per cent of the profit. This was the rule from two thousand and five. It ended in March twenty tw  [OLD (2005, ended 10 March 2026): CRAR ≥ 9% for 2 preceding years + this year · net NPA < 7% (< 5% if 9% only this year) · payout ≤ 40%]

### brbl/A14
N042: The profit is there. Anasuya already has the next question on her tongue. You know from last time how the dividend is calculated. The adjusted profit, and the slabs of the capital ratio. But not every profit counts.  [Dividend: adjusted PAT × CET1 step, max 75% of PAT]

### brbl/A22
N019: In a village everybody knows everybody, and so a big loan goes quickly to the brother of the president. So there is a wall. To one borrower at most fifteen per cent of the Tier one capital. To a group which belongs together, twenty-five.  [UCB EXPOSURE: ONE borrower: 15% · GROUP: 25% of TIER 1 CAPITAL]
N021: Together two thousand four hundred. That is the Tier one capital. Fifteen per cent of it is three hundred and sixty.
N048: Its Tier one capital is six crore rupees. Baburao, the brother of the president, wants a loan of one crore.  [Tier 1 capital: ₹6 crore · Baburao wants ₹1 crore]

### brbl/A23
N021: Two numbers more. Its capital against its risks must be fifteen per cent. And the leverage ratio, three per cent. That is its own capital against all that it owes others.  [CAPITAL ADEQUACY: 15% · LEVERAGE RATIO: net worth ÷ outside liabilities, at least 3%]

### brbl/A24
N054: Second, the infrastructure finance company. Again seventy-five per cent of its assets, here in things like roads and power. It needs a rating of at least A. And its capital must be fifteen per cent, ten of that in Tier one.  [NBFC-IFC: ≥ 75% infrastructure loans · NOF ₹300 crore · rating at least 'A' · CAPITAL 15%, Tier 1 10%]

### brbl/A25
N006: From the middle layer on, it is counted as in a bank, capital against risk-weighted assets. Fifteen per cent in all. And at least ten of it must be the good capital, Tier one.  [MIDDLE LAYER and above: CAPITAL RATIO 15% · TIER 1 at least 10%]
N007: One question from an old paper. What is the minimum, Tier one and Tier two together? The answer key said twelve. It is fifteen.  [Tier 1 + Tier 2 = 15% (✗ 12%)]
N008: Where does the twelve come from then? From the gold loan companies. Their Tier one alone must be twelve. The total is fifteen for them too.  [GOLD LOAN NBFC: Tier 1 = 12% · total still 15%]
N011: And what counts as risky? A loan for a wedding or a holiday, or a credit card, is counted with one hundred and twenty-five per cent. A good road that already pays back, with only seventy-five or fifty.  [RISK WEIGHTS: consumer loans, credit cards 125% · good infrastructure loans 75% (2% repaid), 50% (5% repaid)]
N017: For the middle floor, twenty-five per cent of Tier one capital. And a whole group of companies that belong together, forty.  [MIDDLE LAYER: one borrower ≤ 25% of TIER 1 · one GROUP ≤ 40% of TIER 1]
N018: Of Tier one, not of the owned fund. The old rule counted differently, with separate pots for loans and for shares. That's gone. Now it is one pot.  [Base = TIER 1 CAPITAL (✗ owned fund) · loans + investments counted TOGETHER]
N019: Tier one is four hundred crore. For one, one hundred crore. For a group, one hundred and sixty.
N061: Five marks from Kunigal, where the horses are bred. Rukmini leads Hutridurga Finance. Assets two thousand crore, no deposits, Tier one capital two hundred and twenty crore. Risk-weighted assets, sixteen hundred crore. Tier two, forty crore.  [Case · Hutridurga Finance, Kunigal · Rukmini · assets ₹2,000 cr, no deposits · Tier 1 ₹220 cr · Tier 2 ₹40 cr · risk-weighted assets ₹1,600 cr]
N063b: Sixteen and a quarter per cent, and Tier one nearly fourteen. It is enough.

### brbl/A25b
N011: And how much to one single company? At most twenty per cent of our Tier one capital. And for a group of them, twenty-five.  [Bank's exposure: ONE NBFC ≤ 20% of TIER 1 · GROUP of NBFCs ≤ 25%]
N012: But Narasimha lends against gold. There it is much less, seven and a half per cent. And notice, it's counted from something else, from all our capital funds, not only from Tier one. If the price of gold falls, everything he has falls with it.  [GOLD LOAN NBFC (gold loans ≥ 50% of its financial assets): ≤ 7.5% of CAPITAL FUNDS]
N062: Twenty per cent of Tier one capital.  [20% of Tier 1]

### ppb/B01
N030: For this fourth one RBI has set a limit. It is measured by the core capital of the bank, that is its own money, the shares and the reserves. The books call it Tier one. To one single borrower a bank may give at most a fifth of that, twenty per cent.  [LARGE EXPOSURES: one counterparty max 20 % of TIER 1 capital]

### ppb/B04b
N004: First, what do we measure with? Not with deposits. They belong to others. We measure with the bank's own strongest money, its core capital. It is called Tier one.  [Measured against TIER 1 CAPITAL (eligible capital base)]
N015: And from ten per cent on we already call it a large exposure, and we watch it closely.  [LARGE EXPOSURE = 10 % or more of Tier 1]
N027: A bank counts every loan with a weight. A loan to the Central Government in rupees weighs nothing, zero per cent. A loan to a shaky company carries a heavy weight.  [RISK WEIGHT · rupee claims on the CENTRAL GOVERNMENT: 0 %]
N032: How much must it be? The world says eight. RBI is stricter and says nine.  [World (Basel): 8 % · India: 9 %]
N033: Of these nine, at least seven must be tier one, and of that seven, five and a half must be the very best capital, equity.  [Tier 1 at least 7 % · of it COMMON EQUITY (CET1) at least 5.5 % · Tier 2 up to 2 %]
N034: And above the nine there must be a cushion for bad days, the capital conservation buffer. Two and a half per cent, all of it equity.  [CAPITAL CONSERVATION BUFFER 2.5 %, all in CET1]
N036: Eleven and a half in all, and eight of equity.  [Total 11.5 % · CET1 8 %]

### ppb/B12b
N024: And of his risks he must cover fifteen per cent with his own capital.  [Capital adequacy: 15 %]

### ppb/B15b
N029: And the promise counts in the limit for one customer. Loans and guarantees together, at most twenty per cent of the bank's best capital, tier one.  [ONE CUSTOMER: fund-based + guarantees ≤ 20 % of TIER 1 capital]

### ppb/B16
N044: One small number more. Another bank may buy the papers that we have promised to pay. How much capital must it keep aside for that? It need not look at Siraj, it looks at us, a bank. So the risk weight is only twenty per cent.  [Bills bought under an LC: exposure on the ISSUING BANK → risk weight 20 %]

### ppb/B22
N028: The floor is one thing. The other thing that RBI looks at is his capital. Mister Joseph has a file with a number on it, fifteen per cent. It is his capital adequacy, the cushion. Against all his assets, counted with their risk, he must hold at least fifteen per cent of his own capital.  [CAPITAL ADEQUACY (CRAR): at least 15 % (middle layer and above)]
N029: You know the sum from the banks. Tier one plus tier two, divided by the risk-weighted assets, times one hundred.  [CRAR = (TIER 1 + TIER 2) ÷ RISK-WEIGHTED ASSETS × 100]
N030: Of these fifteen, ten must be the best kind, tier one.  [Tier 1: at least 10 %]
N031: If a company mostly lends on gold, it needs twelve of the best kind.  [GOLD LOAN company (half or more of its assets): Tier 1 at least 12 %, CRAR 15 %]
N032: And the giants of the upper floor need nine per cent in the purest form, shares and reserves. That is common equity tier one.  [UPPER LAYER: common equity (CET1) at least 9 %]
N033: Here comes the trap in the sum. Tier two may count only as far as tier one goes.  [TIER 2 counts at most up to 100 % of TIER 1]
N038: One word on these risk weights. How much does each loan count? A personal loan one hundred and twenty-five per cent, as in a bank.  [Retail consumer loans: risk weight 125 %]
N056: Fifteen per cent, with twelve in tier one.  [15 % (Tier 1: 12 %)]
N062: As much as there is in tier one.  [100 % of Tier 1]

### ppb/B22b
N013: Now the second fence. A bank may not put all its eggs into one basket. The limit is measured by its own capital. And first by the best part of it, the shareholders' money and the reserves. That is called tier one.  [LARGE EXPOSURES FRAMEWORK: measured on TIER 1 capital]
N017: For a company that mostly gives gold loans, the limit is much lower. Seven and a half per cent. And please notice, here we measure with all the capital of the bank. That is tier one, and also tier two, the second-best part, like long bonds.  [GOLD LOAN NBFC: 7.5 % of the bank's CAPITAL FUNDS (Tier 1 + Tier 2)]

### rbwm/A04c
N075: Here the own money stands above the line. It is the best part of the capital, the share capital and the reserves. It is called Tier one capital.  [Above the line: TIER 1 CAPITAL]
N077: Tier one capital, divided by the total exposure. This is the leverage ratio of the Basel rules, which banks all over the world follow.  [BASEL III LEVERAGE RATIO = TIER 1 CAPITAL ÷ TOTAL EXPOSURE]
N080: For the few banks that are too big to fail, the domestic systemically important banks, four per cent.  [D-SIB (domestic systemically important bank): 4 %]
N097: That is the equity multiplier, ten times. RBI's ratio is Tier one capital by the total exposure.  [Equity multiplier ≠ RBI's leverage ratio]

### rbwm/B08
N034: Most ordinary loans carry a risk weight of a hundred per cent, while a home loan with a lower L-T-V carries only thirty-five per cent.  [HOME LOAN: 35 %]
N038: Thirty-five per cent. So it only counts like three and a half lakh. These are called risk weighted assets.  [RISK WEIGHTED ASSETS = 10 × 35 % = Rs 3.5 lakh]
N041: So the risk weight tells us how much capital the bank needs. But what is this risk? That the man may not pay us back. This is called credit risk, and it can also hit a good loan one day. So on top of the capital, for every good loan, the bank takes a little out of its profit and keeps it aside. This is the provision for standard  [STANDARD ASSET PROVISION: a little for every good loan]

### rbwm/B11
N052: The unpaid bills of all card holders are called card receivables, and RBI sets a risk weight of a hundred and fifty per cent on them, meaning the bank must hold more capital against them.  [CARD RECEIVABLES: RISK WEIGHT 150 %]
N070: They are unsecured, with a risk weight of a hundred and fifty per cent.  [Risk weight 150 %]

### rbwm/D03c
N017: It has two accounts. Tier one is the pension account. The money is locked for old age, and it brings tax benefits.  [TIER I: pension account, restricted withdrawal, tax benefit]

### ieifs/A16
N050: Three things from it are asked. First, banks must hold capital not only for loans, but also against the risk that market prices fall, setting a small risk weight of two and a half per cent even on government bonds.  [1. Capital for MARKET RISK too: 2.5% weight on government securities (from March 2000)]

### ieifs/A21
N024: And the last is a bank that you can never enter with your own money. It is a bank for central banks, the BIS, or Bank for International Settlements, in Basel in Switzerland.  [BIS = BANK FOR INTERNATIONAL SETTLEMENTS: 1930 · BASEL · the bank of CENTRAL BANKS]

### ieifs/C01
N051: The fourth drawer begins with the world crisis of two thousand eight, and brings two big changes. First came stricter safety, with more capital and a joint council of regulators; then came digital payments, with UPI in your hand.  [PHASE 4: after 2008, SAFETY and DIGITAL · Basel III · FSDC · UPI]

### ieifs/C08
N061: For every hundred rupees of risky loans, the world rule asks for eight rupees of capital. India asks for nine.  [CAPITAL (CRAR): world 8% · INDIA 9%]
N062: Then comes a cushion for bad years, two and a half. So eleven and a half in all.  [+ CAPITAL CONSERVATION BUFFER 2.5% = 11.5%]
N063: Of the nine, at least seven must be the strongest kind of capital, which absorbs a loss first. It is called Tier one. And most of it, five and a half, must be ordinary shares and retained profits.  [TIER 1: 7% · of this COMMON EQUITY TIER 1 (CET1): 5.5%]
N066: Now a second rule, and it uses the same Tier one. Never put all eggs in one basket. One borrower may get at most one fifth of it, twenty per cent.  [One borrower: at most 20% of TIER 1 CAPITAL]

### ieifs/D06
N013: Its capital must be at least fifteen per cent of its risk-weighted assets, that is, its holdings adjusted for how risky they are.  [Capital ratio (CRAR): 15%]
N015: A bank wanting to run a primary dealer department needs stricter numbers: a thousand crore in net owned fund and at least a nine per cent capital ratio, plus net bad loans under three per cent and three years of profit.  [BANK: net owned fund Rs 1,000 CRORE · CRAR 9% · net NPA under 3% · profit for 3 YEARS]

### ieifs/D14
N039: The net overnight open position limit, or NOOP, may be at most a quarter of the bank's total capital, that is, core tier one and supplementary tier two capital together.  [NET OVERNIGHT OPEN POSITION LIMIT: at most 25% of TOTAL CAPITAL (Tier 1 + Tier 2)]

### ieifs/D36
N042: And then there are two drawers. Tier one is the real pension account. It is a must, and it stays shut till sixty.  [TIER 1: compulsory · for old age · closed until 60]
N044: Tier two is voluntary. She can take money out any day. But she needs tier one first, and there is no tax benefit.  [TIER 2: VOLUNTARY · out any day · needs Tier 1 · no tax benefit]
N045: And an Indian abroad gets only tier one.  [NRI: only TIER 1]
N047: Tier two.  [TIER 2]
N049: Tier one.  [TIER 1]
N084: Yes, tier one.  [YES: TIER 1]
N088: Tier one is a must and shut till sixty. Tier two is voluntary and open.  [TIER 1: must, shut ↔ TIER 2: voluntary, open]

### afm/B17
N002: In Basel sits a committee of bank supervisors from many countries. What it wants from us can be said in one sentence. Do not only be strong, show it.  [BASEL: be strong AND show it]
N007: DF one says who belongs to the group. DF two shows whether the capital is enough. DF three tells about credit risk.  [DF-1 SCOPE of application · DF-2 CAPITAL ADEQUACY · DF-3 CREDIT RISK]
N011: Where is this rule written today? For years it was a circular from twenty thirteen. Since November twenty twenty-five it is part of the directions on capital adequacy.  [today: CAPITAL ADEQUACY DIRECTIONS, 28 November 2025, Annex III (old: circular of 2013)]
