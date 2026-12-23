# A14 · "One Hundred Files from Two Thousand: Sampling Methods and the Standard Error" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, every point fixed · before that: c1.1 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A14_r1.md`), corrected by Claude; every sum checked · blind listening r1: 8 / 8 / 9 / 9
- Syllabus: A2.1, A2.2. Facts with opened sources: `gemini_ABM_SCRIPT_A14_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Vaigai Commercial Bank, Tiruchirappalli: Subramani, Revathi, Harikrishna.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Come in and take a seat; one short check first, and then a steel cabinet full of loan files.

> 1 S: "Lucknow branch morning, Gomti Bank desk"
> 2 C: "Opening card: CAIIB Advanced Bank Management · Module A · Sampling Methods & Standard Error · May / June 2027"

N002 · Before we open today's files, let us check the homework from our last class on Value at Risk.

> 1 N: "Answer A13 homework first"

N003 · The question gave you a one-day ninety-five per cent Value at Risk of forty lakh rupees and asked for the four-day ninety-five per cent Value at Risk, assuming independent daily returns with zero mean.

> 1 C: "Board: 1-day 95% VaR = ₹40 lakh | Horizon = 4 days"

N004 · You scale by the square root of time: the square root of four is two, and forty multiplied by two gives eighty lakh rupees.

> 1 B: "Write: 4-day VaR = 40 × √4 = 40 × 2 = ₹80 lakh"
> 2 G: "Highlight ₹80 lakh"

N005 · Now step into Gomti Bank in Lucknow on a busy Tuesday morning.

> 1 S: "Alka's cabin at Gomti Bank, Lucknow; steel loan cabinets behind Farooq"

N006 · Regional Credit Head Kalpana has just called Branch Manager Alka with a clear order from Head Office Audit: inspect one hundred loan files out of the branch's two thousand active accounts by Friday.

> 1 C: "Board: Population N = 2,000 loan files | Sample n = 100 files"

N007 · Operations Officer Farooq wants to save the afternoon, so he pulls open the first drawer of the steel cabinet and stacks the first one hundred folders onto the conference table.

> 1 S: "Farooq carrying the first 100 folders from Drawer 1"

N008 · Look at Farooq's stack. What is the real danger with taking the first one hundred files sitting at the front of the cabinet?

> 1 C: "the question stays on the board" · H: 5 s

N009 · Those folders are not a fair mirror of all two thousand loans. In most branches, the front drawer holds either the oldest accounts, the newest sanctions, or a single scheme like housing loans.

> 1 N: "Selection bias / Convenience trap"

N010 · If Farooq audits only that front drawer, his average loan balance and his error rate will lean toward one slice of the book, while the rest of the portfolio stays invisible.

> 1 B: "Mark: Front drawer ≠ Whole branch (Selection Bias)"

N011 · That brings us to the heart of today's class: how to draw a clean, unbiased sample from a large banking population, and how to measure how much a sample average can wobble using the Standard Error.

> 1 M: "Lesson roadmap: 1. Census vs Sample & Errors → 2. Four Probability Methods → 3. Non-Probability Contrast → 4. Parameter vs Statistic & Standard Error → 5. Trichy Audit Case"

## Census, Sample, and Two Kinds of Error

N012 · First, why does Head Office ask for one hundred files instead of checking all two thousand?

> 1 C: "Split card: Census (all N = 2,000) vs Sample (n = 100)"

N013 · Checking every single unit in a population is called a census. A census eliminates sampling error completely because nothing is left out, yet it costs heavy time, staff hours, and money.

> 1 N: "Census = 100% inspection; zero sampling error"

N014 · A sample inspects a smaller subset of size small n to estimate the full population of size capital N. It saves time and cost, and when drawn well, it can be remarkably accurate.

> 1 B: "Write: Population size = N | Sample size = n"

N015 · Watch one quiet trap on errors. Because a sample looks at only part of the population, the gap between the sample result and the true population value is called sampling error.

> 1 C: "Error card: Sampling Error (sample ≠ population; shrinks as n rises) vs Non-Sampling Error (bad data, bias, recording mistakes; exists even in a census)"

N016 · Non-sampling error is different: it comes from sloppy data entry, wrong forms, biased questions, or missing replies. Unlike sampling error, non-sampling error can still spoil a full census, and merely making the sample bigger does not fix it.

> 1 G: "Highlight: Non-sampling error occurs in BOTH census and sample"

N017 · Think quickly: if an audit team inspects all two thousand files at Gomti Bank, which error drops to zero, and which error can still creep in?

> 1 C: "the question stays on the board" · H: 5 s

N018 · Sampling error drops to zero because every file is checked, while non-sampling error—such as an officer misreading a sanction amount—can still happen.

> 1 B: "Tick: Census → Sampling error = 0; Non-sampling error > 0"

## Simple Random Sampling

N019 · Alka tells Farooq to put the front drawer back and start again with probability sampling—where every unit in the population has a known, non-zero chance of being picked by a random mechanism, not by human convenience.

> 1 M: "2×2 Grid opens: Box 1 glows — Simple Random Sampling (SRS)"

N020 · The first and purest method is Simple Random Sampling, or SRS. Under Simple Random Sampling, every single loan account—and every possible sample of size small n—has an exact equal chance of being chosen.

> 1 C: "Box 1: Simple Random Sampling (SRS) — Equal chance for every unit and every sample of size n"

N021 · At the branch, Alka can assign every account a number from one to two thousand and let a random number generator or a lottery draw pick one hundred numbers.

> 1 S: "Dheeraj running random account IDs on the core banking screen"

N022 · There are two ways to run Simple Random Sampling: with replacement, where a drawn number goes back into the pool and could be picked again, and without replacement, where once a file is pulled for audit, it stays out so the same borrower is not checked twice.

> 1 B: "Note: SRSWR (with replacement) vs SRSWOR (without replacement)"

N023 · Simple Random Sampling is easy to defend before any inspector because personal bias cannot enter. Its catch is practical: you need a complete, numbered list of all two thousand accounts—called the sampling frame—and if those chosen accounts are scattered across twenty remote villages, travel becomes slow and costly.

> 1 N: "Sampling frame required; scattered units raise field cost"

## Systematic Sampling

N024 · Next, Dheeraj asks: what if the two thousand loan files are already listed neatly in order in the core banking register, from account number one to account number two thousand?

> 1 M: "2×2 Grid: Box 2 glows — Systematic Sampling"

N025 · That is the exact job for Systematic Sampling. You calculate a fixed step called the sampling interval, written as small k, by dividing the population size capital N by the sample size small n.

> 1 C: "Box 2: Systematic Sampling | Formula: k = N ÷ n"

N026 · Let us work Gomti Bank's interval right now. Capital N is two thousand files, and small n is one hundred files. On your calculator, press two thousand, divide by one hundred, equals.

> 1 B: "Write: k = 2,000 ÷ 100 = 20 | Keys: 2000 ÷ 100 ="

N027 · The sampling interval k is twenty. Quick double-check by multiplying back: twenty times one hundred gives two thousand, which matches our register exactly.

> 1 B: "Check: 20 × 100 = 2,000 ✓"

N028 · Now comes the step that separates proper Systematic Sampling from a flawed shortcut. You do not blindly start at file number one. Instead, you pick one random starting number between one and k—here, between one and twenty.

> 1 G: "Highlight: Random start r in 1 … k (here 1 to 20)"

N029 · Suppose Alka draws the number seven at random. Then she picks file number seven, then adds twenty to get twenty-seven, then forty-seven, then sixty-seven, and keeps stepping by twenty all the way up to file one thousand nine hundred and eighty-seven—giving exactly one hundred files.

> 1 B: "Write sequence: 7, 27, 47, 67, … , 1,987 (100 files)"

N030 · Now your turn on the calculator. Suppose a regional office has one thousand five hundred small-business accounts in a numbered list, and Audit wants a systematic sample of sixty files. Find the interval k, and if the random start is twelve, name the first three file numbers picked.

> 1 C: "Board: N = 1,500 | n = 60 | Random start = 12 | Find k and first 3 file numbers" · H: 15 s

N031 · Let us check your steps. Press one thousand five hundred, divide by sixty, equals: you get twenty-five. Double-check: twenty-five times sixty is one thousand five hundred.

> 1 B: "Write: k = 1,500 ÷ 60 = 25 | Check: 25 × 60 = 1,500 ✓"

N032 · Starting at twelve and adding twenty-five each step gives twelve, then thirty-seven, then sixty-two. If you got twenty-five and twelve, thirty-seven, sixty-two, you nailed it.

> 1 B: "Write: 12, 37, 62 ✓"

N033 · Watch the hidden trap of Systematic Sampling. It is fast and spreads picks evenly across the list, so it is popular in branch audits. However, if the ordered list has a hidden repeating pattern—a periodicity—that matches your step k, your sample can go badly wrong.

> 1 C: "Warning card: Periodicity Trap — hidden cycle matching k ruins representativeness"

N034 · Imagine a branch register where every twentieth entry happens to be a top-tier corporate client, or a daily cash register where you pick every seventh day and land only on Mondays. Because every single pick hits the same slot in the cycle, your sample loses balance completely.

> 1 N: "Example: k = 7 on daily data → only Mondays!"

## Stratified Random Sampling

N035 · Now Alka looks closer at Gomti Bank's two thousand loan files and spots a deeper problem. The portfolio is not one uniform crowd—it holds three very different borrower groups.

> 1 M: "2×2 Grid: Box 3 glows — Stratified Random Sampling"

N036 · There are one thousand one hundred Retail loans, six hundred Micro, Small and Medium Enterprises—or MSME—loans, and only three hundred Agriculture loans.

> 1 C: "Board table (4 rows): Retail 1,100 | MSME 600 | Agriculture 300 | Total N = 2,000 | Planned n = 100"

N037 · If Alka runs plain Simple Random Sampling, sheer luck might hand her only four Agriculture files and seventy-five Retail files, leaving the farm portfolio barely inspected.

> 1 N: "Why plain SRS can miss smaller segments"

N038 · The remedy is Stratified Random Sampling. When the full population is mixed—heterogeneous—you first divide it into non-overlapping subgroups called strata, where units inside each stratum are similar to one another—homogeneous.

> 1 C: "Box 3: Stratified Random Sampling — Heterogeneous population → Homogeneous strata → Sample from EVERY stratum"

N039 · Then you draw a random sample from every single stratum. Notice that word: every. Not one stratum, not half of them—every stratum contributes to the sample, which shrinks sampling error and guarantees every segment is represented.

> 1 G: "Highlight: Homogeneous INSIDE each stratum; sample from EVERY stratum"

N040 · How many files should come from each stratum under proportionate allocation? Each stratum gets the same share of the sample as its share of the population: multiply the total sample size by that group's size, then divide by the total population.

> 1 B: "Formula: n_i = n × (N_i ÷ N) | Or sampling fraction f = n ÷ N, then n_i = N_i × f"

N041 · Let us work Gomti Bank's three strata two ways so you see how clean this is on a basic calculator. Take the sampling fraction first: press one hundred, divide by two thousand, equals. You get zero point zero five, which is five per cent.

> 1 B: "Keys: 100 ÷ 2000 = 0.05 (5%)"

N042 · Now multiply each stratum size by zero point zero five. Retail: one thousand one hundred times zero point zero five equals fifty-five files. MSME: six hundred times zero point zero five equals thirty files. Agriculture: three hundred times zero point zero five equals fifteen files.

> 1 B: "Table fill: Retail 55 | MSME 30 | Agri 15 | Total = 55 + 30 + 15 = 100 ✓"

N043 · Let us double-check using the direct share formula: one hundred times one thousand one hundred divided by two thousand is fifty-five; one hundred times six hundred divided by two thousand is thirty; one hundred times three hundred divided by two thousand is fifteen. Add them up: fifty-five plus thirty plus fifteen equals one hundred — both ways give the same counts.

> 1 B: "Check: 55 + 30 + 15 = 100 ✓"

N044 · Your turn now. Look at the three-row deposit table on the board: a branch has eight hundred deposit accounts—four hundred forty Savings, two hundred forty Current, and one hundred twenty Term Deposit. Audit wants a proportionate stratified sample of forty accounts. Find the sample count for each of the three categories.

> 1 C: "Board table (4 rows): Savings 440 | Current 240 | Term Deposit 120 | Total N = 800 | Planned n = 40" · H: 20 s

N045 · Let us check on the calculator. First find the sampling fraction: forty divided by eight hundred equals zero point zero five, again five per cent. Multiply each row by zero point zero five: four hundred forty gives twenty-two Savings accounts, two hundred forty gives twelve Current accounts, and one hundred twenty gives six Term Deposit accounts. Quick check: twenty-two plus twelve plus six equals forty.

> 1 B: "Table fill: Savings 22 | Current 12 | Term Deposit 6 | Sum = 40 ✓"

## Cluster Sampling and the Strata-vs-Cluster Trap

N046 · Now Kalpana raises a regional question. What if Head Office wants to inspect borrower files across sixty branches spread over the entire state of Uttar Pradesh, and the travel budget only covers visiting six towns?

> 1 M: "2×2 Grid: Box 4 glows — Cluster Sampling"

N047 · Sending auditors to pull two random files from every single one of sixty branches would blow the travel budget. That is where Cluster Sampling steps in.

> 1 C: "Box 4: Cluster Sampling — Split geographically into heterogeneous clusters → Randomly pick SOME clusters → Inspect all (or sub-sample) inside chosen clusters"

N048 · In Cluster Sampling, the population is already grouped into natural, geographically spread pockets called clusters—such as branches, districts, or city wards. You randomly pick a few whole clusters, say six branches out of sixty, and then inspect every single loan file inside only those six branches.

> 1 S: "Map of 60 Uttar Pradesh branches; 6 whole branches circled for full audit"

N049 · Notice the trade-off. Cluster Sampling slashes travel cost and does not even require a master list of every borrower in the state—only a list of the sixty branches. Its weakness is slightly higher sampling error than Stratified Sampling if branches differ sharply from one another.

> 1 N: "Cluster cuts cost & skips full master list; slightly higher SE"

N050 · Now to a mix-up that past papers love to test: officers confuse Stratified Sampling with Cluster Sampling, because both split the population into groups.

> 1 C: "Side-by-side table: Stratified vs Cluster (Inside each group | Which groups picked | Main goal)"

N051 · Look at how completely opposite they are. In Stratified Sampling, each stratum is homogeneous inside—all Retail loans together, all Agriculture loans together—and different across strata; then you draw a sample from every single stratum to cut sampling error.

> 1 B: "Left column: Stratified → Homogeneous INSIDE, different BETWEEN → Sample EVERY stratum → Cuts error"

N052 · In Cluster Sampling, each cluster is heterogeneous inside—a mini-version of the whole bank, with Retail, MSME, and Agriculture all mixed inside each branch—and similar across clusters; then you randomly pick only some clusters and inspect inside those chosen clusters to cut field cost.

> 1 B: "Right column: Cluster → Heterogeneous INSIDE, similar BETWEEN → Pick SOME clusters → Cuts cost"

N053 · Keep this one-line anchor: Strata are same inside, sample every slice; Clusters are mixed inside, pick a few whole boxes.

> 1 G: "Anchor banner: 'Strata = same inside, sample EVERY slice · Clusters = mixed inside, pick SOME whole boxes'"

N054 · Quick two-part check before we move on. Part one: a bank divides its loan book into Housing, Vehicle, and Education loans and draws twenty files from each group. Part two: a survey team picks five districts at random out of thirty and interviews every borrower inside those five districts. Name both methods.

> 1 C: "the question stays on the board" · H: 7 s

N055 · Part one is Stratified Random Sampling—homogeneous product groups, sampling every single one. Part two is Cluster Sampling—whole geographic groups chosen at random.

> 1 B: "Reveal: (1) Stratified Random Sampling | (2) Cluster Sampling ✓"

## Non-Probability Sampling Contrast

N056 · Now recall Farooq grabbing the first one hundred files from the front drawer. That belongs to a separate family: Non-Probability Sampling.

> 1 C: "Single summary card: Non-Probability Sampling (Convenience · Judgment/Purposive · Quota · Snowball)"

N057 · In Non-Probability Sampling, units do not have a known chance of selection—selection relies on ease, human judgment, or referrals. Because there is no random mechanism, you cannot calculate a true sampling error or Standard Error from a non-probability sample.

> 1 G: "Note: Sampling error CANNOT be quantified mathematically"

N058 · Four names appear regularly in multiple-choice questions, and all four fit cleanly on one card. First is Convenience Sampling: taking whoever or whatever is easiest to reach, like Farooq's front drawer or interviewing the first thirty customers who walk through the branch door.

> 1 B: "1. Convenience = easiest to reach (front drawer / walk-ins)"

N059 · Second is Judgment Sampling—also called Purposive or Selective Sampling. Here an expert deliberately chooses specific cases based on personal experience, such as an auditor hand-picking ten branches she suspects have weak Know Your Customer—or KYC—controls.

> 1 B: "2. Judgment / Purposive / Selective = expert hand-picks specific units"

N060 · Third is Quota Sampling. Think of it as the non-probability cousin of Stratified Sampling: you set fixed target counts for subgroups—say forty salaried and sixty self-employed borrowers—but instead of drawing randomly inside each group, the surveyor simply fills the quota with whoever is convenient.

> 1 B: "3. Quota = fixed subgroup targets filled by convenience (non-random cousin of Stratified)"

N061 · Fourth is Snowball Sampling. You start with a few hard-to-find respondents and ask each one to refer other people with the same rare trait—useful when researching informal rural moneylenders or niche startups where no directory exists.

> 1 B: "4. Snowball = referrals from existing subjects (rare / hidden populations)"

N062 · One real-world probability sampling fact also turns up in past papers: Television Rating Points, or TRP, use people-meters placed in a representative sample of households across regions and viewer segments.

> 1 N: "Quick exam note: TRP uses sample panel households (applied stratified/multi-stage sampling)"

N062a · Older papers wanted a shorter answer to "which sampling is used for TRP": simple random sampling, because the homes are picked by chance. If the options also offer stratified or multi-stage sampling, where sampling happens in two or more steps, that fits the real panel better.

> 1 C: "TRP question: random sampling · if stratified or multi-stage is offered, take it"

N063 · Let us run a quick check on non-probability traps. Suppose a credit officer wants to study forty MSME borrowers and sixty Retail borrowers, so he stands near the lobby desk and interviews the first forty MSME visitors and the first sixty Retail visitors who walk in. Is that Stratified Random Sampling or Quota Sampling?

> 1 C: "the question stays on the board" · H: 5 s

N064 · That is Quota Sampling. Setting subgroup counts looks like stratification, yet filling those counts with walk-ins instead of random selection makes it non-probability Quota Sampling.

> 1 B: "Reveal: Quota Sampling (no random draw inside groups) ✓"

## Parameter vs Statistic and the Sampling Distribution

N065 · Now shift to the second half of today's lesson: once Alka draws a clean random sample of one hundred files and calculates the average loan balance, how much can we trust that number?

> 1 M: "Roadmap glow: Part 4 — Parameter vs Statistic, Sampling Distribution & Standard Error"

N066 · First, recall a pair of terms from our very first class that gets tested repeatedly in past exam questions: Parameter versus Statistic.

> 1 C: "Split card: Parameter (Population: μ, σ, N) vs Statistic (Sample: x̄, s, n)"

N067 · Any summary measure—mean, median, mode, or standard deviation—calculated from the entire population of two thousand loans is called a Parameter. We write the population mean as Greek letter mu and the population standard deviation as Greek letter sigma.

> 1 B: "Left: Parameter = Population measure (μ, σ, N) — fixed, usually unknown"

N068 · When the same summary measure—mean, median, mode, or standard deviation—is calculated from a sample of one hundred loans, it is called a Statistic. We write the sample mean as x-bar and the sample standard deviation as small s.

> 1 B: "Right: Statistic = Sample measure (x̄, s, n) — varies from sample to sample"

N069 · Remember the matching initials: Parameter belongs to Population, Statistic belongs to Sample—P with P, S with S.

> 1 G: "Anchor: Parameter ↔ Population (P-P) · Statistic ↔ Sample (S-S)"

N070 · Now picture Alka drawing one random sample of one hundred loans and getting a sample mean x-bar of twelve point four lakh rupees. If Dheeraj draws a different random sample of one hundred loans from the very same branch, he might get eleven point eight lakh rupees.

> 1 S: "Two sample trays on Gomti Bank desk showing x̄₁ = ₹12.4L and x̄₂ = ₹11.8L"

N071 · Imagine repeating that process over and over across every possible random sample of size one hundred and plotting all those sample means on one graph. That probability distribution of sample means across all possible samples of size small n is called the Sampling Distribution of the Sample Mean.

> 1 C: "Graphic: Wide Population curve (mean μ, SD σ) with a tall, narrow Sampling Distribution of x̄ nested inside it (mean μ, SD = σ ÷ √n)"

N072 · Notice two remarkable properties of this sampling distribution. First, its center—the average of all possible sample means, written as expected value of x-bar—equals the true population mean mu. In plain words, the sample mean is an unbiased estimator of the population mean.

> 1 B: "Write: E(x̄) = μ (unbiased center)"

## Standard Error of the Sample Mean

N073 · Second, look at the width of that inner curve. Because averages smooth out extreme highs and lows, sample means cluster much more tightly around mu than individual loan files do.

> 1 G: "Highlight the narrower inner curve of x̄"

N074 · The standard deviation of that sampling distribution of a statistic has a special name: the Standard Error, written as SE.

> 1 C: "Formula card: Standard Error of Sample Mean (infinite population / with replacement): SE(x̄) = σ ÷ √n"

N075 · For an infinite population—or when sampling with replacement from a large population—the Standard Error of the sample mean equals the population standard deviation sigma divided by the square root of the sample size small n. When sigma is unknown, we estimate it using the sample standard deviation small s divided by the square root of small n.

> 1 B: "Write: SE(x̄) = σ ÷ √n (or s ÷ √n when σ is unknown)"

N075a · And if the population is small, and the sample is more than five per cent of it, the error becomes smaller. We multiply by a correction factor. You will do that sum in the next class. For now, remember only this: an infinite population needs no correction, a finite one may.

> 1 C: "Infinite population: SE = σ ÷ √n · Finite (n above 5 % of N, no replacement): × √((N − n) ÷ (N − 1)), next class"

N076 · Pause and nail the distinction between Standard Deviation and Standard Error, because this is where many candidates lose easy marks.

> 1 C: "Comparison box: SD (σ) = spread of INDIVIDUAL files | SE (σ ÷ √n) = spread of SAMPLE MEANS (x̄)"

N077 · Standard Deviation watches one file—it tells you how widely individual loan balances scatter across the branch, and it does not shrink just because you pull a bigger sample. Standard Error watches the sample average—it tells you how much x-bar wobbles from sample to sample, and it shrinks steadily as sample size small n grows.

> 1 G: "Anchor: 'Standard Deviation watches one file; Standard Error watches the sample average'"

N078 · Let us put numbers on Gomti Bank's daily deposit desk. Suppose the population standard deviation of daily branch deposits is thirty-six lakh rupees, and Dheeraj draws a random sample of eighty-one days. Assuming an infinite population, find the Standard Error of the sample mean.

> 1 C: "Board: σ = ₹36 lakh | n = 81 days | Find SE(x̄)"

N079 · On your basic eight-function calculator, take the square root of the sample size first. Press eighty-one, then press the square root key: you get nine. Now press thirty-six, divide by nine, equals: you get four.

> 1 B: "Method 1: √81 = 9 → SE = 36 ÷ 9 = ₹4.00 lakh | Keys: 81 √ (9); 36 ÷ 9 = (4)"

N080 · Let us double-check by an independent route—through the variance of the sample mean. Square thirty-six by pressing thirty-six times thirty-six: one thousand two hundred ninety-six. Divide by eighty-one: you get sixteen. Press the square root key on sixteen: you get four lakh rupees again — the same answer.

> 1 B: "Method 2: Var(x̄) = (36 × 36) ÷ 81 = 1,296 ÷ 81 = 16 → SE = √16 = ₹4.00 lakh ✓"

N081 · Think about what four lakh rupees means for Alka: individual days swing around the branch average by thirty-six lakh rupees, yet an eighty-one-day sample average wobbles by only four lakh rupees.

> 1 N: "Individual swing = ₹36L vs 81-day mean wobble = ₹4L"

N082 · Now your turn on the calculator. Suppose the population standard deviation of loan ticket sizes across the zone is forty-five lakh rupees, and Audit draws a random sample of two hundred twenty-five loans from a very large portfolio. Compute the Standard Error of the sample mean.

> 1 C: "Board: σ = ₹45 lakh | n = 225 loans | Find SE(x̄)" · H: 10 s

N083 · Let us check your key presses. Press two hundred twenty-five, then the square root key: you get fifteen. Now press forty-five, divide by fifteen, equals: you get three lakh rupees.

> 1 B: "Method 1: √225 = 15 → SE = 45 ÷ 15 = ₹3.00 lakh | Keys: 225 √ (15); 45 ÷ 15 = (3)"

N084 · Quick verification via variance: forty-five times forty-five is two thousand twenty-five; divide by two hundred twenty-five to get nine; square root of nine is three lakh rupees.

> 1 B: "Method 2: (45 × 45) ÷ 225 = 9 → √9 = ₹3.00 lakh ✓"

N085 · Notice a subtle numerical trap in past exam questions: sometimes a question also hands you the sample mean—say, average balance is eighty lakh rupees—right alongside sigma and small n.

> 1 N: "Distractor alert: sample mean x̄ is NOT used in SE = σ ÷ √n"

N086 · Do not let that extra number distract you. The Standard Error formula needs only sigma and small n—the sample mean x-bar does not enter the calculation at all.

> 1 B: "Cross out x̄ from SE calculation: only σ and n matter"

## The Four-Times Sample Size Rule

N087 · Now watch Farooq walk into a trap that many of us fall into. Suppose at a sample size of thirty-six loans with a population standard deviation of twenty-four lakh rupees, the Standard Error is twenty-four divided by six, which equals four lakh rupees.

> 1 C: "Board: σ = ₹24 lakh | n = 36 → SE = 24 ÷ √36 = 24 ÷ 6 = ₹4 lakh"

N088 · Kalpana asks Alka to cut that Standard Error in half—from four lakh rupees down to two lakh rupees. Farooq immediately volunteers: let us double the sample from thirty-six files to seventy-two files.

> 1 S: "Farooq suggesting n = 72 to halve the error"

N089 · Let us test Farooq's guess on the calculator. Press seventy-two, then square root: you get roughly eight point four eight five three. Now divide twenty-four by eight point four eight five three: you get about two point eight three lakh rupees—nowhere near two lakh rupees.

> 1 B: "Test n = 72: √72 ≈ 8.4853 → SE = 24 ÷ 8.4853 ≈ ₹2.83 lakh ≠ ₹2 lakh ✗"

N090 · Why did doubling the files fail to halve the error? Because small n sits inside a square root in the denominator. Doubling small n only divides the Standard Error by the square root of two—roughly one point four one four.

> 1 B: "Note: Doubling n divides SE by √2 ≈ 1.414 (only ~29% reduction)"

N091 · To divide the denominator by two, the number inside the square root must grow by two times two, which is four. Multiply thirty-six by four: you get one hundred forty-four files. Check it: the square root of one hundred forty-four is twelve, and twenty-four divided by twelve is exactly two lakh rupees.

> 1 B: "Fix: n = 36 × 4 = 144 → √144 = 12 → SE = 24 ÷ 12 = ₹2.00 lakh ✓"

N092 · Keep this rule sharp in your head: four times the files to cut the wobble in half. And more generally, to cut the Standard Error by any factor m, you must multiply the sample size by m squared.

> 1 G: "Anchor: '4× the files to halve SE' | General rule: shrink SE by factor m → multiply n by m × m"

N093 · The near miss is picking double the sample size—seventy-two instead of one hundred forty-four—when an exam question asks how many observations are needed to cut Standard Error in half.

> 1 N: "Near miss alert: 2×n (wrong) vs 4×n (correct)"

N094 · Your turn to test that rule. A branch audit of forty-nine accounts produces a Standard Error of eight lakh rupees. How many accounts must be audited to cut the Standard Error in half, down to four lakh rupees?

> 1 C: "Board: Current n = 49, SE = ₹8 lakh | Target SE = ₹4 lakh | Find new n" · H: 10 s

N095 · Let us check both ways. Directly by the four-times rule: press forty-nine, times four, equals—one hundred ninety-six accounts.

> 1 B: "Method 1: 49 × 4 = 196 accounts ✓"

N096 · Independent check via implied sigma: at forty-nine accounts, the square root is seven, so implied sigma is eight times seven, which is fifty-six lakh rupees. To reach a Standard Error of four, divide fifty-six by four to get fourteen, then fourteen times fourteen equals one hundred ninety-six accounts — the same figure.

> 1 B: "Method 2: σ = 8 × √49 = 56 → √n = 56 ÷ 4 = 14 → n = 14 × 14 = 196 ✓"

N096a · Till now we took an average, in rupees. Sometimes the answer is only yes or no: is this loan overdue or not? Then we work with a proportion, small p, the share that says yes. The rest, one minus p, is called q.


> 1 S: ten file icons, some marked "overdue" · 2 C: "p = share of yes · q = 1 − p"

N096b · The Standard Error of a proportion is the square root of the whole fraction p times q divided by n. This sum has come up in past exams more than once.


> 1 C: "SE of a proportion = √(p × q ÷ n)"

N096c · Suppose twenty per cent of a sample of one hundred files are overdue. So p is zero point two and q is zero point eight. Press zero point two times zero point eight equals zero point one six. Divide by one hundred to get zero point zero zero one six. Now press the square root key: you get zero point zero four, or four per cent.


> 1 B: calculator "0.2 × 0.8 = 0.16 · ÷ 100 = 0.0016 · √ = 0.04"

N096d · Your turn. Thirty per cent say yes in a sample of eighty-four. What is the Standard Error of the proportion?


> 1 C: "p = 0.30 · n = 84 · SE = ?" · H: 18 s

N096e · Zero point three times zero point seven is zero point two one. Divide by eighty-four, zero point zero zero two five. The square root is zero point zero five, five per cent. If you got zero point zero zero two five, you forgot the root key at the end.


> 1 B: calculator "0.3 × 0.7 = 0.21 · ÷ 84 = 0.0025 · √ = 0.05" · 2 C: trap "0.0025 = root forgotten ✗"

## Case Study · Vaigai Commercial Bank, Tiruchirappalli

N097 · Now let us leave Lucknow and travel south to Vaigai Commercial Bank in Tiruchirappalli for a five-question exam-style case study.

> 1 S: "Vaigai Commercial Bank, Tiruchirappalli zonal office — Subramani, Revathi, Harikrishna"

N098 · Branch Manager Subramani, Audit Officer Revathi, and Credit Officer Harikrishna are designing an audit of their zone's three thousand active borrowers spread across thirty branches. Look at the four-row table on the board: one thousand eight hundred Salaried borrowers, nine hundred Self-Employed borrowers, and three hundred Corporate borrowers, plus the total row of three thousand, with a population standard deviation of loan balance equal to thirty lakh rupees. Audit plans a sample of one hundred files.

> 1 C: "Board table (Trichy Case): Salaried 1,800 | Self-Employed 900 | Corporate 300 | Total N = 3,000 across 30 branches | σ = ₹30 lakh | Planned n = 100"

N099 · Question one. Revathi first tests Systematic Sampling on the full register of three thousand borrowers to draw one hundred files. What is the sampling interval k, and if she draws a random starting number of nine, which file number is the second file she picks?

> 1 B: "Q1: N = 3,000, n = 100 → find k; random start = 9 → find 2nd file" · H: 10 s

N100 · Check your calculator: three thousand divided by one hundred equals thirty, so k is thirty. Starting at nine and adding thirty gives file number thirty-nine as the second file.

> 1 B: "Q1 Answer: k = 3,000 ÷ 100 = 30 | 2nd file = 9 + 30 = 39 ✓"

N101 · Question two. Harikrishna argues that borrower segments differ sharply, so they switch to proportionate Stratified Random Sampling of one hundred files. How many files must come from the Self-Employed stratum?

> 1 B: "Q2: Self-Employed N_i = 900 out of N = 3,000; n = 100 → find Self-Employed sample count" · H: 10 s

N102 · Compute the share: one hundred times nine hundred is ninety thousand; divide by three thousand to get thirty files from Self-Employed. For completeness, Salaried gets sixty files and Corporate gets ten files, summing neatly to one hundred.

> 1 B: "Q2 Answer: 100 × 900 ÷ 3,000 = 30 files (Salaried 60, Corporate 10; sum = 100) ✓"

N103 · Question three. Subramani worries about travel cost across thirty branches. Instead of visiting all thirty, he randomly selects five branches and inspects every single loan file inside only those five branches. Which probability sampling design is Subramani using?

> 1 B: "Q3: Pick 5 of 30 branches randomly → inspect ALL files inside those 5 branches" · H: 5 s

N104 · That is Cluster Sampling—branches are naturally heterogeneous clusters, and Subramani randomly selected a few whole clusters to inspect completely.

> 1 B: "Q3 Answer: Cluster Sampling ✓"

N105 · Question four. Assume an infinite population with population standard deviation thirty lakh rupees. At the planned sample size of one hundred files, what is the Standard Error of the sample mean?

> 1 B: "Q4: σ = ₹30 lakh, n = 100 → find SE(x̄)" · H: 10 s

N106 · Press one hundred, square root: ten. Press thirty, divide by ten, equals: three lakh rupees. Double-check via variance: thirty times thirty is nine hundred; divide by one hundred to get nine; square root of nine is three lakh rupees.

> 1 B: "Q4 Answer: √100 = 10 → SE = 30 ÷ 10 = ₹3.00 lakh ✓"

N107 · Question five. Revathi wants to cut that Standard Error of three lakh rupees in half, down to one point five zero lakh rupees. How many loan files must the team audit?

> 1 B: "Q5: Cut SE from ₹3.00 lakh to ₹1.50 lakh → find required n" · H: 10 s

N108 · Halving the Standard Error takes four times the sample size: one hundred times four equals four hundred files. Check: the square root of four hundred is twenty, and thirty divided by twenty is one point five zero lakh rupees.

> 1 B: "Q5 Answer: 100 × 4 = 400 files | Check: 30 ÷ √400 = 30 ÷ 20 = ₹1.50 lakh ✓"

## Rapid Recall and Homework

N109 · To close today's class, try three short questions on what we built.

> 1 C: "Recap card: 4 Anchors (Strata vs Cluster · Parameter vs Statistic · SD vs SE · 4× Rule)"

N110 · First: between Stratified and Cluster sampling, which one splits into homogeneous groups and samples from every single group?

> 1 C: "the question stays on the board" · H: 8 s

N111 · Stratified Random Sampling—homogeneous inside, sample every slice. Cluster is heterogeneous inside, pick some whole boxes.

> 1 B: "Tick 1: Stratified = homogeneous inside, every stratum ✓"

N112 · Second: if you compute mean and standard deviation from a sample of one hundred accounts rather than the entire branch, are those numbers parameters or statistics?

> 1 C: "the question stays on the board" · H: 8 s

N113 · Statistics—Parameter goes with Population, Statistic goes with Sample.

> 1 B: "Tick 2: Sample → Statistic ✓"

N114 · Third: what happens to the Standard Error if you quadruple your sample size—and what happens to the population Standard Deviation?

> 1 C: "the question stays on the board" · H: 8 s

N115 · Standard Error drops to exactly half, because dividing by the square root of four divides by two. Meanwhile, the population Standard Deviation stays unchanged—it describes individual files, not sample averages.

> 1 B: "Tick 3: 4× n → SE halves; σ unchanged ✓"

> 1 M: centre "Sampling and Error" · "Census vs Sample: Census checks all N, zero sampling error; Sampling error from partial subset n; Non-sampling error spoils even a census (trap)" · "Simple and Systematic: SRS gives equal chance, needs frame; Systematic interval k = N / n; Random start between 1 and k; Fails when list has matching periodicity" · "Stratified vs Cluster: Strata homogeneous inside, sample every group; Proportionate share = n × group/N; Clusters mixed inside, pick whole groups (trap); Cluster cuts travel cost, higher error" · "Non-Probability Methods: No known chance, no Standard Error; Convenience picks easiest, Judgment by expert; Quota fills counts without random draw; Snowball uses referrals, TRP uses household meters" · "Parameter vs Statistic: Parameter describes population mu and sigma; Statistic describes sample x-bar and s; Sample mean x-bar is unbiased for mu" · "Standard Error: SE = sigma / root(n); SD watches file, SE watches average; Halving SE needs four times sample; Factor m smaller needs m² sample"

N116 · Now here is your homework to bring to our next class, where Alka asks why the bell curve works for an average even when the loans themselves are lopsided.

> 1 C: "Homework card: 'If a sample of n = 25 gives a Standard Error of ₹6 lakh, what sample size n is needed to reduce the Standard Error to ₹2 lakh?'"

N117 · If a sample of twenty-five gives a Standard Error of six lakh rupees, what sample size small n is needed to reduce the Standard Error to two lakh rupees? Work it on your basic calculator before the next session, and we will open with the answer.

> 1 N: "Save answer for A15 warm-up"

N118 · Push that front drawer shut, and let the random numbers choose; I will see you when the averages start to form a bell.

> 1 S: "Gomti Bank desk lights dim; closing slate"
