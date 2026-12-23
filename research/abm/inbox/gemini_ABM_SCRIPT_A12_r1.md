# A12 · "Reading the Bell: The Normal Curve and the Z Table" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md (through 23 Dec 2026) + model_script_B05.md + model_script_A02.md + model_script_A05.md + A_status.md + gemini_ABM_PLAN_A_r1_part2.md §A12

- Plan: gemini_ABM_PLAN_A_r1_part2.md §A12 + A_status.md (wins over plan: quartile deviation 0.6745σ and mean deviation 0.7979σ on a card only) + bank.csv A6.8 (and mis-tagged A3.3, A6.2, A6.4, A6.5 rows). Course order: A11 → A12 → A13.

- Syllabus: A6.8 (Normal Distribution — symmetric bell curve, continuous probability where P(X = c) = 0, parameters μ and σ, Empirical Rule 68.26% / 95.44% / 99.73% vs exact 95% at ±1.96, Standard Normal Variate z = (x − μ) ÷ σ, reading centre-to-z tables for upper tail, lower tail, and between two values on opposite or same sides of the mean, reverse z-score x = μ + zσ from a target percentage, normal approximation mean/SD bridge, and card-only dispersion relations QD ≈ 0.6745σ and MD ≈ 0.7979σ).

- Facts & Proof: from_gemini_ABM_SCRIPT_A12_r1_part2.md, rows cited as [F1]–[F6]. Sums: every numerical problem verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, twelve digits, no brackets, no x² key).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Normal Distribution & Z Table (OpenStax Introductory Business Statistics 2e §6.1 · Introductory Statistics 2e Ch. 6 Review) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing from A01, A02, and A05. Alka (Branch Manager, she) receives a memo from Regional Credit Head Kalpana (she) about personal-loan turnaround times averaging eighteen days with a standard deviation of four days: how many files pass the twenty-four-day promise, and which day marks the slowest five per cent? Dheeraj (Credit Officer, he) works out the z-scores, reads the centre-to-z table, and solves the cut-off; Farooq (Operations Officer, he) pulls the dispatch register and tests the fast-file edge. Case study near the end uses fresh faces at Vamsadhara Bank's Visakhapatnam main ATM: Murali (Cash Officer), Aruna (Branch Head), and Venkatesh (Operations Auditor). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Centre-to-z table area 0.4332 mistaken for the tail beyond z = 1.50 — must sketch the bell and subtract from 0.5000 to get 0.0668 (N042–N048); (b) Negative z-score mistaken for a negative probability — probabilities stay between 0 and 1, and a negative z only means left of the mean (N033, N049–N053); (c) Between a negative z and the mean mistaken for the lower tail (e.g., 10 to 12 lakh is the centre slice 0.2881, not 0.5000 − 0.2881) (Case Q2, N090–N092); (d) ±2σ (95.44%) confused with exact 95.00% (±1.96σ), and two-tailed 1.96 confused with one-tailed 5% cut-off 1.645 (N019–N022, N074–N077, Case Q4).

- Memory hooks (4, all original to this lesson): (1) "Sixty-eight, ninety-five, ninety-nine point seven — and one point nine six for ninety-five clean" (N021); (2) "Minus z means left of average, never below zero chance" (N033); (3) "Sketch the bell first: half minus centre for a tail, add across zero, subtract on one side" (N065); (4) "Multiply z by spread first, then add to the mean" (N078).

- Holds: single-item checks 5 s; two-part checks 7 s; standard sums 10 s; multi-step sums (>3 calculator steps) 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (ATM, SLA); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: Value at Risk and Credit Risk expected loss (next class, A13); Central Limit Theorem and Finite Population Multiplier (A15); confidence intervals (A17).

- Length: ~4,450 spoken words, 118 lines, ~34 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A12_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, every sum worked twice, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Lucknow Bell Curve with Three Bands · Six-Row Centre-to-Z Table · Four Area Recipes (Upper Tail, Lower Tail, Opposite Sides, Same Side) · Reverse Cut-Off Ruler.

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Dheeraj shuts his previous notebook on that quick Poisson check from last class: when a Poisson random variable has a variance of sixteen, its mean is also sixteen because mean equals variance, and its standard deviation is the square root of sixteen, which is four.

> 1 S: Lucknow credit desk; Dheeraj closes Poisson notebook · N: "Poisson: Variance = 16 → Mean = 16, SD = √16 = 4"

N002 · Just as he slides that register aside, a fresh message from Regional Credit Head Kalpana lands on Branch Manager Alka's desk.

> 1 S: Alka reading Kalpana's memo at the Lucknow credit desk

N003 · Kalpana writes that personal loans across the region take eighteen days on average to clear, with a standard deviation of four days, following a smooth normal curve.

> 1 N: "Personal loans: Mean (μ) = 18 days · SD (σ) = 4 days · Normal curve"

N004 · She wants two numbers from Alka before the afternoon review: what share of files pass the bank's twenty-four-day promise, and which day marks the slowest five per cent of loans?

> 1 N: "Kalpana asks: (1) Share > 24 days? (2) Slowest 5% day cut-off?"

N005 · Glad to have you alongside us in Lucknow for this class — settle in with a quiet desk and a simple calculator, and let us trace how a single bell-shaped curve answers both of Kalpana's questions.

> 1 C: "CAIIB Advanced Bank Management · Module A · Normal Distribution & Z Table (OpenStax Introductory Business Statistics 2e §6.1 · Introductory Statistics 2e Ch. 6 Review) · May / June 2027"

N006 · By the end of this class, you will be able to turn any normal figure into a z-score, read upper tails, lower tails, and middle slices from a centre-based table without slipping on subtraction, and work backwards from a percentage to an exact branch cut-off.

> 1 M: Lesson compass — "Bell & Bands · Z-Score · Tails & Slices · Reverse Cut-Off"

## The Bell Curve and Its Three Bands

N007 · Farooq pulls out last quarter's dispatch register and notices something right away: most personal loans cluster near eighteen days, fewer finish in twelve or twenty-four days, and almost none take under six or over thirty days.

> 1 S: Farooq laying dispatch register beside Alka and Dheeraj

N008 · When a measured quantity like loan processing time bunches around its average and tapers off smoothly and evenly on both sides, it forms the normal distribution — a smooth, symmetric, bell-shaped continuous curve.

> 1 G: Smooth symmetric bell curve centered at μ = 18 days · N: "Normal distribution: continuous, symmetric, bell-shaped" [F1]

N009 · This has come up in past exams as a straight recognition question: the normal curve is bell-shaped, and because turnaround time can take fractional days like eighteen point four days, it is a continuous probability distribution, never a discrete one.

> 1 C: "Normal curve: Bell-shaped · Continuous probability distribution" [F1]

N010 · Picture the peak right in the middle: because both halves are exact mirror images, the mean, the median, and the mode all sit at that exact same centre point of eighteen days.

> 1 B: Vertical centre line at μ = 18 · N: "Mean = Median = Mode = 18 days"

N011 · The total area under the entire bell curve equals one — or one hundred per cent — split into zero point five zero on the left of the mean and zero point five zero on the right.

> 1 G: Shade left half = 0.5000 and right half = 0.5000 · N: "Total area = 1.0000 (0.50 left + 0.50 right)" [F1]

N012 · Both tails stretch out on either side getting closer and closer to the bottom line without ever touching it, and two numbers alone fix the entire curve: the mean, written with the Greek letter mu, which sets the centre, and the standard deviation, written with sigma, which sets the width.

> 1 N: "Two parameters fix the curve: Mean (μ) = centre · SD (σ) = spread" [F1] · C: "Class-notes dispersion ratios: QD ≈ 0.6745σ · MD ≈ 0.7979σ (seen in class notes)"

N013 · Before opening any table, Dheeraj tells Alka there is a quick mental ruler built right into every normal bell, known as the empirical rule, built around one, two, and three steps of standard deviation from the centre.

> 1 S: Dheeraj sketching three bands on a notepad for Alka

N014 · Take one standard deviation on each side of the mean: for Lucknow, eighteen minus four is fourteen days, and eighteen plus four is twenty-two days.

> 1 B: Band 1 shaded — "18 ± 1(4) = 14 to 22 days"

N015 · Inside that plus-or-minus one standard deviation band sit sixty-eight point two six per cent of all observations — roughly sixty-eight per cent.

> 1 G: Highlight 14–22 days band · N: "μ ± 1σ = 68.26% (≈ 68%)" [F2]

N016 · Now step out two standard deviations on each side: two times four is eight, so eighteen minus eight is ten days, and eighteen plus eight is twenty-six days.

> 1 B: Band 2 shaded — "18 ± 2(4) = 10 to 26 days"

N017 · Inside plus-or-minus two standard deviations sit ninety-five point four four per cent of all files — roughly ninety-five per cent, and on exam day often rounded to ninety-five point five per cent.

> 1 G: Highlight 10–26 days band · N: "μ ± 2σ = 95.44% (≈ 95%)" [F2]

N018 · Step out three standard deviations on each side: three times four is twelve, so eighteen minus twelve is six days, and eighteen plus twelve is thirty days, holding ninety-nine point seven three per cent — almost every file the branch touches.

> 1 G: Highlight 6–30 days band · N: "μ ± 3σ = 99.73% (≈ 99.7%)" [F2]

N019 · Right here is a subtle number that catches many officers off guard: plus-or-minus two standard deviations holds ninety-five point four four per cent, not ninety-five point zero zero per cent.

> 1 C: "Trap: μ ± 2σ = 95.44%, NOT 95.00% exactly"

N020 · If a question asks for the exact middle ninety-five per cent, you step out one point nine six standard deviations on each side — not two.

> 1 B: Mark ±1.96σ = exact 95.00% · N: "Exact 95% → μ ± 1.96σ" [F3]

N021 · On Lucknow's desk, press one point nine six times four equals seven point eight four; then eighteen minus seven point eight four is ten point one six days, and eighteen plus seven point eight four is twenty-five point eight four days. Keep this rhyme handy: sixty-eight, ninety-five, ninety-nine point seven — and one point nine six for ninety-five clean.

> 1 N: "1.96 × 4 = 7.84 → 18 − 7.84 = 10.16; 18 + 7.84 = 25.84 days" · C: "Hook: 68, 95, 99.7 — and 1.96 for 95 clean"

N022 · Your turn for a quick check on the bands: suppose a branch's account-opening time follows a normal curve with a mean of twenty minutes and a standard deviation of three minutes. Between which two minute marks do ninety-five point four four per cent of accounts fall?

> 1 N: "Check 1: μ = 20 min, σ = 3 min · 95.44% band = ?" · H: 7 s

N023 · Ninety-five point four four per cent is the plus-or-minus two standard deviation band: two times three is six, so twenty minus six is fourteen minutes, and twenty plus six is twenty-six minutes.

> 1 N: "Answer: 20 ± 2(3) = 14 to 26 minutes ✓"

N024 · Notice why a branch manager cares: Alka now knows at a glance that nearly all regular files clear between six and thirty days, so any file sitting past thirty days is a genuine red flag, not normal daily noise.

> 1 S: Alka circling 30 days on the dispatch register

## The Z-Score: Putting Every Bell on One Ruler

N025 · Now Alka points back to Kalpana's twenty-four-day promise: twenty-four is not one, two, or three whole steps of four days above eighteen — it lands halfway between one and two steps.

> 1 S: Alka pointing to 24 days between 22 (+1σ) and 26 (+2σ)

N026 · Because every bank metric has its own unit — days, rupees, or marks — we cannot print a separate table for every branch. Instead, we convert any raw value x into a universal ruler called the z-score, also called the standard normal variate.

> 1 N: "Standard Normal Variate (z-score): Z ~ N(0, 1)" [F4]

N027 · A z-score simply counts how many standard deviations a value sits above or below the mean, turning any bell into the standard normal curve with mean zero and standard deviation one.

> 1 G: Map Lucknow bell (μ = 18, σ = 4) onto standard bell (μ = 0, σ = 1) [F4]

N028 · The formula is two short operations: take your raw value x, subtract the mean mu, and divide that gap by the standard deviation sigma.

> 1 C: "z = (x − μ) ÷ σ" [F4]

N029 · Let us press the keys on a basic exam calculator for Alka's twenty-four-day promise, where x is twenty-four, the mean is eighteen, and the standard deviation is four.

> 1 B: "x = 24 · μ = 18 · σ = 4"

N030 · Press twenty-four, minus, eighteen, equals — the screen shows six. Now press divide, four, equals — the screen shows one point five.

> 1 B: Keys — "24 − 18 = [6] → ÷ 4 = [1.5]"

N031 · That equals key right after subtracting is vital on a basic calculator: if you skip equals and type twenty-four minus eighteen divide four, a simple left-to-right machine divides before or after in the wrong order, so always press equals to finish the numerator first.

> 1 C: "Basic calculator rule: finish (x − μ) with = before pressing ÷ σ"

N032 · What if Farooq picks up a speedy file that cleared in twelve days? Press twelve, minus, eighteen, equals — you get minus six. Press divide, four, equals — you get minus one point five.

> 1 B: Keys — "12 − 18 = [−6] → ÷ 4 = [−1.5]"

N033 · Do not flinch at that minus sign: minus z means left of average, never below zero chance. A z of minus one point five simply says twelve days sits one and a half standard deviations faster than the eighteen-day average.

> 1 C: "Hook: Minus z means left of average, never below zero chance" [F4]

N034 · Your turn with the calculator: suppose a slow file at the same Lucknow desk — mean eighteen days, standard deviation four days — takes twenty-eight days to clear. What is its z-score?

> 1 N: "Check 2: x = 28, μ = 18, σ = 4 · Find z" · H: 10 s

N035 · Press twenty-eight minus eighteen equals ten, then divide by four equals two point five. That file sits two and a half standard deviations slower than the branch average.

> 1 B: Keys — "28 − 18 = [10] → ÷ 4 = [2.5] ✓"

N036 · For a branch head, a z-score lets Alka compare apples with oranges: a loan at z plus two point five is far more overdue relative to its desk than a cheque-clearing batch at z plus one, even though one is measured in days and the other in hours.

> 1 S: Alka comparing two branch dashboards side by side

## Reading Tails from a Centre-to-Z Table

N037 · With z equals one point five in hand for the twenty-four-day promise, Dheeraj opens the standard normal table. In Indian banking exams, you do not carry a full book of tables — the question itself prints the exact table value you need.

> 1 S: Dheeraj pointing to a compact 6-row z-table on the desk

N038 · Almost every exam table in this paper gives the area from the centre, z equals zero, up to your positive z value. Let us keep a tiny six-row reference table on the board for Lucknow's work today.

> 1 B: 6-Row Centre-to-Z Table — "z=0.50 → 0.1915 | z=1.00 → 0.3413 | z=1.25 → 0.3944 | z=1.50 → 0.4332 | z=1.645 → 0.4500 | z=1.96 → 0.4750"

N039 · Read the row for z equals one point five zero: the table gives zero point four three three two.

> 1 G: Highlight row "z = 1.50 → 0.4332"

N040 · Stop right here before pressing a single key. This is the number one slip in the entire chapter, and this has come up in past exams again and again.

> 1 C: "Trap: 0.4332 is the CENTRE slice (0 to 1.50), NOT the tail!"

N041 · Many officers see zero point four three three two next to one point five zero and write down forty-three point three two per cent as the share of loans breaching twenty-four days. That answer is dead wrong.

> 1 B: Cross out "P(X > 24) = 43.32% ✗"

N042 · Always draw a rough bell curve before any subtraction. Mark eighteen in the middle as z equals zero, and mark twenty-four to the right as z equals plus one point five.

> 1 G: Bell curve with μ = 18 (z = 0) and x = 24 (z = +1.50)

N043 · The table value zero point four three three two is the middle slice sitting between eighteen days and twenty-four days. Kalpana did not ask for files between eighteen and twenty-four days — she asked for files passing twenty-four days, which is the tiny upper tail to the right of twenty-four.

> 1 G: Shade middle slice 0 to 1.50 = 0.4332; point arrow to tiny upper tail > 1.50

N044 · Because the entire right half of the bell from the centre onward equals zero point five zero zero zero, the upper tail is what remains after you take away that centre slice.

> 1 C: "Upper tail P(Z > +z) = 0.5000 − centre-to-z area"

N045 · Press zero point five, minus, zero point four three three two, equals — the screen shows zero point zero six six eight.

> 1 B: Keys — "0.5 − 0.4332 = [0.0668] = 6.68%"

N046 · Multiply by one hundred to read it as a percentage: six point six eight per cent of personal loans pass the twenty-four-day promise. Out of one thousand files in a quarter, press one thousand times zero point zero six six eight equals sixty-six point eight — about sixty-seven files breach the promise.

> 1 B: Keys — "1000 × 0.0668 = [66.8] ≈ 67 files"

N047 · Let us double-check that another way: the full cumulative area to the left of z equals one point five is the left half zero point five zero zero zero plus the centre slice zero point four three three two, which is zero point nine three three two; subtracting from one gives one minus zero point nine three three two equals zero point zero six six eight. Exact match.

> 1 N: "Check 2: 1 − (0.5000 + 0.4332) = 1 − 0.9332 = 0.0668 ✓"

N048 · Now Farooq asks about the lower tail: what share of Lucknow loans finish faster than twelve days, where we found z equals minus one point five?

> 1 S: Farooq pointing to the left tail below 12 days

N049 · Because the normal bell is a perfect mirror image, the slice from the centre down to minus one point five has the exact same area as the slice from the centre up to plus one point five: zero point four three three two.

> 1 G: Mirror left slice (−1.50 to 0) = 0.4332 on bell curve

N050 · And because the entire left half equals zero point five zero zero zero, the lower tail below twelve days is again zero point five minus zero point four three three two, which equals zero point zero six six eight — six point six eight per cent.

> 1 C: "Lower tail P(Z < −z) = 0.5000 − centre-to-z area" · B: "0.5 − 0.4332 = 0.0668 (6.68%)"

N051 · Notice again: a negative z-score never gives a negative probability. You look up the positive magnitude in the table, sketch the left half, and subtract from zero point five zero zero zero.

> 1 N: "Negative z → look up positive |z|, sketch left half, subtract from 0.5000"

N052 · Your turn to solve a lower-tail sum on your calculator: at the same Lucknow desk, where mean is eighteen days and standard deviation is four days, what share of files clear in fewer than thirteen days? The question gives you the centre-to-z table value for one point two five as zero point three nine four four.

> 1 N: "Check 3: μ = 18, σ = 4 · Find P(X < 13) · Given A(1.25) = 0.3944" · H: 10 s

N053 · First find z: press thirteen minus eighteen equals minus five, divide by four equals minus one point two five. Sketch the left tail below minus one point two five: press zero point five minus zero point three nine four four equals zero point one zero five six, or ten point five six per cent of files.

> 1 B: Keys — "13 − 18 = [−5] ÷ 4 = [−1.25] → 0.5 − 0.3944 = [0.1056] = 10.56% ✓"

N054 · That tells Farooq roughly one in ten borrowers gets a super-fast sanction in under thirteen days — useful proof when a borrower asks how quick a clean digital file can move.

> 1 S: Farooq noting 10.56% fast-track share in his log

## Between Two Values: Add Across Zero, Subtract on One Side

N055 · Next, Alka asks Dheeraj a practical staffing question: what share of loans finish between fourteen days and twenty-four days?

> 1 S: Alka asking Dheeraj for the share between 14 and 24 days

N056 · First turn both ends into z-scores. For fourteen days, press fourteen minus eighteen equals minus four, divide by four equals minus one point zero zero; the table gives zero point three four one three.

> 1 B: "z1 = (14 − 18) ÷ 4 = −1.00 → A(1.00) = 0.3413"

N057 · For twenty-four days, we already know z equals plus one point five zero, and the table gives zero point four three three two.

> 1 B: "z2 = (24 − 18) ÷ 4 = +1.50 → A(1.50) = 0.4332"

N058 · Sketch the bell: fourteen sits to the left of the eighteen-day mean, and twenty-four sits to the right. Because the two values straddle the centre on opposite sides of zero, you simply add their two centre slices together.

> 1 G: Shade left slice (−1.00 to 0 = 0.3413) + right slice (0 to +1.50 = 0.4332) · C: "Opposite sides of mean → ADD the two centre areas"

N059 · Press zero point three four one three, plus, zero point four three three two, equals zero point seven seven four five — seventy-seven point four five per cent of all loans land in that ten-day window.

> 1 B: Keys — "0.3413 + 0.4332 = [0.7745] = 77.45%"

N060 · Now watch what happens when both values sit on the same side of the mean. Alka asks for the share of loans landing in the watch-list zone between twenty days and twenty-four days — both above eighteen.

> 1 S: Alka highlighting the 20–24 day watch-list zone

N061 · For twenty days, press twenty minus eighteen equals two, divide by four equals plus zero point five zero; the table gives zero point one nine one five. For twenty-four days, z is plus one point five zero with area zero point four three three two.

> 1 B: "z1 = (20 − 18) ÷ 4 = +0.50 → 0.1915 · z2 = +1.50 → 0.4332"

N062 · Sketch the bell: the slice from eighteen to twenty-four holds zero point four three three two, and the slice from eighteen to twenty sits inside it holding zero point one nine one five. To leave only the strip between twenty and twenty-four, subtract the smaller area from the larger area.

> 1 G: Large slice (0 to 1.50 = 0.4332) minus inner slice (0 to 0.50 = 0.1915) · C: "Same side of mean → SUBTRACT smaller area from larger"

N063 · Press zero point four three three two, minus, zero point one nine one five, equals zero point two four one seven — twenty-four point one seven per cent of files sit in that four-day watch-list strip.

> 1 B: Keys — "0.4332 − 0.1915 = [0.2417] = 24.17%"

N064 · Quick second check using cumulative areas: zero point nine three three two minus zero point six nine one five equals zero point two four one seven. Exact match.

> 1 N: "Check 2: 0.9332 − 0.6915 = 0.2417 ✓"

N065 · Hold all four area recipes in one line: sketch the bell first — half minus centre for a tail, add across zero, subtract on one side.

> 1 C: "Hook: Sketch the bell first — half minus centre for a tail, add across zero, subtract on one side"

N066 · Your turn for a full two-end sum. This takes more than three calculator presses, so feel free to pause the video if you want an extra moment. At the Lucknow desk — mean eighteen days, standard deviation four days — what share of loans finish between thirteen days and twenty-two days? The table gives zero point three nine four four for one point two five, and zero point three four one three for one point zero zero.

> 1 N: "Check 4: μ = 18, σ = 4 · Find P(13 ≤ X ≤ 22) · A(1.25)=0.3944, A(1.00)=0.3413" · H: 15 s

N067 · First, for thirteen days: thirteen minus eighteen equals minus five, divide by four equals minus one point two five, giving area zero point three nine four four. Second, for twenty-two days: twenty-two minus eighteen equals four, divide by four equals plus one point zero zero, giving area zero point three four one three.

> 1 B: "z1 = (13 − 18) ÷ 4 = −1.25 (0.3944) · z2 = (22 − 18) ÷ 4 = +1.00 (0.3413)"

N068 · Because thirteen is below eighteen and twenty-two is above eighteen, they sit on opposite sides of the mean — so add them: press zero point three nine four four plus zero point three four one three equals zero point seven three five seven, or seventy-three point five seven per cent of files.

> 1 B: Keys — "0.3944 + 0.3413 = [0.7357] = 73.57% ✓"

N069 · That tells Alka nearly three out of every four loans clear cleanly inside the thirteen-to-twenty-two-day band, which helps her plan weekly sanction-letter dispatches.

> 1 S: Alka updating the weekly dispatch plan

## Working Backwards: From a Percentage to a Cut-Off

N070 · Now only Kalpana's second question remains: which exact day-mark separates the slowest five per cent of personal loans from the rest?

> 1 S: Alka pointing back to Kalpana's second question on the memo

N071 · Notice the direction has flipped: earlier we knew the day and hunted for a percentage; now we know the percentage — five per cent in the upper tail — and we need the day cut-off x.

> 1 G: Reverse arrow on bell curve — "5% upper tail (0.0500) → find x"

N072 · Draw the bell first. The slowest five per cent sits in the upper right tail with area zero point zero five zero zero.

> 1 G: Shade upper tail = 0.0500 on right end of bell

N073 · Since the whole right half is zero point five zero zero zero, the centre slice up to our cut-off is zero point five zero zero zero minus zero point zero five zero zero, which equals zero point four five zero zero.

> 1 B: "Centre-to-z area = 0.5000 − 0.0500 = 0.4500"

N074 · Look up zero point four five zero zero in the table — or read the value printed in the exam question — and you get z equals plus one point six four five. This has come up in past exams repeatedly, especially for top five per cent cut-offs and ninety-five per cent one-tailed risk limits.

> 1 G: Highlight row "z = 1.645 → 0.4500" · N: "One-tailed 5% cut-off → z = 1.645"

N075 · Now reverse the z-score formula: since z counts how many standard deviations you are from the mean, your cut-off x equals the mean mu plus z times sigma.

> 1 C: "Reverse formula: x = μ + (z × σ)" [F4]

N076 · Watch your basic calculator order here! Never type eighteen plus one point six four five times four, because a simple left-to-right calculator will add eighteen and one point six four five first and wreck the sum.

> 1 C: "Trap: Never type 18 + 1.645 × 4 on a basic calculator!"

N077 · Instead, multiply z by the standard deviation first, then add the mean: press one point six four five, times, four, equals — the screen shows six point five eight. Now press plus, eighteen, equals — the screen shows twenty-four point five eight days.

> 1 B: Keys — "1.645 × 4 = [6.58] → + 18 = [24.58 days]"

N078 · Let us verify by plugging twenty-four point five eight back into the forward z formula: twenty-four point five eight minus eighteen equals six point five eight, divided by four equals one point six four five. Exact match. Keep the keystroke rule simple: multiply z by spread first, then add to the mean.

> 1 N: "Check 2: (24.58 − 18) ÷ 4 = 1.645 ✓" · C: "Hook: Multiply z by spread first, then add to the mean"

N079 · Alka now has both numbers for Kalpana: six point six eight per cent of loans pass the twenty-four-day promise, and twenty-four point five eight days is the exact line where the slowest five per cent begin — so any file crossing day twenty-five gets automatic regional escalation.

> 1 S: Alka writing both numbers on her reply memo to Kalpana

N080 · Your turn to work backwards on your calculator: flip the question to the fastest five per cent of Lucknow loans — the bottom five per cent cut-off in the lower tail, where z is minus one point six four five. With mean eighteen days and standard deviation four days, below which day-mark do the fastest five per cent finish?

> 1 N: "Check 5: Bottom 5% cut-off (z = −1.645) · μ = 18, σ = 4 · Find x" · H: 10 s

N081 · Multiply first: press one point six four five times four equals six point five eight. Because the cut-off is below the mean, subtract it from eighteen: press eighteen minus six point five eight equals eleven point four two days.

> 1 B: Keys — "1.645 × 4 = [6.58] → 18 − 6.58 = [11.42 days] ✓"

N082 · Any loan cleared under eleven point four two days sits in Lucknow's fastest five per cent — the best-practice files Farooq wants to study to speed up the rest of the desk.

> 1 S: Farooq tagging fast-track files under 11.42 days

## Case Study: Vamsadhara Bank's Visakhapatnam ATM

N083 · Let us step away from Lucknow and test every piece on a fresh five-question case study — a five-mark block of the kind officers meet on exam day for the normal curve.

> 1 S: Vamsadhara Bank, Visakhapatnam main ATM lobby (illustrative)

N084 · At Vamsadhara Bank's Visakhapatnam main automated teller machine — ATM for short — daily cash withdrawals follow a normal distribution with a mean of twelve lakh rupees and a standard deviation of two point five lakh rupees.

> 1 B: Case Data — "Vamsadhara Bank, Visakhapatnam ATM · μ = ₹12L · σ = ₹2.5L · 200 operating days"

N085 · Cash Officer Murali tracks two hundred operating days, Branch Head Aruna wants stockout risk controlled, and Operations Auditor Venkatesh checks the numbers. The question prints three centre-to-z table values: zero point two eight eight one for z equals zero point eight zero, zero point three eight four nine for z equals one point two zero, and zero point four five zero zero for z equals one point six four five.

> 1 B: Given Table — "A(0.80) = 0.2881 | A(1.20) = 0.3849 | A(1.645) = 0.4500"

N086 · Question one: Murali loads fifteen lakh rupees into the ATM for the day. With mean twelve lakh, standard deviation two point five lakh, and table value zero point three eight four nine for one point two zero, what is the probability that daily withdrawals exceed fifteen lakh rupees and the machine runs dry?

> 1 N: "Case Q1: μ=12L, σ=2.5L · Load=15L · P(X > 15)? · A(1.20)=0.3849" · H: 10 s

N087 · Press fifteen minus twelve equals three, divide by two point five equals plus one point two zero. Sketch the upper tail above fifteen lakh: press zero point five minus zero point three eight four nine equals zero point one one five one, or eleven point five one per cent.

> 1 B: Keys — "15 − 12 = [3] ÷ 2.5 = [1.20] → 0.5 − 0.3849 = [0.1151] = 11.51% ✓"

N088 · The near miss is stopping at zero point three eight four nine, or thirty-eight point four nine per cent — that is the centre slice from twelve lakh to fifteen lakh, not the stockout tail above fifteen lakh.

> 1 C: "Q1 Near miss: 38.49% is 12L–15L centre slice, not >15L tail"

N089 · Question two: over two hundred operating days, on about how many days do withdrawals sit between ten lakh rupees and the twelve-lakh average? Use mean twelve lakh, standard deviation two point five lakh, and table value zero point two eight eight one for zero point eight zero.

> 1 N: "Case Q2: 200 days · μ=12L, σ=2.5L · Days between ₹10L and ₹12L? · A(0.80)=0.2881" · H: 10 s

N090 · Press ten minus twelve equals minus two, divide by two point five equals minus zero point eight zero. Now picture the bell: the window asked is from ten lakh right up to the twelve-lakh mean — that window IS the centre-to-z slice itself, zero point two eight eight one, with no subtraction from zero point five.

> 1 G: Shade centre slice −0.80 to 0 = 0.2881 (no subtraction!)

N091 · Press two hundred times zero point two eight eight one equals fifty-seven point six two — about fifty-eight days out of two hundred.

> 1 B: Keys — "10 − 12 = [−2] ÷ 2.5 = [−0.80] → 200 × 0.2881 = [57.62] ≈ 58 days ✓"

N092 · Many pick forty-two days by subtracting zero point two eight eight one from zero point five to get zero point two one one nine — that gives days below ten lakh, not days between ten lakh and twelve lakh.

> 1 C: "Q2 Slip: 0.5 − 0.2881 = 0.2119 (42 days) is <₹10L, not ₹10L–₹12L"

N093 · Question three: what share of days see withdrawals between fourteen lakh rupees and fifteen lakh rupees? Remember mean is twelve lakh, standard deviation is two point five lakh, table area for zero point eight zero is zero point two eight eight one, and for one point two zero is zero point three eight four nine.

> 1 N: "Case Q3: μ=12L, σ=2.5L · P(14 ≤ X ≤ 15)? · A(0.80)=0.2881, A(1.20)=0.3849" · H: 15 s

N094 · For fourteen lakh, press fourteen minus twelve equals two, divide by two point five equals plus zero point eight zero, giving area zero point two eight eight one. For fifteen lakh, we know z is plus one point two zero with area zero point three eight four nine. Both lie above twelve lakh on the same side of the mean, so subtract: zero point three eight four nine minus zero point two eight eight one equals zero point zero nine six eight, or nine point six eight per cent.

> 1 B: Keys — "0.3849 − 0.2881 = [0.0968] = 9.68% ✓"

N095 · Do not mix it up with adding the two areas to get sixty-seven point three zero per cent — adding works only when one value lies below the mean and the other lies above it.

> 1 C: "Q3 Slip: Adding (67.30%) is only for opposite sides of the mean"

N096 · Question four: Branch Head Aruna tells Murali to load enough cash so stockout risk stays at or below five per cent. Using mean twelve lakh, standard deviation two point five lakh, and one-tailed five per cent z of one point six four five, how many lakh rupees must Murali load?

> 1 N: "Case Q4: Stockout ≤ 5% (z = 1.645) · μ=12L, σ=2.5L · Cash load = ?" · H: 10 s

N097 · Multiply first: press one point six four five times two point five equals four point one one two five. Then press plus twelve equals sixteen point one one two five lakh rupees — about sixteen lakh eleven thousand two hundred fifty rupees.

> 1 B: Keys — "1.645 × 2.5 = [4.1125] → + 12 = [₹16.1125 lakh] ✓"

N098 · Watch out for using one point nine six here — that gives sixteen point nine zero lakh, which leaves only two point five per cent in the upper tail rather than five per cent, because one point nine six splits five per cent across both tails.

> 1 C: "Q4 Slip: z = 1.96 leaves 2.5% per tail (95% two-sided), not 5% upper tail"

N099 · Question five: Auditor Venkatesh asks Murali for the exact probability that withdrawals tomorrow equal precisely fourteen point zero zero lakh rupees down to the last paisa. What is the right answer?

> 1 N: "Case Q5: Exact probability P(X = 14.00 lakh) = ?" · H: 5 s

N100 · Zero. Because the normal distribution is continuous, a single exact point has zero width and therefore zero probability — only an interval between two points carries a positive area.

> 1 N: "Answer: 0 ✓ (Continuous curve: single point has zero width)" [F1]

N101 · Another common slip is plugging fourteen into the z-table and answering zero point two eight eight one — that is the area across the entire interval from twelve lakh to fourteen lakh, never the probability of hitting fourteen lakh on the dot.

> 1 C: "Q5 Slip: 0.2881 is interval P(12 ≤ X ≤ 14), not single point P(X = 14)"

## Past-Exam Style Round

N102 · Before we close, let us run six quick exam-style questions covering angles our checks and case did not touch.

> 1 M: Past-Exam Style Round — 6 fresh questions

N103 · Question one: for the standard normal distribution, what are its exact mean and its exact standard deviation?

> 1 N: "Q1: Standard normal distribution — mean and standard deviation?" · H: 5 s

N104 · Mean zero and standard deviation one.

> 1 N: "Q1: Mean = 0, SD = 1 ✓" [F4]

N105 · Question two: which pair of z-values captures exactly ninety-five per cent of the middle area, and which pair captures ninety-nine per cent?

> 1 N: "Q2: Two-sided z-values for exact 95% and 99%?" · H: 7 s

N106 · Plus and minus one point nine six for ninety-five per cent, and plus and minus two point five eight for ninety-nine per cent.

> 1 N: "Q2: 95% → ±1.96 ✓ · 99% → ±2.58 ✓" [F3]

N107 · Question three: a population mean is fifty, a sample mean is fifty-three, and the standard error is two. Using the same standardisation idea, what is the z-value?

> 1 N: "Q3: μ = 50, sample mean = 53, SE = 2 · Find z" · H: 7 s

N108 · Press fifty-three minus fifty equals three, divided by two equals one point five. This has come up in past exams as a bridge straight into sampling and confidence intervals.

> 1 B: Keys — "53 − 50 = [3] ÷ 2 = [1.5] ✓"

N109 · Question four: a clearing cell checks four hundred cheques where half are local, so the count of cheques, n, is four hundred and the local-cheque chance, p, is zero point five. Before using a normal bell to approximate this binomial count, what mean and standard deviation do you feed into the curve?

> 1 N: "Q4: Binomial n = 400, p = 0.5 · Normal approx μ and σ?" · H: 10 s

N110 · Mean is n times p: four hundred times zero point five equals two hundred. Variance is two hundred times zero point five equals one hundred, and pressing the square root key gives a standard deviation of ten.

> 1 B: Keys — "400 × 0.5 = [200] (μ) · 200 × 0.5 = [100] → √ = [10] (σ) ✓"

N111 · Question five: if a borrower's score produces a z-value of minus two, can the probability of scoring below that mark ever be negative?

> 1 N: "Q5: If z = −2, can P(Z < −2) ever be negative?" · H: 5 s

N112 · Never — probability always stays between zero and one. Minus two simply tells you the value sits two standard deviations to the left of the mean.

> 1 N: "Q5: No — probability is always in [0, 1]; −2 means 2σ left of μ ✓" [F4]

N113 · Question six: why do the mean, the median, and the mode always coincide on a normal distribution?

> 1 N: "Q6: Why do Mean = Median = Mode on a normal curve?" · H: 5 s

N114 · Because the normal bell is perfectly symmetric around its single central peak, so half the area lies on each side and the highest point sits right at the mean.

> 1 N: "Q6: Perfect symmetry around a single central peak ✓" [F1]

## Close

N115 · Pause for a moment and pull back the four core ideas from today's desk before I name them.

> 1 S: 4-branch recall diagram with "Normal Curve" at centre · H: 8 s

N116 · First, the bell and its bands: sixty-eight point two six, ninety-five point four four, and ninety-nine point seven three per cent, with one point nine six for an exact ninety-five. Second, the z-score: raw value minus mean, divided by standard deviation, where a minus sign only means left of average. Third, reading a centre-to-z table: sketch the bell first, subtract from zero point five for a tail, add across zero, and subtract on the same side. Fourth, working backwards: multiply z by standard deviation first, then add to the mean to get your branch cut-off.

> 1 M: reveal 4 nodes — "Bell & Bands" · "Z-Score" · "Tails & Slices" · "Reverse Cut-Off"

N117 · Try this small homework on your own desk before we meet again: if exam scores follow a normal distribution with a mean of sixty and a standard deviation of ten, what z-score corresponds to a score of seventy-five, and what percentage of candidates fall between fifty and seventy?

> 1 C: homework card "Normal μ = 60, σ = 10 → (1) z for 75? (2) % between 50 and 70?" · C: "Next class: Credit Risk, Value at Risk & Option Valuation"

N118 · Keep that sketch-before-you-subtract habit beside your calculator, and next time we put this exact bell curve to work measuring how much money a bank's loan book and trading desk can lose on a bad day.

> 1 S: closing card with Lucknow Bell Curve + Four Area Recipes
