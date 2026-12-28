# STUDENT_ABM_A_5: the whole subject as a student · A07 to A07

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_5.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 5 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A07: How Wide Is the Wobble: Standard Deviation, Variance, and Coefficient of Variation

**Warm-up**
N001: Good to be back at the Lucknow counter with you. First, the homework from our previous session: a loan table whose last bracket reads above sixty days. Range breaks, because there is no highest figure. Quartile deviation still works, because it uses only the middle fifty per cent.
N002: Now Kalpana lays two collection reports side by side on Alka's desk. Lucknow averages forty lakh with a wobble of six lakh. Kanpur averages eighty lakh with a wobble of eight. Which branch is steadier?
N003: Today you will learn to measure spread with variance and standard deviation on a basic calculator, for a short list of figures and for a grouped table. Then we will see what happens to the spread when every figure is shifted or scaled, when two groups are merged into one, and when we only have a sample. And at the end the coefficient of variation will settle Kalpana's two-branch contest.
[MIND MAP ON SCREEN: 4-branch lesson map — "Ungrouped SD & Variance" · "Grouped Table SD" · "Zero SD, Shift & Scale" · "Coefficient of Variation"]

**Part 1: Why Standard Deviation Beats Range — Ungrouped Variance and SD**
N004: Stay with Kalpana's question first, because it explains why every banker cares about spread. Knowing a branch averages forty lakh tells you the centre, not the risk. One branch might collect thirty-eight to forty-two lakh like clockwork, while another swings wildly from ten lakh to seventy lakh and still averages forty lakh.
N005: In our previous class, we saw that Range looks only at the highest and lowest figures, and Mean Deviation ignores plus and minus signs by taking absolute values — which blocks deeper algebra. Statisticians needed a spread measure that uses every single observation, handles signs cleanly through algebra, and works in further analysis.
N006: That measure is Variance and its square root, Standard Deviation.
N007: Here is the logic in plain words. First find the arithmetic mean. Next measure how far each figure sits from that mean — those gaps are called deviations. If you simply added the gaps, pluses and minuses would cancel to zero. So you square every gap to make every number positive, average those squared gaps to get Variance, and then take the square root to return to original rupee or unit terms. That square root is Standard Deviation.
N008: Because Variance is in squared units — rupees squared, which no branch manager can read on a dashboard — we always take the square root to get Standard Deviation back in plain rupees, hours, or alerts. And notice right away: since every squared gap is zero or positive, Variance and Standard Deviation can never be negative.
N009: Let us work a full ungrouped sum together on your basic eight-function calculator — remember, no brackets and no x-squared button, so whenever we square a number, we press multiply and type that exact number again.
N010: Farooq reads out five days of ATM cash-out alerts at Lucknow: fourteen, eighteen, twenty-two, twenty-six, and thirty. Find the variance and standard deviation.
N011: Step one: find the arithmetic mean. Add fourteen plus eighteen plus twenty-two plus twenty-six plus thirty on your calculator: you get one hundred ten. Press divide by five equals: the mean is twenty-two alerts.
N012: Step two: subtract the mean of twenty-two from each of the five figures to get the five gaps. Fourteen minus twenty-two is minus eight. Eighteen minus twenty-two is minus four. Twenty-two minus twenty-two is zero. Twenty-six minus twenty-two is plus four. Thirty minus twenty-two is plus eight. Quick check: minus eight minus four plus zero plus four plus eight equals zero — your mean is right.
N013: Step three: square each gap by multiplying it by itself on your basic calculator — ignore the minus sign when squaring because a negative times a negative is always positive. Press eight times eight equals sixty-four. Four times four equals sixteen. Zero times zero equals zero. Four times four equals sixteen. Eight times eight equals sixty-four.
N014: Step four: add those five squares. Sixty-four plus sixteen is eighty, plus zero is eighty, plus sixteen is ninety-six, plus sixty-four equals one hundred sixty. Write that running total down: sum of squared deviations equals one hundred sixty.
N015: Now pause right at the division step, because this is where a classic exam trap lives. What do we divide one hundred sixty by — five, or four?
N016: If those five days are the entire population we care about — say all five working days of that audit week — we divide by N, which is five. One hundred sixty divided by five equals thirty-two. That is the population variance, written sigma squared. Press the square-root key on thirty-two: your calculator display shows five point six six alerts — the population standard deviation, sigma.
N017: If instead those five days are a sample taken to estimate a whole year's ATM behaviour, we divide by n minus one — five minus one equals four. One hundred sixty divided by four equals forty. That is the sample variance, written s squared. Press the square-root key on forty: your calculator shows six point three two alerts — the sample standard deviation, s.
N018: Why do we divide a sample by n minus one instead of n? Because sample figures sit slightly closer to their own sample mean than to the true population mean, so dividing by n would make the spread look a little too small. Dividing by n minus one puts that right.
N019: Let us check our sum of squares of one hundred sixty by a second, independent method — the shortcut formula: sum of x squared, minus n times mean squared. This shortcut is a lifesaver whenever the mean comes out as a messy decimal.
N020: Square the five raw figures, not the gaps. Fourteen squared is one hundred ninety-six. Eighteen squared, three hundred twenty-four. Twenty-two squared, four hundred eighty-four. Twenty-six squared, six hundred seventy-six. And thirty squared, nine hundred. Add the five, and the total is two thousand five hundred eighty.
N021: Now compute n times mean times mean on your calculator: five times twenty-two equals one hundred ten, times twenty-two equals two thousand four hundred twenty. Subtract: two thousand five hundred eighty minus two thousand four hundred twenty equals one hundred sixty — matching our deviation table.
N022: What does a standard deviation of five point six six alerts mean to Alka? Around an average of twenty-two alerts a day, normal daily traffic typically swings roughly five to six alerts above or below twenty-two — so a day with twenty-seven alerts is routine, while a day with forty-five alerts signals a genuine hardware or cash-loading breakdown.
N023: One quick exam-hall habit: check whether the question says population, census, or all items — divide by N — or says sample — divide by n minus one. If an Indian banking exam question gives raw numbers silently without saying sample or population, check N first and keep n minus one ready to match the closest option.
N024: Also watch a fast one-tap question that has appeared in a past exam: if the question already hands you the variance — say population variance equals sixty-four — do not re-square anything. Standard deviation is simply the square root of variance, so press the square-root key once on sixty-four, and you get eight.
N025: Remember it like this: a population divides by N, a sample divides by n minus one.
N026: Your turn at the basic calculator. Five days of cheque-clearing delays at a rural counter are six, eight, ten, twelve, and fourteen minutes. Compute the arithmetic mean, the population standard deviation, and the sample standard deviation. Stop the video and take the time you need.
(pause 35 seconds)
N027: Let us check your steps. The five values add up to fifty. Divide by five, and the mean is ten. The gaps from ten are four and two on each side, and one zero. Square them. That gives sixteen twice and four twice. Forty in total. Population variance is forty divided by five, which is eight, and its square root is two point eight three minutes. Sample variance is forty divided by four, which is ten, and its square root is three point one six minutes.
N028: So the whole procedure is: mean first, gaps next, square each gap, average, then square root.

**Part 2: Standard Deviation of a Grouped Table**
N029: Now suppose Kalpana hands Dheeraj a frequency table instead of five raw numbers — a grouped standard deviation problem that has turned up in a past exam. How does the method change when values carry frequencies?
N030: Almost nothing changes at all. Each class midpoint m stands in for every item in that row, and its frequency f simply tells you how many times that squared gap occurs. So after you square a row's gap, you multiply it by that row's frequency f, add up the f-times-gap-squared column, divide by total frequency N, and press square root.
N031: Let us work a four-row grouped table on the board. Lucknow groups ten branch loan turnaround times into four classes: midpoint ten with frequency two; twenty with three; thirty with three; and forty with two. Find the population standard deviation.
N032: Step one: find total frequency N and the grouped mean. Add frequencies: two plus three plus three plus two equals ten. Multiply each midpoint by its frequency: ten times two is twenty; twenty times three is sixty; thirty times three is ninety; forty times two is eighty. Add them: twenty plus sixty plus ninety plus eighty equals two hundred fifty. Divide two hundred fifty by ten: the grouped mean is twenty-five hours.
N033: Step two: find each midpoint's gap from twenty-five. Row one: ten minus twenty-five is minus fifteen. Row two: twenty minus twenty-five is minus five. Row three: thirty minus twenty-five is plus five. Row four: forty minus twenty-five is plus fifteen.
N034: Step three: square each gap, then multiply by that row's frequency f. Row one: fifteen times fifteen equals two hundred twenty-five, times frequency two equals four hundred fifty. Row two: five times five equals twenty-five, times frequency three equals seventy-five. Row three: five times five equals twenty-five, times frequency three equals seventy-five. Row four: fifteen times fifteen equals two hundred twenty-five, times frequency two equals four hundred fifty.
N035: Step four: add the four weighted squares: four hundred fifty plus seventy-five is five hundred twenty-five, plus seventy-five is six hundred, plus four hundred fifty equals one thousand fifty. Divide one thousand fifty by total frequency ten: population variance is one hundred five. Press square root once on one hundred five: your calculator shows ten point two five hours.
N036: Let us verify one thousand fifty using the grouped shortcut: sum of f times m squared, minus N times mean squared. Take the first row: ten times ten is one hundred, times its frequency two is two hundred. Second row: twenty times twenty is four hundred, times three is one thousand two hundred. Third row: thirty times thirty is nine hundred, times three is two thousand seven hundred. Fourth row: forty times forty is one thousand six hundred, times two is three thousand two hundred. Add the four rows, and you have seven thousand three hundred.
N037: Subtract N times mean times mean: ten times twenty-five is two hundred fifty, times twenty-five is six thousand two hundred fifty. Seven thousand three hundred minus six thousand two hundred fifty equals one thousand fifty .
N038: Watch out for one common slip on grouped tables: never forget to multiply each squared gap by its frequency f before summing, and always divide by total frequency N — here ten — never by the number of rows, which is four.
N039: Your turn on a clean three-row grouped table on the board. Value ten has frequency two, value twenty has frequency six, and value thirty has frequency two. Compute the population standard deviation on your basic calculator. Stop the video and take the time you need.
(pause 35 seconds)
N040: Let us check row by row. Total frequency N is ten. The mean is two hundred divided by ten, which is twenty. The gaps from twenty are minus ten, zero, and plus ten. Now square each gap and multiply by its frequency. Row one: one hundred times two is two hundred. Row two is zero. Row three is two hundred again. The sum is four hundred. Divide by ten to get variance forty. Press square root, and the population standard deviation is six point three two.

**Part 3: Zero Spread, Shifting Every Number, and Scaling Every Number**
N041: Before Alka returns to Kalpana's Lucknow-versus-Kanpur puzzle, we have three quick spread tools to add, starting with how spread reacts when a bank gives a flat bonus or scales up every branch target.
N042: Property one takes one clean sentence: when every single observation in a dataset is identical — say twenty-five, twenty-five, twenty-five, twenty-five — every gap from the mean is zero, so both variance and standard deviation are exactly zero.
N043: Property two is change of origin — adding or subtracting the same fixed amount to every observation. Suppose Gomti Bank pays every officer in Lucknow a flat ten thousand rupee festival allowance on top of their monthly salary. The average salary rises by ten thousand, but did the gap between any two officers change?
N044: Not by a single rupee. Every data point moves right by ten thousand, and the mean also moves right by ten thousand, so every distance from the mean stays frozen. Therefore, adding or subtracting a constant leaves both standard deviation and variance completely unchanged.
N045: Property three is change of scale — multiplying every observation by a fixed constant k. Suppose every branch's daily cash target is tripled — multiplied by three. Every gap from the mean stretches to three times its old length, so standard deviation multiplies by three — or by the absolute value of k if k is negative, because spread is never negative.
N046: Now watch what happens to Variance when you multiply every value by three. Because Variance squares every gap, multiplying every value by three multiplies Variance by three squared — which is nine. That is why Variance of a times X plus b equals a squared times Variance of X: drop the added constant b completely, and multiply old variance by a times a.
N047: This exact scaling rule has been tested in a past exam. Let us check it with a quick teacher sum. Suppose a series X has standard deviation five and variance twenty-five. We transform every value using Y equals three X plus ten. Find the new standard deviation and new variance.
N048: First drop the plus ten completely — adding ten shifts the whole set without changing spread. Next scale by three: new standard deviation is three times five equals fifteen. For variance, multiply three by three to get nine, then nine times twenty-five equals two hundred twenty-five. Check: fifteen times fifteen equals two hundred twenty-five .
N049: In one line: add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared.
N050: Your turn on the scaling rule. A loan-yield series X has a variance of seven. Every observation is transformed into Y equals five X minus four. Find the new variance and the new standard deviation on your basic calculator.
(pause 15 seconds)
N051: Let us check. Drop the minus four completely because subtracting a constant never changes spread. Square the multiplier five: five times five equals twenty-five. Multiply twenty-five by seven: new variance is one hundred seventy-five. Press the square-root key on one hundred seventy-five: new standard deviation is thirteen point two three.
N051a: So a flat addition does nothing to the spread, and a multiplier stretches it. Both of them change one group. But now the Regional Office merges two groups into one, and the exam likes to ask what happens to the spread. It has two parts then: the spread inside each group, and the distance between the two groups.
N051b: Let us work one together. Two teams have ten clerks each. Team one clears four files an hour on average, team two clears eight, and both have a standard deviation of three. We want the standard deviation of all twenty clerks together.
N051c: The teams have the same size, so the combined mean lies in the middle, at six. Start with the spread inside a team. Three squared is nine. Then comes the distance. Four and eight are both two away from six, and two squared is four. Nine plus four is thirteen. That is the same for both teams, so the average is thirteen as well. Press the square root and the combined standard deviation is three point six one.
N051d: The common mistake is to answer three, because both teams have three. The teams are different from each other, so together the spread is bigger.
N051p: If the two groups are not equal in size, the bigger one counts for more. So we multiply each group's figure by its count, add them up, and divide by the total count, before we take the square root. Forty loans average ten lakh with a standard deviation of three, and sixty loans average fifteen lakh with a standard deviation of four. Go slowly with me, and write each result down. First the combined mean. Forty times ten is four hundred. Sixty times fifteen is nine hundred. Their sum divided by one hundred is thirteen.
N051q: Now one figure for each group: its own variance, plus the square of its distance from thirteen. Take the forty loans first. Their variance is nine. Their mean of ten is three away from thirteen, and three squared is nine again. That makes eighteen. Write eighteen beside the forty loans. Then the sixty loans. Their variance is sixteen. Their mean of fifteen is two away, and two squared is four. That makes twenty. Write twenty beside the sixty loans.
N051r: Now you have two lines on your paper: forty loans with eighteen, and sixty loans with twenty. Multiply each line. Forty times eighteen is seven hundred twenty. Sixty times twenty is one thousand two hundred. Add the two, and you have one thousand nine hundred twenty. Divide by all one hundred loans: nineteen point two. That is the combined variance. Press the square root once, and the combined standard deviation is four point three eight.
N051s: The two parts have names, and one paper asked them. The spread inside each group is the within-group variation. The distance between the group averages and the combined average is the between-group variation.
N051t: So far we asked how much the single figures wobble. But take one sample of customers today and another one tomorrow. Their averages will also differ a little. This wobble of the average is called the standard error. Past papers like to place it beside the standard deviation. The formula is short: standard deviation divided by the square root of the number of values. Say the standard deviation is ten minutes and the sample has twenty-five customers. The root of twenty-five is five. Ten divided by five is two. So the average wobbles by about two minutes only, because the high and the low figures balance out. Now your turn, and pause the video if you need more time. This time you get the variance, and not the standard deviation. The variance is one point zero six, and there are forty values. What are the standard deviation and the standard error?
(pause 25 seconds)
N051u: The root of one point zero six is one point zero three. The root of forty is six point three two. Divide, and you have zero point one six. Many divide by forty itself, and that is the mistake to avoid.

**Part 4: Coefficient of Variation — Comparing Steadiness Across Different Averages**
N052: Now we have every tool to measure spread, and Alka can turn back to Kalpana's opening question on the Lucknow desk. Lucknow averages forty lakh with a standard deviation of six lakh. Kanpur averages eighty lakh with a standard deviation of eight lakh. At first glance, six lakh is smaller than eight lakh — so is Lucknow steadier?
N053: Not so fast. A six lakh swing on a forty lakh branch is a much bigger proportional wobble than an eight lakh swing on an eighty lakh branch. Just as you cannot compare standard deviations measured in different units — like centimetres versus kilograms — you also cannot compare raw standard deviations fairly when two branches have very different averages.
N054: To compare relative spread fairly, we use the Coefficient of Variation, or CV: divide standard deviation by arithmetic mean, and multiply by one hundred to express spread as a pure percentage of the mean.
N055: Watch CV settle Kalpana's contest in two taps on your basic calculator. For Lucknow: six divided by forty equals zero point one five, times one hundred equals fifteen per cent. For Kanpur: eight divided by eighty equals zero point one zero, times one hundred equals ten per cent.
N056: Remember what CV measures: it measures variation, or wobble. So a lower CV means less relative wobble — higher consistency and greater steadiness. Kanpur's CV of ten per cent beats Lucknow's fifteen per cent, proving Kanpur is the steadier branch even though Kanpur's raw standard deviation of eight lakh looked larger on paper.
N056a: Watch one change of wording. Some papers ask for the coefficient of standard deviation, and not the coefficient of variation. It is the same division, just without multiplying by one hundred. For Lucknow it is zero point one five.
N057: Watch out for one quick catch with CV: because the mean sits below the line, Coefficient of Variation only works when the mean is clearly above zero. If the mean is zero, dividing by zero is undefined, and if values cross from negative to positive around a near-zero mean, CV explodes and becomes meaningless.
N058: Now watch the question turned round, as past papers have asked it: the examiner hands you SD and CV, and asks you to back-solve the arithmetic mean. Rearranging CV equals SD over Mean times one hundred gives Mean equals SD divided by CV, times one hundred.
N059: Let us work one together so you never fall into the dropped-hundred trap. Suppose a credit portfolio has a standard deviation of twelve lakh and a coefficient of variation of twenty-five per cent. Find the arithmetic mean.
N060: Press twelve divided by twenty-five equals zero point four eight. Do not stop there — multiply by one hundred. Zero point four eight times one hundred equals forty-eight lakh. Quick check: twelve divided by forty-eight is zero point two five, times one hundred equals twenty-five per cent.
N061: Notice the two traps we just dodged: first, never forget the times one hundred when back-solving Mean; second, Mean is always in the original data units — here lakh rupees — never a per cent sign.
N062: So: CV is SD over Mean times one hundred — lower CV means steadier performance.
N063: Your turn on back-solving the mean. A branch fee-income stream has a standard deviation of nine lakh and a coefficient of variation of fifteen per cent. Find the arithmetic mean in lakh rupees.
(pause 16 seconds)
N064: Let us check your calculator. Nine divided by fifteen equals zero point six zero. Multiply by one hundred: the arithmetic mean is sixty lakh rupees. Quick check: nine divided by sixty is zero point one five, times one hundred equals fifteen per cent.

**Case Study: Vedavati Bank, Kadapa**
N065: Now let us put every tool to work at another bank. At Vedavati Bank's Kadapa branch, Branch Manager Prakash sits down with his officers, Meenakshi, Arvind and Jyoti, for a five-question quarterly risk and consistency review.
N066: Question one comes from Meenakshi's recovery comparison. Kadapa's North Wing averages fifty lakh rupees in monthly recoveries with a standard deviation of nine lakh, while the South Wing averages seventy-five lakh with a standard deviation of twelve lakh. Compute both coefficients of variation and name which wing is more consistent. Pause the video if you need more time.
(pause 30 seconds)
N067: For North Wing: nine divided by fifty equals zero point one eight, times one hundred gives eighteen per cent. For South Wing: twelve divided by seventy-five equals zero point one six, times one hundred gives sixteen per cent. Because sixteen per cent is lower than eighteen per cent, South Wing is more consistent. The common trap is picking North Wing merely because its raw standard deviation of nine lakh is smaller than twelve lakh.
N068: Question two moves to Jyoti's treasury audit. A full census of Kadapa's short-term bond yields reports a population variance of fifty-four point seven six. Find the population standard deviation on your basic calculator.
(pause 10 seconds)
N069: Variance is already the square of standard deviation, so press fifty-four point seven six and tap the square-root key once: your calculator displays an exact seven point four zero. Check it by multiplying seven point four times seven point four: fifty-four point seven six.
N070: Question three comes from Arvind's teller desk. Over four days, the teller queue counts were ten, fourteen, eighteen, and twenty-two customers. Compute both the population standard deviation and the sample standard deviation. Stop the video and take the time you need.
(pause 35 seconds)
N071: The four values add up to sixty-four. Divide by four, and the mean is sixteen. The gaps from sixteen are six and two on each side. Square them: thirty-six and four, then four and thirty-six. That is eighty in total. Population variance is eighty divided by four, which is twenty, and its square root is four point four seven. Sample variance is eighty divided by three, which is twenty-six point six seven, and its square root is five point one six.
N072: Question four tests Kadapa's budget revision. South Wing's monthly recoveries currently have a standard deviation of twelve lakh and a variance of one hundred forty-four. Next year, Prakash adds a flat five lakh to every month's figure, and then doubles the total. The five also doubles, to ten, so the formula is Y equals two X plus ten. What are the new standard deviation and the new variance?
(pause 15 seconds)
N073: Drop the plus ten completely because adding a constant leaves spread untouched. Multiply old standard deviation by two: two times twelve equals twenty-four lakh. For variance, square the multiplier two — two times two equals four — and multiply by one hundred forty-four: four times one hundred forty-four equals five hundred seventy-six. Check: twenty-four times twenty-four equals five hundred seventy-six.
N074: Question five closes Prakash's review. Kadapa's fee-income desk targets a mean of sixty lakh rupees and reports a coefficient of variation of twelve point five per cent. This time the mean is given and the spread is missing. Find the standard deviation in lakh rupees.
(pause 22 seconds)
N075: Here we turn the same formula the other way: SD equals CV times Mean, divided by one hundred. Multiply twelve point five by sixty to get seven hundred fifty, divide by one hundred, and the standard deviation is seven point five zero lakh rupees. Check: seven point five divided by sixty is zero point one two five, times one hundred equals twelve point five per cent.

**Exam Round**
N076: Two last questions, and no calculator.
N077: Question one: a branch records four consecutive daily closing balances of forty lakh, forty lakh, forty lakh, and forty lakh. Without touching your calculator, state both the variance and the standard deviation.
(pause 5 seconds)
N078: Both variance and standard deviation are exactly zero, because every observation equals the mean of forty lakh, leaving zero deviation everywhere.
N085: Question two: a new branch made a profit in some months and a loss in others, and its average came to zero. Why can nobody give its coefficient of variation?
(pause 7 seconds)
N086: Because the mean stands below the line, and nothing can be divided by zero. For such a branch you report the standard deviation itself, in rupees.

**Close**
N087: Before we close the Lucknow desk: six tools carried this lesson. Say as many as you can from memory first.
(pause 14 seconds)
N088: First, ungrouped variance and standard deviation — dividing by N for a population and by n minus one for a sample. Second, grouped table standard deviation weighting every squared gap by its frequency f. Third, the rules for shifting and scaling. Fourth, the combined standard deviation of two groups. Fifth, the standard error of a sample mean. And sixth, the Coefficient of Variation that settled our contest.
[MIND MAP ON SCREEN: reveal 6 nodes "Ungrouped SD & Variance" · "Grouped Table SD" · "Zero SD, Shift & Scale" · "Combined SD" · "Standard Error" · "Coefficient of Variation"]
[MIND MAP ON SCREEN: centre "Standard Deviation and CV" · "Ungrouped Variance SD: Population divides by N, sample n-1 (trap); Variance never negative, SD = square root; Shortcut: sum x² - n*mean²" · "Grouped Standard Deviation: Sum f*(m-mean)² divided by total N; Shortcut: sum f*m² - N*mean²" · "Shift Scale Combined: Identical values give zero spread; Adding constant leaves SD and variance unchanged; Multiply by k: SD*|k|, variance*k²; Combined variance adds within and between groups" · "CV and Standard Error: CV = (SD/Mean)*100, lower CV steadier (trap); Coefficient of SD = SD/Mean, needs Mean>0; Back-solve Mean = (SD/CV)*100; Standard Error = SD / sqrt(n)"]
N090: One quick practice sum for your desk before we meet again: two equity funds both show an identical coefficient of variation of twenty-five per cent, but Fund One averages twelve per cent return while Fund Two averages sixteen per cent return. Work out the standard deviation of each fund on your basic calculator.
N091: Kalpana closes both Lucknow and Kanpur folders, satisfied that Kanpur is steadier at ten per cent CV. Then she slides one last pair of sheets across to Alka: both tables have the same arithmetic mean and the same standard deviation — yet one branch leans heavily toward small loans with a long tail of jumbo defaults, while the other is perfectly balanced. Next time, we measure that shape.
N092: Keep checking relative wobble before you judge any two branches on raw spread, and I will meet you back at Lucknow next time to read the shape behind the numbers.
