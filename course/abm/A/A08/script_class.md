# ABM · Module A · Lesson A08 — Skewness and kurtosis

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.1 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A08_r1.md`), corrected by Claude; every sum checked · blind listening r1 asked
- Syllabus: A3.11. Facts with opened sources: `gemini_ABM_SCRIPT_A08_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Brahmaputra Bank, Guwahati: Bimal, Anwesha, Tapan.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Set your notebook beside Dheeraj at Gomti Bank's Lucknow branch, where he has just finished checking last class's equity-fund homework. Both funds shared a twenty-five per cent coefficient of variation: Fund One averaged twelve per cent, so its standard deviation came to three per cent, while Fund Two averaged sixteen per cent, so its standard deviation came to four per cent.

> 1 C: A07 homework check card "CV = 25% · Fund 1 Mean = 12% → SD = 3% · Fund 2 Mean = 16% → SD = 4%"

N002 · Before Dheeraj can close the file, Kalpana drops two one-page loan-loss sheets on Alka's desk. Both sheets show the same average loan loss of twenty-four lakh rupees, and the same standard deviation of six lakh rupees — yet Kalpana marks only the second sheet in red ink.

> 1 S: split branch card "Portfolio A: Mean ₹24L, SD ₹6L" vs "Portfolio B: Mean ₹24L, SD ₹6L (Flagged in Red)"

N003 · Alka asks why two portfolios with identical mean and identical spread can carry totally different risk. Kalpana turns the page to the shape curves: Portfolio A sits evenly balanced around twenty-four lakh, while Portfolio B hides a long thin tail of jumbo defaults stretching far to the right.

> 1 S: dual curve silhouette "Balanced Bell (Portfolio A)" vs "Right-Tail Loss Curve (Portfolio B)"

N004 · Averages tell us where the centre sits, and standard deviation tells us how wide the spread is, yet neither number reveals whether a curve tilts to one side or spikes sharply in the middle. Today we measure both parts of distribution shape: skewness for sideways tilt, and kurtosis for peak and tail heaviness.

> 1 C: lesson goal card "Today (A3.11): Diagnose Skewness (Pearson, Bowley, Moments) & Kurtosis (β₂, Excess Kurtosis, 3 Peak Shapes)"

## Part 1: Skewness and the Three Pictures of Tilt

N005 · Skewness simply means lack of symmetry — how much a frequency curve leans away from a balanced mirror image. Remember one plain memory cue so you never mix up today's two big words: skewness starts with S for sideways tilt, while kurtosis measures the peak and the weight in the tails.

> 1 C: contrast strip "Skewness = Sideways tilt (asymmetry) · Kurtosis = Peak sharpness & tail heaviness"

N006 · Let us put the three pictures of tilt on the board, one at a time, each tied to a real desk at Lucknow. Picture one is a symmetrical curve: fold it straight down the middle and both halves match like a mirror. On this curve, the arithmetic mean, the median, and the mode sit at the same point, so skewness is zero.

> 1 S: Picture 1 — Symmetrical Bell Curve "Mean = Median = Mode · Sk = 0"

N007 · Where does Farooq see a balanced curve at Lucknow? Look at routine cash-counter service times on a normal weekday: most tokens clear right around four minutes, with roughly equal small counts clearing faster at two minutes or slower at six minutes.

> 1 C: branch tag on Picture 1 "Lucknow Cash Counter: Routine token times balanced around 4 min"

N008 · Now clear Picture one and bring up Picture two: a positively skewed curve, also called right-skewed. Watch carefully where the hump sits and where the tail goes: the big hump — the bulk of the borrowers — sits on the left, while a few extreme high values pull a long thin tail out to the right.

> 1 S: Picture 2 — Positively (Right) Skewed Curve "Bulk on LEFT · Long tail on RIGHT · Mode < Median < Mean"

N009 · Because those few jumbo values pull the arithmetic mean furthest toward the right tail while the mode stays at the tall peak on the left, the three averages always line up in one fixed order for positive skewness: mean is greater than median, and median is greater than mode. At Lucknow, Alka's home-loan and default-loss sheets look just like this — most accounts are modest on the left, while a handful of huge defaults stretch the right tail.

> 1 C: branch tag on Picture 2 "Lucknow Home Loans & Loss Book: Mean > Median > Mode · Bulk sits on LEFT"

N010 · Hold one exam warning right beside Picture two, because many officers lose easy marks here: skewness is always named after the long tail, never after the hump. So in a positively skewed distribution, the tail stretches to the right, and the bulk of the observations sits on the left side of the mean.

> 1 C: warning strip "Named after the LONG TAIL, never the hump · Positive skew = Tail Right, Bulk LEFT"

N011 · Now bring up Picture three: a negatively skewed curve, also called left-skewed. Here the tall hump — the bulk of the observations — piles up on the right side, while a few unusually low values stretch a long tail out to the left.

> 1 S: Picture 3 — Negatively (Left) Skewed Curve "Long tail on LEFT · Bulk on RIGHT · Mean < Median < Mode"

N012 · Those low outliers drag the arithmetic mean down to the left of the median, leaving the mode highest on the right, so the order flips completely: mean is less than median, and median is less than mode. At Lucknow, Dheeraj sees this exact curve in retail borrower credit scores — most salaried applicants cluster high on the right, while a small tail of delinquent borrowers pulls far to the left.

> 1 C: branch tag on Picture 3 "Lucknow Retail Credit Scores: Mean < Median < Mode · Bulk sits on RIGHT"

N013 · Let us check that rule with one quick pause before we pick up the calculator. Suppose a branch's deposit curve has a mean of forty-two thousand rupees and a median of forty-eight thousand rupees — is that curve positively skewed or negatively skewed, and which side holds the bulk of the accounts?

> 1 C: check card "Mean = ₹42,000 · Median = ₹48,000 → Skew direction & bulk side?" · H: 7 s

N014 · Negatively skewed, with the bulk of the accounts sitting on the right. Because the mean of forty-two thousand sits below the median of forty-eight thousand, a left tail of small balances is pulling the average down while most accounts pile up on the higher right side.

> 1 C: answer badge "Mean < Median → Negatively (Left) Skewed · Bulk on RIGHT"

## Part 2: Karl Pearson's Skewness — From Mode and From Median

N015 · A picture tells Alka the direction of tilt, yet Regional Office wants a single unit-free number to compare two branches with different loan sizes. Karl Pearson built the first relative measure of skewness by taking the gap between the mean and the mode, and dividing it by the standard deviation.

> 1 C: formula card "Karl Pearson's Skewness (Mode): Sk₁ = (Mean − Mode) ÷ SD"

N016 · Dividing by the standard deviation strips away rupees or percentages, leaving a pure score. When mean exceeds mode, the numerator is positive and the curve is positively skewed; when mean is below mode, the numerator turns negative and the curve is negatively skewed; when they match, skewness is zero.

> 1 C: sign key "Sk₁ > 0 Positive · Sk₁ = 0 Symmetrical · Sk₁ < 0 Negative"

N017 · Let us work one Lucknow MSME loan sheet together on our basic calculator. Dheeraj gives us three clean figures: arithmetic mean is thirty-six lakh, mode is thirty lakh, and standard deviation is eight lakh. Find Karl Pearson's coefficient of skewness.

> 1 C: worked problem "Lucknow MSME Book: Mean = 36L · Mode = 30L · SD = 8L → Find Sk₁"

N018 · Press the keys one step at a time: type thirty-six, minus, thirty, equals — the screen shows six. Now press divide by eight, equals — the screen reads zero point seven five. Because it is plus zero point seven five, Lucknow's MSME book is positively skewed with a right tail of larger loans.

> 1 M: calculator steps "36 − 30 = 6" → "6 ÷ 8 = +0.75 (Positively skewed)"

N019 · Let us check that sum a second way by working backwards to the mean: multiply zero point seven five by eight to get six, then add the mode of thirty to get thirty-six — back to our exact mean.

> 1 C: Method 2 check "Mode + (Sk₁ × SD) = 30 + (0.75 × 8) = 36 = Mean ✓"

N020 · Now your turn on Farooq's gold-loan desk, with three clean numbers: arithmetic mean is forty lakh, mode is forty-six lakh, and standard deviation is twelve lakh. Compute Karl Pearson's coefficient of skewness and name the direction of tilt.

> 1 C: learner check "Mean = 40L · Mode = 46L · SD = 12L → Find Sk₁ & direction" · H: 10 s

N021 · On your calculator: type forty, minus, forty-six, equals — minus six. Divide by twelve, equals — minus zero point five zero. The minus sign confirms negative skew: most gold loans sit higher on the right, with a small left tail of tiny tickets pulling the average down. Double-check: forty-six plus negative zero point five zero times twelve gives forty-six minus six, which equals forty.

> 1 M: solution "40 − 46 = −6 → −6 ÷ 12 = −0.50 (Negatively skewed) · Check: 46 − 6 = 40 ✓"

N022 · Now Alka raises a real branch problem: what if a deposit table has two tied peaks — bimodal — so the mode is ill-defined? Remember the estimate from an earlier class, that mean minus mode is roughly three times mean minus median. Karl Pearson plugged that straight in to build the median version: three times the gap mean minus median, divided by the standard deviation.

> 1 C: formula card "Karl Pearson's Skewness (Median): Sk₂ = 3(Mean − Median) ÷ SD · Bounds: −3 to +3"

N023 · Notice the bounds of this median formula: it always lies between minus three and plus three. On a basic left-to-right calculator, never press three times mean minus median straight through — always subtract median from mean first, hit equals, then multiply by three, and divide by standard deviation.

> 1 C: calculator order warning "Always compute (Mean − Median) = first, then × 3 =, then ÷ SD ="

N024 · Let us work one forward sum from Kalpana's regional sheet: arithmetic mean is fifty-four lakh, median is fifty-one lakh, and standard deviation is nine lakh. Subtract first: fifty-four minus fifty-one equals three. Multiply by three equals nine. Divide by nine equals plus one point zero zero — clearly right-skewed.

> 1 M: worked sum "54 − 51 = 3 → × 3 = 9 → ÷ 9 = +1.00 (Positively skewed)"

N025 · Past exams often turn this exact formula backwards: they give you Karl Pearson's median skewness, the median, and the standard deviation, and ask you to solve for the missing arithmetic mean. Let us work one backwards together before you try one yourself.

> 1 C: reverse problem card "Sk₂ = +0.5 · Median = 64 · SD = 12 → Find Mean"

N026 · Suppose a branch portfolio has skewness plus zero point five, median sixty-four, and standard deviation twelve. Undo the formula in reverse order on your basic calculator: type zero point five times twelve equals six. Then press divide by three equals two. That means mean minus sixty-four equals plus two, so press plus sixty-four equals sixty-six.

> 1 M: calculator steps "0.5 × 12 = 6 → ÷ 3 = 2 → + 64 = 66 (Mean)"

N027 · Plug sixty-six back in as our second check: sixty-six minus sixty-four is two, times three is six, divided by twelve is plus zero point five. That matches cleanly, and because skewness is positive, the mean of sixty-six sits above the median of sixty-four.

> 1 C: Method 2 check "3 × (66 − 64) ÷ 12 = 6 ÷ 12 = +0.5 ✓"

N028 · Now you solve a backwards sum on your own calculator: a branch's credit-card balance series has Karl Pearson's skewness minus zero point six, median fifty, and standard deviation ten. Find the arithmetic mean.

> 1 C: learner check "Sk₂ = −0.6 · Median = 50 · SD = 10 → Find Mean" · H: 12 s

N029 · Undo it step by step: zero point six times ten equals six, and with the minus sign that is minus six. Divide by three equals minus two. Since mean minus fifty equals minus two, add fifty to minus two — which is fifty minus two — giving a mean of forty-eight. Quick sanity check: negative skewness means the average must sit below the median of fifty, and three times the gap, forty-eight minus fifty, divided by ten is minus six over ten, or minus zero point six.

> 1 M: solution "−0.6 × 10 = −6 → ÷ 3 = −2 → 50 − 2 = 48 (Mean) · Check: 3(48 − 50) ÷ 10 = −0.6 ✓"

## Part 3: Bowley's Quartile Skewness

N030 · Next morning, Farooq brings an open-ended term-deposit table whose top slab simply reads above fifty lakh. Because an open-ended bracket has no finite midpoint, Dheeraj cannot compute an arithmetic mean or standard deviation — so Karl Pearson's formula stops dead.

> 1 C: branch trigger "Open-ended table ('Above ₹50L') → Mean & SD unavailable → Use Quartiles!"

N031 · That is where Bowley's coefficient of skewness steps in, using only the three quartiles we built earlier: Q-one, Q-two which is the median, and Q-three. Think of how a symmetrical curve behaves around the median: the upper gap from median to Q-three must equal the lower gap from Q-one to median.

> 1 S: Quartile Balance Bar showing Lower Gap (Q₂ − Q₁) vs Upper Gap (Q₃ − Q₂)

N032 · If the upper gap is wider than the lower gap, the curve stretches to the right and skewness is positive; if the lower gap is wider, the curve stretches to the left and skewness is negative. Bowley turns that into a clean ratio: upper gap minus lower gap, divided by upper gap plus lower gap — which simplifies to Q-three plus Q-one minus two times median, divided by Q-three minus Q-one.

> 1 C: formula card "Bowley's Skewness: Sk_B = (Q₃ + Q₁ − 2Q₂) ÷ (Q₃ − Q₁) · Bounds: −1 to +1"

N033 · Remember two useful facts about Bowley's measure: its value never goes below minus one or above plus one, and it works cleanly on open-ended tables or unequal class widths because it only looks at the middle fifty per cent of the data. Its trade-off is that it ignores the extreme twenty-five per cent at each end.

> 1 C: properties strip "Bounds: −1 ≤ Sk_B ≤ +1 · Works on open-ended tables · Uses middle 50% only"

N034 · Let us compute Bowley's skewness on Farooq's open-ended deposit sheet standing on the board: Q-one is twenty lakh, median Q-two is twenty-six lakh, and Q-three is forty lakh. Find Bowley's coefficient using the two-gap view first so the numbers stay tiny.

> 1 C: worked problem "Lucknow Open-Ended Deposits: Q₁ = 20L · Q₂ = 26L · Q₃ = 40L → Find Sk_B"

N035 · Find the upper gap: forty minus twenty-six equals fourteen. Find the lower gap: twenty-six minus twenty equals six. Subtract lower gap from upper gap for the numerator: fourteen minus six equals eight. Add both gaps — or take Q-three minus Q-one — for the denominator: forty minus twenty equals twenty. On your calculator: eight, divide by twenty, equals plus zero point four zero.

> 1 M: calculator steps "Upper gap: 40 − 26 = 14 · Lower gap: 26 − 20 = 6 · (14 − 6) ÷ (40 − 20) = 8 ÷ 20 = +0.40"

N036 · Let us verify with the direct formula as our second check: Q-three plus Q-one is forty plus twenty equals sixty; two times median is two times twenty-six equals fifty-two; sixty minus fifty-two is eight; divided by twenty gives plus zero point four zero — matching our two-gap result. The upper half stretches wider than the lower half, telling Farooq that deposit balances lean right.

> 1 C: Method 2 check "(40 + 20 − 2×26) ÷ (40 − 20) = (60 − 52) ÷ 20 = 8 ÷ 20 = +0.40 ✓"

N037 · Your turn on a second branch deposit tier with three clean quartiles: Q-one is fifteen lakh, median Q-two is twenty-seven lakh, and Q-three is thirty-five lakh. Find Bowley's coefficient of skewness and state whether the tilt is positive or negative.

> 1 C: learner check "Q₁ = 15L · Q₂ = 27L · Q₃ = 35L → Find Sk_B & direction" · H: 15 s

N038 · Work the two gaps cleanly: upper gap is thirty-five minus twenty-seven equals eight; lower gap is twenty-seven minus fifteen equals twelve. Numerator is eight minus twelve equals minus four. Denominator is thirty-five minus fifteen equals twenty. On your calculator: four, divide by twenty, equals zero point two zero, and with the minus sign that is minus zero point two zero — negatively skewed. Direct-formula check: thirty-five plus fifteen is fifty, minus two times twenty-seven which is fifty-four gives minus four, divided by twenty gives minus zero point two zero.

> 1 M: solution "Upper = 8, Lower = 12 → (8 − 12) ÷ 20 = −4 ÷ 20 = −0.20 (Negatively skewed) ✓"

## Part 4: Skewness From Moments — and the Beta-One Sign Trap

N039 · Karl Pearson and Bowley use averages or quartiles, while risk teams also measure shape from central moments, which simply average the squared, cubed, or fourth power gaps from the mean. You already know the second central moment, called mu-two: it is simply the variance, or standard deviation squared.

> 1 C: moments ladder "μ₁ = 0 (always) · μ₂ = σ² (Variance) · μ₃ = avg of (X − Mean)³ · μ₄ = avg of (X − Mean)⁴"

N040 · Notice what happens when you cube each deviation from the mean to get the third central moment, mu-three. Squaring wipes out minus signs, whereas cubing preserves them: positive gaps stay positive and negative gaps stay negative. So for any perfectly symmetrical distribution, every odd central moment — including mu-three — equals zero.

> 1 C: odd-moment rule "Symmetrical curve → μ₃ = 0 · Positive skew → μ₃ > 0 · Negative skew → μ₃ < 0"

N041 · Karl Pearson defined the moment coefficient of skewness, called beta-one, by squaring the third central moment and dividing by the cube of the second central moment: beta-one equals mu-three squared divided by mu-two cubed.

> 1 C: formula card "Moment Skewness: β₁ = μ₃² ÷ μ₂³ · γ₁ = ±√β₁ = μ₃ ÷ σ³ (sign from μ₃)"

N042 · Watch the sharpest trap in moment skewness: look closely at beta-one. Because mu-three is squared in the numerator and mu-two is a positive variance cubed in the denominator, beta-one can never be negative — it is always zero or positive.

> 1 C: trap banner "TRAP: β₁ is a square (always ≥ 0) — NEVER read direction from β₁! Always read sign from μ₃."

N043 · So how do you know whether a distribution is positively or negatively skewed when given moments? Always look at the sign of the third central moment, mu-three — never at beta-one. If you take the square root of beta-one and attach the sign of mu-three, you get gamma-one, which equals mu-three divided by standard deviation cubed.

> 1 C: sign rule "Direction comes ONLY from μ₃ · γ₁ carries the exact sign of μ₃"

N044 · Let us work one moment-skewness sum on a basic calculator with no square or cube key. Kalpana's risk printout gives two central moments: mu-two equals four, and mu-three equals minus sixteen. Find beta-one, find gamma-one, and classify the skewness.

> 1 C: worked problem "Given μ₂ = 4 · μ₃ = −16 → Find β₁, γ₁ & skew direction"

N045 · First compute the numerator mu-three squared. Ignore the minus sign because a negative times a negative is positive: type sixteen times sixteen equals two hundred fifty-six, and jot that down. Next compute the denominator mu-two cubed: type four times four times four equals sixty-four. Now divide two hundred fifty-six by sixty-four: you get four point zero zero.

> 1 M: calculator steps "16 × 16 = 256 (μ₃²) · 4 × 4 × 4 = 64 (μ₂³) · 256 ÷ 64 = 4.00 (β₁)"

N046 · Now read the direction carefully: beta-one is plus four, yet mu-three is minus sixteen — negative. Therefore the distribution is negatively skewed, and gamma-one is minus square root of four, which is minus two point zero zero.

> 1 C: verdict badge "β₁ = 4.00 · μ₃ = −16 < 0 → Negatively Skewed (γ₁ = −2.00)"

N047 · Let us verify via standard deviation as our second check: since mu-two is four, standard deviation is square root of four, which is two. Standard deviation cubed is two times two times two, equals eight. Divide mu-three minus sixteen by eight to get gamma-one equals minus two, and minus two squared gives beta-one equals four — matching our first result.

> 1 C: Method 2 check "σ = √4 = 2 → σ³ = 8 → γ₁ = −16 ÷ 8 = −2.00 → β₁ = (−2)² = 4.00 ✓"

N048 · Your turn on the basic calculator: a branch loss series has second central moment mu-two equal to nine, and third central moment mu-three equal to minus twenty-seven. Calculate beta-one, state the direction of skewness, and give gamma-one. Stop the video if you need longer.

> 1 C: learner check "μ₂ = 9 · μ₃ = −27 → Find β₁, direction & γ₁" · H: 15 s

N049 · Step by step on the calculator: mu-three squared is twenty-seven times twenty-seven equals seven hundred twenty-nine. Mu-two cubed is nine times nine equals eighty-one, times nine equals seven hundred twenty-nine. Divide seven hundred twenty-nine by seven hundred twenty-nine to get beta-one equal to one point zero zero. Because mu-three is minus twenty-seven, the distribution is negatively skewed, and gamma-one is minus one point zero zero. Quick check via standard deviation: square root of nine is three, three cubed is twenty-seven, and minus twenty-seven divided by twenty-seven is minus one.

> 1 M: solution "27×27 = 729 · 9×9×9 = 729 · β₁ = 1.00 · μ₃ < 0 → Negatively Skewed (γ₁ = −1.00) ✓"

## Part 5: Kurtosis — The Three Pictures of Peak and Beta-Two

N050 · Now Alka asks the second shape question: what if two portfolios are both perfectly symmetrical — zero skewness — and have the same variance, yet one still blows up during a sudden market shock? That is what kurtosis measures: how sharply peaked the centre is and how heavy the tails are compared to a normal bell curve.

> 1 S: transition card "Skewness = Sideways Tilt · Now: Kurtosis = Peak Sharpness & Tail Weight"

N051 · Notice the clean numbering: beta-one and gamma-one belonged to skewness, and now beta-two and gamma-two belong to kurtosis — Karl Pearson defined beta-two as the fourth central moment, mu-four, divided by the square of the second central moment, mu-two squared. Because mu-two is variance — standard deviation squared — squaring mu-two gives standard deviation to the fourth power, so beta-two is also written as mu-four divided by standard deviation to the fourth power.

> 1 C: formula card "Karl Pearson's Kurtosis: β₂ = μ₄ ÷ μ₂² = μ₄ ÷ σ⁴ · Excess Kurtosis (γ₂) = β₂ − 3"

N052 · Catch two favourite exam traps right inside that formula. Trap one: you must square mu-two in the denominator — dividing mu-four by plain mu-two without squaring leaves the wrong units and gives a wildly inflated answer. Trap two: the benchmark for a normal bell curve is beta-two equal to three, never zero. Zero is the benchmark only for excess kurtosis, called gamma-two, which is beta-two minus three.

> 1 C: dual trap card "Trap 1: Always SQUARE μ₂ (μ₂ × μ₂) · Trap 2: Normal β₂ = 3 (Excess Kurtosis β₂ − 3 = 0)"

N053 · Now let us place the three pictures of peak on the board, one at a time, each tied to a real Lucknow banking pattern. Picture one is a mesokurtic curve — meso means middle. It has the benchmark normal shape, with beta-two equal to three and excess kurtosis equal to zero. Think of daily ATM cash withdrawals across a quiet month: steady around the normal bell, neither too spiky nor too flat.

> 1 S: Picture 1 — Mesokurtic Curve "β₂ = 3 · Excess = 0 · Normal benchmark (Lucknow daily ATM cash)"

N054 · Now let us move from the normal curve to the second shape: a leptokurtic curve. Remember lepto like leaping tall and thin. Its peak rises sharper and taller than the normal bell, and for bankers it carries heavier and fatter tails. Here beta-two is greater than three and excess kurtosis is positive. At the branch and treasury desk, daily bond-yield swings and crisis credit losses are leptokurtic: quiet near the centre on most days, yet carrying rare extreme tail shocks.

> 1 S: Picture 2 — Leptokurtic Curve "β₂ > 3 · Excess > 0 · Tall peak & FAT tails (Treasury shocks / crisis losses)"

N055 · Now bring up Picture three: a platykurtic curve — remember platy like a flat plate. Its top is flatter and broader than the normal bell, with thinner tails. Here beta-two is less than three, and excess kurtosis is negative. Think of evenly spread retail fixed-deposit maturities across one to five years: balances sit broadly across the middle with very few extreme surprises.

> 1 S: Picture 3 — Platykurtic Curve "β₂ < 3 · Excess < 0 · Flat top & thin tails (Spread-out FD maturities)"

N056 · Let us work one kurtosis sum on the basic calculator, using no square key. Suppose Kalpana's bond-return sheet gives second central moment mu-two equal to five, and fourth central moment mu-four equal to ninety-five. Find beta-two, find excess kurtosis, and classify the curve.

> 1 C: worked problem "Given μ₂ = 5 · μ₄ = 95 → Find β₂, Excess Kurtosis & curve type"

N057 · First square mu-two by multiplying it by itself: type five times five equals twenty-five. Now divide mu-four by that denominator: type ninety-five divided by twenty-five equals three point eight zero. Subtract three for excess kurtosis: press minus three equals plus zero point eight zero. Because beta-two is above three, this curve is leptokurtic and warns Alka of heavy tail-shock risk.

> 1 M: calculator steps "5 × 5 = 25 (μ₂²) · 95 ÷ 25 = 3.80 (β₂) · 3.80 − 3 = +0.80 → Leptokurtic"

N058 · Let us verify a second way: if someone forgot to square mu-two and divided ninety-five by five, they would get nineteen — an immediate red flag. Checking backwards: three point eight zero times twenty-five equals ninety-five, confirming our exact numerator.

> 1 C: Method 2 check "β₂ × μ₂² = 3.80 × 25 = 95 = μ₄ ✓ (Don't forget to square μ₂!)"

N059 · Your turn on the calculator, and pause the video if you need a moment. A branch deposit flow series has second central moment mu two equal to six, and fourth central moment mu four equal to ninety. Calculate beta two, find the excess kurtosis, and classify the peak shape.

> 1 C: learner check "μ₂ = 6 · μ₄ = 90 → Find β₂, Excess Kurtosis & shape" · H: 18 s

N060 · Square mu-two first: six times six equals thirty-six. Divide ninety by thirty-six: equals two point five zero. Subtract three: minus zero point five zero. Because beta-two of two point five zero is below three — and excess kurtosis is negative — the curve is platykurtic, meaning a flatter peak with thinner tails. Back-check: two point five zero times thirty-six equals ninety.

> 1 M: solution "6 × 6 = 36 → 90 ÷ 36 = 2.50 (β₂) → 2.50 − 3 = −0.50 → Platykurtic · Check: 2.5 × 36 = 90 ✓"

## Part 6: Branch Case Study — Brahmaputra Bank, Guwahati

N061 · Let us step out of Lucknow for a five-question treasury case at Brahmaputra Bank's Guwahati branch. Branch Manager Bimal, Risk Officer Anwesha, and Treasury Officer Tapan are auditing two short-term bond funds — Fund Alpha and Fund Beta — before the quarterly asset-liability committee meeting.

> 1 S: Guwahati Case Title "Brahmaputra Bank, Guwahati · Bimal, Anwesha & Tapan · Two-Fund Shape Audit"

N062 · Here is the compact five-row summary for both funds, measured in basis points of daily yield change. Both funds share the same standard deviation of six basis points, which means second central moment mu-two equals thirty-six for both. Fund Alpha has mean twenty, median eighteen, and fourth central moment mu-four equal to four thousand five hundred thirty-six. Fund Beta has mean eighteen, median twenty, and fourth central moment mu-four equal to three thousand two hundred forty.

> 1 S: board table (5 rows × 3 cols) "Metric | Fund Alpha | Fund Beta || Mean | 20 bps | 18 bps || Median | 18 bps | 20 bps || SD (σ) | 6 bps | 6 bps || μ₂ (σ²) | 36 | 36 || μ₄ | 4,536 | 3,240"

N063 · Question one for Anwesha: look at Fund Alpha's mean of twenty and median of eighteen on the board. Without touching a calculator, is Fund Alpha positively or negatively skewed, and does the bulk of its daily observations sit to the left or to the right of the mean?

> 1 C: Case Q1 "Fund Alpha: Mean = 20, Median = 18 → Skew direction & bulk side?" · H: 7 s

N064 · Positively skewed, with the bulk sitting to the left of the mean. Because the mean of twenty exceeds the median of eighteen, a right tail of high yield jumps pulls the average up while most daily readings cluster to the left. The near miss is saying the bulk sits on the right — always remember skewness is named after the tail, not the hump.

> 1 C: Q1 answer "Mean (20) > Median (18) → Positively Skewed · Bulk on LEFT (Tail on RIGHT)"

N065 · Question two: take Fund Alpha's three figures — mean twenty, median eighteen, and standard deviation six — and calculate Karl Pearson's median coefficient of skewness.

> 1 C: Case Q2 "Fund Alpha: Mean = 20 · Median = 18 · SD = 6 → Find Sk₂" · H: 10 s

N066 · Subtract median from mean first: twenty minus eighteen equals two. Multiply by three equals six. Divide by standard deviation six equals plus one point zero zero. Back-check: plus one times six divided by three is two, plus median eighteen returns mean twenty.

> 1 M: Q2 solution "(20 − 18) = 2 → × 3 = 6 → ÷ 6 = +1.00 ✓"

N067 · Question three for Tapan, and pause here for the bigger numbers. Using Fund Alpha's moments, mu two equal to thirty six and mu four equal to four thousand five hundred thirty six, calculate kurtosis beta two, state the excess kurtosis, and classify the curve.

> 1 C: Case Q3 "Fund Alpha: μ₂ = 36 · μ₄ = 4,536 → Find β₂, Excess & shape" · H: 25 s

N068 · First square mu-two on your basic calculator: thirty-six times thirty-six equals one thousand two hundred ninety-six. Now divide four thousand five hundred thirty-six by one thousand two hundred ninety-six to get three point five zero. Subtract three for an excess kurtosis of plus zero point five zero. Because beta-two exceeds three, Fund Alpha is leptokurtic. Check via SD to the fourth power: six times six times six times six is also one thousand two hundred ninety-six, and multiplying by three point five zero returns four thousand five hundred thirty-six.

> 1 M: Q3 solution "36 × 36 = 1,296 → 4,536 ÷ 1,296 = 3.50 (β₂) · Excess = +0.50 → Leptokurtic ✓"

N069 · Question four: using that same denominator of one thousand two hundred ninety-six, compute kurtosis beta-two and excess kurtosis for Fund Beta, whose fourth central moment mu-four is three thousand two hundred forty, and name its peak shape.

> 1 C: Case Q4 "Fund Beta: μ₂² = 1,296 · μ₄ = 3,240 → Find β₂, Excess & shape" · H: 12 s

N070 · Type three thousand two hundred forty, divide by one thousand two hundred ninety-six, equals — two point five zero. Subtract three for excess kurtosis: minus zero point five zero. Since beta-two is less than three, Fund Beta is platykurtic. Back-check: two point five zero times one thousand two hundred ninety-six equals three thousand two hundred forty.

> 1 M: Q4 solution "3,240 ÷ 1,296 = 2.50 (β₂) · Excess = −0.50 → Platykurtic ✓"

N071 · Question five for Branch Manager Bimal: both funds have the same standard deviation of six basis points, yet which fund hides heavier tail-shock risk during a sudden interest-rate spike, and why?

> 1 C: Case Q5 "Same SD (6 bps) — which fund carries heavier tail-shock risk & why?" · H: 7 s

N072 · Fund Alpha. Its leptokurtic beta-two of three point five zero signals fatter tails with rare extreme swings, and its positive skew of plus one point zero zero shows those extreme swings stretch into the upper right tail — whereas platykurtic Fund Beta has thinner tails and milder extremes.

> 1 C: Q5 verdict "Fund Alpha: Leptokurtic (β₂ = 3.50, fat tails) + Positive right-tail skew (+1.00)"

## Part 7: Six Past-Exam Style Quick Checks

N073 · Before we close the notebook, six quick checks in the style of past papers. Question one: a test prints three statements — first, distortion from a symmetrical bell curve is kurtosis; second, kurtosis measures only flatness; third, skewness measures peakedness. Which of those three statements is correct?

> 1 C: Quick Q1 "3 swapped statements: (1) Asymmetry = kurtosis · (2) Kurtosis = flatness only · (3) Skewness = peakedness → Which is correct?" · H: 15 s

N074 · None of them. Statement one and statement three swap skewness and kurtosis, and statement two wrongly restricts kurtosis to flatness when kurtosis measures both peakedness and flatness relative to a normal bell. Always check for the definition-swap trap.

> 1 C: Q1 answer "None of the three is correct (Skewness = asymmetry; Kurtosis = peakedness & flatness)"

N075 · Question two: in a positively skewed distribution, what is the exact order of the three averages from largest to smallest?

> 1 C: Quick Q2 "Positive skewness: order of Mean, Median, Mode from largest to smallest?" · H: 5 s

N076 · Mean is greater than median, and median is greater than mode — because the long right tail pulls the mean furthest up while the mode stays at the left peak.

> 1 C: Q2 answer "Mean > Median > Mode"

N077 · Question three: write down Karl Pearson's formula for coefficient of kurtosis beta-two in terms of central moments.

> 1 C: Quick Q3 "Formula for Karl Pearson's kurtosis β₂ in central moments?" · H: 5 s

N078 · Mu-four divided by mu-two squared — or equivalently mu-four divided by standard deviation to the fourth power. Never leave mu-two unsquared.

> 1 C: Q3 answer "β₂ = μ₄ ÷ μ₂² = μ₄ ÷ σ⁴"

N079 · Question four: for a normal mesokurtic curve, what is the value of beta-two, and what is the value of excess kurtosis?

> 1 C: Quick Q4 "Normal (mesokurtic) curve: β₂ = ? and Excess Kurtosis = ?" · H: 5 s

N080 · Beta-two equals three, and excess kurtosis equals zero. Keep those two benchmarks separate so a question asking for excess kurtosis never tricks you into picking three.

> 1 C: Q4 answer "β₂ = 3 · Excess Kurtosis (β₂ − 3) = 0"

N081 · Question five: a distribution has beta-one equal to zero point six four and third central moment mu-three negative. Is the curve positively skewed or negatively skewed?

> 1 C: Quick Q5 "β₁ = 0.64, μ₃ < 0 → Positive or negative skew?" · H: 5 s

N082 · Negatively skewed. Beta-one is a squared ratio so it is always positive; the direction of skewness comes strictly from the sign of mu-three.

> 1 C: Q5 answer "Negatively skewed (sign comes strictly from μ₃, never from β₁)"

N083 · Question six: why can Bowley's coefficient of skewness still be calculated on an open-ended income table where Karl Pearson's skewness fails?

> 1 C: Quick Q6 "Why does Bowley work on open-ended tables where Pearson fails?" · H: 11 s

N084 · Because Bowley uses only the three quartiles — Q-one, median, and Q-three — which never need the finite midpoints of the first or last open brackets, whereas Karl Pearson needs the arithmetic mean and standard deviation.

> 1 C: Q6 answer "Bowley uses quartiles (Q₁, Q₂, Q₃) only — no open-end midpoints needed"

## Close

N085 · Now put your pen down for a moment and recall the four shape measures we built today — three for skewness and one for kurtosis.

> 1 S: 4-branch Mind Map with "Shape: Skewness & Kurtosis" at centre · H: 12 s

N086 · First is Karl Pearson's skewness in both its mode and median forms, including back-solving a missing mean. Second is Bowley's quartile skewness between minus one and plus one for open-ended tables. Third is moment skewness with beta-one and gamma-one, always reading direction from mu-three. Fourth is kurtosis beta-two and excess kurtosis for mesokurtic, leptokurtic, and platykurtic curves.

> 1 M: reveal 4 nodes "Karl Pearson (Mode & Median)" · "Bowley (Quartiles)" · "Moments (β₁, γ₁, μ₃ sign)" · "Kurtosis (β₂ vs 3, 3 Peaks)"

> 1 M: centre "Skewness and Kurtosis" · "Distribution Tilt: Symmetrical: Mean = Median = Mode; Positive skew: tail right, Mean>Median>Mode (trap); Negative skew: tail left, Mean<Median<Mode" · "Karl Pearson Skewness: Mode form: (Mean - Mode) / SD; Median form: 3(Mean-Median)/SD, range -3 to +3; Back-solve missing Mean from Pearson formula" · "Bowley Quartile Skewness: Formula: (Q3+Q1-2*Median)/(Q3-Q1); Ranges -1 to +1, handles open-ended tables" · "Moment Skewness: beta1 = mu3²/mu2³, sign from mu3 (trap); gamma1 = mu3 / SD³" · "Kurtosis Peak Shape: beta2 = mu4/mu2² = mu4/SD⁴ (square mu2); Mesokurtic: beta2 = 3, excess = 0; Leptokurtic > 3: tall peak, fat tails; Platykurtic < 3: flat peak, thin tails"

N087 · Keep our four memory lines steady: skewness is named after the long tail, never the hump; positive skew puts bulk on the left and mean above median above mode; beta-one is a square so take the sign from mu-three; square mu-two for beta-two, and compare beta-two with three while comparing excess kurtosis with zero.

> 1 C: 4-hook summary card

N088 · One quick homework sum for your own notebook before next class: a symmetrical credit-loss series has standard deviation five — so second central moment mu-two equals twenty-five — and fourth central moment mu-four equals one thousand eight hundred seventy-five. Compute beta-two, find the excess kurtosis, and classify the curve.

> 1 C: homework card "Symmetric series: σ = 5 (μ₂ = 25), μ₄ = 1,875 → Find β₂, Excess Kurtosis & curve type" · C: "You can now (A3.11): Compute Pearson, Bowley & moment skewness · Classify positive/negative skew & bulk side · Compute β₂ & excess kurtosis and classify Mesokurtic/Leptokurtic/Platykurtic"

N089 · Every tool we have built from our very first Lucknow class through today described what has already happened in past branch sheets — averages, spread, and shape. Next time, Alka opens a fresh file and asks what may happen tomorrow when a new borrower walks in, and we cross the bridge into probability.

> 1 S: preview card "Next class (A09): From Past Data to Future Uncertainty — Probability"

N090 · Keep checking the tail and the peak whenever two portfolios share the same average and spread, and I will meet you at the next class when chance enters the ledger.

> 1 S: closing card with Tilt & Peak Silhouettes + Bridge to Probability
