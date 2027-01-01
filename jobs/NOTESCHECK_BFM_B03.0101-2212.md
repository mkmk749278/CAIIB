# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B03 · 2027-01-01 22:12 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "B03",
 "title": "Mean, variance, SD and volatility",
 "line": "Find mean, variance, SD, compare CV, and scale volatility over time.",
 "video": "DCGtgzPS73o",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Risk on a calculator", "arms": [ [ "Mean and variance", [ "Mean = sum ÷ n", "Deviations sum to zero", "Average squared deviations" ] ], [ "SD and weights", [ "SD = √variance (real units)", "Sample uses n − 1", "Probabilities replace ÷ n" ] ], [ "CV and bell", [ "CV = SD ÷ mean", "Bell: 68, 95, 99.7%", "One-tail: 1.65 / 2.33" ] ], [ "Volatility", [ "Variance scales with time", "SD scales with √time", "Root first, then ×/÷" ] ] ] }
    }
   ]
  },
  {
   "t": "Mean and deviations",
   "at": 126,
   "b": [
    { "p": "Branch A’s five daily shortfalls (₹ thousand): 4, 6, 5, 3, 7. Mean = sum ÷ count (n)."
    },
    { "calc": { "t": "Mean of Branch A", "keys": [ "4", "+", "6", "+", "5", "+", "3", "+", "7", "=", "÷", "5", "=" ], "a": "5" }
    },
    { "p": "Each deviation is value minus mean: −1, +1, 0, −2, +2. They sum to zero for every dataset, so we square them."
    }
   ]
  },
  {
   "t": "Variance vs standard deviation",
   "at": 238,
   "b": [
    { "sides": [ [ "Squared units", "Variance", "Average of squared deviations. No square root. Branch A: 10 ÷ 5 = 2." ], [ "Real units", "Standard deviation (SD)", "Square root of variance (sigma). Branch A: √2 = 1.41; Branch B: √14 = 3.74." ] ]
    },
    { "key": "When variance is below 1, its square root (SD) is larger than the variance."
    },
    { "trap": "“Variance is in rupees.” No. Variance is in squared units; take √ to get real units."
    }
   ]
  },
  {
   "t": "Population n, sample, shortcut",
   "at": 429,
   "b": [
    { "p": "Five bond returns (%): 3, −2, 4, 1, −1. Mean = 1. Squared deviations sum to 26. Divide by n unless a question says sample (then n − 1)."
    },
    { "calc": { "t": "Population SD", "keys": [ "26", "÷", "5", "=", "√" ], "a": "2.28%", "note": "Dividing by 4 gives 2.55% (sample)." }
    },
    { "calc": { "t": "Shortcut: mean of squares − mean²", "keys": [ "31", "÷", "5", "−", "1", "=" ], "a": "5.2" }
    }
   ]
  },
  {
   "t": "Returns with probabilities",
   "at": 533,
   "b": [
    { "p": "When probabilities add to 1, weight each return and squared deviation by probability instead of dividing by n. Example: 18% (0.2) and 8% (0.8)."
    },
    { "calc": { "t": "Expected return (18×0.2 + 8×0.8)", "keys": [ "3.6", "+", "6.4", "=" ], "a": "10%" }
    },
    { "calc": { "t": "SD (64×0.2 = 12.8; 4×0.8 = 3.2)", "keys": [ "12.8", "+", "3.2", "=", "√" ], "a": "4%", "note": "Variance = 16." }
    },
    { "trap": "“Divide by 2 after weighting.” No. Probabilities already sum to 1."
    }
   ]
  },
  {
   "t": "Choosing with CV",
   "at": 668,
   "b": [
    { "head": [ "Situation", "Decision rule" ], "row": [ [ "Same mean", "Pick lower SD" ], [ "Same SD", "Pick higher mean" ], [ "Both differ", "Compare CV = SD ÷ mean; lower wins" ] ]
    },
    { "p": "Coefficient of variation (CV) measures risk per unit of return. Portfolio P (mean 10%, SD 5): 5 ÷ 10 = 0.5. Portfolio Q (mean 15%, SD 9): 9 ÷ 15 = 0.6. P wins."
    },
    { "trap": "“CV is mean ÷ SD, higher wins.” No. Always SD on top, mean on bottom, lower wins."
    }
   ]
  },
  {
   "t": "The bell curve and one tail",
   "at": 768,
   "b": [
    { "head": [ "Band / Tail", "Coverage or SDs" ], "row": [ [ "Mean ± 1 SD", "About 68% of outcomes" ], [ "Mean ± 2 SD", "About 95% of outcomes" ], [ "Mean ± 3 SD", "About 99.7% of outcomes" ], [ "One-tail 95% / 99%", "1.65 SD / 2.33 SD (Basel 1996 VaR)" ] ]
    },
    { "p": "Downside potential looks only at the loss tail; it combines sensitivity and volatility. Example: mean ₹5,000, SD ₹2,000 gives 95% range ₹1,000 to ₹9,000."
    }
   ]
  },
  {
   "t": "Volatility scales by √time",
   "at": 922,
   "b": [
    { "p": "Volatility is the SD of returns. It joins two halves: how restless the market is, and how big your position is."
    },
    { "p": "When daily moves are independent, variance grows with time, while SD grows with √time. Always use the trading days given (often 250, 252, or 365)."
    },
    { "calc": { "t": "1% daily over 250 days", "keys": [ "250", "√", "×", "1", "=" ], "a": "15.81%" }
    }
   ]
  },
  {
   "t": "Three volatility scaling moves",
   "at": 1046,
   "b": [
    { "head": [ "Direction", "Rule" ], "row": [ [ "Short to long", "Multiply by √days (1.2% × √250 = 18.97%)" ], [ "Long to short", "Divide by √days (49d 35% ÷ √49 = 5%)" ], [ "Year to n days", "Multiply by √(n ÷ year days)" ] ]
    },
    { "calc": { "t": "20% annual (250d) to 10 days", "keys": [ "10", "÷", "250", "=", "√", "×", "20", "=" ], "a": "4%" }
    },
    { "trap": "“Divide 35% by 49 days.” No. Always take the square root first."
    }
   ]
  },
  {
   "t": "One full case: three units",
   "at": 1255,
   "b": [
    { "p": "Four-quarter inflows (₹ lakh): Alpha (13, 19, 21, 27), Beta (14, 24, 30, 32), Gamma (mean 40, variance 144). Pledged shares: 25-day vol 15%."
    },
    { "steps": [ [ "Alpha", "Mean 20, var 100÷4 = 25, SD 5. CV = 5÷20 = 0.25." ], [ "Beta", "Mean 25, var 196÷4 = 49, SD 7. CV = 7÷25 = 0.28." ], [ "Gamma", "SD = √144 = 12. CV = 12÷40 = 0.30. Alpha wins." ], [ "Shares", "1-day = 15 ÷ √25 = 3%. 9-day = 3 × √9 = 9%." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1479,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Mean return is 8% and SD is 3%. Between what two returns lie about 68% of outcomes?", "True or false: SD is always smaller than variance.", "Bond earns 14% (p = 0.6) and 4% (p = 0.4). Find expected return and variance.", "Annual volatility is 12% over 225 trading days. Find daily volatility.", "Daily volatility is 1.4%. Find 100-day volatility.", "Desk daily P&L averages 0 with SD ₹40 lakh. Find 99% one-tail daily loss (2.33 SD)." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1479,
   "b": [
    { "ask": [ "5% to 11%. One SD around mean: 8 − 3 and 8 + 3.", "False. For variance 0.25, SD is √0.25 = 0.50, which is larger.", "10% and 24. E(R) = 8.4 + 1.6 = 10; Var = 16×0.6 + 36×0.4 = 24.", "0.8%. √225 = 15; 12 ÷ 15 = 0.8%.", "14%. √100 = 10; 1.4 × 10 = 14%.", "₹93.2 lakh. One-tail loss line = 2.33 × 40." ]
    },
    { "p": "Missed one? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1745,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Sum of all deviations?", "Always zero" ], [ "Variance vs SD units?", "Squared units vs real units" ], [ "When divide by n − 1?", "Only when question says sample" ], [ "Shortcut for variance?", "Mean of squares − mean²" ], [ "Probability-weighted variance?", "Do not divide by n" ], [ "CV formula and winner?", "SD ÷ mean; lower wins" ], [ "Bell curve 1, 2, 3 SD?", "68%, 95%, 99.7%" ], [ "One-tail 95% and 99%?", "1.65 SD and 2.33 SD" ], [ "How volatility scales?", "With √time (root first, then × or ÷)" ] ]
    }
   ]
  }
 ]
}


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
