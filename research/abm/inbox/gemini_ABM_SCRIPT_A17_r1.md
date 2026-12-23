# A17 · "How Wide Should the Net Be? Confidence Intervals for a Mean and a Proportion" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + gemini_ABM_PLAN_A_r1_part3.md §A17

- Plan: gemini_ABM_PLAN_A_r1_part3.md §A17 + bank.csv A7.4, A7.5, A7.6, A7.7 (plus mis-tagged rows 582–584, 649, 673, 798, 834, 919, 924, 929). Course order: A16 → A17 → A18.

- Syllabus: A7.4 (Interval Estimates — confidence interval = point estimate ± margin of error; width trade-offs across confidence level and sample size), A7.5 (Interval Estimates and Confidence Intervals — repeated-sampling meaning of 95% confidence and what it does NOT mean; two-sided critical Z values 1.645, 1.96, 2.58; ±2 SE = 95.5%; one-card Type I vs Type II error), A7.6 (Interval Estimates of the Mean from Large Samples — x̄ ± z · σ/√n; FPC when n/N > 5%; small sample n < 30 with unknown σ requires t-distribution, not z), A7.7 (Interval Estimates of the Proportion from Large Samples — p̂ ± z · √(p̂q̂/n); required sample size n for mean and proportion with conservative p = 0.50 and always rounding UP; working backwards from [L, U] to point estimate and margin of error).

- Facts & Proof: from_gemini_ABM_SCRIPT_A17_r1_part2.md, grounded in two primary IGNOU textbooks opened and read in full (Unit 7: Interval Estimation for One Population; Unit 13: Interval Estimation for Proportions). Sums: all 10 numerical problems (including A16/A17 homeworks, teacher/learner pairs, and 5-question Rajahmundry case study) verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Confidence Intervals for Mean & Proportion (IGNOU Unit 7 Interval Estimation for One Population · IGNOU Unit 13 Interval Estimation for Proportions) · May / June 2027".

- Greeting / goodbye: fresh pair ("Welcome back to class—settle in with your notebook and calculator, and let us build on yesterday's estimate." / "Keep those three critical numbers close, and I will meet you in our next class.").

- Story: Gomti Bank, Lucknow branch (illustrative). Regional Credit Head Kalpana asks Branch Manager Alka for ninety-five percent and ninety-nine percent confidence intervals on the branch's sixty-four sampled Small and Medium Enterprise loans and its two hundred Know Your Customer audit files, plus the minimum sample size needed to cap the margin of error. Credit Officer Dheeraj computes the mean intervals and sample size, while Operations Officer Farooq handles the proportion interval and sample size. Case study near the end uses fresh faces at Godavari Commercial Bank, Rajahmundry: Branch Manager Bhaskar, Credit Officer Anuradha, and Audit Officer Madhukar. All names and situations illustrative.

- Confusion points (spoon-fed): (a) Higher confidence level (90% → 95% → 99%) makes the interval WIDER, not narrower, while Standard Error stays unchanged (N018–N026); (b) Two-sided 95% CI uses Z = 1.96, whereas 1.645 is two-sided 90% CI or one-sided 95% Value at Risk (N027–N034); (c) Repeated-sampling meaning of 95% confidence — 95 out of 100 intervals capture the fixed true mean, NOT a 95% probability that the true mean moves inside one calculated interval (N012–N017); (d) Always use Standard Error (σ/√n), never plain Standard Deviation (σ), and for small sample n < 30 with unknown σ use the t-distribution, not Z (N042–N047); (e) Required sample size n must ALWAYS be rounded UP to the next whole integer (600.25 → 601), never rounded down (N069–N073).

- Memory hooks (4, all original to this lesson): (1) "Higher confidence casts a wider net; bigger sample tightens the net" (N022); (2) "One point six four five for ninety, one point nine six for ninety-five, two point five eight for ninety-nine" (N030); (3) "Half the sum finds the center; half the gap finds the margin" (N081); (4) "Any fraction in sample size climbs up to the next whole number" (N072).

- Holds: single-item checks 5 s; two-part checks 7 s; calculator sums 10 s; board-table sums and case reads 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (SME, SE, CI, KYC, SD, VaR, FPC); every short form expanded on first spoken use. Zero spoken digits, zero bold in spoken lines, zero researcher names, zero years in spoken lines.

- Not in this video: Small-sample t-table lookup calculations (beyond the z-vs-t selection rule) and full hypothesis testing procedures (covered in later lessons).

- Length: ~3,800 spoken words, 114 lines, ~31 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A17_r1_part2.md) accompanies this script with the opened primary IGNOU sources, full bank.csv coverage table for A7.4–A7.7, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Stacked 90%/95%/99% Interval Brackets on Number Line · Z-Value Lookup & One-Tail vs Two-Tail Contrast Card · Gomti Bank Mean & Proportion Boards · Type I vs Type II Error 2×2 Card · Godavari Commercial Bank Rajahmundry Audit Table.

## Warm-up

N001 · Welcome back to class—settle in with your notebook and calculator, and let us build on yesterday's estimate.

> S Gomti Bank, Lucknow morning desk | C Opening card: CAIIB Advanced Bank Management · Module A · Confidence Intervals for Mean & Proportion (IGNOU Unit 7 · IGNOU Unit 13) · May / June 2027

N002 · First, let us check the homework from our last session on point estimates.

> B Homework recap: n = 64 SME loans, x̄ = ₹45L, σ = ₹16L

N003 · You had a branch sample of sixty-four Small and Medium Enterprise loans with a sample mean of forty-five lakh rupees and a population standard deviation of sixteen lakh rupees, and I asked why reporting forty-five lakh rupees alone to the Credit Committee is risky.

> G x̄ = ₹45L alone — zero width!

N004 · Because a single point estimate has zero width and almost never lands on the exact true population mean; here the Standard Error is sixteen divided by the square root of sixty-four, which is sixteen divided by eight, giving two lakh rupees, so adding a plus or minus margin of error tells the committee both the estimate and its precision.

> B SE = 16 ÷ √64 = 16 ÷ 8 = ₹2L | Point Estimate ± Margin of Error

N005 · That brings us straight to today's question at Gomti Bank in Lucknow: how wide should our safety lane be?

> S Branch Manager Alka, Credit Officer Dheeraj, and Operations Officer Farooq at the conference table

N006 · Regional Credit Head Kalpana has just called Branch Manager Alka with two urgent requests before the quarterly review.

> N Kalpana wants two intervals + minimum sample sizes

N007 · First, for those sixty-four Small and Medium Enterprise loans averaging forty-five lakh rupees, she wants both a ninety-five percent and a ninety-nine percent Confidence Interval for the true average loan size.

> C Request 1: 95% & 99% CI for Mean (n = 64, x̄ = ₹45L, σ = ₹16L)

N008 · Second, Operations Officer Farooq just audited two hundred savings accounts and found forty missing updated Know Your Customer records, so Kalpana wants a ninety-five percent Confidence Interval for the branch's true mismatch rate, plus the exact sample size needed next quarter to hold the error within plus or minus four percent.

> C Request 2: 95% CI for Proportion (x = 40, n = 200) + Required n for E = ±4%

N009 · By the end of this class, you will build confidence intervals for both a mean and a proportion, work backwards from a given interval, compute required sample sizes without falling into the rounding trap, and handle a five-question case study with ease.

> M Lesson roadmap: Meaning & Width → Z Values → Mean CI → Proportion CI → Sample Size → Working Backwards → Type I & II → Case Study

## Part 1 · What a Confidence Interval Really Means and Why Width Changes

N010 · Every Confidence Interval has the exact same two-part skeleton: you start at your point estimate in the middle, and you step out by one Margin of Error to the left and one Margin of Error to the right.

> C Skeleton Card: Confidence Interval = Point Estimate ± Margin of Error (E)

N011 · That Margin of Error is simply the critical Z value multiplied by the Standard Error.

> B E = Z_(α/2) × SE | Lower Limit = Point − E | Upper Limit = Point + E

N012 · Now pause for a moment on a conceptual question that trips up even experienced bankers: when we report a ninety-five percent Confidence Interval, what does ninety-five percent confident actually mean?

> N Concept check: What does 95% confidence mean?

N013 · Imagine Dheeraj drew one hundred separate random samples of sixty-four loans from the same branch portfolio and built one hundred separate confidence intervals using the exact same formula.

> S Visual: 100 horizontal intervals stacked vertically around a fixed vertical line μ

N014 · Roughly ninety-five of those one hundred intervals would capture the fixed true population mean, while about five would miss it.

> G 95 intervals cross the fixed μ line (green); 5 miss it (red)

N015 · Notice what it does not mean: once you calculate one specific interval, the true population mean is a fixed number—it is not jumping around inside your interval with a ninety-five percent probability.

> C Trap Card: μ is FIXED — the 95% refers to the reliability of the method across repeated samples, NOT μ moving around!

N016 · Either your single calculated interval caught the fixed true mean or it missed it; ninety-five percent is our confidence in the net-casting method, not a probability attached to a moving target.

> N Method reliability = 95% | True parameter μ = fixed constant

N017 · Hold that picture of casting a net, because it instantly solves a favorite multiple-choice question on interval width.

> B Question preview: What happens when confidence rises from 90% to 95% to 99%?

N018 · Suppose Alka asks Dheeraj to raise the confidence level from ninety percent to ninety-five percent, and then to ninety-nine percent, keeping the same sixty-four loans.

> M Stacked brackets: 90% (inner) → 95% (middle) → 99% (outer)

N019 · Think for a moment: as the confidence level goes up from ninety percent to ninety-five percent, does the interval become wider or narrower, and does the Standard Error change?

> H 5 s | Prompt: Confidence 90% → 95% → Width? SE?

N020 · If you want to be ninety-nine percent sure your net catches the true mean instead of ninety percent sure, you must cast a wider net—so the interval gets wider, meaning more certainty but less precision.

> G Higher confidence → larger Z → WIDER interval

N021 · Meanwhile, the Standard Error depends only on the standard deviation and the sample size, so raising the confidence level leaves the Standard Error completely unchanged.

> B SE = σ ÷ √n (unchanged when confidence level changes!)

N022 · Keep this rule in your pocket: higher confidence casts a wider net; a bigger sample tightens the net.

> C Memory Hook 1: "Higher confidence casts a wider net; bigger sample tightens the net."

N023 · Why does a bigger sample tighten the net? Because sample size sits under the square root in the denominator of Standard Error, so raising the sample size shrinks the Standard Error and makes the interval narrower.

> B Larger n → smaller SE → narrower (more precise) CI

N024 · Wait—notice one subtlety: because of the square root, to cut the Margin of Error in half, you cannot just double the sample size; you must multiply the sample size by four.

> G Cut E in half → need 4× sample size (since √4 = 2)

N025 · Let us check that quickly: if a sample of sixty-four gives a Standard Error of two, what sample size would cut the Standard Error in half to one?

> H 5 s | Prompt: SE = 2 at n = 64 → what n gives SE = 1?

N026 · Four times sixty-four, which is two hundred and fifty-six, because the square root of two hundred and fifty-six is sixteen, and sixteen divided by sixteen equals one.

> B 64 × 4 = 256 | SE = 16 ÷ √256 = 16 ÷ 16 = 1

## Part 2 · The Critical Z Values You Must Know by Heart

N027 · In a past exam, officers were asked to build a ninety-five percent Confidence Interval and the Z value was not printed in the question.

> C Z-Value Lookup Card (Two-Sided CI — memorise!)

N028 · That is why you must carry three two-sided critical Z numbers in your head when you walk into the exam hall.

> B 90% CI → 1.645 | 95% CI → 1.96 | 99% CI → 2.58 (2.576)

N029 · For ninety percent confidence, five percent sits in each tail, and Z is one point six four five; for ninety-five percent confidence, two point five percent sits in each tail, and Z is one point nine six; for ninety-nine percent confidence, half a percent sits in each tail, and Z is two point five eight, or two point five seven six in full.

> G Two-tail splits: 90% (5% each tail) | 95% (2.5% each tail) | 99% (0.5% each tail)

N030 · Chant that trio once right now: one point six four five for ninety, one point nine six for ninety-five, two point five eight for ninety-nine.

> C Memory Hook 2: "1.645 for 90%, 1.96 for 95%, 2.58 for 99%."

N031 · Now watch out for the classic confusion between today's lesson and our earlier lesson on Value at Risk.

> C Contrast Card: One-Tailed 95% VaR (Z = 1.645) vs Two-Tailed 95% CI (Z = 1.96)

N032 · In Value at Risk, we only cared about the bad loss tail on one side, so ninety-five percent one-tailed used one point six four five; in a Confidence Interval, we guard both sides of the mean, so ninety-five percent two-tailed always uses one point nine six.

> G Left & right tails split 5% into 2.5% + 2.5% → Z = 1.96

N033 · Also keep three handy whole-number Standard Error benchmarks in mind from the normal curve, because one of them appeared directly in a past exam: plus or minus one Standard Error covers sixty-eight point three percent, plus or minus two Standard Errors covers ninety-five point five percent—or ninety-five point four four percent to two decimals—and plus or minus three Standard Errors covers ninety-nine point seven percent.

> B ±1 SE = 68.3% | ±2 SE = 95.5% (95.44%) | ±3 SE = 99.7%

N034 · Quick recall check before we touch the calculator: what confidence level corresponds to plus or minus two Standard Errors, and what Z value belongs to an exact ninety-five percent two-sided Confidence Interval?

> H 7 s | Prompt: ±2 SE = ?% | Exact 95% two-sided CI → Z = ?

N035 · Plus or minus two Standard Errors corresponds to ninety-five point five percent, while an exact ninety-five percent two-sided Confidence Interval uses Z equal to one point nine six.

> G ±2 SE → 95.5% | Exact 95% CI → Z = 1.96

## Part 3 · Confidence Interval for a Population Mean

N036 · Now let us sit beside Dheeraj and solve Kalpana's first request for Gomti Bank's sixty-four Small and Medium Enterprise loans.

> S Gomti Bank Mean CI Board: n = 64, x̄ = ₹45L, σ = ₹16L

N037 · The formula for a large-sample Confidence Interval for the population mean is the sample mean, plus or minus critical Z times population Standard Deviation divided by the square root of sample size.

> C Formula: CI = x̄ ± Z_(α/2) × (σ ÷ √n)

N038 · Step one is always Standard Error: take sixteen, divide by the square root of sixty-four—which is eight—and you get two lakh rupees.

> B Step 1: 16 ÷ 64 √ = → SE = ₹2.00L

N039 · Step two for the ninety-five percent interval: multiply Standard Error two by one point nine six, giving a Margin of Error of three point nine two lakh rupees.

> B Step 2 (95%): 2 × 1.96 = ₹3.92L

N040 · Step three: subtract three point nine two from forty-five to get forty-one point zero eight lakh, and add three point nine two to forty-five to get forty-eight point nine two lakh—a total interval width of seven point eight four lakh.

> G 95% CI = [₹41.08L, ₹48.92L] (width = ₹7.84L)

N041 · Now compare that against ninety-nine percent confidence on the exact same sixty-four loans: multiply Standard Error two by two point five eight to get a Margin of Error of five point one six lakh rupees, which stretches the interval out to thirty-nine point eight four lakh up to fifty point one six lakh—a wider span of ten point three two lakh.

> G 99% CI = [₹39.84L, ₹50.16L] (width = ₹10.32L) | 90% CI = [₹41.71L, ₹48.29L] (width = ₹6.58L)

N042 · Before you try one yourself, notice three guardrails Dheeraj writes in red at the bottom of the board.

> C Three Guardrails Card: (1) SE not σ | (2) FPC if n/N > 5% | (3) t-distribution if n < 30 & σ unknown

N043 · Guardrail one: never multiply Z by the raw Standard Deviation sixteen—always divide by the square root of sample size first to get Standard Error.

> B Trap: Z × σ (WRONG!) vs Z × (σ ÷ √n) (RIGHT!)

N044 · Guardrail two: if you are sampling without replacement from a finite branch portfolio and your sample exceeds five percent of the population, multiply the Standard Error by the Finite Population Multiplier before multiplying by Z.

> B Finite population (n/N > 5%): SE_adj = (σ ÷ √n) × √[(N − n) ÷ (N − 1)]

N045 · Guardrail three—and this is critical: when the sample size is large, meaning thirty or more, you may use Z even if you only have the sample Standard Deviation; when the sample size is small, meaning below thirty, Z is valid only if the population Standard Deviation is known from a normal population.

> G n ≥ 30 → Z valid | n < 30 & σ KNOWN (normal) → Z valid

N046 · If the sample size is below thirty and the population Standard Deviation is unknown, you cannot use Z—you must switch to the t-distribution with degrees of freedom equal to sample size minus one.

> G n < 30 & σ UNKNOWN → t-distribution (df = n − 1), NOT Z!

N047 · Now pick up your basic exam calculator and try a mean Confidence Interval yourself.

> S Learner Practice Card: Gold Loans at Gomti Bank

N048 · Dheeraj samples one hundred gold loans and finds a sample mean of sixty thousand rupees, with a known population Standard Deviation of fifteen thousand rupees; calculate the Standard Error, the ninety-five percent Margin of Error, and the ninety-five percent Confidence Interval.

> B Given: n = 100, x̄ = ₹60,000, σ = ₹15,000 | Find: SE, E (95%), 95% CI | H 10 s

N049 · Let us check your calculator keys: press fifteen, divide by one hundred, press the square root key, press equals, and you get one point five—that is a Standard Error of one thousand five hundred rupees.

> B Keys: 15 ÷ 100 √ = → SE = ₹1.50 thousand (₹1,500)

N050 · Multiply one point five by one point nine six to get a Margin of Error of two point nine four thousand, which is two thousand nine hundred and forty rupees; subtracting from and adding to sixty thousand gives a ninety-five percent Confidence Interval from fifty-seven thousand and sixty rupees to sixty-two thousand nine hundred and forty rupees.

> G 95% CI = [₹57,060, ₹62,940] | Check: midpoint = ₹60,000, half-width = ₹2,940

N051 · Quick follow-up check: if Dheeraj had sampled only twenty-five gold loans and only knew the sample Standard Deviation of fifteen thousand rupees—not the population Standard Deviation—could he still use Z equal to one point nine six?

> H 5 s | Prompt: n = 25, only sample s = ₹15,000 known → Z or t?

N052 · No—because sample size is below thirty and population Standard Deviation is unknown, he must use the t-distribution with twenty-four degrees of freedom instead of Z.

> G n = 25 < 30 & σ unknown → t-distribution (df = 24)

## Part 4 · Confidence Interval for a Population Proportion

N053 · Now Alka turns to Operations Officer Farooq for Kalpana's second request: the Know Your Customer compliance audit.

> S Gomti Bank Proportion Board: n = 200 accounts, x = 40 missing KYC

N054 · Farooq checked two hundred savings accounts and found forty accounts with incomplete Know Your Customer records, giving a sample proportion of forty divided by two hundred, which is zero point two zero, or twenty percent.

> B p̂ = 40 ÷ 200 = 0.20 (20%) | q̂ = 1 − 0.20 = 0.80 (80%)

N055 · The proportion Confidence Interval uses the exact same skeleton—point estimate plus or minus Z times Standard Error—except now the Standard Error of a proportion is the square root of sample proportion times one minus sample proportion, all divided by sample size.

> C Formula: p̂ ± Z_(α/2) × √[ p̂ × (1 − p̂) ÷ n ]

N056 · Let us punch Farooq's numbers straight through a basic eight-function calculator with no brackets needed: press zero point two zero, times zero point eight zero, divided by two hundred, equals—you see zero point zero zero zero eight on screen.

> B Keys: 0.2 × 0.8 ÷ 200 = → 0.0008

N057 · Now press the square root key once, and you get a Standard Error of zero point zero two eight two eight, or roughly two point eight three percent.

> B √ → SE(p̂) = 0.028284 (~2.83%)

N058 · Multiply that straight on screen by one point nine six for ninety-five percent confidence, and you get a Margin of Error of zero point zero five five four, or five point five four percent.

> B × 1.96 = → E = 0.055437 (~5.54%)

N059 · Subtract five point five four percent from twenty percent to get fourteen point four six percent, and add five point five four percent to twenty percent to get twenty-five point five four percent—so Farooq reports a ninety-five percent Confidence Interval from fourteen point four six percent to twenty-five point five four percent.

> G 95% CI = [14.46%, 25.54%] (or [0.1446, 0.2554])

N060 · Now it is your turn on the calculator with a clean set of numbers.

> S Learner Practice Card: ATM Card Activation Check

N061 · Farooq inspects four hundred debit cards and finds two hundred and fifty-six are active on digital channels; find the sample proportion, the Standard Error of the proportion, and the ninety-five percent Confidence Interval.

> B Given: n = 400, x = 256 active | Find: p̂, SE(p̂), 95% CI | H 10 s

N062 · Let us verify together: two hundred and fifty-six divided by four hundred gives a sample proportion of zero point six four, so one minus the proportion is zero point three six.

> B p̂ = 256 ÷ 400 = 0.64 | q̂ = 1 − 0.64 = 0.36

N063 · Press zero point six four, times zero point three six, divided by four hundred, equals zero point zero zero zero five seven six, and press square root—it lands cleanly on zero point zero two four, or two point four percent!

> B Keys: 0.64 × 0.36 ÷ 400 = √ → SE(p̂) = 0.024 (exact!)

N064 · Multiply zero point zero two four by one point nine six to get a Margin of Error of zero point zero four seven zero, or four point seven zero percent; subtracting and adding around sixty-four percent gives a ninety-five percent Confidence Interval from fifty-nine point three zero percent to sixty-eight point seven zero percent.

> G 95% CI = [59.30%, 68.70%]

## Part 5 · Finding the Minimum Sample Size Needed

N065 · Kalpana's final question is one that appears frequently in bank audits and in the exam: before we even draw next quarter's sample, how many files must we inspect to guarantee that our Margin of Error stays within a chosen cap?

> S Sample Size Board: Solving for n given target E

N066 · Let us solve the mean version first: Kalpana wants a ninety-five percent Confidence Interval for Small and Medium Enterprise loans, where population Standard Deviation is sixteen lakh rupees, with a Margin of Error no larger than two point five zero lakh rupees.

> B Mean target: 95% (Z = 1.96), σ = ₹16L, E = ₹2.50L

N067 · Rearranging the Margin of Error formula gives sample size equal to the square of critical Z times Standard Deviation divided by target Margin of Error.

> C Formula (Mean): n = (Z × σ ÷ E)²

N068 · On a basic calculator without a squaring key, compute the inside first: press one point nine six, times sixteen, divided by two point five, equals twelve point five four four; then multiply twelve point five four four by itself—press times equals—and you get one hundred and fifty-seven point three five.

> B Keys: 1.96 × 16 ÷ 2.5 = (12.544) → × = → 157.3519

N069 · Stop right here—do not round one hundred and fifty-seven point three five down to one hundred and fifty-seven!

> G TRAP: 157.35 → 158 (NEVER 157!)

N070 · If Dheeraj inspects only one hundred and fifty-seven loans, his Margin of Error will be slightly larger than two point five zero lakh rupees, violating Kalpana's cap—so required sample size must always be rounded up to the next whole integer, giving one hundred and fifty-eight loans.

> B Required n = 158 SME loans

N071 · Now look at the proportion version for Farooq's Know Your Customer audit: Kalpana wants a ninety-five percent Confidence Interval within plus or minus four percent—zero point zero four—and she tells Farooq to assume no prior estimate of the mismatch rate is available.

> C Formula (Proportion): n = Z² × p × q ÷ E² | No prior p → use conservative p = 0.50, q = 0.50

N072 · When no prior proportion is given, we plug in the conservative worst-case value of zero point five zero for both p and q, because zero point five times zero point five equals zero point two five—the largest possible spread; and remember our rule: any fraction in sample size climbs up to the next whole number.

> C Memory Hook 4: "Any fraction in sample size climbs up to the next whole number."

N073 · Let us compute it on the basic calculator: since the square root of zero point two five is zero point five zero, press one point nine six, times zero point five, divided by zero point zero four, equals twenty-four point five; then multiply twenty-four point five by itself to get six hundred point two five—and round up to six hundred and one accounts!

> B Keys: 1.96 × 0.5 ÷ 0.04 = (24.5) → × = → 600.25 → n = 601 accounts

N074 · Now test your own hand with a quick sample-size problem for teller waiting time.

> S Learner Practice Card: Teller Waiting Time Sample Size

N075 · Suppose population Standard Deviation of daily teller waiting time is six minutes, and Alka wants a ninety-five percent Confidence Interval with a Margin of Error no greater than one point five minutes; how many customers must she time?

> B Given: σ = 6 min, E = 1.5 min, 95% (Z = 1.96) | Find: minimum n | H 10 s

N076 · Check your steps: press one point nine six, times six, divided by one point five, equals seven point eight four; multiply seven point eight four by itself to get sixty-one point four seven, and climb up to the next whole number—sixty-two customers.

> G 1.96 × 6 ÷ 1.5 = 7.84 → 7.84 × 7.84 = 61.4656 → n = 62 customers

## Part 6 · Working Backwards from a Given Confidence Interval

N077 · Sometimes the exam flips the problem around: instead of giving you the mean and asking for the interval, it hands you the finished interval and asks for the point estimate and the Margin of Error.

> S Backwards Board: Given [L, U] → Find Point Estimate & Margin of Error E

N078 · Because every Confidence Interval is perfectly symmetric around the point estimate, the point estimate sits dead in the middle—the average of the lower limit and upper limit.

> C Formulas: Point Estimate = (L + U) ÷ 2 | Margin of Error E = (U − L) ÷ 2

N079 · And the Margin of Error is simply half the total width—upper limit minus lower limit, divided by two.

> B Example: Housing Loan 95% CI = [₹28L, ₹36L]

N080 · Watch how fast this is: if a ninety-five percent Confidence Interval for average housing loans is twenty-eight lakh rupees to thirty-six lakh rupees, the sample mean is twenty-eight plus thirty-six divided by two, which is thirty-two lakh rupees, and the Margin of Error is thirty-six minus twenty-eight divided by two, which is four lakh rupees.

> G x̄ = (28 + 36) ÷ 2 = ₹32L | E = (36 − 28) ÷ 2 = ₹4L

N081 · Remember that pairing: half the sum finds the center; half the gap finds the margin.

> C Memory Hook 3: "Half the sum finds the center; half the gap finds the margin."

N082 · Try one backwards check right now without even needing a long formula: if a ninety-five percent Confidence Interval for a branch's digital-payment share is fifty-four percent to sixty-six percent, what were the sample proportion and the Margin of Error?

> B Given: CI = [54%, 66%] | Find: p̂ and E | H 7 s

N083 · Fifty-four plus sixty-six is one hundred and twenty, divided by two gives a sample proportion of sixty percent; sixty-six minus fifty-four is twelve, divided by two gives a Margin of Error of six percent.

> G p̂ = 60% | E = 6%

## Part 7 · One Quick Card: Type One Error and Type Two Error

N084 · Before we move to our five-question case study, let us put one clean card on the board for two error terms that sit right beside confidence intervals and showed up directly in a past exam.

> C Error Card (2×2): Type I Error (α) vs Type II Error (β)

N085 · A Type One error occurs when you reject a null hypothesis that is actually true—a false alarm whose probability is alpha, matching the tail risk outside your confidence level.

> G Type I Error (α): Reject a TRUE null hypothesis (False Alarm)

N086 · A Type Two error occurs when you fail to reject a null hypothesis that is actually false—a missed defect whose probability is beta.

> G Type II Error (β): Fail to reject a FALSE null hypothesis (Missed Defect)

N087 · Quick five-count check: if an audit test rejects a true null hypothesis, is that a Type One error or a Type Two error?

> H 5 s | Prompt: Rejecting a true null hypothesis = ?

N088 · That is a Type One error—rejecting what is true is always Type One.

> B Reject true H₀ → Type I Error (α)

## Part 8 · Five-Question Case Study: Godavari Commercial Bank, Rajahmundry

N089 · Now let us step into a brand-new branch and test everything you just learned in an exam-style five-question case study.

> S Godavari Commercial Bank, Rajahmundry | Branch Manager Bhaskar, Credit Officer Anuradha, Audit Officer Madhukar

N090 · At Godavari Commercial Bank in Rajahmundry, Branch Manager Bhaskar receives two audit summaries before the zonal inspection.

> C Case Data Table: Part A (Anuradha — Working Capital): n = 64, x̄ = ₹50L, σ = ₹12L | Part B (Madhukar — Mobile Banking): n = 400, x = 260 active

N091 · First, Credit Officer Anuradha sampled sixty-four working-capital accounts and found a sample mean balance of fifty lakh rupees, with a known population Standard Deviation of twelve lakh rupees.

> B Part A: n = 64 | x̄ = ₹50L | σ = ₹12L

N092 · Second, Audit Officer Madhukar surveyed four hundred savings customers and found two hundred and sixty actively use mobile banking.

> B Part B: n = 400 | x = 260 | p̂ = 260 ÷ 400 = 0.65

N093 · Question one: compute the Standard Error of Anuradha's sample mean working-capital balance.

> B Case Q1: Find SE(x̄) for n = 64, σ = ₹12L | H 10 s

N094 · Twelve divided by the square root of sixty-four is twelve divided by eight, giving a Standard Error of one point five zero lakh rupees.

> G Q1 Answer: SE = 12 ÷ 8 = ₹1.50L

N095 · Question two: using that Standard Error, calculate the ninety-five percent Confidence Interval for the true mean working-capital balance; note that Z is not printed in the prompt.

> B Case Q2: Find 95% CI (recall Z = 1.96) | H 10 s

N096 · Recall Z equal to one point nine six, multiply by one point five zero to get a Margin of Error of two point nine four lakh rupees, then subtract from and add to fifty lakh—giving forty-seven point zero six lakh to fifty-two point nine four lakh.

> G Q2 Answer: E = 1.96 × 1.50 = ₹2.94L → 95% CI = [₹47.06L, ₹52.94L]

N097 · Question three: if Bhaskar asks Anuradha to raise confidence from ninety-five percent to ninety-nine percent on the same sixty-four accounts, what happens to the Standard Error and the interval width, and what is the new Margin of Error?

> B Case Q3: 95% → 99% (Z = 2.58): effect on SE & width + new E | H 10 s

N098 · The Standard Error stays unchanged at one point five zero lakh rupees, the interval gets wider, and the new Margin of Error is two point five eight times one point five zero, which equals three point eight seven lakh rupees—stretching the interval to forty-six point one three lakh up to fifty-three point eight seven lakh.

> G Q3 Answer: SE unchanged (₹1.50L), width increases, new E = 2.58 × 1.50 = ₹3.87L → [₹46.13L, ₹53.87L]

N099 · Question four: turn to Madhukar's mobile-banking survey of four hundred customers where two hundred and sixty are active; compute the Standard Error of the sample proportion and the ninety-five percent Confidence Interval.

> B Case Q4: n = 400, x = 260 (p̂ = 0.65) → Find SE(p̂) and 95% CI | H 15 s

N100 · Sample proportion is two hundred and sixty divided by four hundred, which is zero point six five, so one minus the proportion is zero point three five; press zero point six five, times zero point three five, divided by four hundred, equals zero point zero zero zero five six eight seven five, press square root, and you get a Standard Error of zero point zero two three eight five.

> B Keys: 0.65 × 0.35 ÷ 400 = √ → SE(p̂) = 0.023848 (~2.385%)

N101 · Multiply that by one point nine six to get a Margin of Error of zero point zero four six seven, or four point six seven percent; subtracting from and adding to sixty-five percent gives a ninety-five percent Confidence Interval from sixty point three three percent to sixty-nine point six seven percent.

> G Q4 Answer: E = 4.67% → 95% CI = [60.33%, 69.67%]

N102 · Question five: next quarter, Head Office wants a ninety-five percent Confidence Interval for mobile-banking share with a Margin of Error within plus or minus two percent, using the conservative worst-case proportion of zero point five zero; how many customers must Madhukar survey?

> B Case Q5: 95% (Z = 1.96), p = q = 0.50, E = 0.02 → Find minimum n | H 10 s

N103 · Press one point nine six, times zero point five, divided by zero point zero two, equals forty-nine; multiply forty-nine by forty-nine, and it lands on an exact whole number—two thousand four hundred and one customers!

> G Q5 Answer: (1.96 × 0.5 ÷ 0.02)² = 49² = 2,401 customers

N104 · Look at that: you just cleared a full five-question exam case study covering mean intervals, width behavior, proportion intervals, and sample-size planning—all on a basic calculator.

> S Case study complete — 5 of 5 verified

## Wrap-up, Recall, and Homework

N105 · Let us do a fast three-point closing recall while the board is still fresh in your mind.

> C Closing Recall Card (3 quick checks)

N106 · First: name the three two-sided critical Z values for ninety percent, ninety-five percent, and ninety-nine percent confidence, and state what happens to interval width as confidence rises.

> H 8 s | Recall 1: 90% / 95% / 99% Z values + width direction

N107 · One point six four five for ninety percent, one point nine six for ninety-five percent, and two point five eight for ninety-nine percent—and as confidence rises, the interval gets wider while Standard Error stays unchanged.

> G 1.645 · 1.96 · 2.58 | Higher confidence = wider net

N108 · Second: when sample size is below thirty and population Standard Deviation is unknown, which distribution replaces Z, and how do you round a calculated sample size of six hundred point two five?

> H 8 s | Recall 2: n < 30 & σ unknown + rounding 600.25

N109 · Use the t-distribution with degrees of freedom equal to sample size minus one, and always round required sample size up to the next whole integer—six hundred and one.

> G t-distribution (df = n − 1) | Always round n UP (600.25 → 601)

N110 · Third: how do you recover the point estimate and Margin of Error from a finished interval, and which error rejects a true null hypothesis?

> H 8 s | Recall 3: Backwards from [L, U] + Rejecting true H₀

N111 · Half the sum of the two limits gives the point estimate, half the gap gives the Margin of Error, and rejecting a true null hypothesis is a Type One error.

> G (L+U)÷2 = center | (U−L)÷2 = E | Reject true H₀ = Type I error

N112 · The near miss is grabbing one point six four five for a ninety-five percent Confidence Interval or rounding a sample size down to the nearest integer—never let either slip past you.

> C Near-miss watch: 1.96 (not 1.645) for 95% CI | Round n UP

N113 · Here is your homework for our next class: if a ninety-five percent Confidence Interval for average branch deposit is thirty-eight lakh rupees to forty-six lakh rupees, what were the sample mean and the Margin of Error?

> C Homework for A18: 95% CI = [₹38L, ₹46L] → Find x̄ and E

N114 · Keep those three critical numbers close, and I will meet you in our next class.

> S Closing slate · End of A17
