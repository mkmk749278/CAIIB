# A07 · "How Wide Is the Wobble: Standard Deviation, Variance, and Coefficient of Variation" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md (including 23 Dec 2026 rules) + model_script_B05.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1.md §A07

- Plan: gemini_ABM_PLAN_A_r1.md §A07 + A_status.md + bank.csv A3.10 rows (wherever tagged). Course order: A06 → A07 → A08.

- Syllabus: A3.10 (Standard Deviation — population σ with N denominator and sample s with n−1 denominator, Variance = SD², ungrouped SD and grouped table SD on a basic 8-function calculator without an x² key, shortcut Σx² − n·x̄², zero SD when all values are identical, change of origin and change of scale rules for SD and Variance, Coefficient of Variation CV = (SD / Mean) × 100 for comparing relative consistency across different averages or units, back-solving Mean or SD from CV).

- Facts & Proof: from_gemini_ABM_SCRIPT_A07_r1_part2.md, rows cited as [F1]–[F7]. Sums: all numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, 12 digits, no brackets, no x² key — pressing × and the number again every time).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Standard Deviation, Variance & Coefficient of Variation (NCERT Class XI Statistics Exemplar Ch. 15, 2025–26 · IGNOU eGyanKosh Unit 4 Measures of Variability) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing directly from A06. Regional Credit Head Kalpana (she) compares monthly deposit collections at Lucknow against the much larger Kanpur branch and asks Alka (Branch Manager, she), Dheeraj (Credit Officer, he), and Farooq (Operations Officer, he) which branch is genuinely steadier when their averages sit miles apart. Case study near the end uses fresh faces at Narmada Sahakari Bank's Indore branch: Prakash (Branch Manager, he), Meenakshi (Credit Officer, she), Arvind (Operations Officer, he), and Jyoti (Treasury Officer, she). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Judging steadiness from raw standard deviation alone when two branches have very different averages, instead of comparing Coefficient of Variation (N004–N008, N066–N071); (b) Dividing by n blindly when the data is a sample rather than a population — population uses N, sample uses n minus one (N022–N026); (c) Multiplying variance by k instead of k squared, or adding a constant b to variance/SD when data shift by aX + b (N053–N061); (d) Forgetting the times one hundred when back-solving Mean from SD and CV, yielding a tiny decimal instead of the true mean in original units (N072–N077).

- Memory hooks (4, all original to this lesson): (1) "Mean first, gaps next, square each gap by multiplying it by itself, average, then square root" (N028); (2) "Population divides by N; sample divides by n minus one" (N025); (3) "Add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared" (N059); (4) "CV is SD over Mean times one hundred — lower CV means steadier performance" (N071).

- Holds: single-item checks 5 s; two-part checks 7 s; by-ear sums 10 s; board-table sums (>4 numbers) 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (SD, CV, ATM). Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: skewness, kurtosis, and distribution shape (next class, A08).

- Length: ~4,444 spoken words, 92 lines, ~33 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A07_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv A3.10 coverage table, double-checked sums, zero-repeat check, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Two-Branch Target Boards · Deviation-Square Strip · Four-Row Grouped SD Table · Origin-Shift & Scale-Stretch Bar · CV Consistency Gauge.

## Warm-up

N001 · Back at Gomti Bank's Lucknow branch, Regional Credit Head Kalpana lays two monthly collection reports side by side on Alka's desk and asks a sharp operational question: Lucknow averages forty lakh with a wobble of six lakh, while Kanpur averages eighty lakh with a wobble of eight lakh — which branch is actually steadier?

> 0 C: edition card "CAIIB ABM · Standard Deviation, Variance & Coefficient of Variation · May / June 2027" · 1 S: Lucknow branch desk; Kalpana placing Lucknow and Kanpur collection sheets before Alka, Dheeraj and Farooq

N002 · Before Alka answers, Dheeraj clears the quick conceptual question from our previous class on an open-ended loan turnaround table reading above sixty days at the top: Range breaks because there is no fixed maximum to subtract from, whereas Quartile Deviation still works smoothly because it depends only on the first and third quartiles inside the middle fifty percent.

> 1 N: "Previous homework check: Open-ended top class breaks Range (no max), but QD = (Q₃ − Q₁) ÷ 2 still works ✓"

N003 · Good to be back at the Lucknow counter with you. Today you will learn how to measure spread accurately using variance and standard deviation — both for a short list of figures and for a grouped table, pressing every key on a basic calculator with no square button — how shifting or scaling branch numbers changes spread, and how the coefficient of variation settles Kalpana's two-branch steadiness contest.

> 1 M: 4-branch lesson map — "Ungrouped SD & Variance" · "Grouped Table SD" · "Zero SD, Shift & Scale" · "Coefficient of Variation"

## Part 1: Why Standard Deviation Beats Range — Ungrouped Variance and SD

N004 · Look closely at Kalpana's question first, because it explains why every banker cares about spread. Knowing a branch averages forty lakh tells you the centre, not the risk. One branch might collect thirty-eight to forty-two lakh like clockwork, while another swings wildly from ten lakh to seventy lakh and still averages forty lakh.

> 1 S: Two-Branch Target Boards — tight cluster around bullseye vs wide scatter around same bullseye

N005 · In our previous class, we saw that Range looks only at the highest and lowest figures, and Mean Deviation ignores plus and minus signs by taking absolute values — which blocks deeper algebra. Statisticians needed a spread measure that uses every single observation, handles signs cleanly through algebra, and works in further analysis.

> 1 N: "Range: 2 extremes only · MD: drops signs · SD: uses every value & allows full algebra"

N006 · That measure is Variance and its square root, Standard Deviation — a term first introduced in writing by Karl Pearson in eighteen ninety-four, with R. A. Fisher naming its square Variance in nineteen thirteen.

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

N016 · If those five days are the entire population we care about — say all five working days of that audit week — we divide by N, which is five. One hundred sixty divided by five equals thirty-two. That is the population variance, written sigma squared. Press the square-root key on thirty-two: your screen shows five point six six alerts — the population standard deviation, sigma.

> 1 B: "Population: σ² = 160 ÷ 5 = 32 · σ = √32 = 5.66 alerts"

N017 · If instead those five days are a sample taken to estimate a whole year's ATM behaviour, we divide by n minus one — five minus one equals four — known as Bessel's correction. One hundred sixty divided by four equals forty. That is the sample variance, written s squared. Press the square-root key on forty: your screen shows six point three two alerts — the sample standard deviation, s.

> 1 B: "Sample: s² = 160 ÷ (5 − 1) = 40 · s = √40 = 6.32 alerts"

N018 · Why do we divide a sample by n minus one instead of n? Because sample figures sit slightly closer to their own sample mean than to the true population mean, so dividing by n would slightly understate true spread; dividing by n minus one corrects that downward bias.

> 1 N: "Dividing sample SS by n − 1 corrects slight understatement of true population spread"

N019 · Let us check our sum of squares of one hundred sixty by a second, independent method — the shortcut formula: sum of x squared, minus n times mean squared. This shortcut is a lifesaver whenever the mean comes out as a messy decimal.

> 1 C: shortcut card "Shortcut: Σ(x − x̄)² = Σx² − n × x̄ × x̄"

N020 · Square each raw number by pressing multiply and the number again. Fourteen times fourteen is one hundred ninety-six. Eighteen times eighteen is three hundred twenty-four. Twenty-two times twenty-two is four hundred eighty-four. Twenty-six times twenty-six is six hundred seventy-six. Thirty times thirty is nine hundred. Add all five squares: one hundred ninety-six plus three hundred twenty-four plus four hundred eighty-four plus six hundred seventy-six plus nine hundred equals two thousand five hundred eighty.

> 1 B: "Σx² = 196 + 324 + 484 + 676 + 900 = 2,580"

N021 · Now compute n times mean times mean on your calculator: five times twenty-two equals one hundred ten, times twenty-two equals two thousand four hundred twenty. Subtract: two thousand five hundred eighty minus two thousand four hundred twenty equals one hundred sixty — exact match with our deviation table!

> 1 G: "n·x̄² = 5 × 22 × 22 = 2,420 · SS = 2,580 − 2,420 = 160 ✓"

N022 · What does a standard deviation of five point six six alerts mean to Alka? Around an average of twenty-two alerts a day, normal daily traffic typically swings roughly five to six alerts above or below twenty-two — so a day with twenty-seven alerts is routine, while a day with forty-five alerts signals a genuine hardware or cash-loading breakdown.

> 1 N: "Branch reading: Mean 22 ± SD ~6 → 27 is routine; 45 is an operational alarm"

N023 · One quick exam-hall habit: check whether the question says population, census, or all items — divide by N — or says sample — divide by n minus one. If an Indian banking exam question gives raw numbers silently without saying sample or population, check N first and keep n minus one ready to match the closest option.

> 1 N: "Exam check: 'population / census' → ÷ N · 'sample' → ÷ (n − 1)"

N024 · Also watch a fast one-tap question that has appeared in a past exam: if the question already hands you the variance — say population variance equals sixty-four — do not re-square anything! Standard deviation is simply the square root of variance, so press the square-root key once and you are done.

> 1 N: "Given Variance → press √ once to get SD · Given SD → multiply SD × SD to get Variance"

N025 · Keep this pair of lines together: population divides by N; sample divides by n minus one.

> 1 C: hook card 2 "Population divides by N; sample divides by n minus one"

N026 · Your turn at the basic calculator. Five days of cheque-clearing delays at a rural counter are six, eight, ten, twelve, and fourteen minutes. Compute the arithmetic mean, the population standard deviation, and the sample standard deviation — remember to square each gap by pressing multiply and the gap again.

> 1 C: Learner Sum L1 "5 days: 6, 8, 10, 12, 14 → Find Mean, Population SD (σ), and Sample SD (s)" · H: 15 s

N027 · Let us check your steps. Sum is six plus eight plus ten plus twelve plus fourteen equals fifty, divided by five gives a mean of ten. Gaps from ten are minus four, minus two, zero, plus two, plus four. Square each gap by multiplying by itself: four times four is sixteen, two times two is four, zero, four, sixteen. Total sum of squares is forty. Population variance is forty divided by five equals eight, square root of eight is two point eight three minutes. Sample variance is forty divided by four equals ten, square root of ten is three point one six minutes.

> 1 G: "Mean = 10 · SS = 16+4+0+4+16 = 40 · σ = √(40÷5) = √8 = 2.83 · s = √(40÷4) = √10 = 3.16 ✓"

N028 · Keep our first memory line for the whole procedure: mean first, gaps next, square each gap by multiplying it by itself, average, then square root.

> 1 C: hook card 1 "Mean first, gaps next, square each gap by multiplying it by itself, average, then square root"

## Part 2: Standard Deviation of a Grouped Table

N029 · Now suppose Kalpana hands Dheeraj a frequency table instead of five raw numbers — a grouped standard deviation problem that has turned up in a past exam. How does the method change when values carry frequencies?

> 1 S: Four-Row Grouped SD Table on the board (classes, midpoints m, frequencies f)

N030 · Almost nothing changes at all. Each class midpoint m stands in for every item in that row, and its frequency f simply tells you how many times that squared gap occurs. So after you square a row's gap, you multiply it by that row's frequency f, add up the f-times-gap-squared column, divide by total frequency N, and press square root.

> 1 C: formula card "Grouped Population SD: σ = √[ Σ f·(m − x̄)² ÷ N ], where N = Σf"

N031 · Let us work a clean four-row grouped table on the board together, small enough to read on a phone screen. Lucknow groups ten branch loan turnaround times into four classes with midpoints ten, twenty, thirty, and forty hours, and frequencies two, three, three, and two. Find the population standard deviation.

> 1 C: Teacher Sum T2 table "Midpoint m: 10, 20, 30, 40 | Frequency f: 2, 3, 3, 2 · Find Population SD"

N032 · Step one: find total frequency N and the grouped mean. Add frequencies: two plus three plus three plus two equals ten. Multiply each midpoint by its frequency: ten times two is twenty; twenty times three is sixty; thirty times three is ninety; forty times two is eighty. Add them: twenty plus sixty plus ninety plus eighty equals two hundred fifty. Divide two hundred fifty by ten: the grouped mean is twenty-five hours.

> 1 B: "N = 10 · Σ(f·m) = 20 + 60 + 90 + 80 = 250 · Mean = 250 ÷ 10 = 25 hours"

N033 · Step two: find each midpoint's gap from twenty-five. Row one: ten minus twenty-five is minus fifteen. Row two: twenty minus twenty-five is minus five. Row three: thirty minus twenty-five is plus five. Row four: forty minus twenty-five is plus fifteen.

> 1 B: "Gaps (m − 25): −15, −5, +5, +15"

N034 · Step three: square each gap by pressing multiply and the number again, then multiply by that row's frequency f. Row one: fifteen times fifteen equals two hundred twenty-five, times frequency two equals four hundred fifty. Row two: five times five equals twenty-five, times frequency three equals seventy-five. Row three: five times five equals twenty-five, times frequency three equals seventy-five. Row four: fifteen times fifteen equals two hundred twenty-five, times frequency two equals four hundred fifty.

> 1 B: "f·(m−25)²: 2×225=450 · 3×25=75 · 3×25=75 · 2×225=450"

N035 · Step four: add the four weighted squares: four hundred fifty plus seventy-five is five hundred twenty-five, plus seventy-five is six hundred, plus four hundred fifty equals one thousand fifty. Divide one thousand fifty by total frequency ten: population variance is one hundred five. Press square root once on one hundred five: your screen shows ten point two five hours.

> 1 G: "Σf·(m−25)² = 1,050 · σ² = 1,050 ÷ 10 = 105 · σ = √105 = 10.25 hours ✓"

N036 · Let us verify one thousand fifty using the grouped shortcut: sum of f times m squared, minus N times mean squared. Ten times ten is one hundred, times two is two hundred. Twenty times twenty is four hundred, times three is one thousand two hundred. Thirty times thirty is nine hundred, times three is two thousand seven hundred. Forty times forty is one thousand six hundred, times two is three thousand two hundred. Add them: two hundred plus one thousand two hundred plus two thousand seven hundred plus three thousand two hundred equals seven thousand three hundred.

> 1 B: "Shortcut check: Σ(f·m²) = 200 + 1,200 + 2,700 + 3,200 = 7,300"

N037 · Subtract N times mean times mean: ten times twenty-five is two hundred fifty, times twenty-five is six thousand two hundred fifty. Seven thousand three hundred minus six thousand two hundred fifty equals one thousand fifty — exact match!

> 1 N: "7,300 − (10 × 25 × 25) = 7,300 − 6,250 = 1,050 → σ = √(1,050 ÷ 10) = 10.25 ✓"

N038 · Watch out for one common slip on grouped tables: never forget to multiply each squared gap by its frequency f before summing, and always divide by total frequency N — here ten — never by the number of rows, which is four.

> 1 C: trap box "Grouped SD traps: Always weight (m − x̄)² by f · Always divide by N = Σf, NOT by row count"

N039 · Your turn on a clean three-row grouped table on the board. Value ten has frequency two, value twenty has frequency six, and value thirty has frequency two. Compute the population standard deviation on your basic calculator.

> 1 C: Learner Sum L2 table "x: 10, 20, 30 | f: 2, 6, 2 → Find Population SD (σ)" · H: 15 s

N040 · Let us check row by row. Total frequency N is two plus six plus two equals ten. Mean is twenty plus one hundred twenty plus sixty equals two hundred, divided by ten equals twenty. Gaps from twenty are minus ten, zero, and plus ten. Square each gap by multiplying it by itself and multiply by frequency: row one, ten times ten is one hundred, times two is two hundred; row two, zero times zero is zero, times six is zero; row three, ten times ten is one hundred, times two is two hundred. Sum of weighted squares is four hundred. Divide four hundred by ten to get variance forty, and press square root on forty: population standard deviation is six point three two.

> 1 G: "N = 10 · Mean = 20 · Σf(x−20)² = 200 + 0 + 200 = 400 · σ = √(400÷10) = √40 = 6.32 ✓"

## Part 3: Zero Spread, Shifting Every Number, and Scaling Every Number

N041 · Before we return to Kalpana's Lucknow-versus-Kanpur puzzle, three fast algebraic properties of standard deviation and variance earn easy marks in multiple-choice and no-option questions alike.

> 1 S: Origin-Shift & Scale-Stretch Bar diagram

N042 · Property one takes one clean sentence: when every single observation in a dataset is identical — say twenty-five, twenty-five, twenty-five, twenty-five — every gap from the mean is zero, so both variance and standard deviation are exactly zero.

> 1 C: property card 1 "All observations identical → Variance = 0 and SD = 0"

N043 · Property two is change of origin — adding or subtracting the exact same fixed amount to every observation. Suppose Gomti Bank pays every officer in Lucknow a flat ten thousand rupee festival allowance on top of their monthly salary. The average salary rises by ten thousand, but did the gap between any two officers change?

> 1 B: "Every x → x + 10 · Mean shifts by +10 · Gaps (x − x̄) unchanged!"

N044 · Not by a single rupee! Every data point moves right by ten thousand, and the mean also moves right by ten thousand, so every distance from the mean stays frozen. Therefore, adding or subtracting a constant leaves both standard deviation and variance completely unchanged.

> 1 C: property card 2 "Change of origin (X + b or X − b): SD unchanged · Variance unchanged"

N045 · Property three is change of scale — multiplying every observation by a fixed constant k. Suppose every branch's daily cash target is tripled — multiplied by three. Every gap from the mean stretches to three times its old length, so standard deviation multiplies by three — or by the absolute value of k if k is negative, because spread is never negative.

> 1 B: "Every x → 3x · SD multiplies by 3 · Variance multiplies by 3 × 3 = 9"

N046 · Now watch what happens to Variance when you multiply every value by three. Because Variance squares every gap, multiplying every value by three multiplies Variance by three squared — which is nine! That is why Variance of a times X plus b equals a squared times Variance of X: drop the added constant b completely, and multiply old variance by a times a.

> 1 C: property card 3 "Y = aX + b → SD(Y) = |a| × SD(X) · Var(Y) = (a × a) × Var(X)"

N047 · This exact scaling rule has been tested in a past exam. Let us check it with a quick teacher sum. Suppose a series X has standard deviation five and variance twenty-five. We transform every value using Y equals three X plus ten. Find the new standard deviation and new variance.

> 1 C: Teacher Sum T3 "SD(X) = 5, Var(X) = 25 · Transform Y = 3X + 10 → Find SD(Y) and Var(Y)"

N048 · First drop the plus ten completely — adding ten shifts the whole set without changing spread. Next scale by three: new standard deviation is three times five equals fifteen. For variance, multiply three by three to get nine, then nine times twenty-five equals two hundred twenty-five. Check: fifteen times fifteen equals two hundred twenty-five — exact match!

> 1 G: "SD(Y) = 3 × 5 = 15 · Var(Y) = (3 × 3) × 25 = 9 × 25 = 225 · Check: 15 × 15 = 225 ✓"

N049 · Keep our third memory line sharp: add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared.

> 1 C: hook card 3 "Add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared"

N050 · Your turn on the scaling rule. A loan-yield series X has a variance of seven. Every observation is transformed into Y equals five X minus four. Find the new variance and the new standard deviation on your basic calculator.

> 1 C: Learner Sum L3 "Var(X) = 7 · Y = 5X − 4 → Find Var(Y) and SD(Y)" · H: 10 s

N051 · Let us check. Drop the minus four completely because subtracting a constant never changes spread. Square the multiplier five: five times five equals twenty-five. Multiply twenty-five by seven: new variance is one hundred seventy-five. Press the square-root key on one hundred seventy-five: new standard deviation is thirteen point two three.

> 1 G: "Var(Y) = (5 × 5) × 7 = 25 × 7 = 175 · SD(Y) = √175 = 13.23 ✓"

## Part 4: Coefficient of Variation — Comparing Steadiness Across Different Averages

N052 · Now Alka turns back to Kalpana's opening question on the Lucknow desk. Lucknow averages forty lakh with a standard deviation of six lakh. Kanpur averages eighty lakh with a standard deviation of eight lakh. At first glance, six lakh is smaller than eight lakh — so is Lucknow steadier?

> 1 S: CV Consistency Gauge — Lucknow (Mean ₹40L, SD ₹6L) vs Kanpur (Mean ₹80L, SD ₹8L)

N053 · Not so fast! A six lakh swing on a forty lakh branch is a much bigger proportional wobble than an eight lakh swing on an eighty lakh branch. Just as you cannot compare standard deviations measured in different units — like centimetres versus kilograms — you also cannot compare raw standard deviations fairly when two branches have very different averages.

> 1 N: "Raw SD is an absolute measure — fails when units differ OR means sit far apart"

N054 · To compare relative spread fairly, Karl Pearson gave us the Coefficient of Variation, or CV: divide standard deviation by arithmetic mean, and multiply by one hundred to express spread as a pure percentage of the mean.

> 1 C: formula card "Coefficient of Variation (CV) = (SD ÷ Mean) × 100 [%]"

N055 · Watch CV settle Kalpana's contest in two taps on your basic calculator. For Lucknow: six divided by forty equals zero point one five, times one hundred equals fifteen percent. For Kanpur: eight divided by eighty equals zero point one zero, times one hundred equals ten percent.

> 1 B: "Lucknow CV = (6 ÷ 40) × 100 = 15% · Kanpur CV = (8 ÷ 80) × 100 = 10%"

N056 · Remember what CV measures: it measures variation, or wobble. So a lower CV means less relative wobble — higher consistency and greater steadiness. Kanpur's CV of ten percent beats Lucknow's fifteen percent, proving Kanpur is the steadier branch even though Kanpur's raw standard deviation of eight lakh looked larger on paper.

> 1 G: "Lower CV = more consistent → Kanpur (10%) is steadier than Lucknow (15%) ✓"

N057 · Note one quick domain boundary on CV: because Mean sits in the denominator, Coefficient of Variation requires a strictly positive mean. If the mean is zero, dividing by zero is undefined, and if values cross from negative to positive around a near-zero mean, CV explodes and becomes meaningless.

> 1 N: "CV requires Mean > 0 (undefined when Mean = 0)"

N058 · Now watch the reverse-CV question that appears again and again in a past exam: the examiner hands you SD and CV, and asks you to back-solve the arithmetic mean. Rearranging CV equals SD over Mean times one hundred gives Mean equals SD divided by CV, times one hundred.

> 1 C: formula card "Back-solving: Mean = (SD ÷ CV) × 100 · SD = (CV × Mean) ÷ 100"

N059 · Let us work one together so you never fall into the dropped-hundred trap. Suppose a credit portfolio has a standard deviation of twelve lakh and a coefficient of variation of twenty-five percent. Find the arithmetic mean.

> 1 C: Teacher Sum T4 "SD = ₹12L · CV = 25% → Find Arithmetic Mean"

N060 · Press twelve divided by twenty-five equals zero point four eight. Now do NOT stop there — multiply by one hundred! Zero point four eight times one hundred equals forty-eight lakh. Quick check: twelve divided by forty-eight is zero point two five, times one hundred equals twenty-five percent — exact match!

> 1 G: "Mean = (12 ÷ 25) × 100 = 0.48 × 100 = ₹48L · Check: (12 ÷ 48) × 100 = 25% ✓"

N061 · Notice the two traps we just dodged: first, never forget the times one hundred when back-solving Mean; second, Mean is always in the original data units — here lakh rupees — never a percent sign.

> 1 C: trap box "Trap: Dropping × 100 gives 0.48 instead of 48 · Mean keeps original units (₹L), never %"

N062 · Hold onto our fourth memory line: CV is SD over Mean times one hundred — lower CV means steadier performance.

> 1 C: hook card 4 "CV is SD over Mean times one hundred — lower CV means steadier performance"

N063 · Your turn on back-solving the mean. A branch fee-income stream has a standard deviation of nine lakh and a coefficient of variation of fifteen percent. Find the arithmetic mean in lakh rupees.

> 1 C: Learner Sum L4 "SD = ₹9L · CV = 15% → Find Arithmetic Mean" · H: 10 s

N064 · Let us check your calculator. Nine divided by fifteen equals zero point six zero. Multiply by one hundred: the arithmetic mean is sixty lakh rupees. Quick check: nine divided by sixty is zero point one five, times one hundred equals fifteen percent.

> 1 G: "Mean = (9 ÷ 15) × 100 = 0.60 × 100 = ₹60L ✓"

## Case Study: Narmada Sahakari Bank, Indore

N065 · Let us leave Lucknow and put every single tool to work at a fresh branch. At Narmada Sahakari Bank's Indore branch, Branch Manager Prakash gathers Credit Officer Meenakshi, Operations Officer Arvind, and Treasury Officer Jyoti for a five-question quarterly risk and consistency review.

> 1 S: Narmada Sahakari Bank, Indore branch — Prakash, Meenakshi, Arvind, and Jyoti at the review table

N066 · Question one comes from Meenakshi's recovery comparison. Indore's North Wing averages fifty lakh rupees in monthly recoveries with a standard deviation of nine lakh, while the South Wing averages seventy-five lakh with a standard deviation of twelve lakh. Compute both coefficients of variation and name which wing is more consistent.

> 1 C: Case Q1 "North: Mean ₹50L, SD ₹9L · South: Mean ₹75L, SD ₹12L → Find both CVs & steadier wing" · H: 10 s

N067 · For North Wing: nine divided by fifty equals zero point one eight, times one hundred gives eighteen percent. For South Wing: twelve divided by seventy-five equals zero point one six, times one hundred gives sixteen percent. Because sixteen percent is lower than eighteen percent, South Wing is more consistent. The near miss is picking North Wing merely because its raw standard deviation of nine lakh is smaller than twelve lakh.

> 1 G: "North CV = 18% · South CV = 16% → South Wing is more consistent (lower CV) ✓"

N068 · Question two moves to Jyoti's treasury audit. A full census of Indore's short-term bond yields reports a population variance of fifty-four point seven six. Find the population standard deviation on your basic calculator.

> 1 C: Case Q2 "Census population variance = 54.76 → Find Population SD (σ)" · H: 10 s

N069 · Variance is already the square of standard deviation, so press fifty-four point seven six and tap the square-root key once: your screen displays an exact seven point four zero. Check it by multiplying seven point four times seven point four: fifty-four point seven six.

> 1 G: "σ = √54.76 = 7.40 · Check: 7.4 × 7.4 = 54.76 ✓"

N070 · Question three comes from Arvind's teller desk. Over four days, the teller queue counts were ten, fourteen, eighteen, and twenty-two customers. Compute both the population standard deviation and the sample standard deviation — pressing multiply and the gap again for every square.

> 1 C: Case Q3 "4 days: 10, 14, 18, 22 → Find Population SD (σ) and Sample SD (s)" · H: 15 s

N071 · Add ten plus fourteen plus eighteen plus twenty-two equals sixty-four, divided by four gives a mean of sixteen. Gaps from sixteen are minus six, minus two, plus two, and plus six. Square each gap by multiplying it by itself: six times six is thirty-six, two times two is four, two times two is four, six times six is thirty-six. Sum of squares is eighty. Population variance is eighty divided by four equals twenty, square root of twenty is four point four seven. Sample variance is eighty divided by three equals twenty-six point six seven, square root is five point one six.

> 1 G: "Mean = 16 · SS = 80 · σ = √(80÷4) = √20 = 4.47 · s = √(80÷3) = √26.67 = 5.16 ✓"

N072 · Question four tests Indore's budget revision. South Wing's monthly recoveries currently have a standard deviation of twelve lakh and a variance of one hundred forty-four. Next year, Prakash adds a flat five lakh bonus to every month's figure and then doubles every resulting figure — written as Y equals two X plus ten. What are the new standard deviation and the new variance?

> 1 C: Case Q4 "Old SD = ₹12L, Var = 144 · Y = 2X + 10 → Find new SD and new Variance" · H: 10 s

N073 · Drop the plus ten completely because adding a constant leaves spread untouched. Multiply old standard deviation by two: two times twelve equals twenty-four lakh. For variance, square the multiplier two — two times two equals four — and multiply by one hundred forty-four: four times one hundred forty-four equals five hundred seventy-six. Check: twenty-four times twenty-four equals five hundred seventy-six.

> 1 G: "New SD = 2 × 12 = ₹24L · New Var = (2 × 2) × 144 = 576 · Check: 24 × 24 = 576 ✓"

N074 · Question five closes Prakash's review. Indore's fee-income desk targets a mean of sixty lakh rupees and reports a coefficient of variation of twelve point five percent. Back-solve the standard deviation in lakh rupees.

> 1 C: Case Q5 "Mean = ₹60L · CV = 12.5% → Find SD" · H: 10 s

N075 · Rearranging CV equals SD over Mean times one hundred gives SD equals CV times Mean, divided by one hundred. Multiply twelve point five by sixty to get seven hundred fifty, divide by one hundred, and the standard deviation is seven point five zero lakh rupees. Check: seven point five divided by sixty is zero point one two five, times one hundred equals twelve point five percent.

> 1 G: "SD = (12.5 × 60) ÷ 100 = 750 ÷ 100 = ₹7.50L ✓"

## Exam Round

N076 · Five focused exam-style checks to finish — clean conceptual and numerical speed.

> 1 C: banner "EXAM ROUND · 5 Questions"

N077 · Question one: a branch records four consecutive daily closing balances of forty lakh, forty lakh, forty lakh, and forty lakh. Without touching your calculator, state both the variance and the standard deviation.

> 1 C: Exam Q1 "Data: 40, 40, 40, 40 → Variance and SD?" · H: 5 s

N078 · Both variance and standard deviation are exactly zero, because every observation equals the mean of forty lakh, leaving zero deviation everywhere.

> 1 G: "All observations identical → Variance = 0, SD = 0 ✓"

N079 · Question two: an exam table already hands you the sum of squared deviations from the mean as one hundred eighty across ten observations. Compute both the population standard deviation and the sample standard deviation.

> 1 C: Exam Q2 "Σ(x − x̄)² = 180, n = 10 → Find Population SD (σ) and Sample SD (s)" · H: 10 s

N080 · For population standard deviation, divide one hundred eighty by ten to get eighteen, press square root: four point two four. For sample standard deviation, divide one hundred eighty by nine to get twenty, press square root: four point four seven.

> 1 G: "σ = √(180÷10) = √18 = 4.24 · s = √(180÷9) = √20 = 4.47 ✓"

N081 · Question three: if the standard deviation of a dataset is fourteen and its coefficient of variation is thirty-five percent, find the arithmetic mean.

> 1 C: Exam Q3 "SD = 14 · CV = 35% → Find Mean" · H: 10 s

N082 · Divide fourteen by thirty-five to get zero point four zero, then multiply by one hundred: the arithmetic mean is forty. Check: fourteen divided by forty equals zero point three five, times one hundred equals thirty-five percent.

> 1 G: "Mean = (14 ÷ 35) × 100 = 40 ✓"

N083 · Question four: if the variance of a variable X is six, what is the variance of three X minus eight?

> 1 C: Exam Q4 "Var(X) = 6 → Find Var(3X − 8)" · H: 7 s

N084 · Drop minus eight because subtracting a constant never changes variance. Multiply three by three to get nine, then multiply nine by six: the new variance is fifty-four.

> 1 G: "Var(3X − 8) = (3 × 3) × 6 = 9 × 6 = 54 ✓"

N085 · Question five: state two quick conceptual rules about Coefficient of Variation — when does a lower CV win, and why can CV not be computed when the arithmetic mean is zero?

> 1 C: Exam Q5 "CV rules: Lower CV means...? Why fails when Mean = 0?" · H: 7 s

N086 · A lower CV means less relative variability and greater consistency. And CV cannot be computed when the mean is zero because the mean sits in the denominator, making division by zero undefined.

> 1 G: "Lower CV = more consistent · Mean = 0 → division by zero (undefined) ✓"

## Close

N087 · Before we close the Lucknow desk, four big tools carried this whole lesson. Pull all four names back from memory first.

> 1 S: 4-branch Mind Map with "SD & CV" at centre · H: 8 s

N088 · First, ungrouped variance and standard deviation — using N for a population and n minus one for a sample, squaring each gap by pressing multiply and the number again. Second, grouped table standard deviation weighting every squared gap by its frequency f. Third, zero spread for identical values plus the origin-and-scale rules. Fourth, Coefficient of Variation to compare relative consistency across different averages and back-solve missing means.

> 1 M: reveal 4 nodes "Ungrouped SD & Variance" · "Grouped Table SD" · "Zero SD, Shift & Scale" · "Coefficient of Variation"

N089 · Keep our four memory lines close. Mean first, gaps next, square each gap by multiplying it by itself, average, then square root. Population divides by N; sample divides by n minus one. Add a constant and spread stands still; multiply by k and SD scales by k, variance by k squared. CV is SD over Mean times one hundred — lower CV means steadier performance.

> 1 C: 4-hook summary card

N090 · One quick practice sum for your desk before we meet again: two equity funds both show an identical coefficient of variation of twenty-five percent, but Fund One averages twelve percent return while Fund Two averages sixteen percent return. Work out the standard deviation of each fund on your basic calculator.

> 1 C: homework card "Both funds CV = 25% · Fund 1 Mean = 12% · Fund 2 Mean = 16% → Find SD of each" · C: "You can now (A3.10): Compute population & sample SD/Variance (raw & grouped) · Apply shift & scale rules · Compare consistency via CV & back-solve Mean/SD"

N091 · Kalpana closes both Lucknow and Kanpur folders, satisfied that Kanpur is steadier at ten percent CV. Then she slides one last pair of sheets across to Alka: both tables have the exact same arithmetic mean and the exact same standard deviation — yet one branch leans heavily toward small loans with a long tail of jumbo defaults, while the other is perfectly balanced. Next time, we measure that shape.

> 1 S: preview card "Next class (A08): Skewness & Kurtosis — Measuring Distribution Shape"

N092 · Keep checking relative wobble before you judge any two branches on raw spread, and I will meet you back at Lucknow next time to read the shape behind the numbers.

> 1 S: closing card with Two-Branch Target Boards + CV Consistency Gauge
