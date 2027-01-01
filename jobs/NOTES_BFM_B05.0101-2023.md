# Write the notes of one class: CAIIB Bank Financial Management · class B05: CET1, AT1, Tier 2, CCB, D-SIB Buffers and Leverage Ratio with Sums · 2027-01-01 20:23 IST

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
"id": "B05", "video" and "rule" exactly as: {"video": "hFq_S6YEoW0", "rule": "Rules as at 31 December 2026"}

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
[0] Two Indian banks have the exact same twelve per cent capital ratio and healthy profits, yet RBI lets only one of them pay out freely to its shareholders. By the middle of this class, you'll calculate why.
[14] Last class ended on this: Basel One's Tier One mixed equity, preference shares and disclosed reserves. Which single piece does Basel Three value most?
[29] Common equity: paid-up equity shares and the reserves kept back from profits. It comes first because it absorbs losses immediately on any ordinary day, and the bank never has to repay it.
[42] Now look at our two twelve-per-cent banks. Bank One holds ten per cent in common equity. Bank Two holds only seven and a half per cent in common equity, filling the remaining four and a half per cent with preference shares and bonds, enough to fill their own share of the minimum.
[60] Both earn good profits. Which one will RBI let pay out less, and how much less? Keep your guess; you'll work it out yourself in chapter two.
## Chapter 1 · What counts as capital
[75] Think of regulatory capital as a three-layer stack of bricks. At the bottom sits the strongest layer: Common Equity Tier One, CET one for short.
[85] Inside CET one go two familiar buckets: first, paid-up equity shares and share premium; second, disclosed reserves, including statutory reserves, capital reserves from selling assets, other free reserves, last year's profit and loss balance, and the AFS reserve on available-for-sale bonds, where a negative balance comes off.
[107] Current-year profit can also count every quarter if the quarterly accounts are audited or under limited review, after setting aside a pro-rata share for expected dividends.
[118] The next layer up is Additional Tier One, AT one, made of perpetual instruments with no maturity date: perpetual non-cumulative preference shares, PNCPS, and perpetual debt instruments, PDI.
[132] Non-cumulative is the crucial word: if the bank skips a coupon or dividend, it is gone forever and does not pile up. The bank can call these instruments back only after at least five years, and only with RBI's prior approval.
[147] AT one bonds carry a pre-specified trigger, like a tripwire. If common equity falls to six point one two five per cent of risk-weighted assets, these bonds are written down or turned into shares, so their holders take the loss while the bank is still open.
[164] CET one and AT one together form Tier One. On top sits Tier Two, with two main pieces: general provisions kept as an unallocated cushion for standard assets, capped at one point two five per cent of credit risk-weighted assets, and subordinated bonds with at least five years' original maturity.
[185] Watch one classic slip: a specific provision against a loan that has already turned bad, a non-performing asset or NPA, is not capital. It is already spoken for; only the general cushion counts.
[199] And one more thing eats capital. When RBI inspects the bank and finds that provisions on bad loans were too low, the missing amount must be booked. It eats the profit, and so it eats the capital, and the ratio falls.
[214] These layers sit in that order for one clear reason: Tier One is going-concern capital that absorbs losses while the bank keeps operating, while Tier Two is gone-concern capital that absorbs losses only in liquidation. Which layer do depositors want more of?
[235] Going-concern capital, of course. A bank that has to be wound up before its cushion works has already failed them.
[242] Tier Two subordinated bonds follow a simple five-year countdown: once a bond enters its last five years, it loses twenty per cent of its capital value every year. So four to five years left knocks off twenty per cent, three to four knocks off forty, two to three sixty, one to two eighty, and under one year nothing counts.
[264] Try one quickly: a Tier Two bond of five hundred crore rupees has two and a half years left to maturity. How much counts as capital?
[281] Two hundred crore. Two and a half years sits in the two-to-three-year band, so sixty per cent is knocked off and forty per cent of five hundred crore counts.
[291] Next come deductions, items that look like capital on paper but cannot absorb real losses: goodwill and other intangibles, current and brought-forward losses, deferred tax assets arising from past losses, and any investments in the bank's own shares. All of these are deducted straight from common equity.
[310] Two smaller ones to know. If two banks buy each other's capital, no new money has come in, so that cross holding is deducted. And tax assets that come only from timing differences are allowed, but only up to ten per cent of common equity.
[325] Revaluation reserves on bank premises are another favourite question: upward gains on a building can count, but after a fifty-five per cent discount, so forty-five per cent counts, provided two independent valuers assess the property at least once every three years. The bank may place the qualifying portion in common equity or Tier Two.
[346] One close cousin: a bank with branches abroad keeps a Foreign Currency Translation Reserve, FCTR, for exchange-rate differences in their accounts. It counts as common equity after a twenty-five per cent discount, so seventy-five per cent counts.
[363] That fifty-five per cent discount came up in December twenty twenty-six. Watch the wording closely: a fifty-five per cent discount means forty-five per cent counts.
[374] And one leftover from nineteen ninety-six: Tier Three short-term bonds for market risk no longer exist. Basel Three eliminated Tier Three completely.
[385] Tier One is going-concern capital while the bank runs; Tier Two is gone-concern capital in liquidation. Goodwill and losses come out of common equity, and property revaluation counts at forty-five per cent.
[399] Two old textbook words, so they don't surprise you. Undisclosed reserves were a Tier Two item in the first Basel rules; under today's RBI rules you do not count them. And risk-weighted assets divided by total assets is called risk-weight density: it tells you how risky the average rupee of the bank is.
## Chapter 2 · The minimums and the conservation buffer
[419] Now let's put RBI's exact percentages on those three layers, all measured against risk-weighted assets.
[429] Minimum CET one is five point five per cent. Minimum Tier One is seven per cent. Minimum total capital, CRAR, is nine per cent.
[439] Subtract those minimums and the caps fall right out: seven minus five point five means AT one can fill at most one point five per cent of the minimum, and nine minus seven means Tier Two can fill at most two per cent.
[453] Put rupees on it. Say risk-weighted assets are forty thousand crore. One and a half per cent of that is six hundred crore, the most AT one can fill. Two per cent is eight hundred crore, the most Tier Two can fill.
[467] Papers also ask it backwards. Tier One is three thousand six hundred crore and the Tier One ratio is nine per cent. So what were the risk-weighted assets? Three thousand six hundred, divided by nine, times one hundred: forty thousand crore.
[483] Extra common equity can always step up to fill Tier One or total capital gaps, and extra AT one can fill a Tier Two gap, but nothing lower can ever stand in for common equity.
[495] Two older Basel One and Two limits still appear in some textbooks: Tier Two up to one hundred per cent of Tier One, and perpetual debt up to fifteen per cent of Tier One. Neither exists in today's RBI rules, where the caps are one point five and two per cent of risk-weighted assets; pick a hundred or fifteen only if an exam question names the old rule and offers only the old figure.
[520] Now add the first buffer: the capital conservation buffer, CCB, equal to two point five per cent of risk-weighted assets, held entirely in common equity. Does it sit inside the nine per cent minimum, or on top of it?
[538] On top. The nine per cent is the floor and the buffer sits above it. Add two point five to each step: CET one plus buffer is eight per cent, Tier One plus buffer is nine point five per cent, and total capital plus buffer is eleven point five per cent.
[556] So when the paper shows a table of banks, test each line by itself. A bank can clear nine per cent in total and still fail Tier One at seven, or miss the eleven point five with the buffer.
[569] Basel's global minimums are one percentage point lower at every step: four point five, six, and eight, plus the same two point five buffer, giving ten point five per cent in all. India keeps its bar one full point higher.
[583] July twenty twenty-four and June twenty twenty-six both asked for that eight per cent, common equity plus buffer.
[591] It is called a buffer rather than a minimum because a bank is allowed to dip into it during genuine stress. What it cannot do while the buffer is thin is keep distributing profits freely.
[602] So RBI puts a conservation tap on all distributions: dividends, share buybacks, discretionary staff bonuses, and AT one coupons. The deeper common equity falls inside the buffer, the larger the share of earnings the bank must retain.
[618] You can build the five bands yourself. Start at five point five and step up by zero point six two five each time, to six point one two five, six point seven five, seven point three seven five, and eight. Retention starts at one hundred per cent and drops twenty points a band, eighty, sixty, forty, and then zero above eight.
[639] Now solve our opening puzzle. Bank Two has common equity of seven and a half per cent. Which band is it in, and what share of earnings must it keep back?
[656] Seven point five sits between seven point three seven five and eight, so it must retain forty per cent, capping all payouts together at sixty per cent of earnings. Bank One, at ten per cent common equity, has no buffer cap. Same twelve per cent total ratio, very different freedom, and dividends themselves face an even tighter rule that we'll see shortly.
[680] Watch one subtle RBI example: a bank holds nine per cent common equity, with zero AT one and zero Tier Two. Is its conservation buffer full?
[696] Empty. Common equity must first fill the one point five per cent AT one slot and the two per cent Tier Two slot inside the nine per cent floor, leaving zero for the buffer and forcing one hundred per cent retention.
[710] Three quick rules on using the buffer: draw it down only under genuine stress rather than to chase market share; put a plan to rebuild it into the bank's ICAAP, its own capital assessment from our Pillar Two class; and when the standalone bank ratio and the consolidated group ratio differ, follow the lower one for payout limits.
[733] Past papers take this one step further and let two or three years pass. The bank's loans grow, a little profit is added every year, and you must say if common equity still reaches eight per cent. It is only slow work, so let's do one together.
[749] Risk-weighted assets are eighty thousand crore, and they grow by twenty-five per cent every year. Common equity is seven thousand crore. Each year the bank keeps profits equal to one per cent of that year's closing risk-weighted assets. We want the position after two years.
[766] Year one. Eighty thousand times one point two five is one lakh. One per cent of that is one thousand, so common equity becomes eight thousand.
[776] Your turn for year two. Grow the assets first, then add the profit. What is common equity now, and is it eight per cent?
[797] One lakh times one point two five is one lakh twenty-five thousand. One per cent is one thousand two hundred and fifty, so common equity is nine thousand two hundred and fifty. Eight per cent of one lakh twenty-five thousand is ten thousand.
[812] So the bank is short by seven hundred and fifty crore. It earned a profit in both years, and still it fell behind, because its loans grew faster than its capital.
[822] Two slips to avoid. Do not add twenty-five and twenty-five and call it fifty per cent; growth sits on growth. And read the profit rate slowly: a recalled question had zero point zero one per cent, and that is one rupee in every ten thousand, not one in a hundred.
[842] Hold those minimums together: India's floor is five point five, seven, and nine, plus two point five of conservation buffer in common equity on top, taking the totals to eight, nine and a half, and eleven point five.
## Chapter 3 · Buffers that switch on, and the biggest banks
[858] Now meet the conservation buffer's cousin: the countercyclical capital buffer, which moves against the credit cycle, building up during a lending boom and releasing during a downturn.
[872] Regulators use it for two jobs: slowing down excessive credit growth during a boom, and releasing capital in a slump so banks keep lending to the real economy.
[883] It ranges from zero to two point five per cent of risk-weighted assets, held entirely in common equity.
[889] RBI's main trigger is the credit-to-GDP gap, meaning how far total bank credit as a share of gross domestic product has climbed above its long-term trend, read alongside gross NPA growth.
[903] The buffer activates once that gap crosses three percentage points and reaches the full two point five per cent at fifteen percentage points. Banks normally receive four quarters' advance notice, often in the year's first bi-monthly monetary policy statement.
[918] Today India's countercyclical buffer stands at zero: the framework is in place, and in its May twenty twenty-six review RBI confirmed there is no need to activate it.
[929] Now the biggest banks. Some banks are so large and so tied to everyone else that their fall would shake the whole system. Too big to fail, people say. Basel's answer: make them hold more common equity.
[944] There are two labels to separate: a G-SIB is a global systemically important bank named globally, while a D-SIB is a domestic systemically important bank named by the home regulator, RBI in India.
[957] RBI scores banks each year on four factors: size, interconnectedness, substitutability, meaning how hard it is to replace their services, and complexity. The framework began in twenty fourteen.
[971] The extra common equity surcharge runs in five buckets of zero point two zero per cent each, from bucket one at zero point two zero up to bucket five at one per cent, with bucket five kept empty as a deterrent against growing even more systemic.
[986] Can you name India's three D-SIBs and their current buckets?
[996] State Bank of India in bucket four at zero point eight zero per cent, HDFC Bank in bucket two at zero point four zero per cent, and ICICI Bank in bucket one at zero point two zero per cent, confirmed in RBI's November twenty twenty-six list.
[1014] Watch older study notes that list SBI at zero point six zero and HDFC Bank at zero point two zero: those applied only until March twenty twenty-five, before the move to buckets four and two took effect on the first of April, twenty twenty-five.
[1031] The D-SIB surcharge sits on top of the conservation buffer, in common equity, so just add it to eight per cent. State Bank of India, HDFC Bank, ICICI Bank: how much common equity does each one need to clear all its buffers?
[1059] State Bank of India needs eight point eight per cent, HDFC Bank eight point four, and ICICI Bank eight point two.
[1068] Now for a foreign global bank working in India: if it runs as branches here, it carries its home global surcharge in proportion to its Indian risk-weighted assets, or the higher figure if RBI also names it a D-SIB. If it incorporates here as a wholly owned subsidiary, RBI treats it like a domestic Indian bank with no global surcharge.
[1091] Both D-SIB names and buckets came up in December twenty twenty-three and December twenty twenty-six. So remember: countercyclical buffer runs from zero to two point five in common equity and sits at zero today; D-SIBs hold extra common equity, State Bank zero point eight, HDFC Bank zero point four, ICICI Bank zero point two.
## Chapter 4 · The leverage ruler, and what changed in twenty twenty-six
[1116] Now step back from risk weights altogether. Every ratio so far divides by risk-weighted assets, which leaves one big danger if those weights underestimate risk.
[1130] Before the crisis of two thousand eight, some banks looked well capitalised on risk weights, yet had piled up huge assets on little capital. So Basel Three added a second ruler, with no weights at all. The leverage ratio.
[1145] Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commitments.
[1167] No risk weights, no netting a loan against a deposit, no collateral taken off. That's the point. It's a simple backstop behind the risk-based ratios.
[1177] India's minimums are four per cent for D-SIBs and three and a half per cent for all other banks. Banks disclose it at each quarter end, yet must comply every single day.
[1189] Try it forward first: a bank has Tier One of six thousand three hundred crore and an exposure measure of one lakh fifty thousand crore. What is its leverage ratio?
[1210] Six thousand three hundred divided by one lakh fifty thousand is zero point zero four two, or four point two per cent, comfortably above both minimums.
[1220] Now work it backward, the shape exams favour: a non-D-SIB bank has Tier One of four thousand two hundred crore. What is the maximum exposure it can carry at three and a half per cent? Pause or follow along.
[1242] Divide Tier One by zero point zero three five: four thousand two hundred divided by three point five gives one thousand two hundred, times one hundred gives one lakh twenty thousand crore.
[1254] If that same bank were a D-SIB at four per cent, its cap would be tighter: four thousand two hundred divided by four, times one hundred, gives one lakh five thousand crore.
[1266] Of everything in this class, the leverage ratio minimums are asked most: June twenty twenty-three, December twenty twenty-three, December twenty twenty-four and June twenty twenty-six, often working backward from Tier One to maximum exposure.
[1281] From April twenty twenty-seven, RBI brings in Basel's twenty seventeen gross exposure measure and an extra leverage buffer for foreign G-SIB branches, while the minimums stay at four per cent for D-SIBs and three and a half per cent for every other bank. Keep that second ruler sharp: Tier One over total unweighted exposure.
[1302] Before our case study, note four twenty twenty-six RBI changes that can show up on the paper. First, quarterly profits: the old rule checking whether quarterly bad-loan provisions deviated more than twenty-five per cent from their four-quarter average was removed on the eighth of May, twenty twenty-six.
[1320] Second, the investment fluctuation reserve, IFR, a reserve banks once built from bond profits against falling bond prices, was discontinued from the eighteenth of May, twenty twenty-six, with its balance shifted into ordinary reserves. Any option claiming IFR still counts in Tier Two is outdated.
[1341] Third, from the first of April, twenty twenty-seven, general provisions in Tier Two become provisions for expected future losses on loans that are still performing, called Stage One and Stage Two expected credit loss provisions, keeping the same one point two five per cent cap on credit risk-weighted assets.
[1360] Fourth, new dividend rules apply from financial year twenty twenty-six to twenty-seven: dividend eligibility depends on common equity in bands from eight per cent up to twenty, plus zed for the bank's D-SIB surcharge, zero for non-D-SIBs. At eight per cent plus zed or below, no dividend is allowed at all.
[1382] Above eight per cent plus zed, banks may pay a rising share of adjusted profit after deducting half of net NPAs, capped at seventy-five per cent of profit.
[1393] Keep the two payout tables separate: the conservation buffer table runs from five point five to eight per cent and caps all distributions together; the dividend table starts right where it ends, allowing zero dividend at eight per cent plus zed or below.
[1409] With those four updates clear, let's put the entire capital stack and leverage ratio to work in one realistic case.
## A branch case
[1417] Meet Harbour Bank, not a D-SIB, with risk-weighted assets of fifty thousand crore. Its capital layers are easy to hold: common equity three thousand five hundred crore, AT one seven hundred and fifty crore, and Tier Two one thousand crore.
[1434] Step one: calculate Harbour Bank's CET one, Tier One, and total capital ratios. Pause if you have a calculator, or follow along.
[1458] Three thousand five hundred divided by fifty thousand is seven per cent for CET one. Add seven hundred and fifty of AT one to get four thousand two hundred and fifty, giving eight point five per cent for Tier One. Add one thousand of Tier Two to get five thousand two hundred and fifty, giving ten point five per cent for total capital.
[1479] Step two: Harbour Bank wants to pay a dividend and staff bonuses. At seven per cent common equity, what share of earnings must it conserve under the buffer, can it pay any dividend under the twenty twenty-six rules, and how much more common equity would fill the buffer?
[1503] AT one is one point five per cent and Tier Two is two per cent, so common equity fills no gaps. At seven per cent CET one, between six point seven five and seven point three seven five, it must retain sixty per cent, capping all distributions at forty per cent. For the dividend itself, since seven is at or below eight per cent, the twenty twenty-six rules allow zero dividend. To reach eight per cent and clear the buffer, it needs one per cent more of fifty thousand crore, which is five hundred crore.
[1538] Step three: now bring in its unweighted exposure measure of one lakh fifteen thousand crore. With Tier One of four thousand two hundred and fifty crore, does Harbour Bank pass the leverage ratio today, and would it pass as a D-SIB?
[1562] Four thousand two hundred and fifty divided by one lakh fifteen thousand is about three point seven zero per cent. That passes the three and a half per cent non-D-SIB minimum, though it would fail the four per cent D-SIB bar.
[1577] Watch the two slips in that case: using total capital instead of Tier One for the leverage ratio, and assuming a ten point five per cent total ratio permits a dividend when common equity still sits inside the buffer.
## Past-exam round
[1590] Now ten short exam-style questions on the capital stack. Question one: a bank revalues its premises and creates a reserve of six hundred crore. How much counts as capital?
[1607] Two hundred and seventy crore, because forty-five per cent of six hundred counts after the fifty-five per cent discount. Next, question two, spot the one false statement. First: minimum CET one is five point five per cent. Second: the conservation buffer is two point five per cent. Third: minimum Tier One is nine per cent. Which statement is false?
[1637] The third statement, because minimum Tier One is seven per cent. Next, question three: what is India's minimum total capital including the conservation buffer, and what is Basel's global figure?
[1655] Eleven point five per cent in India, and ten point five per cent under Basel. Next, question four: which of these is not a D-SIB: State Bank of India, Axis Bank, HDFC Bank, or ICICI Bank?
[1673] Axis Bank. Next, question five: a bank's leverage ratio is five per cent and its Tier One is nine thousand crore. What is its exposure measure? Pause or follow along.
[1693] One lakh eighty thousand crore: nine thousand divided by five is one thousand eight hundred, times one hundred. Next, question six: what is the primary indicator RBI uses for the countercyclical capital buffer?
[1711] The credit-to-GDP gap, read alongside gross NPA growth. Next, question seven: a Tier Two bond of two hundred crore has one and a half years remaining. How much counts as capital?
[1735] Forty crore, because the one-to-two-year band knocks off eighty per cent, leaving twenty per cent of two hundred. Question eight: in the twenty twenty-six dividend rules, what does the letter zed stand for?
[1751] The bank's D-SIB surcharge, zero if it is not a D-SIB. Question nine, to type without options. Corporate loans of six hundred crore at one hundred per cent, housing loans of six hundred crore at fifty per cent, and common equity of forty-two crore. How much is missing against the five point five per cent minimum?
[1793] Seven and a half crore. The risk-weighted assets are six hundred plus three hundred, nine hundred. Five point five per cent of nine hundred is forty-nine and a half, and the bank has forty-two. Last, question ten: Tier One is two thousand eight hundred crore and the Tier One ratio is eight per cent. Find the risk-weighted assets, and the most AT one can fill inside the minimum.
[1837] Two thousand eight hundred, divided by eight, times one hundred: thirty-five thousand crore. One and a half per cent of that is five hundred and twenty-five crore. If most of these came easily, the capital stack is solid; if leverage or payout bands slowed you down, replay those two sections.
## Building it back
[1856] Now put the whole stack back up without me. The layers, bottom to top, and what comes out?
[1866] At the base sits going-concern Tier One, led by common equity and backed by AT one, with gone-concern Tier Two on top; goodwill and losses come straight out of common equity, while qualifying property revaluation counts at forty-five per cent. The minimums and the buffer?
[1888] India sets its floor at five point five, seven, and nine, with two point five per cent of conservation buffer in common equity on top, taking the bars to eight, nine and a half, and eleven point five, and payouts tighten whenever common equity is at or below eight. The switch-on buffer and the big banks?
[1912] The countercyclical buffer, zero to two point five per cent in common equity and zero today, plus the D-SIB surcharges of zero point eight for State Bank, zero point four for HDFC Bank, and zero point two for ICICI Bank. And the second ruler?
[1932] Beside the whole stack stands the unweighted leverage ratio, Tier One over total exposure: four per cent for D-SIBs and three and a half for every other bank.
## Close
[1942] So now you have every layer of capital and what comes out of it, India's minimums and buffers, the payout limits, the D-SIB surcharges, and the leverage ratio both ways.
[1954] One quick calculation to carry into next class: a loan of one hundred crore requires eleven and a half per cent capital on its risk-weighted amount. Work out how much capital it needs at a one hundred per cent risk weight, and how much at a fifty per cent risk weight.
[1971] Coming up: where those risk weights come from, loan by loan, and the items that never sit on the balance sheet at all.
[1979] That wraps up the capital stack and the leverage ratio. Take a break, and next class we'll see how loans themselves get risk weights.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
