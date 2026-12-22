# A05 · "When One Giant Loan Spoils the Average: Median, Quartiles, and Mode" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1.md §A05

- Plan: gemini_ABM_PLAN_A_r1.md §A05 + A_status.md (wins over plan: teach missing frequency from the mode asked June 2026 with teacher + learner sum, and missing frequency from the median as practice; explicitly state in one line that Mode = 3 Median − 2 Mean is an estimate for moderately skewed distributions, not a law) + bank.csv A3.5–A3.6 (and mis-tagged A1.3, A1.5, A2.1–A2.4, A3.1–A3.4 rows). Course order: A01 → A02 → A03 → A04 → A05 → A06.

- Syllabus: A3.5 (Median and Quartiles — raw median for odd and even N after sorting ascending, resistance to outliers, three quartiles Q1, Q2 = Median, Q3 dividing ordered data into four equal parts, grouped continuous median using N/2 and preceding cumulative frequency cf, true lower boundary L for inclusive classes, grouped Q1 and Q3, missing frequency from median), A3.6 (Mode — raw mode, bimodal and multimodal trap without averaging tied modes, qualitative suitability, open-ended class suitability, grouped mode L + [(f1 − f0) / (2f1 − f0 − f2)] × h with equal exclusive classes, missing frequency from mode, empirical relation Mode = 3 Median − 2 Mean as an estimate for moderately skewed distributions).

- Facts & Proof: from_gemini_ABM_SCRIPT_A05_r1_part2.md, rows cited as [F1]–[F9]. Sums: all 14 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Median, Quartiles & Mode (OpenStax Statistics §2.3 & Introductory Statistics 2e §2.5 · NCERT Statistics for Economics Ch. 5, Reprint 2026–27 · IGNOU eGyanKosh Unit 8) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing from A01–A04. Dheeraj (Credit Officer) closes out last class's gold exchange-traded fund note in two lines, and Alka (Branch Manager) brings a real branch headache: eleven home-loan sanctions mostly between eighteen and twenty-eight lakh rupees, plus one four-crore bungalow loan that drags the arithmetic mean up to fifty-six lakh. Regional Credit Head Kalpana asks for positional averages on Lucknow's eighty-loan book, Farooq (Operations Officer) checks the peak ticket size, and a rain smudge on Kalpana's printout triggers the missing-frequency sums. Case study uses fresh faces at Chambal Bank's Kota branch: Sangeeta (Branch Manager), Pankaj (Credit Officer), and Manish (Operations Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Sorting before taking raw median and averaging the middle two when N is even (N013–N019); (b) Three quartiles divide ordered data into four equal parts, not four quartiles (N022–N025); (c) Bimodal raw series — never average tied highest frequencies (N028–N030); (d) Grouped median uses N/2 (not (N+1)/2), cf is strictly the cumulative frequency of the preceding class, and inclusive intervals must convert to true lower boundary L before applying the formula (N038–N049); (e) Empirical relation Mode = 3 Median − 2 Mean is an estimate for moderately skewed data, not an exact law, and never 2 Median − 3 Mean (N081–N087).

- Memory hooks (4, all original to this lesson): (1) "Sort first, cut the centre, ignore the giant at the gate" (N020); (2) "Three cuts make four slices" (N025); (3) "Preceding cumulative frequency sits one rung below the median class" (N042); (4) "Three Median minus two Mean — an estimate, never a law" (N085).

- Holds: single-item checks 5 s; two-part or mental checks 7 s; basic-calculator sums 10 s; board-table sums 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (ETF expanded on first use as exchange-traded fund). Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: range, quartile deviation, mean deviation, standard deviation, and coefficient of variation (taught next in A06 and A07).

- Length: ~3,990 spoken words, 118 lines, ~30 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A05_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Lucknow 5-Row Loan Table (80 Loans) · Sorted Loan Ladder with Three Quartile Cuts · Peak Mountain (f0, f1, f2) · Empirical Estimate Line · Kota Inclusive Overdraft Table (60 Accounts).

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Dheeraj closes his notebook on last class's gold exchange-traded fund note: twelve thousand rupees at sixty rupees bought two hundred units, and twelve thousand at one hundred twenty bought one hundred units, so twenty-four thousand divided by three hundred units came to eighty rupees a unit, the harmonic mean, not ninety.

> 1 S: Lucknow credit desk; Dheeraj closes gold ETF notebook · N: "₹24,000 ÷ 300 units = ₹80 (HM)"

N002 · Step back into Lucknow with me — take a steady breath, and let us see what happens when one giant loan breaks the arithmetic mean.

> 2 C: "CAIIB Advanced Bank Management · Module A · Median, Quartiles & Mode (OpenStax · NCERT 2026–27 · IGNOU Unit 8) · May / June 2027"

N003 · Alka walks out of her cabin holding a one-page sanction sheet from this week: eleven home loans, ten of them sitting quietly between eighteen lakh and twenty-eight lakh rupees, and one four-crore bungalow loan right at the bottom.

> 3 S: Alka places sanction sheet on Dheeraj's desk · N: "10 loans: ₹18L–₹28L · 1 loan: ₹4 crore"

N004 · When Farooq ran the plain arithmetic mean across all eleven accounts, the sheet printed fifty-six lakh rupees — more than double what ten out of eleven borrowers actually took.

> 4 B: Highlight "Mean = ₹56L" beside the ten typical ₹18L–₹28L loans

N005 · Remember that single corporate trust account in our very first class that pulled the branch savings average sky-high? The exact same distortion has struck Alka's home-loan desk today.

> 5 G: Link arrow from ₹4 crore bungalow loan to the inflated ₹56L mean

N006 · By the end of this class, you will be able to find the typical value of any raw or grouped banking table using the median, the quartiles, and the mode — even when a smudge wipes out one frequency — and estimate a missing average from the other two.

> 6 M: Lesson compass — "Median · Quartiles · Mode · Missing Frequency · Empirical Estimate"

## Raw Median, Quartiles, and Raw Mode

N007 · Alka asks Dheeraj a plain question: if the arithmetic mean is fooled by one giant bungalow loan, how do we quote the typical loan of a regular Lucknow borrower without throwing that file away?

> 7 S: Alka and Dheeraj looking at five unsorted loan files

N008 · Dheeraj picks up five fresh small-business files from the tray and reads their amounts in lakh rupees just as they landed: eighteen, forty-two, twenty-one, twenty-five, and nineteen.

> 8 B: Raw unsorted list — "18, 42, 21, 25, 19 (₹ lakh)"

N009 · Before touching any formula, Dheeraj lines the five files up from smallest to largest: eighteen, nineteen, twenty-one, twenty-five, forty-two.

> 9 B: Sorted ascending — "18, 19, [21], 25, 42"

N010 · The value sitting dead in the middle — the third file out of five — is twenty-one lakh rupees, and that middle value of an ordered list is called the median.

> 10 C: "Median (odd N): sort ascending → pick (N + 1) ÷ 2 th item"

N011 · Notice why the four-crore bungalow loan cannot spoil the median: even if forty-two lakh became four hundred lakh, the middle file in the sorted line would still be twenty-one lakh.

> 11 G: Replace 42 with 400 at the far end; middle value 21 stays untouched

N012 · That is why the median is called a positional average — it depends on where an item stands in the sorted line, not on how extreme the top or bottom figure gets.

> 12 N: "Positional average → immune to extreme outliers"

N013 · Now Farooq walks in with a sixth small-business file for thirty lakh rupees, so Dheeraj has an even count of six files.

> 13 S: Farooq drops a ₹30L file onto the sorted row

N014 · Dheeraj sorts all six from smallest to largest: eighteen, nineteen, twenty-one, twenty-five, thirty, forty-two.

> 14 B: Sorted even list — "18, 19, [21, 25], 30, 42"

N015 · With six items, there is no single middle file — instead, the third and fourth items, twenty-one and twenty-five, share the centre.

> 15 G: Bracket around the 3rd (21) and 4th (25) values

N016 · Whenever the count is even, add the two middle values after sorting and divide by two: twenty-one plus twenty-five equals forty-six, divided by two gives twenty-three lakh rupees.

> 16 C: "Median (even N): sort ascending → average of (N/2)th and (N/2 + 1)th items · (21 + 25) ÷ 2 = 23"

N017 · On your basic calculator, type twenty-one, plus, twenty-five, equals, divide by two, equals — twenty-three.

> 17 N: "Calc: 21 + 25 = ÷ 2 = 23"

N018 · Never pick the middle number before sorting: exams frequently print six or ten figures in jumbled order just to catch anyone who skips the sort step.

> 18 C: "Rule 1: Always sort smallest to largest before finding the median"

N019 · Let us check that right now with four unsorted loan amounts in lakh rupees: thirty-two, fourteen, twenty-six, and twenty. What is the median?

> 19 B: "Unsorted: 32, 14, 26, 20 → Find Median" · H: 7 s

N020 · Sort them first — fourteen, twenty, twenty-six, thirty-two; average the two middle figures twenty and twenty-six to get twenty-three lakh rupees. Keep this line in mind: sort first, cut the centre, ignore the giant at the gate.

> 20 B: "Sorted: 14, [20, 26], 32 → (20 + 26) ÷ 2 = 23" · C: "Sort first, cut the centre, ignore the giant at the gate"

N021 · Alka now asks Dheeraj: the median splits our sorted loans into two equal halves, fifty percent below and fifty percent above — what if Regional Office wants the book split into four equal quarters?

> 21 S: Alka drawing a horizontal line across a notepad

N022 · That brings us to quartiles, which simply means quarter-cutters: points that divide an ordered set of observations into four equal parts, each holding twenty-five percent of the data.

> 22 M: Sorted Loan Ladder divided into 4 equal 25% segments

N023 · Picture slicing a loaf of bread into four equal pieces: you do not make four cuts — you make three cuts.

> 23 G: Three vertical cut flags on the ladder — Q1 (25%), Q2 (50%), Q3 (75%)

N024 · In the exact same way, there are three quartiles: the first quartile marks the twenty-fifth percentile, the second quartile marks the fiftieth percentile and is always equal to the median, and the third quartile marks the seventy-fifth percentile.

> 24 C: "3 Quartiles → 4 Equal Parts · Q1 = 25th %ile · Q2 = Median (50th %ile) · Q3 = 75th %ile"

N025 · This has come up in past exams: three cuts make four slices — three quartiles divide a dataset into four equal parts, never four quartiles.

> 25 N: "Three cuts make four slices → 3 quartiles"

N026 · Farooq then asks a third practical question from the counter: forget the middle for a moment — which single loan amount or product did customers ask for most often this week?

> 26 S: Farooq holding counter tally sheet

N027 · The value that occurs most frequently in a dataset is called the mode, and unlike the mean or median, the mode also works cleanly on non-numerical categories — such as finding the most popular loan scheme among housing, gold, vehicle, and education loans.

> 27 C: "Mode = most frequent value · Works on numbers AND qualitative categories"

N028 · Now watch one sharp trap with raw mode: suppose six teller counts show fifteen lakh twice and twenty lakh twice, while every other amount appears only once.

> 28 B: "10, 15, 15, 20, 20, 25 → 15 (2 times) & 20 (2 times)"

N029 · Because fifteen and twenty tie for the highest frequency, the series has two modes — both fifteen and twenty — and a dataset with two modes is called bimodal.

> 29 C: "Tied highest frequency → Bimodal (both 15 and 20) · NEVER average them!"

N030 · Never average tied modes into seventeen point five: the mode must be an actual peak value that repeats, never a made-up midpoint between two peaks.

> 30 G: Cross out "17.5" in red; highlight "15 and 20"

## Grouped Median and Grouped Quartiles

N031 · Next morning, Regional Credit Head Kalpana sends over the full quarter's sheet for Lucknow: eighty personal loans grouped into five equal exclusive brackets in lakh rupees, and that five-row table now stands on the board.

> 31 S: Kalpana's 5-row Lucknow table opens on the board · B: "0–10: 5 | 10–20: 13 | 20–30: 27 | 30–40: 20 | 40–50: 15 (N = 80)"

N032 · Let us read the five brackets and their loan counts together: zero to ten has five loans, ten to twenty has thirteen, twenty to thirty has twenty-seven, thirty to forty has twenty, and forty to fifty has fifteen — eighty loans in total.

> 32 B: Add Less-Than CF column — "5, 18, 45, 65, 80"

N033 · Just as Dheeraj learned when unpacking cumulative tables earlier in the course, the very first step for a grouped median is to build the less-than cumulative frequency column by adding down the rows: five, eighteen, forty-five, sixty-five, and eighty.

> 33 G: Running addition arrows — 5 → +13 = 18 → +27 = 45 → +20 = 65 → +15 = 80

N034 · Now locate the median class. For a continuous grouped series, take total count divided by two — not total plus one divided by two. Here eighty divided by two is forty.

> 34 C: "Continuous grouped series: locate N ÷ 2 (NOT (N+1)÷2) · 80 ÷ 2 = 40"

N035 · Follow the cumulative column for the first running total that reaches or crosses forty: five is too small, eighteen is too small, and forty-five is the first row to cross forty, so twenty to thirty lakh is our median class.

> 35 G: Highlight row "20–30 | f = 27 | CF = 45" as Median Class

N036 · Now write the grouped median formula: lower boundary of the median class, plus the fraction total divided by two minus preceding cumulative frequency, divided by the median class frequency, the whole fraction multiplied by the class width.

> 36 C: "Median = L + [(N/2 − cf) ÷ f] × h"

N037 · Every symbol has one exact job on our Lucknow table: lower boundary is twenty, total divided by two is forty, median class frequency is twenty-seven, and class width is ten.

> 37 B: Label L = 20, N/2 = 40, f = 27, h = 10

N038 · Now pause on the single place where bank officers lose marks: what is the preceding cumulative frequency?

> 38 G: Arrow pointing ONE ROW ABOVE the median class to CF = 18

N039 · It is eighteen — the cumulative frequency of the class just before the median class, never forty-five.

> 39 B: Circle "cf = 18 (row 10–20)" and cross out "45"

N040 · If you accidentally put forty-five, forty minus forty-five turns negative and drags your median backward out of the median class — a built-in alarm bell that you picked the wrong row.

> 40 N: "Alarm bell: (N/2 − cf) must NEVER be negative"

N041 · Let us punch the clean numbers on a basic calculator: forty minus eighteen equals twenty-two; divide by twenty-seven equals zero point eight one four eight; multiply by ten equals eight point one four eight; plus twenty equals twenty-eight point one five lakh rupees.

> 41 C: "Calc: 40 − 18 = ÷ 27 = × 10 = + 20 = 28.1481 → ₹28.15L"

N042 · Let us double-check from the top of the twenty to thirty bracket: forty-five minus forty leaves five loans above the median inside that bracket, so five divided by twenty-seven times ten is one point eight five, and thirty minus one point eight five is twenty-eight point one five — an exact match. Remember: preceding cumulative frequency sits one rung below the median class.

> 42 B: Top-down check "30 − (5 ÷ 27) × 10 = 28.15" · C: "Preceding cumulative frequency sits one rung below the median class"

N043 · One quick boundary warning before we move to quartiles: Lucknow's brackets — zero to ten, ten to twenty, twenty to thirty — are exclusive, so twenty is already the true lower boundary.

> 43 N: "Exclusive (10–20, 20–30): L = 20 directly"

N044 · If an exam gives inclusive brackets with a gap — say eleven to twenty, then twenty-one to thirty — remember our boundary rule from the start of the course: subtract zero point five from twenty-one to get twenty point five as the true lower boundary, and keep the true width as ten, before you plug anything into the median or mode formula.

> 44 C: "Inclusive (11–20, 21–30) → True boundaries 10.5–20.5, 20.5–30.5 → L = 20.5, h = 10"

N045 · Now Dheeraj finds the first quartile on the exact same eighty-loan Lucknow table: simply replace total divided by two with total divided by four.

> 45 C: "Q1 = L + [(N/4 − cf) ÷ f] × h · N/4 = 80 ÷ 4 = 20"

N046 · Eighty divided by four is twenty. The first cumulative frequency reaching twenty is still forty-five in the twenty to thirty bracket, so lower boundary is twenty, preceding cumulative frequency is eighteen, frequency is twenty-seven, and width is ten.

> 46 B: Highlight "20–30" again · L = 20, N/4 = 20, cf = 18, f = 27, h = 10

N047 · On the basic calculator: twenty minus eighteen equals two; divide by twenty-seven equals zero point zero seven four one; multiply by ten equals zero point seven four; plus twenty equals twenty point seven four lakh rupees.

> 47 N: "Calc: 20 − 18 = ÷ 27 = × 10 = + 20 = 20.7407 → ₹20.74L"

N048 · For the third quartile, replace total divided by four with three times total divided by four — here three times eighty divided by four is sixty.

> 48 C: "Q3 = L + [(3N/4 − cf) ÷ f] × h · 3N/4 = 60"

N049 · Now your turn on the eighty-loan Lucknow table standing on the board: find the third quartile in lakh rupees.

> 49 B: Lucknow 5-row table visible — "0–10:5 (5) | 10–20:13 (18) | 20–30:27 (45) | 30–40:20 (65) | 40–50:15 (80) · Find Q3 (3N/4 = 60)" · H: 15 s

N050 · The first cumulative frequency crossing sixty is sixty-five, which puts us in the thirty to forty bracket: lower boundary thirty, preceding cumulative frequency forty-five, frequency twenty, width ten.

> 50 G: Highlight row "30–40 | f = 20 | CF = 65" and preceding "cf = 45"

N051 · On the calculator: sixty minus forty-five equals fifteen; divide by twenty equals zero point seven five; multiply by ten equals seven point five; plus thirty equals thirty-seven point five zero lakh rupees.

> 51 C: "Calc: 60 − 45 = ÷ 20 = × 10 = + 30 = ₹37.50L"

N052 · Double-check from the top of thirty to forty: sixty-five minus sixty leaves five loans, five divided by twenty times ten is two point five, and forty minus two point five is thirty-seven point five zero — spot on.

> 52 N: "Top-down check: 40 − (5 ÷ 20) × 10 = 37.50"

## Grouped Mode and Missing Frequencies

N053 · Farooq now leans over the same eighty-loan Lucknow table and asks: twenty-eight point one five lakh is our middle loan, but where is the single biggest crowd of borrowers sitting?

> 53 S: Farooq pointing at the tallest bar in the 80-loan histogram

N054 · To find the grouped mode, first spot the modal class — the class interval with the largest frequency. On Lucknow's table, twenty to thirty lakh has twenty-seven loans, clearly the largest count.

> 54 M: Peak Mountain diagram — tallest peak f1 = 27 (20–30), flanked by f0 = 13 (10–20) and f2 = 20 (30–40)

N055 · Picture that largest group as a mountain peak with two neighbours: the peak frequency itself is f-one, the neighbour just before it is f-zero, and the neighbour just after it is f-two.

> 55 G: Label bars f0 = 13, f1 = 27, f2 = 20

N056 · Notice how the neighbour after the peak is twenty while the neighbour before it is only thirteen — so the true mode gets pulled slightly toward the heavier upper neighbour above twenty-five lakh.

> 56 G: Pull arrow from midpoint 25 slightly right toward heavier f2 = 20 bar

N057 · The grouped mode formula captures that pull: lower boundary of the modal class, plus the fraction f-one minus f-zero, divided by two times f-one minus f-zero minus f-two, multiplied by the class width.

> 57 C: "Mode = L + [(f1 − f0) ÷ (2f1 − f0 − f2)] × h"

N058 · Two quiet textbook conditions belong right beside this formula: the class intervals must be of equal width and written in exclusive form — and just like the median, the mode ignores extreme outliers and can still be found even when the first or last bracket is open-ended.

> 58 N: "Grouped mode needs equal, exclusive classes · Unaffected by outliers or open-ended ends"

N059 · Let us work Lucknow's mode cleanly: lower boundary is twenty, f-one is twenty-seven, f-zero is thirteen, f-two is twenty, and width is ten.

> 59 B: "L = 20, f1 = 27, f0 = 13, f2 = 20, h = 10"

N060 · Find the numerator first: twenty-seven minus thirteen equals fourteen. Find the denominator next: two times twenty-seven is fifty-four, minus thirteen is forty-one, minus twenty is twenty-one.

> 60 B: "Numerator = 27 − 13 = 14 · Denominator = 54 − 13 − 20 = 21"

N061 · On the basic calculator: fourteen, divide by twenty-one, equals zero point six six six seven; multiply by ten equals six point six six seven; plus twenty equals twenty-six point six seven lakh rupees.

> 61 C: "Calc: 14 ÷ 21 = × 10 = + 20 = 26.6667 → ₹26.67L"

N062 · Double-check using the two step-downs from the peak: step-down to the preceding class is twenty-seven minus thirteen equals fourteen, and step-down to the next class is twenty-seven minus twenty equals seven; fourteen divided by fourteen plus seven is fourteen over twenty-one, times ten plus twenty gives twenty-six point six seven lakh — exact match.

> 62 N: "Delta check: Δ1 = 14, Δ2 = 7 → 20 + (14 ÷ 21) × 10 = 26.67"

N063 · Now comes a twist that has come up in past exams — in fact, officers faced it directly in June twenty twenty-six: rain smudges one frequency off Kalpana's printout, while the printed mode at the bottom is still readable.

> 63 S: Rain-smudged branch printout on Alka's desk with "Mode = 116" still clear at the bottom

N064 · The smudged figures now stand on the board: the printed mode is one hundred sixteen, the modal class is one hundred ten to one hundred twenty with width ten, the frequency just before is twelve, and the frequency just after is sixteen — find the missing modal frequency f-one.

> 64 B: "Printed Mode = 116 · Modal class 110–120 (L = 110, h = 10) · f0 = 12 · f2 = 16 · Find f1"

N065 · Always peel off the lower boundary and the width first so the algebra stays tiny: one hundred sixteen minus one hundred ten equals six, and six divided by ten equals zero point six.

> 65 B: "Step 1: (116 − 110) ÷ 10 = 6 ÷ 10 = 0.6"

N066 · That means our whole fraction equals zero point six: f-one minus twelve, divided by two f-one minus twelve minus sixteen — which is two f-one minus twenty-eight — equals zero point six.

> 66 B: "(f1 − 12) ÷ (2f1 − 28) = 0.6"

N067 · Cross-multiply cleanly: f-one minus twelve equals zero point six times two f-one, which is one point two f-one, minus zero point six times twenty-eight, which is sixteen point eight.

> 67 B: "f1 − 12 = 1.2 f1 − 16.8"

N068 · Bring the f-one terms together and the plain numbers together: sixteen point eight minus twelve equals four point eight, and one point two minus one equals zero point two f-one.

> 68 B: "16.8 − 12 = 1.2 f1 − f1 → 4.8 = 0.2 f1"

N069 · On the basic calculator: four point eight, divide by zero point two, equals twenty-four. Let us plug twenty-four back in as our second check: numerator twenty-four minus twelve is twelve; denominator forty-eight minus twenty-eight is twenty; twelve divided by twenty is zero point six, times ten is six, plus one hundred ten equals one hundred sixteen — exact match.

> 69 C: "Calc: 4.8 ÷ 0.2 = 24 · Verify: 110 + (12 ÷ 20) × 10 = 116"

N070 · Now you try the partner version — where the succeeding frequency f-two is the smudged number. The figures stand on the board: printed mode is twenty-four, modal class is twenty to thirty with width ten, modal frequency f-one is twenty, and preceding frequency f-zero is twelve. Find the missing succeeding frequency f-two.

> 70 B: "Mode = 24 · Class 20–30 (L = 20, h = 10) · f1 = 20 · f0 = 12 · Find f2" · H: 15 s

N071 · Peel off the boundary and width first: twenty-four minus twenty is four, divided by ten is zero point four.

> 71 B: "Step 1: (24 − 20) ÷ 10 = 0.4"

N072 · The numerator is twenty minus twelve, which is eight, and the denominator is two times twenty minus twelve minus f-two, which simplifies to twenty-eight minus f-two.

> 72 B: "8 ÷ (28 − f2) = 0.4"

N073 · Since eight divided by twenty-eight minus f-two equals zero point four, twenty-eight minus f-two equals eight divided by zero point four, which is twenty — so f-two equals twenty-eight minus twenty, giving eight.

> 73 C: "Calc: 8 ÷ 0.4 = 20 · 28 − 20 = 8 · Verify: 20 + (8 ÷ 20) × 10 = 24"

N074 · Plug eight back in to verify: forty minus twelve minus eight is twenty; eight divided by twenty is zero point four, times ten is four, plus twenty gives twenty-four — confirmed.

> 74 N: "Always plug the missing frequency back in to check the printed mode"

N075 · For complete practice, what if the rain smudge hits a median table instead of a mode table? Suppose Kalpana's gold-loan sheet has total count sixty, printed median twenty-six, median class twenty to thirty with width ten, and preceding cumulative frequency eighteen — find the missing median class frequency.

> 75 B: "N = 60 (N/2 = 30) · Median = 26 · Class 20–30 (L = 20, h = 10) · cf = 18 · Find f"

N076 · Use the exact same peel-off habit: twenty-six minus twenty is six; total divided by two is thirty, minus eighteen is twelve; twelve times width ten is one hundred twenty, divided by six gives a median class frequency of twenty.

> 76 C: "Calc: 30 − 18 = × 10 = ÷ 6 = 20 · Verify: 20 + (12 ÷ 20) × 10 = 26"

N077 · Plug twenty back in: twelve divided by twenty is zero point six, times ten is six, plus twenty equals twenty-six — verified straight away.

> 77 N: "Peel off L first, then solve for the missing piece"

N078 · Let us run one quick learner check on a smudged median table using four clean numbers: total count is eighty, printed median is thirty-five in the thirty to forty bracket of width ten, and the median class frequency is twenty-four. Find the missing preceding cumulative frequency.

> 78 B: "N = 80 (N/2 = 40) · Median = 35 · Class 30–40 (L = 30, h = 10) · f = 24 · Find cf" · H: 10 s

N079 · Thirty-five minus thirty is five; five divided by width ten is zero point five; zero point five times frequency twenty-four is twelve; so forty minus preceding cumulative frequency equals twelve, which gives twenty-eight. Plug twenty-eight back in: forty minus twenty-eight is twelve, divided by twenty-four is zero point five, times ten is five, plus thirty equals thirty-five.

> 79 C: "Calc: 35 − 30 = ÷ 10 = × 24 = 12 · 40 − 12 = 28"

## The Empirical Relation

N080 · Just before lunch, Kalpana rings Alka about a sister branch whose deposit file is moderately lopsided — only the mean and the median are on her screen, and she wants a quick estimate of the mode without pulling the full frequency table.

> 80 S: Alka on phone with Kalpana; Mean and Median on her desk pad

N081 · Statisticians observed across moderately skewed distributions — distributions that lean gently to one side rather than being perfectly symmetric — that the gap between mean and mode is roughly three times the gap between mean and median.

> 81 M: Empirical Estimate Line — "Mean − Mode ≈ 3 (Mean − Median)"

N082 · Rearranging that one line gives the famous empirical relation: mode equals three times median minus two times mean.

> 82 C: "Mode ≈ 3 Median − 2 Mean"

N083 · Hear this warning plainly and keep it with you: mode equals three median minus two mean is only an estimate for a moderately skewed distribution, never an exact mathematical law.

> 83 G: Stamp "ESTIMATE, NOT A LAW" across the empirical formula

N084 · Recall our own eighty-loan Lucknow table: its arithmetic mean is twenty-eight point three eight lakh and its median is twenty-eight point one five lakh, so three median minus two mean gives twenty-seven point six nine lakh, while the true grouped mode we worked was twenty-six point six seven lakh — close, useful, and not identical.

> 84 B: "Lucknow check: Empirical = 27.69L vs Actual Mode = 26.67L (close estimate, not exact)"

N085 · Still, this has come up in past exams again and again — often without printing the formula — so hold the exact order: three median minus two mean, an estimate, never a law. Never swap the weights into two median minus three mean.

> 85 C: "Three Median minus two Mean — an estimate, never a law"

N086 · Often the exam gives you the mean and the mode and asks you to solve backwards for the median. Suppose a branch's mean is thirty and its mode is twenty-four: move minus two mean to the other side, so three median equals mode plus two mean — twenty-four plus sixty equals eighty-four, divided by three gives a median of twenty-eight.

> 86 B: "3 Median = Mode + 2 Mean = 24 + 60 = 84 → Median = 84 ÷ 3 = 28"

N087 · Quick sanity check on that answer: when mean is thirty and mode is twenty-four, the median always sits between them, closer to the mean than to the mode — and twenty-eight is two steps from thirty and four steps from twenty-four, exactly a one-to-two split.

> 87 G: Number line 24 ———(4)——— 28 —(2)— 30

N088 · Your turn with two clean numbers: in a moderately skewed series, the arithmetic mean is eighteen and the mode is twelve. Using the empirical relation, find the median.

> 88 B: "Mean = 18 · Mode = 12 → Find Median" · H: 10 s

N089 · Three median equals mode plus two mean: twelve plus thirty-six equals forty-eight, and forty-eight divided by three gives a median of sixteen. Check the split: sixteen sits two steps from eighteen and four steps from twelve — exact one-to-two ratio.

> 89 C: "Calc: 18 × 2 = + 12 = ÷ 3 = 16"

## Case Study

N090 · Let us leave Lucknow for a five-question branch case at Chambal Bank's Kota branch, where Branch Manager Sangeeta, Credit Officer Pankaj, and Operations Officer Manish are reviewing sixty small-business overdraft accounts before a zonal audit.

> 90 S: Chambal Bank, Kota branch — Sangeeta, Pankaj, and Manish around an audit table

N091 · Kota's five-row overdraft table stands on the board in inclusive lakh brackets: one to ten has four accounts, eleven to twenty has twelve, twenty-one to thirty has twenty, thirty-one to forty has eighteen, and forty-one to fifty has six — sixty accounts in total, with cumulative frequencies four, sixteen, thirty-six, fifty-four, and sixty.

> 91 B: "Kota Inclusive Table (N=60): 1–10: 4 (4) | 11–20: 12 (16) | 21–30: 20 (36) | 31–40: 18 (54) | 41–50: 6 (60)"

N092 · Question one for Pankaj: total divided by two is thirty, which lands in the twenty-one to thirty bracket — what exact lower boundary must Pankaj enter into the grouped median formula?

> 92 B: "Q1: Inclusive median class 21–30 → What exact L?" · H: 5 s

N093 · Twenty point five lakh. Because Kota's brackets are inclusive with a gap between twenty and twenty-one, Pankaj must subtract zero point five to reach the true lower boundary twenty point five. The near miss is twenty-one, which forgets the continuity adjustment and pushes every answer half a lakh too high.

> 93 C: "Q1 Ans: L = 20.5 (not 21 — inclusive gap adjustment)"

N094 · Question two: using Kota's sixty-account table on the board and that true lower boundary of twenty point five with width ten, calculate the grouped median overdraft limit in lakh rupees.

> 94 B: "Q2: Kota Table on board (L = 20.5, N/2 = 30, cf = 16, f = 20, h = 10) → Find Median" · H: 15 s

N095 · Thirty minus preceding cumulative frequency sixteen equals fourteen; fourteen divided by twenty equals zero point seven; multiply by width ten equals seven; plus twenty point five gives twenty-seven point five lakh rupees. Do not mix it up with twenty-eight point zero, which comes from plugging raw twenty-one instead of twenty point five, or with a negative number from using thirty-six as the preceding cumulative frequency.

> 95 C: "Q2 Ans: 20.5 + (14 ÷ 20) × 10 = ₹27.5L"

N096 · Question three: on the exact same Kota table standing on the board, the twenty-one to thirty bracket also holds the highest count of twenty accounts. Find the grouped mode in lakh rupees.

> 96 B: "Q3: Modal class 21–30 (L = 20.5, f1 = 20, f0 = 12, f2 = 18, h = 10) → Find Mode" · H: 15 s

N097 · Numerator twenty minus twelve equals eight; denominator two times twenty minus twelve minus eighteen equals ten; eight divided by ten times ten equals eight; plus twenty point five gives twenty-eight point five lakh rupees. Many pick twenty-nine point zero by forgetting the true lower boundary, or misread the denominator by adding twelve and eighteen instead of subtracting both from forty.

> 97 C: "Q3 Ans: 20.5 + (8 ÷ 10) × 10 = ₹28.5L"

N098 · Question four: Manish pulls a separate moderately skewed retail desk in Kota where the arithmetic mean is thirty-two lakh and the median is twenty-nine lakh. Estimate the mode using the empirical relation.

> 98 B: "Q4: Mean = 32L · Median = 29L → Estimate Mode" · H: 10 s

N099 · Mode equals three times twenty-nine minus two times thirty-two: eighty-seven minus sixty-four gives twenty-three lakh rupees. Watch out for thirty-eight lakh, which happens if you accidentally swap mean and median, or minus six lakh if you swap the weights into two median minus three mean.

> 99 C: "Q4 Ans: 3(29) − 2(32) = 87 − 64 = ₹23L"

N100 · Question five: Sangeeta's final branch report adds an open-ended top slab reading above fifty lakh, holding one giant two-crore factory overdraft. Between the arithmetic mean and the median, which single average can still be computed cleanly without guessing an upper limit?

> 100 B: "Q5: Open-ended top slab (> ₹50L) + ₹2 crore outlier → Mean or Median?" · H: 5 s

N101 · The median. Because the median depends only on the middle position and cumulative count, an open-ended top bracket or a two-crore outlier never blocks it. Avoid choosing the arithmetic mean, which requires a finite midpoint for every single bracket and gets pulled off course by the two-crore loan.

> 101 C: "Q5 Ans: Median (open-ended classes break Arithmetic Mean)"

## Quick Six-Question Exam Round

N102 · Now let us run six quick past-exam style questions on points neither our chapter checks nor Kota's case asked yet.

> 102 M: "Quick Six-Question Exam Round"

N103 · Question one: how many quartiles are needed to divide a sorted dataset into four equal parts?

> 103 B: "Q1: How many quartiles divide a dataset into 4 equal parts?" · H: 5 s

N104 · Three quartiles — first, second, and third — because three cuts create four equal quarters.

> 104 C: "Ans 1: Three (Q1, Q2, Q3)"

N105 · Question two: which quartile is always equal to the median?

> 105 B: "Q2: Which quartile equals the Median?" · H: 5 s

N106 · The second quartile, marking the fiftieth percentile right in the centre of the ordered data.

> 106 C: "Ans 2: Second quartile (Q2 · 50th percentile)"

N107 · Question three: over six days, a clearing desk logs daily cheque returns as nine, eleven, twelve, eleven, fifteen, and twelve. What is the mode of this series?

> 107 B: "Q3: 9, 11, 12, 11, 15, 12 → Find Mode" · H: 7 s

N108 · Both eleven and twelve — the series is bimodal because both appear twice, and you must never average them into eleven point five.

> 108 C: "Ans 3: 11 and 12 (Bimodal — never 11.5)"

N109 · Question four: a branch records which loan category each walk-in asks for — housing, gold, vehicle, or education. Which measure of central tendency can be computed on these unordered qualitative labels?

> 109 B: "Q4: Nominal categories (Housing, Gold, Vehicle, Education) → Which average?" · H: 5 s

N110 · The mode, because you can always count which category occurs most often even when labels cannot be averaged or ordered.

> 110 C: "Ans 4: Mode (only average for nominal qualitative data)"

N111 · Question five: five unsorted branch deposit balances in lakh rupees are forty-five, twelve, thirty, eighteen, and twenty-five. What is the median?

> 111 B: "Q5: Unsorted 45, 12, 30, 18, 25 → Find Median" · H: 7 s

N112 · Twenty-five lakh rupees: sort them first as twelve, eighteen, twenty-five, thirty, forty-five, and pick the third value — not thirty, which only sat in the middle before sorting.

> 112 C: "Ans 5: Sorted 12, 18, [25], 30, 45 → ₹25L"

N113 · Question six: in a moderately skewed distribution, the median is twenty and the mode is fourteen. Using the empirical relation, find the estimated arithmetic mean.

> 113 B: "Q6: Median = 20 · Mode = 14 → Find estimated Mean" · H: 10 s

N114 · Two mean equals three median minus mode: three times twenty is sixty, minus fourteen equals forty-six, divided by two gives an estimated mean of twenty-three.

> 114 C: "Ans 6: (3 × 20 − 14) ÷ 2 = 46 ÷ 2 = 23"

## Close

N115 · Before we pack up the Lucknow desk, pause for a moment and name the four positional and shortcut tools we built today.

> 115 M: Four-item closing recall prompt · H: 8 s

N116 · They are the raw and grouped median, the three quartiles, the raw and grouped mode — including solving a smudged missing frequency — and the empirical estimate linking mode, median, and mean.

> 116 C: "1. Median · 2. Three Quartiles · 3. Mode (+ Missing f) · 4. Empirical Estimate"

N117 · One quick homework sum for your own notebook before next class: in a moderately skewed branch deposit book, the arithmetic mean is forty-two thousand rupees and the median is thirty-nine thousand rupees — estimate the mode using the empirical relation.

> 117 N: "Homework: Mean = ₹42,000, Median = ₹39,000 → Estimate Mode"

N118 · Next time, two branches post the exact same average loan size, and yet one branch stays steady while the other swings wildly from month to month — so we turn to dispersion. Fold away Lucknow's loan ladder, and I will meet you back at the desk when we measure spread.

> 118 S: Alka folds the Lucknow sanction sheet; next class preview on spread
