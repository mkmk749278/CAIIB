# A07 · "How Wide Is the Wobble: Standard Deviation, Variance, and Coefficient of Variation" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r5, then r7, every point fixed · before that: c1.3 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A07_r1.md`), corrected by Claude; every sum checked · blind listening r1, r2: 7 / 7 / 9 / 7.5, fixed; r3: 9 / 9 / 9.5 / 9 · second listen before recording, 27 Dec 2026, r8: 7 / 7 / 9 / 8, mended, heard again · 27 Dec 2026, r9: 7 / 8 / 9 / 9, mended, heard again · second listen before recording, 27 Dec 2026, r10: 7 / 7 / 9 / 8, mended, heard again · r11: 7 / 7 / 9 / 8, combined spread and standard error now worked before they are asked, heard again · second listen before recording, 27 Dec 2026, r12 (Gemini 1): 9 / 9 / 9 / 9, passed; four small edits in: ready to record
- Syllabus: A3.10. Facts with opened sources: `gemini_ABM_SCRIPT_A07_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Vedavati Bank, Kadapa: Prakash, Meenakshi, Arvind, Jyoti.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Good to be back at the Lucknow counter with you. First, the homework from our previous session: a loan table whose last bracket reads above sixty days. Range breaks, because there is no highest figure. Quartile deviation still works, because it uses only the middle fifty per cent.

> 0 C: edition card "CAIIB ABM · Standard Deviation, Variance & Coefficient of Variation · May / June 2027" · 1 S: Lucknow branch desk; Kalpana placing Lucknow and Kanpur collection sheets before Alka, Dheeraj and Farooq

N002 · Now Kalpana lays two collection reports side by side on Alka's desk. Lucknow averages forty lakh with a wobble of six lakh. Kanpur averages eighty lakh with a wobble of eight. Which branch is steadier?

> 1 N: "Previous homework check: Open-ended top class breaks Range (no max), but QD = (Q₃ − Q₁) ÷ 2 still works ✓"

N003 · Today you will learn to measure spread with variance and standard deviation on a basic calculator, for a short list of figures and for a grouped table. Then we will see what happens to the spread when every figure is shifted or scaled, when two groups are merged into one, and when we only have a sample. And at the end the coefficient of variation will settle Kalpana's two-branch contest.

> 1 M: 4-branch lesson map — "Ungrouped SD & Variance" · "Grouped Table SD" · "Zero SD, Shift & Scale" · "Coefficient of Variation"

## Part 1: Why Standard Deviation Beats Range — Ungrouped Variance and SD

N004 · Stay with Kalpana's question first, because it explains why every banker cares about spread. Knowing a branch averages forty lakh tells you the centre, not the risk. One branch might collect thirty-eight to forty-two lakh like clockwork, while another swings wildly from ten lakh to seventy lakh and still averages forty lakh.

> 1 S: Two-Branch Target Boards — tight cluster around bullseye vs wide scatter around same bullseye

N005 · In our previous class, we saw that Range looks only at the highest and lowest figures, and Mean Deviation ignores plus and minus signs by taking absolute values — which blocks deeper algebra. Statisticians needed a spread measure that uses every single observation, handles signs cleanly through algebra, and works in further analysis.

> 1 N: "Range: 2 extremes only · MD: drops signs · SD: uses every value & allows full algebra"

N006 · That measure is Variance and its square root, Standard Deviation.

> 1 C: definition card "Variance = average of squared deviations from the mean · Standard Deviation (SD) = √Variance"

N007 · Here is the logic in plain words. First find the arithmetic mean. Next measure how far each figure sits from that mean — those gaps are called deviations. If you simply added the gaps, pluses and minuses would cancel to zero. So you square every gap to make every number positive, average those squared gaps to get Variance, and then take the square root to return to original rupee or unit terms. That square root is Standard Deviation.

> 1 S: Deviation-Square Strip — "x → (x − x̄) → (x − x̄)² → average = Variance → √ = SD"

N008 · Because Variance is in squared units — rupees squared, which no branch manager can read on a dashboard — we always take the square root to get Standard Deviation back in plain rupees, hours, or alerts. And notice right away: since every squared gap is zero or positive, Variance and Standard Deviation can never be negative.

> 1 N: "Variance: squared units · SD = √Variance: same units as original data · Never negative"

N009 · Let us work a full ungrouped sum together on your basic eight-function calculator — remember, no brackets and no x-squared button, so whenever we square a number, we press multiply and type that exact number again.

> 1 C: Teacher Sum T1 "5 daily ATM cash-out alerts: 14, 18, 22, 26, 30 → Find Variance & SD"

N010 · Farooq reads out five days of ATM cash-out alerts at Lucknow: fourteen, eighteen, twenty-two, twenty-six, and thirty. Find the variance and standard deviation.

> 1 B: "Data (n = 5): 14, 18, 22, 26, 30"

N011 · Step one: find the arithmetic mean. Add fourteen plus eighteen plus twenty-two plus twenty-six plus thirty on your calculator: you get one hundred ten. Press divide by five equals: the mean is twenty-two alerts.

> 1 B: "Sum = 14 + 18 + 22 + 26 + 30 = 110 · Mean = 110 ÷ 5 = 22"

N012 · Step two: subtract the mean of twenty-two from each of the five figures to get the five gaps. Fourteen minus twenty-two is minus eight. Eighteen minus twenty-two is minus four. Twenty-two minus twenty-two is zero. Twenty-six minus twenty-two is plus four. Thirty minus twenty-two is plus eight. Quick check: minus eight minus four plus zero plus four plus eight equals zero — your mean is right.

> 1 B: "Gaps (x − 22): −8, −4, 0, +4, +8 (sum = 0 ✓)"

N013 · Step three: square each gap by multiplying it by itself on your basic calculator — ignore the minus sign when squaring because a negative times a negative is always positive. Press eight times eight equals sixty-four. Four times four equals sixteen. Zero times zero equals zero. Four times four equals sixteen. Eight times eight equals sixty-four.

> 1 B: "Squares: 8×8=64 · 4×4=16 · 0×0=0 · 4×4=16 · 8×8=64"

N014 · Step four: add those five squares. Sixty-four plus sixteen is eighty, plus zero is eighty, plus sixteen is ninety-six, plus sixty-four equals one hundred sixty. Write that running total down: sum of squared deviations equals one hundred sixty.

> 1 G: "Σ(x − x̄)² = 64 + 16 + 0 + 16 + 64 = 160"

N015 · Now pause right at the division step, because this is where a classic exam trap lives. What do we divide one hundred sixty by — five, or four?

> 1 C: fork card "Population (all N items) → divide by N (5) · Sample (subset of n items) → divide by n − 1 (4)"

N016 · If those five days are the entire population we care about — say all five working days of that audit week — we divide by N, which is five. One hundred sixty divided by five equals thirty-two. That is the population variance, written sigma squared. Press the square-root key on thirty-two: your calculator display shows five point six six alerts — the population standard deviation, sigma.

> 1 B: "Population: σ² = 160 ÷ 5 = 32 · σ = √32 = 5.66 alerts"

N017 · If instead those five days are a sample taken to estimate a whole year's ATM behaviour, we divide by n minus one — five minus one equals four. One hundred sixty divided by four equals forty. That is the sample variance, written s squared. Press the square-root key on forty: your calculator shows six point three two alerts — the sample standard deviation, s.

> 1 B: "Sample: s² = 160 ÷ (5 − 1) = 40 · s = √40 = 6.32 alerts"

N018 · Why do we divide a sample by n minus one instead of n? Because sample figures sit slightly closer to their own sample mean than to the true population mean, so dividing by n would make the spread look a little too small. Dividing by n minus one puts that right.

> 1 N: "Dividing sample SS by n − 1 corrects slight understatement of true population spread"

N019 · Let us check our sum of squares of one hundred sixty by a second, independent method — the shortcut formula: sum of x squared, minus n times mean squared. This shortcut is a lifesaver whenever the mean comes out as a messy decimal.

> 1 C: shortcut card "Shortcut: Σ(x − x̄)² = Σx² − n × x̄ × x̄"

N020 · Square the five raw figures, not the gaps. Fourteen squared is one hundred ninety-six. Eighteen squared, three hundred twenty-four. Twenty-two squared, four hundred eighty-four. Twenty-six squared, six hundred seventy-six. And thirty squared, nine hundred. Add the five, and the total is two thousand five hundred eighty.

> 1 B: "Σx² = 196 + 324 + 484 + 676 + 900 = 2,580"

N021 · Now compute n times mean times mean on your calculator: five times twenty-two equals one hundred ten, times twenty-two equals two thousand four hundred twenty. Subtract: two thousand five hundred eighty minus two thousand four hundred twenty equals one hundred sixty — matching our deviation table.

> 1 G: "n·x̄² = 5 × 22 × 22 = 2,420 · SS = 2,580 − 2,420 = 160 ✓"

N022 · What does a standard deviation of five point six six alerts mean to Alka? Around an average of twenty-two alerts a day, normal daily traffic typically swings roughly five to six alerts above or below twenty-two — so a day with twenty-seven alerts is routine, while a day with forty-five alerts signals a genuine hardware or cash-loading breakdown.

> 1 N: "Branch reading: Mean 22 ± SD ~6 → 27 is routine; 45 is an operational alarm"

N023 · One quick exam-hall habit: check whether the question says population, census, or all items — divide by N — or says sample — divide by n minus one. If an Indian banking exam question gives raw numbers silently without saying sample or population, check N first and keep n minus one ready to match the closest option.

> 1 N: "Exam check: 'population / census' → ÷ N · 'sample' → ÷ (n − 1)"

N024 · Also watch a fast one-tap question that has appeared in a past exam: if the question already hands you the variance — say population variance equals sixty-four — do not re-square anything. Standard deviation is simply the square root of variance, so press the square-root key once on sixty-four, and you get eight.

> 1 N: "Given Variance → press √ once to get SD · Given SD → multiply SD × SD to get Variance"

N025 · Remember it like this: a population divides by N, a sample divides by n minus one.

> 1 C: hook card 2 "Population divides by N; sample divides by n minus one"

N026 · Your turn at the basic calculator. Five days of cheque-clearing delays at a rural counter are six, eight, ten, twelve, and fourteen minutes. Compute the arithmetic mean, the population standard deviation, and the sample standard deviation. Stop the video and take the time you need.

> 1 C: Learner Sum L1 "5 days: 6, 8, 10, 12, 14 → Find Mean, Population SD (σ), and Sample SD (s)" · H: 35 s

N027 · Let us check your steps. The five values add up to fifty. Divide by five, and the mean is ten. The gaps from ten are four and two on each side, and one zero. Square them. That gives sixteen twice and four twice. Forty in total. Population variance is forty divided by five, which is eight, and its square root is two point eight three minutes. Sample variance is forty divided by four, which is ten, and its square root is three point one six minutes.

> 1 G: "Mean = 10 · SS = 16+4+0+4+16 = 40 · σ = √(40÷5) = √8 = 2.83 · s = √(40÷4) = √10 = 3.16 ✓"

N028 · So the whole procedure is: mean first, gaps next, square each gap, average, then square root.

> 1 C: hook card 1 "Mean first, gaps next, square each gap by multiplying it by itself, average, then square root"

## Part 2: Standard Deviation of a Grouped Table

N029 · Now suppose Kalpana hands Dheeraj a frequency table instead of five raw numbers — a grouped standard deviation problem that has turned up in a past exam. How does the method change when values carry frequencies?

> 1 S: Four-Row Grouped SD Table on the board (classes, midpoints m, frequencies f)

N030 · Almost nothing changes at all. Each class midpoint m stands in for every item in that row, and its frequency f simply tells you how many times that squared gap occurs. So after you square a row's gap, you multiply it by that row's frequency f, add up the f-times-gap-squared column, divide by total frequency N, and press square root.

> 1 C: formula card "Grouped Population SD: σ = √[ Σ f·(m − x̄)² ÷ N ], where N = Σf"

N031 · Let us work a four-row grouped table on the board. Lucknow groups ten branch loan turnaround times into four classes: midpoint ten with frequency two; twenty with three; thirty with three; and forty with two. Find the population standard deviation.

> 1 C: Teacher Sum T2 table "Midpoint m: 10, 20, 30, 40 | Frequency f: 2, 3, 3, 2 · Find Population SD"

N032 · Step one: find total frequency N and the grouped mean. Add frequencies: two plus three plus three plus two equals ten. Multiply each midpoint by its frequency: ten times two is twenty; twenty times three is sixty; thirty times three is ninety; forty times two is eighty. Add them: twenty plus sixty plus ninety plus eighty equals two hundred fifty. Divide two hundred fifty by ten: the grouped mean is twenty-five hours.

> 1 B: "N = 10 · Σ(f·m) = 20 + 60 + 90 + 80 = 250 · Mean = 250 ÷ 10 = 25 hours"

N033 · Step two: find each midpoint's gap from twenty-five. Row one: ten minus twenty-five is minus fifteen. Row two: twenty minus twenty-five is minus five. Row three: thirty minus twenty-five is plus five. Row four: forty minus twenty-five is plus fifteen.

> 1 B: "Gaps (m − 25): −15, −5, +5, +15"

N034 · Step three: square each gap, then multiply by that row's frequency f. Row one: fifteen times fifteen equals two hundred twenty-five, times frequency two equals four hundred fifty. Row two: five times five equals twenty-five, times frequency three equals seventy-five. Row three: five times five equals twenty-five, times frequency three equals seventy-five. Row four: fifteen times fifteen equals two hundred twenty-five, times frequency two equals four hundred fifty.

> 1 B: "f·(m−25)²: 2×225=450 · 3×25=75 · 3×25=75 · 2×225=450"

N035 · Step four: add the four weighted squares: four hundred fifty plus seventy-five is five hundred twenty-five, plus seventy-five is six hundred, plus four hundred fifty equals one thousand fifty. Divide one thousand fifty by total frequency ten: population variance is one hundred five. Press square root once on one hundred five: your calculator shows ten point two five hours.

> 1 G: "Σf·(m−25)² = 1,050 · σ² = 1,050 ÷ 10 = 105 · σ = √105 = 10.25 hours ✓"

N036 · Let us verify one thousand fifty using the grouped shortcut: sum of f times m squared, minus N times mean squared. Take the first row: ten times ten is one hundred, times its frequency two is two hundred. Second row: twenty times twenty is four hundred, times three is one thousand two hundred. Third row: thirty times thirty is nine hundred, times three is two thousand seven hundred. Fourth row: forty times forty is one thousand six hundred, times two is three thousand two hundred. Add the four rows, and you have seven thousand three hundred.

> 1 B: "Shortcut check: Σ(f·m²) = 200 + 1,200 + 2,700 + 3,200 = 7,300"

N037 · Subtract N times mean times mean: ten times twenty-five is two hundred fifty, times twenty-five is six thousand two hundred fifty. Seven thousand three hundred minus six thousand two hundred fifty equals one thousand fifty .

> 1 N: "7,300 − (10 × 25 × 25) = 7,300 − 6,250 = 1,050 → σ = √(1,050 ÷ 10) = 10.25 ✓"

N038 · Watch out for one common slip on grouped tables: never forget to multiply each squared gap by its frequency f before summing, and always divide by total frequency N — here ten — never by the number of rows, which is four.

> 1 C: trap box "Grouped SD traps: Always weight (m − x̄)² by f · Always divide by N = Σf, NOT by row count"

N039 · Your turn on a clean three-row grouped table on the board. Value ten has frequency two, value twenty has frequency six, and value thirty has frequency two. Compute the population standard deviation on your basic calculator. Stop the video and take the time you need.

> 1 C: Learner Sum L2 table "x: 10, 20, 30 | f: 2, 6, 2 → Find Population SD (σ)" · H: 35 s

N040 · Let us check row by row. Total frequency N is ten. The mean is two hundred divided by ten, which is twenty. The gaps from twenty are minus ten, zero, and plus ten. Now square each gap and multiply by its frequency. Row one: one hundred times two is two hundred. Row two is zero. Row three is two hundred again. The sum is four hundred. Divide by ten to get variance forty. Press square root, and the population standard deviation is six point three two.

> 1 G: "N = 10 · Mean = 20 · Σf(x−20)² = 200 + 0 + 200 = 400 · σ = √(400÷10) = √40 = 6.32 ✓"

## Part 3: Zero Spread, Shifting Every Number, and Scaling Every Number

N041 · Before Alka returns to Kalpana's Lucknow-versus-Kanpur puzzle, we have three quick spread tools to add, starting with how spread reacts when a bank gives a flat bonus or scales up every branch target.

> 1 S: Origin-Shift & Scale-Stretch Bar diagram

N042 · Property one takes one clean sentence: when every single observation in a dataset is identical — say twenty-five, twenty-five, twenty-five, twenty-five — every gap from the mean is zero, so both variance and standard deviation are exactly zero.

> 1 C: property card 1 "All observations identical → Variance = 0 and SD = 0"

N043 · Property two is change of origin — adding or subtracting the same fixed amount to every observation. Suppose Gomti Bank pays every officer in Lucknow a flat ten thousand rupee festival allowance on top of their monthly salary. The average salary rises by ten thousand, but did the gap between any two officers change?

> 1 B: "Every x → x + 10 · Mean shifts by +10 · Gaps (x − x̄) unchanged!"

N044 · Not by a single rupee. Every data point moves right by ten thousand, and the mean also moves right by ten thousand, so every distance from the mean stays frozen. Therefore, adding or subtracting a constant leaves both standard deviation and variance completely unchanged.

> 1 C: property card 2 "Change of origin (X + b or X − b): SD unchanged · Variance unchanged"

N045 · Property three is change of scale — multiplying every observation by a fixed constant k. Suppose every branch's daily cash target is tripled — multiplied by three. Every gap from the mean stretches to three times its old length, so standard deviation multiplies by three — or by the absolute value of k if k is negative, because spread is never negative.

> 1 B: "Every x → 3x · SD multiplies by 3 · Variance multiplies by 3 × 3 = 9"

N046 · Now watch what happens to Variance when you multiply every value by three. Because Variance squares every gap, multiplying every value by three multiplies Variance by three squared — which is nine. That is why Variance of a times X plus b equals a squared times Variance of X: drop the added constant b completely, and multiply old variance by a times a.

> 1 C: property card 3 "Y = aX + b → SD(Y) = |a| × SD(X) · Var(Y) = (a × a) × Var(X)"

N047 · This exact scaling rule has been tested in a past exam. Let us check it with a quick teacher sum. Suppose a series X has standard deviation five and variance twenty-five. We transform every value using Y equals three X plus ten. Find the new standard deviation and new variance.

> 1 C: Teacher Sum T3 "SD(X) = 5, Var(X) = 25 · Transform Y = 3X + 10 → Find SD(Y) and Var(Y)"

N048 · First drop the plus ten completely — adding ten shifts the whole set without changing spread. Next scale by three: new standard deviation is three times five equals fifteen. For variance, multiply three by three to get nine, then nine times twenty-five equals two hundred twenty-five. Check: fifteen times fifteen equals two hundred twenty-five .

> 1 G: "SD(Y) = 3 × 5 = 15 · Var(Y) = (3 × 3) × 25 = 9 × 25 = 225 · Check: 15 × 15 = 225 ✓"

N049 · In one line: add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared.

> 1 C: hook card 3 "Add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared"

N050 · Your turn on the scaling rule. A loan-yield series X has a variance of seven. Every observation is transformed into Y equals five X minus four. Find the new variance and the new standard deviation on your basic calculator.

> 1 C: Learner Sum L3 "Var(X) = 7 · Y = 5X − 4 → Find Var(Y) and SD(Y)" · H: 15 s

N051 · Let us check. Drop the minus four completely because subtracting a constant never changes spread. Square the multiplier five: five times five equals twenty-five. Multiply twenty-five by seven: new variance is one hundred seventy-five. Press the square-root key on one hundred seventy-five: new standard deviation is thirteen point two three.

> 1 G: "Var(Y) = (5 × 5) × 7 = 25 × 7 = 175 · SD(Y) = √175 = 13.23 ✓"

N051a · So a flat addition does nothing to the spread, and a multiplier stretches it. Both of them change one group. But now the Regional Office merges two groups into one, and the exam likes to ask what happens to the spread. It has two parts then: the spread inside each group, and the distance between the two groups.


> 1 S: two small clouds of dots, arrows inside each "within the group", one long arrow between them "between the groups"

N051b · Let us work one together. Two teams have ten clerks each. Team one clears four files an hour on average, team two clears eight, and both have a standard deviation of three. We want the standard deviation of all twenty clerks together.


> 1 C: "10 clerks, mean 4, SD 3 · 10 clerks, mean 8, SD 3 · together SD = ?" · "variance inside + distance², average, then √"

N051c · The teams have the same size, so the combined mean lies in the middle, at six. Start with the spread inside a team. Three squared is nine. Then comes the distance. Four and eight are both two away from six, and two squared is four. Nine plus four is thirteen. That is the same for both teams, so the average is thirteen as well. Press the square root and the combined standard deviation is three point six one.


> 1 B: calculator "within 9 + between 4 = 13 · √13 = 3.61"

N051d · The common mistake is to answer three, because both teams have three. The teams are different from each other, so together the spread is bigger.


> 1 N: "SD 3 and 3 → together 3 ✗ · 3.61 ✓"

N051p · If the two groups are not equal in size, the bigger one counts for more. So we multiply each group's figure by its count, add them up, and divide by the total count, before we take the square root. Forty loans average ten lakh with a standard deviation of three, and sixty loans average fifteen lakh with a standard deviation of four. Go slowly with me, and write each result down. First the combined mean. Forty times ten is four hundred. Sixty times fifteen is nine hundred. Their sum divided by one hundred is thirteen.

> 1 B: "Group 1: n 40, mean 10, SD 3 · Group 2: n 60, mean 15, SD 4 · combined mean = 1300 ÷ 100 = 13"

N051q · Now one figure for each group: its own variance, plus the square of its distance from thirteen. Take the forty loans first. Their variance is nine. Their mean of ten is three away from thirteen, and three squared is nine again. That makes eighteen. Write eighteen beside the forty loans. Then the sixty loans. Their variance is sixteen. Their mean of fifteen is two away, and two squared is four. That makes twenty. Write twenty beside the sixty loans.

> 1 B: "Group 1: 3² + (10 − 13)² = 9 + 9 = 18 · Group 2: 4² + (15 − 13)² = 16 + 4 = 20"

N051r · Now you have two lines on your paper: forty loans with eighteen, and sixty loans with twenty. Multiply each line. Forty times eighteen is seven hundred twenty. Sixty times twenty is one thousand two hundred. Add the two, and you have one thousand nine hundred twenty. Divide by all one hundred loans: nineteen point two. That is the combined variance. Press the square root once, and the combined standard deviation is four point three eight.

> 1 B: "Combined variance = (40 × 18 + 60 × 20) ÷ 100 = 19.2 · SD = √19.2 = 4.38"

N051s · The two parts have names, and one paper asked them. The spread inside each group is the within-group variation. The distance between the group averages and the combined average is the between-group variation.

> 1 C: "Within-group = spread inside each group · Between-group = distance of group means from the combined mean"

N051t · So far we asked how much the single figures wobble. But take one sample of customers today and another one tomorrow. Their averages will also differ a little. This wobble of the average is called the standard error. Past papers like to place it beside the standard deviation. The formula is short: standard deviation divided by the square root of the number of values. Say the standard deviation is ten minutes and the sample has twenty-five customers. The root of twenty-five is five. Ten divided by five is two. So the average wobbles by about two minutes only, because the high and the low figures balance out. Now your turn, and pause the video if you need more time. This time you get the variance, and not the standard deviation. The variance is one point zero six, and there are forty values. What are the standard deviation and the standard error?

> 1 B: "SE = SD ÷ √n · SD 10, n 25 → 10 ÷ 5 = 2 · Your turn: variance 1.06 · n = 40 → SD = ? SE = ?" · H: 25 s

N051u · The root of one point zero six is one point zero three. The root of forty is six point three two. Divide, and you have zero point one six. Many divide by forty itself, and that is the mistake to avoid.

> 1 B: "SD = √1.06 = 1.03 · √40 = 6.32 · SE = 1.03 ÷ 6.32 = 0.16 · not ÷ 40"

## Part 4: Coefficient of Variation — Comparing Steadiness Across Different Averages

N052 · Now we have every tool to measure spread, and Alka can turn back to Kalpana's opening question on the Lucknow desk. Lucknow averages forty lakh with a standard deviation of six lakh. Kanpur averages eighty lakh with a standard deviation of eight lakh. At first glance, six lakh is smaller than eight lakh — so is Lucknow steadier?

> 1 S: CV Consistency Gauge — Lucknow (Mean ₹40L, SD ₹6L) vs Kanpur (Mean ₹80L, SD ₹8L)

N053 · Not so fast. A six lakh swing on a forty lakh branch is a much bigger proportional wobble than an eight lakh swing on an eighty lakh branch. Just as you cannot compare standard deviations measured in different units — like centimetres versus kilograms — you also cannot compare raw standard deviations fairly when two branches have very different averages.

> 1 N: "Raw SD is an absolute measure — fails when units differ OR means sit far apart"

N054 · To compare relative spread fairly, we use the Coefficient of Variation, or CV: divide standard deviation by arithmetic mean, and multiply by one hundred to express spread as a pure percentage of the mean.

> 1 C: formula card "Coefficient of Variation (CV) = (SD ÷ Mean) × 100 [%]"

N055 · Watch CV settle Kalpana's contest in two taps on your basic calculator. For Lucknow: six divided by forty equals zero point one five, times one hundred equals fifteen per cent. For Kanpur: eight divided by eighty equals zero point one zero, times one hundred equals ten per cent.

> 1 B: "Lucknow CV = (6 ÷ 40) × 100 = 15% · Kanpur CV = (8 ÷ 80) × 100 = 10%"

N056 · Remember what CV measures: it measures variation, or wobble. So a lower CV means less relative wobble — higher consistency and greater steadiness. Kanpur's CV of ten per cent beats Lucknow's fifteen per cent, proving Kanpur is the steadier branch even though Kanpur's raw standard deviation of eight lakh looked larger on paper.

> 1 G: "Lower CV = more consistent → Kanpur (10%) is steadier than Lucknow (15%) ✓"

N056a · Watch one change of wording. Some papers ask for the coefficient of standard deviation, and not the coefficient of variation. It is the same division, just without multiplying by one hundred. For Lucknow it is zero point one five.

> 1 B: "Coefficient of SD = SD ÷ mean = 0.15 · CV = 0.15 × 100 = 15 %"

N057 · Watch out for one quick catch with CV: because the mean sits below the line, Coefficient of Variation only works when the mean is clearly above zero. If the mean is zero, dividing by zero is undefined, and if values cross from negative to positive around a near-zero mean, CV explodes and becomes meaningless.

> 1 N: "CV requires Mean > 0 (undefined when Mean = 0)"

N058 · Now watch the question turned round, as past papers have asked it: the examiner hands you SD and CV, and asks you to back-solve the arithmetic mean. Rearranging CV equals SD over Mean times one hundred gives Mean equals SD divided by CV, times one hundred.

> 1 C: formula card "Back-solving: Mean = (SD ÷ CV) × 100 · SD = (CV × Mean) ÷ 100"

N059 · Let us work one together so you never fall into the dropped-hundred trap. Suppose a credit portfolio has a standard deviation of twelve lakh and a coefficient of variation of twenty-five per cent. Find the arithmetic mean.

> 1 C: Teacher Sum T4 "SD = ₹12L · CV = 25% → Find Arithmetic Mean"

N060 · Press twelve divided by twenty-five equals zero point four eight. Do not stop there — multiply by one hundred. Zero point four eight times one hundred equals forty-eight lakh. Quick check: twelve divided by forty-eight is zero point two five, times one hundred equals twenty-five per cent.

> 1 G: "Mean = (12 ÷ 25) × 100 = 0.48 × 100 = ₹48L · Check: (12 ÷ 48) × 100 = 25% ✓"

N061 · Notice the two traps we just dodged: first, never forget the times one hundred when back-solving Mean; second, Mean is always in the original data units — here lakh rupees — never a per cent sign.

> 1 C: trap box "Trap: Dropping × 100 gives 0.48 instead of 48 · Mean keeps original units (₹L), never %"

N062 · So: CV is SD over Mean times one hundred — lower CV means steadier performance.

> 1 C: hook card 4 "CV is SD over Mean times one hundred — lower CV means steadier performance"

N063 · Your turn on back-solving the mean. A branch fee-income stream has a standard deviation of nine lakh and a coefficient of variation of fifteen per cent. Find the arithmetic mean in lakh rupees.

> 1 C: Learner Sum L4 "SD = ₹9L · CV = 15% → Find Arithmetic Mean" · H: 16 s

N064 · Let us check your calculator. Nine divided by fifteen equals zero point six zero. Multiply by one hundred: the arithmetic mean is sixty lakh rupees. Quick check: nine divided by sixty is zero point one five, times one hundred equals fifteen per cent.

> 1 G: "Mean = (9 ÷ 15) × 100 = 0.60 × 100 = ₹60L ✓"

## Case Study: Vedavati Bank, Kadapa

N065 · Now let us put every tool to work at another bank. At Vedavati Bank's Kadapa branch, Branch Manager Prakash sits down with his officers, Meenakshi, Arvind and Jyoti, for a five-question quarterly risk and consistency review.

> 1 S: Vedavati Bank, Kadapa branch — Prakash, Meenakshi, Arvind, and Jyoti at the review table

N066 · Question one comes from Meenakshi's recovery comparison. Kadapa's North Wing averages fifty lakh rupees in monthly recoveries with a standard deviation of nine lakh, while the South Wing averages seventy-five lakh with a standard deviation of twelve lakh. Compute both coefficients of variation and name which wing is more consistent. Pause the video if you need more time.

> 1 C: Case Q1 "North: Mean ₹50L, SD ₹9L · South: Mean ₹75L, SD ₹12L → Find both CVs & steadier wing" · H: 30 s

N067 · For North Wing: nine divided by fifty equals zero point one eight, times one hundred gives eighteen per cent. For South Wing: twelve divided by seventy-five equals zero point one six, times one hundred gives sixteen per cent. Because sixteen per cent is lower than eighteen per cent, South Wing is more consistent. The common trap is picking North Wing merely because its raw standard deviation of nine lakh is smaller than twelve lakh.

> 1 G: "North CV = 18% · South CV = 16% → South Wing is more consistent (lower CV) ✓"

N068 · Question two moves to Jyoti's treasury audit. A full census of Kadapa's short-term bond yields reports a population variance of fifty-four point seven six. Find the population standard deviation on your basic calculator.

> 1 C: Case Q2 "Census population variance = 54.76 → Find Population SD (σ)" · H: 10 s

N069 · Variance is already the square of standard deviation, so press fifty-four point seven six and tap the square-root key once: your calculator displays an exact seven point four zero. Check it by multiplying seven point four times seven point four: fifty-four point seven six.

> 1 G: "σ = √54.76 = 7.40 · Check: 7.4 × 7.4 = 54.76 ✓"

N070 · Question three comes from Arvind's teller desk. Over four days, the teller queue counts were ten, fourteen, eighteen, and twenty-two customers. Compute both the population standard deviation and the sample standard deviation. Stop the video and take the time you need.

> 1 C: Case Q3 "4 days: 10, 14, 18, 22 → Find Population SD (σ) and Sample SD (s)" · H: 35 s

N071 · The four values add up to sixty-four. Divide by four, and the mean is sixteen. The gaps from sixteen are six and two on each side. Square them: thirty-six and four, then four and thirty-six. That is eighty in total. Population variance is eighty divided by four, which is twenty, and its square root is four point four seven. Sample variance is eighty divided by three, which is twenty-six point six seven, and its square root is five point one six.

> 1 G: "Mean = 16 · SS = 80 · σ = √(80÷4) = √20 = 4.47 · s = √(80÷3) = √26.67 = 5.16 ✓"

N072 · Question four tests Kadapa's budget revision. South Wing's monthly recoveries currently have a standard deviation of twelve lakh and a variance of one hundred forty-four. Next year, Prakash adds a flat five lakh to every month's figure, and then doubles the total. The five also doubles, to ten, so the formula is Y equals two X plus ten. What are the new standard deviation and the new variance?

> 1 C: Case Q4 "Old SD = ₹12L, Var = 144 · Y = 2X + 10 → Find new SD and new Variance" · H: 15 s

N073 · Drop the plus ten completely because adding a constant leaves spread untouched. Multiply old standard deviation by two: two times twelve equals twenty-four lakh. For variance, square the multiplier two — two times two equals four — and multiply by one hundred forty-four: four times one hundred forty-four equals five hundred seventy-six. Check: twenty-four times twenty-four equals five hundred seventy-six.

> 1 G: "New SD = 2 × 12 = ₹24L · New Var = (2 × 2) × 144 = 576 · Check: 24 × 24 = 576 ✓"

N074 · Question five closes Prakash's review. Kadapa's fee-income desk targets a mean of sixty lakh rupees and reports a coefficient of variation of twelve point five per cent. This time the mean is given and the spread is missing. Find the standard deviation in lakh rupees.

> 1 C: Case Q5 "Mean = ₹60L · CV = 12.5% → Find SD" · H: 22 s

N075 · Here we turn the same formula the other way: SD equals CV times Mean, divided by one hundred. Multiply twelve point five by sixty to get seven hundred fifty, divide by one hundred, and the standard deviation is seven point five zero lakh rupees. Check: seven point five divided by sixty is zero point one two five, times one hundred equals twelve point five per cent.

> 1 G: "SD = (12.5 × 60) ÷ 100 = 750 ÷ 100 = ₹7.50L ✓"

## Exam Round

N076 · Two last questions, and no calculator.

> 1 C: banner "EXAM ROUND · 2 Questions"

N077 · Question one: a branch records four consecutive daily closing balances of forty lakh, forty lakh, forty lakh, and forty lakh. Without touching your calculator, state both the variance and the standard deviation.

> 1 C: Exam Q1 "Data: 40, 40, 40, 40 → Variance and SD?" · H: 5 s

N078 · Both variance and standard deviation are exactly zero, because every observation equals the mean of forty lakh, leaving zero deviation everywhere.

> 1 G: "All observations identical → Variance = 0, SD = 0 ✓"

N085 · Question two: a new branch made a profit in some months and a loss in others, and its average came to zero. Why can nobody give its coefficient of variation?

> 1 C: Exam Q2 "Average = 0 → CV = ?" · H: 7 s

N086 · Because the mean stands below the line, and nothing can be divided by zero. For such a branch you report the standard deviation itself, in rupees.

> 1 G: "Mean = 0 → SD ÷ 0: not defined · report the SD in ₹ ✓"

## Close

N087 · Before we close the Lucknow desk: six tools carried this lesson. Say as many as you can from memory first.

> 1 S: 6-branch Mind Map with "SD & CV" at centre · H: 14 s

N088 · First, ungrouped variance and standard deviation — dividing by N for a population and by n minus one for a sample. Second, grouped table standard deviation weighting every squared gap by its frequency f. Third, the rules for shifting and scaling. Fourth, the combined standard deviation of two groups. Fifth, the standard error of a sample mean. And sixth, the Coefficient of Variation that settled our contest.

> 1 M: reveal 6 nodes "Ungrouped SD & Variance" · "Grouped Table SD" · "Zero SD, Shift & Scale" · "Combined SD" · "Standard Error" · "Coefficient of Variation"

> 1 M: centre "Standard Deviation and CV" · "Ungrouped Variance SD: Population divides by N, sample n-1 (trap); Variance never negative, SD = square root; Shortcut: sum x² - n*mean²" · "Grouped Standard Deviation: Sum f*(m-mean)² divided by total N; Shortcut: sum f*m² - N*mean²" · "Shift Scale Combined: Identical values give zero spread; Adding constant leaves SD and variance unchanged; Multiply by k: SD*|k|, variance*k²; Combined variance adds within and between groups" · "CV and Standard Error: CV = (SD/Mean)*100, lower CV steadier (trap); Coefficient of SD = SD/Mean, needs Mean>0; Back-solve Mean = (SD/CV)*100; Standard Error = SD / sqrt(n)"

N090 · One quick practice sum for your desk before we meet again: two equity funds both show an identical coefficient of variation of twenty-five per cent, but Fund One averages twelve per cent return while Fund Two averages sixteen per cent return. Work out the standard deviation of each fund on your basic calculator.

> 1 C: homework card "Both funds CV = 25% · Fund 1 Mean = 12% · Fund 2 Mean = 16% → Find SD of each" · C: "You can now (A3.10): Compute population & sample SD/Variance (raw & grouped) · Apply shift & scale rules · Compare consistency via CV & back-solve Mean/SD"

N091 · Kalpana closes both Lucknow and Kanpur folders, satisfied that Kanpur is steadier at ten per cent CV. Then she slides one last pair of sheets across to Alka: both tables have the same arithmetic mean and the same standard deviation — yet one branch leans heavily toward small loans with a long tail of jumbo defaults, while the other is perfectly balanced. Next time, we measure that shape.

> 1 S: preview card "Next class (A08): Skewness & Kurtosis — Measuring Distribution Shape"

N092 · Keep checking relative wobble before you judge any two branches on raw spread, and I will meet you back at Lucknow next time to read the shape behind the numbers.

> 1 S: closing card with Two-Branch Target Boards + CV Consistency Gauge
