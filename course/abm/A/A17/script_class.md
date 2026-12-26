# A17 · "How Wide Should the Net Be? Confidence Intervals for a Mean and a Proportion" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.1 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A17_r1.md`), corrected by Claude; every sum checked · blind listening r1: 8 / 8 / 9 / 9
- Syllabus: A7.4, A7.5, A7.6, A7.7 (and one card: Type I and Type II error). Facts with opened sources: `gemini_ABM_SCRIPT_A17_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Godavari Commercial Bank, Rajahmundry: Bhaskar, Anuradha, Madhukar.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Pick up the single point estimate we left on the table last time, and let us build a safety lane around it.

> 1 S: "Gomti Bank, Lucknow morning desk"
> 2 C: "Opening card: CAIIB Advanced Bank Management · Module A · Confidence Intervals for Mean & Proportion (IGNOU Unit 7 · IGNOU Unit 13) · May / June 2027"

N002 · First, let us check the homework from our last session on point estimates.

> 1 B: "Homework recap: n = 64 SME loans, x̄ = ₹45L, σ = ₹16L"

N003 · You had a branch sample of sixty-four Small and Medium Enterprise loans with a sample mean of forty-five lakh rupees and a population standard deviation of sixteen lakh rupees, and I asked why reporting forty-five lakh rupees alone to the Credit Committee is risky.

> 1 G: "x̄ = ₹45L alone — zero width!"

N004 · Because a single point estimate has zero width and almost never lands on the exact true population mean; here the Standard Error is sixteen divided by the square root of sixty-four, which is sixteen divided by eight, giving two lakh rupees, so adding a plus or minus margin of error tells the committee both the estimate and its precision.

> 1 B: "SE = 16 ÷ √64 = 16 ÷ 8 = ₹2L | Point Estimate ± Margin of Error"

N005 · That brings us straight to today's question at Gomti Bank in Lucknow: how wide should our safety lane be?

> 1 S: "Branch Manager Alka, Credit Officer Dheeraj, and Operations Officer Farooq at the conference table"

N006 · Regional Credit Head Kalpana has just called Branch Manager Alka with two urgent requests before the quarterly review.

> 1 N: "Kalpana wants two intervals + minimum sample sizes"

N007 · First, for those sixty-four Small and Medium Enterprise loans averaging forty-five lakh rupees, she wants both a ninety-five per cent and a ninety-nine per cent Confidence Interval for the true average loan size.

> 1 C: "Request 1: 95% & 99% CI for Mean (n = 64, x̄ = ₹45L, σ = ₹16L)"

N008 · Second, Operations Officer Farooq just audited two hundred savings accounts and found forty missing updated Know Your Customer records, so Kalpana wants a ninety-five per cent Confidence Interval for the branch's true mismatch rate, plus the exact sample size needed next quarter to hold the error within plus or minus four per cent.

> 1 C: "Request 2: 95% CI for Proportion (x = 40, n = 200) + Required n for E = ±4%"

N009 · By the end of this class, you will build confidence intervals for both a mean and a proportion, work backwards from a given interval, compute required sample sizes without falling into the rounding trap, and handle a five-question case study with ease.

> 1 M: "Lesson roadmap: Meaning & Width → Z Values → Mean CI → Proportion CI → Sample Size → Working Backwards → Type I & II → Case Study"

## Part 1 · What a Confidence Interval Really Means and Why Width Changes

N010 · Every Confidence Interval has the same two-part skeleton: you start at your point estimate in the middle, and you step out by one Margin of Error to the left and one Margin of Error to the right.

> 1 C: "Skeleton Card: Confidence Interval = Point Estimate ± Margin of Error (E)"

N011 · That Margin of Error is simply the critical Z value multiplied by the Standard Error.

> 1 B: "E = Z_(α/2) × SE | Lower Limit = Point − E | Upper Limit = Point + E"

N012 · Here is a question that trips up even experienced bankers: when we report a ninety-five per cent Confidence Interval, what does ninety-five per cent confident actually mean?

> 1 N: "Concept check: What does 95% confidence mean?"

N013 · Imagine Dheeraj drew one hundred separate random samples of sixty-four loans from the same branch portfolio and built one hundred separate confidence intervals using the same formula.

> 1 S: "Visual: 100 horizontal intervals stacked vertically around a fixed vertical line μ"

N014 · Roughly ninety-five of those one hundred intervals would capture the fixed true population mean, while about five would miss it.

> 1 G: "95 intervals cross the fixed μ line (green); 5 miss it (red)"

N015 · Notice what it does not mean: once you calculate one specific interval, the true population mean is a fixed number—it is not jumping around inside your interval with a ninety-five per cent probability.

> 1 C: "Trap Card: μ is FIXED — the 95% refers to the reliability of the method across repeated samples, NOT μ moving around!"

N016 · Either your single calculated interval caught the fixed true mean or it missed it; ninety-five per cent is our confidence in the net-casting method, not a probability attached to a moving target.

> 1 N: "Method reliability = 95% | True parameter μ = fixed constant"

N017 · Hold that picture of casting a net, because it instantly solves a favorite multiple-choice question on interval width.

> 1 B: "Question preview: What happens when confidence rises from 90% to 95% to 99%?"

N018 · Suppose Alka asks Dheeraj to raise the confidence level from ninety per cent to ninety-five per cent, and then to ninety-nine per cent, keeping the same sixty-four loans.

> 1 M: "Stacked brackets: 90% (inner) → 95% (middle) → 99% (outer)"

N019 · Think for a moment: as the confidence level goes up from ninety per cent to ninety-five per cent, does the interval become wider or narrower, and does the Standard Error change?

> 1 C: "Confidence 90% → 95% → Width? SE?" · H: 7 s

N020 · If you want to be ninety-nine per cent sure your net catches the true mean instead of ninety per cent sure, you must cast a wider net—so the interval gets wider, meaning more certainty but less precision.

> 1 G: "Higher confidence → larger Z → WIDER interval"

N021 · Meanwhile, the Standard Error depends only on the standard deviation and the sample size, so raising the confidence level leaves the Standard Error completely unchanged.

> 1 B: "SE = σ ÷ √n (unchanged when confidence level changes!)"

N022 · Keep this rule in your pocket: higher confidence casts a wider net; a bigger sample tightens the net.

> 1 C: "Memory Hook 1: 'Higher confidence casts a wider net; bigger sample tightens the net.'"

N023 · Why does a bigger sample tighten the net? Because sample size sits under the square root in the denominator of Standard Error, so raising the sample size shrinks the Standard Error and makes the interval narrower.

> 1 B: "Larger n → smaller SE → narrower (more precise) CI"

N024 · Wait—notice one subtlety: because of the square root, to cut the Margin of Error in half, you cannot just double the sample size; you must multiply the sample size by four.

> 1 G: "Cut E in half → need 4× sample size (since √4 = 2)"

N025 · Let us check that quickly: if a sample of sixty-four gives a Standard Error of two, what sample size would cut the Standard Error in half to one?

> 1 C: "SE = 2 at n = 64 → what n gives SE = 1?" · H: 8 s

N026 · Four times sixty-four, which is two hundred and fifty-six, because the square root of two hundred and fifty-six is sixteen, and sixteen divided by sixteen equals one.

> 1 B: "64 × 4 = 256 | SE = 16 ÷ √256 = 16 ÷ 16 = 1"

## Part 2 · The Critical Z Values You Must Know by Heart

N027 · In a past exam, officers were asked to build a ninety-five per cent Confidence Interval and the Z value was not printed in the question.

> 1 C: "Z-Value Lookup Card (Two-Sided CI — memorise!)"

N028 · That is why you must carry three two-sided critical Z numbers in your head when you walk into the exam hall.

> 1 B: "90% CI → 1.645 | 95% CI → 1.96 | 99% CI → 2.58 (2.576)"

N029 · For ninety per cent confidence, five per cent sits in each tail and Z is one point six four five. For ninety-five per cent confidence, two point five per cent sits in each tail and Z is one point nine six. For ninety-nine per cent confidence, half a per cent sits in each tail and Z is two point five eight — two point five seven six in full.

> 1 G: "Two-tail splits: 90% (5% each tail) | 95% (2.5% each tail) | 99% (0.5% each tail)"

N030 · Say the three once aloud: one point six four five for ninety, one point nine six for ninety-five, two point five eight for ninety-nine.

> 1 C: "Memory Hook 2: '1.645 for 90%, 1.96 for 95%, 2.58 for 99%.'"

N031 · Now watch out for the classic confusion between today's lesson and our earlier lesson on Value at Risk.

> 1 C: "Contrast Card: One-Tailed 95% VaR (Z = 1.645) vs Two-Tailed 95% CI (Z = 1.96)"

N032 · In Value at Risk, we only cared about the bad loss tail on one side, so ninety-five per cent one-tailed used one point six four five; in a Confidence Interval, we guard both sides of the mean, so ninety-five per cent two-tailed always uses one point nine six.

> 1 G: "Left & right tails split 5% into 2.5% + 2.5% → Z = 1.96"

N033 · Also keep three handy whole-number Standard Error benchmarks in mind from the normal curve, because one of them appeared directly in a past exam: plus or minus one Standard Error covers sixty-eight point three per cent, plus or minus two Standard Errors covers ninety-five point five percent—or ninety-five point four four per cent to two decimals—and plus or minus three Standard Errors covers ninety-nine point seven per cent.

> 1 B: "±1 SE = 68.3% | ±2 SE = 95.5% (95.44%) | ±3 SE = 99.7%"

N034 · Quick recall check before we touch the calculator: what confidence level corresponds to plus or minus two Standard Errors, and what Z value belongs to an exact ninety-five per cent two-sided Confidence Interval?

> 1 C: "±2 SE = ?% | Exact 95% two-sided CI → Z = ?" · H: 7 s

N035 · Plus or minus two Standard Errors corresponds to ninety-five point five per cent, while an exact ninety-five per cent two-sided Confidence Interval uses Z equal to one point nine six.

> 1 G: "±2 SE → 95.5% | Exact 95% CI → Z = 1.96"

## Part 3 · Confidence Interval for a Population Mean

N036 · Now let us sit beside Dheeraj and solve Kalpana's first request for Gomti Bank's sixty-four Small and Medium Enterprise loans.

> 1 S: "Gomti Bank Mean CI Board: n = 64, x̄ = ₹45L, σ = ₹16L"

N037 · The formula for a large-sample Confidence Interval for the population mean is the sample mean, plus or minus critical Z times population Standard Deviation divided by the square root of sample size.

> 1 C: "Formula: CI = x̄ ± Z_(α/2) × (σ ÷ √n)"

N038 · Step one is always Standard Error: take sixteen, divide by the square root of sixty-four—which is eight—and you get two lakh rupees.

> 1 B: "Step 1: 16 ÷ 64 √ = → SE = ₹2.00L"

N039 · Step two for the ninety-five per cent interval: multiply Standard Error two by one point nine six, giving a Margin of Error of three point nine two lakh rupees.

> 1 B: "Step 2 (95%): 2 × 1.96 = ₹3.92L"

N040 · Step three: subtract three point nine two from forty-five to get forty-one point zero eight lakh, and add three point nine two to forty-five to get forty-eight point nine two lakh—a total interval width of seven point eight four lakh.

> 1 G: "95% CI = [₹41.08L, ₹48.92L] (width = ₹7.84L)"

N041 · Now compare that against ninety-nine per cent confidence on the same sixty-four loans: multiply Standard Error two by two point five eight to get a Margin of Error of five point one six lakh rupees, which stretches the interval out to thirty-nine point eight four lakh up to fifty point one six lakh—a wider span of ten point three two lakh.

> 1 G: "99% CI = [₹39.84L, ₹50.16L] (width = ₹10.32L) | 90% CI = [₹41.71L, ₹48.29L] (width = ₹6.58L)"

N042 · Before you try one yourself, keep three strict guardrails in mind.

> 1 C: "Three Guardrails Card: (1) SE not σ | (2) FPC if n/N > 5% | (3) t-distribution if n < 30 & σ unknown"

N043 · Guardrail one: never multiply Z by the raw Standard Deviation sixteen—always divide by the square root of sample size first to get Standard Error.

> 1 B: "Trap: Z × σ (WRONG!) vs Z × (σ ÷ √n) (RIGHT!)"

N044 · Guardrail two: if you are sampling without replacement from a finite branch portfolio and your sample exceeds five per cent of the population, multiply the Standard Error by the Finite Population Multiplier before multiplying by Z. The multiplier is a square root: the population minus the sample, divided by the population minus one.

> 1 B: "Finite population (n/N > 5%): SE_adj = (σ ÷ √n) × √[(N − n) ÷ (N − 1)]"

N044a · A quick example, so that it stays. The population standard deviation is twelve, the sample is one hundred and forty-four, and the whole branch has only four hundred accounts. What is the corrected Standard Error?


> 1 S: Given box "σ = 12 · n = 144 · N = 400" · 2 N: "multiplier = √((N − n) ÷ (N − 1))" · H: 25 s

N044b · First, twelve divided by the square root of one hundred and forty-four. That is twelve divided by twelve, which is one. Now the multiplier. Four hundred minus one hundred and forty-four is two hundred and fifty-six. Below stands four hundred minus one, three hundred and ninety-nine. Divide them, and you get zero point six four one six. Its square root is zero point eight zero. So the Standard Error shrinks from one to zero point eight.


> 1 B: calculator "256 ÷ 399 = 0.6416 · √ = 0.80 · 1 × 0.80 = 0.80"

N045 · Guardrail three—and this is critical: when the sample size is large, meaning thirty or more, you may use Z even if you only have the sample Standard Deviation; when the sample size is small, meaning below thirty, Z is valid only if the population Standard Deviation is known from a normal population.

> 1 G: "n ≥ 30 → Z valid | n < 30 & σ KNOWN (normal) → Z valid"

N046 · If the sample size is below thirty and the population Standard Deviation is unknown, you cannot use Z—you must switch to the t-distribution with degrees of freedom equal to sample size minus one.

> 1 G: "n < 30 & σ UNKNOWN → t-distribution (df = n − 1), NOT Z!"

N047 · Now pick up your basic exam calculator and try a mean Confidence Interval yourself.

> 1 S: "Learner Practice Card: Gold Loans at Gomti Bank"

N048 · Dheeraj samples one hundred gold loans and finds a sample mean of sixty thousand rupees, with a known population Standard Deviation of fifteen thousand rupees; calculate the Standard Error, the ninety-five per cent Margin of Error, and the ninety-five per cent Confidence Interval.

> 1 B: "Given: n = 100, x̄ = ₹60,000, σ = ₹15,000 | Find: SE, E (95%), 95% CI" · H: 20 s

N049 · Let us check your calculator keys, working in thousands: press fifteen, divide by one hundred, then press the square root key, which turns the one hundred into ten. Press equals, and you get one point five, a Standard Error of one thousand five hundred rupees.

> 1 B: "Keys: 15 ÷ 100 √ = → SE = ₹1.50 thousand (₹1,500)"

N050 · Multiply one point five by one point nine six to get a Margin of Error of two point nine four thousand, which is two thousand nine hundred and forty rupees; subtracting from and adding to sixty thousand gives a ninety-five per cent Confidence Interval from fifty-seven thousand and sixty rupees to sixty-two thousand nine hundred and forty rupees.

> 1 G: "95% CI = [₹57,060, ₹62,940] | Check: midpoint = ₹60,000, half-width = ₹2,940"

N051 · Quick follow-up check: if Dheeraj had sampled only twenty-five gold loans and only knew the sample Standard Deviation of fifteen thousand rupees—not the population Standard Deviation—could he still use Z equal to one point nine six?

> 1 C: "n = 25, only sample s = ₹15,000 known → Z or t?" · H: 5 s

N052 · No—because sample size is below thirty and population Standard Deviation is unknown, he must use the t-distribution with twenty-four degrees of freedom instead of Z.

> 1 G: "n = 25 < 30 & σ unknown → t-distribution (df = 24)"

N052a · Let us do one with t. The sample is twenty-five accounts, the mean is forty thousand rupees, and the sample Standard Deviation is ten thousand. The paper gives you the t value for twenty-four degrees of freedom, two point zero six four. What is the ninety-five per cent interval?


> 1 S: Given box "n = 25 · mean 40 · s = 10 (₹ thousand) · t = 2.064" · H: 18 s

N052b · Ten divided by five is two. Two times two point zero six four is four point one two eight. So the interval runs from thirty-five point eight seven two to forty-four point one two eight thousand rupees. With one point nine six it would be a little narrower, and wrong.


> 1 B: "SE = 10 ÷ 5 = 2 · margin 4.128 · 35.872 to 44.128"

## Part 4 · Confidence Interval for a Population Proportion

N053 · Now Alka turns to Operations Officer Farooq for Kalpana's second request: the Know Your Customer compliance audit.

> 1 S: "Gomti Bank Proportion Board: n = 200 accounts, x = 40 missing KYC"

N054 · Farooq checked two hundred savings accounts and found forty accounts with incomplete Know Your Customer records, giving a sample proportion of forty divided by two hundred, which is zero point two zero, or twenty per cent.

> 1 B: "p̂ = 40 ÷ 200 = 0.20 (20%) | q̂ = 1 − 0.20 = 0.80 (80%)"

N055 · The proportion Confidence Interval uses the same skeleton—point estimate plus or minus Z times Standard Error—except now the Standard Error of a proportion is the square root of sample proportion times one minus sample proportion, all divided by sample size.

> 1 C: "Formula: p̂ ± Z_(α/2) × √[ p̂ × (1 − p̂) ÷ n ]"

N056 · Let us punch Farooq's numbers straight through a basic eight-function calculator with no brackets needed: press zero point two zero, times zero point eight zero, divided by two hundred, equals—you see zero point zero zero zero eight on screen.

> 1 B: "Keys: 0.2 × 0.8 ÷ 200 = → 0.0008"

N057 · Now press the square root key once, and you get a Standard Error of zero point zero two eight two eight, or roughly two point eight three per cent.

> 1 B: "√ → SE(p̂) = 0.028284 (~2.83%)"

N058 · Multiply that straight on screen by one point nine six for ninety-five per cent confidence, and you get a Margin of Error of zero point zero five five four, or five point five four per cent.

> 1 B: "× 1.96 = → E = 0.055437 (~5.54%)"

N059 · Subtract five point five four per cent from twenty per cent to get fourteen point four six per cent, and add five point five four per cent to twenty per cent to get twenty-five point five four percent—so Farooq reports a ninety-five per cent Confidence Interval from fourteen point four six per cent to twenty-five point five four per cent.

> 1 G: "95% CI = [14.46%, 25.54%] (or [0.1446, 0.2554])"

N060 · Now it is your turn on the calculator with a clean set of numbers.

> 1 S: "Learner Practice Card: ATM Card Activation Check"

N061 · Farooq inspects four hundred debit cards and finds two hundred and fifty-six are active on digital channels; find the sample proportion, the Standard Error of the proportion, and the ninety-five per cent Confidence Interval.

> 1 B: "Given: n = 400, x = 256 active | Find: p̂, SE(p̂), 95% CI" · H: 25 s

N062 · Let us verify together: two hundred and fifty-six divided by four hundred gives a sample proportion of zero point six four, so one minus the proportion is zero point three six.

> 1 B: "p̂ = 256 ÷ 400 = 0.64 | q̂ = 1 − 0.64 = 0.36"

N063 · Press zero point six four, times zero point three six, divided by four hundred, equals zero point zero zero zero five seven six, and press square root—it lands cleanly on zero point zero two four, or two point four per cent.

> 1 B: "Keys: 0.64 × 0.36 ÷ 400 = √ → SE(p̂) = 0.024 (exact!)"

N064 · Multiply zero point zero two four by one point nine six to get a Margin of Error of zero point zero four seven zero, or four point seven zero percent; subtracting and adding around sixty-four per cent gives a ninety-five per cent Confidence Interval from fifty-nine point three zero per cent to sixty-eight point seven zero per cent.

> 1 G: "95% CI = [59.30%, 68.70%]"

N064s · One quick twist from an older exam paper used forty files where fifteen per cent were defective, and asked for both Standard Errors—one for the proportion and one for the count. The Standard Error of the proportion — square root of zero point one five times zero point eight five divided by forty — is zero point zero five six five, while the Standard Error of the count of defective files is simply forty times that, about two point two six files.

> 1 B: "n = 40 · p = 0.15 · SE of the share = √(0.15 × 0.85 ÷ 40) = 0.0565 · SD of the count = √(40 × 0.15 × 0.85) = 2.26"

## Part 5 · Finding the Minimum Sample Size Needed

N065 · Kalpana's final question is one that appears frequently in bank audits and in the exam: before we even draw next quarter's sample, how many files must we inspect to guarantee that our Margin of Error stays within a chosen cap?

> 1 S: "Sample Size Board: Solving for n given target E"

N066 · Let us solve the mean version first: Kalpana wants a ninety-five per cent Confidence Interval for Small and Medium Enterprise loans, where population Standard Deviation is sixteen lakh rupees, with a Margin of Error no larger than two point five zero lakh rupees.

> 1 B: "Mean target: 95% (Z = 1.96), σ = ₹16L, E = ₹2.50L"

N067 · Rearranging the Margin of Error formula gives sample size equal to the square of critical Z times Standard Deviation divided by target Margin of Error.

> 1 C: "Formula (Mean): n = (Z × σ ÷ E)²"

N068 · On a basic calculator without a squaring key, compute the inside first: press one point nine six, times sixteen, divided by two point five, equals twelve point five four four; then multiply twelve point five four four by itself to get one hundred and fifty-seven point three five.

> 1 B: "Keys: 1.96 × 16 ÷ 2.5 = (12.544) → × = → 157.3519"

N069 · Be careful here — do not round one hundred and fifty-seven point three five down to one hundred and fifty-seven.

> 1 G: "TRAP: 157.35 → 158 (NEVER 157!)"

N070 · If Dheeraj inspects only one hundred and fifty-seven loans, his Margin of Error will be slightly larger than two point five zero lakh rupees, violating Kalpana's cap—so required sample size must always be rounded up to the next whole integer, giving one hundred and fifty-eight loans.

> 1 B: "Required n = 158 SME loans"

N071 · Now look at the proportion version for Farooq's Know Your Customer audit: Kalpana wants a ninety-five per cent Confidence Interval within plus or minus four percent—zero point zero four—and she tells Farooq to assume no prior estimate of the mismatch rate is available.

> 1 C: "Formula (Proportion): n = Z² × p × q ÷ E² | No prior p → use conservative p = 0.50, q = 0.50"

N072 · When no prior proportion is given, we plug in the conservative worst-case value of zero point five zero for both p and q, because zero point five times zero point five equals zero point two five—the largest possible spread; and remember our rule: any fraction in sample size climbs up to the next whole number.

> 1 C: "Memory Hook 4: 'Any fraction in sample size climbs up to the next whole number.'"

N073 · Let us compute it on the basic calculator: since the square root of zero point two five is zero point five zero, press one point nine six, times zero point five, divided by zero point zero four, equals twenty-four point five; then multiply twenty-four point five by itself to get six hundred point two five—and round up to six hundred and one accounts.

> 1 B: "Keys: 1.96 × 0.5 ÷ 0.04 = (24.5) → × = → 600.25 → n = 601 accounts"

N073a · If an earlier survey already gives you a prior proportion, plug that proportion and one minus that proportion into the formula instead of zero point five zero. For example, with twenty per cent and a five per cent margin, one point nine six squared times zero point two zero times zero point eight zero, divided by zero point zero five squared, gives two hundred and forty-five point nine, which rounds up to two hundred and forty-six accounts.


> 1 C: "n = Z² × p × q ÷ E²" · 2 B: "3.8416 × 0.16 ÷ 0.0025 = 245.9 → 246"

N073b · One small check before you use Z for a proportion. The expected number of yes answers, n times p, and of no answers, n times q, should both be at least five. Here q is simply one minus p.


> 1 C: "n × p ≥ 5 and n × q ≥ 5"

N074 · Now test your own hand with a quick sample-size problem for teller waiting time.

> 1 S: "Learner Practice Card: Teller Waiting Time Sample Size"

N075 · Suppose population Standard Deviation of daily teller waiting time is six minutes, and Alka wants a ninety-five per cent Confidence Interval with a Margin of Error no greater than one point five minutes; how many customers must she time?

> 1 B: "Given: σ = 6 min, E = 1.5 min, 95% (Z = 1.96) | Find: minimum n" · H: 15 s

N076 · Check your steps: press one point nine six, times six, divided by one point five, equals seven point eight four; multiply seven point eight four by itself to get sixty-one point four seven, and climb up to the next whole number—sixty-two customers.

> 1 G: "1.96 × 6 ÷ 1.5 = 7.84 → 7.84 × 7.84 = 61.4656 → n = 62 customers"

## Part 6 · Working Backwards from a Given Confidence Interval

N077 · Sometimes the exam flips the problem around: instead of giving you the mean and asking for the interval, it hands you the finished interval and asks for the point estimate and the Margin of Error.

> 1 S: "Backwards Board: Given [L, U] → Find Point Estimate & Margin of Error E"

N078 · Because every Confidence Interval is perfectly symmetric around the point estimate, the point estimate sits dead in the middle—the average of the lower limit and upper limit.

> 1 C: "Formulas: Point Estimate = (L + U) ÷ 2 | Margin of Error E = (U − L) ÷ 2"

N079 · And the Margin of Error is simply half the total width—upper limit minus lower limit, divided by two.

> 1 B: "Example: Housing Loan 95% CI = [₹28L, ₹36L]"

N080 · Watch how fast this is: if a ninety-five per cent Confidence Interval for average housing loans is twenty-eight lakh rupees to thirty-six lakh rupees, the sample mean is twenty-eight plus thirty-six divided by two, which is thirty-two lakh rupees, and the Margin of Error is thirty-six minus twenty-eight divided by two, which is four lakh rupees.

> 1 G: "x̄ = (28 + 36) ÷ 2 = ₹32L | E = (36 − 28) ÷ 2 = ₹4L"

N081 · Remember that pairing: half the sum finds the center; half the gap finds the margin.

> 1 C: "Memory Hook 3: 'Half the sum finds the center; half the gap finds the margin.'"

N082 · Try one backwards check right now without even needing a long formula: if a ninety-five per cent Confidence Interval for a branch's digital-payment share is fifty-four per cent to sixty-six per cent, what were the sample proportion and the Margin of Error?

> 1 B: "Given: CI = [54%, 66%] | Find: p̂ and E" · H: 7 s

N083 · Fifty-four plus sixty-six is one hundred and twenty, divided by two gives a sample proportion of sixty percent; sixty-six minus fifty-four is twelve, divided by two gives a Margin of Error of six per cent.

> 1 G: "p̂ = 60% | E = 6%"

## Part 7 · One Quick Card: Type One Error and Type Two Error

N084 · Before we move to our five-question case study, notice how the tail risk outside a confidence interval connects directly to two hypothesis-testing error terms that showed up in a past exam.

> 1 C: "Error Card (2×2): Type I Error (α) vs Type II Error (β)"

N085 · A Type One error occurs when you reject a starting assumption—called a null hypothesis—that is actually true: a false alarm whose probability is alpha, matching the tail risk outside your confidence level.

> 1 G: "Type I Error (α): Reject a TRUE null hypothesis (False Alarm)"

N086 · A Type Two error occurs when you fail to reject a null hypothesis that is actually false—a missed defect whose probability is beta.

> 1 G: "Type II Error (β): Fail to reject a FALSE null hypothesis (Missed Defect)"

N087 · Quick check with a branch. The starting assumption says, this branch is clean. It really is clean, but the audit team calls it dirty. Is that a Type One error or a Type Two error?

> 1 C: "Rejecting a true null hypothesis = ?" · H: 5 s

N088 · That is a Type One error—rejecting what is true is always Type One.

> 1 B: "Reject true H₀ → Type I Error (α)"

N088a · Before our case study, one more test. Today's story does not need it, but past exams have asked for its name. To compare the means of two groups, a t-test or Z-test is enough. Now take the average deposits of three branches or more. To compare them all at once we use Analysis of Variance, or ANOVA. It works with the F ratio: the variation between the groups, divided by the variation inside the groups.


> 1 C: "ANOVA: 3 or more means at once · F = variation between groups ÷ variation within groups"

N088b · An officer wants to compare the average waiting time in five branches in one test. t-test or ANOVA?


> 1 C: "Five averages, one test: t-test or ANOVA?" · H: 4 s

N088c · ANOVA, because there are more than two averages.


> 1 C: "ANOVA"

## Part 8 · Five-Question Case Study: Godavari Commercial Bank, Rajahmundry

N089 · Now let us step into a brand-new branch and test everything you just learned in an exam-style five-question case study.

> 1 S: "Godavari Commercial Bank, Rajahmundry | Branch Manager Bhaskar, Credit Officer Anuradha, Audit Officer Madhukar"

N090 · At Godavari Commercial Bank in Rajahmundry, Branch Manager Bhaskar receives two audit summaries before the zonal inspection.

> 1 C: "Case Data Table: Part A (Anuradha — Working Capital): n = 64, x̄ = ₹50L, σ = ₹12L | Part B (Madhukar — Mobile Banking): n = 400, x = 260 active"

N091 · First, Credit Officer Anuradha sampled sixty-four working-capital accounts and found a sample mean balance of fifty lakh rupees, with a known population Standard Deviation of twelve lakh rupees.

> 1 B: "Part A: n = 64 | x̄ = ₹50L | σ = ₹12L"

N092 · Second, Audit Officer Madhukar surveyed four hundred savings customers and found two hundred and sixty actively use mobile banking.

> 1 B: "Part B: n = 400 | x = 260 | p̂ = 260 ÷ 400 = 0.65"

N093 · Question one: compute the Standard Error of Anuradha's sample mean working-capital balance.

> 1 B: "Case Q1: Find SE(x̄) for n = 64, σ = ₹12L" · H: 10 s

N094 · Twelve divided by the square root of sixty-four is twelve divided by eight, giving a Standard Error of one point five zero lakh rupees.

> 1 G: "Q1 Answer: SE = 12 ÷ 8 = ₹1.50L"

N095 · Question two: using that Standard Error, calculate the ninety-five per cent Confidence Interval for the true mean working-capital balance; note that Z is not printed in the prompt.

> 1 B: "Case Q2: Find 95% CI (recall Z = 1.96)" · H: 15 s

N096 · Recall Z equal to one point nine six, multiply by one point five zero to get a Margin of Error of two point nine four lakh rupees, then subtract from and add to fifty lakh—giving forty-seven point zero six lakh to fifty-two point nine four lakh.

> 1 G: "Q2 Answer: E = 1.96 × 1.50 = ₹2.94L → 95% CI = [₹47.06L, ₹52.94L]"

N097 · Question three: if Bhaskar asks Anuradha to raise confidence from ninety-five per cent to ninety-nine per cent on the same sixty-four accounts, what happens to the Standard Error and the interval width, and what is the new Margin of Error?

> 1 B: "Case Q3: 95% → 99% (Z = 2.58): effect on SE & width + new E" · H: 15 s

N098 · The Standard Error stays unchanged at one point five zero lakh rupees, the interval gets wider, and the new Margin of Error is two point five eight times one point five zero, which equals three point eight seven lakh rupees—stretching the interval to forty-six point one three lakh up to fifty-three point eight seven lakh.

> 1 G: "Q3 Answer: SE unchanged (₹1.50L), width increases, new E = 2.58 × 1.50 = ₹3.87L → [₹46.13L, ₹53.87L]"

N099 · Question four: turn to Madhukar's mobile-banking survey of four hundred customers where two hundred and sixty are active; compute the Standard Error of the sample proportion and the ninety-five per cent Confidence Interval.

> 1 B: "Case Q4: n = 400, x = 260 (p̂ = 0.65) → Find SE(p̂) and 95% CI" · H: 25 s

N100 · Sample proportion is two hundred and sixty divided by four hundred, which is zero point six five, so one minus the proportion is zero point three five. Press zero point six five times zero point three five divided by four hundred equals zero point zero zero zero five six eight seven five. Press the square root key and you get a Standard Error of zero point zero two three eight five.

> 1 B: "Keys: 0.65 × 0.35 ÷ 400 = √ → SE(p̂) = 0.023848 (~2.385%)"

N101 · Multiply that by one point nine six to get a Margin of Error of zero point zero four six seven, or four point six seven percent; subtracting from and adding to sixty-five per cent gives a ninety-five per cent Confidence Interval from sixty point three three per cent to sixty-nine point six seven per cent.

> 1 G: "Q4 Answer: E = 4.67% → 95% CI = [60.33%, 69.67%]"

N102 · Question five: next quarter, Head Office wants a ninety-five per cent Confidence Interval for mobile-banking share with a Margin of Error within plus or minus two per cent, using the conservative worst-case proportion of zero point five zero; how many customers must Madhukar survey?

> 1 B: "Case Q5: 95% (Z = 1.96), p = q = 0.50, E = 0.02 → Find minimum n" · H: 15 s

N103 · Press one point nine six, times zero point five, divided by zero point zero two, equals forty-nine; multiply forty-nine by forty-nine, and it lands on an exact whole number—two thousand four hundred and one customers.

> 1 G: "Q5 Answer: (1.96 × 0.5 ÷ 0.02)² = 49² = 2,401 customers"

N104 · That was a full five-mark case, and the basic calculator was enough.

> 1 S: "Case study complete — 5 of 5 verified"

## Wrap-up, Recall, and Homework

N105 · Let us do a fast three-point closing recall while the board is still fresh in your mind.

> 1 C: "Closing Recall Card (3 quick checks)"

N106 · First: name the three two-sided critical Z values for ninety per cent, ninety-five per cent, and ninety-nine per cent confidence, and state what happens to interval width as confidence rises.

> 1 C: "Recall 1: 90% / 95% / 99% Z values + width direction" · H: 12 s

N107 · One point six four five for ninety per cent, one point nine six for ninety-five per cent, and two point five eight for ninety-nine percent—and as confidence rises, the interval gets wider while Standard Error stays unchanged.

> 1 G: "1.645 · 1.96 · 2.58 | Higher confidence = wider net"

N108 · Second: when sample size is below thirty and population Standard Deviation is unknown, which distribution replaces Z, and how do you round a calculated sample size of six hundred point two five?

> 1 C: "Recall 2: n < 30 & σ unknown + rounding 600.25" · H: 8 s

N109 · Use the t-distribution with degrees of freedom equal to sample size minus one, and always round required sample size up to the next whole integer—six hundred and one.

> 1 G: "t-distribution (df = n − 1) | Always round n UP (600.25 → 601)"

N110 · Third: how do you recover the point estimate and Margin of Error from a finished interval, and which error rejects a true null hypothesis?

> 1 C: "Recall 3: Backwards from [L, U] + Rejecting true H₀" · H: 8 s

N111 · Half the sum of the two limits gives the point estimate, half the gap gives the Margin of Error, and rejecting a true null hypothesis is a Type One error.

> 1 G: "(L+U)÷2 = center | (U−L)÷2 = E | Reject true H₀ = Type I error"

> 1 M: centre "Confidence Intervals" · "Meaning and Width: Point estimate plus-minus Z × SE; 95% describes method, not moving mean; Higher confidence widens net, SE unchanged; Bigger sample tightens net, 4x halves error" · "Critical Z Values: 90% two-sided Z = 1.645; 95% two-sided Z = 1.96 (trap); 99% two-sided Z = 2.58; 1SE 68.3%, 2SE 95.5%, 3SE 99.7%" · "CI for Mean: x-bar plus-minus Z × sigma/root(n); Apply FPC if without replacement and >5%; Small n<30, unknown sigma uses t(n-1)" · "CI for Proportion: p-hat = x / n; SE = root(p-hat(1-p-hat)/n); Interval = p-hat plus-minus Z × SE" · "Minimum Sample Size: Mean n = (Z×sigma/E)²; Proportion worst-case p = q = 0.50; Always round sample size up (trap)" · "Reverse CI and Errors: Point estimate = half sum of limits; Margin of Error = half limit gap; Type 1 alpha rejects true null; Type 2 beta misses false null"

N112 · Two slips cost marks here. One is taking one point six four five for a ninety-five per cent Confidence Interval. The other is rounding a sample size down, when it must always go up.

> 1 C: "Near-miss watch: 1.96 (not 1.645) for 95% CI | Round n UP"

N113 · Here is your homework for our next class: if a ninety-five per cent Confidence Interval for average branch deposit is thirty-eight lakh rupees to forty-six lakh rupees, what were the sample mean and the Margin of Error?

> 1 C: "Homework for A18: 95% CI = [₹38L, ₹46L] → Find x̄ and E"

N114 · Keep one point nine six close at hand; next time we put two columns side by side and ask whether they move together.

> 1 S: "Closing slate · End of A17"
