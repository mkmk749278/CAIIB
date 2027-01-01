# Write the notes of one class: CAIIB Bank Financial Management · class B03: Mean, Variance, Standard Deviation and Volatility on a Basic Calculator · 2027-01-01 20:23 IST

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
"id": "B03", "video" and "rule" exactly as: {"video": "DCGtgzPS73o", "rule": "Rules as at 31 December 2026"}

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
[0] Picture two bank branches over five days, both with the exact same average daily cash shortfall of five thousand rupees. Branch A's days are four, six, five, three and seven thousand.
[14] Branch B's days are one, nine, two, ten and three thousand. Same average, five thousand. So is their risk the same, or is one branch riskier? Make your call.
[31] If you picked Branch B because it swings wider, you're right, and in ten minutes you'll put an exact number on it using just a basic calculator, which also answers last class's closing question. Mean, variance, standard deviation and volatility have appeared in seven of the last eight exam cycles, including five-mark case studies in December twenty twenty-six.
[55] Keep a pen handy, and your basic twelve-digit calculator, the only kind the exam allows. Whenever I ask you to try a step, pause the video and work it yourself, because watching isn't the same as pressing the keys.
[70] First, two quick checks from earlier in Module B. A stress test moves only interest rates, nothing else. Sensitivity or scenario?
[84] Sensitivity, one variable. And what covers an unexpected loss, provisions or capital?
[95] Capital. Hold on to that. To size the unexpected, a bank needs to know how much things swing. That's today.
[102] An easy warm-up before we score Branch A and Branch B. A branch has cash shortfalls of four and six thousand rupees on two days. Average?
[116] Five thousand. Four plus six is ten, divided by two is five. You've just done the first step of everything today.
## Opening
## Chapter 1 · Mean and deviation
[126] Start with Branch A's five days: four, six, five, three and seven thousand. First step is the mean. What is the mean of four, six, five, three and seven?
[139] Five. Watch the keys. Four, plus six, plus five, plus three, plus seven, equals twenty-five. Divide by five, equals five.
[149] The mean is just the sum divided by how many values there are. We call that count n. Here, n is five.
[156] Now, each value's distance from the mean is its deviation. Value minus mean. Let's build a table in your notebook. Three columns. Value, deviation, square.
[168] Four minus five is minus one. Six minus five, plus one. Five minus five, zero. Three minus five, minus two. Seven minus five, plus two.
[179] Now add up those five deviations. What do you get?
[186] Zero. Minus one, plus one, zero, minus two, plus two. Always zero. The pluses and minuses cancel. That's true for every set of numbers.
[197] So we can't just average the deviations to measure the swing. We'd always get zero. The fix is to square them. A square is never negative.
[206] Two quick checks before we square anything. Mean of ten, twenty and thirty?
[216] Twenty, sixty divided by three. Second. The deviations of any set of values add up to what?
[227] Zero. Always.
[229] Deviation is value minus mean, and the deviations always add to zero. That zero is why we need the next step.
## Chapter 2 · Variance and standard deviation, on the calculator
[238] Since deviations always add to zero, we move to squaring.
[245] Back to Branch A's table: what is minus one squared?
[252] One. On the calculator, one times one equals one. Even for minus one, you square it as one times one. The sign goes away.
[261] Next, one times one is one; zero squared is zero; two times two is four; and two times two again is four. Add those five squares: one plus one plus zero plus four plus four gives what?
[279] Ten. Write it at the bottom of the column. Now the key idea. Variance is the average of the squared deviations. So ten divided by n, five, equals two.
[291] Once more, slower: variance is the average of the squared deviations.
[296] Now watch the unit. If the shortfalls are in thousands of rupees, what is the unit of this variance, two?
[307] Thousands of rupees, squared. Rupees squared means nothing at the branch, so watch the classic slip of calling it two thousand rupees. Variance always sits in squared units.
[318] Watch how the examiner frames this: one favourite trap is asking for the definition of variance and slipping the words "square root" into an option, or asking for the typical swing in rupees when only variance is given.
[331] Keep the contrast sharp: variance has no square root and sits in squared units; standard deviation takes the square root and brings you back to rupees or per cent. And note one quirk: when a variance is a fraction below one, its square root is actually larger than the variance.
[349] So we take the square root to come back to rupees. That is the standard deviation, SD, also called sigma. Enter two, then press root.
[358] About one point four one. So Branch A's shortfall typically swings about one point four thousand rupees from its average.
[365] Now Branch B, and I'll go faster. Mean is five. Deviations: minus four, plus four, minus three, plus five, minus two.
[374] Squares: sixteen, sixteen, nine, twenty-five, four. You finish it: add them, divide by five, then press root. Try it on the calculator; stop the video if you need longer.
[397] The squares add to seventy. Seventy divided by five is fourteen, the variance. Take the square root of fourteen for an SD of about three point seven four.
[407] Now come back to our opening branch puzzle, where both branches averaged five thousand. Branch B's SD is three point seven four thousand, while Branch A's is one point four one thousand, so Branch B swings more than twice as much.
[423] That is why SD measures risk: it is the typical size of the swing around the average.
[429] Now your turn alone. A bond's returns over five months, in per cent, are three, minus two, four, one, and minus one. Find the mean, the variance and the SD; pause the video and use the three-column table.
[460] Check. Sum is five, mean one. Deviations: two, minus three, three, zero, minus two. Squares: four, nine, nine, zero, four.
[474] Sum twenty-six. Divide by five for a variance of five point two. Press root for an SD of about two point two eight per cent. If you got two point two eight, well done.
[487] If you got two point five five, you divided by four, not five. That's the sample formula, n minus one. It's used when your numbers are only a sample. The exam usually gives the full set and expects n. Divide by n minus one only if the question says sample.
[505] A shortcut, for when the mean isn't a round number. Variance equals the mean of the squares, minus the square of the mean.
[513] Try it on those same five bond returns: three, minus two, four, one, and minus one. Their squares are nine, four, sixteen, one and one, adding to thirty-one. Divide by five for six point two, minus the mean squared, one, giving five point two. Same answer.
[533] One more form that appeared in June twenty twenty-six: returns with probabilities, instead of equal-weight observations.
[541] When outcomes come with probabilities that add to one, multiply each return by its probability and add them for the expected return; then multiply each squared deviation by its probability and add them for the variance.
[554] The reason is simple: a likely scenario should pull the average and the spread more than a rare one, so we weight by probability instead of dividing by n.
[566] Example: an investment earns eighteen percent in a boom with probability zero point two, and eight percent in a slowdown with probability zero point eight.
[575] Expected return: eighteen times zero point two is three point six, plus eight times zero point eight is six point four, total ten percent.
[584] Deviations from ten are plus eight and minus two; their squares are sixty-four and four.
[591] Now weight each square by its probability: sixty-four times zero point two is twelve point eight, and four times zero point eight is three point two. Together they give a variance of sixteen per cent squared, and its square root is an SD of four per cent.
[607] Watch the trap: do not divide by two after multiplying by probabilities, because the probabilities already sum to one.
[615] The same table method works whether the exam gives monthly bond returns, yearly cash inflows, or a table of daily stock prices.
[623] Try two on your own. A set has a variance of nine per cent squared. What is the SD?
[634] Three per cent, the square root of nine. Second. Two portfolios have the same average return, one with an SD of four and the other six. Which is less risky?
[649] The one with an SD of four: same return, smaller swing.
[653] Hold that pair in one line: variance is the average of squared deviations in squared units, and SD is its square root, back in real units.
[665] Stretch your fingers. Halfway.
## Chapter 3 · Choosing on mean and variance, and the bell curve
[668] Now let's use mean and SD to choose between two portfolios.
[676] Here is a case the exam likes. Portfolio P earns ten per cent on average, with an SD of five. Portfolio Q earns fifteen per cent, with an SD of nine. Which one gives less risk for each unit of return?
[698] Q earns more, while P swings less. Neither simple rule settles it because both mean and SD differ, so we divide.
[707] The coefficient of variation, CV for short, is SD divided by mean, meaning risk per unit of return. For P, five divided by ten is zero point five. For Q, nine divided by fifteen is zero point six.
[723] Lower is better, so P carries less risk for each unit of return. Keep the three decision rules together: same mean, pick the lower SD; same SD, pick the higher mean; both different, compare CV.
[737] Choosing a portfolio using the coefficient of variation came up in June twenty twenty-six.
[743] Watch a common slip: flipping the fraction to mean divided by SD and picking the higher number. Always keep SD on top, mean on the bottom, and pick the lower CV.
[754] Quick check. Two funds both have an SD of six; one earns eight per cent, the other twelve per cent. Which do you pick?
[766] Twelve. Same risk, higher return.
[768] Now the picture behind all of this. Many returns follow a bell shape, the normal curve. Most values sit near the mean, fewer far out, and it's the same on both sides.
[780] Here are three numbers to remember. About sixty-eight per cent of outcomes fall within one SD of the mean, about ninety-five per cent within two, and about ninety-nine point seven per cent within three.
[791] Say them with me. One, sixty-eight. Two, ninety-five. Three, ninety-nine point seven.
[799] Try it. Branch C's daily shortfall averages five thousand rupees with an SD of two thousand. On about ninety-five per cent of days, the shortfall lies between what two amounts?
[816] Two SDs is four thousand. Five minus four is one, and five plus four is nine, so between one thousand and nine thousand rupees on about ninety-five days in a hundred.
[827] One more idea, and we'll use it fully later in Module B. Risk managers care about one side only, the losses. That's one tail.
[836] This one side has a name in the exam, downside potential. It looks only at how much we can lose, not at the good days. Of the three ways to measure market risk, sensitivity, volatility and downside potential, it says the most, because the other two are already inside it.
[854] In the exam you'll be given the number of SDs for one tail: about one point six five for ninety-five per cent, and two point three three for ninety-nine per cent. Basel's nineteen ninety-six value-at-risk standard uses ninety-nine per cent, one-tailed.
[871] Two checks on the bell and portfolio choice. About what share of outcomes lies within one SD of the mean?
[882] About sixty-eight per cent. Second. Fund X has a mean of twenty and an SD of eight; Fund Y has a mean of ten and an SD of five. Which has less risk per unit of return?
[902] Fund X: eight divided by twenty is zero point four, while five divided by ten is zero point five, and zero point four is lower.
[911] Keep the choice rule tight: same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins.
## Chapter 4 · Volatility over time: the square root
[922] Now the most asked sum of the lesson: volatility over time.
[930] Volatility is simply the SD of returns over a period, whether a day, a month, or a year.
[936] In risk management, volatility means how widely a value swings around its average, and statistically we measure it by the standard deviation.
[945] So a share that moves between five hundred, five hundred and fifty and four hundred and sixty is more volatile than one that moves between five hundred, five hundred and five and four hundred and ninety-eight. Its values sit farther from the mean.
[959] Some papers describe it with other words. They say volatility joins two things. How strongly your position reacts when something moves. And how restless that something itself is.
[971] Think of the bank's dollars. A war begins somewhere, and the rupee jumps up and down for days. The restless rupee is one half. How many dollars the bank holds is the other half.
[982] Think about this first. A share's daily volatility is one per cent. Over a year of two hundred and fifty trading days, is its annual volatility two hundred and fifty per cent, or something much smaller? Make your call.
[1000] Smaller. Much smaller. Volatility doesn't grow with time. It grows with the square root of time.
[1006] Good days and bad days partly cancel, so the swings don't simply pile up. When daily moves are independent, variance adds up day by day, while SD grows with the square root of time.
[1018] So for one percent a day: two hundred and fifty, root, fifteen point eight one. Times one. About fifteen point eight percent a year. Not two hundred and fifty.
[1029] Once more, slower: multiply by the square root of the number of days.
[1033] Quick test. Over four days, does volatility double, or go up four times?
[1042] It doubles. The root of four is two.
[1046] Worked example: daily volatility is one point two per cent over two hundred and fifty trading days. Take the square root of two hundred and fifty, about fifteen point eight one, then multiply by one point two to get about eighteen point nine seven per cent.
[1062] Now backwards: annual volatility is twenty per cent over two hundred and fifty days, and we want the ten-day volatility. I'll start, you finish.
[1074] Ten days is ten out of two hundred and fifty of the year. Ten divided by two hundred and fifty is zero point zero four. Take the square root, then multiply by twenty; Give it a few seconds; pause if it helps.
[1097] Point zero four, root, point two. Times twenty, four percent. Another way: two hundred and fifty divided by ten is twenty-five, root five, and twenty divided by five is four. Same.
[1112] If you got zero point eight, you divided twenty by twenty-five. That's dividing by the days, not by their root. Always take the root first.
[1122] Now the move exams ask often: scaling many days down to one day. A forty-nine-day volatility is thirty-five per cent. What is the one-day volatility? Try it on your own.
[1141] Forty-nine, root, seven. Thirty-five divided by seven, five percent. Not thirty-five divided by forty-nine.
[1150] Scaling volatility down to one day and scaling daily volatility up to multi-day periods have appeared repeatedly across recent exams, right through December twenty twenty-six.
[1160] Watch how these typed, no-options questions catch people: never divide by the days themselves, and never drag in two hundred and fifty-two trading days when the question only asks you to go from sixty-four days to one day, where you only need the root of sixty-four.
[1176] So the three moves. Short to long, multiply by the root of the days. Long to short, divide by the root. And one year to n days, multiply by the root of n over the days in the year.
[1188] For the number of trading days in a year, always use the figure the question gives, often two hundred and fifty or two hundred and fifty-two, and sometimes three hundred and sixty-five. Never guess it.
[1200] And this rule isn't just for the exam. Basel's nineteen ninety-six market-risk rules let banks work out a short-period value at risk and scale it up to ten days by the square root of time.
[1212] Two checks on scaling. Daily volatility is zero point eight per cent. What is the sixteen-day volatility?
[1225] Three point two per cent, since the root of sixteen is four, and four times zero point eight is three point two. Second, true or false: variance grows with time, and SD grows with the square root of time.
[1242] True, when the days move independently.
[1245] Hold the scaling rule in one line: volatility scales with the square root of time, so take the root first, then multiply or divide.
[1255] Before our final practice round, let's work through a full branch case in today's exam style; pause the video whenever you want extra time on your calculator.
[1266] A borrower at your branch submits four-quarter cash inflows in lakh rupees for two units, plus summary data for a third.
[1274] We'll take the three units one by one so you can jot each set down cleanly without rushing.
[1279] Step one, Unit Alpha: its four-quarter cash inflows are thirteen, nineteen, twenty-one, and twenty-seven lakh rupees. Find Alpha's mean, variance, and SD.
[1307] Sum is eighty, divided by four gives a twenty lakh rupee mean. Deviations are minus seven, minus one, plus one and plus seven; their squares are forty-nine, one, one and forty-nine, adding to one hundred. Divide by four for a twenty-five lakh squared variance, then take the square root for a five lakh rupee SD.
[1329] Step two, Unit Beta: its four-quarter inflows are fourteen, twenty-four, thirty, and thirty-two lakh rupees. Find Beta's mean, variance, and SD.
[1355] Sum is one hundred, divided by four gives a twenty-five lakh rupee mean. Deviations are minus eleven, minus one, plus five and plus seven; their squares are one hundred and twenty-one, one, twenty-five and forty-nine, adding to one hundred and ninety-six. Divide by four for a forty-nine lakh squared variance, and the square root gives a seven lakh rupee SD.
[1379] Step three, Unit Gamma: it has a mean inflow of forty lakh rupees and a variance of one hundred and forty-four lakh squared. Derive Gamma's SD, compute the CV for all three units, and pick the unit with the lowest risk per rupee of inflow.
[1408] For Gamma, the square root of one hundred and forty-four gives a twelve lakh rupee SD. Now divide SD by mean: Alpha is five divided by twenty, zero point two five; Beta is seven divided by twenty-five, zero point two eight; Gamma is twelve divided by forty, zero point three zero. Unit Alpha wins with the lowest CV of zero point two five.
[1433] Step four: the borrower also pledges shares with a twenty-five-day volatility of fifteen per cent. Find the one-day volatility, then scale it to a nine-day period.
[1454] The square root of twenty-five is five, so fifteen divided by five gives three per cent one-day volatility. For nine days, the square root of nine is three, and three times three gives nine per cent.
[1466] Notice the slip that step three tests: Gamma has the highest mean at forty lakh rupees, yet its spread was given as variance in lakh squared, so you must take the square root before dividing by the mean.
## Mixed practice
[1479] Now a tight eight-question exam round to lock in your speed. One, the bell curve: a portfolio has a mean return of eight per cent and an SD of three per cent. Between what two returns do about sixty-eight per cent of outcomes lie?
[1501] Five to eleven per cent, eight minus three and eight plus three.
[1506] Two, statement form. Statement one: volatility is measured by the standard deviation. Statement two: standard deviation is in the same units as the data. Statement three: the coefficient of variation is the mean divided by the standard deviation. Which statements are correct?
[1531] One and two only. The coefficient of variation is the other way up: standard deviation divided by the mean.
[1538] Three, which of these is not true: A, deviations from the mean always add to zero; B, variance is in squared units; C, the standard deviation is always smaller than the variance; or D, dividing by n minus one gives the sample variance?
[1562] C is not true. When the variance is between zero and one, say zero point two five, its root, zero point five, is larger than the variance.
[1572] Four, a typed answer with no options; Stay on it a moment; stop me if you need longer. A treasury bond earns fourteen per cent with probability zero point six and four per cent with probability zero point four. Work out its expected return and its variance.
[1603] First, expected return: fourteen times zero point six is eight point four, and four times zero point four is one point six, giving ten per cent.
[1613] Next, variance: deviations from ten are plus four and minus six, so the squares are sixteen and thirty-six. Sixteen times zero point six is nine point six, plus thirty-six times zero point four is fourteen point four, giving twenty-four.
[1630] Five, typed. A bond's yearly volatility is twelve per cent, and the question sets the year at two hundred and twenty-five trading days. Work out its daily volatility.
[1649] Zero point eight percent. Two hundred and twenty-five, root, fifteen. Twelve divided by fifteen, zero point eight.
[1657] Six, typed. An equity index has a daily volatility of one point four per cent. Work out its one-hundred-day volatility.
[1674] Fourteen percent. One hundred, root, ten. One point four times ten, fourteen.
[1680] Seven, two funds. Fund M averages twelve per cent with an SD of three; Fund N averages twelve per cent with a variance of sixteen. Which is less risky, and do you need the CV?
[1699] Fund M. Same mean, so compare the SDs: three against the square root of sixteen, which is four. No CV needed.
[1707] Eight, a desk case. A trading desk's daily profit and loss averages zero, with a daily SD of forty lakh rupees. At ninety-nine per cent, one tail, using two point three three SDs, what is the one-day loss line, the loss the desk crosses on only about one day in a hundred?
[1733] Ninety-three point two lakh rupees, two point three three times forty. Six or more right out of eight, and your calculator hand is set; fewer, and redo the sums in that chapter.
## The map, from memory
[1745] Now the closing map, four branches. Say each out loud before I draw it. Branch one: mean and deviation?
[1758] Mean is sum over n; deviation is value minus mean, and deviations always add to zero. Branch two: variance and SD?
[1773] Variance is the average of squared deviations in squared units, and SD is its square root, back in real units; divide by n unless it says sample. Branch three: choosing between portfolios, and the bell curve?
[1792] Same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins. And the bell holds sixty-eight, ninety-five, ninety-nine point seven per cent. Branch four: volatility over time?
[1812] Volatility scales with the square root of time: take the root first, then multiply to go longer or divide to go shorter, using the trading days the question gives. That's the whole map.
## Close
[1823] So now you can find a mean, a variance and an SD with just the basic keys, and choose between two portfolios on mean and SD.
[1833] And you can scale volatility from a day to a year and back. That is the statistics this syllabus needs for market risk, and value at risk builds right on it in our value-at-risk class.
[1845] If any sum went wrong, redo it from the table. Tonight, try two quick sums on your own: the SD of eight, ten and twelve, and the yearly volatility of half a per cent a day over two hundred and fifty days.
[1859] Next class, a big story: how banks ended up needing capital for every risk, starting with Basel one. Think about why bank regulators from many countries chose to meet in a small Swiss town before we meet again.
[1875] That's the numbers class done. Two more sums on your own tonight, and we meet again here on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
