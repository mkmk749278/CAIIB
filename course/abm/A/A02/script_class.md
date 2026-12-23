# A02 · "From a Drawer of Files to One Table: Collecting Data, Tabulation, and Frequency Distributions" · CLASS EDITION (r1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, every point fixed · before that: c2.1 locked first 23 Dec 2026 · blind listening r1 7/8.5, r2 9/9 and 9, every point fixed · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_B05.md + A_status.md + gemini_ABM_PLAN_A_r1.md §A02

- Plan: gemini_ABM_PLAN_A_r1.md §A02 + A_status.md (wins over plan: teach class width = (highest − lowest) ÷ number of classes with teacher + learner sum; one-way, two-way and many-way tables on a card) + bank.csv A1.5–A1.7 (and mis-tagged A1.1–A1.4 rows). Course order: A01 → A02 → A03.

- Syllabus: A1.5 (Collection of Data — primary vs secondary data, direct personal interview, indirect oral investigation, mailed/online questionnaire, telephone interview, observation, pilot survey), A1.6 (Classification and Tabulation — geographical/spatial, chronological/temporal, qualitative, quantitative; parts of a statistical table; one-way, two-way and many-way tables), A1.7 (Frequency Distribution — class width = (highest − lowest) ÷ number of classes, inclusive vs exclusive classes and "where does 50 go?", true class boundaries and 0.5 adjustment factor, class mark/midpoint, outliers, less-than and more-than cumulative frequency, relative frequency, frequency density, histogram, frequency polygon, less-than and more-than ogive curves and median intersection).

- Facts & Proof: from_gemini_ABM_SCRIPT_A02_r1_part2.md, rows cited as [F1]–[F12]. Sums: all 9 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Collecting Data, Tabulation & Frequency Distributions (NCERT Statistics for Economics Ch. 2–4, Reprint 2026–27 · OpenStax Introductory Statistics 2e §1.3 & Statistics §2.2) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), picking up directly from A01's drawer of loan files. Alka (Branch Manager) must turn forty-two disordered housing and small-business loan files into one clean table for Regional Credit Head Kalpana before Friday's credit review. Dheeraj (Credit Officer) sorts the files, builds the frequency table, unpacks Kalpana's less-than cumulative sheet, and prepares the charts; Farooq (Field Officer) collects fresh borrower data in the field. Case study near the end uses fresh faces at Tunga Bank's Tirupati branch: Gopalan (Branch Operations Manager), Radhika (Audit Officer), and Vinay (Deposit Desk Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Inclusive vs Exclusive class intervals ("where does exactly 50 go?" — in exclusive 40–50, 50–60, 50 moves to 50–60; 0–4, 5–9, 10–14 is strictly Inclusive with true width 5, never Exclusive) (N044–N053); (b) Less-than cumulative frequency table mistaken for individual class frequencies — must subtract previous row first (N060–N067); (c) Frequency Density (f ÷ class width, for unequal-width histograms) vs Relative Frequency (f ÷ total N, share out of 1) (N068–N079); (d) Ogive x-axis coordinates and intersection — less-than ogive uses upper boundaries (rising), more-than ogive uses lower boundaries (falling), intersection gives the Median (never the Mean), while midpoints belong to the Frequency Polygon (N085–N088).

- Memory hooks (4, all original to this lesson): (1) "Stub starts the row, Caption crowns the column" (N029); (2) "Exclusive kicks the upper limit up; Inclusive keeps both ends inside" (N049); (3) "Divide by total for share, divide by width for density" (N076); (4) "Less-than rises on upper walls, More-than falls on lower walls, and where they meet is the Median" (N088).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, MSME); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: arithmetic mean, median formula, mode formula, geometric and harmonic mean (taught next class, A03–A05).

- Length: ~4,850 spoken words, 120 lines, ~35 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A02_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Lucknow 6-Row Loan Table · Inclusive vs Exclusive Boundary Ruler · Unpeeling Less-Than CF into Unequal-Width Histogram · Rising & Falling Ogives Crossing at Median.

---

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Branch Manager Alka pulls open the steel drawer we spoke of last class, and forty-two loan files spill out in no order at all.

> 1 S: title card "From a Drawer of Files to One Table" · subtitle "CAIIB Advanced Bank Management · Module A · May / June 2027"

N002 · Remember the puzzle from our previous class: one big trust account pulled the branch's average balance way above what most customers actually held.

> 1 S: Lucknow branch desk, pile of 42 loan files beside one thick red corporate file

N003 · Today, Regional Credit Head Kalpana sends a short message: stop giving me one misleading average, and send me one clean table of your loans before Friday's review.

> 1 N: "Kalpana (Regional Credit Head): Send one clean branch loan table by Friday"

N004 · Good to have you back at the desk. Pull your basic calculator within reach, because today we turn one messy drawer of loan files into a single table any banker can read in ten seconds.

> 1 C: "Allowed exam calculator: + − × ÷ % √ · 12 digits · no brackets · no x²"

N005 · By the time we finish, you will choose the right way to gather and sort branch data, calculate class width, boundaries, class mark, relative frequency and frequency density on a basic calculator, and read frequency charts without getting tripped up by a less-than table.

> 1 C: "Goal: Raw drawer → Clean frequency table → Calculator sums → Histogram, Polygon & Ogive"

N006 · Alka calls Credit Officer Dheeraj and Farooq from operations to her table. Before Dheeraj can even draw a single line, they have to decide where the missing details on these borrowers should come from.

> 1 S: Alka, Dheeraj and Farooq around the Lucknow branch desk

## Chapter 1 · Collecting Data, Sorting the Drawer, and Parts of a Table

N007 · Almost all the small-business files in the drawer are missing the borrower's current monthly turnover. Alka asks Farooq to visit forty shopkeepers and small-workshop owners across Lucknow and record their fresh figures directly.

> 1 S: Farooq with a short clipboard form visiting a Lucknow workshop owner

N008 · Because Farooq is gathering these figures first-hand for this exact branch review, they are called primary data. Primary simply means collected fresh from the source for the first time.

> 1 N: "Primary Data = collected first-hand for the current purpose" [F1]

N009 · Meanwhile, Dheeraj needs district-wide small-business credit totals and local population numbers to compare Lucknow against the rest of the district. He does not knock on every door in the district; he downloads the published reports of the Reserve Bank of India and the Census of India.

> 1 S: Dheeraj at her desk downloading RBI and Census reports

N010 · Data already collected, checked, and tabulated by another agency are called secondary data. Secondary data save time and cost, but a banker must always check whether the older figures are reliable and actually fit today's question.

> 1 N: "Secondary Data = already collected & processed by another agency (e.g. RBI, Census) · saves time & cost · check suitability" [F1]

N011 · One sharp distinction to keep in your head: the very same report is primary data for the agency that collected it first, and secondary data for everyone who uses it afterwards.

> 1 C: "Same data: Primary to original collector → Secondary to every later user" [F1]

N012 · Now Farooq has forty borrowers to reach, and he pauses to choose how to collect that primary data. In statistics, five everyday modes show up on a banker's desk, and each trades cost against accuracy.

> 1 N: "Primary Data Collection: matching the mode to cost, reach & respondent"

N013 · First, Farooq sits face to face with a borrower in the shop. That is a direct personal interview. It gives the highest response rate, lets Farooq clear up any doubt on the spot, and lets him read the borrower's reactions, though it is slow and costs the most.

> 1 C: "1. Direct Personal Interview · Highest response, clarifies doubts · Costly & slow" [F2]

N014 · Second, suppose one borrower has travelled out of town or feels shy answering sensitive questions about overdue dues. Farooq speaks to a knowledgeable third party, such as the local trade association secretary or a witness. That is indirect oral investigation.

> 1 C: "2. Indirect Oral Investigation · Information via knowledgeable third party / witness" [F2]

N015 · Third, for borrowers in far-off villages, Farooq can send a short form by post or online and ask them to fill it in and send it back. That is a mailed questionnaire. It is the cheapest way to reach distant places and removes interviewer influence, yet response rates are often low, doubts go unanswered, and it cannot be used by people who cannot read the form.

> 1 C: "3. Mailed / Online Questionnaire · Cheapest, reaches remote areas, no interviewer bias · Low response, needs literacy" [F2]

N016 · Before any form is printed in bulk, Dheeraj suggests testing the questions on ten borrowers first to catch confusing wording. That small try-out is called a pilot survey, or pre-testing.

> 1 N: "Pilot Survey = small pre-test of the questionnaire before full rollout" [F2]

N017 · Fourth, Farooq can ring borrowers up for a telephone interview: cheaper and faster than visiting, and he can still clarify a question, though he cannot see expressions and misses anyone without a phone. Fifth, if Alka simply watches how many customers queue at the cash counter every hour without asking anyone a question, that is observation.

> 1 C: "4. Telephone Interview (fast, low cost, clarifies doubts) · 5. Observation (direct watching, no questions)" [F2]

N018 · By Wednesday afternoon, all forty-two loan files are complete. Now Dheeraj faces raw data — forty-two scattered numbers that tell Kalpana nothing at a glance. To bring order to raw data, we classify them into groups based on one clear criterion.

> 1 N: "Classification = grouping raw data into classes by one clear basis" [F3]

N019 · Dheeraj tests four ways to sort those forty-two files. Each way is one of the four classic bases of classification.

> 1 C: "Four Bases of Classification: Geographical · Chronological · Qualitative · Quantitative" [F4]

N020 · First, he sorts the files by tehsil — Lucknow city, Malihabad, Mohanlalganj, and Bakshi Ka Talab. Grouping by place, district, or state is geographical classification. Exams also call it spatial classification.

> 1 N: "1. Geographical (Spatial) = by place (taluk, district, state, country)" [F4]

N021 · Second, he sorts the files by the year each loan was sanctioned — from two thousand twenty-two to twenty-five. Grouping by time — years, quarters, or months — is chronological classification. Exams also call it temporal classification.

> 1 N: "2. Chronological (Temporal) = by time (year, quarter, month)" [F4]

N022 · Third, he sorts the files by loan purpose — retail shop, dairy, or textile — or by borrower gender. These are attributes or qualities that cannot be measured on a number scale, so this is qualitative classification.

> 1 N: "3. Qualitative = by attribute / quality (gender, loan purpose, literacy)" [F4]

N023 · Fourth, he sorts the files by loan size in lakh rupees. Because loan amount is measured in numbers, grouping by numerical size is quantitative classification.

> 1 N: "4. Quantitative = by measurable number (loan size, age, income)" [F4]

N024 · Dheeraj types a first rough table and walks it over to Alka. She frowns. There is no title, no unit telling her whether the figures are in thousands or lakhs, and no note explaining where the numbers came from.

> 1 S: Alka holding a blank-looking draft table with bare numbers

N025 · To make a table stand on its own on Kalpana's desk, Dheeraj adds the eight essential parts of a good statistical table, in two simple layers: the frame around the table, and the grid inside it.

> 1 C: "Parts of a Statistical Table: Top frame · Inner grid · Bottom notes" [F5]

N026 · At the top sit three items: the table number to identify it, a short clear title stating what the table shows, and the headnote — the unit of measurement, such as rupees in lakh, placed right below the title.

> 1 N: "Top: Table Number · Title · Headnote (unit of measurement, e.g. ₹ in lakh)" [F5]

N027 · Inside the grid sit three items: the stub, which is the row headings running down the left side; the caption, which is the column headings running across the top; and the body, which is the main grid of actual numbers.

> 1 N: "Grid: Stub (row headings) · Caption (column headings) · Body (actual figures)" [F5]

N028 · At the bottom sit two items: the footnote, which explains any special exception or rounding that is not obvious from the grid, and the source note, which states where the data came from.

> 1 N: "Bottom: Footnote (explains exceptions/rounding) · Source Note (origin of data)" [F5]

N029 · Officers often swap stub and caption under exam pressure. Anchor them with one tiny line: Stub starts the row, Caption crowns the column.

> 1 C: "Hook 1 · Stub starts the row, Caption crowns the column" [F5]

N030 · One quick detail Dheeraj notes in the margin before we move on: a table showing loans by just one trait, like loan size, is a one-way table; splitting by two traits, like loan size and gender, makes a two-way table; and splitting by three or more traits — say loan size, gender, and urban or rural — makes a many-way table.

> 1 C: "Table types: One-way (1 trait) · Two-way (2 traits) · Many-way (3+ traits)" [F5]

N031 · Quick check before Dheeraj builds the numbers. Suppose an analyst compiles five years of branch deposit totals from the Reserve Bank of India's published annual handbook, arranged year by year from two thousand twenty-one to two thousand twenty-five. Two short parts: is this primary or secondary data, and which of the four bases of classification is used?

> 1 N: "Check 1: RBI annual handbook deposits, 2021–2025 → (1) Primary or Secondary? (2) Which classification basis?" · H: 7 s

N032 · Secondary data, because the Reserve Bank of India already collected and published those figures, and chronological — or temporal — classification, because the rows are arranged by year.

> 1 N: "Check 1: Secondary data ✓ · Chronological (Temporal) classification ✓" [F1] [F4]

## Chapter 2 · Building the Frequency Table: Outliers, Class Width, Inclusive vs Exclusive Classes, and Class Mark

N033 · Now Dheeraj opens the quantitative file of forty-two loans to group them by loan amount. The very first thing he notices is one strange file: forty-one loans sit neatly between twelve lakh and forty-eight lakh, and one single file sits way out at ninety lakh.

> 1 S: Lucknow loan list showing 41 loans in ₹12L–₹48L and one stray ₹90L loan

N034 · A value that sits far away from the rest of the observations — whether it is ninety lakh sitting way past forty-eight lakh, or a small list with ninety sitting beside three, seven, and nine — is called an outlier. This has come up in past exams: an outlier is an unusual data point far removed from the rest of the dataset, and spotting it early stops it from distorting your whole table.

> 1 C: "Outlier = unusual value far from the rest (e.g. 3, 7, 9, 90 → 90)"

N035 · Alka sets that single ninety-lakh corporate exception aside in a footnote and tells Dheeraj: group the remaining core small-business loans, which run from a lowest value of twelve lakh to a highest value of forty-eight lakh, into six equal classes.

> 1 N: "Core loans: Lowest = ₹12L · Highest = ₹48L · Desired classes = 6"

N036 · How wide should each class be? The formula for class width is plain: take the highest value minus the lowest value — that difference is called the range — and divide by the number of classes.

> 1 C: "Class Width = (Highest − Lowest) ÷ Number of Classes = Range ÷ Number of Classes" [F6]

N037 · Let us work this on our basic exam calculator together, one key press per step. Highest is forty-eight, lowest is twelve. Press four eight, minus, one two, equals. Your screen shows thirty-six — that is the range.

> 1 B: "Calc: 48 − 12 = 36 (Range)" [F6]

N038 · Now divide by the six classes. Press divide, six, equals. Your screen shows six. So the class width is six lakh rupees.

> 1 B: "Calc: 36 ÷ 6 = 6 → Class Width = ₹6 lakh" [F6]

N039 · Let us double-check that answer a second way: start at twelve and add six steps of six — twelve plus thirty-six lands right on forty-eight. What does six lakh mean for Alka? Six tidy slabs of six lakh each cover every core loan without crowding the page.

> 1 N: "Check: 12 + (6 × 6) = 48 ✓ · 6 clean slabs of ₹6L each"

N040 · Your turn on the basic calculator. Suppose a branch's savings account opening balances run from a lowest value of twenty-two thousand to a highest value of forty-six thousand, and the manager wants six equal classes. Find the class width.

> 1 N: "Your turn: Lowest = 22, Highest = 46, Classes = 6 → Class Width?" · H: 10 s

N041 · Working in thousands, press four six minus two two equals — running figure twenty-four. Now press divide six equals — four. The class width is four thousand rupees. Checking the other way, twenty-two plus six times four lands right back on forty-six.

> 1 B: "Calc: 46 − 22 = 24 → ÷ 6 = 4 ✓ · Check: 22 + (6 × 4) = 46 ✓" [F6]

N042 · Notice the flip side of that formula: if the exam gives you the lowest value, the highest value, and the class width, and asks for the number of classes, you simply divide the range by the class width.

> 1 C: "Number of Classes = (Highest − Lowest) ÷ Class Width" [F6]

N043 · Next, Dheeraj starts writing down the class limits — the lower limit where each class starts and the upper limit where it ends. Right away, Farooq asks the question that trips up many candidates.

> 1 S: Dheeraj writing class rows on the whiteboard; Farooq pointing at the number 50

N044 · Farooq holds up a borrower file where the borrower's age is exactly fifty years. Consider two ways Dheeraj could write the age classes.

> 1 C: "Two ways to write classes · Exclusive: 30–40, 40–50, 50–60 · Inclusive: 31–40, 41–50, 51–60" [F7]

N045 · In the first style — thirty to forty, forty to fifty, fifty to sixty — the upper limit of one class repeats as the lower limit of the next class. That is the exclusive method. Why is it called exclusive? Because the upper limit is excluded from that class and pushed up into the next class.

> 1 N: "Exclusive Method: upper limit repeats as next lower limit · upper limit is EXCLUDED from that row" [F7]

N045a · There is one small exception, only for the very highest value in the table. If it sits exactly on the last upper limit, nobody opens a new class for one value. The last class keeps both its ends, and a small note goes under the table.

> 1 N: "Highest value = last upper limit → the last class includes it (note under the table)"

N046 · Now back to our borrower. Under exclusive classes forty to fifty and fifty to sixty, where does a borrower aged exactly fifty go? Fifty is kicked out of forty to fifty and counted inside fifty to sixty.

> 1 G: "Exclusive 40–50, 50–60 → value 50 goes into 50–60 ✓ (never 40–50)" [F7]

N047 · Now compare the second style: thirty-one to forty, forty-one to fifty, fifty-one to sixty. Here, the upper limit of one class does not repeat as the lower limit of the next. Both the lower limit and the upper limit stay inside that same class. That is the inclusive method.

> 1 N: "Inclusive Method: no overlap · BOTH lower and upper limits stay inside that class" [F7]

N048 · Watch out for one classic trap here. Suppose you see classes written as zero to four, five to nine, ten to fourteen. Four does not repeat as the next lower limit — there is a gap of one between four and five. So zero to four, five to nine, ten to fourteen is always inclusive, never exclusive.

> 1 C: "Trap watch: 0–4, 5–9, 10–14 = INCLUSIVE (gap of 1 between 4 and 5)" [F7]

N049 · Remember that difference simply: Exclusive kicks the upper limit up to the next class; Inclusive keeps both ends inside.

> 1 C: "Hook 2 · Exclusive kicks the upper limit up; Inclusive keeps both ends inside" [F7]

N050 · Now Dheeraj spots a small problem with inclusive classes like thirty-one to forty and forty-one to fifty: what if a borrower's age or loan tenure is forty point four years? It falls inside the gap between forty and forty-one.

> 1 S: Number-line ruler showing gap between 40 and 41

N051 · To close that gap and turn inclusive classes into continuous true class boundaries, we compute an adjustment factor. Take the lower limit of the second class minus the upper limit of the first class — forty-one minus forty equals one — and divide by two: one divided by two equals zero point five.

> 1 B: "Adjustment Factor = (41 − 40) ÷ 2 = 0.5" [F8]

N052 · Subtract zero point five from every lower limit, and add zero point five to every upper limit. Thirty-one to forty becomes thirty point five to forty point five, and forty-one to fifty becomes forty point five to fifty point five. The gap vanishes.

> 1 C: "True Boundaries: 31–40 → 30.5–40.5 · 41–50 → 40.5–50.5 (continuous!)" [F8]

N053 · And check the true class width of thirty-one to forty now: forty point five minus thirty point five equals ten, not nine. You can verify that by counting whole numbers from thirty-one through forty — thirty-one, thirty-two, all the way to forty is ten whole numbers, which is also forty-one minus thirty-one.

> 1 B: "True Width of 31–40 = 40.5 − 30.5 = 10 ✓ (Check: 40 − 31 + 1 = 10 ✓)" [F8]

N053a · One exam name to keep in mind for these true class boundaries: past papers also call them the actual class limits.


> 1 C: "True class boundaries = actual class limits"

N054 · One last number for each row before Dheeraj puts the drawer away: the class mark, also called the class midpoint. Once forty-two individual files are grouped into classes, we lose the exact figure of each file — statistics calls that loss of information — and every later calculation uses the middle value of the class to represent the whole row.

> 1 N: "Class Mark (Midpoint) = (Lower Limit + Upper Limit) ÷ 2 · represents the class in calculations" [F9]

N055 · Let us find the class mark of the exclusive class forty to fifty lakh on the basic calculator. Press four zero, plus, five zero, equals — running figure ninety. Now press divide, two, equals — forty-five. The class mark is forty-five lakh. Checking a second way: half the width of ten is five, and forty plus five is forty-five.

> 1 B: "Calc (40–50): 40 + 50 = 90 → ÷ 2 = 45 ✓ · Check: 40 + (10 ÷ 2) = 45 ✓" [F9]

N056 · Your turn on the basic calculator. Take the inclusive age class twenty-one to thirty years. Find its class mark.

> 1 N: "Your turn: Class 21–30 → Class Mark (Midpoint)?" · H: 10 s

N057 · Press two one plus three zero equals — running figure fifty-one. Press divide two equals — twenty-five point five years. Checking with the true boundaries twenty point five and thirty point five gives the same sum of fifty-one divided by two: twenty-five point five.

> 1 B: "Calc (21–30): 21 + 30 = 51 → ÷ 2 = 25.5 ✓ · True boundaries: (20.5 + 30.5) ÷ 2 = 25.5 ✓" [F9]

N058 · Quick check. Suppose a branch groups loan values into exclusive classes twenty to thirty, thirty to forty, and forty to fifty. Five observations arrive: twenty, twenty-four, twenty-nine, thirty, and thirty. How many of those five values are counted inside the twenty-to-thirty class?

> 1 N: "Check 2: Exclusive 20–30 · Data: 20, 24, 29, 30, 30 → Frequency of 20–30?" · H: 7 s

N059 · Three values: twenty, twenty-four, and twenty-nine. Both thirties are excluded from twenty to thirty and move up into thirty to forty.

> 1 N: "Check 2: 3 values (20, 24, 29) ✓ · both 30s move to 30–40" [F7]

## Chapter 3 · Unpacking a Less-Than Table: Cumulative Frequency, Relative Frequency, and Frequency Density

N060 · Thursday morning, Regional Credit Head Kalpana sends back a five-row sheet for Lucknow's sixty housing loans. Instead of normal class intervals, every row says "less than": less than twenty lakh has six loans, less than thirty lakh has fifteen, less than forty lakh has thirty, less than sixty lakh has fifty-four, and less than eighty lakh has sixty.

> 1 S: Lucknow Housing Loans (N = 60) · 5-row phone-readable table: <20L: 6 | <30L: 15 | <40L: 30 | <60L: 54 | <80L: 60

N061 · Kalpana writes one sharp question at the bottom: how many housing loans actually sit in the forty-to-sixty lakh slab, what share of the branch is that, and is that slab more crowded per lakh than the thirty-to-forty lakh slab?

> 1 N: "Kalpana's 3 questions on 40–60L: (1) Class frequency? (2) Share of branch? (3) More crowded than 30–40L?"

N062 · Pause and notice what is happening to the counts down Kalpana's column: six, fifteen, thirty, fifty-four, sixty. They keep climbing until they hit the grand total of sixty. Those are not individual class counts; they are running totals, called less-than cumulative frequencies.

> 1 C: "Less-Than Cumulative Frequency (CF) = running total of all loans below each upper limit" [F10]

N063 · This has come up in past exams, and it catches officers who rush: if you read fifty-four as the number of loans in forty to sixty lakh, you have counted all thirty loans below forty lakh twice.

> 1 G: "Trap alert: 54 includes all loans below ₹40L · MUST subtract previous CF first" [F10]

N064 · To unpack the actual class frequency of forty to sixty lakh, subtract the previous cumulative count from fifty-four. On your basic calculator: press five four, minus, three zero, equals — twenty-four loans.

> 1 B: "Calc (40–60L): 54 − 30 = 24 loans" [F10]

N065 · Do the same for thirty to forty lakh: thirty minus fifteen equals fifteen loans. Let us double-check the whole unpacked table by adding every slab back up: six plus nine plus fifteen plus twenty-four plus six equals sixty. That matches the total.

> 1 B: "Unpeeled f: 6 + 9 + 15 + 24 + 6 = 60 ✓ (matches N = 60)" [F10]

N066 · What if Alka asks the opposite question: how many housing loans are forty lakh or more? That running total from the top down is called a more-than cumulative frequency.

> 1 N: "More-Than CF = count of loans at or above a lower limit" [F10]

N067 · Two quick ways to get more-than forty lakh: take the total sixty minus the thirty loans below forty lakh, which gives thirty loans. Or add the slabs from forty lakh upward: twenty-four plus six equals thirty loans. Both methods agree.

> 1 B: "More-than ₹40L: Method 1: 60 − 30 = 30 ✓ · Method 2: 24 + 6 = 30 ✓" [F10]

N068 · Now answer Kalpana's second question: what share of Lucknow's sixty housing loans sits in forty to sixty lakh? Dividing a class's frequency by the total number of observations gives its relative frequency — a proportion out of one, or a percentage when multiplied by one hundred.

> 1 C: "Relative Frequency (RF) = Class Frequency ÷ Total Observations (N)" [F1]

N069 · On your basic calculator, press two four divide six zero equals — zero point four zero, which is forty per cent of the branch's housing book. Checking a second way, all five relative frequencies on the card add cleanly to one point zero zero.

> 1 B: "Calc (40–60L RF): 24 ÷ 60 = 0.40 (40%) ✓ · 0.10 + 0.15 + 0.25 + 0.40 + 0.10 = 1.00 ✓" [F1]

N070 · Now comes Kalpana's third question, and this has come up in past exams repeatedly: is forty to sixty lakh more crowded per lakh than thirty to forty lakh?

> 1 S: Split comparison: 30–40L (f = 15, width = 10L) vs 40–60L (f = 24, width = 20L)

N071 · Compare the widths of those two slabs. Thirty to forty lakh is ten lakh wide. Forty to sixty lakh is twenty lakh wide — twice as wide. Comparing raw counts of twenty-four against fifteen is unfair, just like comparing the crowd in a two-room hall against a one-room office.

> 1 N: "Unequal widths: 30–40L = ₹10L wide · 40–60L = ₹20L wide (twice as wide!)" [F11]

N072 · To compare unequal-width classes fairly, we calculate frequency density: class frequency divided by class width. That tells a banker how many loans sit in each single lakh of that slab.

> 1 C: "Frequency Density (FD) = Class Frequency ÷ Class Width" [F11]

N073 · On your basic calculator, check thirty to forty lakh first: frequency fifteen, width ten. Press one five, divide, one zero, equals — one point five loans per lakh.

> 1 B: "Calc (30–40L FD): 15 ÷ 10 = 1.5 loans per lakh" [F11]

N074 · Now check forty to sixty lakh: frequency twenty-four, width twenty. Press two four, divide, two zero, equals — one point two loans per lakh.

> 1 B: "Calc (40–60L FD): 24 ÷ 20 = 1.2 loans per lakh" [F11]

N075 · Double-check both with the area test: one point five times width ten equals fifteen loans, and one point two times width twenty equals twenty-four loans. What does this mean for Alka? Thirty to forty lakh is actually more crowded per lakh than forty to sixty lakh, even though its raw count is smaller.

> 1 G: "Area check: 1.5 × 10 = 15 ✓ · 1.2 × 20 = 24 ✓ · 30–40L is denser (1.5 > 1.2)" [F11]

N076 · Never mix up relative frequency and frequency density. Hold this one line: Divide by total for share, divide by width for density.

> 1 C: "Hook 3 · Divide by total for share (RF = f ÷ N), divide by width for density (FD = f ÷ width)" [F1] [F11]

N076a · Exam papers also use two quick alternate names here: relative frequency multiplied by one hundred is called percentage frequency, and frequency density is also called class density.


> 1 C: "Relative frequency × 100 = percentage frequency · frequency density = class density"

N076b · Eighteen loans out of sixty fall in one class, and the class is six lakh wide. What is the percentage frequency, and what is the class density?


> 1 C: "18 of 60 loans · width 6 · percentage = ? · density = ?" · H: 12 s

N076c · Eighteen divided by sixty times one hundred gives thirty per cent for percentage frequency, and eighteen divided by six gives three loans per lakh for class density.


> 1 B: "18 ÷ 60 × 100 = 30 % · 18 ÷ 6 = 3"

N077 · Your turn on the basic calculator with that sixty-loan table. Less than twenty lakh has six loans, and less than thirty lakh has fifteen loans. For the twenty-to-thirty lakh slab, find three numbers: its class frequency, its relative frequency, and its frequency density.

> 1 N: "Your turn (N = 60): <20L = 6, <30L = 15 → For 20–30L find: (1) f, (2) RF, (3) FD" · H: 20 s

N078 · Step one, class frequency: press one five minus six equals — nine loans. Step two, relative frequency: press nine divide six zero equals — zero point one five, or fifteen per cent. Step three, clear the screen for frequency density: width is thirty minus twenty, which is ten. Press nine divide one zero equals — zero point nine loans per lakh.

> 1 B: "Calc (20–30L): 15 − 6 = 9 ✓ · 9 ÷ 60 = 0.15 (15%) ✓ · 9 ÷ 10 = 0.9 FD ✓" [F1] [F10] [F11]

N079 · For the branch, that means fifteen per cent of Lucknow's housing loans sit in twenty to thirty lakh, at a lighter crowding of zero point nine loans per lakh.

> 1 N: "Branch reading: 20–30L = 15% of book · light density (0.9 loans/lakh)"

## Chapter 4 · Turning the Table into Pictures: Histogram, Frequency Polygon, and Ogive Curves

N080 · Alka loves the clean numbers, and asks Dheeraj for one clear picture on page one of the regional deck. Dheeraj puts three frequency diagrams on the table so she picks the right chart for the right job.

> 1 S: Dheeraj laying out 3 chart sketches: Histogram, Frequency Polygon, and Ogive

N081 · First is the histogram: a row of touching rectangles drawn on continuous class boundaries, with zero gap between adjacent bars. Remember how it differs from an ordinary bar chart: a bar chart for categories like branches or loan types leaves gaps between bars, whereas a histogram's bars touch because the number scale is continuous.

> 1 C: "Histogram = touching rectangles on continuous boundaries (zero gaps) · Bar chart = gaps for categories" [F11]

N082 · When all classes have equal width, each rectangle's height is simply its frequency. When class widths are unequal — like Lucknow's ten-lakh and twenty-lakh slabs — each rectangle's height must be its frequency density, so the area of every bar stays proportional to its frequency. And the tallest peak of a histogram lets you locate the mode graphically.

> 1 N: "Histogram: unequal width → height = Frequency Density (area ∝ f) · gives Mode graphically" [F11]

N083 · Second is the frequency polygon. Take the midpoint — the class mark — at the top of each histogram bar, join those dots with straight line segments, and close both ends down to the horizontal axis at the midpoints of the zero-frequency classes on either side.

> 1 C: "Frequency Polygon = straight lines joining Class Marks (midpoints), closed to baseline at both ends" [F11]

N084 · Why would a banker draw a frequency polygon instead of a histogram? Whenever you want to compare two or more distributions on the same axes — say Lucknow branch against neighbouring Kanpur branch — two sets of bars would collide and hide each other, while two clean lines read effortlessly.

> 1 N: "Frequency Polygon shines when comparing 2+ branches on one graph" [F11]

N085 · Third is the ogive — pronounced oh-jive — which is simply a cumulative frequency curve. Because there are two kinds of cumulative frequency, there are two ogives.

> 1 S: Rising Less-Than Ogive and falling More-Than Ogive crossing on one chart

N086 · The less-than ogive plots less-than cumulative frequencies against the upper class boundaries, so it always climbs upward — it never decreases. The more-than ogive plots more-than cumulative frequencies against the lower class boundaries, so it always slopes downward — it never increases.

> 1 C: "Less-than Ogive: Upper boundaries (rising) · More-than Ogive: Lower boundaries (falling)" [F12]

N087 · Now picture what happens when Dheeraj draws both ogives on the same graph. They cross at one single point, right at half the total observations. Drop a vertical line straight down from that crossing point to the horizontal axis: the value you read is the median — never the arithmetic mean.

> 1 G: "Ogive intersection → drop perpendicular to x-axis = MEDIAN (never Mean)" [F12]

N088 · Remember all three curves with one simple rule: Less-than rises on upper walls, More-than falls on lower walls, and where they meet is the Median.

> 1 C: "Hook 4 · Less-than rises on upper walls, More-than falls on lower walls, and where they meet is the Median" [F12]

N089 · Quick check. Alka wants to compare the housing-loan size distributions of Lucknow branch and Kanpur branch on one single graph without overlapping bars hiding each other. Which frequency diagram should Dheeraj choose, and what goes on the horizontal axis?

> 1 N: "Check 3: Compare 2 branches on one graph → (1) Which frequency diagram? (2) What on x-axis?" · H: 7 s

N090 · A frequency polygon, plotting the class marks — or midpoints — on the horizontal axis.

> 1 N: "Check 3: Frequency polygon ✓ · Class marks (midpoints) on x-axis ✓" [F11]

## Case Study · Tunga Bank, Tirupati Branch

N091 · Let us test every skill in a fresh branch. Step into Tunga Bank's Tirupati branch, where Branch Operations Manager Gopalan, Audit Officer Radhika, and Deposit Desk Officer Vinay are reviewing eighty retail fixed deposits before a regional inspection.

> 1 S: Tunga Bank, Tirupati branch desk · Gopalan, Radhika & Vinay reviewing deposit sheet

N092 · Vinay has handed Radhika a five-row less-than table with unequal deposit slabs: less than two lakh has twelve deposits, less than five lakh has twenty-seven, less than ten lakh has fifty-two, less than twenty lakh has seventy-two, and less than forty lakh has eighty.

> 1 C: "Tunga Bank Tirupati (N = 80 FDs) · <2L: 12 | <5L: 27 | <10L: 52 | <20L: 72 | <40L: 80"

N093 · Five questions on this table — pick up your basic calculator. Question one: fifty-two deposits are below ten lakh, and seventy-two below twenty lakh. How many fixed deposits sit in the ten-to-twenty lakh slab, and what is the frequency density of that slab?

> 1 N: "Case Q1: For 10–20L slab (<10L = 52, <20L = 72) → (1) Class frequency? (2) Frequency density?" · H: 12 s

N094 · Unpack the frequency first: press seven two minus five two equals — twenty deposits. Width is twenty minus ten, which is ten lakh. Press two zero divide one zero equals — two point zero deposits per lakh. Notice why the two near misses fail: reading seventy-two directly forgets it is cumulative and gives seven point two, while dividing twenty by eighty gives zero point two five — relative frequency, not frequency density.

> 1 B: "Case Q1: f = 72 − 52 = 20 ✓ · FD = 20 ÷ 10 = 2.0 ✓ (Near misses: 72 is CF; 20 ÷ 80 = 0.25 is RF)" [F10] [F11]

N095 · Question two: twenty-seven deposits are below five lakh, and fifty-two below ten lakh. Compare the five-to-ten lakh slab against the ten-to-twenty lakh slab. On a properly drawn histogram, which bar stands taller, and how many times taller is it?

> 1 N: "Case Q2: Compare 5–10L (<5L = 27, <10L = 52) vs 10–20L (FD = 2.0) → Which histogram bar is taller, and how many times taller?" · H: 20 s

N096 · First find the five-to-ten lakh frequency: press five two minus two seven equals — twenty-five deposits. Width is ten minus five, which is five lakh. Press two five divide five equals — frequency density five point zero. Now press five divide two equals — two point five. So the five-to-ten lakh bar stands two point five times taller. The near miss is comparing raw counts twenty-five against twenty — that falsely looks like one point two five times because it ignores that ten to twenty lakh is twice as wide.

> 1 B: "Case Q2: 5–10L f = 52 − 27 = 25 → FD = 25 ÷ 5 = 5.0 · Ratio = 5.0 ÷ 2.0 = 2.5× taller ✓ (Raw 25 ÷ 20 = 1.25× is wrong)" [F11]

N097 · Question three: out of eighty deposits, fifty-two are below ten lakh. How many are ten lakh or more? That is the more-than cumulative frequency at ten lakh.

> 1 N: "Case Q3: How many deposits are ₹10L or more? (N = 80, <10L = 52)" · H: 10 s

N098 · Twenty-eight deposits. Take total eighty minus fifty-two below ten lakh — press eight zero, minus, five two, equals twenty-eight. Checking the second way: twenty deposits in ten to twenty lakh plus eight deposits in twenty to forty lakh also equals twenty-eight. The near miss of fifty-two counts deposits below ten lakh instead of ten lakh and above, while taking only twenty leaves out the eight deposits in twenty to forty lakh.

> 1 B: "Case Q3: 80 − 52 = 28 ✓ (Check: 20 + 8 = 28 ✓ · 52 is <10L; 20 misses 20–40L)" [F10]

N099 · Question four: remember twenty-seven deposits are below five lakh and fifty-two are below ten lakh. If Radhika plots both the less-than ogive and the more-than ogive for these eighty deposits, which slab contains the crossing point, and which average does that crossing give?

> 1 N: "Case Q4: Both ogives plotted (N = 80) → (1) Which slab holds the crossing? (2) Which average?" · H: 10 s

N100 · Five to ten lakh, and it gives the median. Half of eighty is forty; the less-than cumulative count is twenty-seven at five lakh and crosses forty inside five to ten lakh, where it reaches fifty-two. Picking ten to twenty lakh just because it looks near the middle ignores the actual counts, and calling the crossing the arithmetic mean confuses the median with the mean.

> 1 N: "Case Q4: N ÷ 2 = 40 → crosses inside 5–10L (CF 27 → 52) ✓ · gives MEDIAN ✓ (not Mean)" [F12]

N101 · Question five: Gopalan wants to add a short note at the bottom of the table clarifying that corporate bulk deposits were excluded from this count. Which named part of a statistical table holds that note?

> 1 N: "Case Q5: Bottom note explaining bulk deposits were excluded → Which part of a table?" · H: 5 s

N102 · The footnote. A source note only tells the reader where the data came from — not an exception inside the figures — and the headnote sits at the top to state the unit of measurement like rupees in lakh.

> 1 N: "Case Q5: Footnote ✓ (Source note = origin; Headnote = units at top)" [F5]

## Quick Six-Question Exam Round

N103 · Now six quick exam-style questions across the rest of today's ground. Question one, with your calculator: a branch's daily clearing cheque counts run from a lowest value of one hundred twenty to a highest value of two hundred twenty-five, and each class interval has a width of fifteen. How many class intervals will the table have?

> 1 N: "Q1: Lowest = 120, Highest = 225, Class Width = 15 → Number of classes?" · H: 12 s

N104 · Seven classes. Press two two five, minus, one two zero, equals — one hundred five. Press divide, one five, equals — seven. Checking the second way: one hundred twenty plus seven times fifteen lands right on two hundred twenty-five.

> 1 B: "Q1: (225 − 120) ÷ 15 = 105 ÷ 15 = 7 classes ✓ · Check: 120 + (7 × 15) = 225 ✓" [F6]

N105 · Question two: a frequency table uses the classes zero to four, five to nine, ten to fourteen, and fifteen to nineteen. Is this an inclusive or an exclusive classification, and what is the true class width of each class?

> 1 N: "Q2: Classes 0–4, 5–9, 10–14, 15–19 → (1) Inclusive or Exclusive? (2) True class width?" · H: 7 s

N106 · Inclusive, and the true class width is five — not four. Four does not repeat as the next lower limit, and applying the standard zero point five adjustment gives true boundaries of minus zero point five to four point five, whose width is five.

> 1 N: "Q2: Inclusive ✓ · True width = 5 ✓ (4.5 − (−0.5) = 5, never 4)" [F7] [F8]

N107 · Question three: in an inclusive table with classes sixty to sixty-nine, seventy to seventy-nine, and eighty to eighty-nine, which class holds an observation of seventy, and what are the true boundaries of that class?

> 1 N: "Q3: Inclusive 60–69, 70–79, 80–89 → (1) Where does 70 go? (2) True boundaries?" · H: 7 s

N108 · Seventy is included inside seventy to seventy-nine, and subtracting and adding zero point five gives true boundaries of sixty-nine point five to seventy-nine point five.

> 1 N: "Q3: Included in 70–79 ✓ · True boundaries: 69.5–79.5 ✓" [F7] [F8]

N109 · Question four: a bank wants to survey two thousand rural borrowers across remote villages, many of whom cannot read English forms easily, and needs high response rates with room to explain questions. Between a mailed questionnaire and direct personal interviews, which mode fits?

> 1 N: "Q4: 2,000 rural borrowers, low English literacy, need high response → Mailed questionnaire or Direct personal interview?" · H: 5 s

N110 · Direct personal interviews. A mailed questionnaire suffers low response rates and cannot be completed by respondents who cannot read the form.

> 1 N: "Q4: Direct personal interviews ✓ (Mailed fails on literacy & response rate)" [F2]

N111 · Question five: in a statistical table showing branch loans by state down the left side and by quarter across the top, what is the technical name for the row headings on the left, and what is the name for the column headings across the top?

> 1 N: "Q5: Left-side row headings & top column headings → Technical names?" · H: 5 s

N112 · Stub for the row headings, and caption for the column headings.

> 1 N: "Q5: Row headings = Stub ✓ · Column headings = Caption ✓" [F5]

N113 · Question six: when drawing a less-than ogive and a more-than ogive on the same chart, which class boundary goes on the horizontal axis for each curve?

> 1 N: "Q6: Horizontal axis boundaries for Less-than ogive vs More-than ogive?" · H: 5 s

N114 · Upper class boundaries for the less-than ogive, and lower class boundaries for the more-than ogive.

> 1 N: "Q6: Less-than → Upper boundaries ✓ · More-than → Lower boundaries ✓" [F12]

## Close

N115 · Before we wrap up, four steps took us from a messy drawer to a finished chart. Say all four to yourself first.

> 1 S: blank 4-branch Mind Map with "Lucknow Loan Table" at centre · H: 12 s

N116 · Let us review the four steps on the card in front of you. First comes gathering and sorting your data. Second comes building the frequency table with proper limits and class marks. Third comes unpacking cumulative tables into relative frequency and frequency density. Fourth comes turning that table into histograms, polygons, and ogives that meet at the median.

> 1 M: reveal all 4 nodes "Collect & Classify" · "Width, Limits & Midpoint" · "CF, RF & Density" · "Histogram, Polygon & Ogive"

> 1 M: centre "Data and Frequency Tables" · "Data Collection: Primary = fresh, Secondary = already collected; Direct personal, indirect oral, telephone, observation; Mailed questionnaire starts with pilot survey" · "Classification Bases: Geographical by place, chronological by time; Qualitative by attribute, quantitative by number" · "Table Parts: Number, title, headnote, body, footnote, source; Stub = row heading, Caption = column; One-way, two-way, and many-way tables" · "Frequency Table: Class width = range divided by classes; Exclusive kicks upper limit to next class; Inclusive adds 0.5 for actual class limits; Class mark = midpoint, spot extreme outliers" · "Cumulative and Density: Less-than table: subtract previous row (trap); More-than sums down, relative = f/N; Frequency density = f/width (trap)" · "Statistical Charts: Histogram touches, uses density, shows mode; Frequency polygon joins midpoints to compare; Less-than and more-than ogives meet at median"

N117 · Carry these four lines in your pocket. Stub starts the row, Caption crowns the column. Exclusive kicks the upper limit up; Inclusive keeps both ends inside. Divide by total for share, divide by width for density. Less-than rises on upper walls, More-than falls on lower walls, and where they meet is the Median.

> 1 C: 4-hook summary card

N118 · One small sum to try on your own desk before our next class: in a table of fifty accounts, less than ten lakh has fourteen accounts and less than thirty lakh has thirty-eight accounts. On your basic calculator, work out the class frequency, relative frequency, and frequency density of the ten-to-thirty lakh slab.

> 1 C: homework card "N = 50 · <₹10L = 14 · <₹30L = 38 → Find f, RF & FD of ₹10L–₹30L" · C: "You can now (A1.5–A1.7): Choose collection & classification modes · Compute class width, boundaries & midpoint · Unpack less-than CF into f, RF & FD · Read histograms, polygons & ogives"

N119 · Alka's drawer is now one clean table on Kalpana's desk — and right away she asks the next question: if she can carry only one single representative number out of this whole table into the boardroom, which average should she pick?

> 1 S: preview card "Next class (A03): Measures of Central Tendency — Mean, Missing Frequency & Combined Mean"

N120 · Keep that subtraction habit sharp whenever a table says less than, and I will meet you at the same desk next time to hunt for that one representative number.

> 1 S: closing card with Lucknow 6-Row Table + Rising & Falling Ogives Crossing at Median
