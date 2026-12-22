# A04 · "When Numbers Multiply or Flip: Geometric Mean, Harmonic Mean, and the Three-Mean Ladder" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md (including 23 Dec 2026 rules) + model_script_B05.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1.md §A04

- Plan: gemini_ABM_PLAN_A_r1.md §A04 + A_status.md (wins over plan: teach properly with teacher + learner sum — Geometric Mean and CAGR for growth over years; any root on a basic calculator via 12 square-root presses, shown slowly key by key and checked another way; Geometric Mean with frequencies; Harmonic Mean for equal rupees and equal distance plus HM with frequencies; AM >= GM >= HM and GM^2 = AM x HM for two positive numbers, with underlying numbers 10.83 and 53.17 for AM=32, HM=18, GM=24) + bank.csv A3.3 and A3.4 rows. Course order: A03 → A04 → A05.

- Syllabus: A3.3 (Geometric Mean — ungrouped GM, CAGR / compound annual growth rate for multi-year returns, basic-calculator any-root method for 3rd/nth roots, grouped discrete/continuous GM with frequencies, zero and negative value limitation, missing number from GM), A3.4 (Harmonic Mean — ungrouped HM for equal rupees / SIP unit cost and equal-distance speeds, HM vs AM decision rule, grouped HM with frequencies, zero limitation, AM >= GM >= HM ordering and equality condition, GM^2 = AM x HM identity for two positive numbers).

- Facts & Proof: from_gemini_ABM_SCRIPT_A04_r1_part2.md, rows cited as [F1]–[F8]. Sums: all numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, 12 digits, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Geometric Mean, Harmonic Mean & Basic-Calculator Any-Root Method (IGNOU eGyanKosh MMPC-005 Unit 3 · IGNOU BCOC-134 Part B Unit 13 · NCERT Class 11 Statistics Ch. 5) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing directly from A03. Regional Credit Head Kalpana (she) challenges Alka (Branch Manager, she), Dheeraj (Credit Officer, he), and Farooq (Operations Officer, he) with three branch puzzles where the arithmetic mean gives the wrong answer: a four-year wealth-fund growth pitch, a monthly fixed-rupee SIP cost sheet, and a cash-van round trip between Lucknow and Barabanki. Case study near the end uses fresh faces at Yamuna Grameen Bank's Dehradun branch: Naveen (Branch Manager, he), Shilpa (Treasury Officer, she), Manish (Wealth Officer, he), and Rekha (Credit Officer, she). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Using arithmetic mean on multi-year percentage returns instead of multiplying growth factors and taking the geometric mean (N007–N014); (b) Forgetting to add one before multiplying growth factors or forgetting to subtract one at the end to recover the rate (N015–N020); (c) Using arithmetic mean for fixed-rupee SIP purchases or equal-distance round trips instead of harmonic mean — and flipping back to arithmetic mean when equal units or equal time are bought (N055–N066); (d) Applying GM^2 = AM x HM blindly to three or more numbers when the exact identity holds only for two positive numbers (N078–N083).

- Memory hooks (4, all original to this lesson): (1) "Growth multiplies — add one, multiply, take the root, then drop one" (N020); (2) "Twelve roots, minus one, divide by n, add one, twelve squares" (N033); (3) "Fixed rupees or fixed distance means Harmonic; fixed units or fixed time means Arithmetic" (N066); (4) "AM at the top, GM in the middle, HM at the base — and for two positive numbers, GM squared equals AM times HM" (N082).

- Holds: single-item checks 5 s; two-part checks 7 s; by-ear sums 10 s; board-table sums (>4 numbers) 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (CAGR, SIP, NAV, AM, GM, HM). Years and numbers written in words in every spoken line (zero spoken digits).

- Not in this video: median, quartiles, percentiles, and mode formulas (next class, A05).

- Length: ~5,370 spoken words, 110 lines, ~40 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A04_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv A3.3–A3.4 coverage table, double-checked sums, zero-repeat check, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Growth-Factor Chain · Twelve-Press Calculator Strip · Fixed-Rupee SIP Bucket · Three-Mean Ladder.

## Warm-up

N001 · Back at Gomti Bank's Lucknow branch, Regional Credit Head Kalpana drops a glossy mutual-fund brochure on Alka's desk and smiles: last week you gave me one clean average for loan amounts that add up, so now tell me what happens when branch numbers do not add up at all — when returns multiply year after year, or when unit prices flip every month.

> 0 C: edition card "CAIIB ABM · Geometric Mean, Harmonic Mean & Any-Root Calculator Method · May / June 2027" · 1 S: Lucknow branch desk; Kalpana placing a fund brochure in front of Alka, Dheeraj and Farooq

N002 · Before Alka opens the brochure, Farooq checks the quick practice sum from our previous class — fifteen branch accounts with a wrong mean of twenty lakh, where one forty-five lakh account had been misread as fifteen lakh — and confirms three hundred minus fifteen plus forty-five gives three hundred thirty, divided by fifteen equals twenty-two lakh.

> 1 N: "Previous homework check: (15 × 20 − 15 + 45) ÷ 15 = 330 ÷ 15 = ₹22L ✓"

N003 · Welcome back to the Lucknow desk — pull up a chair and keep your basic calculator within reach. Today you will master the two averages that take over where the arithmetic mean breaks down: the geometric mean for compounding growth, including a twelve-press basic-calculator method for any root, and the harmonic mean for fixed-rupee purchases and equal-distance speeds, plus the three-mean ladder that connects all three.

> 1 M: 4-branch lesson map — "GM & CAGR" · "12-Press Any Root" · "Harmonic Mean" · "AM ≥ GM ≥ HM & GM² = AM × HM"

## Part 1: Why Arithmetic Mean Fails on Growth — Geometric Mean and CAGR

N004 · Alka opens Kalpana's brochure to page one. A wealth distributor is pitching a two-year equity scheme to Lucknow's priority clients. In year one, the fund jumped by plus twenty-five percent. In year two, it fell by minus twenty percent.

> 1 S: Growth-Factor Chain diagram — Year 1 "+25%" → Year 2 "−20%"

N005 · The distributor added plus twenty-five and minus twenty, got plus five, divided by two, and printed an average annual return of plus two point five percent right on the cover. Dheeraj frowns and tests that claim on a single one lakh rupee deposit.

> 1 B: brochure claim "AM = (+25 − 20) ÷ 2 = +2.5%" · 2 N: "Test on ₹1,00,000"

N006 · Start with one lakh rupees. After a twenty-five percent jump in year one, the balance grows to one lakh twenty-five thousand. Now apply a twenty percent drop to one lakh twenty-five thousand: twenty percent of one lakh twenty-five thousand is twenty-five thousand, so the balance falls right back to one lakh rupees.

> 1 G: Year 1 "₹1,00,000 × 1.25 = ₹1,25,000" · 2 G: Year 2 "₹1,25,000 × 0.80 = ₹1,00,000"

N007 · The customer made zero profit over two years, yet the arithmetic mean promised plus two point five percent every year. Why did the arithmetic mean lie? Because year two's drop acted on the swollen year-one balance, not on the original one lakh — growth rates multiply, they never add.

> 1 C: callout "Returns multiply — AM overstates compounded growth"

N008 · That is the exact job of the geometric mean. Whenever quantities compound or multiply across periods — portfolio returns, deposit growth, population growth, or index ratios — the true average rate is the geometric mean, defined as the nth root of the product of all n positive observations.

> 1 C: formula card "GM = (x₁ × x₂ × ... × xₙ)^(1/n) · CAGR = [(1+r₁)(1+r₂)...(1+rₙ)]^(1/n) − 1"

N009 · Watch how the geometric mean handles the distributor's brochure. First convert each percentage return into a growth factor by adding one. Plus twenty-five percent becomes one point two five. Minus twenty percent becomes zero point eight zero.

> 1 B: "+25% → 1.25 · −20% → 0.80"

N010 · Multiply the two growth factors: one point two five times zero point eight zero equals one point zero zero. Since there are two years, press the square-root key once: the square root of one is one. Subtract one to get back to a percentage rate, and you land on zero percent — the exact truth the customer experienced.

> 1 B: "1.25 × 0.80 = 1.00 → √1.00 = 1.00 → 1.00 − 1 = 0%"

N011 · Notice a clean rule right away. For two observations, taking the square root once gives the geometric mean. For four observations, taking the square root twice — square root, then square root again — gives the fourth root directly on your basic eight-function calculator, with no fancy keys needed at all.

> 1 N: "n = 2 → press √ once · n = 4 → press √ twice (since √(√x) = x^(1/4))"

N012 · Let us work a full four-year branch sum together. Kalpana hands Dheeraj the four-year annual deposit growth rates of Lucknow's NRI desk: plus twenty percent in year one, minus ten percent in year two, plus twenty-five percent in year three, and plus twelve percent in year four. Find the compound annual growth rate, or CAGR.

> 1 C: Teacher Sum T1 "NRI Desk 4-Year Growth: +20%, −10%, +25%, +12% → Find CAGR"

N013 · Step one: turn every rate into a growth factor by adding one. Plus twenty percent is one point two zero. Minus ten percent is zero point nine zero. Plus twenty-five percent is one point two five. Plus twelve percent is one point one two.

> 1 B: "Factors: 1.20 · 0.90 · 1.25 · 1.12"

N014 · Step two: multiply all four growth factors straight across on your basic calculator. One point two zero times zero point nine zero gives one point zero eight. Times one point two five gives one point three five. Times one point one two gives one point five one two.

> 1 B: "1.20 × 0.90 × 1.25 × 1.12 = 1.512"

N015 · Step three: there are four years, so press the square-root key twice. First square root of one point five one two displays one point two two nine six three four. Press square root a second time and the screen shows one point one zero eight eight eight nine.

> 1 B: "√1.512 = 1.229634 → √1.229634 = 1.108889"

N016 · Step four: subtract one to peel off the base and multiply by one hundred for the percentage. One point one zero eight eight eight nine minus one is zero point one zero eight eight eight nine, which rounds cleanly to ten point eight nine percent per year.

> 1 G: "CAGR = 10.89% per year"

N017 · Let us check that answer a second way, just as Dheeraj does before signing Kalpana's memo. Start with one lakh rupees. Multiply by one point five one two and you end at one lakh fifty-one thousand two hundred. Now multiply one lakh by one point one zero eight eight eight nine four times in a row — you land right back at one lakh fifty-one thousand two hundred.

> 1 N: "Check: ₹1,00,000 × (1.108889)⁴ = ₹1,51,200 ✓"

N018 · Look at what the arithmetic mean would have told Kalpana: twenty minus ten plus twenty-five plus twelve is forty-seven, divided by four is eleven point seven five percent — nearly a full percentage point too high.

> 1 B: "AM = 47 ÷ 4 = 11.75% (overstates) vs CAGR = 10.89% ✓"

N019 · Pause on two quick traps that trip up candidates under time pressure. First, never multiply the raw percentages directly — if you multiply twenty by negative ten, you get a negative product and a broken root. Second, after taking the root of the growth-factor product, always subtract one before turning the decimal into a percent.

> 1 C: trap box "Trap 1: Convert rates to (1+r) first · Trap 2: Subtract 1 at the end"

N020 · Keep this first memory line tight: growth multiplies — add one, multiply, take the root, then drop one.

> 1 C: hook card 1 "Growth multiplies — add one, multiply, take the root, then drop one"

N021 · Your turn at the calculator. A corporate bond desk earned plus twenty-five percent in year one and plus eighty percent in year two. Find the compound annual growth rate for the two years.

> 1 C: Learner Sum L1 "Year 1: +25% · Year 2: +80% → Find 2-year CAGR" · H: 10 s

N022 · Let us check your screen. Growth factors are one point two five and one point eight zero. Multiply them: one point two five times one point eight zero equals two point two five. Press square root once: the square root of two point two five is one point five zero. Drop one, and your CAGR is fifty percent per year — well below the misleading arithmetic mean of fifty-two point five percent.

> 1 G: "1.25 × 1.80 = 2.25 → √2.25 = 1.50 → 1.50 − 1 = 50% ✓"

## Part 2: Any Root on a Basic Calculator — The Twelve-Press Method

N023 · Farooq leans over Dheeraj's desk and asks the question every CAIIB candidate asks inside the exam hall: square root once handles two years, and square root twice handles four years — what if the question gives three years, five years, or six years, and all we have is a basic eight-function calculator with no power key and no logarithm button?

> 1 S: Lucknow desk; Farooq holding up a basic 8-function calculator (+ − × ÷ % √)

N024 · Good news: there is a standard basic-calculator approximation that finds any nth root using only the square-root key, minus, divide, plus, and multiply-equals. Let us learn it slowly, key by key, and test it on a number whose answer we already know by heart.

> 1 C: Twelve-Press Calculator Strip (card note: "Seen in class notes / standard basic-calculator approximation") "1. Type X → press √ 12 times · 2. − 1 = · 3. ÷ n = · 4. + 1 = · 5. press × = 12 times"

N025 · Why does it work? Pressing square root twelve times takes the four thousand ninety-sixth root of your number, shrinking it so close to one that dividing the tiny excess above one by n scales the exponent accurately; then pressing multiply-equals twelve times squares the result twelve times to bring it right back up.

> 1 N: "√ × 12 takes x^(1/4096); scaling excess by 1/n and squaring 12 times recovers x^(1/n)"

N026 · Let us warm up on the cube root of twenty-seven, where we already know the exact answer is three. Pick up your basic calculator and press every key with me.

> 1 C: Teacher Sum T2a "Warm-up check: Find 27^(1/3) using the 12-press method"

N027 · Type twenty-seven. Now press the square-root key twelve times, counting steadily: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. Your screen shows roughly one point zero zero zero eight zero five.

> 1 B: "27 → √ (12 times) → 1.000805"

N028 · Now subtract one and press equals: you see zero point zero zero zero eight zero five. Since we want the cube root, n is three, so press divide by three equals: you see zero point zero zero zero two six eight. Now press plus one equals: back to one point zero zero zero two six eight.

> 1 B: "− 1 = 0.000805 · ÷ 3 = 0.000268 · + 1 = 1.000268"

N029 · Final step: square it twelve times by pressing multiply, equals — that counts as one — multiply, equals — two — keep going cleanly to twelve. On the twelfth equals, your screen reads three point zero zero zero nine, which rounds to three point zero zero. Check it the other way: three times three times three equals twenty-seven.

> 1 G: "× = (12 times) → 3.0009 ≈ 3.00 · Check: 3 × 3 × 3 = 27 ✓"

N030 · One tiny calculator habit to check before exam day: on most Indian basic calculators, pressing multiply followed by equals squares the number on screen. Test that once right now with three, multiply, equals — if you see nine, your calculator uses multiply-equals to square.

> 1 N: "Quick device test: 3 × = should show 9"

N031 · Now let us use the twelve-press method on a real three-year CAGR from Lucknow's housing-loan book. Annual disbursements grew by plus ten percent in year one, plus twenty percent in year two, and plus fifteen percent in year three. Find the three-year CAGR.

> 1 C: Teacher Sum T2b "3-Year Housing-Loan Growth: +10%, +20%, +15% → Find CAGR"

N032 · First build the product of growth factors: one point one zero times one point two zero times one point one five equals one point five one eight. Now run the five steps for n equals three: type one point five one eight, press square root twelve times, minus one, divide by three, plus one, and press multiply-equals twelve times. Your screen lands on one point one four nine two eight — drop one and multiply by one hundred, giving fourteen point nine three percent, which matches the exact cube root to two decimal places.

> 1 B: "1.10 × 1.20 × 1.15 = 1.518 → 12-press (n=3) → 1.14928 → CAGR = 14.93% (exact 14.93%) ✓"

N033 · Keep this second memory line in rhythm: twelve roots, minus one, divide by n, add one, twelve squares.

> 1 C: hook card 2 "Twelve roots, minus one, divide by n, add one, twelve squares"

N034 · Your turn to run the twelve-press method by hand. Find the geometric mean of three numbers: three, nine, and twenty-seven. Multiply them first, run the twelve-press cube root, and check your answer by cubing it back.

> 1 C: Learner Sum L2 "Find GM of 3, 9, 27 using 12-press method (n = 3)" · H: 10 s

N035 · Let us check. Three times nine times twenty-seven equals seven hundred twenty-nine. Run twelve square roots on seven hundred twenty-nine, minus one, divide by three, plus one, and twelve multiply-equals presses: your screen lands at nine point zero one, pointing straight to nine. Check it the other way: nine times nine is eighty-one, times nine is seven hundred twenty-nine — exact match.

> 1 G: "3 × 9 × 27 = 729 → 12-press (n=3) → 9.01 → 9 · Check: 9 × 9 × 9 = 729 ✓"

## Part 3: Geometric Mean with Frequencies and When GM Cannot Be Used

N036 · Now suppose the exam does not hand you a flat list of three numbers, but a small frequency table — a pattern that has appeared in a past exam for grouped geometric mean. How do frequencies enter the geometric mean?

> 1 S: Lucknow desk; Dheeraj pointing to a small 3-row grouped frequency table on the board

N037 · Think back to what a frequency means: it simply tells you how many times that value appears in the dataset. So if a value x appears f times, it multiplies into the product f times — meaning you raise each x to the power of its frequency f, multiply those powers together, and take the Nth root, where N is the sum of all frequencies.

> 1 C: formula card "Grouped GM = (x₁^f₁ × x₂^f₂ × ... × xₖ^fₖ)^(1/N), where N = Σf"

N038 · In textbooks with large numbers, you take logarithms, sum f times log x, divide by N, and take the antilog. Inside a CAIIB exam hall without log tables, small-frequency tables solve cleanly by multiplying out the powers directly and using either repeated square roots or the twelve-press method.

> 1 N: "Textbook form: GM = Antilog(Σf·log x ÷ N) · Basic-calculator form: multiply x^f terms, then Nth root"

N039 · Let us work a grouped geometric mean together. Look at the board: value two has frequency two, value four has frequency three, and value eight has frequency one. Find the geometric mean.

> 1 C: Teacher Sum T3 table "x: 2, 4, 8 | f: 2, 3, 1 · N = 6 → Find Grouped GM"

N040 · Step one: find total frequency N by adding the frequencies: two plus three plus one equals six. Step two: multiply out each value repeated by its frequency. Two appears twice: two times two is four. Four appears three times: four times four times four is sixty-four. Eight appears once: eight.

> 1 B: "N = 2 + 3 + 1 = 6 · 2² = 4 · 4³ = 64 · 8¹ = 8"

N041 · Step three: multiply those pieces together: four times sixty-four is two hundred fifty-six, times eight is two thousand forty-eight. Now take the sixth root of two thousand forty-eight using the twelve-press method with n equals six: type two thousand forty-eight, twelve square roots, minus one, divide by six, plus one, twelve multiply-equals presses.

> 1 B: "Product = 4 × 64 × 8 = 2,048 · 12-press (n=6) → 3.567"

N042 · Your calculator shows three point five seven, while the exact sixth root is three point five six — a tiny rounding gap of less than half a percent, well inside exam option spacing. Check that it makes sense: three point five six sits right between two and eight, pulled slightly below the arithmetic mean of four because the geometric mean gives less pull to large numbers.

> 1 G: "Grouped GM ≈ 3.56 (12-press: 3.57) · Check: AM = (4+12+8)÷6 = 4.00 > GM ✓"

N043 · Before you try one yourself, note the one absolute wall where geometric mean stops working — another concept tested in a past exam. If even a single observation in the dataset is zero, the entire product collapses to zero and the geometric mean drops to zero, losing all information about the other values. And if any observation is negative, an even root does not exist in real numbers — so geometric mean cannot be computed when data contain zero or negative values.

> 1 C: limitation card "GM limitation: Cannot be computed if any observation is zero (product → 0) or negative (even root undefined)"

N044 · Note the subtle difference between raw numbers and percentage returns: a negative percentage return like minus ten percent is fine for CAGR only because we add one first, turning minus ten percent into a positive growth factor of zero point nine zero. Only a loss of minus one hundred percent or worse makes the growth factor zero or negative.

> 1 N: "−10% return → growth factor 0.90 (> 0, valid) · −100% loss → factor 0 (GM breaks)"

N045 · Your turn on a grouped frequency table on the board. Value one has frequency one, value four has frequency two, and value sixteen has frequency one. Find the geometric mean — watch total frequency N, because this one does not even need the twelve-press trick.

> 1 C: Learner Sum L3 table "x: 1, 4, 16 | f: 1, 2, 1 → Find Grouped GM" · H: 15 s

N046 · Let us check. Total frequency N is one plus two plus one equals four. Multiply the powers: one to the power one is one; four squared is sixteen; sixteen to the power one is sixteen. One times sixteen times sixteen equals two hundred fifty-six. Since N is four, press square root twice: square root of two hundred fifty-six is sixteen, and square root of sixteen is four. Clean, exact four.

> 1 G: "N = 4 · Product = 1 × 16 × 16 = 256 · √256 = 16 → √16 = 4 ✓"

## Part 4: Harmonic Mean — Equal Rupees, Equal Distance, and Grouped HM

N047 · Now Kalpana flips to her second Lucknow sheet and hands it to Farooq. A branch customer runs a systematic investment plan — an SIP — investing a fixed ten thousand rupees every month for four months into a mutual fund whose net asset value, or NAV, moves through twenty-five, forty, fifty, and one hundred rupees.

> 1 S: Fixed-Rupee SIP Bucket diagram — ₹10,000/month into NAVs ₹25, ₹40, ₹50, ₹100

N048 · Farooq's junior officer added twenty-five, forty, fifty, and one hundred, got two hundred fifteen, divided by four, and told the customer his average purchase cost per unit was fifty-three rupees seventy-five paise. Alka shakes her head: check the actual units bought.

> 1 B: "Junior's AM = (25 + 40 + 50 + 100) ÷ 4 = ₹53.75 (Wrong!)"

N049 · When the NAV was twenty-five, ten thousand rupees bought four hundred units. At forty, it bought two hundred fifty units. At fifty, two hundred units. At one hundred, only one hundred units. Add the units: four hundred plus two hundred fifty plus two hundred plus one hundred equals nine hundred fifty units total.

> 1 B: "Units bought: 400 + 250 + 200 + 100 = 950 units"

N050 · The customer spent forty thousand rupees in total across four months and owns nine hundred fifty units. Divide forty thousand by nine hundred fifty on your calculator: the true average cost per unit is forty-two rupees eleven paise — more than eleven rupees lower than the arithmetic mean!

> 1 G: "True avg cost = ₹40,000 ÷ 950 = ₹42.11 per unit"

N051 · Why was the true cost so much lower? Because when you spend a fixed rupee amount each month, you automatically buy far more units when the price is low and far fewer units when the price is high. That exact mechanism — rupee-cost averaging — is measured by the harmonic mean.

> 1 C: definition card "Harmonic Mean (HM) = n ÷ Σ(1/x) · Reciprocal of the arithmetic mean of reciprocals"

N052 · Formally, the harmonic mean is the reciprocal of the arithmetic mean of the reciprocals of the observations: count n divided by the sum of one over each x. Let us verify it on the four NAVs right now without even knowing the monthly rupee amount.

> 1 C: Teacher Sum T4 "SIP NAVs: 25, 40, 50, 100 (equal ₹ each month) → Find HM"

N053 · Find each reciprocal on your basic calculator. One divided by twenty-five is zero point zero four. One divided by forty is zero point zero two five. One divided by fifty is zero point zero two. One divided by one hundred is zero point zero one.

> 1 B: "1/25 = 0.04 · 1/40 = 0.025 · 1/50 = 0.02 · 1/100 = 0.01"

N054 · Add the four reciprocals: zero point zero four plus zero point zero two five plus zero point zero two plus zero point zero one equals zero point zero nine five. Now divide count four by zero point zero nine five: four divided by zero point zero nine five equals forty-two point one zero five, which rounds to forty-two rupees eleven paise — identical to dividing forty thousand by nine hundred fifty.

> 1 G: "HM = 4 ÷ 0.095 = ₹42.11 ✓ (matches ₹40,000 ÷ 950)"

N055 · Now listen carefully to the mirror-image twist that catches half the exam hall. What if the customer did not invest a fixed ten thousand rupees each month, but instead bought a fixed two hundred units every month at those same NAVs? Then every NAV carries the exact same weight of two hundred units, so the average cost per unit flips straight back to the arithmetic mean of fifty-three rupees seventy-five paise.

> 1 C: decision split "Equal RUPEES each month (SIP) → Harmonic Mean · Equal UNITS each month → Arithmetic Mean"

N056 · The exact same split governs speed, distance, and time. Suppose Gomti Bank's cash van drives from Lucknow to Barabanki and returns along the exact same road — equal distance each way — going out at one speed and coming back at another. Because the van spends more hours crawling at the slower speed, the true average speed is the harmonic mean.

> 1 S: Lucknow–Barabanki cash-van loop — equal distance out and back

N057 · For just two positive values a and b — like an outward speed and a return speed — the harmonic mean simplifies to a fast shortcut you can punch in two taps: two times a times b, divided by a plus b.

> 1 C: shortcut card "Two-value HM shortcut: HM = (2 × a × b) ÷ (a + b)"

N058 · And if instead the cash van drove for equal time — say two hours at the first speed and two hours at the second speed — then time is fixed, not distance, so the average speed flips back to the simple arithmetic mean.

> 1 N: "Equal DISTANCE → Harmonic Mean · Equal TIME → Arithmetic Mean"

N059 · Your turn at the desk. Gomti Bank's cash van travels from Lucknow to Barabanki at forty kilometres per hour and returns the same distance at sixty kilometres per hour. Find the average speed for the round trip, and check it using both the reciprocal formula and the two-value shortcut.

> 1 C: Learner Sum L4 "Outward: 40 km/h · Return (same distance): 60 km/h → Find round-trip average speed" · H: 10 s

N060 · Let us check. Using the two-value shortcut: two times forty times sixty is four thousand eight hundred; divide by forty plus sixty, which is one hundred, giving forty-eight kilometres per hour. Check with reciprocals: one over forty is zero point zero two five, one over sixty is zero point zero one six six seven; sum is zero point zero four one six seven; two divided by that sum is forty-eight kilometres per hour — always below the arithmetic mean of fifty.

> 1 G: "HM = (2 × 40 × 60) ÷ (40 + 60) = 4,800 ÷ 100 = 48 km/h ✓"

N061 · Now let us add frequencies to the harmonic mean, because grouped harmonic mean has also turned up in a past exam. When each value x occurs f times, instead of adding one over x, you add frequency divided by x for every row, and divide total frequency N by that sum.

> 1 C: formula card "Grouped HM = N ÷ Σ(f / x), where N = Σf"

N062 · Let us solve one together on the board. Value ten appears twice, value twenty appears four times, and value forty appears four times. Find the grouped harmonic mean.

> 1 C: Teacher Sum T5 table "x: 10, 20, 40 | f: 2, 4, 4 · N = 10 → Find Grouped HM"

N063 · Step one: total frequency N is two plus four plus four equals ten. Step two: compute frequency divided by x for each row. Two divided by ten is zero point two zero. Four divided by twenty is zero point two zero. Four divided by forty is zero point one zero.

> 1 B: "N = 10 · f/x rows: 2/10 = 0.20 · 4/20 = 0.20 · 4/40 = 0.10"

N064 · Step three: add the f-over-x column: zero point two zero plus zero point two zero plus zero point one zero equals zero point five zero. Step four: divide N by that sum: ten divided by zero point five zero equals twenty.

> 1 G: "Grouped HM = 10 ÷ 0.50 = 20 ✓"

N065 · Just like the geometric mean, harmonic mean hits a hard wall if any value is zero: one divided by zero is undefined, so harmonic mean cannot be computed when any observation is zero, nor when a series mixes positive and negative values. And notice its bias: taking reciprocals gives the heaviest weight to the smallest values, pulling harmonic mean below both geometric and arithmetic mean.

> 1 C: limitation card "HM limitation: Undefined if any value is 0 (1/0) or mixed positive & negative · Heaviest weight on smallest values"

N066 · Hold onto this third memory line: fixed rupees or fixed distance means harmonic; fixed units or fixed time means arithmetic.

> 1 C: hook card 3 "Fixed rupees or fixed distance means Harmonic; fixed units or fixed time means Arithmetic"

N067 · Your turn on a grouped harmonic mean table on the board. Value two has frequency two, value four has frequency four, and value eight has frequency four. Compute the grouped harmonic mean.

> 1 C: Learner Sum L5 table "x: 2, 4, 8 | f: 2, 4, 4 → Find Grouped HM" · H: 15 s

N068 · Let us check row by row. Total frequency N is two plus four plus four equals ten. Now compute f divided by x: two divided by two is one point zero; four divided by four is one point zero; four divided by eight is zero point five. Add them: one plus one plus zero point five equals two point five. Divide ten by two point five, and you get an exact harmonic mean of four.

> 1 G: "N = 10 · Σ(f/x) = 1.0 + 1.0 + 0.5 = 2.5 · HM = 10 ÷ 2.5 = 4 ✓"

## Part 5: The Three-Mean Ladder — AM ≥ GM ≥ HM and GM² = AM × HM

N069 · Alka puts all three averages from Lucknow's sheets side by side on the whiteboard and draws a vertical three-step ladder. For any set of positive numbers, arithmetic mean sits at the top, geometric mean sits in the middle, and harmonic mean sits at the base.

> 1 S: Three-Mean Ladder — Top: AM · Middle: GM · Base: HM ("AM ≥ GM ≥ HM")

N070 · Look back at the numbers we just calculated and see the ladder hold every single time. On the four-year NRI growth factors, arithmetic mean was above geometric mean. On the SIP NAVs of twenty-five, forty, fifty, and one hundred, arithmetic mean was fifty-three point seven five, geometric mean works out to forty-seven point two nine, and harmonic mean was forty-two point one one.

> 1 B: "SIP NAVs (25, 40, 50, 100): AM 53.75 > GM 47.29 > HM 42.11 ✓"

N071 · Wait — notice the greater-than-or-equal-to sign on the ladder. When do all three rungs collapse into one single point so that AM equals GM equals HM? Take a moment to think before I say it.

> 1 N: "When does AM = GM = HM?" · H: 5 s

N072 · Only when every single observation in the dataset is identical. If four months all have the exact same NAV of fifty, the arithmetic mean is fifty, the geometric mean is fifty, and the harmonic mean is fifty. The moment even two observations differ, the strict inequality kicks in: AM is strictly greater than GM, which is strictly greater than HM.

> 1 G: "All values identical → AM = GM = HM · Any spread → AM > GM > HM"

N073 · Now comes the single most tested numerical identity in this entire topic — tested repeatedly in past exam questions. When you have exactly two positive numbers a and b, multiplying their arithmetic mean by their harmonic mean gives the exact square of their geometric mean.

> 1 C: formula card "For TWO positive numbers a and b: GM² = AM × HM · so GM = √(AM × HM)"

N074 · Watch how cleanly that algebra works in one breath. Arithmetic mean is a plus b over two. Harmonic mean is two times a times b over a plus b. Multiply them: the two cancels the two, the a plus b cancels the a plus b, and all that remains is a times b — which is literally GM squared!

> 1 B: "[(a+b)/2] × [2ab/(a+b)] = ab = (√(ab))² = GM² ✓"

N075 · That one equation unlocks three exam question types instantly. Given AM and HM, multiply them and press square root to find GM. Given AM and GM, square GM and divide by AM to find HM. Given GM and HM, square GM and divide by HM to find AM.

> 1 C: 3-way rearrangement card "GM = √(AM × HM) · HM = (GM × GM) ÷ AM · AM = (GM × GM) ÷ HM"

N076 · Let us work a teacher sum together. For two positive numbers, the arithmetic mean is thirty-two and the harmonic mean is eighteen. Find the geometric mean.

> 1 C: Teacher Sum T6 "Two positive numbers: AM = 32 · HM = 18 → Find GM"

N077 · Multiply thirty-two by eighteen on your basic calculator: you get five hundred seventy-six. Press the square-root key once: the square root of five hundred seventy-six is twenty-four. Quick ladder check: thirty-two is greater than twenty-four, which is greater than eighteen — AM, GM, HM sit in exact order.

> 1 G: "GM = √(32 × 18) = √576 = 24 · Ladder: 32 > 24 > 18 ✓"

N078 · And just to see the real numbers sitting behind that clean identity, the two positive numbers whose arithmetic mean is thirty-two and harmonic mean is eighteen are ten point eight three and fifty-three point one seven. Check them: add ten point eight three and fifty-three point one seven to get sixty-four, divide by two for thirty-two; multiply them for five hundred seventy-six, square root for twenty-four.

> 1 N: "Underlying pair: a ≈ 10.83, b ≈ 53.17 → (a+b)/2 = 32, √(ab) = 24 ✓"

N079 · One vital caution before your practice sum: the exact identity GM squared equals AM times HM holds strictly for two positive numbers. For three or more numbers, the ladder AM greater than or equal to GM greater than or equal to HM still holds always, but GM squared is no longer guaranteed to equal AM times HM.

> 1 C: caution box "AM ≥ GM ≥ HM: ALWAYS (any n) · GM² = AM × HM: EXACT ONLY FOR n = 2"

N080 · Your turn on the reverse direction. For two positive numbers, the arithmetic mean is thirty and the geometric mean is twenty-four. Find the harmonic mean on your basic calculator — remember, no x-squared key needed, just multiply twenty-four by twenty-four.

> 1 C: Learner Sum L6 "Two positive numbers: AM = 30 · GM = 24 → Find HM" · H: 10 s

N081 · Let us check. Twenty-four times twenty-four equals five hundred seventy-six. Divide five hundred seventy-six by thirty: you get nineteen point two zero. Ladder check: thirty is greater than twenty-four, which is greater than nineteen point two zero — and the two underlying numbers happen to be exact whole numbers, twelve and forty-eight.

> 1 G: "HM = (24 × 24) ÷ 30 = 576 ÷ 30 = 19.20 · (Pair: 12 & 48) ✓"

N082 · Carry this fourth memory line with you: AM at the top, GM in the middle, HM at the base — and for two positive numbers, GM squared equals AM times HM.

> 1 C: hook card 4 "AM at the top, GM in the middle, HM at the base — and for two positive numbers, GM² = AM × HM"

## Case Study: Yamuna Grameen Bank, Dehradun

N083 · Let us step away from Lucknow and test every tool in a fresh branch setting. At Yamuna Grameen Bank's Dehradun branch, Branch Manager Naveen sits down with Treasury Officer Shilpa, Wealth Officer Manish, and Credit Officer Rekha for a five-question quarterly numbers audit.

> 1 S: Yamuna Grameen Bank, Dehradun branch — Naveen, Shilpa, Manish, and Rekha at the conference table

N084 · Question one comes from Shilpa's bond desk. The geometric mean of two positive yield-spread figures is twelve, and one of the two figures is thirty-six. Find the missing second figure.

> 1 C: Case Q1 "GM of 2 positive numbers = 12 · First number = 36 → Find second number" · H: 10 s

N085 · Since the geometric mean of two numbers is the square root of their product, square the geometric mean first: twelve times twelve equals one hundred forty-four. Divide one hundred forty-four by thirty-six, and the missing second figure is four. Check: square root of thirty-six times four is square root of one hundred forty-four, which is twelve.

> 1 G: "b = (12 × 12) ÷ 36 = 144 ÷ 36 = 4 ✓"

N086 · Question two moves to Manish's wealth desk. A Dehradun depositor invests a fixed twelve thousand rupees every month for three months into a balanced fund at NAVs of thirty rupees, forty rupees, and one hundred twenty rupees. Find the depositor's true average purchase cost per unit.

> 1 C: Case Q2 "SIP: ₹12,000/month for 3 months · NAVs: ₹30, ₹40, ₹120 → Find avg cost per unit" · H: 10 s

N087 · Equal rupees each month means harmonic mean. Compute the three reciprocals and keep five decimal places so rounding does not drift: one over thirty is zero point zero three three three three, one over forty is zero point zero two five, and one over one hundred twenty is zero point zero zero eight three three. Add them to get zero point zero six six six seven, divide three by zero point zero six six six seven, and you get forty-five rupees per unit. Check by units: four hundred plus three hundred plus one hundred equals eight hundred units for thirty-six thousand rupees — thirty-six thousand divided by eight hundred is forty-five rupees.

> 1 G: "HM = 3 ÷ (1/30 + 1/40 + 1/120) = ₹45.00 · Check: ₹36,000 ÷ 800 units = ₹45.00 ✓"

N088 · Question three is Manish's twist on the exact same three NAVs — thirty, forty, and one hundred twenty rupees. Suppose a second Dehradun client instead buys a fixed two hundred units every month regardless of price. What is this second client's average cost per unit?

> 1 C: Case Q3 "Same NAVs (₹30, ₹40, ₹120), but fixed 200 units/month → Find avg cost per unit" · H: 10 s

N089 · Fixed units each month flips you straight to the arithmetic mean. Add thirty plus forty plus one hundred twenty to get one hundred ninety, divide by three, and the average cost is sixty-three rupees thirty-three paise per unit. The near miss is reaching for forty-five rupees again out of habit — always check whether the customer fixed the rupees or fixed the units.

> 1 G: "AM = (30 + 40 + 120) ÷ 3 = ₹63.33 · Check: ₹38,000 ÷ 600 units = ₹63.33 ✓"

N090 · Question four comes from Rekha's credit portfolio. A borrower's business revenue grew by plus ten percent in year one, plus ten percent in year two, and fell by minus ten percent in year three. Starting from one lakh rupees, what is the revenue at the end of year three — and why is it not one lakh ten thousand?

> 1 C: Case Q4 "Start ₹1,00,000 · Growth: +10%, +10%, −10% → End balance after Year 3?" · H: 10 s

N091 · Multiply the growth factors: one point one zero times one point one zero times zero point nine zero equals one point zero eight nine. Multiply by one lakh rupees, and the business ends at one lakh eight thousand nine hundred rupees — not one lakh ten thousand, because the ten percent drop in year three hit the larger one lakh twenty-one thousand balance. That is a true CAGR of two point eight eight percent, not the arithmetic mean of three point three three percent.

> 1 G: "₹1,00,000 × 1.10 × 1.10 × 0.90 = ₹1,08,900 · CAGR = 2.88% ✓"

N092 · Question five closes Naveen's audit. For two positive branch efficiency ratios, the geometric mean is eighteen and the harmonic mean is twelve. Find the arithmetic mean.

> 1 C: Case Q5 "Two positive numbers: GM = 18 · HM = 12 → Find AM" · H: 10 s

N093 · Use GM squared equals AM times HM. Square eighteen: eighteen times eighteen equals three hundred twenty-four. Divide three hundred twenty-four by twelve, and you land on an exact arithmetic mean of twenty-seven. Ladder check: twenty-seven is greater than eighteen, which is greater than twelve.

> 1 G: "AM = (18 × 18) ÷ 12 = 324 ÷ 12 = 27 · Ladder: 27 > 18 > 12 ✓"

## Exam Round

N094 · Five focused exam-style checks to finish — no branch story, just clean conceptual and numerical speed.

> 1 C: banner "EXAM ROUND · 5 Questions"

N095 · Question one: for any set of distinct positive observations, which of the three mathematical means is always the largest — and under what sole condition do all three become equal?

> 1 C: Exam Q1 "Distinct positive values: largest mean? When are all three equal?" · H: 7 s

N096 · Arithmetic mean is always the largest, followed by geometric mean, with harmonic mean the smallest. All three become equal if and only if every observation in the dataset has the exact same value.

> 1 G: "Largest: AM (AM > GM > HM) · Equal only when all observations are identical ✓"

N097 · Question two: a branch data sheet lists four figures — ten, zero, twenty-five, and forty. Can you compute the geometric mean and the harmonic mean of this series? Explain why or why not in one line each.

> 1 C: Exam Q2 "Data: 10, 0, 25, 40 → Can GM and HM be computed?" · H: 7 s

N098 · Neither works meaningfully. Geometric mean collapses to zero because multiplying by zero wipes out the product, and harmonic mean is undefined because one divided by zero cannot be computed.

> 1 G: "GM collapses to 0 · HM undefined (1 ÷ 0) → Neither valid when data contain 0 ✓"

N099 · Question three: find the geometric mean of four numbers — two, four, eight, and sixteen — using only the square-root key on your basic calculator.

> 1 C: Exam Q3 "Find GM of 2, 4, 8, 16 using only √" · H: 10 s

N100 · Multiply all four: two times four is eight, times eight is sixty-four, times sixteen is one thousand twenty-four. Since there are four numbers, press square root twice: square root of one thousand twenty-four is thirty-two, and square root of thirty-two is five point six six.

> 1 G: "2 × 4 × 8 × 16 = 1,024 → √1,024 = 32 → √32 = 5.66 ✓"

N101 · Question four: for two positive numbers, the arithmetic mean is fifty and the harmonic mean is eighteen. Find their geometric mean.

> 1 C: Exam Q4 "Two positive numbers: AM = 50 · HM = 18 → Find GM" · H: 10 s

N102 · Multiply fifty by eighteen to get nine hundred. Press square root once: the square root of nine hundred is exactly thirty. Ladder check: fifty is greater than thirty, which is greater than eighteen.

> 1 G: "GM = √(50 × 18) = √900 = 30 · Ladder: 50 > 30 > 18 ✓"

N103 · Question five — a quick sanity check that saves marks in multiple-choice questions. A student claims that the harmonic mean of twelve, sixteen, twenty, and twenty-four is twenty-five. Without touching your calculator, spot why twenty-five is impossible.

> 1 C: Exam Q5 "Data: 12, 16, 20, 24 · Student claims HM = 25 → Why impossible?" · H: 5 s

N104 · Two instant alarms ring at once: first, every average must lie inside the range of the data, and twenty-five sits above the maximum value of twenty-four; second, the arithmetic mean of twelve, sixteen, twenty, and twenty-four is eighteen, and harmonic mean can never exceed the arithmetic mean. The true harmonic mean is sixteen point eight four.

> 1 G: "Impossible: HM must lie within [12, 24] and HM ≤ AM (18) · True HM = 16.84 ✓"

## Close

N105 · Before we close the Lucknow desk, four big tools carried this whole class. Pull all four names back from memory first.

> 1 S: 4-branch Mind Map with "GM & HM" at centre · H: 8 s

N106 · First, geometric mean and CAGR for compounding growth over years, plus grouped geometric mean with frequencies. Second, the twelve-press basic-calculator method for finding any nth root without a log table. Third, harmonic mean for fixed-rupee purchases and equal-distance speeds, plus grouped harmonic mean. Fourth, the three-mean ladder AM greater than or equal to GM greater than or equal to HM, and GM squared equals AM times HM for two positive numbers.

> 1 M: reveal 4 nodes "GM & CAGR" · "12-Press Any Root" · "Harmonic Mean" · "AM ≥ GM ≥ HM & GM² = AM × HM"

N107 · Keep our four memory lines close. Growth multiplies — add one, multiply, take the root, then drop one. Twelve roots, minus one, divide by n, add one, twelve squares. Fixed rupees or fixed distance means harmonic; fixed units or fixed time means arithmetic. AM at the top, GM in the middle, HM at the base — and for two positive numbers, GM squared equals AM times HM.

> 1 C: 4-hook summary card

N108 · One quick desk sum before we meet again: Gomti Bank's cash van drives an equal distance out at thirty kilometres per hour and back at sixty kilometres per hour. Work out the round-trip average speed on your basic calculator.

> 1 C: homework card "Equal distance: 30 km/h out · 60 km/h back → Round-trip avg speed?" · C: "You can now (A3.3–A3.4): Compute GM, CAGR & grouped GM · Find any root via 12-press method · Compute HM & grouped HM · Apply AM ≥ GM ≥ HM & GM² = AM × HM"

N109 · Kalpana folds her brochure and nods — Lucknow now has all three mathematical means under control. Then she raises one last eyebrow: what if a single ultra-wealthy depositor walks into the branch and drags the arithmetic mean sky-high, and what you really want is the middle customer in the queue or the most common deposit slab at the counter?

> 1 S: preview card "Next class (A05): Median, Quartiles & Mode — Positional Averages"

N110 · Keep that grow-with-geometric, fixed-rupee-with-harmonic habit at your desk, and I will see you at Lucknow next time for the middle customer and the busiest counter.

> 1 S: closing card with Growth-Factor Chain + Three-Mean Ladder
