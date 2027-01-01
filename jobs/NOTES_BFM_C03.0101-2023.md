# Write the notes of one class: CAIIB Bank Financial Management · class C03: Treasury Bills, CMBs and Auctions, with Yield and Price Sums · 2027-01-01 20:23 IST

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
"id": "C03", "video" and "rule" exactly as: {"video": "_d2fJqTKv4U", "rule": "Rules as at 31 December 2026"}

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
[0] A ninety-one-day Treasury Bill is allotted at ninety-eight rupees seventy-five paise, say, so you earn one rupee twenty-five paise in ninety-one days.
[10] Two colleagues pull out calculators to annualise that return. One divides by face value one hundred. The other divides by the purchase price, ninety-eight point seven five. Which divisor gives the true yield?
[27] Hold your side of that debate. First, last class's interest gap on one hundred crore rupees for one night: at SDF, five point seven five percent, the bank earns one lakh fifty-seven thousand five hundred thirty-four rupees.
[42] At MSF, six point two five percent, it pays one lakh seventy-one thousand two hundred thirty-three rupees.
[49] That is a thirteen thousand six hundred ninety-nine rupee daily gap. Tonight's discount bills give a treasury another place to park cash and earn.
[58] Treasury Bill sums came up in July twenty twenty-four and June twenty twenty-six, and Cash Management Bills appeared across four cycles through June twenty twenty-six.
[68] By the close, you will read any government auction notice and price a T-Bill, a CMB, a CP or a CD on your calculator.
## Opening
[76] The bills first, then the ninety-eight seventy-five debate with exact numbers.
## Chapter 1 · Discount instruments and tenors: T-Bills and CMBs
[81] Every bill we price today, Treasury Bills, Cash Management Bills, Commercial Paper, and Certificates of Deposit, is usually issued at a discount and redeemed at face value.
[92] Treasury Bills are short-term debt issued only by the Central Government. State Governments never issue T-Bills.
[99] RBI's Internal Debt Management Department manages them under Sections twenty and twenty-one of the RBI Act and the Government Securities Act, twenty oh six.
[108] Since March twenty twenty-five, one consolidated General Notification covers dated Government securities, T-Bills, and Cash Management Bills together.
[117] Which three standard T-Bill tenors does RBI auction to the public every week?
[127] Ninety-one-day, one-hundred-eighty-two-day, and three-hundred-sixty-four-day. Auctions usually run every Wednesday on e-Kuber, RBI's core banking auction platform, with T plus one settlement directly in RBI books.
[141] RBI notifies each quarter's T-Bill calendar in the last week of the previous quarter.
[146] What about fourteen-day Intermediate T-Bills?
[151] They are non-marketable, reserved strictly for State Governments and Union Territories to park surplus cash.
[158] Older textbooks still print twenty-five thousand rupees as the minimum T-Bill bid. That figure is out of date.
[164] Today, the minimum bid and multiple is ten thousand rupees, for both competitive and non-competitive bids.
[172] Next come Cash Management Bills, or CMBs, announced in August twenty oh nine and first issued in May twenty ten.
[180] The Government of India issues CMBs for temporary cash flow mismatches, with non-standard maturities under ninety-one days.
[188] And the smallest amount? Ten thousand rupees, and then in multiples of ten thousand, the same as for a T-Bill.
[195] Like T-Bills, CMBs are discounted, settle on T plus one, qualify for repo, and count as SLR, Statutory Liquidity Ratio, securities under Section twenty-four of the Banking Regulation Act.
[208] Watch one trap the examiner keeps planting: CMBs count for SLR, never for CRR. Cash Reserve Ratio is held only as cash with RBI, so any option calling CMBs eligible for CRR is wrong.
[224] Exam favourite exception: can a retail investor place a non-competitive bid for a Cash Management Bill?
[235] No. The Non-Competitive Bidding Scheme is not extended to CMBs, so there is no non-competitive window at all.
[243] Quick check on the bills. First: which three T-Bill tenors are auctioned weekly?
[253] Ninety-one, one-hundred-eighty-two, and three-hundred-sixty-four days, because fourteen-day bills are non-marketable. Second: what is the minimum T-Bill bid today?
[267] Ten thousand rupees, not twenty-five thousand. Third: are Cash Management Bills eligible for SLR?
[278] Yes, under Section twenty-four of the Banking Regulation Act.
[282] Put the two bills side by side. T-Bills run ninety-one, one-eighty-two, and three-sixty-four days from ten thousand rupees. CMBs run under ninety-one days, count for SLR, and have no non-competitive window.
## Chapter 2 · The auction: competitive, non-competitive, and pricing methods
[296] Now let us open the auction board for T-Bills and dated G-secs. Quick bridge first: do CMBs have a non-competitive window?
[308] No, competitive only. Now look at the two lanes on RBI's e-Kuber auction board.
[315] Competitive bidders, meaning banks, Primary Dealers who underwrite government debt, mutual funds, and insurers, quote exact prices or yields and may submit multiple bids.
[326] Non-competitive retail investors without a Subsidiary General Ledger, or SGL, RBI's electronic gilt ledger, bid for amount only, through an aggregator or RBI Retail Direct.
[338] Retail Direct also provides a mobile app with UPI payment.
[342] What share of the notified amount is reserved for retail non-competitive bidders in G-secs and T-Bills?
[352] Up to five percent within the notified amount. For dated G-secs, a single retail bid is capped at two crore rupees.
[360] Two exceptions. State Governments, eligible Provident Funds, and designated foreign central banks bid in T-Bill non-competitive bidding outside the notified amount, with no cap.
[372] And when a State Government sells its own bonds, the State Development Loans? The auction is usually on a Tuesday, and the small investors get more room. Ten percent of the issue is kept for them, and one bid may take at most one percent of the issue.
[387] So: ten percent reserved for retail. Is that a bond of the Centre, or of a State?
[396] Of a State. The Centre keeps five.
[399] And Regional Rural Banks and Co-operative Banks use non-competitive bidding only in dated G-secs, never in T-Bills.
[407] Does a non-competitive bidder pay the cut-off price?
[414] No, though that is the usual guess. They are always allotted at the weighted average price or yield of successful competitive bids.
[423] Now separate two auction pairs that papers love to mix up. First: yield-based versus price-based.
[430] A yield-based auction issues a brand-new dated G-sec, where the cut-off yield becomes the bond's coupon rate.
[437] A price-based auction re-issues an existing G-sec whose coupon is already fixed, and auctions all T-Bills. New Floating Rate Bonds, or FRBs, are spread-based, where bidders quote the margin over a benchmark.
[452] Second pair: Uniform Price versus Multiple Price. In Uniform Price, every winning bidder pays the same cut-off price.
[460] In Multiple Price, each winner pays the exact price they bid: bid higher, pay more. Overbidding costs real money.
[468] Older classes still teach the July twenty twenty-one split where benchmark G-secs used Uniform Price.
[474] From the first of April twenty twenty-four, RBI reversed that. All Government of India market borrowing securities, both dated G-secs and T-Bills, use Multiple Price.
[489] Quick auction sum on the board. Cut-off on a ninety-one-day T-Bill is ninety-eight point four zero.
[495] Bank A bids ninety-eight point five zero and Bank B bids ninety-eight point four zero for ten crore rupees each. What does each pay under Multiple Price?
[510] Bank A pays nine point eight five crore rupees, while Bank B pays nine point eight four crore rupees, one lakh less.
[518] Under Uniform Price, both would pay nine point eight four crore. That one lakh rupee gap is why overbidding hurts in Multiple Price.
[527] Primary auctions settle T plus one directly in RBI books; CCIL, the Clearing Corporation of India, clears secondary trades on Delivery versus Payment Three, DvP-three, where both bonds and cash net out simultaneously.
[544] Quick check on auctions. First: what price do non-competitive bidders pay?
[553] The weighted average price or yield of successful competitive bids. Second: is a re-issued G-sec auctioned on a yield basis or a price basis?
[568] Price-based, because its coupon is already fixed. Third: which method applies to ten-year G-secs today?
[579] Multiple Price, because RBI moved all Government of India borrowing to Multiple Price from the first of April twenty twenty-four.
[586] Every Government of India auction today is Multiple Price, and retail non-competitive bidders get up to five percent at weighted average.
## Chapter 3 · Yield from price and price from yield: the sums
[595] Now the arithmetic. Quick bridge: are T-Bills auctioned on a yield basis or a price basis?
[605] Price-based, using Multiple Price. Now back to our opening ninety-one-day T-Bill at ninety-eight rupees seventy-five paise.
[613] Indian money-market bills use Actual over three hundred sixty-five, always three hundred sixty-five days in the denominator, never three hundred sixty.
[622] Discount is rear-ended, meaning you earn return on the cash you actually paid, so you divide by purchase price P, never by one hundred.
[631] So the second colleague was right. Dividing by one hundred understates yield because you invested ninety-eight point seven five, not one hundred.
[640] Sum one, worked in full. Key one hundred minus ninety-eight point seven five, equals one point two five.
[647] Divide by ninety-eight point seven five: zero point zero one two six five eight.
[653] Times three hundred sixty-five, divided by ninety-one, times one hundred: five point zero seven seven two percent.
[660] Watch the two traps: dividing by one hundred gives five point zero one three seven percent, and using three hundred sixty days gives five point zero zero seven seven percent. Both are wrong.
[674] Since June twenty twenty-three, some of these sums come without options, so you type the answer directly. Divide by one hundred instead of price, and nothing on the screen saves you.
[685] Now flip it to find price from yield: take yield times days, divide by thirty-six thousand five hundred, add one, and divide one hundred by that whole total.
[696] Sum two, press alongside me. Target yield is six point five zero percent on a one-hundred-eighty-two-day T-Bill.
[709] Key six point five zero times one hundred eighty-two, divided by thirty-six thousand five hundred: zero point zero three two four one one. Add one to get one point zero three two four one one.
[722] Now one hundred divided by one point zero three two four one one: ninety-six point eight six zero seven rupees.
[730] Subtracting the discount straight from one hundred gives ninety-six point seven five eight nine rupees, which is front-ended and wrong.
[738] Sum three, your turn. A forty-two-day Cash Management Bill is issued at ninety-nine rupees thirty paise. Compute its annualised yield.
[760] Check your screen: zero point seven zero divided by ninety-nine point three zero, times three hundred sixty-five, divided by forty-two, times one hundred.
[770] Six point one two six two percent. If you got six point zero eight three three percent, you divided by one hundred instead of ninety-nine point three zero.
[780] Two quick checks without a calculator. First: if a T-Bill's price rises, does its yield rise or fall?
[791] Yield falls, because the discount shrinks on a larger base. Second: in a leap year, what day-count denominator do we still use?
[804] Three hundred sixty-five, because Actual over three hundred sixty-five fixes the year.
[810] For the sums, then: price up means yield down, always divide by purchase price, and always use three hundred sixty-five days.
## Chapter 4 · Commercial Paper and Certificate of Deposit sums and traps
[819] Last piece: Commercial Paper and Certificates of Deposit. Quick check: what day-count basis do money-market discount bills follow?
[831] Actual over three hundred sixty-five. Under the twenty twenty-six Handbook of FIMMDA, the market body for fixed income and money markets, Commercial Paper and Certificates of Deposit use the exact same rear-ended formulas, rounded to four decimals.
[847] Before our Commercial Paper sum, clear four twenty twenty-four to twenty twenty-six traps from older notes.
[854] Both Commercial Paper, CP, and Certificates of Deposit, CD, are demat only, in multiples of five lakh rupees. The old one-lakh CD minimum ended in twenty twenty-one.
[867] And a CD is a negotiable paper. The holder can sell it to someone else before it matures, which you can't do with a fixed deposit. Banks usually pay a little more on it, because they want big money quickly.
[880] CP runs seven days to one year, needs a Scheduled Commercial Bank as Issuing and Paying Agent, or IPA, and carries a minimum rating of A-three.
[891] A five-mark Commercial Paper case came up in June twenty twenty-six, blending these features with a yield calculation.
[898] Two twenty twenty-four CP changes: mandatory dual rating above one thousand crore rupees ended, and buyback is now allowed after seven days, not thirty.
[910] Commercial banks, Regional Rural Banks, and Small Finance Banks issue CDs for seven days to one year, and may buy them back after seven days.
[919] And no bank may lend against a CD unless RBI specifically permits it.
[924] All India Financial Institutions, AIFIs, issue CDs for one to three years, and under November twenty twenty-five Directions cannot buy back their own CDs.
[938] Sum four, worked together. A company issues a ninety-day CP of fifty lakh rupees face value at seven point three zero percent.
[948] Key seven point three zero times ninety, divided by thirty-six thousand five hundred: zero point zero one eight exact. Add one to get one point zero one eight.
[960] Divide one hundred by one point zero one eight: price per hundred is ninety-eight point two three one eight rupees, rounded to four decimals.
[969] Multiply fifty lakh by zero point nine eight two three one eight: issue proceeds are forty-nine lakh eleven thousand five hundred ninety rupees.
[978] Same calculator routine, no new formula. Quick check: after how many days can a company buy back its CP?
[989] After seven days under the twenty twenty-four Direction, not thirty. And can an All India Financial Institution buy back its own CD?
[1002] No. AIFI buyback is barred, even though banks may buy back their CDs after seven days.
[1008] One clean rule for the close: one formula prices T-Bills, CMBs, CP, and CD, and seven days is the buyback floor for CP and bank CDs.
[1020] Now a desk case like June twenty twenty-six. Your Mumbai treasury compares two Wednesday quotes. Quote A: a one-hundred-eighty-two-day T-Bill of twenty-five crore rupees face value for a total cost of twenty-four point two two crore rupees. Quote B: a sixty-day CP rated A-three, twenty-five lakh rupees face value, at ninety-eight rupees ninety paise.
[1043] Step one: find the T-Bill's price per hundred and its annualised yield. Hit pause to work it out.
[1062] Twenty-four point two two divided by twenty-five, times one hundred, is ninety-six point eight eight, so the discount is three point one two. Divide three point one two by ninety-six point eight eight, times three hundred sixty-five, divided by one hundred eighty-two, times one hundred: six point four five eight seven percent, about six point four six percent.
[1085] Step two: the commercial paper's yearly yield, and the cash your bank pays for it today.
[1103] One hundred minus ninety-eight point nine is one point one. Divide by ninety-eight point nine, times three hundred sixty-five, divided by sixty, times one hundred: six point seven six six one percent, about six point seven seven percent, thirty-one basis points above the T-Bill. Cash paid today: twenty-five lakh times zero point nine eight nine gives twenty-four lakh seventy-two thousand five hundred rupees, with twenty-five lakh coming back at maturity.
## Close
[1132] Quick mixed check. First: which government bill has no non-competitive window?
[1142] Cash Management Bills. Second: what is the current Government of India auction method?
[1151] Multiple Price since the first of April twenty twenty-four. Third: can a bank grant a loan against a CD?
[1162] No, loans against CDs are prohibited unless RBI permits.
[1166] Now a short exam-style round with fresh figures.
[1170] Question one, three statements. One: T-Bills are money-market instruments issued by the Central Government for short-term borrowing. Two: State Governments auction ninety-one-day T-Bills every Wednesday. Three: T-Bills are issued at a discount and redeemed at par. Which are correct?
[1194] One and three. Only the Central Government issues marketable T-Bills through RBI.
[1199] Question two, typed answer to two decimals. A ninety-one-day T-Bill is bought at ninety-eight rupees thirty-five paise. Pause the video and press it out: what is its annualised yield?
[1223] Six point seven three percent. The discount, one point six five, divided by ninety-eight point three five, times three hundred sixty-five over ninety-one, times one hundred gives six point seven two nine two.
[1236] Question three, pick the false statement about Cash Management Bills: A, maturity under ninety-one days; B, issued for temporary mismatches in the Government's cash; C, eligible for CRR; D, eligible as SLR securities. Which option is false?
[1260] Option C. They count for SLR, while CRR is held only as cash with RBI.
[1266] Question four, a mini-case. In a one-hundred-eighty-two-day T-Bill auction, successful competitive bids are six hundred crore rupees at ninety-six point eight zero and four hundred crore rupees at the cut-off, ninety-six point seven zero. A retail investor places a five-lakh-rupee non-competitive bid. Hit pause if you like: what price does the investor pay, and how much cash?
[1303] Ninety-six point seven six, the weighted average, not the cut-off. Six hundred times ninety-six point eight plus four hundred times ninety-six point seven, divided by one thousand. Five lakh times zero point nine six seven six gives four lakh eighty-three thousand eight hundred rupees.
[1321] Question five, typed answer. A bank issues a seventy-three-day CD of twenty lakh rupees face value at a seven percent yield. Hit pause if you like: find the price per hundred to four decimals, and the proceeds.
[1347] Ninety-eight point six one nine three, and nineteen lakh seventy-two thousand three hundred eighty-six rupees. Seven times seventy-three over thirty-six thousand five hundred is zero point zero one four; one hundred divided by one point zero one four gives the price; scale it to twenty lakh.
[1365] Question six, typed answer to two decimals. A bank buys a fifty-six-day Cash Management Bill at ninety-nine rupees ten paise. What is its annualised yield?
[1388] Five point nine two percent. Zero point nine zero divided by ninety-nine point one, times three hundred sixty-five over fifty-six, times one hundred gives five point nine one nine three.
[1400] Back to our two colleagues and their T-Bill: always divide by the purchase price, ninety-eight point seven five, on a fixed three-hundred-sixty-five-day year.
[1415] To sum up both halves: every Government of India auction is Multiple Price on e-Kuber with up to five percent retail at weighted average, and one rear-ended Actual over three-sixty-five formula prices T-Bills, CMBs, CP, and CD.
[1431] Dated bond pricing, accrued interest, and Yield to Maturity, YTM, come later in this module, where we will recall these auction rules once.
[1440] One practice sum to try before next time: a bank issues a one-hundred-forty-six-day CD of ten lakh rupees at seven point five zero percent. Find the price per hundred and the issue proceeds.
[1452] Next time, we put those SLR bills to work: how much CRR and SLR a bank must hold, and its ninety percent daily CRR floor.
[1462] Work out that CD's proceeds before we meet again; you have done every step of it today. Good work.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
