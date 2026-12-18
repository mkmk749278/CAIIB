id: B03
clarity_before: 7   flow_before: 6   live_feel_before: 6   remember_before: 7
clarity_after: 9    flow_after: 9    live_feel_after: 9    remember_after: 9
stops_left: 0
verdict: PASS

## Hooks
- N024 (echoed N100): Deviation is value minus mean, and deviations always add to zero.
- N049 (echoed N101): Variance is the average of squared deviations in squared units, and SD is its square root, back in real units.
- N068 (echoed N102): Same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins.
- N092 (echoed N103): Volatility scales with the square root of time, so take the root first, then multiply or divide.

## Edits
```edits
N001 | Picture two bank branches over five days, both with the exact same average daily cash shortfall of five thousand rupees. Branch A's days are four, six, five, three and seven thousand.
N002 | Branch B's days are one, nine, two, ten and three thousand. Same average, five thousand. So is their risk the same, or is one branch riskier? Make your call. [hold 4s]
N003 | If you picked Branch B because it swings wider, you're right, and in ten minutes you'll put an exact number on it using just a basic calculator, which also answers last class's closing question. Mean, variance, standard deviation and volatility have appeared in seven of the last eight exam cycles, including five-mark case studies in December twenty twenty-six.
N004 | Keep a pen and your basic twelve-digit calculator nearby. Whenever I ask you to try a step, pause the video and work it yourself, because watching isn't the same as pressing the keys.
N005 | First, two quick checks from earlier in Module B. A stress test moves only interest rates, nothing else. Sensitivity or scenario? [hold 4s]
N006 | Sensitivity, one variable. And what covers an unexpected loss, provisions or capital? [hold 4s]
N008 | An easy warm-up before we score Branch A and Branch B. A branch has cash shortfalls of four and six thousand rupees on two days. Average? [hold 4s]
N010 | DELETE
N011 | DELETE
N012 | DELETE
N013 | Start with Branch A's five days: four, six, five, three and seven thousand. First step is the mean. What is the mean of four, six, five, three and seven? [hold 4s]
N018 | Now add up those five deviations. What do you get? [hold 4s]
N021 | Two quick checks before we square anything. Mean of ten, twenty and thirty? [hold 4s]
N022 | Twenty, sixty divided by three. Second. The deviations of any set of values add up to what? [hold 4s]
N025 | Since deviations always add to zero, we move to squaring.
N026 | Back to Branch A's table: what is minus one squared? [hold 3s]
N028 | Next, one times one is one; zero squared is zero; two times two is four; and two times two again is four. Add those five squares: one plus one plus zero plus four plus four gives what? [hold 4s]
N030 | Once more, slower: variance is the average of the squared deviations.
N031 | Now watch the unit. If the shortfalls are in thousands of rupees, what is the unit of this variance, two? [hold 4s]
N032 | Thousands of rupees, squared. Rupees squared means nothing at the branch, so watch the classic slip of calling it two thousand rupees. Variance always sits in squared units.
N032b | Keep the contrast sharp: variance has no square root and sits in squared units; standard deviation takes the square root and brings you back to rupees or per cent. And note one quirk: when a variance is a fraction below one, its square root is actually larger than the variance.
N033 | So we take the square root to come back to rupees. That is the standard deviation, SD, also called sigma. Enter two, then press root.
N034 | About one point four one. So Branch A's shortfall typically swings about one point four thousand rupees from its average.
N036 | Squares: sixteen, sixteen, nine, twenty-five, four. You finish it: add them, divide by five, then press root. Pause the video if you want a moment. [hold 12s]
N037 | The squares add to seventy. Seventy divided by five is fourteen, the variance. Take the square root of fourteen for an SD of about three point seven four.
N038 | Now come back to our opening branch puzzle, where both branches averaged five thousand. Branch B's SD is three point seven four thousand, while Branch A's is one point four one thousand, so Branch B swings more than twice as much.
N039 | That is why SD measures risk: it is the typical size of the swing around the average.
N040 | Now your turn alone. A bond's returns over five months, in per cent, are three, minus two, four, one, and minus one. Find the mean, the variance and the SD; pause the video and use the three-column table. [hold 15s]
N042 | Sum twenty-six. Divide by five for a variance of five point two. Press root for an SD of about two point two eight per cent. If you got two point two eight, well done.
N045 | Try it on those same five bond returns: three, minus two, four, one, and minus one. Their squares are nine, four, sixteen, one and one, adding to thirty-one. Divide by five for six point two, minus the mean squared, one, giving five point two. Same answer.
N045a | One more form that appeared in June twenty twenty-six: returns with probabilities, instead of equal-weight observations.
N045b | When outcomes come with probabilities that add to one, multiply each return by its probability and add them for the expected return; then multiply each squared deviation by its probability and add them for the variance.
N045c | The reason is simple: a likely scenario should pull the average and the spread more than a rare one, so we weight by probability instead of dividing by n.
N045g | Now weight each square by its probability: sixty-four times zero point two is twelve point eight, and four times zero point eight is three point two. Together they give a variance of sixteen per cent squared, and its square root is an SD of four per cent.
N046 | Try two on your own. A set has a variance of nine per cent squared. What is the SD? [hold 4s]
N047 | Three per cent, the square root of nine. Second. Two portfolios have the same average return, one with an SD of four and the other six. Which is less risky? [hold 4s]
N048 | The one with an SD of four: same return, smaller swing.
N049 | Hold that pair in one line: variance is the average of squared deviations in squared units, and SD is its square root, back in real units.
N051 | Now let's use mean and SD to choose between two portfolios.
N052 | Here is a case the exam likes. Portfolio P earns ten per cent on average, with an SD of five. Portfolio Q earns fifteen per cent, with an SD of nine. Which one gives less risk for each unit of return? [hold 8s]
N053 | Q earns more, while P swings less. Neither simple rule settles it because both mean and SD differ, so we divide.
N054 | The coefficient of variation, CV for short, is SD divided by mean, meaning risk per unit of return. For P, five divided by ten is zero point five. For Q, nine divided by fifteen is zero point six.
N055 | Lower is better, so P carries less risk for each unit of return. Keep the three decision rules together: same mean, pick the lower SD; same SD, pick the higher mean; both different, compare CV.
N055a | Choosing a portfolio using the coefficient of variation came up in June twenty twenty-six.
N055b | Watch a common slip: flipping the fraction to mean divided by SD and picking the higher number. Always keep SD on top, mean on the bottom, and pick the lower CV.
N056 | Quick check. Two funds both have an SD of six; one earns eight per cent, the other twelve per cent. Which do you pick? [hold 4s]
N059 | Here are three numbers to remember. About sixty-eight per cent of outcomes fall within one SD of the mean, about ninety-five per cent within two, and about ninety-nine point seven per cent within three.
N061 | Try it. Branch C's daily shortfall averages five thousand rupees with an SD of two thousand. On about ninety-five per cent of days, the shortfall lies between what two amounts? [hold 6s]
N062 | Two SDs is four thousand. Five minus four is one, and five plus four is nine, so between one thousand and nine thousand rupees on about ninety-five days in a hundred.
N064 | In the exam you'll be given the number of SDs for one tail: about one point six five for ninety-five per cent, and two point three three for ninety-nine per cent. Basel's nineteen ninety-six value-at-risk standard uses ninety-nine per cent, one-tailed.
N065 | Two checks on the bell and portfolio choice. About what share of outcomes lies within one SD of the mean? [hold 4s]
N066 | About sixty-eight per cent. Second. Fund X has a mean of twenty and an SD of eight; Fund Y has a mean of ten and an SD of five. Which has less risk per unit of return? [hold 6s]
N067 | Fund X: eight divided by twenty is zero point four, while five divided by ten is zero point five, and zero point four is lower.
N068 | Keep the choice rule tight: same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins.
N069 | Now the most asked sum of the lesson: volatility over time.
N070 | DELETE
N071 | Volatility is simply the SD of returns over a period, whether a day, a month, or a year.
N072 | Think about this first. A share's daily volatility is one per cent. Over a year of two hundred and fifty trading days, is its annual volatility two hundred and fifty per cent, or something much smaller? Make your call. [hold 4s]
N074 | Good days and bad days partly cancel, so the swings don't simply pile up. When daily moves are independent, variance adds up day by day, while SD grows with the square root of time.
N076 | Once more, slower: multiply by the square root of the number of days.
N077 | Quick test. Over four days, does volatility double, or go up four times? [hold 4s]
N079 | Worked example: daily volatility is one point two per cent over two hundred and fifty trading days. Take the square root of two hundred and fifty, about fifteen point eight one, then multiply by one point two to get about eighteen point nine seven per cent.
N080 | Now backwards: annual volatility is twenty per cent over two hundred and fifty days, and we want the ten-day volatility. I'll start, you finish.
N081 | Ten days is ten out of two hundred and fifty of the year. Ten divided by two hundred and fifty is zero point zero four. Take the square root, then multiply by twenty; pause if you need a moment. [hold 10s]
N084 | Now the move exams ask often: scaling many days down to one day. A forty-nine-day volatility is thirty-five per cent. What is the one-day volatility? Try it on your own. [hold 8s]
N085a | Scaling volatility down to one day and scaling daily volatility up to multi-day periods have appeared repeatedly across recent exams, right through December twenty twenty-six.
N085b | Watch how these typed, no-options questions catch people: never divide by the days themselves, and never drag in two hundred and fifty-two trading days when the question only asks you to go from sixty-four days to one day, where you only need the root of sixty-four.
N087 | For the number of trading days in a year, always use the figure the question gives, often two hundred and fifty or two hundred and fifty-two, and sometimes three hundred and sixty-five. Never guess it.
N089 | Two checks on scaling. Daily volatility is zero point eight per cent. What is the sixteen-day volatility? [hold 6s]
N090 | Three point two per cent, since the root of sixteen is four, and four times zero point eight is three point two. Second, true or false: variance grows with time, and SD grows with the square root of time. [hold 4s]
N092 | Hold the scaling rule in one line: volatility scales with the square root of time, so take the root first, then multiply or divide.
N092a | Before our final practice round, let's work through a full branch case in today's exam style; pause the video whenever you want extra time on your calculator.
N092c | We'll take the three units one by one so you can jot each set down cleanly without rushing.
N092d | Step one, Unit Alpha: its four-quarter cash inflows are thirteen, nineteen, twenty-one, and twenty-seven lakh rupees. Find Alpha's mean, variance, and SD. [hold 15s]
N092e | Sum is eighty, divided by four gives a twenty lakh rupee mean. Deviations are minus seven, minus one, plus one and plus seven; their squares are forty-nine, one, one and forty-nine, adding to one hundred. Divide by four for a twenty-five lakh squared variance, then take the square root for a five lakh rupee SD.
N092f | Step two, Unit Beta: its four-quarter inflows are fourteen, twenty-four, thirty, and thirty-two lakh rupees. Find Beta's mean, variance, and SD. [hold 15s]
N092g | Sum is one hundred, divided by four gives a twenty-five lakh rupee mean. Deviations are minus eleven, minus one, plus five and plus seven; their squares are one hundred and twenty-one, one, twenty-five and forty-nine, adding to one hundred and ninety-six. Divide by four for a forty-nine lakh squared variance, and the square root gives a seven lakh rupee SD.
N092h | Step three, Unit Gamma: it has a mean inflow of forty lakh rupees and a variance of one hundred and forty-four lakh squared. Derive Gamma's SD, compute the CV for all three units, and pick the unit with the lowest risk per rupee of inflow. [hold 12s]
N092i | For Gamma, the square root of one hundred and forty-four gives a twelve lakh rupee SD. Now divide SD by mean: Alpha is five divided by twenty, zero point two five; Beta is seven divided by twenty-five, zero point two eight; Gamma is twelve divided by forty, zero point three zero. Unit Alpha wins with the lowest CV of zero point two five.
N092j | Step four: the borrower also pledges shares with a twenty-five-day volatility of fifteen per cent. Find the one-day volatility, then scale it to a nine-day period. [hold 10s]
N092k | The square root of twenty-five is five, so fifteen divided by five gives three per cent one-day volatility. For nine days, the square root of nine is three, and three times three gives nine per cent.
N092l | Notice the slip that step three tests: Gamma has the highest mean at forty lakh rupees, yet its spread was given as variance in lakh squared, so you must take the square root before dividing by the mean.
N093 | Now a tight eight-question exam round to lock in your speed. One, the bell curve: a portfolio has a mean return of eight per cent and an SD of three per cent. Between what two returns do about sixty-eight per cent of outcomes lie? [hold 5s]
N094 | Five to eleven per cent, eight minus three and eight plus three.
N095 | DELETE
N096 | DELETE
N097 | DELETE
N098 | DELETE
N098a | Two, statement form. Statement one: volatility is measured by the standard deviation. Statement two: standard deviation is in the same units as the data. Statement three: the coefficient of variation is the mean divided by the standard deviation. Which statements are correct? [hold 6s]
N098c | Three, which of these is not true: A, deviations from the mean always add to zero; B, variance is in squared units; C, the standard deviation is always smaller than the variance; or D, dividing by n minus one gives the sample variance? [hold 6s]
N098e | Four, a typed answer with no options; pause if you want a moment. A treasury bond earns fourteen per cent with probability zero point six and four per cent with probability zero point four. Work out its expected return and its variance. [hold 15s]
N098f | First, expected return: fourteen times zero point six is eight point four, and four times zero point four is one point six, giving ten per cent.
N098f + | Next, variance: deviations from ten are plus four and minus six, so the squares are sixteen and thirty-six. Sixteen times zero point six is nine point six, plus thirty-six times zero point four is fourteen point four, giving twenty-four.
N098g | Five, typed. A bond's yearly volatility is twelve per cent, and the question sets the year at two hundred and twenty-five trading days. Work out its daily volatility. [hold 8s]
N098i | Six, typed. An equity index has a daily volatility of one point four per cent. Work out its one-hundred-day volatility. [hold 8s]
N098k | Seven, two funds. Fund M averages twelve per cent with an SD of three; Fund N averages twelve per cent with a variance of sixteen. Which is less risky, and do you need the CV? [hold 6s]
N098l | Fund M. Same mean, so compare the SDs: three against the square root of sixteen, which is four. No CV needed.
N098m | Eight, a desk case. A trading desk's daily profit and loss averages zero, with a daily SD of forty lakh rupees. At ninety-nine per cent, one tail, using two point three three SDs, what is the maximum one-day loss? [hold 8s]
N098n | Ninety-three point two lakh rupees, two point three three times forty. Six or more right out of eight, and your calculator hand is set; fewer, and redo the sums in that chapter.
N099 | Now the closing map, four branches. Say each out loud before I draw it. Branch one: mean and deviation? [hold 5s]
N100 | Mean is sum over n; deviation is value minus mean, and deviations always add to zero. Branch two: variance and SD? [hold 5s]
N101 | Variance is the average of squared deviations in squared units, and SD is its square root, back in real units; divide by n unless it says sample. Branch three: choosing between portfolios, and the bell curve? [hold 6s]
N102 | Same mean, pick lower SD; when both differ, compare SD divided by mean, and lower CV wins. And the bell holds sixty-eight, ninety-five, ninety-nine point seven per cent. Branch four: volatility over time? [hold 5s]
N103 | Volatility scales with the square root of time: take the root first, then multiply to go longer or divide to go shorter, using the trading days the question gives. That's the whole map.
N104 | So now you can find a mean, a variance and an SD with just the basic keys, and choose between two portfolios on mean and SD.
N105 | And you can scale volatility from a day to a year and back. That is the statistics this syllabus needs for market risk, and value at risk builds right on it in our value-at-risk class.
N106 | If any sum went wrong, redo it from the table. Tonight, try two quick sums on your own: the SD of eight, ten and twelve, and the yearly volatility of half a per cent a day over two hundred and fifty days.
N107 | Next class, a big story: how banks ended up needing capital for every risk, starting with Basel one. Think about why bank regulators from many countries chose to meet in a small Swiss town before we meet again.
```

## Facts to check
none

## Numbers checked
- N014–N034 (Branch A `4, 6, 5, 3, 7`): mean `25 / 5 = 5`; variance `10 / 5 = 2` (shortcut `135/5 - 25 = 2`); SD `sqrt(2) = 1.4142 -> 1.41` — right.
- N035–N037 (Branch B `1, 9, 2, 10, 3`): mean `25 / 5 = 5`; variance `70 / 5 = 14` (shortcut `195/5 - 25 = 14`); SD `sqrt(14) = 3.7417 -> 3.74` — right.
- N040–N045 (Bond returns `3, -2, 4, 1, -1`): mean `5 / 5 = 1`; pop variance `26 / 5 = 5.2` (shortcut `31/5 - 1 = 5.2`); pop SD `sqrt(5.2) = 2.2804 -> 2.28`; sample SD `sqrt(26/4) = 2.5495 -> 2.55` — right.
- N045d–N045g (Prob-weighted `18% @ 0.2, 8% @ 0.8`): E `3.6 + 6.4 = 10%`; variance `64*0.2 + 4*0.8 = 12.8 + 3.2 = 16`; SD `sqrt(16) = 4%` — right.
- N054 & N067 (CV): P `5/10 = 0.5`, Q `9/15 = 0.6`; X `8/20 = 0.4`, Y `5/10 = 0.5` — right.
- N062 (Branch C 95% band): `5 ± 2*2 = 1 to 9` thousand rupees — right.
- N075–N090 (Volatility scaling): `1% * sqrt(250) = 15.81%`; `1.2% * sqrt(250) = 18.97%`; `20% * sqrt(10/250) = 4%`; `35% / sqrt(49) = 5%`; `0.8% * sqrt(16) = 3.2%` — right.
- N092d–N092k (Borrower case): Alpha (`13,19,21,27`) mean `20`, var `25`, SD `5`, CV `0.25`; Beta (`14,24,30,32`) mean `25`, var `49`, SD `7`, CV `0.28`; Gamma mean `40`, var `144`, SD `12`, CV `0.30`; Pledged shares `15% / sqrt(25) = 3%`, `3% * sqrt(9) = 9%` — right.
- N093–N098n (Exam round): 68% range `8 ± 3 = 5% to 11%`; prob-weighted (`14% @ 0.6, 4% @ 0.4`) E `10%`, var `16*0.6 + 36*0.4 = 24`; `12% / sqrt(225) = 0.8%`; `1.4% * sqrt(100) = 14%`; `2.33 * 40 = 93.2` lakh rupees — right.

## Self-audit
- ALL-CAPS ordinary words: 0.
- Long dashes: 0.
- Exclamation marks per 3,000 words: 0 (0 in 3933 words).
- Hype or invented claims: 0.
- Spoken lesson codes: 0.
- Template phrases: 0.
- Numbered hook labels: 0.
- `[hold]` inside a sentence: 0.
- Hyphenated short forms: 0.
- Questions to the student: 31; questions ending with `[hold Ns]`: 31.
- Hooks: 4, plain and true, unnumbered in speech, none borrowed from B01 or B02.
- Facts: every formula, convention, and Basel 1996 / RBI rule matches the original script or `B4.3_B03.md`; 0 `[FACT?]` tags needed.
- Opening: cold-opens on the two-branch cash shortfall puzzle (`N001`–`N003`), deletes the duplicate scene (`N010`–`N012`), and bridges cleanly from B02's closing calculator question.
- Independent blind student review polish: rounded four-decimal spoken readouts to two decimals (`N034`, `N037`, `N042`, `N079`), re-read the five bond returns before the shortcut (`N045`), fed Alpha/Beta/Gamma numbers one unit per step (`N092c`–`N092h`) instead of dumping 10 numbers at once, planted the variance-below-one quirk in `N032b`, cut mechanical back-to-back micro-quiz repeats (`N025`, `N051`, `N069`–`N070`), trimmed four redundant late warm-ups (`N095`–`N098`) into a crisp 8-question exam round, split `N098f` into two calm beats, and clarified `"maximum one-day loss"` in `N098m`.
