# Write the notes of one class: CAIIB Bank Financial Management · class C06: Duration, Modified Duration, Convexity and BPV with Sums · 2027-01-01 20:23 IST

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
"id": "C06", "video" and "rule" exactly as: {"video": "d8GVmNkZMx4", "rule": "Rules as at 31 December 2026"}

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
[0] Two three-year bonds sit side by side on Meera's desk at South Bank, both yielding eight percent. Bond A pays an eight percent annual coupon, while Bond B is a zero-coupon bond.
[14] Suddenly, market yields jump one full percentage point. Same maturity, same yield: do both bonds fall by the same percentage, or does the zero-coupon bond drop more?
[30] Keep your choice in mind. First, last class's practice sum: a seven point two percent G-sec quoted at one hundred one rupees twenty paise, ninety days after its coupon. What is its dirty price?
[48] Accrued interest is seven point two times ninety over three hundred sixty, one rupee eighty paise, so the dirty price is one hundred three rupees.
[58] And reaching back two classes to payment plumbing: when Meera buys a G-sec outright, on which day does it settle?
[70] T plus one, the next working day, through CCIL.
[74] Duration or Basis Point Value has come in almost every recent paper, often as a linked case study.
[81] Tonight we measure bond risk in years, in percentages, and in rupees on an ordinary basic calculator.
## Chapter 1 · Macaulay duration as a balance point
[88] Picture a wooden plank balanced on a pivot, with cash-flow blocks placed along a three-year timeline. That balance point is Macaulay duration.
[97] Macaulay duration is the present-value-weighted average time, in years, taken to recover a bond's purchase price.
[105] Many officers hear duration and think maturity. Our two three-year bonds settle that confusion immediately.
[112] Bond B pays nothing until year three. All its present value sits at year three, so its balance point is exactly three years.
[121] Duration is always less than or equal to maturity, and equals maturity only for a zero-coupon bond.
[128] If maturity stays the same, does a higher coupon make duration longer or shorter?
[138] Shorter. Higher coupons send more cash back earlier, pulling the balance point closer to today.
[145] Two more levers: a longer maturity lengthens duration, while a higher yield shortens it. And the longer the duration, the bigger the price swing.
[154] Now compute Bond A's exact duration by the table method: face value one hundred rupees, annual coupon and yield both eight percent.
[163] Year one pays eight rupees. Eight divided by one point zero eight is seven point four one. Weighted by year one, it stays seven point four one.
[173] Year two pays eight again. Divide by one point zero eight twice: six point eight six.
[180] Weight it by year two: thirteen point seven two.
[183] Year three pays coupon plus principal, one hundred eight rupees. Divide by one point zero eight three times: eighty-five point seven three.
[192] Weight it by year three: two hundred fifty-seven point two zero.
[196] The present values add to one hundred, the bond price. Adding the three weighted numbers, seven point four one plus thirteen point seven two plus two hundred fifty-seven point two zero, gives two hundred seventy-eight point three three; divide by one hundred.
[212] Macaulay duration is two point seven eight years. Bond A's early coupons pulled its pivot in from three years.
[219] Indian dated G-secs pay half-yearly, and exam papers set the table that way too: halve the coupon, halve the yield, and number the half-year periods one, two, three, four.
[230] Discount and weight each half-year cash flow the same way, divide by price to get duration in half-years, then divide by two for years.
[238] That half-yearly table was a five-mark sum in June twenty twenty-three and returned as a case in December twenty twenty-five. We will build one in full shortly.
[248] Two quick checks before we leave the plank. First: what is the Macaulay duration of a five-year zero-coupon STRIP, a stripped government bond with no interim coupons?
[262] Five years, because a zero-coupon bond has only one cash flow right at maturity.
[267] Second: between two five-year bonds paying six percent and nine percent coupons, which has the longer duration?
[278] The six percent bond, because a lower coupon pays less cash early and pushes the balance point further out.
[284] So Macaulay duration is the present-value-weighted balance point in years, always at or below maturity.
## Chapter 2 · Modified duration and percentage price change
[291] Years are helpful, but Meera's boss asks for risk in percent. Quick check: what was Bond A's Macaulay duration?
[303] Two point seven eight years. The tempting shortcut is to multiply two point seven eight straight by the yield change.
[309] Not quite. First divide Macaulay duration by one plus the periodic yield to get Modified Duration, or MD.
[317] Modified Duration is the approximate percentage change in bond price for a one percent, or one hundred basis point, shift in yield.
[324] Because price and yield sit on opposite ends of a see-saw, percentage price change equals minus Modified Duration times the yield change.
[333] Bond A pays annually, so divide two point seven eight three three by one point zero eight: Modified Duration is two point five eight.
[341] If yield rises one percent, Bond A falls about two point five eight percent, to ninety-seven rupees forty-two paise.
[348] For Bond B, three divided by one point zero eight gives a Modified Duration of two point seven eight.
[355] That settles Meera's opening question: per rupee invested, zero-coupon Bond B falls more, two point seven eight percent versus Bond A's two point five eight percent.
[366] Watch one distractor: papers often print the coupon right beside the YTM. Only YTM enters Modified Duration; the coupon is bait.
[376] Now the favourite exam trap: for half-yearly G-secs, always divide the yield by two inside the denominator bracket.
[384] Work a guided sum together: a semi-annual G-sec has Macaulay duration four point two years and seven percent YTM.
[391] Half of seven percent is three point five percent, so the denominator is one point zero three five.
[398] Key four point two divided by one point zero three five on your calculator.
[410] Four point zero six. Divide by one point zero seven by mistake and you land on three point nine three, the classic trap.
[419] If yields rise forty basis points, multiply four point zero six by zero point four zero: price falls about one point six two percent.
[427] One quick check on our straight see-saw: the real price-yield line curves, a shape called convexity.
[434] Duration works best for small, parallel yield shifts; on large hikes, actual price falls are slightly smaller than duration predicts.
[443] And when yields drop sharply, actual price gains are slightly larger than duration predicts. Also remember duration assumes the entire yield curve shifts in parallel, meaning short-term and long-term rates move by the exact same amount.
[457] If the paper gives you a number for convexity, use it. A bond has Modified Duration four point five and convexity thirty, and yields rise one percent. Duration alone says a fall of four and a half percent. Convexity gives a little back: half, times thirty, times zero point zero one, times zero point zero one. That is zero point one five percent. So the fall is four point three five.
[482] The convexity part is always added, whether rates go up or down. It is a friend to the holder of an ordinary bond.
[490] And one more name, effective duration. Some bonds let the company pay back early. Their cash flows change when rates change, so the plank does not work. There you test the bond: what is the price if yields fall a little, and what is it if they rise a little?
[505] The price today is a hundred. If yields fall half a percent, it is a hundred and two point one. If they rise half a percent, ninety-eight point one. Take the gap, and divide it by twice the price times the change in yield. What do you get?
[530] Four divided by one. Effective duration is four.
[534] Two quick checks. First: Modified Duration is five, and yield falls fifty basis points. Does price rise or fall, and by how much?
[549] Price rises two point five percent: minus five times minus zero point five equals plus two point five.
[556] Second: for a semi-annual bond yielding eight percent, what number goes in the denominator of Modified Duration?
[567] One point zero four, because half of eight percent is four percent.
[572] Whatever the coupon frequency is, the Modified Duration denominator must match it. Check that first, every time.
[580] This one saves you minutes. In June twenty twenty-five the paper gave five-year and six-year bonds at par, paying half-yearly. That is ten or twelve rows of a table. When a bond trades at par, there is a short way.
[594] Take a five-year bond at par, eight percent, paid half-yearly. Each half-year is four percent. Key in one, and divide by one point zero four, ten times. You get zero point six seven five six.
[608] Take that away from one, and divide by zero point zero four. Eight point one one. Those are half-years, so what is it in years?
[622] Four point zero six. And look at what you have. This is already the Modified Duration, with no table and no second division.
[631] Use it only when the coupon and the yield are the same, because only then is the bond at par.
## Chapter 3 · BPV and PV01
[636] Now translate percentages into rupees. Quick bridge: Modified Duration measures price change for a move of how many basis points?
[650] One hundred basis points, or one percent. On a trading desk, however, Meera loses rupees, not percentages.
[658] So desks use Basis Point Value, BPV, also called PV zero one: the rupee change in bond or portfolio value for a one basis point move in yield.
[669] Because one basis point is one hundredth of one percent, BPV equals market value times Modified Duration times zero point zero zero zero one.
[679] Handy desk shortcut: for every one crore rupees of market value, BPV is simply one thousand rupees times Modified Duration.
[688] For a single bond, always multiply the bond's market price, never its face value, by Modified Duration and zero point zero zero zero one.
[698] Your turn. Meera holds one crore rupees market value of a bond with Modified Duration four point five.
[704] Find its BPV and the rupee loss if yields rise twenty-five basis points.
[724] One crore times four point five times zero point zero zero zero one gives four thousand five hundred rupees per basis point.
[734] Multiply four thousand five hundred by twenty-five basis points: one lakh twelve thousand five hundred rupees lost.
[739] Papers also reverse this. In June twenty twenty-five, a book lost twenty-five thousand rupees when yields rose zero point two five percent. What was its BPV?
[756] Zero point two five percent is twenty-five basis points, not zero point two five. Divide twenty-five thousand by twenty-five: one thousand rupees per basis point.
[766] Watch the commonest slip: dropping one zero and multiplying by zero point zero zero one makes your answer ten times too large.
[775] Older notes still cite RBI's old regulatory cap limiting gross PV zero one on rupee derivatives to zero point two five percent of net worth.
[784] RBI deleted that cap on nineteenth October twenty twenty-six. PV zero one stays a core risk metric, now governed by each bank's Board-approved limits.
[794] Quick check on BPV. Two desks have BPVs of twenty thousand and forty thousand rupees, and rates rise ten basis points. Which desk loses more?
[808] The forty-thousand desk loses four lakh rupees against two lakh. Now, does RBI's zero point two five percent PV zero one cap still apply on thirty-first December twenty twenty-six?
[824] No. RBI deleted that cap on nineteenth October twenty twenty-six.
## Chapter 4 · Portfolio duration and desk case
[828] Now scale up from one bond to a whole portfolio. Quick warm-up: a one-crore bond with Modified Duration six has what BPV?
[841] Six thousand rupees. Now scale up to the Modified Duration of an entire bond portfolio.
[847] Portfolio Modified Duration is the market-value-weighted average of each bond's Modified Duration, never a plain average.
[855] And portfolio BPV is simply the sum of each individual bond's BPV, which doubles as a built-in check.
[862] Walk through a five-part exam case on Meera's ten-crore G-sec desk. Bond X is five crore with MD two point four.
[871] Bond Y is three crore with MD five, and Bond Z is two crore with MD eight. Step one is already on the board: their weights out of ten crore are zero point five, zero point three, and zero point two.
[885] Step two: compute portfolio Modified Duration by multiplying each weight by its MD and adding.
[903] Four point three. Zero point five times two point four is one point two, and zero point three times five is one point five.
[912] Add zero point two times eight, one point six, and total portfolio Modified Duration is four point three.
[919] Step three: compute ten crore times four point three times zero point zero zero zero one. What is portfolio BPV?
[937] Forty-three thousand rupees per basis point. Double-check by summing each bond's BPV: twelve thousand plus fifteen thousand plus sixteen thousand also equals forty-three thousand.
[948] Step four: if yields jump thirty basis points across the curve, what is the approximate rupee loss?
[960] Twelve lakh ninety thousand rupees: forty-three thousand times thirty.
[964] Step five has a twist in the portfolio: Meera swaps Bond Z for a ninety-one-day Treasury Bill with MD zero point two five. What is the new portfolio Modified Duration?
[983] Two point seven five: Bond X keeps one point two, Bond Y keeps one point five, and the new Treasury Bill adds zero point two times zero point two five, which is zero point zero five.
[995] One practical use: to immunise a two-year holding period, meaning shield your return against rate swings over those two years, keep portfolio duration matched at two years and rebalance as time passes.
[1008] That is how desks trim risk ahead of a rate hike. RBI's market-risk capital framework builds on this exact Modified Duration logic, which we cover in our investment-buckets class ahead.
[1020] Now build that promised half-yearly table. Meera holds five crore rupees face value of a two-year G-sec, eight percent coupon paid half-yearly, priced to yield six percent.
[1031] Step one: per hundred, the half-year coupon is four rupees, the half-year yield is three percent, and there are four periods. Discount each cash flow by one point zero three. Pause if you need a calculator: what is the bond price?
[1061] Three point eight eight, three point seven seven, three point six six, and ninety-two point four zero for the final one hundred four. Total price is one hundred three rupees seventy-two paise.
[1072] Step two: multiply those four present values by one, two, three, and four, add them, divide by price, then divide by two. What is Macaulay duration in years?
[1099] The four weighted pieces are three point eight eight, seven point five four, ten point nine eight, and three hundred sixty-nine point six one, adding to three hundred ninety-two. Divided by one hundred three point seven two gives three point seven eight half-years, or one point eight nine years.
[1117] Step three: for Modified Duration, which number divides one point eight nine?
[1126] One point zero three, half the annual yield, giving Modified Duration one point eight three. Dividing by one point zero six gives one point seven eight, the trap answer.
[1137] Step four: find BPV on her five-crore lot and the loss for a forty-basis-point hike, using market value rather than face value. Stop the video here if you'd like to press the keys yourself.
[1162] Five crore times one hundred three point seven two over one hundred gives a market value of about five crore nineteen lakh rupees. Multiply by one point eight three and zero point zero zero zero one: about nine thousand five hundred rupees per basis point, so forty basis points cost about three lakh eighty thousand rupees.
[1181] Six questions shaped like the ones IIBF has set. Question one, no options: a bond book drops thirty-six thousand rupees when yields rise zero point two zero percent. What is its BPV?
[1202] One thousand eight hundred rupees: zero point two zero percent is twenty basis points, and thirty-six thousand divided by twenty is one thousand eight hundred.
[1209] Question two, no options: an annual bond has a nine percent coupon, ten percent YTM, and Macaulay duration four point four years. What is its Modified Duration?
[1230] Four. Four point four divided by one point one zero, ignoring the nine percent coupon distractor.
[1236] Question three, three statements. One: a zero-coupon bond's duration equals its maturity. Two: a higher coupon gives a longer duration. Three: a coupon bond's duration can exceed its maturity. Which statements are correct?
[1258] Only statement one. A higher coupon shortens duration, and a coupon bond's duration always stays below maturity.
[1266] Question four, no options: a single bond has face value one thousand rupees, market price nine hundred fifty rupees, and Modified Duration four. What is its BPV?
[1288] Thirty-eight paise: nine hundred fifty market price times four times zero point zero zero zero one.
[1294] Question five, mini-case: a half-yearly G-sec has Macaulay duration five point two zero years and yields eight percent. If yields fall twenty-five basis points, what is the approximate percentage price change?
[1320] A rise of one point two five percent: five point two zero divided by one point zero four is five, times zero point two five percent.
[1329] Question six: a desk holds six crore rupees of a bond with MD three and four crore rupees with MD five point five. What is portfolio Modified Duration?
[1350] Four. Zero point six times three is one point eight, plus zero point four times five point five, two point two. The plain average four point two five is the trap.
## Close
[1362] Macaulay duration in years, Modified Duration in percent with frequency matched, BPV in rupees on market value, and weighted portfolio duration: you have all four risk tools now.
[1374] Value at Risk belongs to the risk module, and full balance-sheet duration gap waits for Module D.
[1380] One practice sum before next time: a ten-crore bond has Modified Duration four point five, and yields rise ten basis points. Find its BPV and rupee loss.
[1390] And carry this teaser into next class: a dealer's position is two crore rupees down by noon, and we will see who stops him and at what limit.
[1400] Years, percent, rupees: you can now state a bond's risk in all three. Take a quiet break, and work out that BPV and rupee loss for next time.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
