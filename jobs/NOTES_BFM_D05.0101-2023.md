# Write the notes of one class: CAIIB Bank Financial Management · class D05: Interest rate risk: gap, NII and NIM · 2027-01-01 20:23 IST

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
"id": "D05", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Bengaluru, South Bank's treasury floor. RBI has just raised its policy rate by one per cent, and Mr. Venkat compares two banks of the exact same ten-thousand-crore size: a year later, South Bank's interest income has grown, while Coastal Bank's has shrunk. Why does the same rate hike help one bank and hurt the other?
[27] Hold your reason; we put exact rupees on that gap today.
[30] Keep that question in mind while we clear one quick warm-up from last class's NARCL sum: the National Asset Reconstruction Company Limited buys bad loans for six hundred crore. How much comes as cash?
[53] Fifteen per cent in cash. Key in six hundred, times, fifteen, per cent: ninety crore.
[60] The other eighty-five per cent comes as security receipts: six hundred minus ninety, five hundred ten crore, paid only as the loans recover.
[70] Where does a rate problem come from, how big is the gap, and what does it cost in rupees and in margin? Three questions, in that order.
## Opening · Two banks, one rate move
[79] Sahana, our Bengaluru branch officer, asks whether higher rates always help a bank. Mr. Venkat smiles. It depends on which side changes its rate first, and that is the repricing gap.
## Chapter 1 · Why rate risk matters, and its six sources
[92] Until the early nineteen-nineties, RBI fixed most rates, so they hardly moved. Then they were freed, mostly by nineteen ninety-seven.
[101] The savings deposit rate came last, in October twenty eleven.
[105] That created a new risk. IRR, interest rate risk: the chance that a move in market rates hurts a bank's profit or net worth.
[115] Profit here means NII, net interest income: interest earned on loans and investments, minus interest paid on deposits and borrowings.
[124] Net worth is what is left for the owners: everything the bank owns, minus everything it owes.
[131] Sahana asks what repricing means. It is the day a loan's or deposit's rate changes: at maturity, or at a reset date.
[140] The trading book holds bonds bought to sell soon, so price matters most. The banking book holds loans and deposits kept to maturity.
[149] Rate trouble comes from six main places, plus one extra on RBI's list. Each one has a branch picture.
[156] First, gap risk, also called mismatch risk. Assets and liabilities mature or change their rates on different dates.
[164] A five-year fixed loan funded by one-year deposits: the deposits renew each year at the new rate, but the loan rate stays put.
[173] Second, basis risk. Items of the same period follow different outside rates, called benchmarks, and those benchmarks move by different amounts.
[182] Say loans follow the Treasury Bill rate, the rate on short government borrowing, and deposits follow the repo rate, RBI's lending rate to banks.
[193] Bill rates rise a little, the repo rate much more, and the margin between them shrinks.
[199] Basis risk has been asked in almost every recent paper, so be very sure of this one.
[205] The full exam wording: rates on different assets, liabilities and off-balance-sheet items change by different magnitudes.
[214] And it cuts both ways. A shift against the bank shrinks NII; a favourable shift expands it.
[221] Third, embedded option risk. Customers hold hidden choices: borrowers repay early when rates fall; depositors break fixed deposits when rates rise.
[233] They use those choices only when it suits them, so it always costs the bank.
[239] Fourth, yield curve risk. The yield curve is the line of rates by period, from overnight to ten years and more.
[246] When short and long rates move differently, the curve flattens or steepens. A bank borrowing short and lending long feels it.
[255] Fifth, price risk. A bond's yield is the return it gives at today's price. When market yields rise, bond prices fall.
[264] So a bond sold early, after a rise in yields, is sold at a loss.
[268] Sixth, reinvestment risk. A bond's yearly interest is called its coupon.
[275] When coupons and loan repayments come back, the bank may have to lend them again at a lower rate.
[281] Do not mix this up with gap risk. One paper asked about a two-year loan funded by six-month deposits.
[288] That is gap or mismatch risk: the deposits must be renewed at new rates while the loan runs on. Reinvestment risk is about money coming back that must be lent again.
[299] RBI's list adds net interest position risk: if a bank has more interest-earning assets than interest-paying liabilities, falling rates cut its NII.
[310] Two situations from Mr. Venkat's desk. Name the risk in each.
[314] Rates fall one per cent, and borrowers repay their fixed loans early. Which risk?
[323] Embedded option risk: the customer's choice, used against the bank.
[328] Loans on the Treasury Bill rate, deposits on the repo rate, both three months, moving unequally. Which risk?
[338] Basis risk: the same period, but different benchmarks moving by different amounts.
[343] Do not mix those two up: same period with different benchmarks is basis risk, while different periods on a bending curve is yield curve risk.
[352] One recalled paper priced assets on the three-hundred-sixty-four-day Treasury Bill and liabilities on the one-hundred-eighty-two-day bill. RBI's own text puts two benchmarks of different maturities under yield curve risk.
[366] Pick basis risk only when the question stresses the same period and rates moving by different magnitudes.
## Chapter 2 · Building the repricing gap
[372] Quick bridge: a bank sells a bond early after yields rise. What hit it?
[381] Price risk. Bond prices move opposite to market yields.
[385] Now we measure the mismatch. RBI's main tool for this year's profit is traditional gap analysis, TGA.
[393] An asset or liability is rate sensitive in a period if it matures, or pays back part of the loan amount, in that period.
[400] It also counts if its rate resets by contract, if RBI changes a rate it fixes, or if it can be withdrawn early.
[408] Each item goes into the period of its maturity or its next rate reset, whichever comes earlier.
[414] Banks sort them in RBI's interest rate sensitivity statement, in time buckets that start with one to twenty-eight days, then twenty-nine days to three months, then over three to six months, and run up to over fifteen years, with a separate non-sensitive column.
[431] Careful: on these sheets, IRS means interest rate sensitivity, not the interest rate swap of the derivatives classes.
[439] Cash, buildings, capital and reserves never reprice. Current deposits pay no interest at all. All of them sit in non-sensitive.
[448] Savings deposits have no maturity date, so banks study past customer behaviour to decide how much really moves with rates.
[455] Home loans need the same study, because borrowers repay early. The study decides which bucket each part goes into.
[463] Lock in the formula: RSA is rate sensitive assets, RSL is rate sensitive liabilities, and the repricing gap is RSA minus RSL.
[473] Sum one. Mr. Venkat adds up everything at South Bank that reprices within one year: all the buckets up to one year, together.
[482] Assets: floating loans resetting in three months, four thousand two hundred crore. Six-month Treasury Bills, eleven hundred. Call money lent, five hundred.
[492] A floating loan's rate moves with its benchmark at each reset. Call money is lending between banks for a day at a time.
[500] Cash, three hundred crore, and buildings, four hundred, never reprice. Leave both out.
[506] Key in four thousand two hundred, plus eleven hundred, plus five hundred, equals: five thousand eight hundred crore of RSA.
[513] Liabilities: one-year term deposits, three thousand six hundred crore; six-month floating borrowings, nine hundred; and seven hundred crore of savings.
[523] That seven hundred is the part of savings the bank's study treats as moving with rates.
[528] Current deposits, six hundred crore, and capital, eight hundred, stay out.
[534] Key in three thousand six hundred, plus nine hundred, plus seven hundred, equals: five thousand two hundred crore of RSL.
[543] Five thousand eight hundred minus five thousand two hundred: plus six hundred crore. More assets reprice than liabilities.
[551] Questions on RSA and RSL come up regularly, and lately more often.
[556] Some papers do not list the loans and deposits. They give the total balance sheet and the items that are not rate-sensitive.
[563] Just subtract. Total assets twelve thousand crore, minus nine hundred crore not sensitive: eleven thousand one hundred crore of RSA.
[573] Total liabilities twelve thousand, minus fifteen hundred not sensitive: ten thousand five hundred of RSL. The gap is plus six hundred crore.
[583] RSA minus RSL is the repricing, or interest rate sensitivity, gap; pick that when it is offered. Strictly, a liquidity gap compares cash coming in with cash going out.
[596] The usual slip: counting the six hundred crore of current deposits. The gap drops to zero, and the bank looks safe when it is not.
[605] Sahana says a positive gap must be the safe side to be on. Is it?
[613] Not always. A positive gap gains when rates rise, because more assets earn the higher rate. When rates fall, the same gap loses.
[623] Flip it for a negative gap: rates up, NII falls; rates down, NII rises. Two signs, four boxes.
[632] In exam words, a positive gap is asset-sensitive: assets reprice first. A negative gap is liability-sensitive: deposits and borrowings reprice first.
[643] Sometimes a paper gives this as a ratio, the gap ratio: RSA divided by RSL. RSA eight hundred, RSL one thousand. What is the ratio, and which kind of bank is it?
[662] Zero point eight zero. It is below one, so it is liability-sensitive: when rates rise, its income falls. Above one, it is asset-sensitive.
[673] So the opening puzzle: South Bank ran a positive gap and gained; Coastal Bank ran a negative gap and lost.
[681] A common exam picture: cash credit loans linked to an outside benchmark reprice within months, while call money borrowed reprices every night.
[690] If call borrowings in the short bucket are larger than cash credit loans, the gap is negative. A rate rise lifts interest paid faster than interest earned, so NII and NIM both fall.
[703] When rates fall on that same negative gap, borrowing costs drop faster than loan income, and both rise.
[710] A five-year floating loan whose next rate reset is five months away. Which bucket?
[718] Over three to six months. The next reset comes before the maturity, and the earlier date decides.
[724] If that reset were two months away, it would sit in twenty-nine days to three months. Always count to the next reset.
[732] RSL is bigger than RSA. Asset-sensitive or liability-sensitive?
[740] Liability-sensitive: a negative gap. NII falls when rates rise and rises when rates fall.
[747] So for the repricing gap, count only what actually reprices, and remember a positive gap helps only when rates rise.
## Chapter 3 · The gap in rupees, and the margin
[755] Before the rupees: a negative gap, and rates are cut. Does NII rise or fall?
[764] It rises. More deposits than loans move down to the cheaper rate.
[769] Now turn the gap into rupees. The change in NII equals the gap times the change in rate.
[775] A basis point is one hundredth of a per cent. South Bank's gap is plus six hundred crore; rates rise seventy-five basis points.
[783] Seventy-five basis points is zero point seven five per cent. Never key in seventy-five.
[789] Key in six hundred, times, zero point seven five, per cent. What do you get?
[802] Four point five. Gap plus, rate change plus, so NII rises by four crore fifty lakh.
[809] Your turn, with Coastal Bank: RSA four thousand one hundred crore, RSL four thousand nine hundred, rates up fifty basis points.
[818] Find the gap first, then the change in NII.
[836] The gap is minus eight hundred. Fifty basis points is zero point five per cent, so the answer is four.
[843] Minus times plus is minus. Coastal Bank's NII falls by four crore.
[848] Two slips cost marks: dropping the minus sign, or keying in fifty, which gives four hundred crore.
[854] And when both are minus, a negative gap and a rate cut, the answer is plus. Two minuses make a plus.
[861] The formula gives a full year's change. If the case says the new rate lasts only part of the year, take that part: days over three hundred sixty-five, or months over twelve.
[873] A plus four hundred crore gap, rates up one per cent, for one hundred eighty-two days. Key in four hundred, times, one, per cent, times, one hundred eighty-two, divide, three hundred sixty-five: about one crore ninety-nine lakh.
[890] And if the question asks for the change in per cent, divide the rupee change by the starting NII, times one hundred.
[897] Next, NIM, net interest margin: NII as a percentage of the bank's average total assets.
[905] Average total assets means this year's opening total plus closing total, divided by two.
[911] RBI's own bank statistics divide NII by average total assets, times one hundred. That is the formula we use.
[919] Some books, even some exam books, divide by average earning assets instead, leaving out cash and buildings. A smaller base gives a higher margin.
[929] So use average total assets, unless the question says earning assets or gives you only earning assets.
[935] Now the step examiners love. When a loan becomes an NPA, a non-performing asset, interest booked but never received must come back out.
[946] Accrual means booking interest as earned before the cash arrives. It is allowed only on standard loans; on an NPA, income counts only when paid.
[956] So that unpaid interest is reversed, taken back out of income. Interest earned falls, so NII and NIM fall too.
[964] Sum three, South Bank's year. Advances, six thousand crore at nine point five per cent; investments, two thousand five hundred crore at seven point two.
[975] Key in six thousand, times, nine point five, per cent: five seventy. Then two thousand five hundred, times, seven point two, per cent: one eighty. Together, that is seven hundred fifty crore.
[987] Non-earning assets, like cash and buildings, are fifteen hundred crore. Average total assets: ten thousand crore. Earning assets: eight thousand five hundred.
[997] One corporate loan turned NPA, so thirty crore of unpaid interest is reversed: seven fifty minus thirty, seven hundred twenty crore earned.
[1007] Deposits cost four hundred five: seven thousand five hundred crore at five point four per cent. Borrowings, one thousand crore at six point five: sixty-five.
[1017] Interest paid, four hundred seventy. NII: seven hundred twenty minus four hundred seventy, two hundred fifty crore.
[1025] Divide by ten thousand, times one hundred: two point five per cent. That is South Bank's NIM.
[1032] Skip the reversal and you get two point eight. Divide by earning assets and you get two point nine four. Both wrong.
[1040] NII and NIM sums have grown from single questions into five-mark cases, often with no options.
[1047] So watch the units, crore against lakh. With no options, you cannot work backwards from the choices.
[1055] A gap of plus one thousand crore, and rates fall twenty-five basis points. What is the change in NII?
[1070] Minus two crore fifty lakh. One thousand times zero point two five per cent is two point five, and a cut hurts a positive gap.
[1079] Quick link back to asset classification. A loan with a Central Government guarantee is over ninety days overdue. May the bank keep booking its interest?
[1091] No. The guarantee keeps it out of NPA until the Government refuses to pay, but income still waits for cash.
## Chapter 4 · What the gap misses, two views, three tools
[1099] Which base gives the higher NIM, total assets or earning assets?
[1107] Earning assets. The base is smaller, so the same NII gives a bigger percentage. And use average total assets, unless the question names earning assets.
[1117] Gap analysis is quick, but it is blind in six places, and examiners list them.
[1123] One. Everything in a bucket is treated as repricing on the same day, even items weeks apart.
[1130] Two. It assumes asset and liability rates move by the same amount, so it cannot see basis risk.
[1136] See that blind spot in rupees. RSA, five hundred crore; RSL, six hundred crore. The gap is minus one hundred.
[1145] Rates fall one per cent. What does the gap predict for NII?
[1152] A rise: minus one hundred times minus one per cent, plus one crore.
[1157] But loan rates fall the full one per cent, while deposit rates fall only half a per cent.
[1163] Interest earned falls by five crore; interest paid falls by only three. NII falls two crore instead of rising.
[1172] Same gap, unequal moves. That is basis risk, and a gap table cannot see it.
[1178] Three. It ignores customer options: early loan repayments and early deposit withdrawals.
[1184] Four. It assumes the whole yield curve moves in parallel, so it misses a curve that flattens or steepens.
[1191] Five, it ignores the long-run value of net worth. Six, it ignores fees and costs that are not interest.
[1198] That is why RBI asks every bank to look at rate risk in two ways.
[1203] The earnings view watches this year's NII and NIM, using gap analysis and earnings at risk.
[1210] Earnings at risk is how much NII could fall in a year if rates move against the bank. The Board approves a limit.
[1217] The economic value view watches MVE, the market value of equity: what the bank's net worth is worth at today's rates.
[1226] Its tool is duration gap analysis, DGA. We build that next class.
[1233] Today, RBI wants both views. Imagine every rate jumps two hundred basis points, that is, two per cent.
[1240] If that would cut the market value of net worth by more than twenty per cent, RBI treats the bank as an outlier.
[1248] An outlier is a bank singled out for a closer look by the supervisor.
[1253] A newer framework, IRRBB, interest rate risk in the banking book, has six shock tests. It is issued, with no start date yet.
[1264] Old notes say it began in April twenty nineteen. It still has no start date.
[1269] Three tools, three questions: gap watches this year's profit, duration watches net worth, and simulation models both.
[1278] Simulation means computer models of future rates. Static simulation uses today's balance sheet; dynamic adds future rate paths, curve shapes and new business.
[1289] Does gap analysis catch early loan repayments, or a curve that steepens?
[1297] Neither. Gap misses options, basis risk, timing inside a bucket and curve twists. Simulation can model them.
## Close
[1306] One mixed case. A bank runs a negative gap, and deposit rates jump more than its loan benchmarks. Which two risks hit?
[1320] Gap risk, because more deposits reprice upward. And basis risk, because the deposit rates rose by more. Both cut NII.
[1329] Now one full case, built the way today's papers set it: every middle figure is yours to find.
[1336] Coastal Bank has a total balance sheet of fifteen thousand crore. Items not rate-sensitive: two thousand two hundred crore of assets, sixteen hundred crore of liabilities.
[1347] Step one: work out RSA, RSL, and the gap.
[1360] Fifteen thousand minus two thousand two hundred: twelve thousand eight hundred crore of RSA. Fifteen thousand minus sixteen hundred: thirteen thousand four hundred of RSL. The gap is minus six hundred crore.
[1374] Step two: rates fall fifty basis points for a full year. What is the change in NII?
[1389] Fifty basis points is zero point five zero per cent. Six hundred times zero point five zero per cent: three crore. A negative gap and a cut: NII rises three crore.
[1401] Step three: interest earned was one thousand one hundred twenty crore, but forty crore of it is unpaid interest on new NPAs. Interest paid, seven hundred eighty. Pause the video and work it through: find NII, and the step-two change in per cent.
[1428] One thousand one hundred twenty minus forty: one thousand eighty earned. Minus seven hundred eighty: NII three hundred crore. Three divided by three hundred, times one hundred: plus one per cent.
[1441] Step four: this question asks for NIM on average earning assets. Opening, eleven thousand five hundred crore; closing, twelve thousand five hundred. Work out NIM. Stop the video here if you'd like to press the keys yourself.
[1468] Average: eleven thousand five hundred plus twelve thousand five hundred, divided by two, twelve thousand crore. Three hundred divided by twelve thousand, times one hundred: two point five per cent.
[1480] Two traps avoided: the forty crore came out first, and because the question named earning assets, we used their average, not the fifteen thousand crore balance sheet.
[1490] Seven questions now, and two of them give you no options.
[1494] First, three statements on basis risk. Statement one: it covers off-balance-sheet items too. Statement two: it arises when benchmarks move by different magnitudes. Statement three: basis risk arises only when assets and liabilities have different maturities. Which are true?
[1520] The first two. Different maturities point to gap or yield curve risk, not basis risk.
[1526] Two: which of these is not rate-sensitive in a one-year gap table, a six-month Treasury Bill, a cash credit loan on a floating rate, a one-year term deposit, or a current deposit?
[1544] The current deposit. It pays no interest, so it sits outside the gap.
[1549] Third, no options: RSA six thousand crore, RSL seven thousand five hundred crore, rates rise seventy-five basis points for a year. Pause if you want to key it in: what is the change in NII?
[1574] Minus eleven crore twenty-five lakh. The gap is minus fifteen hundred, times zero point seven five per cent, and a rise hurts a negative gap.
[1583] Fourth, no options: interest earned six hundred forty crore, interest paid four hundred, earning assets eight thousand two hundred at the start of the year and seven thousand eight hundred at the end. Pause the video if you need a moment: what is NIM on average earning assets?
[1612] Three per cent. NII is two hundred forty; average earning assets, eight thousand; two hundred forty over eight thousand, times one hundred.
[1621] Five: depositors close their term deposits early to re-book at higher rates. Which source of rate risk?
[1633] Embedded option risk: the depositor's choice to break the deposit, used when it suits the depositor.
[1640] Six: gap analysis ignores all of these except one, timing inside a bucket, basis risk, customer options, or mismatches between buckets. Which one does it measure?
[1658] Mismatches between buckets. That is what a gap table measures; the other three it cannot see.
[1664] Seven: a positive gap of five hundred crore, starting NII two hundred fifty crore, rates up one per cent for the year. What is the change in NII, in per cent?
[1684] Plus two per cent. NII rises five crore, and five over two hundred fifty, times one hundred, is two.
[1691] What did today's rate-risk class add? Five things. Say them, one by one.
[1701] Six sources, the repricing gap, the change in NII, NIM with the reversal, and earnings at risk.
[1710] One practice sum before next class: RSA three thousand two hundred crore, RSL four thousand crore, rates fall one per cent. Find the gap and the change in NII.
[1721] And next class asks two things: what happens to net worth itself when rates move, and how fast lending rates follow.
[1729] That covers the sources of rate risk, the gap, and the margin. Next class, Mr. Venkat measures what a rate move does to net worth itself.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
