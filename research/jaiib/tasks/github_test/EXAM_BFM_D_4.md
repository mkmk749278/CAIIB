# EXAM_BFM_D_4: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_D_4.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class D05

**Warm-up**
N001: Bengaluru, South Bank's treasury floor. RBI has just raised its policy rate by one per cent, and Mr. Venkat compares two banks of the exact same ten-thousand-crore size: a year later, South Bank's interest income has grown, while Coastal Bank's has shrunk. Why does the same rate hike help one bank and hurt the other?
(pause 4 seconds)
N001a: Hold your reason; we put exact rupees on that gap today.
N002: Keep that question in mind while we clear one quick warm-up from last class's NARCL sum: the National Asset Reconstruction Company Limited buys bad loans for six hundred crore. How much comes as cash?
(pause 8 seconds)
N003: Fifteen per cent in cash. Key in six hundred, times, fifteen, per cent: ninety crore.
N004: The other eighty-five per cent comes as security receipts: six hundred minus ninety, five hundred ten crore, paid only as the loans recover.
N008: By the end, you will name the source of a rate problem, build a gap, and turn it into rupees and a margin.

**Opening · Two banks, one rate move**
N013: Sahana, our Bengaluru branch officer, asks whether higher rates always help a bank. Mr. Venkat smiles: it depends on which side changes its rate first, the repricing gap we build today.

**Chapter 1 · Why rate risk matters, and its six sources**
N014: Until the early nineteen-nineties, RBI fixed most rates, so they hardly moved. Then they were freed, mostly by nineteen ninety-seven.
N015: The savings deposit rate came last, in October twenty eleven.
N016: That created a new risk. IRR, interest rate risk: the chance that a move in market rates hurts a bank's profit or net worth.
N016a: Profit here means NII, net interest income: interest earned on loans and investments, minus interest paid on deposits and borrowings.
N016b: Net worth is what is left for the owners: everything the bank owns, minus everything it owes.
N016c: Sahana asks what repricing means. It is the day a loan's or deposit's rate changes: at maturity, or at a reset date.
N017: The trading book holds bonds bought to sell soon, so price matters most. The banking book holds loans and deposits kept to maturity.
N018: Rate trouble comes from six main places, plus one extra on RBI's list. Each one has a branch picture.
[MIND MAP ON SCREEN: Module D map, new branch "Interest rate risk → Sources"]
N019: First, gap risk, also called mismatch risk. Assets and liabilities mature or change their rates on different dates.
N020: A five-year fixed loan funded by one-year deposits: the deposits renew each year at the new rate, but the loan rate stays put.
N021: Second, basis risk. Items of the same period follow different outside rates, called benchmarks, and those benchmarks move by different amounts.
N022: Say loans follow the Treasury Bill rate, the rate on short government borrowing, and deposits follow the repo rate, RBI's lending rate to banks.
N022a: Bill rates rise a little, the repo rate much more, and the margin between them shrinks.
N022b: Basis risk has been asked in almost every recent paper, so be very sure of this one.
N022c: The full exam wording: rates on different assets, liabilities and off-balance-sheet items change by different magnitudes.
N022d: And it cuts both ways. A shift against the bank shrinks NII; a favourable shift expands it.
N023: Third, embedded option risk. Customers hold hidden choices: borrowers repay early when rates fall; depositors break fixed deposits when rates rise.
N024: They use those choices only when it suits them, so it always costs the bank.
N026: Fourth, yield curve risk. The yield curve is the line of rates by period, from overnight to ten years and more.
N026a: When short and long rates move differently, the curve flattens or steepens. A bank borrowing short and lending long feels it.
N028: Fifth, price risk. A bond's yield is the return it gives at today's price. When market yields rise, bond prices fall.
N028a: So a bond sold early, after a rise in yields, is sold at a loss.
N029: Sixth, reinvestment risk. A bond's yearly interest is called its coupon.
N029a: When coupons and loan repayments come back, the bank may have to lend them again at a lower rate.
N029b: Do not mix this up with gap risk. One paper asked about a two-year loan funded by six-month deposits.
N029c: That is gap or mismatch risk: the deposits must be renewed at new rates while the loan runs on. Reinvestment risk is about money coming back that must be lent again.
N030: RBI's list adds net interest position risk: if a bank has more interest-earning assets than interest-paying liabilities, falling rates cut its NII.
N031: Two situations from Mr. Venkat's desk. Name the risk in each.
N032: Rates fall one per cent, and borrowers repay their fixed loans early. Which risk?
(pause 3 seconds)
N033: Embedded option risk: the customer's choice, used against the bank.
N034: Loans on the Treasury Bill rate, deposits on the repo rate, both three months, moving unequally. Which risk?
(pause 3 seconds)
N035: Basis risk: the same period, but different benchmarks moving by different amounts.
N038: Do not mix those two up: same period with different benchmarks is basis risk, while different periods on a bending curve is yield curve risk.
N038a: One recalled paper priced assets on the three-hundred-sixty-four-day Treasury Bill and liabilities on the one-hundred-eighty-two-day bill. RBI's own text puts two benchmarks of different maturities under yield curve risk.
N038b: Pick basis risk only when the question stresses the same period and rates moving by different magnitudes.

**Chapter 2 · Building the repricing gap**
N039: Quick bridge: a bank sells a bond early after yields rise. What hit it?
(pause 3 seconds)
N040: Price risk. Bond prices move opposite to market yields.
N041: Now we measure the mismatch. RBI's main tool for this year's profit is traditional gap analysis, TGA.
N042: An asset or liability is rate sensitive in a period if it matures, or pays back part of the loan amount, in that period.
N042a: It also counts if its rate resets by contract, if RBI changes a rate it fixes, or if it can be withdrawn early.
N043: Each item goes into the period of its maturity or its next rate reset, whichever comes earlier.
N044: Banks sort them in RBI's interest rate sensitivity statement, in time buckets that start with one to twenty-eight days, then twenty-nine days to three months, then over three to six months, and run up to over fifteen years, with a separate non-sensitive column.
N044a: Careful: on these sheets, IRS means interest rate sensitivity, not the interest rate swap of the derivatives classes.
N045: Cash, buildings, capital and reserves never reprice. Current deposits pay no interest at all. All of them sit in non-sensitive.
N046: Savings deposits have no maturity date, so banks study past customer behaviour to decide how much really moves with rates.
N046a: Home loans need the same study, because borrowers repay early. The study decides which bucket each part goes into.
N047: Lock in the formula: RSA is rate sensitive assets, RSL is rate sensitive liabilities, and the repricing gap is RSA minus RSL.
[MIND MAP ON SCREEN: map node "Gap" [F17]]
N048: Sum one. Mr. Venkat adds up everything at South Bank that reprices within one year: all the buckets up to one year, together.
N049: Assets: floating loans resetting in three months, four thousand two hundred crore. Six-month Treasury Bills, eleven hundred. Call money lent, five hundred.
N049a: A floating loan's rate moves with its benchmark at each reset. Call money is lending between banks for a day at a time.
N050: Cash, three hundred crore, and buildings, four hundred, never reprice. Leave both out.
N051: Key in four thousand two hundred, plus eleven hundred, plus five hundred, equals: five thousand eight hundred crore of RSA.
N052: Liabilities: one-year term deposits, three thousand six hundred crore; six-month floating borrowings, nine hundred; and seven hundred crore of savings.
N052a: That seven hundred is the part of savings the bank's study treats as moving with rates.
N053: Current deposits, six hundred crore, and capital, eight hundred, stay out.
N054: Key in three thousand six hundred, plus nine hundred, plus seven hundred, equals: five thousand two hundred crore of RSL.
N055: Five thousand eight hundred minus five thousand two hundred: plus six hundred crore. More assets reprice than liabilities.
N055a: Questions on RSA and RSL come up regularly, and lately more often.
N055b: Some papers do not list the loans and deposits. They give the total balance sheet and the items that are not rate-sensitive.
N055c: Just subtract. Total assets twelve thousand crore, minus nine hundred crore not sensitive: eleven thousand one hundred crore of RSA.
N055d: Total liabilities twelve thousand, minus fifteen hundred not sensitive: ten thousand five hundred of RSL. The gap is plus six hundred crore.
N055e: RSA minus RSL is the repricing, or interest rate sensitivity, gap; pick that when it is offered. Strictly, a liquidity gap compares cash coming in with cash going out.
N056: The usual slip: counting the six hundred crore of current deposits. The gap drops to zero, and the bank looks safe when it is not.
N057: Sahana says a positive gap must be the safe side to be on. Is it?
(pause 3 seconds)
N058: Not always. A positive gap gains when rates rise, because more assets earn the higher rate. When rates fall, the same gap loses.
N058a: Flip it for a negative gap: rates up, NII falls; rates down, NII rises. Two signs, four boxes.
N058b: In exam words, a positive gap is asset-sensitive: assets reprice first. A negative gap is liability-sensitive: deposits and borrowings reprice first.
N058c: Sometimes a paper gives this as a ratio, the gap ratio: RSA divided by RSL. RSA eight hundred, RSL one thousand. What is the ratio, and which kind of bank is it?
(pause 6 seconds)
N058d: Zero point eight zero. It is below one, so it is liability-sensitive: when rates rise, its income falls. Above one, it is asset-sensitive.
N059: So the opening puzzle: South Bank ran a positive gap and gained; Coastal Bank ran a negative gap and lost.
N059a: A common exam picture: cash credit loans linked to an outside benchmark reprice within months, while call money borrowed reprices every night.
N059b: If call borrowings in the short bucket are larger than cash credit loans, the gap is negative. A rate rise lifts interest paid faster than interest earned, so NII and NIM both fall.
N059c: When rates fall on that same negative gap, borrowing costs drop faster than loan income, and both rise.
N061: A five-year floating loan whose next rate reset is five months away. Which bucket?
(pause 3 seconds)
N062: Over three to six months. The next reset comes before the maturity, and the earlier date decides.
N062a: If that reset were two months away, it would sit in twenty-nine days to three months. Always count to the next reset.
N063: RSL is bigger than RSA. Asset-sensitive or liability-sensitive?
(pause 3 seconds)
N064: Liability-sensitive: a negative gap. NII falls when rates rise and rises when rates fall.
N067: So for the repricing gap, count only what actually reprices, and remember a positive gap helps only when rates rise.

**Chapter 3 · The gap in rupees, and the margin**
N068: Before the rupees: a negative gap, and rates are cut. Does NII rise or fall?
(pause 3 seconds)
N069: It rises. More deposits than loans move down to the cheaper rate.
N070: Now turn the gap into rupees. The change in NII equals the gap times the change in rate.
[MIND MAP ON SCREEN: map node "ΔNII" [F20]]
N071: A basis point is one hundredth of a per cent. South Bank's gap is plus six hundred crore; rates rise seventy-five basis points.
N071a: Seventy-five basis points is zero point seven five per cent. Never key in seventy-five.
N072: Key in six hundred, times, zero point seven five, per cent. What do you get?
(pause 8 seconds)
N073: Four point five. Gap plus, rate change plus, so NII rises by four crore fifty lakh.
N074: Your turn, with Coastal Bank: RSA four thousand one hundred crore, RSL four thousand nine hundred, rates up fifty basis points.
N075: Find the gap first, then the change in NII.
(pause 15 seconds)
N076: The gap is minus eight hundred. Fifty basis points is zero point five per cent, so the answer is four.
N076a: Minus times plus is minus. Coastal Bank's NII falls by four crore.
N077: Two slips cost marks: dropping the minus sign, or keying in fifty, which gives four hundred crore.
N077a: And when both are minus, a negative gap and a rate cut, the answer is plus. Two minuses make a plus.
N077b: The formula gives a full year's change. If the case says the new rate lasts only part of the year, take that part: days over three hundred sixty-five, or months over twelve.
N077c: A plus four hundred crore gap, rates up one per cent, for one hundred eighty-two days. Key in four hundred, times, one, per cent, times, one hundred eighty-two, divide, three hundred sixty-five: about one crore ninety-nine lakh.
N077d: And if the question asks for the change in per cent, divide the rupee change by the starting NII, times one hundred.
N078: Next, NIM, net interest margin: NII as a percentage of the bank's average total assets.
[MIND MAP ON SCREEN: map node "NIM" [F23]]
N078a: Average total assets means this year's opening total plus closing total, divided by two.
N079: RBI's own bank statistics divide NII by average total assets, times one hundred. That is the formula we use.
N080: Some books, even some exam books, divide by average earning assets instead, leaving out cash and buildings. A smaller base gives a higher margin.
N081: So use average total assets, unless the question says earning assets or gives you only earning assets.
N082: Now the step examiners love. When a loan becomes an NPA, a non-performing asset, interest booked but never received must come back out.
N083: Accrual means booking interest as earned before the cash arrives. It is allowed only on standard loans; on an NPA, income counts only when paid.
N083a: So that unpaid interest is reversed, taken back out of income. Interest earned falls, so NII and NIM fall too.
N085: Sum three, South Bank's year. Advances, six thousand crore at nine point five per cent; investments, two thousand five hundred crore at seven point two.
N085a: Key in six thousand, times, nine point five, per cent: five seventy. Then two thousand five hundred, times, seven point two, per cent: one eighty. Together, that is seven hundred fifty crore.
N086: Non-earning assets, like cash and buildings, are fifteen hundred crore. Average total assets: ten thousand crore. Earning assets: eight thousand five hundred.
N087: One corporate loan turned NPA, so thirty crore of unpaid interest is reversed: seven fifty minus thirty, seven hundred twenty crore earned.
N088: Deposits cost four hundred five: seven thousand five hundred crore at five point four per cent. Borrowings, one thousand crore at six point five: sixty-five.
N089: Interest paid, four hundred seventy. NII: seven hundred twenty minus four hundred seventy, two hundred fifty crore.
N090: Divide by ten thousand, times one hundred: two point five per cent. That is South Bank's NIM.
N091: Skip the reversal and you get two point eight. Divide by earning assets and you get two point nine four. Both wrong.
N091a: NII and NIM sums have grown from single questions into five-mark cases, often with no options.
N091b: So watch the units, crore against lakh. With no options, you cannot work backwards from the choices.
N093: A gap of plus one thousand crore, and rates fall twenty-five basis points. What is the change in NII?
(pause 8 seconds)
N094: Minus two crore fifty lakh. One thousand times zero point two five per cent is two point five, and a cut hurts a positive gap.
N095: Quick link back to asset classification. A loan with a Central Government guarantee is over ninety days overdue. May the bank keep booking its interest?
(pause 3 seconds)
N096: No. The guarantee keeps it out of NPA until the Government refuses to pay, but income still waits for cash.

**Chapter 4 · What the gap misses, two views, three tools**
N098: Which base gives the higher NIM, total assets or earning assets?
(pause 3 seconds)
N099: Earning assets. The base is smaller, so the same NII gives a bigger percentage. And use average total assets, unless the question names earning assets.
N100: Gap analysis is quick, but it is blind in six places, and examiners list them.
N101: One. Everything in a bucket is treated as repricing on the same day, even items weeks apart.
N102: Two. It assumes asset and liability rates move by the same amount, so it cannot see basis risk.
N102a: See that blind spot in rupees. RSA, five hundred crore; RSL, six hundred crore. The gap is minus one hundred.
N102b: Rates fall one per cent. What does the gap predict for NII?
(pause 3 seconds)
N102c: A rise: minus one hundred times minus one per cent, plus one crore.
N102d: But loan rates fall the full one per cent, while deposit rates fall only half a per cent.
N102e: Interest earned falls by five crore; interest paid falls by only three. NII falls two crore instead of rising.
N102f: Same gap, unequal moves. That is basis risk, and a gap table cannot see it.
N102g: Three. It ignores customer options: early loan repayments and early deposit withdrawals.
N103: Four. It assumes the whole yield curve moves in parallel, so it misses a curve that flattens or steepens.
N104: Five, it ignores the long-run value of net worth. Six, it ignores fees and costs that are not interest.
N105: That is why RBI asks every bank to look at rate risk in two ways.
N106: The earnings view watches this year's NII and NIM, using gap analysis and earnings at risk.
N107: Earnings at risk is how much NII could fall in a year if rates move against the bank. The Board approves a limit.
[MIND MAP ON SCREEN: map node "EaR" [F21]]
N108: The economic value view watches MVE, the market value of equity: what the bank's net worth is worth at today's rates.
N108a: Its tool is duration gap analysis, DGA. We build that next class.
N109: Today, RBI wants both views. Imagine every rate jumps two hundred basis points, that is, two per cent.
N109a: If that would cut the market value of net worth by more than twenty per cent, RBI treats the bank as an outlier.
N109b: An outlier is a bank singled out for a closer look by the supervisor.
N110: A newer framework, IRRBB, interest rate risk in the banking book, has six shock tests. It is issued, with no start date yet.
N110a: Old notes say it began in April twenty nineteen. It still has no start date.
N111: Three tools, three questions: gap watches this year's profit, duration watches net worth, and simulation models both.
N112: Simulation means computer models of future rates. Static simulation uses today's balance sheet; dynamic adds future rate paths, curve shapes and new business.
N114: Does gap analysis catch early loan repayments, or a curve that steepens?
(pause 3 seconds)
N115: Neither. Gap misses options, basis risk, timing inside a bucket and curve twists. Simulation can model them.

**Close**
N119: One mixed case. A bank runs a negative gap, and deposit rates jump more than its loan benchmarks. Which two risks hit?
(pause 4 seconds)
N120: Gap risk, because more deposits reprice upward. And basis risk, because the deposit rates rose by more. Both cut NII.
N120a: Now one full case, built the way today's papers set it: every middle figure is yours to find.
N120b: Coastal Bank has a total balance sheet of fifteen thousand crore. Items not rate-sensitive: two thousand two hundred crore of assets, sixteen hundred crore of liabilities.
N120c: Step one: work out RSA, RSL, and the gap.
(pause 8 seconds)
N120d: Fifteen thousand minus two thousand two hundred: twelve thousand eight hundred crore of RSA. Fifteen thousand minus sixteen hundred: thirteen thousand four hundred of RSL. The gap is minus six hundred crore.
N120e: Step two: rates fall fifty basis points for a full year. What is the change in NII?
(pause 8 seconds)
N120f: Fifty basis points is zero point five zero per cent. Six hundred times zero point five zero per cent: three crore. A negative gap and a cut: NII rises three crore.
N120g: Step three: interest earned was one thousand one hundred twenty crore, but forty crore of it is unpaid interest on new NPAs. Interest paid, seven hundred eighty. Pause the video and work it through: find NII, and the step-two change in per cent.
(pause 10 seconds)
N120h: One thousand one hundred twenty minus forty: one thousand eighty earned. Minus seven hundred eighty: NII three hundred crore. Three divided by three hundred, times one hundred: plus one per cent.
N120i: Step four: this question asks for NIM on average earning assets. Opening, eleven thousand five hundred crore; closing, twelve thousand five hundred. Work out NIM. Stop the video here if you'd like to press the keys yourself.
(pause 10 seconds)
N120j: Average: eleven thousand five hundred plus twelve thousand five hundred, divided by two, twelve thousand crore. Three hundred divided by twelve thousand, times one hundred: two point five per cent.
N120k: Two traps avoided: the forty crore came out first, and because the question named earning assets, we used their average, not the fifteen thousand crore balance sheet.
N120l: Now seven questions the way past papers put them: statements to judge, a which-is-not, and numericals with no options.
N120m: First, three statements on basis risk. Statement one: it covers off-balance-sheet items too. Statement two: it arises when benchmarks move by different magnitudes. Statement three: basis risk arises only when assets and liabilities have different maturities. Which are true?
(pause 6 seconds)
N120n: The first two. Different maturities point to gap or yield curve risk, not basis risk.
N120o: Two: which of these is not rate-sensitive in a one-year gap table, a six-month Treasury Bill, a cash credit loan on a floating rate, a one-year term deposit, or a current deposit?
(pause 5 seconds)
N120p: The current deposit. It pays no interest, so it sits outside the gap.
N120q: Third, no options: RSA six thousand crore, RSL seven thousand five hundred crore, rates rise seventy-five basis points for a year. Pause if you want to key it in: what is the change in NII?
(pause 10 seconds)
N120r: Minus eleven crore twenty-five lakh. The gap is minus fifteen hundred, times zero point seven five per cent, and a rise hurts a negative gap.
N120s: Fourth, no options: interest earned six hundred forty crore, interest paid four hundred, earning assets eight thousand two hundred at the start of the year and seven thousand eight hundred at the end. Pause the video if you need a moment: what is NIM on average earning assets?
(pause 10 seconds)
N120t: Three per cent. NII is two hundred forty; average earning assets, eight thousand; two hundred forty over eight thousand, times one hundred.
N120u: Five: depositors close their term deposits early to re-book at higher rates. Which source of rate risk?
(pause 5 seconds)
N120v: Embedded option risk: the depositor's choice to break the deposit, used when it suits the depositor.
N120w: Six: gap analysis ignores all of these except one, timing inside a bucket, basis risk, customer options, or mismatches between buckets. Which one does it measure?
(pause 6 seconds)
N120x: Mismatches between buckets. That is what a gap table measures; the other three it cannot see.
N120y: Seven: a positive gap of five hundred crore, starting NII two hundred fifty crore, rates up one per cent for the year. What is the change in NII, in per cent?
(pause 8 seconds)
N120z: Plus two per cent. NII rises five crore, and five over two hundred fifty, times one hundred, is two.
N121: Before the board fills in, say the five things today's rate-risk class added, one by one.
[MIND MAP ON SCREEN: rate-risk branch with 5 empty boxes]
(pause 5 seconds)
N122: Six sources, the repricing gap, the change in NII, NIM with the reversal, and earnings at risk.
[MIND MAP ON SCREEN: fill "Sources · Gap · ΔNII · NIM · EaR"]
N124: One practice sum before next class: RSA three thousand two hundred crore, RSL four thousand crore, rates fall one per cent. Find the gap and the change in NII.
N125: And next class asks two things: what happens to net worth itself when rates move, and how fast lending rates follow.
N126: That covers the sources of rate risk, the gap, and the margin. Next class, Mr. Venkat measures what a rate move does to net worth itself.

### Class D06

**Warm-up**
N001: Bengaluru, South Bank's treasury floor, first week of December twenty twenty-six. RBI's Monetary Policy Committee has just raised the repo rate by half a per cent, to six per cent, and Mr. Venkat has two urgent questions on his screen.
N002: First, a quick warm-up from last class: rate-sensitive assets, RSA, three thousand two hundred crore; rate-sensitive liabilities, RSL, four thousand crore; rates fall one per cent. Pause if you want to work it out: what is the repricing gap?
(pause 8 seconds)
N003: Minus eight hundred crore: three thousand two hundred minus four thousand. More liabilities reprice than assets.
N004: And the change in net interest income, NII: minus eight hundred times minus one per cent gives plus eight crore. A negative gap gains when rates fall.
N005: One more from the bond classes. Market yields rise. What happens to a bond's price, and which bond falls more?
(pause 4 seconds)
N006: The price falls, and the bond with the longer duration falls more. Keep that see-saw in mind; today a whole bank sits on it.

**Opening · One rate rise, two questions**
N007: Now look at Mr. Venkat's first question after that half-per-cent repo hike: what this rate rise does to the economic value of South Bank itself, its net worth.
N008: His second question comes from Sahana at Bengaluru branch, where two borrowers have already called to ask when their loan rates go up.
N010: Mrs. Lakshmi's home loan follows the repo rate. Nellore Rice Mills has a term loan on South Bank's own one-year marginal cost of funds based lending rate, MCLR. Whose rate moves first?
(pause 4 seconds)
N011: Keep your guess. We solve the net worth question first, and the two borrowers get their answer in chapter four.

**Chapter 1 · From profit to net worth: the duration gap**
N012: Last class measured this year's profit, with the repricing gap. That is the earnings view.
[MIND MAP ON SCREEN: Module D map, branch "Interest rate risk" with "Earnings view: gap, NII" filled [F1]]
N013: Today we take the economic value view: what the bank is worth at today's rates. Its tool is duration gap analysis, DGA.
[MIND MAP ON SCREEN: add node "Economic value view: DGA → MVE" [F1]]
N014: RBI asks every commercial bank to run both the repricing gap and the duration gap on its whole balance sheet, branches abroad included.
N014a: And any currency that is five per cent or more of the bank's assets or liabilities gets its own separate analysis.
N015: One paper asked which method RBI uses for the sensitivity of the market value of equity. Duration gap analysis.
N016: In statement questions the examiner swaps the two. Earnings and NII belong to the repricing gap. Net worth and market value of equity, MVE, belong to the duration gap.
N017: The measuring stick is modified duration: roughly how many per cent a value changes when rates move one per cent, a hundred basis points.
N018: A bond with a modified duration of four loses about four per cent of its value if rates rise one per cent.
N019: From the bond class: modified duration is Macaulay duration, the cash-flow-weighted average time to get your money back, divided by one plus the yield.
N020: Now put the bank on the see-saw. On the left sit its assets, with their average modified duration: MDA, the modified duration of assets.
N021: On the right sit its liabilities, with MDL, the modified duration of liabilities. Rate-sensitive items off the balance sheet, like interest rate swaps that trade fixed interest for floating, join the side they belong to.
N022: So is the duration gap simply MDA minus MDL?
(pause 3 seconds)
N023: Not quite. Liabilities are smaller than assets, because net worth fills the rest. So liability duration is first weighted by RSL divided by RSA.
N024: Duration gap equals MDA minus RSL over RSA times MDL. RBI calls it the modified duration gap, MDG.
N025: South Bank's figures: RSA ten thousand crore, MDA three point two zero years; RSL nine thousand crore, MDL one point five zero years.
N026: Key in nine thousand, divide, ten thousand: zero point nine. Times one point five zero: one point three five.
N027: Three point two zero minus one point three five: one point eight five years. That is South Bank's duration gap.
N028: Skip that weight and you get one point seven zero. That wrong answer is always waiting among the options.
N029: Some exam cases print total assets and total liabilities instead. Then the weight is total liabilities over total assets; the method is the same.
N030: Total assets fifteen hundred crore, liabilities thirteen hundred fifty, asset duration two years, liability duration one and a half.
N031: Thirteen fifty over fifteen hundred: zero point nine. Times one and a half: one point three five. Two minus one point three five: zero point six five years.
N032: The duration gap formula, with its weight, came more than once in the June twenty twenty-six papers. When a case printed both, with total assets and liabilities next to the durations, the recalled key used total liabilities over total assets.
N033: Your turn. RSA eight thousand crore, MDA two point eight zero; RSL seven thousand two hundred, MDL one point two zero. What is the duration gap?
(pause 15 seconds)
N034: One point seven two years. Seven thousand two hundred over eight thousand is zero point nine; times one point two zero, one point zero eight; two point eight zero minus that.

**Chapter 2 · What the gap does to net worth**
N035: South Bank's gap is plus one point eight five: its assets last longer than its liabilities. When rates rise, does net worth rise or fall?
(pause 3 seconds)
N036: It falls. Long assets lose more value than short liabilities, so the cushion between them, the equity, shrinks.
N037: RBI's formula: the change in equity equals minus the duration gap, times RSA, times the change in rate.
N038: Equity here means net worth. The rate change goes in as a per cent: two hundred basis points is two per cent.
N039: Try the standard shock, two hundred basis points up. One point eight five times ten thousand, times two per cent, gives three hundred seventy.
N040: With the minus sign, South Bank's net worth loses three hundred seventy crore of value. Out of one thousand crore, that is thirty-seven per cent.
N041: A second route gives the same answer. Modified duration of equity, MDOE, is the duration gap times leverage, where leverage is RSA divided by equity.
N042: Ten thousand divided by one thousand gives leverage of ten. One point eight five times ten is eighteen point five, and times two per cent gives thirty-seven per cent again.
N043: So for a per cent answer, take minus MDOE times the rate change. For rupees, take that per cent of net worth.
N044: Exams often shorten it to MDE, modified duration of equity. If the case gives total assets, leverage is total assets over equity, and the steps do not change.
N045: Say MDE is nine point four five and rates rise one hundred fifty basis points. Nine point four five times one point five gives fourteen point one seven five, rounded to fourteen point one eight per cent down.
N046: Watch two slips. One hundred fifty basis points is one point five per cent, never fifteen. And check the direction: a rate fall with a positive gap lifts net worth.
N047: This whole chain, gap, leverage, MDE and the rupee hit to equity, has come as a five-mark case.
N048: Does that three-hundred-seventy-crore fall hit South Bank's profit and loss account this year?
(pause 3 seconds)
N049: No. The banking book is held at cost, not marked to market, meaning not revalued daily to market prices. This is a fall in economic value, not an accounting loss.
N050: You met the outlier line last class: a two-hundred-basis-point shock that cuts the banking book's value by more than twenty per cent of net worth.
N051: RBI allows book values for a simple version, though market values are better. Where an item's duration is not worked out, the middle of its time bucket stands in.
N052: One limit to remember. Modified duration is a straight-line estimate, good for small, parallel rate moves. Big shocks, yield-curve twists, and early loan repayments slip past it.
N053: Quick check. A positive duration gap, and rates fall. What happens to net worth?
(pause 3 seconds)
N054: It rises. Asset values climb more than liability values.

**Chapter 3 · How a repo move reaches a borrower**
N055: Now Sahana's borrowers. How fast a rate move reaches a loan depends on its benchmark: the reference rate the loan is priced over.
N056: A floating rate is the benchmark plus a spread. And no loan linked to a benchmark may be priced below it.
N057: Four benchmarks, in order. BPLR, the benchmark prime lending rate, ran for loans up to June twenty ten. Only old loans still sit on it.
N058: Base Rate, from July twenty ten to March twenty sixteen. One base rate per bank, reviewed at least every quarter.
N059: MCLR, the marginal cost of funds based lending rate, came for floating rupee loans from April twenty sixteen.
N060: And EBLR, the external benchmark based lending rate, started from October twenty nineteen for retail and small business loans.
N061: A floating loan sanctioned in May twenty fifteen. Which benchmark priced it?
(pause 4 seconds)
N061a: The Base Rate. It ran from July twenty ten until MCLR took over in April twenty sixteen.
N062: MCLR has four parts: marginal cost of funds; negative carry on CRR, the cash reserve ratio; operating costs; and a tenor premium.
[MIND MAP ON SCREEN: node "MCLR: four parts" [F16]]
N063: Marginal cost of funds weights the cost of borrowings at ninety-two per cent and the return on net worth at eight.
N064: That eight per cent matches the common equity a bank holds with its conservation buffer: five and a half plus two and a half per cent.
N065: Cash kept with RBI as CRR earns nothing, and only the remaining ninety-seven rupees out of every hundred can be lent out, so the bank adds a negative carry: required CRR times the marginal cost of funds, divided by one minus CRR.
N066: Operating costs leave out services charged separately. The tenor premium pays for a longer commitment, and it is the same for every kind of loan.
N067: Banks publish MCLR every month for five periods: overnight, one month, three months, six months, and one year.
N068: On top sits a spread: business strategy plus a credit risk premium, neither below zero.
N069: For an existing borrower, the spread can rise only if the borrower's credit profile worsens, after a full review. Market moves are no reason.
N070: The reset period is one year or less, matching the MCLR period. The rate on the first disbursement date holds until the next reset.
N071: That wraps up MCLR. Because MCLR follows each bank's own funding costs, RBI's moves reached borrowers slowly, and that is why EBLR came.
N072: All floating personal and retail loans, and floating loans to micro and small enterprises, from October twenty nineteen; medium enterprises from April twenty twenty.
N073: Four external benchmarks are allowed: the repo rate, the three-month or six-month Treasury Bill yield, or another market rate published by FBIL, Financial Benchmarks India.
N074: One benchmark for one loan category in a bank, and a reset at least once in three months. Not daily, not yearly.
N075: The credit risk premium changes only on a big change in the borrower's credit assessment. Other parts of the spread change once in three years.
N076: Since October twenty twenty-five, a bank may cut those other parts earlier, to keep a customer.
N077: Some loans need no benchmark at all: loans against the customer's own deposits, loans to the bank's own staff, and fixed-rate loans above three years, among others.
N078: At a reset on a personal loan paid by EMI, equated monthly instalments, the borrower chooses a higher EMI, a longer tenor, both, or prepaying, so unpaid interest never keeps piling onto principal.
N078a: Offering a switch to a fixed rate at reset became optional from October twenty twenty-five.
N079: Old MCLR or base rate borrowers may move to EBLR, paying only reasonable costs, at the rate a new loan of that kind would get.
N079a: In August twenty twenty-six, RBI proposed simpler rules for loan rates. That is a draft only; today's rules stand.

**Chapter 4 · The two borrowers, and one full case**
N080: Back to the opening question. Mrs. Lakshmi's home loan is the repo rate plus a spread of two point six five per cent, reset every quarter.
N081: Repo was five point five zero, so she paid eight point one five. Now repo is six: eight point six five per cent from her next reset, within three months.
N082: Nellore Rice Mills is on South Bank's one-year MCLR. Borrowings cost South Bank six point two zero per cent; return on net worth, twelve.
N083: Follow the keys: six point two, times, ninety-two, per cent: five point seven zero four. Twelve, times, eight, per cent: zero point nine six. Add them for a marginal cost of funds of six point six six four.
N084: With CRR at three per cent, negative carry is three times six point six six four, divided by ninety-seven, which rounds to zero point two one.
N085: Add operating costs, zero point five five, and the tenor premium, zero point three zero. One-year MCLR is seven point seven two per cent.
N086: The loan was first disbursed on the first of April at seven point seven two plus a spread of one point two eight: nine per cent.
N087: Even if South Bank raises its MCLR this month, Nellore Rice Mills stays at nine per cent until its reset next April.
N088: So repo-linked loans feel RBI's move within three months, while MCLR loans wait for their reset date.
[MIND MAP ON SCREEN: node "EBLR: reset ≤ 3 months · MCLR: reset ≤ 1 year" [F22, F25]]
N089: Now a full case at Coastal Bank. No figure in the middle is given; you find each one.
N089a: Coastal Bank: total assets two thousand five hundred crore, total liabilities two thousand two hundred fifty. Asset duration three point four zero years, liability duration one point six zero. Rates rise one hundred fifty basis points.
N089b: Step one: find equity and the liability weight.
(pause 5 seconds)
N089c: Two thousand five hundred minus two thousand two hundred fifty: equity two hundred fifty crore. Two thousand two hundred fifty over two thousand five hundred: zero point nine.
N089d: Step two: find the duration gap. Give the keys a go yourself before I go on.
(pause 6 seconds)
N089e: Zero point nine times one point six zero: one point four four. Three point four zero minus one point four four: one point nine six years. One point eight zero means the weight was skipped.
N089f: Step three: find leverage and MDE.
(pause 5 seconds)
N089g: Two thousand five hundred over two hundred fifty gives leverage ten. One point nine six times ten gives MDE nineteen point six.
N089h: Step four: find the per cent change in equity value.
(pause 5 seconds)
N089i: Nineteen point six times one point five: twenty-nine point four. A positive gap and a rise: equity value falls twenty-nine point four per cent.
N089j: Step five: find the fall in rupees, and check it a second way. Try it on the calculator; stop the video if you need longer.
(pause 6 seconds)
N089k: Two hundred fifty times twenty-nine point four per cent is seventy-three point five crore down. Check: one point nine six times two thousand five hundred, times one point five per cent, gives the same seventy-three point five.
N089l: If this were its banking book, at the two-hundred-basis-point shock, nineteen point six times two is thirty-nine point two per cent, past the twenty per cent outlier line. Still a fall in value, not a booked loss.

**Close**
N090: Now seven questions the way past papers put them: a which-is-not, numericals with no options, a short case, and statements to judge.
(pause 3 seconds)
N091: First, four statements on duration gap analysis. One: it measures economic value. Two: it weights liability duration. Three: it captures big shocks and early repayments well. Four: a positive gap means net worth falls when rates rise. Which one is not true?
(pause 6 seconds)
N092: The third. Modified duration holds for small, parallel moves; it misses big shocks and early repayments.
N093: Second, no options. Total assets four thousand crore, total liabilities three thousand six hundred, asset duration two point five zero, liability duration one point two zero. Pause if you want to key it in: what is the duration gap?
(pause 10 seconds)
N094: One point four two years. Three thousand six hundred over four thousand, zero point nine; times one point two zero, one point zero eight; two point five zero minus that.
N095: Third, no options. MDE is eight point four zero, and rates jump one hundred twenty-five basis points. Pause if you want to key it in: what is the per cent fall in equity value?
(pause 8 seconds)
N096: Ten point five per cent. One hundred twenty-five basis points is one point two five per cent, and eight point four times one point two five is ten point five.
N097: Fourth, a short case. Total assets sixteen hundred crore, liabilities fourteen hundred, duration gap one point five zero. Rates fall one hundred basis points. Pause if you want to work it out: what is the rupee change in equity?
(pause 10 seconds)
N098: Plus twenty-four crore. Equity is two hundred, leverage eight, MDE twelve, so a one per cent fall lifts equity twelve per cent, or twenty-four crore.
N099: Fifth, three statements. One: MCLR has four parts, negative carry on CRR among them. Two: EBLR loans reset at least once in three months. Three: a bank may never cut other EBLR spread parts before three years. Which are correct?
(pause 6 seconds)
N100: The first two. Since October twenty twenty-five, other spread parts may be cut early to keep a customer.
N101: Sixth. Which of these must be priced over an external benchmark? A fixed-rate loan for five years, a loan against the customer's own deposit, a floating-rate loan to a medium enterprise, or a loan to a staff member?
(pause 5 seconds)
N102: The floating loan to the medium enterprise, on an external benchmark since April twenty twenty. The other three are exempt.
N103: Seventh. Which is not a period for which MCLR must be published: overnight, three months, one year, or three years?
(pause 5 seconds)
N104: Three years. The five required are overnight, one month, three months, six months and one year; longer ones are optional.
N105: Four things went up on the board today. Say each one aloud before I point to it.
[MIND MAP ON SCREEN: rate-risk branch with 4 empty boxes]
(pause 5 seconds)
N106: Duration gap with its liability weight; the change in equity in per cent and rupees; MCLR's four parts and yearly reset; and EBLR's external benchmark with its three-month reset.
[MIND MAP ON SCREEN: fill "DGAP · ΔE / MDE · MCLR · EBLR"]
N107: Before next class, try this practice sum: RSA five thousand crore, MDA three years; RSL four thousand crore, MDL one year. Find the duration gap, and the change in equity if rates rise one per cent.
N108: And for next class: South Bank's gap is too wide. Should it reshape its balance sheet, or hedge with derivatives?
(pause 4 seconds)
N109: A rate move now carries two price tags: one on net worth, and one on every floating loan. Next class, Mr. Venkat decides what to do about them.

## The questions
6. (D05) 5-mark case study on Net Interest Margin (NIM) calculation using NII and average earning assets
22. (D05) Case study on ALM repricing gap (RSA - RSL) and impact of interest rate change on NII
69. (D05) What is the risk that interest rates of different assets, liabilities, and off-balance-sheet items change in different magnitudes called?
85. (D05) What is the difference between RSA and RSL called?
182. (D05) Rate Sensitive Assets (RSA) and Rate Sensitive Liabilities (RSL)
193. (D05) Definition of basis risk
272. (D05) Net Interest Margin (NIM) calculation
308. (D05) Net Interest Margin direct 5-mark calculation [figures: 5 marks]
511. (D05) Risk that interest rates on different assets, liabilities, and off-balance sheet items change by different magnitudes
525. (D05) Numerical questions on Net Interest Margin (NIM). [figures: 1-2 marks]
555. (D05) Direct 5-mark numerical question on Net Interest Margin (NIM). [figures: 5 marks]
570. (D05) Case study on Rate Sensitive Assets (RSA) and Rate Sensitive Liabilities (RSL).
578. (D05) Three questions on Net Interest Income (NII). [figures: 3 questions]
585. (D05) Case studies on Net Interest Margin (NIM) and Net Interest Income (NII).
606. (D05) Question on Net Interest Margin (NIM).
618. (D05) Question on Basis Risk.
669. (D05) Case study on Net Interest Margin (NIM).
690. (D05) Five-mark case study on Net Interest Margin (NIM) and Net Interest Income (NII). [figures: 5 marks]
705. (D05) Case study on Net Interest Income (NII) sensitivity and repricing gap (RSA - RSL).
729. (D05) Questions on Net Interest Margin (NIM) and Net Interest Income (NII).
803. (D05) Question on impact on Net Interest Margin (NIM) when interest rates increase or decrease on Cash Credit loans and call market borrowings/deposits.
830. (D05) Questions on RSA and RSL gap analysis
857. (D05) Question on RSA and RSL positive and negative gap
872. (D05) Question on gap / mismatch risk (RSA and RSL)
888. (D05) Question on gap or mismatch risk between short-term liabilities and long-term assets
953. (D05) Numerical on RSA/RSL interest rate gap and effect of rising interest rates on NII
1003. (D05) Risk report case study Q2: Which risk is indicated by interest rate movements affecting bank earnings?
1055. (D05) Question on basis risk
1059. (D05) Question on gap / mismatch risk
1213. (D05) Calculate Net Interest Income (NII) for ABC Bank given interest earned and interest paid. [figures: Interest income Rs 960 crore; interest expense Rs 600 crore; avg earning assets Rs 4,800 crore]
1214. (D05) Calculate Net Interest Margin (NIM) for ABC Bank based on average interest-earning assets. [figures: NII Rs 360 crore; avg interest-earning assets Rs 4,800 crore]
1255. (D05) Identify correct statements regarding Basis Risk.
1261. (D05) A company borrows USD 50 million for 5 years and uses it to extend a 10-year loan of USD 15 million; what risk does this illustrate? [figures: USD 50M for 5 years; USD 15M loan for 10 years]
1340. (D05) A bank has RSA of Rs 6,000 cr and RSL of Rs 7,500 cr in a repricing bucket. Calculate the NII impact of a 100 bps interest rate increase. [figures: RSA = Rs 6,000 cr; RSL = Rs 7,500 cr; Rate change = +100 bps]
1385. (D05) A bank funds assets linked to the 364-day T-Bill rate with liabilities linked to the 182-day T-Bill rate. What risk does it face? [figures: 182-day T-Bill liabilities; 364-day T-Bill assets]
1438. (D05) Which risks are included under market risk (interest rate risk affecting prices, pricing risk, foreign currency risk)?
1457. (D05) What is the risk that interest rates on different assets and liabilities may change by different magnitudes called?
1461. (D05) What risk occurs when a change in the shape of the yield curve affects a bank's Net Interest Income?
1487. (D05) Which statements about basis risk are correct (different magnitudes of rate change, fairly high in banks, favourable basis shift expands NII)?
1521. (D05) Which risks are encompassed within market risk (interest rate risk, pricing risk, foreign currency risk)?
1539. (D05) Question involving Risk Sensitive Assets (RSA) divided by Net Worth.
1599. (D05) Case study on Interest Rate Sensitivity.
1767. (D05) Question on Risk Sensitive Assets (RSA) and Risk Sensitive Liabilities (RSL).
1779. (D05) Question on the definition of Basis Risk.
1943. (D05) Impact of rising interest rates on an asset-sensitive vs liability-sensitive bank/branch
1962. (D05) Interest rate (ROI) chargeable on an advance/export shipment for 9 months [figures: 9 months]
1987. (D05) Components covered under Market Risk (interest rate risk on prices, equity/pricing risk, foreign currency risk)
2007. (D05) Type of interest rate risk when rates on different assets and liabilities change by different magnitudes
2016. (D05) Risk arising when loan interest rates and deposit interest rates change in different proportions
2017. (D05) Question on Net Interest Income (NII)
2021. (D05) Question on interest rate risk
2023. (D05) Which risk does a bank face when a 2-year asset is financed by a 6-month liability? [figures: 2-year asset; 6-month liability]
2081. (D05) Risk when interest rates on assets and liabilities do not change by the same magnitude
2110. (D05) Risk arising when a 2-year asset is financed by a 6-month liability [figures: 2-year asset; 6-month liability]
2138. (D05) Question on yield curve risk
2183. (D05) What is the risk called when interest rates on assets, liabilities, and off-balance-sheet items change by different magnitudes?
2191. (D05) Risk that interest rates on assets and liabilities change in different magnitudes
2299. (D05) Compute Rate-Sensitive Assets (RSA) and Rate-Sensitive Liabilities (RSL) from total balance sheet size and non-sensitive items. [figures: Total assets/liabilities Rs 13,800 cr; non-sensitive assets Rs 800 cr; non-sensitive liabilities Rs 1,200 cr]
2351. (D05) Case study on Net Interest Income (NII): calculate percentage change in NII when interest rates decline by 1% and by 0.05%. [figures: 1% decline; 0.05% decline]
2363. (D05) How are Rate-Sensitive Assets (RSA) and Rate-Sensitive Liabilities (RSL) defined?
2376. (D05) Premature closure of term deposits gives rise to which type of interest rate risk?
86. (D06) What is the formula for Duration Gap (D-Gap)?
231. (D06) RBI-recommended method to measure sensitivity of market value of equity to interest rate changes
341. (D06) Gap, D-Gap & profitability case study: RSA 800, RSL 1,000, Total assets 1,500, Avg earning assets 1,350, Liabilities 1,350, DA 2.0, DL 1.5, NII 45, Net profit 15 [figures: 800; 1000; 1500; 1350; DA 2.0; DL 1.5; NII 45; NP 15]
808. (D06) Five-mark case study on Duration Gap (DGAP), RSA/RSL weight, leverage, and modified duration of equity [figures: Net worth 54]
842. (D06) Question on Duration Gap (DGAP) analysis
959. (D06) Five-mark case study on DGAP, Leverage, Modified Duration of Equity (MDE), and impact on equity [figures: 5 marks]
962. (D06) Formula for Duration Gap (DGAP)
1311. (D06) Case study (Bank Z): Calculate the percentage impact on equity value for a 1.5% (150 bps) increase in interest rates. [figures: Modified duration of equity = 9.45; Interest rate shock = +1.5% (150 bps)]
2269. (D06) Under RBI standards, which method measures sensitivity of Market Value of Equity (MVE) to interest rate changes?
