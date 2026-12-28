# STUDENT_ABM_A_13: the whole subject as a student · A17 to A17

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_13.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 13 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A17: How Wide Should the Net Be? Confidence Intervals for a Mean and a Proportion

**Warm-up**
N001: Pick up the single point estimate we left on the table last time, and let us build a safety lane around it.
N002: First, let us check the homework from our last session on point estimates.
N003: You had a branch sample of sixty-four Small and Medium Enterprise loans with a sample mean of forty-five lakh rupees and a population standard deviation of sixteen lakh rupees, and I asked why reporting forty-five lakh rupees alone to the Credit Committee is risky.
N004: Because a single point estimate has zero width and almost never lands on the exact true population mean; here the Standard Error is sixteen divided by the square root of sixty-four, which is sixteen divided by eight, giving two lakh rupees, so adding a plus or minus margin of error tells the committee both the estimate and its precision.
N005: That brings us straight to today's question at Gomti Bank in Lucknow: how wide should our safety lane be?
N006: Regional Credit Head Kalpana has just called Branch Manager Alka with two urgent requests before the quarterly review.
N007: First, for those sixty-four Small and Medium Enterprise loans averaging forty-five lakh rupees, she wants both a ninety-five per cent and a ninety-nine per cent Confidence Interval for the true average loan size.
N008: Second, Operations Officer Farooq just audited two hundred savings accounts and found forty missing updated Know Your Customer records, so Kalpana wants a ninety-five per cent Confidence Interval for the branch's true mismatch rate, plus the exact sample size needed next quarter to hold the error within plus or minus four per cent.
N009: By the end of this class, you will build confidence intervals for both a mean and a proportion, work backwards from a given interval, compute required sample sizes without falling into the rounding trap, and handle a five-question case study with ease.
[MIND MAP ON SCREEN: "Lesson roadmap: Meaning & Width → Z Values → Mean CI → Proportion CI → Sample Size → Working Backwards → Type I & II → Case Study"]

**Part 1 · What a Confidence Interval Really Means and Why Width Changes**
N010: Every Confidence Interval has the same two-part skeleton: you start at your point estimate in the middle, and you step out by one Margin of Error to the left and one Margin of Error to the right.
N011: That Margin of Error is simply the critical Z value multiplied by the Standard Error.
N012: Here is a question that trips up even experienced bankers: when we report a ninety-five per cent Confidence Interval, what does ninety-five per cent confident actually mean?
N013: Imagine Dheeraj drew one hundred separate random samples of sixty-four loans from the same branch portfolio and built one hundred separate confidence intervals using the same formula.
N014: Roughly ninety-five of those one hundred intervals would capture the fixed true population mean, while about five would miss it.
N015: Notice what it does not mean: once you calculate one specific interval, the true population mean is a fixed number—it is not jumping around inside your interval with a ninety-five per cent probability.
N016: Either your single calculated interval caught the fixed true mean or it missed it; ninety-five per cent is our confidence in the net-casting method, not a probability attached to a moving target.
N017: Hold that picture of casting a net, because it instantly solves a favorite multiple-choice question on interval width.
N018: Suppose Alka asks Dheeraj to raise the confidence level from ninety per cent to ninety-five per cent, and then to ninety-nine per cent, keeping the same sixty-four loans.
[MIND MAP ON SCREEN: "Stacked brackets: 90% (inner) → 95% (middle) → 99% (outer)"]
N019: Think for a moment: as the confidence level goes up from ninety per cent to ninety-five per cent, does the interval become wider or narrower, and does the Standard Error change?
(pause 7 seconds)
N020: If you want to be ninety-nine per cent sure your net catches the true mean instead of ninety per cent sure, you must cast a wider net—so the interval gets wider, meaning more certainty but less precision.
N021: Meanwhile, the Standard Error depends only on the standard deviation and the sample size, so raising the confidence level leaves the Standard Error completely unchanged.
N022: Keep this rule in your pocket: higher confidence casts a wider net; a bigger sample tightens the net.
N023: Why does a bigger sample tighten the net? Because sample size sits under the square root in the denominator of Standard Error, so raising the sample size shrinks the Standard Error and makes the interval narrower.
N024: Wait—notice one subtlety: because of the square root, to cut the Margin of Error in half, you cannot just double the sample size; you must multiply the sample size by four.
N025: Let us check that quickly: if a sample of sixty-four gives a Standard Error of two, what sample size would cut the Standard Error in half to one?
(pause 8 seconds)
N026: Four times sixty-four, which is two hundred and fifty-six, because the square root of two hundred and fifty-six is sixteen, and sixteen divided by sixteen equals one.

**Part 2 · The Critical Z Values You Must Know by Heart**
N027: In a past exam, officers were asked to build a ninety-five per cent Confidence Interval and the Z value was not printed in the question.
N028: That is why you must carry three two-sided critical Z numbers in your head when you walk into the exam hall.
N029: For ninety per cent confidence, five per cent sits in each tail and Z is one point six four five. For ninety-five per cent confidence, two point five per cent sits in each tail and Z is one point nine six. For ninety-nine per cent confidence, half a per cent sits in each tail and Z is two point five eight — two point five seven six in full.
N030: Say the three once aloud: one point six four five for ninety, one point nine six for ninety-five, two point five eight for ninety-nine.
N031: Now watch out for the classic confusion between today's lesson and our earlier lesson on Value at Risk.
N032: In Value at Risk, we only cared about the bad loss tail on one side, so ninety-five per cent one-tailed used one point six four five; in a Confidence Interval, we guard both sides of the mean, so ninety-five per cent two-tailed always uses one point nine six.
N033: Also keep three handy whole-number Standard Error benchmarks in mind from the normal curve, because one of them appeared directly in a past exam: plus or minus one Standard Error covers sixty-eight point three per cent, plus or minus two Standard Errors covers ninety-five point five percent—or ninety-five point four four per cent to two decimals—and plus or minus three Standard Errors covers ninety-nine point seven per cent.
N034: Quick recall check before we touch the calculator: what confidence level corresponds to plus or minus two Standard Errors, and what Z value belongs to an exact ninety-five per cent two-sided Confidence Interval?
(pause 7 seconds)
N035: Plus or minus two Standard Errors corresponds to ninety-five point five per cent, while an exact ninety-five per cent two-sided Confidence Interval uses Z equal to one point nine six.

**Part 3 · Confidence Interval for a Population Mean**
N036: Now let us sit beside Dheeraj and solve Kalpana's first request for Gomti Bank's sixty-four Small and Medium Enterprise loans.
N037: The formula for a large-sample Confidence Interval for the population mean is the sample mean, plus or minus critical Z times population Standard Deviation divided by the square root of sample size.
N038: Step one is always Standard Error: take sixteen, divide by the square root of sixty-four—which is eight—and you get two lakh rupees.
N039: Step two for the ninety-five per cent interval: multiply Standard Error two by one point nine six, giving a Margin of Error of three point nine two lakh rupees.
N040: Step three: subtract three point nine two from forty-five to get forty-one point zero eight lakh, and add three point nine two to forty-five to get forty-eight point nine two lakh—a total interval width of seven point eight four lakh.
N041: Now compare that against ninety-nine per cent confidence on the same sixty-four loans: multiply Standard Error two by two point five eight to get a Margin of Error of five point one six lakh rupees, which stretches the interval out to thirty-nine point eight four lakh up to fifty point one six lakh—a wider span of ten point three two lakh.
N042: Before you try one yourself, keep three strict guardrails in mind.
N043: Guardrail one: never multiply Z by the raw Standard Deviation sixteen—always divide by the square root of sample size first to get Standard Error.
N044: Guardrail two: if you are sampling without replacement from a finite branch portfolio and your sample exceeds five per cent of the population, multiply the Standard Error by the Finite Population Multiplier before multiplying by Z. The multiplier is a square root: the population minus the sample, divided by the population minus one.
N044a: A quick example, so that it stays. The population standard deviation is twelve, the sample is one hundred and forty-four, and the whole branch has only four hundred accounts. What is the corrected Standard Error?
(pause 25 seconds)
N044b: First, twelve divided by the square root of one hundred and forty-four. That is twelve divided by twelve, which is one. Now the multiplier. Four hundred minus one hundred and forty-four is two hundred and fifty-six. Below stands four hundred minus one, three hundred and ninety-nine. Divide them, and you get zero point six four one six. Its square root is zero point eight zero. So the Standard Error shrinks from one to zero point eight.
N045: Guardrail three—and this is critical: when the sample size is large, meaning thirty or more, you may use Z even if you only have the sample Standard Deviation; when the sample size is small, meaning below thirty, Z is valid only if the population Standard Deviation is known from a normal population.
N046: If the sample size is below thirty and the population Standard Deviation is unknown, you cannot use Z—you must switch to the t-distribution with degrees of freedom equal to sample size minus one.
N047: Now pick up your basic exam calculator and try a mean Confidence Interval yourself.
N048: Dheeraj samples one hundred gold loans and finds a sample mean of sixty thousand rupees, with a known population Standard Deviation of fifteen thousand rupees; calculate the Standard Error, the ninety-five per cent Margin of Error, and the ninety-five per cent Confidence Interval.
(pause 20 seconds)
N049: Let us check your calculator keys, working in thousands: press fifteen, divide by one hundred, then press the square root key, which turns the one hundred into ten. Press equals, and you get one point five, a Standard Error of one thousand five hundred rupees.
N050: Multiply one point five by one point nine six to get a Margin of Error of two point nine four thousand, which is two thousand nine hundred and forty rupees; subtracting from and adding to sixty thousand gives a ninety-five per cent Confidence Interval from fifty-seven thousand and sixty rupees to sixty-two thousand nine hundred and forty rupees.
N051: Quick follow-up check: if Dheeraj had sampled only twenty-five gold loans and only knew the sample Standard Deviation of fifteen thousand rupees—not the population Standard Deviation—could he still use Z equal to one point nine six?
(pause 5 seconds)
N052: No—because sample size is below thirty and population Standard Deviation is unknown, he must use the t-distribution with twenty-four degrees of freedom instead of Z.
N052a: Let us do one with t. The sample is twenty-five accounts, the mean is forty thousand rupees, and the sample Standard Deviation is ten thousand. The paper gives you the t value for twenty-four degrees of freedom, two point zero six four. What is the ninety-five per cent interval?
(pause 18 seconds)
N052b: Ten divided by five is two. Two times two point zero six four is four point one two eight. So the interval runs from thirty-five point eight seven two to forty-four point one two eight thousand rupees. With one point nine six it would be a little narrower, and wrong.

**Part 4 · Confidence Interval for a Population Proportion**
N053: Now Alka turns to Operations Officer Farooq for Kalpana's second request: the Know Your Customer compliance audit.
N054: Farooq checked two hundred savings accounts and found forty accounts with incomplete Know Your Customer records, giving a sample proportion of forty divided by two hundred, which is zero point two zero, or twenty per cent.
N055: The proportion Confidence Interval uses the same skeleton—point estimate plus or minus Z times Standard Error—except now the Standard Error of a proportion is the square root of sample proportion times one minus sample proportion, all divided by sample size.
N056: Let us punch Farooq's numbers straight through a basic eight-function calculator with no brackets needed: press zero point two zero, times zero point eight zero, divided by two hundred, equals—you see zero point zero zero zero eight on screen.
N057: Now press the square root key once, and you get a Standard Error of zero point zero two eight two eight, or roughly two point eight three per cent.
N058: Multiply that straight on screen by one point nine six for ninety-five per cent confidence, and you get a Margin of Error of zero point zero five five four, or five point five four per cent.
N059: Subtract five point five four per cent from twenty per cent to get fourteen point four six per cent, and add five point five four per cent to twenty per cent to get twenty-five point five four percent—so Farooq reports a ninety-five per cent Confidence Interval from fourteen point four six per cent to twenty-five point five four per cent.
N060: Now it is your turn on the calculator with a clean set of numbers.
N061: Farooq inspects four hundred debit cards and finds two hundred and fifty-six are active on digital channels; find the sample proportion, the Standard Error of the proportion, and the ninety-five per cent Confidence Interval.
(pause 25 seconds)
N062: Let us verify together: two hundred and fifty-six divided by four hundred gives a sample proportion of zero point six four, so one minus the proportion is zero point three six.
N063: Press zero point six four, times zero point three six, divided by four hundred, equals zero point zero zero zero five seven six, and press square root—it lands cleanly on zero point zero two four, or two point four per cent.
N064: Multiply zero point zero two four by one point nine six to get a Margin of Error of zero point zero four seven zero, or four point seven zero percent; subtracting and adding around sixty-four per cent gives a ninety-five per cent Confidence Interval from fifty-nine point three zero per cent to sixty-eight point seven zero per cent.
N064s: One quick twist from an older exam paper used forty files where fifteen per cent were defective, and asked for both Standard Errors—one for the proportion and one for the count. The Standard Error of the proportion — square root of zero point one five times zero point eight five divided by forty — is zero point zero five six five, while the Standard Error of the count of defective files is simply forty times that, about two point two six files.

**Part 5 · Finding the Minimum Sample Size Needed**
N065: Kalpana's final question is one that appears frequently in bank audits and in the exam: before we even draw next quarter's sample, how many files must we inspect to guarantee that our Margin of Error stays within a chosen cap?
N066: Let us solve the mean version first: Kalpana wants a ninety-five per cent Confidence Interval for Small and Medium Enterprise loans, where population Standard Deviation is sixteen lakh rupees, with a Margin of Error no larger than two point five zero lakh rupees.
N067: Rearranging the Margin of Error formula gives sample size equal to the square of critical Z times Standard Deviation divided by target Margin of Error.
N068: On a basic calculator without a squaring key, compute the inside first: press one point nine six, times sixteen, divided by two point five, equals twelve point five four four; then multiply twelve point five four four by itself to get one hundred and fifty-seven point three five.
N069: Be careful here — do not round one hundred and fifty-seven point three five down to one hundred and fifty-seven.
N070: If Dheeraj inspects only one hundred and fifty-seven loans, his Margin of Error will be slightly larger than two point five zero lakh rupees, violating Kalpana's cap—so required sample size must always be rounded up to the next whole integer, giving one hundred and fifty-eight loans.
N071: Now look at the proportion version for Farooq's Know Your Customer audit: Kalpana wants a ninety-five per cent Confidence Interval within plus or minus four percent—zero point zero four—and she tells Farooq to assume no prior estimate of the mismatch rate is available.
N072: When no prior proportion is given, we plug in the conservative worst-case value of zero point five zero for both p and q, because zero point five times zero point five equals zero point two five—the largest possible spread; and remember our rule: any fraction in sample size climbs up to the next whole number.
N073: Let us compute it on the basic calculator: since the square root of zero point two five is zero point five zero, press one point nine six, times zero point five, divided by zero point zero four, equals twenty-four point five; then multiply twenty-four point five by itself to get six hundred point two five—and round up to six hundred and one accounts.
N073a: If an earlier survey already gives you a prior proportion, plug that proportion and one minus that proportion into the formula instead of zero point five zero. For example, with twenty per cent and a five per cent margin, one point nine six squared times zero point two zero times zero point eight zero, divided by zero point zero five squared, gives two hundred and forty-five point nine, which rounds up to two hundred and forty-six accounts.
N073b: One small check before you use Z for a proportion. The expected number of yes answers, n times p, and of no answers, n times q, should both be at least five. Here q is simply one minus p.
N074: Now test your own hand with a quick sample-size problem for teller waiting time.
N075: Suppose population Standard Deviation of daily teller waiting time is six minutes, and Alka wants a ninety-five per cent Confidence Interval with a Margin of Error no greater than one point five minutes; how many customers must she time?
(pause 15 seconds)
N076: Check your steps: press one point nine six, times six, divided by one point five, equals seven point eight four; multiply seven point eight four by itself to get sixty-one point four seven, and climb up to the next whole number—sixty-two customers.

**Part 6 · Working Backwards from a Given Confidence Interval**
N077: Sometimes the exam flips the problem around: instead of giving you the mean and asking for the interval, it hands you the finished interval and asks for the point estimate and the Margin of Error.
N078: Because every Confidence Interval is perfectly symmetric around the point estimate, the point estimate sits dead in the middle—the average of the lower limit and upper limit.
N079: And the Margin of Error is simply half the total width—upper limit minus lower limit, divided by two.
N080: Watch how fast this is: if a ninety-five per cent Confidence Interval for average housing loans is twenty-eight lakh rupees to thirty-six lakh rupees, the sample mean is twenty-eight plus thirty-six divided by two, which is thirty-two lakh rupees, and the Margin of Error is thirty-six minus twenty-eight divided by two, which is four lakh rupees.
N081: Remember that pairing: half the sum finds the center; half the gap finds the margin.
N082: Try one backwards check right now without even needing a long formula: if a ninety-five per cent Confidence Interval for a branch's digital-payment share is fifty-four per cent to sixty-six per cent, what were the sample proportion and the Margin of Error?
(pause 7 seconds)
N083: Fifty-four plus sixty-six is one hundred and twenty, divided by two gives a sample proportion of sixty percent; sixty-six minus fifty-four is twelve, divided by two gives a Margin of Error of six per cent.

**Part 7 · One Quick Card: Type One Error and Type Two Error**
N084: Before we move to our five-question case study, notice how the tail risk outside a confidence interval connects directly to two hypothesis-testing error terms that showed up in a past exam.
N085: A Type One error occurs when you reject a starting assumption—called a null hypothesis—that is actually true: a false alarm whose probability is alpha, matching the tail risk outside your confidence level.
N086: A Type Two error occurs when you fail to reject a null hypothesis that is actually false—a missed defect whose probability is beta.
N087: Quick check with a branch. The starting assumption says, this branch is clean. It really is clean, but the audit team calls it dirty. Is that a Type One error or a Type Two error?
(pause 5 seconds)
N088: That is a Type One error—rejecting what is true is always Type One.
N088a: Before our case study, one more test. Today's story does not need it, but past exams have asked for its name. To compare the means of two groups, a t-test or Z-test is enough. Now take the average deposits of three branches or more. To compare them all at once we use Analysis of Variance, or ANOVA. It works with the F ratio: the variation between the groups, divided by the variation inside the groups.
N088b: An officer wants to compare the average waiting time in five branches in one test. t-test or ANOVA?
(pause 4 seconds)
N088c: ANOVA, because there are more than two averages.

**Part 8 · Five-Question Case Study: Godavari Commercial Bank, Rajahmundry**
N089: Now let us step into a brand-new branch and test everything you just learned in an exam-style five-question case study.
N090: At Godavari Commercial Bank in Rajahmundry, Branch Manager Bhaskar receives two audit summaries before the zonal inspection.
N091: First, Credit Officer Anuradha sampled sixty-four working-capital accounts and found a sample mean balance of fifty lakh rupees, with a known population Standard Deviation of twelve lakh rupees.
N092: Second, Audit Officer Madhukar surveyed four hundred savings customers and found two hundred and sixty actively use mobile banking.
N093: Question one: compute the Standard Error of Anuradha's sample mean working-capital balance.
(pause 10 seconds)
N094: Twelve divided by the square root of sixty-four is twelve divided by eight, giving a Standard Error of one point five zero lakh rupees.
N095: Question two: using that Standard Error, calculate the ninety-five per cent Confidence Interval for the true mean working-capital balance; note that Z is not printed in the prompt.
(pause 15 seconds)
N096: Recall Z equal to one point nine six, multiply by one point five zero to get a Margin of Error of two point nine four lakh rupees, then subtract from and add to fifty lakh—giving forty-seven point zero six lakh to fifty-two point nine four lakh.
N097: Question three: if Bhaskar asks Anuradha to raise confidence from ninety-five per cent to ninety-nine per cent on the same sixty-four accounts, what happens to the Standard Error and the interval width, and what is the new Margin of Error?
(pause 15 seconds)
N098: The Standard Error stays unchanged at one point five zero lakh rupees, the interval gets wider, and the new Margin of Error is two point five eight times one point five zero, which equals three point eight seven lakh rupees—stretching the interval to forty-six point one three lakh up to fifty-three point eight seven lakh.
N099: Question four: turn to Madhukar's mobile-banking survey of four hundred customers where two hundred and sixty are active; compute the Standard Error of the sample proportion and the ninety-five per cent Confidence Interval.
(pause 25 seconds)
N100: Sample proportion is two hundred and sixty divided by four hundred, which is zero point six five, so one minus the proportion is zero point three five. Press zero point six five times zero point three five divided by four hundred equals zero point zero zero zero five six eight seven five. Press the square root key and you get a Standard Error of zero point zero two three eight five.
N101: Multiply that by one point nine six to get a Margin of Error of zero point zero four six seven, or four point six seven percent; subtracting from and adding to sixty-five per cent gives a ninety-five per cent Confidence Interval from sixty point three three per cent to sixty-nine point six seven per cent.
N102: Question five: next quarter, Head Office wants a ninety-five per cent Confidence Interval for mobile-banking share with a Margin of Error within plus or minus two per cent, using the conservative worst-case proportion of zero point five zero; how many customers must Madhukar survey?
(pause 15 seconds)
N103: Press one point nine six, times zero point five, divided by zero point zero two, equals forty-nine; multiply forty-nine by forty-nine, and it lands on an exact whole number—two thousand four hundred and one customers.
N104: That was a full five-mark case, and the basic calculator was enough.

**Wrap-up, Recall, and Homework**
N105: Let us do a fast three-point closing recall while the board is still fresh in your mind.
N106: First: name the three two-sided critical Z values for ninety per cent, ninety-five per cent, and ninety-nine per cent confidence, and state what happens to interval width as confidence rises.
(pause 12 seconds)
N107: One point six four five for ninety per cent, one point nine six for ninety-five per cent, and two point five eight for ninety-nine percent—and as confidence rises, the interval gets wider while Standard Error stays unchanged.
N108: Second: when sample size is below thirty and population Standard Deviation is unknown, which distribution replaces Z, and how do you round a calculated sample size of six hundred point two five?
(pause 8 seconds)
N109: Use the t-distribution with degrees of freedom equal to sample size minus one, and always round required sample size up to the next whole integer—six hundred and one.
N110: Third: how do you recover the point estimate and Margin of Error from a finished interval, and which error rejects a true null hypothesis?
(pause 8 seconds)
N111: Half the sum of the two limits gives the point estimate, half the gap gives the Margin of Error, and rejecting a true null hypothesis is a Type One error.
[MIND MAP ON SCREEN: centre "Confidence Intervals" · "Meaning and Width: Point estimate plus-minus Z × SE; 95% describes method, not moving mean; Higher confidence widens net, SE unchanged; Bigger sample tightens net, 4x halves error" · "Critical Z Values: 90% two-sided Z = 1.645; 95% two-sided Z = 1.96 (trap); 99% two-sided Z = 2.58; 1SE 68.3%, 2SE 95.5%, 3SE 99.7%" · "CI for Mean: x-bar plus-minus Z × sigma/root(n); Apply FPC if without replacement and >5%; Small n<30, unknown sigma uses t(n-1)" · "CI for Proportion: p-hat = x / n; SE = root(p-hat(1-p-hat)/n); Interval = p-hat plus-minus Z × SE" · "Minimum Sample Size: Mean n = (Z×sigma/E)²; Proportion worst-case p = q = 0.50; Always round sample size up (trap)" · "Reverse CI and Errors: Point estimate = half sum of limits; Margin of Error = half limit gap; Type 1 alpha rejects true null; Type 2 beta misses false null"]
N112: Two slips cost marks here. One is taking one point six four five for a ninety-five per cent Confidence Interval. The other is rounding a sample size down, when it must always go up.
N113: Here is your homework for our next class: if a ninety-five per cent Confidence Interval for average branch deposit is thirty-eight lakh rupees to forty-six lakh rupees, what were the sample mean and the Margin of Error?
N114: Keep one point nine six close at hand; next time we put two columns side by side and ask whether they move together.
