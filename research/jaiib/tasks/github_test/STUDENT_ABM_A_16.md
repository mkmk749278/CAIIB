# STUDENT_ABM_A_16: the whole subject as a student · A20 to A21

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_16.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 16 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Advanced Bank Management (ABM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```
Repair faults first: a question without its answer, a broken promise between classes, a word used before it is explained, a rule that contradicts another class, a sentence nobody would say. NEW is the whole line, as a warm teacher says it: full sentences, no lists of bare figures, no slashes or symbols, no instruction to us. Leave a line alone if it is only a matter of taste. The pictures' maps are not to be repaired here.

## The classes

### Class A20: Four Forces in One Ledger: Time Series Components and Trend

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Dheeraj finishes checking last class's regression homework before opening the deposit ledger: given two regression lines with positive slopes zero point eight and zero point five, the correlation coefficient r is the positive square root of zero point eight times zero point five.
N002: Zero point eight times zero point five equals zero point four zero, and pressing square root gives plus zero point six three two five — keeping the plus sign because both slopes are positive.
N003: Open a clean sheet beside your basic calculator and step into Lucknow's five-year deposit review with us.
N004: Branch Manager Alka pins a five-year chart of quarterly branch deposits on the wall, and Regional Credit Head Kalpana asks a sharp question: is this branch truly growing, or are we just staring at festival cash?
N005: Look at what that single deposit line is doing all at once: across five years the baseline climbs steadily upward, every festival quarter jumps sharply and drops back, a three-year industry slowdown drags the whole line lower before recovery, and one sudden city flood month punches a deep one-off dent.
[MIND MAP ON SCREEN: Four-Force Deposit Waterfall splitting Actual Y into Trend (T), Seasonal (S), Cyclical (C), and Irregular (I)]
N006: Four completely different forces are stacked inside one line of numbers. If Alka mistakes a festival spike for permanent growth, or panics over one flood month, her branch budget will be wrong all year.
N007: Separating those four forces and measuring the true underlying trend is the heart of today's class on time series analysis.

**Pillar 1: The Four Components (TSCI) & Decomposition Models**
N008: Let us name our terms and letters aloud first, so every symbol is plain before we touch a single sum.
N009: A time series is a sequence of observations recorded at regular time intervals such as monthly or quarterly. We call the observed figure capital Y, and the four forces inside it TSCI, standing for Trend, Seasonal, Cyclical and Irregular variation.
N010: Force one is Secular Trend, written as capital T. It is the smooth long-term direction over many years — upward, downward or steady — like Gomti Bank's multi-year deposit growth or the long-run rise in the Consumer Price Index, CPI.
N011: Force two is Seasonal Variation, capital S: regular, predictable ups and downs that repeat inside one calendar year — every quarter, every month, or every festival season.
N012: At Gomti Bank, festival-quarter deposit surges and sweet-shop sales are seasonal; in healthcare, a doctor expecting more heat-stroke patients every summer is seasonal too. Notice one useful fact: annual totals wipe out seasonal swings because the high and low quarters cancel inside each year.
N013: Force three is Cyclical Variation, capital C: wave-like business swings around the trend line that stretch longer than one year — often three to seven years — without a fixed calendar date.
N014: Every business cycle moves through four classic phases. First prosperity, then recession. After that depression, and then recovery. When a past exam lists these phases, the answer is always cyclical variation. And the standard way to isolate it, after removing trend and season, is the residual method, meaning what is left over.
N015: Force four is Irregular Variation, capital I — also called random or erratic variation: unpredictable, one-off shocks with no repeating pattern, such as Lucknow's sudden flood month, a strike, or a natural disaster.
N016: Here many officers get confused: both seasonal and cyclical variations go up and down, so how do you separate them in one second? Check the clock.
N017: One line to keep: inside one year is seasonal; past one year is cyclical.
N018: Quick check: a branch sees higher cash withdrawals every Diwali, while its industrial loans dip across a three-year economic downturn. Which is seasonal and which is cyclical?
(pause 5 seconds)
N019: Diwali repeats inside one year on the calendar, so it is seasonal; the three-year downturn lasts longer than one year, so it is cyclical.
N020: Now how do those four forces combine to make the actual deposit number capital Y, and how do we break them back apart? Statistics uses two decomposition models: additive and multiplicative.
N021: In the additive model, capital Y equals T plus S plus C plus I. Here the seasonal, cyclical, and irregular pieces are fixed absolute rupee amounts — say, always plus ten crore every festival regardless of branch size — and the seasonal effects add up to zero across the year.
N022: In the multiplicative model, capital Y equals T times S times C times I. This is the default model in banking and economics because swings usually grow in proportion to the trend — say, twenty per cent above trend rather than a flat rupee jump.
N023: Under the multiplicative model, seasonal indices — percentage scores where one hundred means normal — average one hundred, so four quarterly indices sum to four hundred, and twelve monthly indices sum to one thousand two hundred.

**Pillar 2: Measuring Trend — Freehand Curve & Semi-Averages**
N024: Now Kalpana asks Alka to strip away the noise and measure Gomti Bank's secular trend line. There are four classic ways to measure trend: freehand curve, semi-averages, moving averages, and least squares.
N025: Method one, the freehand curve, is simply plotting the points and sketching a smooth line by eye. It is quick for a rough look, but highly subjective — two officers draw two different lines — so banks rarely rely on it for formal forecasts.
N026: Method two is the Semi-Average Method: you split the chronologically ordered series into two equal halves, compute the arithmetic mean of each half, plot each mean at its half's midpoint, and join the two points with a straight line.
N027: And if you have an odd number of years — say five years or seven years? You never put the middle year into either half, and you never include it in both. You discard the middle year completely so both halves stay equal.
N028: Let us work Dheeraj's five-year deposit table by Semi-Averages right now. Gomti Bank's annual deposits in crore rupees for Year one through Year five are two hundred ten, two hundred thirty-five, two hundred fifty, two hundred seventy-five, and three hundred five.
N029: Five is odd, so discard Year three's figure of two hundred fifty. First half is Year one and Year two: press two hundred ten plus two hundred thirty-five equals four hundred forty-five, divided by two equals two hundred twenty-two point five zero crore, centred at Year one point five.
N030: Second half is Year four and Year five: press two hundred seventy-five plus three hundred five equals five hundred eighty, divided by two equals two hundred ninety point zero zero crore, centred at Year four point five.
N031: Now find the annual trend rise: the gap between the two midpoints is four point five minus one point five, which is three years. Press two hundred ninety minus two hundred twenty-two point five equals sixty-seven point five, divided by three equals twenty-two point five zero crore rupees per year.
N032: For Alka, that gives a fast desk check: underlying deposits are climbing by roughly twenty-two point five crore rupees every year.
N033: Your turn — pause the video if you need a moment. Gomti Bank's retail advances in crore rupees over five consecutive years are forty, forty-eight, fifty-five, sixty-two, and seventy. Find both semi-averages and the annual trend rise using the Semi-Average Method.
(pause 20 seconds)
N034: Let us check your calculator. Five is odd, so discard the middle value fifty-five. First half: forty plus forty-eight equals eighty-eight, divided by two equals forty-four crore at Year one point five.
N035: Second half: sixty-two plus seventy equals one hundred thirty-two, divided by two equals sixty-six crore at Year four point five. Gap is three years: press sixty-six minus forty-four equals twenty-two, divided by three equals seven point three three crore rupees per year.

**Pillar 3: Moving Averages (Odd Period & Centred Even Period)**
N036: Method three is the Moving Average — MA for short — which smooths out short-term seasonal and random bumps by sliding a window of consecutive periods across the ledger, dropping the oldest figure and adding the next one each step.
[MIND MAP ON SCREEN: Odd vs Centred-Even Moving Average Ladder]
N037: When the window length is an odd number — like three years or five years — every window has a clean middle period, so you place the average right beside that middle year.
N038: Watch a three-year moving average on Dheeraj's same five-year deposit table on the board, starting at two hundred ten and rising to three hundred five.
N039: First window — Years one, two, three: press two hundred ten plus two hundred thirty-five plus two hundred fifty equals six hundred ninety-five, divided by three equals two hundred thirty-one point six seven, placed squarely on Year two.
N040: Slide one step — Years two, three, four: two hundred thirty-five plus two hundred fifty plus two hundred seventy-five equals seven hundred sixty, divided by three equals two hundred fifty-three point three three, placed on Year three.
N041: Slide once more — Years three, four, five: two hundred fifty plus two hundred seventy-five plus three hundred five equals eight hundred thirty, divided by three equals two hundred seventy-six point six seven, placed on Year four. Notice you lose one year at the start and one year at the end.
N042: Quarterly data brings a new problem: what if the window length is an even number, like a four-quarter moving average?
N043: Average Quarters one, two, three, and four, and where is the middle? Halfway between Quarter two and Quarter three — at period two point five. It does not sit on any real calendar quarter.
N044: To bring an even moving average back onto actual quarters, we take a two-period average of each consecutive pair of moving averages — called the Centred Moving Average, or CMA.
N045: Let us work branch officer Farooq's six-quarter cash deposit table right now: Quarters one through six hold forty, fifty-two, sixty, forty-eight, forty-four, and fifty-six crore rupees.
N046: Step one, compute the three uncentred four-quarter moving averages. First four: forty plus fifty-two plus sixty plus forty-eight equals two hundred, divided by four equals fifty point zero, sitting between Quarter two and Quarter three.
N047: Second four: fifty-two plus sixty plus forty-eight plus forty-four equals two hundred four, divided by four equals fifty-one point zero, sitting between Quarter three and Quarter four.
N048: Third four: sixty plus forty-eight plus forty-four plus fifty-six equals two hundred eight, divided by four equals fifty-two point zero, sitting between Quarter four and Quarter five.
N049: Step two, centre them in pairs. Average fifty point zero and fifty-one point zero: press fifty plus fifty-one equals one hundred one, divided by two equals fifty point five zero crore — now cleanly aligned on Quarter three.
N050: Average fifty-one point zero and fifty-two point zero: press fifty-one plus fifty-two equals one hundred three, divided by two equals fifty-one point five zero crore — cleanly aligned on Quarter four.
N051: Now your turn — pause the video if you need a moment. Five consecutive quarters of branch card spend in crore rupees are twenty, twenty-eight, thirty-six, twenty-four, and twenty-eight. Find the first two four-quarter moving averages, and then the Centred Moving Average for Quarter three.
(pause 20 seconds)
N052: Check your calculator line by line. First four quarters: twenty plus twenty-eight plus thirty-six plus twenty-four equals one hundred eight, divided by four equals twenty-seven point zero.
N053: Next four quarters: twenty-eight plus thirty-six plus twenty-four plus twenty-eight equals one hundred sixteen, divided by four equals twenty-nine point zero. Now centre them for Quarter three: twenty-seven plus twenty-nine equals fifty-six, divided by two equals twenty-eight point zero crore rupees.
N054: A second line to keep: odd semi-averages drop the middle; even moving averages centre in two.

**Pillar 4: Method of Least Squares (Odd N & Even N)**
N055: Moving averages smooth the past, yes, but they stop short at both ends of the table and cannot give you a clean formula to forecast two years ahead. For that, banks rely on Method four: the Method of Least Squares.
N056: Least Squares fits the unique straight line Y-c equals a plus b times capital X that makes the sum of squared vertical gaps between actual Y and trend Y-c as small as mathematically possible.
N057: Here a is the trend value at the origin where capital X equals zero, and b is the slope — the change in trend for every one-unit step in capital X.
N058: Now a shortcut that saves you half the work. Normally finding a and b requires solving two simultaneous normal equations — slow work under exam pressure.
N059: But if we code the middle of the time periods as zero so that the sum of capital X equals zero, two whole terms vanish instantly, leaving two short formulas: a equals sum of Y divided by n, and b equals sum of X times Y divided by sum of X squared.
N060: There is one condition: those two shortcut formulas work only when the coded X values add up to zero. If you code five years as one through five, their sum is fifteen, not zero, so the shortcuts give a wrong answer.
N061: A third line: shortcuts work only when X sums to zero.
N062: Let us fit the odd-year least-squares line first on Dheeraj's five-year Gomti Bank deposit table: two hundred ten, two hundred thirty-five, two hundred fifty, two hundred seventy-five, and three hundred five crore for Years one to five, and forecast Year seven.
N063: With five odd years, put zero on the middle Year three. Then X runs minus two, minus one, zero, plus one, plus two. Sum of X is zero. Square each X and add: four plus one plus zero plus one plus four gives sum of X squared equal to ten.
N064: Now add all five deposits: two hundred ten plus two hundred thirty-five plus two hundred fifty plus two hundred seventy-five plus three hundred five equals one thousand two hundred seventy-five. Press one thousand two hundred seventy-five divided by five equals two hundred fifty-five. So a equals two hundred fifty-five crore.
N065: Next compute each X times Y: minus two times two hundred ten is minus four hundred twenty; minus one times two hundred thirty-five is minus two hundred thirty-five; zero times two hundred fifty is zero; plus one times two hundred seventy-five is plus two hundred seventy-five; plus two times three hundred five is plus six hundred ten.
N066: Add the positive products first: two hundred seventy-five plus six hundred ten equals eight hundred eighty-five. Subtract the negative side from eight hundred eighty-five: eight hundred eighty-five minus four hundred twenty minus two hundred thirty-five equals plus two hundred thirty. Now divide two hundred thirty by ten: b equals twenty-three crore rupees per year.
N067: To forecast Year seven: Year seven is four years past our origin Year three, so X equals plus four. On your basic calculator, multiply first: press twenty-three times four equals ninety-two, then plus two hundred fifty-five equals three hundred forty-seven crore rupees.
N068: Now watch what happens when the number of years is even — say four years or six years — past papers like it, because there is no single middle year.
[MIND MAP ON SCREEN: Odd & Even Least Squares Coding Strip: Odd (−2, −1, 0, +1, +2) vs Even (−3, −1, +1, +3)]
N069: If you have four years — Years one, two, three, four — the centre falls halfway between Year two and Year three. To avoid messy decimals like minus one point five and minus zero point five, we measure X in half-year steps.
N070: So the four years take the odd steps minus three, minus one, plus one and plus three. Notice two things: they still sum cleanly to zero, and every consecutive year jumps by two units of X, so Year five will be plus five and not plus four.
N071: The fourth line: even years step by twos — minus three, minus one, plus one, plus three.
N072: Let us work Farooq's four-year fee-income table right now: Years one through four earned ten, fourteen, sixteen, and twenty crore rupees. Fit the even-year least-squares line and forecast Year five.
N073: First, sum of X squared: nine plus one plus one plus nine equals twenty. Next, sum of Y: ten plus fourteen plus sixteen plus twenty equals sixty. Press sixty divided by four equals fifteen point zero — that is our intercept a.
N074: Now X times Y: minus three times ten is minus thirty; minus one times fourteen is minus fourteen; plus one times sixteen is plus sixteen; plus three times twenty is plus sixty. Positive side is seventy-six, minus forty-four gives sum of XY equal to thirty-two.
N075: Press thirty-two divided by twenty equals one point six zero crore per half-year — which means three point two zero crore per full year. Now forecast Year five: remember each year jumps by two, so after plus three comes X equal to plus five. Press one point six zero times five equals eight, plus fifteen equals twenty-three crore rupees.
N076: Your turn — pause the video if you need extra time on your calculator. Look at Kalpana's four-year digital transactions in lakh on the board: twenty, twenty-four, thirty, and thirty-four, with the even-year X codes beside them. Find a and b, then forecast Year five at X equal to plus five.
(pause 25 seconds)
N077: Sum of Y: twenty plus twenty-four plus thirty plus thirty-four equals one hundred eight; divided by four equals twenty-seven point zero. So a equals twenty-seven.
N078: Next, X times Y: minus three times twenty is minus sixty; minus one times twenty-four is minus twenty-four; plus one times thirty is plus thirty; plus three times thirty-four is plus one hundred two. Positive side is one hundred thirty-two minus eighty-four equals forty-eight. Divide forty-eight by twenty to get b equal to two point four zero.
N079: Finally, Year five sits at X equal to plus five: press two point four zero times five equals twelve, plus twenty-seven equals thirty-nine lakh digital transactions.
N080: Before our case study, keep two quick extra topics in your pocket, the second-degree parabola and trend percentages, both of which have appeared in past exams.
N081: First, when growth curves upward or bends instead of moving in a straight line, we fit a curve called a second-degree parabola: Y-c equals a plus b times X plus c times X squared. The one exam shortcut to remember is that whenever X is centred so sum of X and sum of X cubed are zero, the middle coefficient b is still simply sum of XY divided by sum of X squared.
N082: Second, Percentage of Trend equals actual Y divided by trend value Y-c times one hundred — for instance, if actual deposits are two hundred fifty crore against a trend of two hundred crore, two hundred fifty divided by two hundred times one hundred gives one hundred twenty-five per cent, showing actual business stands twenty-five per cent above trend.
N082p: Watch out for a lookalike exam term that asks for a different calculation. A trend percentage against a base year has no trend line in it. Sales were two hundred crore in the base year, and now they are two hundred fifty. Fifty divided by two hundred, times one hundred: a rise of twenty-five per cent.
N082a: Returning to Percentage of Trend, there is one close cousin called the relative cyclical residual: take actual minus trend, divide by the trend, and multiply by one hundred.
N082b: Another branch has two hundred twenty-five crore, against a trend of two hundred fifty. What is its percentage of trend, and what is its relative cyclical residual?
(pause 12 seconds)
N082c: Ninety per cent of trend. And the residual is minus ten per cent, because the branch is ten per cent below its trend. The two always differ by one hundred.
N082d: These two figures also show you an outlier, a figure that lies far away from all the others. If most years are within five per cent of trend, and one year is forty per cent above, look at that year first.
N082e: Now come back to the second-degree parabola for a moment. Its middle number, b, was easy. To find a and c, there are two equations. The sum of Y is n times a, plus c times the sum of X squared. And the sum of X squared Y is a times the sum of X squared, plus c times the sum of X to the power four. Keep both equations handy when a parabola sum appears.
N082f: Five years: ten, thirteen, eighteen, twenty-five, thirty-four. The sum of Y is one hundred. The sum of X squared times Y is two hundred fourteen. With X coded from minus two to plus two, X squared adds to ten, and X to the power four adds to thirty-four.
N082g: So one hundred is five a plus ten c. And two hundred fourteen is ten a plus thirty-four c. Double the first one and take it away from the second. What is left?
(pause 15 seconds)
N082h: Fourteen is fourteen c. So c is one. Put it back in the first equation: five a is ninety, and a is eighteen.
N082i: And look at the table. Eighteen is exactly the middle year, where X is zero.

**Summary Board Before the Case Study**
N083: The four forces, the two models and the four ways to find a trend: that is the whole class.
N084: Jot down those four forces, two models, and four trend methods in your notebook, and then come with me to a new branch.

**Case Study: Mahi Bank, Udaipur (Five Exam-Style Questions)**
N085: Leave Lucknow behind and step into Mahi Bank's Udaipur branch, where Branch Manager Vikram is reviewing five consecutive years of annual gold-loan balances with Credit Officer Shraddha and Operations Officer Narendar.
N086: Jot down Udaipur's five annual gold-loan figures in crore rupees from Year one to Year five: eighty, ninety-two, one hundred, one hundred twelve, and one hundred twenty-six.
N087: Five questions follow, in the style of the exam.
N088: Question one: assign coded X values with origin at Year three so that sum of X equals zero, and calculate the least-squares intercept a in crore rupees.
(pause 15 seconds)
N089: Because five is odd, X runs minus two, minus one, zero, plus one, plus two, summing to zero. Add all five figures: eighty plus ninety-two plus one hundred plus one hundred twelve plus one hundred twenty-six equals five hundred ten. Divide five hundred ten by five: intercept a equals one hundred two crore rupees.
N090: Question two: calculate sum of XY, sum of X squared, and the annual slope b of the least-squares linear trend line.
(pause 25 seconds)
N091: Let us check each product. Minus two times eighty is minus one hundred sixty; minus one times ninety-two is minus ninety-two; zero times one hundred is zero; plus one times one hundred twelve is plus one hundred twelve; plus two times one hundred twenty-six is plus two hundred fifty-two.
N092: Positive side is three hundred sixty-four, minus two hundred fifty-two gives sum of XY equal to one hundred twelve. Sum of X squared is ten. Press one hundred twelve divided by ten equals eleven point two zero crore rupees per year — so Udaipur's trend line is Y-c equals one hundred two plus eleven point two zero X.
N093: Question three: using Udaipur's trend equation, forecast the gold-loan book for Year seven.
(pause 12 seconds)
N094: Year seven is four years past Year three, so X equals plus four. Press eleven point two zero times four equals forty-four point eight zero, then plus one hundred two equals one hundred forty-six point eight zero crore rupees.
N095: Now Question four: Shraddha calculates the three-year moving average for Year three — and Narendar remarks that taking a moving average eliminates the secular trend along with seasonal noise. First compute the Year three moving average, and second say whether Narendar is right.
(pause 15 seconds)
N096: Part a: average Years two, three, and four — press ninety-two plus one hundred plus one hundred twelve equals three hundred four, divided by three equals one hundred one point three three crore rupees.
N097: Part b — watch out for a near miss here: moving averages smooth out seasonal, cyclical, and irregular fluctuations, so Narendar is wrong — a moving average never eliminates the secular trend; in fact, its whole job here is to reveal the secular trend cleanly.
N098: Now Question five — the closing twist at Udaipur. In Year five, actual gold loans were one hundred twenty-six crore against a least-squares trend value of one hundred twenty-four point four zero crore — check it: one hundred two plus eleven point two zero times two. First find the Percentage of Trend for Year five; second, if wedding demand lifts gold loans every autumn quarter inside the year, which time-series component is that?
(pause 15 seconds)
N099: Part a: press one hundred twenty-six divided by one hundred twenty-four point four zero equals one point zero one two eight six, times one hundred equals one hundred one point two nine per cent — actual gold loans sat about one point three per cent above trend.
N100: Part b: recurring autumn wedding demand repeats on the calendar inside one year, so it is Seasonal Variation. Five out of five at Mahi Bank, Udaipur.

**Closing Recall, Homework & Bridge to Next Class**
N101: Put your pen down and say all four memory hooks back to yourself: seasonal versus cyclical clock, odd semi-averages and even moving averages, the least-squares shortcut condition, and the even-year X steps.
(pause 12 seconds)
N102: Check all four hooks aloud. One: inside one year is seasonal; past one year is cyclical. Two: odd semi-averages drop the middle; even moving averages centre in two.
N103: Three: shortcuts work only when X sums to zero. Four: even years step by twos — minus three, minus one, plus one, plus three.
N104: Back in Lucknow, Alka now has a clean separation of all four forces inside Gomti Bank's deposit chart: the long-term secular climb measured by least squares, the recurring festival peaks, the multi-year business cycle, and that one-off flood dip.
[MIND MAP ON SCREEN: centre "Time Series Analysis" · "Four Components TSCI: Secular Trend T long-term direction; Seasonal S repeats inside one year; Cyclical C past one year, four phases; Irregular I one-off shocks, residual isolates C" · "Decomposition Models: Additive Y = T+S+C+I; Multiplicative Y = T×S×C×I; Multiplicative default in banking; Quarterly indices sum 400, monthly 1200" · "Freehand and Semi-Averages: Freehand curve quick but subjective; Semi-averages split series into two halves; Odd years discard middle year completely; Annual rise = gap / midpoint difference" · "Moving Averages: Smooths seasonal, cyclical, irregular noise; Never eliminates secular trend (trap); Odd period sits on middle year; Even period centres in two-period pairs" · "Least Squares Trend: Yc = a+bX minimises squared gaps; Shortcuts require sum of X=0 (trap); a = sum(Y)/n, b = sum(XY)/sum(X²); Even years step by twos: -3,-1,+1,+3" · "Parabola and Trend Share: Curved trend uses second-degree parabola; Centred parabola keeps b = sum(XY)/sum(X²); Percentage of Trend = (Y/Yc)×100"]
N105: Here is your one-line homework to bring into next class — write it cleanly at the foot of your page.
N106: In a six-year time series with an even number of years, what coded X values can you assign so that the sum of X equals zero without using decimals?
N107: Next class, we tackle the seasonal spikes directly: building seasonal indices by ratio to moving average, deseasonalising branch figures, and setting quarterly branch quotas.
N108: Keep those four time-series forces separated on every branch sheet you read, and I will meet you back at the desk when we measure the festival spikes themselves.

### Class A21: Growth or the Festival? Seasonal Index, Irregular Shocks, and Forecasting

**Warm-up**
N001: Welcome back to Gomti Bank's Lucknow desk; today the sales team is already passing around sweets over a forty-eight per cent quarterly jump, and we are about to test whether that jump is real growth or just the festival calendar.
N002: First, let us check the homework from last time on coding an even number of years for a trend line.
N003: In a six-year time series from two thousand twenty-one to two thousand twenty-six — an even count of six years — what coded X values can you assign so that the sum of X equals zero without using any decimals?
(pause 8 seconds)
N004: Place the origin right between the two middle years, two thousand twenty-three and two thousand twenty-four, and step by two half-years at a time in odd numbers from minus five up to plus five. They add neatly to zero with no decimals in sight.
N005: Now look at the celebration unfolding in Lucknow's retail loan bay. Average third-quarter disbursements hit one hundred twenty-four crore rupees, compared with eighty-four crore rupees in the first quarter — almost forty-eight per cent higher.
N006: Alka raises an eyebrow and asks Dheeraj, did our branch truly surge by forty-eight per cent, or does every single October-to-December festival quarter naturally run that high?
N007: By the end of this class, you will be able to build a seasonal index, strip seasonality out of raw figures, turn an annual target into quarterly quotas, spot irregular shocks, run single exponential smoothing, and grade any forecast using three standard error measures.

**Seasonal index by simple averages and taking the season out**
N008: In the last class we split a time series into four pieces: trend, seasonal, cyclical and irregular. Today we begin with the seasonal piece.
N009: We measure it with a seasonal index, SI. An ordinary quarter is one hundred. If a quarter has an index of one hundred eighteen, it normally runs eighteen per cent above the average. An index of eighty means twenty per cent below.
N010: When the figures are not climbing steeply from year to year, there is a simple way to find it, called the method of simple averages. Let us do it with Lucknow's two years on the board.
N011: Step one: find the average of each quarter across the years. First quarter: eighty plus eighty-eight is one hundred sixty-eight, divided by two equals eighty-four. Second quarter: one hundred plus one hundred eight divided by two equals one hundred four.
N012: Third quarter: one hundred twenty plus one hundred twenty-eight divided by two equals one hundred twenty-four. Fourth quarter: one hundred plus one hundred sixteen divided by two equals one hundred eight.
N013: Step two: find the grand average of those four quarterly averages. Add eighty-four, one hundred four, one hundred twenty-four, and one hundred eight — they sum to four hundred twenty. Divide four hundred twenty by four, and the grand average is one hundred five crore rupees.
N014: Step three: divide each quarter's average by the grand average and multiply by one hundred. That gives each quarter's seasonal index.
N015: On your basic eight-function calculator, one step per line. First quarter: eighty-four divided by one hundred five equals zero point eight zero; times one hundred equals eighty point zero zero.
N016: Do the second quarter the same way: one hundred four divided by one hundred five, times one hundred. You get ninety-nine point zero five.
N017: And the other two come to one hundred eighteen point one zero for the third quarter, and one hundred two point eight six for the fourth.
N018: Check the total: eighty plus ninety-nine point zero five plus one hundred eighteen point one zero plus one hundred two point eight six comes to four hundred point zero one; that last one is only our rounding. The true total is four hundred.
N019: Now Alka asks the real question: take the festival season out of that one hundred twenty-four crore third-quarter average. Removing the seasonal pull from an actual figure is called deseasonalising.
N020: This is where most people slip. To take the season out, divide by the index. Do not multiply. The third quarter is already pushed up by the festival. If you multiply, you push it up even more. Dividing brings it back to an ordinary quarter.
N021: Run it on the basic calculator: one hundred twenty-four divided by one hundred eighteen point one zero is one point zero five, rounded; multiply by one hundred — you get one hundred five crore rupees.
N022: Now the first quarter: eighty-four divided by eighty, times one hundred. Again one hundred five crore. So without the festival, both quarters are at the same level. That forty-eight per cent was the calendar, not growth.
N023: But what if the sales are also climbing every year? Then the simple method mixes growth with season, and we use another one, the ratio-to-moving-average method. We go through it step by step.
N023a: First, take the average of every four quarters in a row. This is the moving average. It has all four seasons inside it, so the season goes out. But four is an even number, so the middle of four quarters falls between two quarters.
N023b: So we average two consecutive four-quarter averages, and now it sits exactly on one quarter. This is the centred moving average, CMA. Then divide each real figure by its CMA, times one hundred. Take the average for each quarter, and bring the total to four hundred.
N024: That last step is needed in every method. Four quarterly indices must add up to four hundred, and twelve monthly ones to one thousand two hundred. If they do not, multiply each one by four hundred and divide by the total you have.
N024a: One small exam twist inside that averaging step: papers often ask for the modified mean, also called the revised mean. When you have several ratios for the same quarter across different years, throw out the highest and the lowest before averaging, because one strange year can pull the average away.
N024b: For the first quarter, the ratios are eighty-two, eighty-six, eighty-eight, ninety, and one hundred fourteen. What is the modified mean?
(pause 18 seconds)
N024c: Throw out eighty-two and one hundred fourteen. The other three add up to two hundred sixty-four, and divided by three, that is eighty-eight. The ordinary average would say ninety-two, only because of that one strange year.
N024d: Then you do the same last step as before: make the four quarters add up to four hundred.
N025: Keep this first pocket line steady: four quarters total four hundred, twelve months total twelve hundred.
N026: Your turn on the board, with two years of quarterly gold-loan disbursals in crore rupees: first quarter sixty and sixty-eight, second quarter seventy-two and eighty, third quarter ninety-two and one hundred, and fourth quarter eighty and eighty-eight. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees. Pause the video if you need longer.
(pause 15 seconds)
N027: Let us walk through each step. First, the four quarter averages: sixty plus sixty-eight divided by two is sixty-four; seventy-two plus eighty divided by two is seventy-six; ninety-two plus one hundred divided by two is ninety-six; eighty plus eighty-eight divided by two is eighty-four.
N028: Second, the grand average: add sixty-four, seventy-six, ninety-six, and eighty-four to get three hundred twenty; divide by four — the grand average is eighty.
N029: Third, the third-quarter seasonal index: ninety-six divided by eighty equals one point two zero; multiply by one hundred — the third-quarter seasonal index is one hundred twenty.
N030: Fourth, deseasonalise one hundred forty-four crore rupees by dividing: one hundred forty-four divided by one hundred twenty equals one point two zero; multiply by one hundred — the deseasonalised figure is one hundred twenty crore rupees.

**Quarterly quotas from seasonal indices**
N031: Now Regional Credit Head Kalpana sends Alka an annual retail-loan target of four hundred eighty crore rupees for the coming year. If Alka simply splits four hundred eighty equally into one hundred twenty crore every quarter, the team will miss in the quiet first quarter and coast effortlessly through the festival third quarter.
N032: Seasonal indices solve that cleanly. To turn an annual target into fair quarterly quotas, divide the annual target by four to get the average quarterly target, and then multiply by each quarter's seasonal index divided by one hundred.
N033: To keep the sum easy, let us take new, round indices for the coming year: eighty, ninety-five, one hundred twenty and one hundred five. First, four hundred eighty divided by four. An average quarter is one hundred twenty crore rupees.
N034: Now multiply one hundred twenty by each index divided by one hundred. First quarter: one hundred twenty times eighty divided by one hundred equals ninety-six crore. Second quarter: one hundred twenty times ninety-five divided by one hundred equals one hundred fourteen crore.
N035: Third quarter: one hundred twenty times one hundred twenty divided by one hundred equals one hundred forty-four crore. Fourth quarter: one hundred twenty times one hundred five divided by one hundred equals one hundred twenty-six crore. Check the total: ninety-six plus one hundred fourteen plus one hundred forty-four plus one hundred twenty-six equals exactly four hundred eighty crore rupees.
N036: Put the two directions side by side so you never reverse them — our second pocket line: divide to strip the season out, multiply to build the quota in.
N037: Your turn by ear. A zone gives a branch an annual deposit target of six hundred crore rupees, and the fourth-quarter seasonal index is one hundred fifteen. What is the branch's fourth-quarter deposit quota?
(pause 15 seconds)
N038: Divide six hundred by four to get an average quarter of one hundred fifty crore rupees. Multiply one hundred fifty by one hundred fifteen to get seventeen thousand two hundred fifty, then divide by one hundred — the fourth-quarter quota is one hundred seventy-two point five zero crore rupees.

**Irregular variation**
N039: Once you remove trend, seasonal swings, and multi-year business cycles from a time series, one piece still remains: irregular variation, written as capital I.
N040: In an additive model, irregular variation is what is left after subtracting trend, seasonal, and cyclical pieces from the actual value. In a multiplicative model, first multiply trend, seasonal and cyclical with each other. Then divide the actual value by that product.
N041: It is the sudden shock: a flood that closes the roads, a strike, an earthquake, a policy that changes overnight. It follows no calendar. So we never put it into a forecast.
N042: Past papers give an example and ask you which kind it is. Look at the calendar.
N043: Seasonal comes back within one year, at the same time: raincoats every monsoon, sweets every Diwali. Cyclical takes several years, when the economy goes up and then slows down. Irregular comes without warning, and it need not come again.
N044: Quick check by ear. A hospital sees a sharp rise in heat-stroke patients every May, and a bank sees a sharp rise in retail gift-card purchases every October. Which time-series component do both examples represent?
(pause 5 seconds)
N045: Seasonal variation — both repeat on a fixed annual calendar cycle of one year or less. Never label them cyclical just because they go up and down.

**Single exponential smoothing**
N046: Now a different need. Alka wants a forecast for next month's loan logins only, and she does not want to keep ten years of figures for it. A small formula does this. It is called single exponential smoothing.
N047: Single exponential smoothing builds next period's forecast by blending just two numbers: the latest actual figure, called D, and the latest forecast, called F, using a weight called alpha.
N048: The formula: next forecast equals alpha times last actual, plus one minus alpha times last forecast. Alpha is the smoothing constant, always greater than zero and at most one.
N049: There is an equivalent error-correction way to read the same formula: start with last period's forecast, and add alpha times last period's forecast error — actual minus forecast. Both forms give the same rupee number every time.
N050: Why exponential? Last month's figure gets the biggest share. The month before gets a smaller share, the one before that still smaller. Every step back, the share shrinks by the same proportion.
N051: A question papers like: which value gives a smoother forecast — alpha equal to zero point one, or alpha equal to zero point nine?
N052: A small alpha is the smooth one. When alpha is zero point one, ninety per cent of the weight stays on the steady old forecast and only ten per cent reacts to last month's bump. When alpha is zero point nine, ninety per cent chases the latest month's jump, noise and all.
N053: Carry that third pocket line: small alpha smooths the noise, big alpha chases the latest month.
N054: Let us work Lucknow's three-month loan-login table on the board with alpha equal to zero point three zero, so one minus alpha is zero point seven zero. Starting forecast F one is one hundred logins; actual logins for months one, two, and three are one hundred ten, one hundred four, and one hundred sixteen.
N055: Forecast for month two, F two: zero point three zero times one hundred ten equals thirty-three. Zero point seven zero times one hundred equals seventy. Add thirty-three and seventy — F two equals one hundred three point zero zero.
N056: Forecast for month three, F three: zero point three zero times one hundred four equals thirty-one point two zero. Zero point seven zero times one hundred three equals seventy-two point one zero. Add them — F three equals one hundred three point three zero.
N057: Forecast for month four, F four: zero point three zero times one hundred sixteen equals thirty-four point eight zero. Zero point seven zero times one hundred three point three zero equals seventy-two point three one. Add them — F four equals one hundred seven point one one logins.
N058: Notice how cleanly the error-correction check confirms F four: month three error was one hundred sixteen minus one hundred three point three zero, which is twelve point seven zero; multiply by zero point three zero to get three point eight one; add to one hundred three point three zero — one hundred seven point one one.
N059: Your turn by ear. Alpha equals zero point four zero, last month's forecast was one hundred fifty accounts, and last month's actual figure came in at one hundred sixty-five accounts. Compute next month's forecast using single exponential smoothing.
(pause 18 seconds)
N060: Multiply zero point four zero by one hundred sixty-five to get sixty-six. One minus zero point four zero is zero point six zero; multiply zero point six zero by one hundred fifty to get ninety. Add sixty-six and ninety — next month's forecast is one hundred fifty-six accounts.

**Forecast errors: MAD, MSE, and MAPE**
N061: How does Alka know whether alpha equal to zero point three zero is accurate enough, or whether she should test another alpha? She grades the forecast with three error measures on one small table.
N062: First, define forecast error for each period, written as lowercase e: actual demand D minus forecast F. Always take the size of each miss carefully so pluses and minuses do not cancel out and hide bad errors.
N063: Measure one is MAD — Mean Absolute Deviation. Drop the minus signs on every error, add up those absolute misses, and divide by the number of periods. MAD tells you the average miss in the original units, such as logins or crore rupees.
N064: Measure two is MSE — Mean Squared Error. Square each error, add up the squared errors, and divide by the number of periods. Because squaring blows up big numbers, MSE punishes large misses far more heavily than MAD — and software usually picks the alpha that gives the lowest MSE.
N065: Measure three is MAPE — Mean Absolute Percentage Error. For each period, divide the absolute error by that period's actual value, multiply by one hundred to make it a percentage, and average those percentages across the periods. MAPE is scale-free, so Alka can compare a small branch against a metro branch fairly — though remember MAPE breaks if an actual value is zero.
N066: Carry this fourth pocket line: absolute for MAD, squared for MSE, divided by actual for MAPE.
N067: Let us compute all three measures on Lucknow's three-month smoothing table already on the board. Month one: actual one hundred ten, forecast one hundred, error plus ten. Month two: actual one hundred four, forecast one hundred three, error plus one. Month three: actual one hundred sixteen, forecast one hundred three point three zero, error plus twelve point seven zero.
N068: First, MAD. Add the three absolute errors: ten plus one plus twelve point seven equals twenty-three point seven. Divide twenty-three point seven by three — MAD equals seven point nine zero logins.
N069: Second, MSE. Square each error one by one: ten times ten equals one hundred; one times one equals one; twelve point seven times twelve point seven equals one hundred sixty-one point two nine. Add them: one hundred plus one plus one hundred sixty-one point two nine equals two hundred sixty-two point two nine. Divide by three — MSE equals eighty-seven point four three.
N070: Third, MAPE. Divide each absolute error by its own actual value. Month one: ten divided by one hundred ten times one hundred equals nine point zero nine per cent. Month two: one divided by one hundred four times one hundred equals zero point nine six per cent. Month three: twelve point seven divided by one hundred sixteen times one hundred equals ten point nine five per cent.
N071: Add the three percentages: nine point zero nine plus zero point nine six plus ten point nine five equals twenty-one point zero zero per cent. Divide twenty-one by three — MAPE equals seven point zero zero per cent. On average, Lucknow's forecast missed actual logins by seven per cent.
N072: Your turn on the board — one small three-month table. Actual deposits D are fifty, eighty, and one hundred crore rupees; forecasts F are forty-five, eighty-eight, and ninety-five crore rupees. Work out MAD, MSE, and MAPE. Pause the video if you want extra time.
(pause 15 seconds)
N073: Check the three errors first: fifty minus forty-five is plus five; eighty minus eighty-eight is minus eight; one hundred minus ninety-five is plus five.
N074: First, MAD: drop the minus sign on eight, add five plus eight plus five to get eighteen, divide by three — MAD equals six point zero zero crore rupees.
N075: Second, MSE: square each error — twenty-five, sixty-four, twenty-five — add them to get one hundred fourteen, divide by three — MSE equals thirty-eight point zero zero.
N076: Third, MAPE: five divided by fifty is ten per cent; eight divided by eighty is ten per cent; five divided by one hundred is five per cent. Add ten plus ten plus five to get twenty-five per cent, divide by three — MAPE equals eight point three three per cent.

**Practice case**
N077: Now a new branch. Step east to Ranchi, at Sone Commercial Bank's regional hub.
N078: Branch Manager Manoj, Analytics Officer Pallavi, and Operations Officer Vikas are reviewing ATM cash demand and deposit forecasts. Five exam-style questions — let us work through them one by one.
N079: Question one stands on the board. Pallavi computes four raw quarterly seasonal indices for ATM cash outflow: first quarter eighty, second quarter ninety-six, third quarter one hundred twenty, fourth quarter ninety-six. Their total is three hundred ninety-two. Normalise the third-quarter seasonal index of one hundred twenty.
(pause 15 seconds)
N080: Four quarterly indices must sum to four hundred, so the adjustment factor is four hundred divided by three hundred ninety-two, which equals one point zero two zero four. Multiply one hundred twenty by one point zero two zero four — the normalised third-quarter seasonal index is one hundred twenty-two point four five.
N081: The near miss is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred — whenever quarterly indices miss four hundred, always scale them by four hundred over the raw sum.
N082: Question two. Using that normalised third-quarter seasonal index of one hundred twenty-two point four five, Pallavi looks at actual third-quarter ATM cash outflow of two hundred forty-five lakh rupees. Strip out the seasonal effect to find the deseasonalised cash outflow.
(pause 12 seconds)
N083: Divide actual outflow by the seasonal index and multiply by one hundred: two hundred forty-five divided by one hundred twenty-two point four five equals two point zero zero zero eight; multiply by one hundred — the deseasonalised outflow is two hundred point zero eight lakh rupees.
N084: Many pick the trap of multiplying two hundred forty-five by one point two two four five and reporting three hundred lakh rupees — remember, multiplying adds seasonality in, while dividing takes seasonality out.
N085: Question three. During that same third quarter, a sudden three-day local transport strike cuts ATM cash withdrawals by thirty lakh rupees. Vikas asks whether Pallavi should treat that thirty lakh drop as seasonal variation and build it into next year's third-quarter quota. What should Pallavi tell him?
(pause 7 seconds)
N086: Pallavi should tell him no: an unannounced transport strike is irregular variation — a random, non-repeating shock — so it must never be projected into next year's seasonal quota.
N087: Do not mix up a one-off strike or flood with seasonal variation just because it happened inside a peak quarter; only events that repeat on a fixed annual calendar belong in the seasonal index.
N088: Question four. Next, Vikas wants to forecast weekly branch footfall using single exponential smoothing. Because weekly footfall bounces around with random noise, he wants a very smooth forecast line, so he sets alpha equal to zero point eight five. Is Vikas right or wrong, and what should he pick instead?
(pause 9 seconds)
N089: Vikas is wrong. Setting alpha to zero point eight five puts eighty-five per cent weight on last week's noisy jump and makes the forecast swing wildly; to smooth out random noise, he should pick a small alpha such as zero point one five or zero point two zero.
N090: Watch out for the wording trap that associates a big smoothing constant with more smoothing — in exponential smoothing, the smaller the alpha, the smoother the line.
N091: Question five — final check at Ranchi. Manoj compares two deposit-forecast models over two months. Model A had forecast errors of plus four and minus four crore rupees. Model B had forecast errors of plus one and minus seven crore rupees. Both models have a MAD of four crore, so Vikas claims they are equally accurate. Compute MSE for both models and state which model wins on MSE.
(pause 20 seconds)
N092: For Model A: four squared is sixteen, minus four squared is sixteen; sixteen plus sixteen is thirty-two, divided by two gives an MSE of sixteen. For Model B: one squared is one, minus seven squared is forty-nine; one plus forty-nine is fifty, divided by two gives an MSE of twenty-five. Model A wins clearly on MSE — sixteen against twenty-five.
N093: The common slip here is assuming equal MAD means equal MSE — squaring errors means one big miss of seven hurts Model B far more than two moderate misses of four hurt Model A.
N093a: Manoj signs off on Ranchi's ATM cash plan. Before we wrap up, there is one more forecasting name that came up repeatedly in twenty twenty-six exam papers, and it builds straight on the smoothing idea you just learned: ARMA. It sounds hard, but you already know both halves of it.
N093b: AR is autoregressive. Today's figure is guessed from its own past figures. Those past figures are called lags. Last month is lag one, the month before is lag two.
N093c: MA is moving average, but not the moving average that we drew before. Here it means the past mistakes of the forecast. What we missed last month helps us to correct this month. Those mistakes are called residuals.
N093d: Let us use it once. The model has a fixed constant of twenty, plus zero point seven times last month's figure and zero point four times last month's error. Last month was one hundred crore, and the real figure was five crore above the forecast. What is this month's forecast?
(pause 12 seconds)
N093e: Twenty plus seventy plus two. Ninety-two crore.
N093f: ARMA works only when the series is steady, with no climb and no fall in the long run. The word for that is stationary. If the figures keep climbing, we first take the differences from month to month, and then the name gets one more letter: ARIMA.
N093g: So in ARMA, which word means the past values, and which word means the past errors?
(pause 8 seconds)
N093h: Lags are the past values. Residuals are the past errors.
N094: That is every forecasting tool for today.

**Closing**
N095: Now without your notes. What must the four quarterly indices add up to? To take the season out, do we divide or multiply? Which alpha gives a smooth line, a small one or a big one? And which error measure punishes one big miss the most?
(pause 20 seconds)
N096: Four hundred. We divide to take the season out, and multiply to build a quota. A small alpha is smooth. And MSE punishes the big miss, because it squares it.
[MIND MAP ON SCREEN: centre "Seasonality and Smoothing" · "Seasonal Index Rules: Simple averages vs ratio-to-moving-average CMA; 4 quarters sum to 400; 12 months sum to 1200; Scale by 400 / raw sum" · "Deseasonalise vs Quota: Deseasonalise = Actual / SI x 100; Multiplying instead of dividing (trap); Quarterly quota = Avg quarter x SI/100" · "Time-Series Components: Seasonal repeats within one calendar year; Cyclical swings span several years; Irregular = strike/flood, never project; Additive subtracts, multiplicative divides by TxSxC" · "Exponential Smoothing: Next F = alpha*D + (1-alpha)*F; Error form = F + alpha(D-F); Alpha lies in (0, 1]; Small alpha = smoother line (trap)" · "Forecast Error Measures: Forecast error e = Actual - Forecast; MAD = average of absolute errors; MSE = average of squared errors; MAPE = avg(|e|/Actual)%, breaks at zero"]
N097: And keep one last rule: a strike or a flood of this year never goes into next year's target.
N098: One short homework sum before our next class: if actual branch deposits in May were two hundred crore rupees and the May forecast was one hundred ninety crore rupees, what is the June forecast using single exponential smoothing with alpha equal to zero point two zero?
N099: Back in Lucknow, Alka sends Kalpana the deseasonalised report and realistic quarterly quotas — and Kalpana comes back with a new puzzle: given limited staff hours and a fixed lending budget, how many housing loans and small-business loans should Lucknow sanction to earn the highest profit?
N100: Strip the festival out before you pour the sweets, and next time we put two loan products on one graph to find the exact profit-maximising mix.
