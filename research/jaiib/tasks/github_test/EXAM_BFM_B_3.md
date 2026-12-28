# EXAM_BFM_B_3: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_3.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B03

**Warm-up**
N001: Picture two bank branches over five days, both with the exact same average daily cash shortfall of five thousand rupees. Branch A's days are four, six, five, three and seven thousand.
N002: Branch B's days are one, nine, two, ten and three thousand. Same average, five thousand. So is their risk the same, or is one branch riskier? Make your call.
(pause 4 seconds)
N003: If you picked Branch B because it swings wider, you're right, and in ten minutes you'll put an exact number on it using just a basic calculator, which also answers last class's closing question. Mean, variance, standard deviation and volatility have appeared in seven of the last eight exam cycles, including five-mark case studies in December twenty twenty-six.
N004: Keep a pen handy, and your basic twelve-digit calculator, the only kind the exam allows. Whenever I ask you to try a step, pause the video and work it yourself, because watching isn't the same as pressing the keys.
(pause 2 seconds)
N005: First, two quick checks from earlier in Module B. A stress test moves only interest rates, nothing else. Sensitivity or scenario?
(pause 4 seconds)
N006: Sensitivity, one variable. And what covers an unexpected loss, provisions or capital?
(pause 4 seconds)
N007: Capital. Hold on to that. To size the unexpected, a bank needs to know how much things swing. That's today.
N008: An easy warm-up before we score Branch A and Branch B. A branch has cash shortfalls of four and six thousand rupees on two days. Average?
(pause 4 seconds)
N009: Five thousand. Four plus six is ten, divided by two is five. You've just done the first step of everything today.

**Chapter 1 · Mean and deviation**
N013: Start with Branch A's five days: four, six, five, three and seven thousand. First step is the mean. What is the mean of four, six, five, three and seven?
(pause 4 seconds)
N014: Five. Watch the keys. Four, plus six, plus five, plus three, plus seven, equals twenty-five. Divide by five, equals five.
N015: The mean is just the sum divided by how many values there are. We call that count n. Here, n is five.
N016: Now, each value's distance from the mean is its deviation. Value minus mean. Let's build a table in your notebook. Three columns. Value, deviation, square.
N017: Four minus five is minus one. Six minus five, plus one. Five minus five, zero. Three minus five, minus two. Seven minus five, plus two.
N018: Now add up those five deviations. What do you get?
(pause 4 seconds)
N019: Zero. Minus one, plus one, zero, minus two, plus two. Always zero. The pluses and minuses cancel. That's true for every set of numbers.
N020: So we can't just average the deviations to measure the swing. We'd always get zero. The fix is to square them. A square is never negative.
N021: Two quick checks before we square anything. Mean of ten, twenty and thirty?
(pause 4 seconds)
N022: Twenty, sixty divided by three. Second. The deviations of any set of values add up to what?
(pause 4 seconds)
N023: Zero. Always.
N024: Deviation is value minus mean, and the deviations always add to zero. That zero is why we need the next step.
[MIND MAP ON SCREEN: lesson-map node 1 "mean and deviation"]
(pause 1 seconds)

**Chapter 2 · Variance and standard deviation, on the calculator**
N025: Since deviations always add to zero, we move to squaring.
(pause 3 seconds)
N026: Back to Branch A's table: what is minus one squared?
(pause 3 seconds)
N027: One. On the calculator, one times one equals one. Even for minus one, you square it as one times one. The sign goes away.
N028: Next, one times one is one; zero squared is zero; two times two is four; and two times two again is four. Add those five squares: one plus one plus zero plus four plus four gives what?
(pause 4 seconds)
N029: Ten. Write it at the bottom of the column. Now the key idea. Variance is the average of the squared deviations. So ten divided by n, five, equals two.
N030: Once more, slower: variance is the average of the squared deviations.
N031: Now watch the unit. If the shortfalls are in thousands of rupees, what is the unit of this variance, two?
(pause 4 seconds)
N032: Thousands of rupees, squared. Rupees squared means nothing at the branch, so watch the classic slip of calling it two thousand rupees. Variance always sits in squared units.
N032a: Watch how the examiner frames this: one favourite trap is asking for the definition of variance and slipping the words "square root" into an option, or asking for the typical swing in rupees when only variance is given.
N032b: Keep the contrast sharp: variance has no square root and sits in squared units; standard deviation takes the square root and brings you back to rupees or per cent. And note one quirk: when a variance is a fraction below one, its square root is actually larger than the variance.
N033: So we take the square root to come back to rupees. That is the standard deviation, SD, also called sigma. Enter two, then press root.
N034: About one point four one. So Branch A's shortfall typically swings about one point four thousand rupees from its average.
N035: Now Branch B, and I'll go faster. Mean is five. Deviations: minus four, plus four, minus three, plus five, minus two.
N036: Squares: sixteen, sixteen, nine, twenty-five, four. You finish it: add them, divide by five, then press root. Try it on the calculator; stop the video if you need longer.
(pause 12 seconds)
N037: The squares add to seventy. Seventy divided by five is fourteen, the variance. Take the square root of fourteen for an SD of about three point seven four.
N038: Now come back to our opening branch puzzle, where both branches averaged five thousand. Branch B's SD is three point seven four thousand, while Branch A's is one point four one thousand, so Branch B swings more than twice as much.
N039: That is why SD measures risk: it is the typical size of the swing around the average.
N040: Now your turn alone. A bond's returns over five months, in per cent, are three, minus two, four, one, and minus one. Find the mean, the variance and the SD; pause the video and use the three-column table.
(pause 15 seconds)
N041: Check. Sum is five, mean one. Deviations: two, minus three, three, zero, minus two. Squares: four, nine, nine, zero, four.
N042: Sum twenty-six. Divide by five for a variance of five point two. Press root for an SD of about two point two eight per cent. If you got two point two eight, well done.
N043: If you got two point five five, you divided by four, not five. That's the sample formula, n minus one. It's used when your numbers are only a sample. The exam usually gives the full set and expects n. Divide by n minus one only if the question says sample.
N044: A shortcut, for when the mean isn't a round number. Variance equals the mean of the squares, minus the square of the mean.
N045: Try it on those same five bond returns: three, minus two, four, one, and minus one. Their squares are nine, four, sixteen, one and one, adding to thirty-one. Divide by five for six point two, minus the mean squared, one, giving five point two. Same answer.
N045a: One more form that appeared in June twenty twenty-six: returns with probabilities, instead of equal-weight observations.
N045b: When outcomes come with probabilities that add to one, multiply each return by its probability and add them for the expected return; then multiply each squared deviation by its probability and add them for the variance.
N045c: The reason is simple: a likely scenario should pull the average and the spread more than a rare one, so we weight by probability instead of dividing by n.
N045d: Example: an investment earns eighteen percent in a boom with probability zero point two, and eight percent in a slowdown with probability zero point eight.
N045e: Expected return: eighteen times zero point two is three point six, plus eight times zero point eight is six point four, total ten percent.
N045f: Deviations from ten are plus eight and minus two; their squares are sixty-four and four.
N045g: Now weight each square by its probability: sixty-four times zero point two is twelve point eight, and four times zero point eight is three point two. Together they give a variance of sixteen per cent squared, and its square root is an SD of four per cent.
N045h: Watch the trap: do not divide by two after multiplying by probabilities, because the probabilities already sum to one.
N045i: The same table method works whether the exam gives monthly bond returns, yearly cash inflows, or a table of daily stock prices.
N046: Try two on your own. A set has a variance of nine per cent squared. What is the SD?
(pause 4 seconds)
N047: Three per cent, the square root of nine. Second. Two portfolios have the same average return, one with an SD of four and the other six. Which is less risky?
(pause 4 seconds)
N048: The one with an SD of four: same return, smaller swing.
N049: Hold that pair in one line: variance is the average of squared deviations in squared units, and SD is its square root, back in real units.
[MIND MAP ON SCREEN: lesson-map node 2 "variance and SD"]
(pause 1 seconds)
N050: Stretch your fingers. Halfway.
(pause 1 seconds)

**Chapter 3 · Choosing on mean and variance, and the bell curve**
N051: Now let's use mean and SD to choose between two portfolios.
(pause 3 seconds)
N052: Here is a case the exam likes. Portfolio P earns ten per cent on average, with an SD of five. Portfolio Q earns fifteen per cent, with an SD of nine. Which one gives less risk for each unit of return?
(pause 8 seconds)
N053: Q earns more, while P swings less. Neither simple rule settles it because both mean and SD differ, so we divide.
N054: The coefficient of variation, CV for short, is SD divided by mean, meaning risk per unit of return. For P, five divided by ten is zero point five. For Q, nine divided by fifteen is zero point six.
N055: Lower is better, so P carries less risk for each unit of return. Keep the three decision rules together: same mean, pick the lower SD; same SD, pick the higher mean; both different, compare CV.
N055a: Choosing a portfolio using the coefficient of variation came up in June twenty twenty-six.
N055b: Watch a common slip: flipping the fraction to mean divided by SD and picking the higher number. Always keep SD on top, mean on the bottom, and pick the lower CV.
N056: Quick check. Two funds both have an SD of six; one earns eight per cent, the other twelve per cent. Which do you pick?
(pause 4 seconds)
N057: Twelve. Same risk, higher return.
N058: Now the picture behind all of this. Many returns follow a bell shape, the normal curve. Most values sit near the mean, fewer far out, and it's the same on both sides.
N059: Here are three numbers to remember. About sixty-eight per cent of outcomes fall within one SD of the mean, about ninety-five per cent within two, and about ninety-nine point seven per cent within three.
N060: Say them with me. One, sixty-eight. Two, ninety-five. Three, ninety-nine point seven.
N061: Try it. Branch C's daily shortfall averages five thousand rupees with an SD of two thousand. On about ninety-five per cent of days, the shortfall lies between what two amounts?
(pause 6 seconds)
N062: Two SDs is four thousand. Five minus four is one, and five plus four is nine, so between one thousand and nine thousand rupees on about ninety-five days in a hundred.
N063: One more idea, and we'll use it fully later in Module B. Risk managers care about one side only, the losses. That's one tail.
N063a: This one side has a name in the exam, downside potential. It looks only at how much we can lose, not at the good days. Of the three ways to measure market risk, sensitivity, volatility and downside potential, it says the most, because the other two are already inside it.
N064: In the exam you'll be given the number of SDs for one tail: about one point six five for ninety-five per cent, and two point three three for ninety-nine per cent. Basel's nineteen ninety-six value-at-risk standard uses ninety-nine per cent, one-tailed.
N065: Two checks on the bell and portfolio choice. About what share of outcomes lies within one SD of the mean?
(pause 4 seconds)
N066: About sixty-eight per cent. Second. Fund X has a mean of twenty and an SD of eight; Fund Y has a mean of ten and an SD of five. Which has less risk per unit of return?
(pause 6 seconds)
N067: Fund X: eight divided by twenty is zero point four, while five divided by ten is zero point five, and zero point four is lower.
N068: Keep the choice rule tight: same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins.
[MIND MAP ON SCREEN: lesson-map node 3 "mean–variance and the bell"]
(pause 1 seconds)

**Chapter 4 · Volatility over time: the square root**
N069: Now the most asked sum of the lesson: volatility over time.
(pause 3 seconds)
N071: Volatility is simply the SD of returns over a period, whether a day, a month, or a year.
N071a: In risk management, volatility means how widely a value swings around its average, and statistically we measure it by the standard deviation.
N071b: So a share that moves between five hundred, five hundred and fifty and four hundred and sixty is more volatile than one that moves between five hundred, five hundred and five and four hundred and ninety-eight. Its values sit farther from the mean.
N071c: Some papers describe it with other words. They say volatility joins two things. How strongly your position reacts when something moves. And how restless that something itself is.
N071d: Think of the bank's dollars. A war begins somewhere, and the rupee jumps up and down for days. The restless rupee is one half. How many dollars the bank holds is the other half.
N072: Think about this first. A share's daily volatility is one per cent. Over a year of two hundred and fifty trading days, is its annual volatility two hundred and fifty per cent, or something much smaller? Make your call.
(pause 4 seconds)
N073: Smaller. Much smaller. Volatility doesn't grow with time. It grows with the square root of time.
N074: Good days and bad days partly cancel, so the swings don't simply pile up. When daily moves are independent, variance adds up day by day, while SD grows with the square root of time.
N075: So for one percent a day: two hundred and fifty, root, fifteen point eight one. Times one. About fifteen point eight percent a year. Not two hundred and fifty.
N076: Once more, slower: multiply by the square root of the number of days.
N077: Quick test. Over four days, does volatility double, or go up four times?
(pause 4 seconds)
N078: It doubles. The root of four is two.
N079: Worked example: daily volatility is one point two per cent over two hundred and fifty trading days. Take the square root of two hundred and fifty, about fifteen point eight one, then multiply by one point two to get about eighteen point nine seven per cent.
N080: Now backwards: annual volatility is twenty per cent over two hundred and fifty days, and we want the ten-day volatility. I'll start, you finish.
(pause 2 seconds)
N081: Ten days is ten out of two hundred and fifty of the year. Ten divided by two hundred and fifty is zero point zero four. Take the square root, then multiply by twenty; Give it a few seconds; pause if it helps.
(pause 10 seconds)
N082: Point zero four, root, point two. Times twenty, four percent. Another way: two hundred and fifty divided by ten is twenty-five, root five, and twenty divided by five is four. Same.
N083: If you got zero point eight, you divided twenty by twenty-five. That's dividing by the days, not by their root. Always take the root first.
N084: Now the move exams ask often: scaling many days down to one day. A forty-nine-day volatility is thirty-five per cent. What is the one-day volatility? Try it on your own.
(pause 8 seconds)
N085: Forty-nine, root, seven. Thirty-five divided by seven, five percent. Not thirty-five divided by forty-nine.
N085a: Scaling volatility down to one day and scaling daily volatility up to multi-day periods have appeared repeatedly across recent exams, right through December twenty twenty-six.
N085b: Watch how these typed, no-options questions catch people: never divide by the days themselves, and never drag in two hundred and fifty-two trading days when the question only asks you to go from sixty-four days to one day, where you only need the root of sixty-four.
N086: So the three moves. Short to long, multiply by the root of the days. Long to short, divide by the root. And one year to n days, multiply by the root of n over the days in the year.
N087: For the number of trading days in a year, always use the figure the question gives, often two hundred and fifty or two hundred and fifty-two, and sometimes three hundred and sixty-five. Never guess it.
N088: And this rule isn't just for the exam. Basel's nineteen ninety-six market-risk rules let banks work out a short-period value at risk and scale it up to ten days by the square root of time.
N089: Two checks on scaling. Daily volatility is zero point eight per cent. What is the sixteen-day volatility?
(pause 6 seconds)
N090: Three point two per cent, since the root of sixteen is four, and four times zero point eight is three point two. Second, true or false: variance grows with time, and SD grows with the square root of time.
(pause 4 seconds)
N091: True, when the days move independently.
N092: Hold the scaling rule in one line: volatility scales with the square root of time, so take the root first, then multiply or divide.
[MIND MAP ON SCREEN: lesson-map node 4 "volatility over time"]
(pause 1 seconds)
N092a: Before our final practice round, let's work through a full branch case in today's exam style; pause the video whenever you want extra time on your calculator.
(pause 1 seconds)
N092b: A borrower at your branch submits four-quarter cash inflows in lakh rupees for two units, plus summary data for a third.
N092c: We'll take the three units one by one so you can jot each set down cleanly without rushing.
N092d: Step one, Unit Alpha: its four-quarter cash inflows are thirteen, nineteen, twenty-one, and twenty-seven lakh rupees. Find Alpha's mean, variance, and SD.
(pause 15 seconds)
N092e: Sum is eighty, divided by four gives a twenty lakh rupee mean. Deviations are minus seven, minus one, plus one and plus seven; their squares are forty-nine, one, one and forty-nine, adding to one hundred. Divide by four for a twenty-five lakh squared variance, then take the square root for a five lakh rupee SD.
N092f: Step two, Unit Beta: its four-quarter inflows are fourteen, twenty-four, thirty, and thirty-two lakh rupees. Find Beta's mean, variance, and SD.
(pause 15 seconds)
N092g: Sum is one hundred, divided by four gives a twenty-five lakh rupee mean. Deviations are minus eleven, minus one, plus five and plus seven; their squares are one hundred and twenty-one, one, twenty-five and forty-nine, adding to one hundred and ninety-six. Divide by four for a forty-nine lakh squared variance, and the square root gives a seven lakh rupee SD.
N092h: Step three, Unit Gamma: it has a mean inflow of forty lakh rupees and a variance of one hundred and forty-four lakh squared. Derive Gamma's SD, compute the CV for all three units, and pick the unit with the lowest risk per rupee of inflow.
(pause 12 seconds)
N092i: For Gamma, the square root of one hundred and forty-four gives a twelve lakh rupee SD. Now divide SD by mean: Alpha is five divided by twenty, zero point two five; Beta is seven divided by twenty-five, zero point two eight; Gamma is twelve divided by forty, zero point three zero. Unit Alpha wins with the lowest CV of zero point two five.
N092j: Step four: the borrower also pledges shares with a twenty-five-day volatility of fifteen per cent. Find the one-day volatility, then scale it to a nine-day period.
(pause 10 seconds)
N092k: The square root of twenty-five is five, so fifteen divided by five gives three per cent one-day volatility. For nine days, the square root of nine is three, and three times three gives nine per cent.
N092l: Notice the slip that step three tests: Gamma has the highest mean at forty lakh rupees, yet its spread was given as variance in lakh squared, so you must take the square root before dividing by the mean.

**Mixed practice**
N093: Now a tight eight-question exam round to lock in your speed. One, the bell curve: a portfolio has a mean return of eight per cent and an SD of three per cent. Between what two returns do about sixty-eight per cent of outcomes lie?
(pause 5 seconds)
N094: Five to eleven per cent, eight minus three and eight plus three.
(pause 1 seconds)
N098a: Two, statement form. Statement one: volatility is measured by the standard deviation. Statement two: standard deviation is in the same units as the data. Statement three: the coefficient of variation is the mean divided by the standard deviation. Which statements are correct?
(pause 6 seconds)
N098b: One and two only. The coefficient of variation is the other way up: standard deviation divided by the mean.
N098c: Three, which of these is not true: A, deviations from the mean always add to zero; B, variance is in squared units; C, the standard deviation is always smaller than the variance; or D, dividing by n minus one gives the sample variance?
(pause 6 seconds)
N098d: C is not true. When the variance is between zero and one, say zero point two five, its root, zero point five, is larger than the variance.
N098e: Four, a typed answer with no options; Stay on it a moment; stop me if you need longer. A treasury bond earns fourteen per cent with probability zero point six and four per cent with probability zero point four. Work out its expected return and its variance.
(pause 15 seconds)
N098f: First, expected return: fourteen times zero point six is eight point four, and four times zero point four is one point six, giving ten per cent.
N098o: Next, variance: deviations from ten are plus four and minus six, so the squares are sixteen and thirty-six. Sixteen times zero point six is nine point six, plus thirty-six times zero point four is fourteen point four, giving twenty-four.
N098g: Five, typed. A bond's yearly volatility is twelve per cent, and the question sets the year at two hundred and twenty-five trading days. Work out its daily volatility.
(pause 8 seconds)
N098h: Zero point eight percent. Two hundred and twenty-five, root, fifteen. Twelve divided by fifteen, zero point eight.
N098i: Six, typed. An equity index has a daily volatility of one point four per cent. Work out its one-hundred-day volatility.
(pause 8 seconds)
N098j: Fourteen percent. One hundred, root, ten. One point four times ten, fourteen.
N098k: Seven, two funds. Fund M averages twelve per cent with an SD of three; Fund N averages twelve per cent with a variance of sixteen. Which is less risky, and do you need the CV?
(pause 6 seconds)
N098l: Fund M. Same mean, so compare the SDs: three against the square root of sixteen, which is four. No CV needed.
N098m: Eight, a desk case. A trading desk's daily profit and loss averages zero, with a daily SD of forty lakh rupees. At ninety-nine per cent, one tail, using two point three three SDs, what is the one-day loss line, the loss the desk crosses on only about one day in a hundred?
(pause 8 seconds)
N098n: Ninety-three point two lakh rupees, two point three three times forty. Six or more right out of eight, and your calculator hand is set; fewer, and redo the sums in that chapter.

**The map, from memory**
N099: Now the closing map, four branches. Say each out loud before I draw it. Branch one: mean and deviation?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty branches]
(pause 5 seconds)
N100: Mean is sum over n; deviation is value minus mean, and deviations always add to zero. Branch two: variance and SD?
[MIND MAP ON SCREEN: branch 1 fills]
(pause 5 seconds)
N101: Variance is the average of squared deviations in squared units, and SD is its square root, back in real units; divide by n unless it says sample. Branch three: choosing between portfolios, and the bell curve?
[MIND MAP ON SCREEN: branch 2 fills]
(pause 6 seconds)
N102: Same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins. And the bell holds sixty-eight, ninety-five, ninety-nine point seven per cent. Branch four: volatility over time?
[MIND MAP ON SCREEN: branch 3 fills]
(pause 5 seconds)
N103: Volatility scales with the square root of time: take the root first, then multiply to go longer or divide to go shorter, using the trading days the question gives. That's the whole map.
[MIND MAP ON SCREEN: branch 4 fills; the whole map glows once; the Module B map gets a small tool box at its corner "Calculator tools: mean · variance · SD · CV · √time"]

**Close**
N104: So now you can find a mean, a variance and an SD with just the basic keys, and choose between two portfolios on mean and SD.
N105: And you can scale volatility from a day to a year and back. That is the statistics this syllabus needs for market risk, and value at risk builds right on it in our value-at-risk class.
N106: If any sum went wrong, redo it from the table. Tonight, try two quick sums on your own: the SD of eight, ten and twelve, and the yearly volatility of half a per cent a day over two hundred and fifty days.
N107: Next class, a big story: how banks ended up needing capital for every risk, starting with Basel one. Think about why bank regulators from many countries chose to meet in a small Swiss town before we meet again.
N108: That's the numbers class done. Two more sums on your own tonight, and we meet again here on OfficerOS.

## The questions
9. (B03) Question on Altman Z-Score model ratios and distress/safe zone thresholds [figures: Safe >2.99; Distress <1.81]
28. (B03) 5-mark case study on mean and standard deviation calculation
30. (B03) Case study on credit risk calculation (first method / standardized approach)
74. (B03) Investment returns 12% in good market (prob 0.5) and 8% in bad market (prob 0.5); find expected return [figures: 12% (0.5); 8% (0.5)]
75. (B03) Using the same 12% (0.5) and 8% (0.5) investment returns with 10% mean, calculate variance [figures: 12%, 8%, prob 0.5 each, mean 10%]
76. (B03) Using variance = 4 from the investment return case study, calculate standard deviation [figures: Variance = 4]
77. (B03) If daily volatility of a portfolio is 1.5%, what is the 25-day volatility? [figures: Daily vol 1.5%; 25 days]
88. (B03) Formula for multi-day volatility from daily volatility
95. (B03) 5-question case study on stock price table and daily volatility [figures: 5 questions]
98. (B03) Question on mean, variance, and standard deviation
142. (B03) Definition of variance
150. (B03) Definition of variance / relation to standard deviation
158. (B03) Impact of a major geopolitical event on exchange rates and a bank's forex portfolio
159. (B03) Calculate portfolio sensitivity/limit for two loans given amount, rate, and tenure [figures: Loan 1: 100 cr, 10%, 5 yr; Loan 2: 200 cr, 12%, 7 yr]
160. (B03) Calculate 1-day volatility given 64-day volatility of 56% [figures: 64-day volatility = 56%]
167. (B03) Forecast horizon period for which Altman Z-score predicts bankruptcy
169. (B03) Altman Z-score forecasts company bankruptcy within how many months
195. (B03) Downside potential in market risk
249. (B03) Case study on volatility and Rate Sensitive Assets (RSA)
277. (B03) Capital charge for operational risk calculation
281. (B03) Mean and standard deviation
315. (B03) Altman Z-score question
380. (B03) What does volatility mean in risk measurement
406. (B03) Approximate 1-day volatility given 64-day volatility of 56% [figures: 64-day volatility = 56%]
509. (B03) Calculate daily volatility given 64-day volatility of 56% [figures: 64-day volatility = 56%]
514. (B03) Statistical measure defining volatility
534. (B03) Case study on Mean and Standard Deviation (5-mark format). [figures: 5 marks]
536. (B03) Case study on credit risk calculation (first method).
561. (B03) Question on Altman Z-score concept.
575. (B03) Question on calculating mean and standard deviation.
581. (B03) Case study on calculating mean and standard deviation across four different businesses. [figures: 4 businesses]
584. (B03) Question on daily volatility.
604. (B03) Case study on Standard Deviation.
626. (B03) Question on Altman Z-score.
640. (B03) Case study on calculating mean and standard deviation for a person P with four different businesses. [figures: 4 businesses]
642. (B03) Numerical on calculating daily volatility from 25-day volatility. [figures: 25-day volatility]
646. (B03) Case study / match-the-following on Altman Z-score safe and distress zones.
673. (B03) Statistics case study requiring calculation of mean, standard deviation, and their relation to two positions.
679. (B03) Case study on an investor with three companies (A, B, C) having 3-year cash inflows, mean values, and standard deviations — asked to compute variance and compare inflows. [figures: 3 companies (A, B, C); 3-year cash inflows]
692. (B03) Question on Altman Z-score formula, ratios, and safe vs distress zones. [figures: Z > 2.99 safe; Z < 1.81 distress]
740. (B03) Case study on Mean and Standard Deviation.
769. (B03) Theory question on Altman Z-score (interpreting whether a higher Z-score is safer).
797. (B03) Case study on calculating mean, variance, standard deviation, and daily volatility.
804. (B03) Questions on Sensitivity, Downside Potential, and Volatility.
831. (B03) Numerical calculation of mean and variance from stock prices
844. (B03) Numerical question on variance calculation
905. (B03) One question on Altman Z-score
911. (B03) Five questions on daily volatility [figures: 5 questions]
914. (B03) Questions on mean, variance, and standard deviation
936. (B03) Case study on risk management and question on standard deviation measuring portfolio volatility
946. (B03) Question on Variance and its relation to standard deviation
947. (B03) Question on daily volatility
968. (B03) Selecting the best investment portfolio using Standard Deviation to Mean ratio (Coefficient of Variation)
1007. (B03) Investment case study Q1: Calculate expected return across good and bad market scenarios [figures: Good: prob 0.5, return 12%; Bad: prob 0.5, return 8%]
1008. (B03) Investment case study Q2: Calculate variance of the investment returns [figures: Returns 12% and 8%; prob 0.5 each; mean 10%]
1009. (B03) Investment case study Q3: Calculate standard deviation of the investment returns [figures: Variance 4]
1010. (B03) Calculate 25-day portfolio volatility from daily volatility [figures: Daily volatility 1.5%; 25 days]
1108. (B03) What is the formula for calculating volatility over a time horizon T from daily volatility? [figures: Time horizon T]
1140. (B03) Case study asked on volatility calculation.
1158. (B03) Case study asked on volatility.
1204. (B03) Compare the volatility of Share X (500, 505, 498) and Share Y (500, 550, 460). [figures: Share X: 500, 505, 498; Share Y: 500, 550, 460]
1205. (B03) Which statement best describes volatility in financial markets?
1224. (B03) Which combination correctly represents the factors affecting bond price volatility?
1253. (B03) Identify correct statements regarding Volatility.
1294. (B03) How is volatility statistically defined/measured in risk management?
1295. (B03) If 64-day volatility is 56%, calculate the daily volatility (no options given). [figures: 64 days; 56% volatility]
1297. (B03) Over what time horizon does the Altman Z-score forecast the likelihood of a company going bankrupt?
1300. (B03) How many financial ratios are used in the Altman Z-score model?
1485. (B03) Which statements correctly describe volatility (combines target variable sensitivity with parameter instability; statistical measure of dispersion around average)?
1559. (B03) Case study/question on calculating mean, deviation, variance, and volatility.
1566. (B03) Question on Standard Deviation.
1568. (B03) Question on volatility (repeated from morning shift).
1570. (B03) Question on variance.
1644. (B03) Case study on Bonds covering interest rate sensitivity, volatility, and modified duration.
1670. (B03) Question on calculating Variance.
1674. (B03) Question on Altman Z-Score (predicting default/bankruptcy within 12 months). [figures: 12 months]
1678. (B03) Question on Volatility definition/measure.
1741. (B03) Case studies on Volatility and Risk Sensitive Assets (RSA).
1757. (B03) Altman Z-Score predicts bankruptcy within how many months?
1781. (B03) Question on Downside Potential (Market Risk).
1800. (B03) Variance, volatility, and standard deviation calculation from a given data table [figures: Formula: sum((x - x_bar)^2)/N]
1822. (B03) Definition of variance and its relationship to volatility/standard deviation
1826. (B03) Number of financial ratios included in Altman Z-score model and its prediction horizon [figures: 5 ratios; 12 months]
1932. (B03) Questions on Altman Z-score, RAROC theory, and Yield Curve Risk
2196. (B03) Define/express variance in terms of standard deviation
2198. (B03) Time horizon over which Altman Z-score forecasts corporate bankruptcy probability
2201. (B03) Objective of Altman Z-score's five financial ratios [figures: 5 ratios]
2219. (B03) Case study / numerical on Altman Z-score
2224. (B03) Multi-statement question on Altman Z-score (12-month bankruptcy forecast, 5 financial ratios, subjective measure, designed for individual borrowers) [figures: 12 months; 5 ratios]
2243. (B03) Formula to compute volatility over time horizon T given daily volatility
2309. (B03) Compute 50-day volatility from daily volatility using the square-root-of-time rule (practised without options). [figures: Daily volatility = 2%; T = 50 days]
2311. (B03) Identify Altman Z-score distress, grey, and safe zones and its 5-ratio formula. [figures: <1.8 distress; 1.8–2.99 grey; >3 safe]
2316. (B03) How is volatility statistically defined/measured?
2377. (B03) If daily volatility of a stock is 1%, what is its 9-day volatility? [figures: Daily volatility = 1%; T = 9 days]
