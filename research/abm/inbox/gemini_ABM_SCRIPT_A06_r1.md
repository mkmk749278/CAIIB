# A06 · "Same Average, Wildly Different Risk: Range, Quartile Deviation, and Mean Deviation" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1.md §A06

- Plan: gemini_ABM_PLAN_A_r1.md §A06 + A_status.md (wins over plan: teach Mean Deviation and its coefficient properly alongside Range and Quartile Deviation, each with teacher + learner sum; trap: quartile range is Q3 − Q1 while quartile deviation is half of it) + bank.csv A3.7–A3.9 (and mis-tagged A1.7, A2.4, A3.5, A3.6, A3.10 rows). Course order: A01 → A02 → A03 → A04 → A05 → A06 → A07.

- Syllabus: A3.7 (Introduction to Measures of Dispersion — absolute measures in original units vs relative unit-free coefficients; Mean Deviation from Mean and Median, raw and grouped, Coefficient of Mean Deviation, minimum property about Median), A3.8 (Range = L − S and Coefficient of Range = (L − S) ÷ (L + S); sensitivity to outliers and inability to handle open-ended classes), A3.9 (Interquartile Range IQR = Q3 − Q1, Quartile Deviation / semi-interquartile range QD = (Q3 − Q1) ÷ 2, Coefficient of Quartile Deviation = (Q3 − Q1) ÷ (Q3 + Q1), outlier immunity and suitability for open-ended tables).

- Facts & Proof: from_gemini_ABM_SCRIPT_A06_r1_part2.md, rows cited as [F1]–[F9]. Sums: all 12 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Range, Quartile Deviation & Mean Deviation (IGNOU eGyanKosh Unit 2 & Unit 14 Measures of Dispersion) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing from A01–A05. Dheeraj (Credit Officer) wraps up A05's empirical-mode homework in two lines, and Regional Credit Head Kalpana drops a sharp comparison on Alka's desk: Lucknow Main and Kanpur Road both average twenty-five lakh rupees per small-business loan, yet Lucknow Main's loans stay tight between twenty and thirty lakh while Kanpur Road swings from two lakh to ninety-five lakh. Alka (Branch Manager), Dheeraj, and Farooq (Operations Officer) test Range, Quartile Deviation, and Mean Deviation (raw and grouped) on Lucknow's turnaround and cash-refill records. Case study uses fresh faces at Sabarmati Bank's Surat branch: Hemant (Branch Manager), Priyanka (Credit Officer), and Nilesh (Operations Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Absolute measures carry units (rupees, days) while relative measures are pure unit-free ratios used to compare different scales or units (N009–N012); (b) Interquartile Range (Q3 − Q1) vs Quartile Deviation (half of IQR, (Q3 − Q1) ÷ 2) (N026–N032); (c) Twin pattern for Coefficient of Range and Coefficient of QD — always Difference divided by Sum (N016, N035); (d) Mean Deviation ignores minus signs using absolute values, is always smallest when measured from the Median, and its Coefficient divides MD by the exact average used (N041–N061).

- Memory hooks (4, all original to this lesson): (1) "Absolute keeps the unit; Relative drops the unit to compare" (N012); (2) "Difference over Sum builds both Range and Quartile coefficients" (N035); (3) "Quartile Range is the whole box; Quartile Deviation cuts the box in half" (N032); (4) "Drop the minus signs for Mean Deviation, and divide by the average you started from" (N052).

- Holds: single-item checks 5 s; two-part or mental checks 7 s; basic-calculator sums 10 s; board-table sums 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (MSME expanded on first use as micro, small, and medium enterprises; ATM expanded as automated teller machine). Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: variance, standard deviation, combined standard deviation, and coefficient of variation (taught next in A07).

- Length: ~2,985 spoken words, 91 lines, ~24 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A06_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Two-Branch Same-Mean Spread Comparison · Range vs IQR vs QD Box Ladder · Lucknow 5-Week Cash Gap Deviations · Lucknow 4-Row Grouped MD Table · Surat Two-Desk Audit Card.

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Dheeraj finishes last class's homework note in two lines: with a mean of forty-two thousand rupees and a median of thirty-nine thousand, three times thirty-nine thousand is one lakh seventeen thousand, minus two times forty-two thousand which is eighty-four thousand, giving an estimated mode of thirty-three thousand rupees.

> 1 S: Lucknow credit desk; Dheeraj closes A05 notebook · N: "Mode ≈ 3(39,000) − 2(42,000) = ₹33,000"

N002 · Open a fresh page beside Dheeraj today — we have spent three classes finding the centre of a loan book, and now we ask how wildly the numbers scatter around that centre.

> 2 C: "CAIIB Advanced Bank Management · Module A · Range, Quartile Deviation & Mean Deviation (IGNOU Unit 2 & Unit 14) · May / June 2027"

N003 · Regional Credit Head Kalpana sends Alka a two-line branch comparison: Lucknow Main and Kanpur Road both report the exact same average small-business loan of twenty-five lakh rupees.

> 3 S: Alka reading Kalpana's two-branch memo · B: "Lucknow Main Mean = ₹25L · Kanpur Road Mean = ₹25L"

N004 · Yet when Farooq opens the individual ledgers, every loan at Lucknow Main sits calmly between twenty lakh and thirty lakh, while Kanpur Road's loans swing wildly from two lakh all the way to ninety-five lakh.

> 4 M: Two-Branch Spread Comparison — tight cluster (₹20L–₹30L) vs wide scatter (₹2L–₹95L), same ₹25L centre

N005 · Same average, completely different credit risk — and that scatter or spread of individual values around an average is called dispersion.

> 5 C: "Dispersion = degree to which data spread about an average"

N006 · By the end of this class, you will be able to measure spread with the range, the quartile deviation, and the mean deviation — plus their unit-free coefficients — and know exactly when each one helps or misleads a banker.

> 6 M: Lesson compass — "Absolute vs Relative · Range · Quartile Deviation · Mean Deviation"

## Absolute vs Relative Dispersion, Range, and Coefficient of Range

N007 · Alka asks Dheeraj a practical question first: if Lucknow's deposit book is measured in lakh rupees and its loan turnaround time is measured in days, how can we compare which desk is more erratic?

> 7 S: Alka holding deposit sheet (₹ lakh) and turnaround sheet (days)

N008 · That splits every measure of dispersion into two families: absolute measures and relative measures.

> 8 C: "Two Families: Absolute Measures (carry units) vs Relative Measures (unit-free ratios)"

N009 · An absolute measure of dispersion is expressed in the original unit of the data — rupees, days, or percentage points — such as Range, Quartile Deviation, Mean Deviation, and Standard Deviation.

> 9 B: Absolute list — "Range · Quartile Deviation · Mean Deviation · Standard Deviation (units: ₹, days)"

N010 · A relative measure of dispersion divides that spread by an appropriate average or sum to create a pure number free of any unit, also called a coefficient of dispersion.

> 10 B: Relative list — "Coeff. of Range · Coeff. of QD · Coeff. of MD · Coeff. of Variation (unit-free)"

N011 · Whenever two datasets have different units — rupees versus days — or very different averages, you must compare them with a relative measure, where a smaller coefficient always signals greater consistency.

> 11 G: Highlight "Smaller relative coefficient = higher consistency"

N012 · Hold this plain rule: absolute keeps the unit; relative drops the unit to compare.

> 12 C: "Absolute keeps the unit; Relative drops the unit to compare"

N013 · Now start with the fastest measure of spread on any desk: the range, which is simply the largest value minus the smallest value in the dataset.

> 13 C: "Range = Largest (L) − Smallest (S)"

N014 · Suppose Lucknow's loan-processing turnaround times run from a smallest value of twelve days to a largest value of sixty-eight days.

> 14 B: "Turnaround times: S = 12 days · L = 68 days"

N015 · On your basic calculator, type sixty-eight, minus, twelve, equals — fifty-six days. That is the absolute range.

> 15 N: "Calc: 68 − 12 = 56 days (Range)"

N016 · To turn range into a unit-free relative measure, compute the coefficient of range: largest minus smallest, divided by largest plus smallest.

> 16 C: "Coefficient of Range = (L − S) ÷ (L + S)"

N017 · First find the sum on your calculator: sixty-eight plus twelve equals eighty. Then divide the difference by the sum: fifty-six, divide by eighty, equals zero point seven zero.

> 17 N: "Calc: 68 + 12 = 80 · 56 ÷ 80 = 0.70"

N018 · Let us double-check that by halving both numbers: half the range is twenty-eight and the mid-range is forty, and twenty-eight divided by forty is still zero point seven zero — exact match.

> 18 B: Check — "Half-range 28 ÷ Mid-range 40 = 0.70"

N019 · Now your turn with two clean numbers: Kanpur Road's small-business loans run from a smallest loan of ten lakh rupees to a largest loan of ninety lakh rupees. Find both the range and the coefficient of range.

> 19 B: "Kanpur Road: S = ₹10L · L = ₹90L → Find Range & Coeff. of Range" · H: 10 s

N020 · Range is ninety minus ten, which equals eighty lakh rupees. For the coefficient of range, add ninety plus ten to get one hundred, then divide eighty by one hundred to get zero point eight zero. Half-range forty divided by mid-range fifty also gives zero point eight zero.

> 20 C: "Calc: 90 − 10 = 80L · 90 + 10 = 100 · 80 ÷ 100 = 0.80"

N021 · Why do bankers still glance at range on a treasury screen? Because for daily share prices, bond yields, or foreign exchange swings, the day's high minus low takes a moment to spot.

> 21 S: Farooq glancing at treasury high-low ticker

N022 · Yet range has two serious flaws that exam questions test often: first, it uses only the two extreme values, so a single outlier wrecks it completely; second, it cannot be calculated at all if a table has an open-ended top or bottom bracket such as above fifty lakh.

> 22 G: Two red flags — "1. Wrecked by 1 outlier · 2. Impossible on open-ended tables"

N023 · One quick grouped-table tip before we move on: for a closed continuous frequency table running from thirty to forty up to eighty to ninety, range is approximated as the upper limit of the highest class minus the lower limit of the lowest class — ninety minus thirty equals sixty — ignoring the frequencies completely.

> 23 N: "Closed continuous table: Range ≈ Upper limit of last class − Lower limit of first class"

## Interquartile Range, Quartile Deviation, and Its Coefficient

N024 · Farooq now points out the obvious problem with Lucknow's sixty-eight-day turnaround figure: sixty-eight days happened on just one loan stuck in a civil court title dispute — almost every other file cleared far faster.

> 24 S: Farooq pulling one thick court-dispute file out of the stack

N025 · To ignore the erratic bottom twenty-five percent and the erratic top twenty-five percent, Alka turns to the middle fifty percent of the sorted loans — the stretch between the first quartile and the third quartile that we built in our previous class.

> 25 M: Box Ladder — bottom 25% faded, middle 50% (Q1 to Q3) bright, top 25% faded

N026 · The full distance from the first quartile to the third quartile — third quartile minus first quartile — is called the interquartile range, or simply the quartile range.

> 26 C: "Interquartile Range (IQR) = Q3 − Q1 (middle 50% spread)"

N027 · Half of that distance — third quartile minus first quartile, divided by two — is called the quartile deviation, also known as the semi-interquartile range, where semi simply means half.

> 27 C: "Quartile Deviation (QD) = (Q3 − Q1) ÷ 2 (Semi-Interquartile Range)"

N028 · Pause right here on a trap that catches officers every exam cycle: the quartile range is third quartile minus first quartile, while the quartile deviation is half of it.

> 28 G: Side-by-side flash — "Quartile Range = Q3 − Q1" vs "Quartile Deviation = (Q3 − Q1) ÷ 2"

N029 · This has come up in past exams: never report third quartile minus first quartile when the question asks for quartile deviation, and never divide by two when the question asks for interquartile range.

> 29 N: "Exam trap: check whether the prompt asks for IQR or QD!"

N030 · Take Lucknow's same turnaround book once the extreme quarters are trimmed: the first quartile is twenty-four days and the third quartile is forty-four days.

> 30 B: "Lucknow Turnaround: Q1 = 24 days · Q3 = 44 days"

N031 · On your basic calculator: forty-four, minus, twenty-four, equals twenty days — that is the interquartile range. Now press divide by two, equals — ten days, which is the quartile deviation.

> 31 C: "Calc: 44 − 24 = 20 (IQR) · ÷ 2 = 10 days (QD)"

N032 · Keep this picture clear: quartile range is the whole middle box; quartile deviation cuts the box in half.

> 32 C: "Quartile Range is the whole box; Quartile Deviation cuts the box in half"

N033 · Now compute the unit-free relative measure, the coefficient of quartile deviation: third quartile minus first quartile, divided by third quartile plus first quartile.

> 33 C: "Coefficient of QD = (Q3 − Q1) ÷ (Q3 + Q1)"

N034 · On the calculator: forty-four plus twenty-four equals sixty-eight. Now divide the difference twenty by the sum sixty-eight: twenty, divide by sixty-eight, equals zero point two nine four one, or twenty-nine point four one percent.

> 34 N: "Calc: 44 + 24 = 68 · 20 ÷ 68 = 0.2941 (29.41%)"

N035 · Double-check using the mid-quartile: quartile deviation ten divided by mid-quartile thirty-four also equals zero point two nine four one. Notice the twin pattern: difference over sum builds both range and quartile coefficients.

> 35 C: "Difference over Sum builds both Range and Quartile coefficients"

N036 · Now your turn with two clean numbers from Lucknow Main's steady loan book: the first quartile is twenty lakh rupees and the third quartile is thirty lakh rupees. Find the quartile deviation and the coefficient of quartile deviation.

> 36 B: "Lucknow Main: Q1 = ₹20L · Q3 = ₹30L → Find QD & Coeff. of QD" · H: 10 s

N037 · Thirty minus twenty equals ten lakh for the interquartile range; divide by two to get a quartile deviation of five lakh rupees. For the coefficient, add thirty plus twenty to get fifty, then divide ten by fifty to get zero point two zero. Mid-quartile check: five divided by twenty-five is also zero point two zero.

> 37 C: "Calc: 30 − 20 = 10 ÷ 2 = ₹5L (QD) · 10 ÷ 50 = 0.20 (Coeff. of QD)"

N038 · Why does a credit manager value quartile deviation so highly? Two textbook strengths: first, extreme outliers at either end cannot budge it; second, it is the only standard measure of dispersion that still works cleanly on an open-ended frequency table.

> 38 G: Two green shields — "1. Immune to extreme outliers · 2. Works on open-ended tables"

N039 · Its one limitation is the flip side of that shield: because it ignores the bottom twenty-five percent and the top twenty-five percent, it does not use every observation in the dataset.

> 39 N: "Limitation: based only on middle 50% — ignores top and bottom quarters"

## Mean Deviation and Coefficient of Mean Deviation

N040 · Kalpana now pushes Alka one step further: range used only two numbers, and quartile deviation ignored half the branch — give me a spread measure that listens to every single observation in the book.

> 40 S: Kalpana circling all five rows of a weekly cash-refill sheet

N041 · That brings us to mean deviation — also called average deviation — which takes the arithmetic mean of the absolute deviations of every item from an average, usually the mean or the median.

> 41 C: "Mean Deviation (MD) = Σ|x − Average| ÷ n · Absolute means ignore minus signs"

N042 · Why must we drop the minus signs and take absolute values? Remember from our arithmetic mean class that plain deviations above and below the mean always cancel out to exact zero, hiding the spread completely.

> 42 B: Recall — "Σ(x − x̄) = 0 always → must drop signs |x − x̄|"

N043 · Let us work Dheeraj's five weekly automated teller machine cash-refill gaps in lakh rupees, now standing on the board: ten, twelve, fourteen, eighteen, and twenty-six.

> 43 B: "5 Weekly ATM Refill Gaps (₹ lakh): 10, 12, 14, 18, 26"

N044 · First compute the arithmetic mean: ten plus twelve plus fourteen plus eighteen plus twenty-six equals eighty; eighty divided by five gives a mean of sixteen lakh rupees.

> 44 N: "Calc: 10 + 12 + 14 + 18 + 26 = 80 ÷ 5 = 16 (Mean)"

N045 · Next find how far each of the five figures sits from sixteen, ignoring minus signs: ten is six away, twelve is four away, fourteen is two away, eighteen is two away, and twenty-six is ten away.

> 45 B: "|x − 16|: 6, 4, 2, 2, 10 → Sum = 24"

N046 · Add those five positive gaps on your calculator: six plus four plus two plus two plus ten equals twenty-four. Divide twenty-four by five — mean deviation from the mean is four point eight lakh rupees.

> 46 C: "Calc: 6 + 4 + 2 + 2 + 10 = 24 ÷ 5 = ₹4.8L (MD from Mean)"

N047 · Double-check by splitting below and above the mean: the three items below sixteen total twelve below, and the two items above sixteen total twelve above; twelve plus twelve equals twenty-four, divided by five gives four point eight — confirmed.

> 47 N: "Balance check: 12 below + 12 above = 24 ÷ 5 = 4.8"

N048 · Now compute the unit-free coefficient of mean deviation: divide the mean deviation by the exact average you used — here four point eight divided by the mean sixteen equals zero point three zero.

> 48 C: "Coeff. of MD (from Mean) = MD ÷ Mean · 4.8 ÷ 16 = 0.30"

N049 · Now watch one celebrated property that has come up in past exams: what happens if we measure mean deviation of the exact same five numbers from their median instead of their mean?

> 49 G: Switch reference point from Mean (16) to Median (14) on "10, 12, [14], 18, 26"

N050 · The five numbers are already sorted, so the middle value — the median — is fourteen. Measure the positive gaps from fourteen: ten is four away, twelve is two away, fourteen is zero away, eighteen is four away, and twenty-six is twelve away.

> 50 B: "|x − 14|: 4, 2, 0, 4, 12 → Sum = 22"

N051 · Add those five gaps: four plus two plus zero plus four plus twelve equals twenty-two. Divide twenty-two by five — mean deviation from the median is four point four lakh rupees, strictly smaller than four point eight from the mean.

> 51 C: "MD from Median = 22 ÷ 5 = ₹4.4L < ₹4.8L (always minimum from Median!)"

N052 · Remember both rules together: mean deviation is always least when measured from the median, and to find its coefficient, drop the minus signs for mean deviation and divide by the average you started from — here four point four divided by median fourteen gives zero point three one four three.

> 52 C: "Drop the minus signs for Mean Deviation, and divide by the average you started from"

N053 · Now your turn with four clean numbers by ear: daily cheque-clearing counts at Lucknow's counter over four days are twelve, sixteen, twenty, and thirty-two. Find the mean deviation from the mean and its coefficient.

> 53 B: "4 Daily Clearing Counts: 12, 16, 20, 32 → Find MD from Mean & Coeff. of MD" · H: 10 s

N054 · First find the mean: twelve plus sixteen plus twenty plus thirty-two equals eighty, divided by four gives twenty.

> 54 B: "Mean = 80 ÷ 4 = 20"

N055 · Now take the positive gaps from twenty: eight, four, zero, and twelve. Add them up — twenty-four. Divide twenty-four by four to get a mean deviation of six, and divide six by the mean twenty to get a coefficient of zero point three zero.

> 55 C: "Calc: |x − 20| = 8, 4, 0, 12 → Sum = 24 ÷ 4 = 6 (MD) · 6 ÷ 20 = 0.30"

N056 · Balance check on your answer: twelve and sixteen sit twelve units below twenty, while thirty-two sits twelve units above twenty; twelve plus twelve equals twenty-four, divided by four is six — exact match.

> 56 N: "Balance check: 12 below + 12 above = 24 ÷ 4 = 6"

N057 · What if the exam hands you a small grouped frequency table and asks for mean deviation or its coefficient? A four-row Lucknow table of twenty accounts now stands on the board: ten to twenty has four accounts, twenty to thirty has six, thirty to forty has six, and forty to fifty has four.

> 57 B: "Grouped Table (N=20): 10–20: 4 (m=15) | 20–30: 6 (m=25) | 30–40: 6 (m=35) | 40–50: 4 (m=45)"

N058 · The class midpoints are fifteen, twenty-five, thirty-five, and forty-five. Because the frequencies are perfectly symmetric around thirty, the grouped arithmetic mean is thirty lakh rupees.

> 58 B: "Σfm = 60 + 150 + 210 + 180 = 600 → Mean = 600 ÷ 20 = 30"

N059 · Multiply each class frequency by its midpoint's positive gap from thirty: four times fifteen equals sixty, six times five equals thirty, six times five equals thirty, and four times fifteen equals sixty — total one hundred eighty.

> 59 B: "f|m − 30|: 4×15=60 · 6×5=30 · 6×5=30 · 4×15=60 → Σf|m − 30| = 180"

N060 · On the calculator: one hundred eighty, divide by total count twenty, equals nine lakh rupees for grouped mean deviation; then nine divided by mean thirty equals zero point three zero for the coefficient of mean deviation.

> 60 C: "Calc: 180 ÷ 20 = ₹9L (Grouped MD) · 9 ÷ 30 = 0.30 (Coeff. of MD)"

N061 · Mean deviation uses every single item, which beats both range and quartile deviation — yet dropping minus signs artificially creates a mathematical roadblock: mean deviation cannot be combined algebraically across two branches, and it fails on open-ended tables.

> 61 G: Bridge cue — "Dropping signs blocks algebra → Next class: square the deviations (Standard Deviation)"

N062 · That exact flaw is why our very next class stops dropping minus signs and squares every deviation instead — giving us variance and standard deviation.

> 62 N: "Preview A07: Squaring deviations unlocks Variance & Standard Deviation"

## Case Study

N063 · Now step out of Lucknow into a five-question branch case at Sabarmati Bank's Surat branch, where Branch Manager Hemant, Credit Officer Priyanka, and Operations Officer Nilesh are auditing turnaround consistency across two lending desks.

> 63 S: Sabarmati Bank, Surat branch — Hemant, Priyanka, and Nilesh reviewing two desk reports

N064 · The Surat summary stands on the board: the retail desk clears loans in five to forty-five days because of one court-stuck file, with first quartile ten days and third quartile eighteen days; the micro, small, and medium enterprises desk runs eight to thirty-two days, with first quartile twelve days and third quartile twenty-six days.

> 64 B: "Surat Retail: S=5, L=45, Q1=10, Q3=18 · Surat MSME: S=8, L=32, Q1=12, Q3=26 (days)"

N065 · Question one for Priyanka: using strictly the absolute range, compute the range for both desks and state which desk appears more widely scattered.

> 65 B: "Q1: Compare Range of Retail (5–45) vs MSME (8–32)" · H: 7 s

N066 · Retail range is forty-five minus five, which is forty days, while the small-enterprise range is thirty-two minus eight, which is twenty-four days — so by range alone, the retail desk looks far more scattered. The near miss is picking the small-enterprise desk by glancing only at its higher starting figure of eight instead of subtracting largest minus smallest.

> 66 C: "Q1 Ans: Retail Range = 40 days vs MSME = 24 days → Retail looks wider"

N067 · Question two: now ignore the extreme ends and calculate the quartile deviation of Surat's retail desk, where first quartile is ten days and third quartile is eighteen days.

> 67 B: "Q2: Retail Q1 = 10, Q3 = 18 → Find Quartile Deviation" · H: 7 s

N068 · Eighteen minus ten equals eight days, divided by two gives a quartile deviation of four days. Do not mix it up with eight days — eight is the interquartile range, which forgets the mandatory division by two.

> 68 C: "Q2 Ans: QD = (18 − 10) ÷ 2 = 4 days (not 8 = IQR)"

N069 · Question three: on the Surat figures standing on the board, compute the coefficient of quartile deviation for both desks — retail has quartiles ten and eighteen, while small enterprises have quartiles twelve and twenty-six — and state which desk is actually more consistent for typical borrowers.

> 69 B: "Q3: Retail (Q1=10, Q3=18) vs MSME (Q1=12, Q3=26) → Coeff. of QD & More Consistent Desk" · H: 15 s

N070 · For retail, eight divided by twenty-eight equals zero point two eight five seven. For small enterprises, fourteen divided by thirty-eight equals zero point three six eight four. Because zero point two eight five seven is smaller, the retail desk is actually far more consistent once that single court-stuck outlier is set aside. Many pick the small-enterprise desk after being fooled by retail's wide forty-day range.

> 70 C: "Q3 Ans: Retail 8 ÷ 28 = 0.2857 < MSME 14 ÷ 38 = 0.3684 → Retail is more consistent"

N071 · Question four: Nilesh checks four small gold-loan processing times in hours — four, six, eight, and fourteen — whose median is seven hours. Compute the mean deviation from the median in hours.

> 71 B: "Q4: 4, 6, 8, 14 (Median = 7) → Find MD from Median" · H: 10 s

N072 · Take the positive gaps from seven: three, one, one, and seven. Add them — three plus one plus one plus seven equals twelve; divide twelve by four to get a mean deviation of three hours. Watch out for dividing by the median seven instead of the count four, which would give the wrong step too early, or forgetting to drop the minus signs on four and six, which would drag the total down to four.

> 72 C: "Q4 Ans: |x − 7| = 3, 1, 1, 7 → Sum = 12 ÷ 4 = 3 hours"

N073 · Question five: Hemant now wants to compare the spread of Surat's deposit book in lakh rupees against the spread of its loan turnaround times in days. Must he use an absolute measure or a relative measure of dispersion?

> 73 B: "Q5: Compare spread of ₹ lakh deposits vs days turnaround → Absolute or Relative?" · H: 5 s

N074 · A relative measure of dispersion, because dividing out the scale leaves a pure unit-free ratio that allows fair comparison across rupees and days. Avoid picking an absolute measure, which stays locked in rupees or days and cannot be compared across different units.

> 74 C: "Q5 Ans: Relative measure (pure unit-free ratio)"

## Quick Six-Question Exam Round

N075 · Let us finish with six fast past-exam style checks on points neither our chapters nor Surat's case tested yet.

> 75 M: "Quick Six-Question Exam Round"

N076 · Question one: among range, quartile deviation, and mean deviation, which measure of dispersion is most severely affected by extreme values?

> 76 B: "Q1: Which measure is most affected by extreme values?" · H: 5 s

N077 · The range, because it relies exclusively on the single highest and single lowest values in the entire series.

> 77 C: "Ans 1: Range (uses only L and S)"

N078 · Question two: in statistics, what is the exact name of the formula third quartile minus first quartile, without dividing by two?

> 78 B: "Q2: What is (Q3 − Q1) called?" · H: 5 s

N079 · The interquartile range, also called the quartile range — remember, quartile deviation is half of it.

> 79 C: "Ans 2: Interquartile Range (IQR)"

N080 · Question three: mean deviation achieves its smallest possible value when deviations are measured from which average — the arithmetic mean, the median, or the mode?

> 80 B: "Q3: Mean Deviation is minimum when taken from which average?" · H: 5 s

N081 · The median — mean deviation about the median is always the minimum.

> 81 C: "Ans 3: Median (Σ|x − Median| is least)"

N082 · Question four: a branch deposit table ends with an open-ended bracket reading above fifty lakh. Among range, quartile deviation, and mean deviation, which single measure can still be calculated?

> 82 B: "Q4: Open-ended class ('Above ₹50L') → Range, QD, or MD?" · H: 5 s

N083 · Quartile deviation, because it needs only the twenty-fifth and seventy-fifth percentile classes and never touches the open ends.

> 83 C: "Ans 4: Quartile Deviation (only one usable on open-ended tables)"

N084 · Question five: a closed continuous branch table runs from the lowest bracket ten to twenty up to the highest bracket seventy to eighty. Find its approximate range and coefficient of range.

> 84 B: "Q5: Closed classes 10–20 up to 70–80 → Range & Coeff. of Range" · H: 10 s

N085 · Upper limit eighty minus lower limit ten gives a range of seventy; eighty plus ten equals ninety, and seventy divided by ninety gives a coefficient of range of zero point seven eight.

> 85 C: "Ans 5: Range = 80 − 10 = 70 · Coeff = 70 ÷ 90 = 0.7778 (0.78)"

N086 · Question six: why is mean deviation considered unsuitable for advanced algebraic treatment such as combining two branches' dispersion?

> 86 B: "Q6: Main mathematical limitation of Mean Deviation?" · H: 5 s

N087 · Because it artificially ignores plus and minus signs by taking absolute values, which prevents clean algebraic manipulation.

> 87 C: "Ans 6: Ignores algebraic signs (absolute values block further algebra)"

## Close

N088 · Before we close Lucknow's spread ledger, pause and name the four dispersion tools we practiced today.

> 88 M: Four-item closing recall prompt · H: 8 s

N089 · They are the range, the interquartile range and quartile deviation, the mean deviation — from both mean and median — and their unit-free relative coefficients.

> 89 C: "1. Range · 2. IQR & Quartile Deviation · 3. Mean Deviation · 4. Relative Coefficients"

N090 · One quick homework thought for your notebook before next class: if a branch loan-turnaround table has an open-ended top class reading above sixty days, explain in one sentence why you can still compute quartile deviation even though you cannot compute range.

> 90 N: "Homework: Open-ended 'Above 60 days' → Why QD works when Range fails"

N091 · Next time, we stop ignoring minus signs and square every deviation instead, stepping into the single measure of spread every CAIIB paper tests most: variance, standard deviation, and coefficient of variation. Keep that difference-over-sum habit warm, and I will meet you when we square the deviations.

> 91 S: Alka closes the two-branch spread memo; next class preview on Standard Deviation
