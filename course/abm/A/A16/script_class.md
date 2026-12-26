# A16 · "Six Files on the Desk: Estimators, Four Qualities, and Point Estimates" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A16_r1.md`), corrected by Claude; every sum checked · blind listening r1: 7 / 8 / 8 / 8, fixed; r2: 8 / 8 / 8.5 / 7, fixed
- Syllabus: A7.1, A7.2, A7.3. Facts with opened sources: `gemini_ABM_SCRIPT_A16_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Kaveri Grameen Bank, Thanjavur: Senthil, Lavanya, Prabhakar.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Bring your chair closer; Dheeraj has six files in his hand and one number to defend.

> 1 S: "Gomti Bank, Lucknow morning desk"
> 2 C: "Opening card: CAIIB Advanced Bank Management · Module A · Estimators & Point Estimates (IGNOU Unit 5 · IGNOU Unit 30) · May / June 2027"

N002 · First, let us check the homework from our last class on the Finite Population Multiplier.

> 1 N: "Answer A15 homework first"

N003 · You were asked: if you sample fifty accounts without replacement from a branch of two thousand accounts, what is small n divided by capital N in per cent, and do you need the Finite Population Multiplier?

> 1 C: "Board: n = 50"
> 2 N: "= 2,000 | Find n ÷ N (%) and whether FPM is needed"

N004 · Press fifty, divide by two thousand, equals: zero point zero two five, which is two point five per cent. Because two point five per cent is at or below five per cent, the Finite Population Multiplier is not needed.

> 1 B: "Write: 50 ÷ 2,000 = 0.025 = 2.5% ≤ 5% → FPM NOT needed ✓"

N005 · Now step over to Credit Officer Dheeraj's desk at Gomti Bank in Lucknow.

> 1 S: "Dheeraj with 6 vehicle-loan files stacked beside his calculator; Alka on phone with Kalpana"

N006 · Regional Credit Head Kalpana needs an immediate estimate of the average vehicle-loan ticket size across the entire branch before her noon review. Dheeraj has time to pull six random vehicle-loan files and compute their average, which comes out to twenty-nine lakh rupees.

> 1 C: "Board: 6 vehicle loans → average = ₹29 lakh"

N007 · Notice something simple that trips up many candidates in the exam hall: the rule Dheeraj used to get that average—adding the files and dividing by six—and the actual number twenty-nine lakh rupees that came out have two different names.

> 1 M: "Lesson roadmap: 1. Estimator vs Estimate & Point vs Interval → 2. Four Qualities of a Good Estimator → 3. Point Estimates of Mean, Variance (n−1), SD & Proportion → 4. Thanjavur Case Study"

## Estimator vs Estimate, and Point vs Interval

N008 · Let us separate those two names cleanly right now.

> 1 C: "Split card: Estimator (Formula / Rule) vs Estimate (Specific Number)"

N009 · An estimator is the statistical rule or formula you apply to a random sample—such as the sample mean formula, sum of x divided by small n. Because different random samples give different numbers, an estimator is a random variable.

> 1 B: "Left: Estimator = Formula / Rule (e.g., x̄ = Σx ÷ n) — a random variable"

N010 · An estimate is the specific numerical value you actually get once you plug one real sample into that formula—here, twenty-nine lakh rupees.

> 1 B: "Right: Estimate = Specific Numerical Value from observed data (e.g., ₹29 lakh)"

N011 · Hold this plain anchor: Estimator is the recipe; Estimate is the dish on the plate.

> 1 G: "Anchor banner: 'Estimator = Recipe (formula) · Estimate = Dish on the plate (number)'"

N012 · Quick check before we move forward. At the next desk, Alka's colleague Farooq adds up ten savings balances, divides by ten, and gets forty-two thousand rupees. Which one is the estimator, and which one is the estimate?

> 1 C: "the question stays on the board" · H: 5 s

N013 · Adding up and dividing by ten is the estimator. The answer, forty-two thousand rupees, is the estimate.

> 1 B: "Reveal: Σx ÷ n = Estimator | ₹42,000 = Estimate ✓"

N014 · Now Branch Manager Alka asks the next question: should we send Kalpana just the single number twenty-nine lakh rupees, or should we send a range around it?

> 1 C: "Split card: Point Estimate (single number) vs Interval Estimate (range + confidence level)"

N015 · That splits statistical estimation into two branches: Point Estimation and Interval Estimation.

> 1 N: "Two branches of estimation"

N016 · A point estimate gives a single best-guess number—like twenty-nine lakh rupees—to stand in for the unknown population parameter mu. It is quick and easy to quote, yet it carries no built-in signal of how far off it could be due to sampling error.

> 1 B: "Left: Point Estimate = Single value (₹29 lakh) — no precision band"

N017 · An interval estimate gives a lower limit and an upper limit—a range constructed around the point estimate by subtracting and adding a margin of error—paired with a stated confidence level such as ninety-five per cent.

> 1 B: "Right: Interval Estimate = Range (Point Estimate ± Margin of Error) with confidence level (e.g. 95%)"

N018 · We will build full confidence intervals in our next class. Today we stay with point estimation and the four qualities that make one estimator better than another.

> 1 N: "Full confidence intervals come in A17"

N019 · Keep this contrast in mind: Point gives one dot; Interval gives a safety lane.

> 1 G: "Anchor: 'Point = one dot · Interval = safety lane'"

N020 · Quick check: if a credit analyst reports that the branch's average loan size is between twenty-six lakh rupees and thirty-two lakh rupees at ninety-five per cent confidence, is that a point estimate or an interval estimate?

> 1 C: "the question stays on the board" · H: 5 s

N021 · That is an interval estimate—it gives a range with a confidence level rather than a single number.

> 1 B: "Reveal: Interval Estimate ✓"

## Four Qualities of a Good Estimator

N022 · Now suppose Alka wants to estimate the true average deposit balance across Gomti Bank, and three officers suggest three different formulas. How do statisticians—and past exam questions—decide which estimator is good?

> 1 M: "4-Target Archery Board opens: 1. Unbiasedness · 2. Efficiency · 3. Consistency · 4. Sufficiency"

N023 · Every standard textbook tests four qualities of a good estimator: Unbiasedness, Efficiency, Consistency, and Sufficiency. Let us build each one directly from what happens at a bank desk, and pair each with one sharp question that separates it from its neighbour.

> 1 C: "4-Panel Card: Unbiasedness | Efficiency | Consistency | Sufficiency"

N024 · Quality one is Unbiasedness. Imagine Dheeraj drawing six random loan files today, six different files tomorrow, and repeating that hundreds of times. If the long-run average—the expected value—of his estimator equals the true population parameter, the estimator is unbiased.

> 1 C: "Panel 1 (Unbiasedness): E(θ̂) = θ at a fixed sample size n (arrows centered on bullseye)"

N025 · If we use the Greek letter theta for any unknown population number and theta-hat for our estimator, then unbiased simply means the expected value of theta-hat equals theta. For example, the sample mean x-bar is an unbiased estimator of the population mean mu, because on average it neither systematically overstates nor understates mu.

> 1 B: "Note: E(x̄) = μ (unbiased) | E(p̂) = p (unbiased) | E(s²) = σ² with n−1 (unbiased)"

N026 · If an estimator's average consistently lands above the true value, it is positively biased; if it consistently lands below—like dividing sample variance by small n instead of n minus one—it is negatively biased.

> 1 N: "Bias = E(θ̂) − θ; dividing variance by n creates negative bias"

N027 · Notice the neighbour trap right here: unbiasedness only asks whether the arrows center on the bullseye at a fixed sample size. It does not guarantee the arrows are tightly grouped, nor does it guarantee they close in as the sample grows.

> 1 G: "Trap warning: Unbiased ≠ Tightest spread; Unbiased ≠ Converges as n grows"

N028 · That leads straight to Quality two: Efficiency. Suppose two different estimators are both unbiased for the average balance of a normal deposit portfolio—say, Dheeraj uses the sample mean x-bar, while Farooq uses the sample median.

> 1 C: "Panel 2 (Efficiency): Among unbiased estimators, SMALLEST sampling variance wins (tightest cluster around bullseye)"

N029 · Both formulas aim squarely at the true center mu, so both are unbiased. Yet across repeated samples from a normal population, the sample mean's estimates cluster much more tightly around mu than the sample median's estimates do.

> 1 B: "Compare for Normal(μ, σ²): Var(x̄) = σ² ÷ n < Var(Median) ≈ 1.57 × (σ² ÷ n)"

N030 · Because the sample mean has the smaller sampling variance, the sample mean is more efficient than the sample median. Among all unbiased estimators, the one with the smallest possible variance is called the most efficient—or minimum variance unbiased—estimator.

> 1 G: "Highlight: Smaller variance among unbiased estimators = More Efficient"

N031 · Ask this question to separate Efficiency from Unbiasedness: if two estimators are both centered on the true parameter, which one wobbles less from sample to sample? That is Efficiency.

> 1 N: "Separating question: Unbiased = right center; Efficient = smallest variance"

N031a · One classic term from past papers belongs right here: an estimator that is a simple weighted sum of the sample values is called linear. If it is linear, unbiased, and has the smallest variance of all such estimators, it is called the best linear unbiased estimator, BLUE. The sample mean is one.


> 1 C: "BLUE = Best Linear Unbiased Estimator · best = smallest variance · the sample mean"

N032 · Now look at Quality three: Consistency. What happens when Kalpana gives Dheeraj more time so his sample size small n grows larger—from six files to sixty, to six hundred, and conceptually toward infinity?

> 1 C: "Panel 3 (Consistency): As n → ∞, estimator converges in probability to true parameter θ (variance → 0)"

N033 · An estimator is consistent if, as sample size small n grows indefinitely large, the estimate closes in tightly on the true population parameter—meaning both its bias and its sampling variance shrink toward zero.

> 1 B: "Sufficient conditions: E(θ̂) → θ AND Var(θ̂) → 0 as n → ∞"

N034 · Now watch a classic exam trap: officers often think Unbiasedness and Consistency mean the same thing. They do not.

> 1 C: "Trap card: Unbiasedness (fixed n) vs Consistency (n → ∞)"

N035 · Unbiasedness is a fixed-sample-size property: does the center hit the target right now at small n equals six? Consistency is a large-sample property: does the estimator zero in on the true value as small n grows huge?

> 1 B: "Left: Unbiasedness = fixed n | Right: Consistency = large n (n → ∞)"

N036 · Here is proof they are distinct. Suppose a clerk always reports only the very first loan file he pulls and ignores the other ninety-nine files. That one-file rule is unbiased—its expected value is mu—yet it is NOT consistent, because even if you hand him ten thousand files, his variance never shrinks.

> 1 N: "Example: First file X₁ alone → Unbiased, NOT consistent!"

N037 · Going the other way, dividing sample variance by small n instead of n minus one is slightly biased when small n is small, yet as small n grows huge, n and n minus one become practically identical—so it IS consistent even though it is biased for finite samples.

> 1 N: "Example: Variance ÷ n → Biased for finite n, YET consistent as n → ∞!"

N038 · Now meet Quality four: Sufficiency. Suppose Alka hands Dheeraj six loan files, and Dheeraj estimates the average by taking only the smallest file and the largest file, ignoring the four middle files completely.

> 1 C: "Panel 4 (Sufficiency): Uses ALL relevant information in the sample about θ (no file wasted)"

N039 · That midrange shortcut throws away four files of real information. An estimator is sufficient if it condenses the sample in such a way that it uses every drop of relevant information the sample holds about the unknown parameter—no other statistic from the same sample can add extra knowledge about that parameter.

> 1 B: "Example: Sample mean x̄ is sufficient for normal μ; midrange / first-and-last is NOT sufficient"

N040 · Ask this question to separate Sufficiency from Efficiency: Efficiency asks which formula has the smallest variance; Sufficiency asks whether the formula used all the information inside the sample without throwing observations away.

> 1 N: "Separating question: Efficient = smallest variance; Sufficient = uses ALL sample information"

N041 · One quick exam link to keep in mind: whenever an estimator with the smallest possible variance exists, it is always built from a sufficient statistic.

> 1 N: "Textbook link: Sufficiency powers efficiency"

N042 · Put all four qualities on one clean line: Unbiased aims at the center, Efficient clusters tightest, Consistent closes in as the sample grows, Sufficient wastes no file.

> 1 G: "Anchor banner: 'Unbiased = center · Efficient = tightest · Consistent = shrinks as n grows · Sufficient = wastes no file'"

N043 · Let us run a two-part conceptual check right now. Part one: as Dheeraj increases his audit sample from twenty files to two thousand files, his sample mean closes in on the true branch mean—which property is that? Part two: between two unbiased estimators of the same parameter, the one with smaller variance is preferred—which property is that?

> 1 C: "the question stays on the board" · H: 10 s

N044 · Part one is Consistency—accuracy improving toward the true parameter as sample size grows large. Part two is Efficiency—smallest variance among unbiased estimators.

> 1 B: "Reveal: (1) Consistency | (2) Efficiency ✓"

N045 · Watch one trap that catches hurried readers in exam questions: do not pick Unbiased when a question says the estimate gets closer to the true value as sample size grows larger—that wording always points to Consistency.

> 1 N: "Near miss alert: 'closer as n grows' → Consistency (not Unbiasedness)"

## Point Estimates of Mean, Variance (n − 1), and Standard Deviation

N046 · Now let us put the calculator to work on Dheeraj's desk at Gomti Bank.

> 1 M: "Roadmap glow: Part 3 — Computing Point Estimates (x̄, s², s, p̂)"

N047 · Here are Dheeraj's six random vehicle loans in lakh rupees: twenty, twenty-four, twenty-eight, thirty, thirty-four, and thirty-eight.

> 1 C: "Board table (6 rows): Loan 1: ₹20L | Loan 2: ₹24L | Loan 3: ₹28L | Loan 4: ₹30L | Loan 5: ₹34L | Loan 6: ₹38L"

N048 · First, we compute the unbiased point estimate of the population mean mu, which is the sample mean x-bar: add all six values and divide by six.

> 1 B: "Formula: x̄ = Σx ÷ n"

N049 · On your basic calculator, add the six figures one by one: twenty plus twenty-four is forty-four; plus twenty-eight is seventy-two; plus thirty is one hundred two; plus thirty-four is one hundred thirty-six; plus thirty-eight equals one hundred seventy-four.

> 1 B: "Keys: 20 + 24 + 28 + 30 + 34 + 38 = (174)"

N050 · Now press divide by six, equals: you get twenty-nine. So Dheeraj's unbiased point estimate of the branch's average vehicle-loan size is twenty-nine lakh rupees.

> 1 B: "Keys: 174 ÷ 6 = (29) → Point estimate of μ = ₹29.00 lakh ✓"

N051 · Next, Kalpana asks how widely vehicle-loan sizes vary around that average—she wants an unbiased point estimate of population variance sigma squared and population standard deviation—or SD—sigma.

> 1 C: "Board: Unbiased Sample Variance s² = Σ(x − x̄)² ÷ (n − 1) | Sample SD s = √s²"

N052 · Let us find each file's gap from twenty-nine, square each gap by multiplying it by itself on your basic calculator, and add the six squares.

> 1 B: "Deviations (x − 29): −9, −5, −1, +1, +5, +9"

N053 · Twenty minus twenty-nine is minus nine; nine times nine is eighty-one. Twenty-four minus twenty-nine is minus five; five times five is twenty-five. Twenty-eight minus twenty-nine is minus one; one times one is one.

> 1 B: "Squares (first 3): 81, 25, 1"

N054 · Thirty minus twenty-nine is plus one; one times one is one. Thirty-four minus twenty-nine is plus five; five times five is twenty-five. Thirty-eight minus twenty-nine is plus nine; nine times nine is eighty-one.

> 1 B: "Squares (last 3): 1, 25, 81"

N055 · Add those six squared gaps on your calculator: eighty-one plus twenty-five is one hundred six; plus one is one hundred seven; plus one is one hundred eight; plus twenty-five is one hundred thirty-three; plus eighty-one equals two hundred fourteen.

> 1 B: "Keys: 81 + 25 + 1 + 1 + 25 + 81 = (214)"

N056 · Here is the spot where candidates lose marks. Do we divide two hundred fourteen by six, or by six minus one—which is five?

> 1 G: "Warning banner: Divide by (n − 1) = 5, NOT n = 6!"

N057 · We must divide by five—that is n minus one. Press two hundred fourteen, divide by five, equals: forty-two point eight. That is our unbiased sample variance s squared.

> 1 B: "Keys: 214 ÷ 5 = (42.8) → Unbiased s² = 42.80 ✓"

N058 · Now press the square root key right away on forty-two point eight: you get six point five four two two—about six point five four lakh rupees. That is the sample standard deviation small s.

> 1 B: "Keys: 42.8 √ (6.542171) → s ≈ ₹6.54 lakh ✓"

N059 · If you want an optional shortcut check, adding the squares of the six loans gives five thousand two hundred sixty, and subtracting six times the mean squared—five thousand forty-six—also gives two hundred fourteen.

> 1 B: "Method 2 Check: Σx² = 400 + 576 + 784 + 900 + 1,156 + 1,444 = 5,260"

N061 · Why does dividing by six go wrong? Check what two hundred fourteen divided by six gives: thirty-five point six seven—much smaller than forty-two point eight. Because a sample's values always huddle slightly closer to their own sample mean than to the true population mean, dividing by small n makes the spread look artificially too small. Remember: divide by n minus one so the spread does not come out too small.

> 1 G: "Anchor: 'Divide by n − 1 so the spread does not shrink short' | Biased (÷6) = 35.67 (too small) vs Unbiased (÷5) = 42.80"

N062 · For Alka at the branch, those two numbers tell a clear story: the typical vehicle loan sits around twenty-nine lakh rupees, with individual loans scattering by roughly six point five four lakh rupees around that center.

> 1 N: "Branch meaning: Center ₹29L, typical file scatter ~₹6.54L"

N063 · Now your turn on the calculator. Here are five sampled gold loans in lakh rupees: ten, twelve, fourteen, sixteen, and eighteen. Compute three point estimates: the sample mean x-bar, the unbiased sample variance s squared using n minus one, and the sample standard deviation small s. Pause the video if you want more time on your calculator.

> 1 C: "Board table (5 rows): Gold Loans (₹ lakh): 10 | 12 | 14 | 16 | 18 | Find x̄, unbiased s², and s" · H: 25 s

N064 · Let us check your work step by step. First, add the five loans: ten plus twelve plus fourteen plus sixteen plus eighteen equals seventy. Divide seventy by five: fourteen lakh rupees is your point estimate of the population mean.

> 1 B: "Step 1: 10 + 12 + 14 + 16 + 18 = 70 → 70 ÷ 5 = ₹14.00 lakh ✓"

N065 · Second, take each gap from fourteen and square it. Minus four and plus four each square to sixteen. Minus two and plus two each square to four, and zero squares to zero. Add those five squares: sixteen plus four plus zero plus four plus sixteen equals forty.

> 1 B: "Step 2: Deviations −4, −2, 0, +2, +4 → Squares 16, 4, 0, 4, 16 → SS = 40"

N066 · Third, divide forty by n minus one—five minus one is four. Press forty, divide by four, equals: ten. Notice how dividing by five would have given eight, understating the true variance. Finally, press the square root key on ten: three point one six two three—about three point one six lakh rupees.

> 1 B: "Step 3: s² = 40 ÷ 4 = 10.00 (not 40 ÷ 5 = 8) | s = √10 ≈ ₹3.16 lakh ✓"

N067 · The same check works here: the five squares add to one thousand twenty, less five times fourteen squared, nine hundred eighty, and forty is left. So variance ten, and standard deviation three point one six.

> 1 B: "Method 2 Check: 1,020 − (5 × 196) = 1,020 − 980 = 40 → 40 ÷ 4 = 10 ✓"

## Point Estimate of a Population Proportion

N068 · Not every banking question asks for a rupee average. Often Head Office asks for a share or defect rate—like the proportion of Know Your Customer files with address mismatches, or the share of loans overdue beyond thirty days.

> 1 C: "Board: Point Estimate of Population Proportion: p̂ = x ÷ n"

N069 · The unbiased point estimate of an unknown population proportion small p is the sample proportion p-hat: count how many files carry the trait, small x, and divide by the total sample size small n.

> 1 B: "Formula: p̂ = x ÷ n (unbiased estimator of p)"

N070 · Watch Farooq's compliance check at Gomti Bank. He inspects one hundred fifty randomly selected Know Your Customer files and finds eighteen files with minor address mismatches.

> 1 S: "Farooq tallying 18 flagged KYC folders out of 150"

N071 · On your calculator, press eighteen, divide by one hundred fifty, equals: zero point one two, which is twelve per cent. Quick reverse check: one hundred fifty times zero point one two equals eighteen.

> 1 B: "Keys: 18 ÷ 150 = (0.12 = 12%) | Check: 150 × 0.12 = 18 ✓"

N072 · What does twelve per cent tell Alka? If the sample is representative, roughly twelve out of every hundred active accounts at the branch likely need a quick address update before the statutory audit arrives.

> 1 N: "Branch meaning: ~12% of branch KYC files need remediation"

N073 · Your turn on the calculator. Dheeraj checks two hundred fifty recent debit-card applications and finds thirty-five were issued later than five working days. Compute the unbiased point estimate p-hat of the delayed-issue rate, both as a decimal and as a percentage.

> 1 C: "Board: n = 250 debit-card applications | x = 35 delayed | Find p̂ (decimal and %)" · H: 10 s

N074 · Check your screen: press thirty-five, divide by two hundred fifty, equals—zero point one four, or fourteen per cent. Reverse check: two hundred fifty times zero point one four equals thirty-five. Clean and exact.

> 1 B: "Keys: 35 ÷ 250 = (0.14 = 14%) | Check: 250 × 0.14 = 35 ✓"

## Why Past Exams Test Small-Sample Point Estimates

N075 · Before we move to our case study, pause for one quick observation from past exam papers. Many candidates expect long formulas here, and then freeze when the exam hands them five plain numbers and simply asks for the point estimate of the population mean.

> 1 N: "Past exam pattern: direct small-sample point estimate of μ"

N076 · Whenever an exam question gives you a small sample and asks for the best point estimate of the population mean, it is simply asking you to compute the sample mean x-bar—because x-bar is unbiased, consistent, efficient for normal data, and sufficient.

> 1 B: "Takeaway: Best point estimate of μ = sample mean x̄"

N077 · And whenever a question asks for the unbiased point estimate of population variance from a sample, remember to divide the sum of squared deviations by n minus one, never by small n.

> 1 B: "Takeaway: Unbiased point estimate of σ² = s² (denominator n − 1)"

## Case Study · Kaveri Grameen Bank, Thanjavur

N078 · Now let us travel south to Kaveri Grameen Bank in Thanjavur for a five-question exam-style case study.

> 1 S: "Kaveri Grameen Bank, Thanjavur regional cabin — Senthil, Lavanya, Prabhakar"

N079 · Branch Manager Senthil, Credit Analyst Lavanya, and Inspection Officer Prabhakar are reviewing their farm-equipment loan portfolio. Five random farm-equipment loans ranging from sixteen to thirty lakh rupees stand on the board. In addition, out of two hundred loan files checked for collateral compliance, thirty-six lacked updated insurance policies.

> 1 C: "Board table (Thanjavur Case): 5 Loans (₹ lakh): 16 | 18 | 22 | 24 | 30 || Compliance check: 36 of 200 lacked updated insurance"

N080 · Question one. Here are the five loans: sixteen, eighteen, twenty-two, twenty-four and thirty. What is the best single guess for the average farm-equipment loan of the whole branch?

> 1 B: "Q1: Sample = 16, 18, 22, 24, 30 → find point estimate of μ" · H: 15 s

N081 · Check your calculator: sixteen plus eighteen is thirty-four; plus twenty-two is fifty-six; plus twenty-four is eighty; plus thirty equals one hundred ten. Press divide by five, equals: twenty-two lakh rupees.

> 1 B: "Q1 Answer: 110 ÷ 5 = ₹22.00 lakh ✓"

N082 · Question two. A clerk already has the five squared gaps from the mean: together they come to one hundred twenty. He divides by five. What variance does he report, what should it be, and which of the four qualities has he lost?

> 1 B: "Q2: 16, 18, 22, 24, 30 · mean 22 · sum of squared gaps = 120 · the clerk writes 120 ÷ 5. Right? Which quality is lost?" · H: 15 s

N083 · He reports twenty-four. It should be one hundred twenty divided by four, five minus one: thirty.

> 1 B: "Clerk: 120 ÷ 5 = 24 ✗ · Right: 120 ÷ (5 − 1) = 30 ✓"

N084 · And the quality he lost is unbiasedness. Dividing by the full count comes out too small on average, so the loans look steadier than they are.

> 1 B: "÷ n is too small on average → biased · ÷ (n − 1) is unbiased"

N085 · The sample standard deviation is the square root of thirty, about five point four eight lakh rupees.

> 1 B: "s = √30 ≈ ₹5.48 lakh"

N086 · Question three. From Prabhakar's collateral check—thirty-six files lacking updated insurance out of two hundred files inspected—compute the unbiased point estimate p-hat of the non-compliance proportion, in decimal and percentage.

> 1 B: "Q3: x = 36, n = 200 → find p̂" · H: 10 s

N087 · Press thirty-six, divide by two hundred, equals: zero point one eight, or eighteen per cent. Reverse check: two hundred times zero point one eight equals thirty-six.

> 1 B: "Q3 Answer: 36 ÷ 200 = 0.18 (18%) ✓"

N088 · Question four. Lavanya tests two formulas for the average deposit, where the true average is fifty thousand rupees. The first gives fifty thousand on average, even with small samples. The second gives fifty-two thousand with small samples, and closes in on fifty thousand as the samples grow. Which one is unbiased, and what do we call the second?

> 1 B: "Q4: true mean ₹50,000 · Formula 1: ₹50,000 on average at every n · Formula 2: ₹52,000 at small n → ₹50,000 as n grows" · H: 10 s

N089 · The first is unbiased: it is right on average at any sample size. The second is biased in small samples, and still consistent, because it closes in on the truth as the sample grows. So an estimator can have one quality without the other.

> 1 B: "Formula 1: unbiased · Formula 2: biased in small samples, but consistent"

N090 · Question five. Senthil writes in his note: the average farm-equipment loan of this branch is twenty-two lakh rupees. The auditor asks, how sure are you, and how far off can it be? What kind of estimate has Senthil given, and what kind does the auditor want?

> 1 B: "Q5: 'Average loan: ₹22 lakh.' · Auditor: how sure, how far off? → which two kinds of estimate?" · H: 7 s

N091 · Senthil gave a point estimate: one number, and nothing about its error. The auditor wants an interval estimate: a range, with a confidence level.

> 1 B: "Point estimate: one number · Interval estimate: range + confidence level"

## Rapid Recall and Homework

N092 · Four short questions on what Dheeraj learned today. Answer each one in your head during the pause.

> 1 C: "Recap card: 4 Checks (Estimator vs Estimate · 4 Qualities · n − 1 Trap · Point vs Interval)"

N093 · First: in the pair formula x-bar and value twenty-nine lakh rupees, which one is the estimator and which one is the estimate?

> 1 C: "the question stays on the board" · H: 8 s

N094 · The formula x-bar is the estimator—the recipe; twenty-nine lakh rupees is the estimate—the dish on the plate.

> 1 B: "Tick 1: Formula = Estimator | Number = Estimate ✓"

N095 · Second: an estimator is slightly biased when sample size is small, yet as sample size grows toward infinity, its bias and variance both shrink to zero. Which property does it satisfy?

> 1 C: "the question stays on the board" · H: 8 s

N096 · Consistency—closing in on the true parameter as sample size grows large.

> 1 B: "Tick 2: Converges as n → ∞ → Consistency ✓"

N097 · Third: if a candidate divides the sum of squared deviations by small n instead of n minus one when estimating population variance from a sample, does the estimate tend to be too large or too small?

> 1 C: "the question stays on the board" · H: 8 s

N098 · Too small—dividing by small n systematically underestimates the true population variance, which is why unbiasedness requires dividing by n minus one.

> 1 B: "Tick 3: Dividing by n underestimates σ²; use n − 1 ✓"

N099 · Fourth: what is the one glaring weakness of reporting a point estimate all by itself to a credit committee?

> 1 C: "the question stays on the board" · H: 8 s

N100 · A point estimate gives only a single number with no built-in measure of precision or margin of error—so the committee cannot see how wide the sampling wobble around that number might be.

> 1 B: "Tick 4: Point estimate has no precision band → leads to Interval Estimation in A17 ✓"

> 1 M: centre "Point Estimation" · "Estimator vs Estimate: Estimator is formula, a random variable; Estimate is specific value from sample; Recipe vs dish on the plate" · "Point vs Interval: Point gives one single best-guess number; No built-in signal of sampling error; Interval gives range with confidence level" · "Four Estimator Qualities: Unbiased: E(theta-hat) = theta at fixed n; Efficient: smallest variance among unbiased; Consistent: closes in as n grows (trap); Sufficient: uses every drop of sample info" · "Mean and Variance Estimates: Sample mean x-bar estimates population mu; Unbiased s² divides by n-1 (trap); Dividing by n underestimates true variance; Sample SD s = root(s²)" · "Proportion Point Estimate: Sample proportion p-hat = x / n; Unbiased estimate of population proportion p; Small sample best mean estimate is x-bar"

N101 · That brings us straight to your homework for our next class, where we will build confidence intervals step by step.

> 1 C: "Homework card: 'A branch's point estimate of average SME loan size is ₹45 lakh from a sample of n = 64 loans (σ = ₹16 lakh). Why is ₹45 lakh alone risky to report to the Credit Committee without a ± margin of error?'"

N102 · Here is your question: a branch's point estimate of average Small and Medium Enterprises—or SME—loan size is forty-five lakh rupees from a sample of sixty-four loans, with population standard deviation sixteen lakh rupees. Why is forty-five lakh rupees alone risky to report to the Credit Committee without a plus-or-minus margin of error? Think through the Standard Error as well before our next session, and we will open with the answer.

> 1 N: "Save answer for A17 warm-up"

N103 · Leave the dish on the plate for now; next time we put a safety lane around it.

> 1 S: "Gomti Bank desk closes; end slate"
