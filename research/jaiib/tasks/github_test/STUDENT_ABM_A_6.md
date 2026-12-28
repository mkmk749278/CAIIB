# STUDENT_ABM_A_6: the whole subject as a student · A08 to A08

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_6.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 6 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A08

**Warm-up**
N001: Set your notebook beside Dheeraj at Gomti Bank's Lucknow branch, where he has just finished checking last class's equity-fund homework. Both funds shared a twenty-five per cent coefficient of variation: Fund One averaged twelve per cent, so its standard deviation came to three per cent, while Fund Two averaged sixteen per cent, so its standard deviation came to four per cent.
N002: Before Dheeraj can close the file, Kalpana drops two one-page loan-loss sheets on Alka's desk. Both sheets show the same average loan loss of twenty-four lakh rupees, and the same standard deviation of six lakh rupees — yet Kalpana marks only the second sheet in red ink.
N003: Alka asks why two portfolios with identical mean and identical spread can carry totally different risk. Kalpana turns the page to the shape curves: Portfolio A sits evenly balanced around twenty-four lakh, while Portfolio B hides a long thin tail of jumbo defaults stretching far to the right.
N004: Averages tell us where the centre sits, and standard deviation tells us how wide the spread is, yet neither number reveals whether a curve tilts to one side or spikes sharply in the middle. Today we measure both parts of distribution shape: skewness for sideways tilt, and kurtosis for peak and tail heaviness.

**Part 1: Skewness and the Three Pictures of Tilt**
N005: Skewness simply means lack of symmetry — how much a frequency curve leans away from a balanced mirror image. Remember one plain memory cue so you never mix up today's two big words: skewness starts with S for sideways tilt, while kurtosis measures the peak and the weight in the tails.
N006: Let us put the three pictures of tilt on the board, one at a time, each tied to a real desk at Lucknow. Picture one is a symmetrical curve: fold it straight down the middle and both halves match like a mirror. On this curve, the arithmetic mean, the median, and the mode sit at the same point, so skewness is zero.
N007: Where does Farooq see a balanced curve at Lucknow? Look at routine cash-counter service times on a normal weekday: most tokens clear right around four minutes, with roughly equal small counts clearing faster at two minutes or slower at six minutes.
N008: Now clear Picture one and bring up Picture two: a positively skewed curve, also called right-skewed. Watch carefully where the hump sits and where the tail goes: the big hump — the bulk of the borrowers — sits on the left, while a few extreme high values pull a long thin tail out to the right.
N009: Because those few jumbo values pull the arithmetic mean furthest toward the right tail while the mode stays at the tall peak on the left, the three averages always line up in one fixed order for positive skewness: mean is greater than median, and median is greater than mode. At Lucknow, Alka's home-loan and default-loss sheets look just like this — most accounts are modest on the left, while a handful of huge defaults stretch the right tail.
N010: Hold one exam warning right beside Picture two, because many officers lose easy marks here: skewness is always named after the long tail, never after the hump. So in a positively skewed distribution, the tail stretches to the right, and the bulk of the observations sits on the left side of the mean.
N011: Now bring up Picture three: a negatively skewed curve, also called left-skewed. Here the tall hump — the bulk of the observations — piles up on the right side, while a few unusually low values stretch a long tail out to the left.
N012: Those low outliers drag the arithmetic mean down to the left of the median, leaving the mode highest on the right, so the order flips completely: mean is less than median, and median is less than mode. At Lucknow, Dheeraj sees this exact curve in retail borrower credit scores — most salaried applicants cluster high on the right, while a small tail of delinquent borrowers pulls far to the left.
N013: Let us check that rule with one quick pause before we pick up the calculator. Suppose a branch's deposit curve has a mean of forty-two thousand rupees and a median of forty-eight thousand rupees — is that curve positively skewed or negatively skewed, and which side holds the bulk of the accounts?
(pause 7 seconds)
N014: Negatively skewed, with the bulk of the accounts sitting on the right. Because the mean of forty-two thousand sits below the median of forty-eight thousand, a left tail of small balances is pulling the average down while most accounts pile up on the higher right side.

**Part 2: Karl Pearson's Skewness — From Mode and From Median**
N015: A picture tells Alka the direction of tilt, yet Regional Office wants a single unit-free number to compare two branches with different loan sizes. Karl Pearson built the first relative measure of skewness by taking the gap between the mean and the mode, and dividing it by the standard deviation.
N016: Dividing by the standard deviation strips away rupees or percentages, leaving a pure score. When mean exceeds mode, the numerator is positive and the curve is positively skewed; when mean is below mode, the numerator turns negative and the curve is negatively skewed; when they match, skewness is zero.
N017: Let us work one Lucknow MSME loan sheet together on our basic calculator. Dheeraj gives us three clean figures: arithmetic mean is thirty-six lakh, mode is thirty lakh, and standard deviation is eight lakh. Find Karl Pearson's coefficient of skewness.
N018: Press the keys one step at a time: type thirty-six, minus, thirty, equals — the screen shows six. Now press divide by eight, equals — the screen reads zero point seven five. Because it is plus zero point seven five, Lucknow's MSME book is positively skewed with a right tail of larger loans.
[MIND MAP ON SCREEN: calculator steps "36 − 30 = 6" → "6 ÷ 8 = +0.75 (Positively skewed)"]
N019: Let us check that sum a second way by working backwards to the mean: multiply zero point seven five by eight to get six, then add the mode of thirty to get thirty-six — back to our exact mean.
N020: Now your turn on Farooq's gold-loan desk, with three clean numbers: arithmetic mean is forty lakh, mode is forty-six lakh, and standard deviation is twelve lakh. Compute Karl Pearson's coefficient of skewness and name the direction of tilt.
(pause 10 seconds)
N021: On your calculator: type forty, minus, forty-six, equals — minus six. Divide by twelve, equals — minus zero point five zero. The minus sign confirms negative skew: most gold loans sit higher on the right, with a small left tail of tiny tickets pulling the average down. Double-check: forty-six plus negative zero point five zero times twelve gives forty-six minus six, which equals forty.
[MIND MAP ON SCREEN: solution "40 − 46 = −6 → −6 ÷ 12 = −0.50 (Negatively skewed) · Check: 46 − 6 = 40 ✓"]
N022: Now Alka raises a real branch problem: what if a deposit table has two tied peaks — bimodal — so the mode is ill-defined? Remember the estimate from an earlier class, that mean minus mode is roughly three times mean minus median. Karl Pearson plugged that straight in to build the median version: three times the gap mean minus median, divided by the standard deviation.
N023: Notice the bounds of this median formula: it always lies between minus three and plus three. On a basic left-to-right calculator, never press three times mean minus median straight through — always subtract median from mean first, hit equals, then multiply by three, and divide by standard deviation.
N024: Let us work one forward sum from Kalpana's regional sheet: arithmetic mean is fifty-four lakh, median is fifty-one lakh, and standard deviation is nine lakh. Subtract first: fifty-four minus fifty-one equals three. Multiply by three equals nine. Divide by nine equals plus one point zero zero — clearly right-skewed.
[MIND MAP ON SCREEN: worked sum "54 − 51 = 3 → × 3 = 9 → ÷ 9 = +1.00 (Positively skewed)"]
N025: Past exams often turn this exact formula backwards: they give you Karl Pearson's median skewness, the median, and the standard deviation, and ask you to solve for the missing arithmetic mean. Let us work one backwards together before you try one yourself.
N026: Suppose a branch portfolio has skewness plus zero point five, median sixty-four, and standard deviation twelve. Undo the formula in reverse order on your basic calculator: type zero point five times twelve equals six. Then press divide by three equals two. That means mean minus sixty-four equals plus two, so press plus sixty-four equals sixty-six.
[MIND MAP ON SCREEN: calculator steps "0.5 × 12 = 6 → ÷ 3 = 2 → + 64 = 66 (Mean)"]
N027: Plug sixty-six back in as our second check: sixty-six minus sixty-four is two, times three is six, divided by twelve is plus zero point five. That matches cleanly, and because skewness is positive, the mean of sixty-six sits above the median of sixty-four.
N028: Now you solve a backwards sum on your own calculator: a branch's credit-card balance series has Karl Pearson's skewness minus zero point six, median fifty, and standard deviation ten. Find the arithmetic mean.
(pause 12 seconds)
N029: Undo it step by step: zero point six times ten equals six, and with the minus sign that is minus six. Divide by three equals minus two. Since mean minus fifty equals minus two, add fifty to minus two — which is fifty minus two — giving a mean of forty-eight. Quick sanity check: negative skewness means the average must sit below the median of fifty, and three times the gap, forty-eight minus fifty, divided by ten is minus six over ten, or minus zero point six.
[MIND MAP ON SCREEN: solution "−0.6 × 10 = −6 → ÷ 3 = −2 → 50 − 2 = 48 (Mean) · Check: 3(48 − 50) ÷ 10 = −0.6 ✓"]

**Part 3: Bowley's Quartile Skewness**
N030: Next morning, Farooq brings an open-ended term-deposit table whose top slab simply reads above fifty lakh. Because an open-ended bracket has no finite midpoint, Dheeraj cannot compute an arithmetic mean or standard deviation — so Karl Pearson's formula stops dead.
N031: That is where Bowley's coefficient of skewness steps in, using only the three quartiles we built earlier: Q-one, Q-two which is the median, and Q-three. Think of how a symmetrical curve behaves around the median: the upper gap from median to Q-three must equal the lower gap from Q-one to median.
N032: If the upper gap is wider than the lower gap, the curve stretches to the right and skewness is positive; if the lower gap is wider, the curve stretches to the left and skewness is negative. Bowley turns that into a clean ratio: upper gap minus lower gap, divided by upper gap plus lower gap — which simplifies to Q-three plus Q-one minus two times median, divided by Q-three minus Q-one.
N033: Remember two useful facts about Bowley's measure: its value never goes below minus one or above plus one, and it works cleanly on open-ended tables or unequal class widths because it only looks at the middle fifty per cent of the data. Its trade-off is that it ignores the extreme twenty-five per cent at each end.
N034: Let us compute Bowley's skewness on Farooq's open-ended deposit sheet standing on the board: Q-one is twenty lakh, median Q-two is twenty-six lakh, and Q-three is forty lakh. Find Bowley's coefficient using the two-gap view first so the numbers stay tiny.
N035: Find the upper gap: forty minus twenty-six equals fourteen. Find the lower gap: twenty-six minus twenty equals six. Subtract lower gap from upper gap for the numerator: fourteen minus six equals eight. Add both gaps — or take Q-three minus Q-one — for the denominator: forty minus twenty equals twenty. On your calculator: eight, divide by twenty, equals plus zero point four zero.
[MIND MAP ON SCREEN: calculator steps "Upper gap: 40 − 26 = 14 · Lower gap: 26 − 20 = 6 · (14 − 6) ÷ (40 − 20) = 8 ÷ 20 = +0.40"]
N036: Let us verify with the direct formula as our second check: Q-three plus Q-one is forty plus twenty equals sixty; two times median is two times twenty-six equals fifty-two; sixty minus fifty-two is eight; divided by twenty gives plus zero point four zero — matching our two-gap result. The upper half stretches wider than the lower half, telling Farooq that deposit balances lean right.
N037: Your turn on a second branch deposit tier with three clean quartiles: Q-one is fifteen lakh, median Q-two is twenty-seven lakh, and Q-three is thirty-five lakh. Find Bowley's coefficient of skewness and state whether the tilt is positive or negative.
(pause 15 seconds)
N038: Work the two gaps cleanly: upper gap is thirty-five minus twenty-seven equals eight; lower gap is twenty-seven minus fifteen equals twelve. Numerator is eight minus twelve equals minus four. Denominator is thirty-five minus fifteen equals twenty. On your calculator: four, divide by twenty, equals zero point two zero, and with the minus sign that is minus zero point two zero — negatively skewed. Direct-formula check: thirty-five plus fifteen is fifty, minus two times twenty-seven which is fifty-four gives minus four, divided by twenty gives minus zero point two zero.
[MIND MAP ON SCREEN: solution "Upper = 8, Lower = 12 → (8 − 12) ÷ 20 = −4 ÷ 20 = −0.20 (Negatively skewed) ✓"]

**Part 4: Skewness From Moments — and the Beta-One Sign Trap**
N039: Karl Pearson and Bowley use averages or quartiles, while risk teams also measure shape from central moments, which simply average the squared, cubed, or fourth power gaps from the mean. You already know the second central moment, called mu-two: it is simply the variance, or standard deviation squared.
N040: Notice what happens when you cube each deviation from the mean to get the third central moment, mu-three. Squaring wipes out minus signs, whereas cubing preserves them: positive gaps stay positive and negative gaps stay negative. So for any perfectly symmetrical distribution, every odd central moment — including mu-three — equals zero.
N041: Karl Pearson defined the moment coefficient of skewness, called beta-one, by squaring the third central moment and dividing by the cube of the second central moment: beta-one equals mu-three squared divided by mu-two cubed.
N042: Watch the sharpest trap in moment skewness: look closely at beta-one. Because mu-three is squared in the numerator and mu-two is a positive variance cubed in the denominator, beta-one can never be negative — it is always zero or positive.
N043: So how do you know whether a distribution is positively or negatively skewed when given moments? Always look at the sign of the third central moment, mu-three — never at beta-one. If you take the square root of beta-one and attach the sign of mu-three, you get gamma-one, which equals mu-three divided by standard deviation cubed.
N044: Let us work one moment-skewness sum on a basic calculator with no square or cube key. Kalpana's risk printout gives two central moments: mu-two equals four, and mu-three equals minus sixteen. Find beta-one, find gamma-one, and classify the skewness.
N045: First compute the numerator mu-three squared. Ignore the minus sign because a negative times a negative is positive: type sixteen times sixteen equals two hundred fifty-six, and jot that down. Next compute the denominator mu-two cubed: type four times four times four equals sixty-four. Now divide two hundred fifty-six by sixty-four: you get four point zero zero.
[MIND MAP ON SCREEN: calculator steps "16 × 16 = 256 (μ₃²) · 4 × 4 × 4 = 64 (μ₂³) · 256 ÷ 64 = 4.00 (β₁)"]
N046: Now read the direction carefully: beta-one is plus four, yet mu-three is minus sixteen — negative. Therefore the distribution is negatively skewed, and gamma-one is minus square root of four, which is minus two point zero zero.
N047: Let us verify via standard deviation as our second check: since mu-two is four, standard deviation is square root of four, which is two. Standard deviation cubed is two times two times two, equals eight. Divide mu-three minus sixteen by eight to get gamma-one equals minus two, and minus two squared gives beta-one equals four — matching our first result.
N048: Your turn on the basic calculator: a branch loss series has second central moment mu-two equal to nine, and third central moment mu-three equal to minus twenty-seven. Calculate beta-one, state the direction of skewness, and give gamma-one. Stop the video if you need longer.
(pause 15 seconds)
N049: Step by step on the calculator: mu-three squared is twenty-seven times twenty-seven equals seven hundred twenty-nine. Mu-two cubed is nine times nine equals eighty-one, times nine equals seven hundred twenty-nine. Divide seven hundred twenty-nine by seven hundred twenty-nine to get beta-one equal to one point zero zero. Because mu-three is minus twenty-seven, the distribution is negatively skewed, and gamma-one is minus one point zero zero. Quick check via standard deviation: square root of nine is three, three cubed is twenty-seven, and minus twenty-seven divided by twenty-seven is minus one.
[MIND MAP ON SCREEN: solution "27×27 = 729 · 9×9×9 = 729 · β₁ = 1.00 · μ₃ < 0 → Negatively Skewed (γ₁ = −1.00) ✓"]

**Part 5: Kurtosis — The Three Pictures of Peak and Beta-Two**
N050: Now Alka asks the second shape question: what if two portfolios are both perfectly symmetrical — zero skewness — and have the same variance, yet one still blows up during a sudden market shock? That is what kurtosis measures: how sharply peaked the centre is and how heavy the tails are compared to a normal bell curve.
N051: Notice the clean numbering: beta-one and gamma-one belonged to skewness, and now beta-two and gamma-two belong to kurtosis — Karl Pearson defined beta-two as the fourth central moment, mu-four, divided by the square of the second central moment, mu-two squared. Because mu-two is variance — standard deviation squared — squaring mu-two gives standard deviation to the fourth power, so beta-two is also written as mu-four divided by standard deviation to the fourth power.
N052: Catch two favourite exam traps right inside that formula. Trap one: you must square mu-two in the denominator — dividing mu-four by plain mu-two without squaring leaves the wrong units and gives a wildly inflated answer. Trap two: the benchmark for a normal bell curve is beta-two equal to three, never zero. Zero is the benchmark only for excess kurtosis, called gamma-two, which is beta-two minus three.
N053: Now let us place the three pictures of peak on the board, one at a time, each tied to a real Lucknow banking pattern. Picture one is a mesokurtic curve — meso means middle. It has the benchmark normal shape, with beta-two equal to three and excess kurtosis equal to zero. Think of daily ATM cash withdrawals across a quiet month: steady around the normal bell, neither too spiky nor too flat.
N054: Now let us move from the normal curve to the second shape: a leptokurtic curve. Remember lepto like leaping tall and thin. Its peak rises sharper and taller than the normal bell, and for bankers it carries heavier and fatter tails. Here beta-two is greater than three and excess kurtosis is positive. At the branch and treasury desk, daily bond-yield swings and crisis credit losses are leptokurtic: quiet near the centre on most days, yet carrying rare extreme tail shocks.
N055: Now bring up Picture three: a platykurtic curve — remember platy like a flat plate. Its top is flatter and broader than the normal bell, with thinner tails. Here beta-two is less than three, and excess kurtosis is negative. Think of evenly spread retail fixed-deposit maturities across one to five years: balances sit broadly across the middle with very few extreme surprises.
N056: Let us work one kurtosis sum on the basic calculator, using no square key. Suppose Kalpana's bond-return sheet gives second central moment mu-two equal to five, and fourth central moment mu-four equal to ninety-five. Find beta-two, find excess kurtosis, and classify the curve.
N057: First square mu-two by multiplying it by itself: type five times five equals twenty-five. Now divide mu-four by that denominator: type ninety-five divided by twenty-five equals three point eight zero. Subtract three for excess kurtosis: press minus three equals plus zero point eight zero. Because beta-two is above three, this curve is leptokurtic and warns Alka of heavy tail-shock risk.
[MIND MAP ON SCREEN: calculator steps "5 × 5 = 25 (μ₂²) · 95 ÷ 25 = 3.80 (β₂) · 3.80 − 3 = +0.80 → Leptokurtic"]
N058: Let us verify a second way: if someone forgot to square mu-two and divided ninety-five by five, they would get nineteen — an immediate red flag. Checking backwards: three point eight zero times twenty-five equals ninety-five, confirming our exact numerator.
N059: Your turn on the calculator, and pause the video if you need a moment. A branch deposit flow series has second central moment mu two equal to six, and fourth central moment mu four equal to ninety. Calculate beta two, find the excess kurtosis, and classify the peak shape.
(pause 18 seconds)
N060: Square mu-two first: six times six equals thirty-six. Divide ninety by thirty-six: equals two point five zero. Subtract three: minus zero point five zero. Because beta-two of two point five zero is below three — and excess kurtosis is negative — the curve is platykurtic, meaning a flatter peak with thinner tails. Back-check: two point five zero times thirty-six equals ninety.
[MIND MAP ON SCREEN: solution "6 × 6 = 36 → 90 ÷ 36 = 2.50 (β₂) → 2.50 − 3 = −0.50 → Platykurtic · Check: 2.5 × 36 = 90 ✓"]

**Part 6: Branch Case Study — Brahmaputra Bank, Guwahati**
N061: Let us step out of Lucknow for a five-question treasury case at Brahmaputra Bank's Guwahati branch. Branch Manager Bimal, Risk Officer Anwesha, and Treasury Officer Tapan are auditing two short-term bond funds — Fund Alpha and Fund Beta — before the quarterly asset-liability committee meeting.
N062: Here is the compact five-row summary for both funds, measured in basis points of daily yield change. Both funds share the same standard deviation of six basis points, which means second central moment mu-two equals thirty-six for both. Fund Alpha has mean twenty, median eighteen, and fourth central moment mu-four equal to four thousand five hundred thirty-six. Fund Beta has mean eighteen, median twenty, and fourth central moment mu-four equal to three thousand two hundred forty.
N063: Question one for Anwesha: look at Fund Alpha's mean of twenty and median of eighteen on the board. Without touching a calculator, is Fund Alpha positively or negatively skewed, and does the bulk of its daily observations sit to the left or to the right of the mean?
(pause 7 seconds)
N064: Positively skewed, with the bulk sitting to the left of the mean. Because the mean of twenty exceeds the median of eighteen, a right tail of high yield jumps pulls the average up while most daily readings cluster to the left. The near miss is saying the bulk sits on the right — always remember skewness is named after the tail, not the hump.
N065: Question two: take Fund Alpha's three figures — mean twenty, median eighteen, and standard deviation six — and calculate Karl Pearson's median coefficient of skewness.
(pause 10 seconds)
N066: Subtract median from mean first: twenty minus eighteen equals two. Multiply by three equals six. Divide by standard deviation six equals plus one point zero zero. Back-check: plus one times six divided by three is two, plus median eighteen returns mean twenty.
[MIND MAP ON SCREEN: Q2 solution "(20 − 18) = 2 → × 3 = 6 → ÷ 6 = +1.00 ✓"]
N067: Question three for Tapan, and pause here for the bigger numbers. Using Fund Alpha's moments, mu two equal to thirty six and mu four equal to four thousand five hundred thirty six, calculate kurtosis beta two, state the excess kurtosis, and classify the curve.
(pause 25 seconds)
N068: First square mu-two on your basic calculator: thirty-six times thirty-six equals one thousand two hundred ninety-six. Now divide four thousand five hundred thirty-six by one thousand two hundred ninety-six to get three point five zero. Subtract three for an excess kurtosis of plus zero point five zero. Because beta-two exceeds three, Fund Alpha is leptokurtic. Check via SD to the fourth power: six times six times six times six is also one thousand two hundred ninety-six, and multiplying by three point five zero returns four thousand five hundred thirty-six.
[MIND MAP ON SCREEN: Q3 solution "36 × 36 = 1,296 → 4,536 ÷ 1,296 = 3.50 (β₂) · Excess = +0.50 → Leptokurtic ✓"]
N069: Question four: using that same denominator of one thousand two hundred ninety-six, compute kurtosis beta-two and excess kurtosis for Fund Beta, whose fourth central moment mu-four is three thousand two hundred forty, and name its peak shape.
(pause 12 seconds)
N070: Type three thousand two hundred forty, divide by one thousand two hundred ninety-six, equals — two point five zero. Subtract three for excess kurtosis: minus zero point five zero. Since beta-two is less than three, Fund Beta is platykurtic. Back-check: two point five zero times one thousand two hundred ninety-six equals three thousand two hundred forty.
[MIND MAP ON SCREEN: Q4 solution "3,240 ÷ 1,296 = 2.50 (β₂) · Excess = −0.50 → Platykurtic ✓"]
N071: Question five for Branch Manager Bimal: both funds have the same standard deviation of six basis points, yet which fund hides heavier tail-shock risk during a sudden interest-rate spike, and why?
(pause 7 seconds)
N072: Fund Alpha. Its leptokurtic beta-two of three point five zero signals fatter tails with rare extreme swings, and its positive skew of plus one point zero zero shows those extreme swings stretch into the upper right tail — whereas platykurtic Fund Beta has thinner tails and milder extremes.

**Part 7: Six Past-Exam Style Quick Checks**
N073: Before we close the notebook, six quick checks in the style of past papers. Question one: a test prints three statements — first, distortion from a symmetrical bell curve is kurtosis; second, kurtosis measures only flatness; third, skewness measures peakedness. Which of those three statements is correct?
(pause 15 seconds)
N074: None of them. Statement one and statement three swap skewness and kurtosis, and statement two wrongly restricts kurtosis to flatness when kurtosis measures both peakedness and flatness relative to a normal bell. Always check for the definition-swap trap.
N075: Question two: in a positively skewed distribution, what is the exact order of the three averages from largest to smallest?
(pause 5 seconds)
N076: Mean is greater than median, and median is greater than mode — because the long right tail pulls the mean furthest up while the mode stays at the left peak.
N077: Question three: write down Karl Pearson's formula for coefficient of kurtosis beta-two in terms of central moments.
(pause 5 seconds)
N078: Mu-four divided by mu-two squared — or equivalently mu-four divided by standard deviation to the fourth power. Never leave mu-two unsquared.
N079: Question four: for a normal mesokurtic curve, what is the value of beta-two, and what is the value of excess kurtosis?
(pause 5 seconds)
N080: Beta-two equals three, and excess kurtosis equals zero. Keep those two benchmarks separate so a question asking for excess kurtosis never tricks you into picking three.
N081: Question five: a distribution has beta-one equal to zero point six four and third central moment mu-three negative. Is the curve positively skewed or negatively skewed?
(pause 5 seconds)
N082: Negatively skewed. Beta-one is a squared ratio so it is always positive; the direction of skewness comes strictly from the sign of mu-three.
N083: Question six: why can Bowley's coefficient of skewness still be calculated on an open-ended income table where Karl Pearson's skewness fails?
(pause 11 seconds)
N084: Because Bowley uses only the three quartiles — Q-one, median, and Q-three — which never need the finite midpoints of the first or last open brackets, whereas Karl Pearson needs the arithmetic mean and standard deviation.

**Close**
N085: Now put your pen down for a moment and recall the four shape measures we built today — three for skewness and one for kurtosis.
(pause 12 seconds)
N086: First is Karl Pearson's skewness in both its mode and median forms, including back-solving a missing mean. Second is Bowley's quartile skewness between minus one and plus one for open-ended tables. Third is moment skewness with beta-one and gamma-one, always reading direction from mu-three. Fourth is kurtosis beta-two and excess kurtosis for mesokurtic, leptokurtic, and platykurtic curves.
[MIND MAP ON SCREEN: reveal 4 nodes "Karl Pearson (Mode & Median)" · "Bowley (Quartiles)" · "Moments (β₁, γ₁, μ₃ sign)" · "Kurtosis (β₂ vs 3, 3 Peaks)"]
[MIND MAP ON SCREEN: centre "Skewness and Kurtosis" · "Distribution Tilt: Symmetrical: Mean = Median = Mode; Positive skew: tail right, Mean>Median>Mode (trap); Negative skew: tail left, Mean<Median<Mode" · "Karl Pearson Skewness: Mode form: (Mean - Mode) / SD; Median form: 3(Mean-Median)/SD, range -3 to +3; Back-solve missing Mean from Pearson formula" · "Bowley Quartile Skewness: Formula: (Q3+Q1-2*Median)/(Q3-Q1); Ranges -1 to +1, handles open-ended tables" · "Moment Skewness: beta1 = mu3²/mu2³, sign from mu3 (trap); gamma1 = mu3 / SD³" · "Kurtosis Peak Shape: beta2 = mu4/mu2² = mu4/SD⁴ (square mu2); Mesokurtic: beta2 = 3, excess = 0; Leptokurtic > 3: tall peak, fat tails; Platykurtic < 3: flat peak, thin tails"]
N087: Keep our four memory lines steady: skewness is named after the long tail, never the hump; positive skew puts bulk on the left and mean above median above mode; beta-one is a square so take the sign from mu-three; square mu-two for beta-two, and compare beta-two with three while comparing excess kurtosis with zero.
N088: One quick homework sum for your own notebook before next class: a symmetrical credit-loss series has standard deviation five — so second central moment mu-two equals twenty-five — and fourth central moment mu-four equals one thousand eight hundred seventy-five. Compute beta-two, find the excess kurtosis, and classify the curve.
N089: Every tool we have built from our very first Lucknow class through today described what has already happened in past branch sheets — averages, spread, and shape. Next time, Alka opens a fresh file and asks what may happen tomorrow when a new borrower walks in, and we cross the bridge into probability.
N090: Keep checking the tail and the peak whenever two portfolios share the same average and spread, and I will meet you at the next class when chance enters the ledger.
