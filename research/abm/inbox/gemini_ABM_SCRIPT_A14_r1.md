# A14 · "One Hundred Files from Two Thousand: Sampling Methods and the Standard Error" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + gemini_ABM_PLAN_A_r1_part2.md §A14

- Plan: gemini_ABM_PLAN_A_r1_part2.md §A14 + bank.csv A2.1–A2.2 (and mis-tagged A1.2 sampling rows 15–17). Course order: A13 → A14 → A15.

- Syllabus: A2.1 (Random Sampling — census vs sample, sampling error vs non-sampling error, Simple Random Sampling with and without replacement, Systematic Sampling with interval k = N ÷ n, random start and periodicity risk, Stratified Random Sampling with homogeneous strata and proportionate allocation n_i = n × N_i ÷ N, Cluster Sampling with heterogeneous clusters and whole-group selection, plus Non-Probability Sampling contrast: Convenience, Judgment/Purposive, Quota, Snowball), A2.2 (Sampling Distributions — population parameter vs sample statistic, sampling distribution of the sample mean, unbiasedness E(x̄) = μ, Standard Error of the sample mean for an infinite population SE = σ ÷ √n, SD vs SE distinction, and the 4× sample-size rule to halve SE).

- Facts & Proof: from_gemini_ABM_SCRIPT_A14_r1_part2.md, grounded in two primary IGNOU textbooks opened and read in full (Unit 28: Sampling Theory; Unit 15: Sampling Methods and Estimation of Sample Size). Sums: all 11 numerical problems (including A13/A14 homeworks and 5-question case study) verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Sampling Methods & Standard Error (IGNOU Unit 28 Sampling Theory · IGNOU Unit 15 Sampling Methods & Sample Size) · May / June 2027".

- Greeting / goodbye: fresh pair ("Hello, and welcome back to class." / "Rest well, and I will meet you in the next class.").

- Story: Gomti Bank, Lucknow branch (illustrative). Regional Credit Head Kalpana tells Branch Manager Alka that Head Office Audit wants one hundred loan files inspected out of two thousand active accounts across Retail, Micro, Small and Medium Enterprises, and Agriculture. Operations Officer Farooq grabs the first one hundred files sitting at the front of the steel cabinet — triggering the lesson on bias, probability sampling designs, and Standard Error — while Credit Officer Dheeraj builds the stratified allocation table and checks the error bounds. Case study near the end uses fresh faces at Vaigai Commercial Bank, Tiruchirappalli: Branch Manager Subramani, Audit Officer Deepa, and Credit Officer Harikrishna. All names and situations illustrative.

- Confusion points (spoon-fed): (a) Stratified vs Cluster sampling — Strata are homogeneous inside and you sample from every stratum; Clusters are heterogeneous inside and you randomly pick some clusters and inspect inside only those chosen clusters (N046–N054); (b) Standard Deviation (σ) vs Standard Error (SE = σ ÷ √n) — SD measures the spread of single files, while SE measures the spread of sample averages and shrinks as n grows (N073–N078); (c) Halving SE needs 4× the files, not 2× — because √n sits in the denominator, doubling n divides SE by √2 ≈ 1.414, whereas quadrupling n divides SE by 2 (N087–N093); (d) Systematic sampling requires a random start between 1 and k first, and fails if the ordered list has a hidden periodic cycle matching k (N025–N034).

- Memory hooks (4, all original to this lesson): (1) "Strata are same inside, sample every slice; Clusters are mixed inside, pick a few whole boxes" (N053); (2) "Parameter belongs to Population, Statistic belongs to Sample — P with P, S with S" (N069); (3) "Standard Deviation watches one file; Standard Error watches the sample average" (N077); (4) "Four times the files to cut the wobble in half" (N092).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; board-table sums and case reads 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (MSME, SRS, SD, SE, VaR, TRP, KYC); every short form expanded on first spoken use. Zero spoken digits, zero bold in spoken lines, zero researcher names, zero years in spoken lines.

- Not in this video: Finite Population Correction factor, Central Limit Theorem proof, and Standard Error of a proportion (taught next class, A15).

- Length: ~4,350 spoken words, 118 lines, ~32 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A14_r1_part2.md) accompanies this script with the opened primary IGNOU sources, full bank.csv coverage table for A2.1–A2.2, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Gomti Bank 2×2 Sampling Grid · Proportionate Strata Table · Wide Population Curve vs Narrow Sample-Mean Curve · Vaigai Bank Trichy Audit Table.

## Warm-up

N001 · Hello, and welcome back to class.

> S Lucknow branch morning, Gomti Bank desk | C Opening card: CAIIB Advanced Bank Management · Module A · Sampling Methods & Standard Error (IGNOU Unit 28 · IGNOU Unit 15) · May / June 2027

N002 · Before we open today's files, let us check the homework from our last class on Value at Risk.

> N Answer A13 homework first

N003 · The question gave you a one-day ninety-five percent Value at Risk of forty lakh rupees and asked for the four-day ninety-five percent Value at Risk, assuming independent daily returns with zero mean.

> C Board: 1-day 95% VaR = ₹40 lakh | Horizon = 4 days

N004 · You scale by the square root of time: the square root of four is two, and forty multiplied by two gives eighty lakh rupees.

> B Write: 4-day VaR = 40 × √4 = 40 × 2 = ₹80 lakh | G Highlight ₹80 lakh

N005 · Now step into Gomti Bank in Lucknow on a busy Tuesday morning.

> S Alka's cabin at Gomti Bank, Lucknow; steel loan cabinets behind Farooq

N006 · Regional Credit Head Kalpana has just called Branch Manager Alka with a clear order from Head Office Audit: inspect one hundred loan files out of the branch's two thousand active accounts by Friday.

> C Board: Population N = 2,000 loan files | Sample n = 100 files

N007 · Operations Officer Farooq wants to save the afternoon, so he pulls open the first drawer of the steel cabinet and stacks the first one hundred folders onto the conference table.

> S Farooq carrying the first 100 folders from Drawer 1

N008 · Pause right here and look at Farooq's stack. What is the real danger with taking the first one hundred files sitting at the front of the cabinet?

> H: 5 s

N009 · Those folders are not a fair mirror of all two thousand loans. In most branches, the front drawer holds either the oldest accounts, the newest sanctions, or a single scheme like housing loans.

> N Selection bias / Convenience trap

N010 · If Farooq audits only that front drawer, his average loan balance and his error rate will lean toward one slice of the book, while the rest of the portfolio stays invisible.

> B Mark: Front drawer ≠ Whole branch (Selection Bias)

N011 · That brings us to the heart of today's class: how to draw a clean, unbiased sample from a large banking population, and how to measure how much a sample average can wobble using the Standard Error.

> M Lesson roadmap: 1. Census vs Sample & Errors → 2. Four Probability Methods → 3. Non-Probability Contrast → 4. Parameter vs Statistic & Standard Error → 5. Trichy Audit Case

## Census, Sample, and Two Kinds of Error

N012 · First, why does Head Office ask for one hundred files instead of checking all two thousand?

> C Split card: Census (all N = 2,000) vs Sample (n = 100)

N013 · Checking every single unit in a population is called a census. A census eliminates sampling error completely because nothing is left out, yet it costs heavy time, staff hours, and money.

> N Census = 100% inspection; zero sampling error

N014 · A sample inspects a smaller subset of size small n to estimate the full population of size capital N. It saves time and cost, and when drawn well, it can be remarkably accurate.

> B Write: Population size = N | Sample size = n

N015 · Watch one quiet trap on errors. Because a sample looks at only part of the population, the gap between the sample result and the true population value is called sampling error.

> C Error card: Sampling Error (sample ≠ population; shrinks as n rises) vs Non-Sampling Error (bad data, bias, recording mistakes; exists even in a census)

N016 · Non-sampling error is different: it comes from sloppy data entry, wrong forms, biased questions, or missing replies. Unlike sampling error, non-sampling error can still spoil a full census, and merely making the sample bigger does not fix it.

> G Highlight: Non-sampling error occurs in BOTH census and sample

N017 · Think quickly: if an audit team inspects all two thousand files at Gomti Bank, which error drops to zero, and which error can still creep in?

> H: 5 s

N018 · Sampling error drops to zero because every file is checked, while non-sampling error—such as an officer misreading a sanction amount—can still happen.

> B Tick: Census → Sampling error = 0; Non-sampling error > 0

## Simple Random Sampling

N019 · Alka tells Farooq to put the front drawer back and start again with probability sampling—where every unit in the population has a known, non-zero chance of being picked by a random mechanism, not by human convenience.

> M 2×2 Grid opens: Box 1 glows — Simple Random Sampling (SRS)

N020 · The first and purest method is Simple Random Sampling, or SRS. Under Simple Random Sampling, every single loan account—and every possible sample of size small n—has an exact equal chance of being chosen.

> C Box 1: Simple Random Sampling (SRS) — Equal chance for every unit and every sample of size n

N021 · At the branch, Alka can assign every account a number from one to two thousand and let a random number generator or a lottery draw pick one hundred numbers.

> S Dheeraj running random account IDs on the core banking screen

N022 · There are two ways to run Simple Random Sampling: with replacement, where a drawn number goes back into the pool and could be picked again, and without replacement, where once a file is pulled for audit, it stays out so the same borrower is not checked twice.

> B Note: SRSWR (with replacement) vs SRSWOR (without replacement)

N023 · Simple Random Sampling is easy to defend before any inspector because personal bias cannot enter. Its catch is practical: you need a complete, numbered list of all two thousand accounts—called the sampling frame—and if those chosen accounts are scattered across twenty remote villages, travel becomes slow and costly.

> N Sampling frame required; scattered units raise field cost

## Systematic Sampling

N024 · Next, Dheeraj asks: what if the two thousand loan files are already listed neatly in order in the core banking register, from account number one to account number two thousand?

> M 2×2 Grid: Box 2 glows — Systematic Sampling

N025 · That is the exact job for Systematic Sampling. You calculate a fixed step called the sampling interval, written as small k, by dividing the population size capital N by the sample size small n.

> C Box 2: Systematic Sampling | Formula: k = N ÷ n

N026 · Let us work Gomti Bank's interval right now. Capital N is two thousand files, and small n is one hundred files. On your calculator, press two thousand, divide by one hundred, equals.

> B Write: k = 2,000 ÷ 100 = 20 | Keys: 2000 ÷ 100 =

N027 · The sampling interval k is twenty. Quick double-check by multiplying back: twenty times one hundred gives two thousand, which matches our register exactly.

> B Check: 20 × 100 = 2,000 ✓

N028 · Now comes the step that separates proper Systematic Sampling from a flawed shortcut. You do not blindly start at file number one. Instead, you pick one random starting number between one and k—here, between one and twenty.

> G Highlight: Random start r in 1 … k (here 1 to 20)

N029 · Suppose Alka draws the number seven at random. Then she picks file number seven, then adds twenty to get twenty-seven, then forty-seven, then sixty-seven, and keeps stepping by twenty all the way up to file one thousand nine hundred and eighty-seven—giving exactly one hundred files.

> B Write sequence: 7, 27, 47, 67, … , 1,987 (100 files)

N030 · Now your turn on the calculator. Suppose a regional office has one thousand five hundred small-business accounts in a numbered list, and Audit wants a systematic sample of sixty files. Find the interval k, and if the random start is twelve, name the first three file numbers picked.

> C Board: N = 1,500 | n = 60 | Random start = 12 | Find k and first 3 file numbers H: 10 s

N031 · Let us check your steps. Press one thousand five hundred, divide by sixty, equals: you get twenty-five. Double-check: twenty-five times sixty is one thousand five hundred.

> B Write: k = 1,500 ÷ 60 = 25 | Check: 25 × 60 = 1,500 ✓

N032 · Starting at twelve and adding twenty-five each step gives twelve, then thirty-seven, then sixty-two. If you got twenty-five and twelve, thirty-seven, sixty-two, you nailed it.

> B Write: 12, 37, 62 ✓

N033 · Watch the hidden trap of Systematic Sampling. It is fast and spreads picks evenly across the list, so it is popular in branch audits. However, if the ordered list has a hidden repeating pattern—a periodicity—that matches your step k, your sample can go badly wrong.

> C Warning card: Periodicity Trap — hidden cycle matching k ruins representativeness

N034 · Imagine a branch register where every twentieth entry happens to be a top-tier corporate client, or a daily cash register where you pick every seventh day and land only on Mondays. Because every single pick hits the same slot in the cycle, your sample loses balance completely.

> N Example: k = 7 on daily data → only Mondays!

## Stratified Random Sampling

N035 · Now Alka looks closer at Gomti Bank's two thousand loan files and spots a deeper problem. The portfolio is not one uniform crowd—it holds three very different borrower groups.

> M 2×2 Grid: Box 3 glows — Stratified Random Sampling

N036 · There are one thousand one hundred Retail loans, six hundred Micro, Small and Medium Enterprises—or MSME—loans, and only three hundred Agriculture loans.

> C Board table (4 rows): Retail 1,100 | MSME 600 | Agriculture 300 | Total N = 2,000 | Planned n = 100

N037 · If Alka runs plain Simple Random Sampling, sheer luck might hand her only four Agriculture files and seventy-five Retail files, leaving the farm portfolio barely inspected.

> N Why plain SRS can miss smaller segments

N038 · The remedy is Stratified Random Sampling. When the full population is mixed—heterogeneous—you first divide it into non-overlapping subgroups called strata, where units inside each stratum are similar to one another—homogeneous.

> C Box 3: Stratified Random Sampling — Heterogeneous population → Homogeneous strata → Sample from EVERY stratum

N039 · Then you draw a random sample from every single stratum. Notice that word: every. Not one stratum, not half of them—every stratum contributes to the sample, which shrinks sampling error and guarantees every segment is represented.

> G Highlight: Homogeneous INSIDE each stratum; sample from EVERY stratum

N040 · How many files should come from each stratum under proportionate allocation? Each stratum gets the exact same share of the sample as its share of the population: small n sub i equals small n multiplied by capital N sub i, divided by capital N.

> B Formula: n_i = n × (N_i ÷ N) | Or sampling fraction f = n ÷ N, then n_i = N_i × f

N041 · Let us work Gomti Bank's three strata two ways so you see how clean this is on a basic calculator. Take the sampling fraction first: press one hundred, divide by two thousand, equals. You get zero point zero five, which is five percent.

> B Keys: 100 ÷ 2000 = 0.05 (5%)

N042 · Now multiply each stratum size by zero point zero five. Retail: one thousand one hundred times zero point zero five equals fifty-five files. MSME: six hundred times zero point zero five equals thirty files. Agriculture: three hundred times zero point zero five equals fifteen files.

> B Table fill: Retail 55 | MSME 30 | Agri 15 | Total = 55 + 30 + 15 = 100 ✓

N043 · Let us double-check using the direct share formula: one hundred times one thousand one hundred, divided by two thousand, is fifty-five; one hundred times six hundred, divided by two thousand, is thirty; one hundred times three hundred, divided by two thousand, is fifteen. Add them up: fifty-five plus thirty plus fifteen equals one hundred. Exact match.

> B Check: 55 + 30 + 15 = 100 ✓

N044 · Your turn now. Look at the three-row deposit table on the board: a branch has eight hundred deposit accounts—four hundred forty Savings, two hundred forty Current, and one hundred twenty Term Deposit. Audit wants a proportionate stratified sample of forty accounts. Find the sample count for each of the three categories.

> C Board table (4 rows): Savings 440 | Current 240 | Term Deposit 120 | Total N = 800 | Planned n = 40 H: 15 s

N045 · Let us check on the calculator. First find the sampling fraction: forty divided by eight hundred equals zero point zero five, again five percent. Multiply each row by zero point zero five: four hundred forty gives twenty-two Savings accounts, two hundred forty gives twelve Current accounts, and one hundred twenty gives six Term Deposit accounts. Quick check: twenty-two plus twelve plus six equals forty.

> B Table fill: Savings 22 | Current 12 | Term Deposit 6 | Sum = 40 ✓

## Cluster Sampling and the Strata-vs-Cluster Trap

N046 · Now Kalpana raises a regional question. What if Head Office wants to inspect borrower files across sixty branches spread over the entire state of Uttar Pradesh, and the travel budget only covers visiting six towns?

> M 2×2 Grid: Box 4 glows — Cluster Sampling

N047 · Sending auditors to pull two random files from every single one of sixty branches would blow the travel budget. That is where Cluster Sampling steps in.

> C Box 4: Cluster Sampling — Split geographically into heterogeneous clusters → Randomly pick SOME clusters → Inspect all (or sub-sample) inside chosen clusters

N048 · In Cluster Sampling, the population is already grouped into natural, geographically spread pockets called clusters—such as branches, districts, or city wards. You randomly pick a few whole clusters, say six branches out of sixty, and then inspect every single loan file inside only those six branches.

> S Map of 60 Uttar Pradesh branches; 6 whole branches circled for full audit

N049 · Notice the trade-off. Cluster Sampling slashes travel cost and does not even require a master list of every borrower in the state—only a list of the sixty branches. Its weakness is slightly higher sampling error than Stratified Sampling if branches differ sharply from one another.

> N Cluster cuts cost & skips full master list; slightly higher SE

N050 · Now pause and look straight at the most common conceptual confusion in past exam papers: officers mix up Stratified Sampling and Cluster Sampling because both split the population into groups.

> C Side-by-side table: Stratified vs Cluster (Inside each group | Which groups picked | Main goal)

N051 · Look at how completely opposite they are. In Stratified Sampling, each stratum is homogeneous inside—all Retail loans together, all Agriculture loans together—and different across strata; then you draw a sample from every single stratum to cut sampling error.

> B Left column: Stratified → Homogeneous INSIDE, different BETWEEN → Sample EVERY stratum → Cuts error

N052 · In Cluster Sampling, each cluster is heterogeneous inside—a mini-version of the whole bank, with Retail, MSME, and Agriculture all mixed inside each branch—and similar across clusters; then you randomly pick only some clusters and inspect inside those chosen clusters to cut field cost.

> B Right column: Cluster → Heterogeneous INSIDE, similar BETWEEN → Pick SOME clusters → Cuts cost

N053 · Keep this one-line anchor: Strata are same inside, sample every slice; Clusters are mixed inside, pick a few whole boxes.

> G Anchor banner: "Strata = same inside, sample EVERY slice · Clusters = mixed inside, pick SOME whole boxes"

N054 · Quick two-part check before we move on. Part one: a bank divides its loan book into Housing, Vehicle, and Education loans and draws twenty files from each group. Part two: a survey team picks five districts at random out of thirty and interviews every borrower inside those five districts. Name both methods.

> H: 7 s

N055 · Part one is Stratified Random Sampling—homogeneous product groups, sampling every single one. Part two is Cluster Sampling—whole geographic groups chosen at random.

> B Reveal: (1) Stratified Random Sampling | (2) Cluster Sampling ✓

## Non-Probability Sampling Contrast

N056 · Before we leave sampling methods, remember Farooq grabbing the first one hundred files from the front drawer. That belongs to a separate family: Non-Probability Sampling.

> C Single summary card: Non-Probability Sampling (Convenience · Judgment/Purposive · Quota · Snowball)

N057 · In Non-Probability Sampling, units do not have a known chance of selection—selection relies on ease, human judgment, or referrals. Because there is no random mechanism, you cannot calculate a true sampling error or Standard Error from a non-probability sample.

> G Note: Sampling error CANNOT be quantified mathematically

N058 · Four names appear regularly in multiple-choice questions, and all four fit cleanly on one card. First is Convenience Sampling: taking whoever or whatever is easiest to reach, like Farooq's front drawer or interviewing the first thirty customers who walk through the branch door.

> B 1. Convenience = easiest to reach (front drawer / walk-ins)

N059 · Second is Judgment Sampling—also called Purposive or Selective Sampling. Here an expert deliberately chooses specific cases based on personal experience, such as an auditor hand-picking ten branches she suspects have weak Know Your Customer—or KYC—controls.

> B 2. Judgment / Purposive / Selective = expert hand-picks specific units

N060 · Third is Quota Sampling. Think of it as the non-probability cousin of Stratified Sampling: you set fixed target counts for subgroups—say forty salaried and sixty self-employed borrowers—but instead of drawing randomly inside each group, the surveyor simply fills the quota with whoever is convenient.

> B 3. Quota = fixed subgroup targets filled by convenience (non-random cousin of Stratified)

N061 · Fourth is Snowball Sampling. You start with a few hard-to-find respondents and ask each one to refer other people with the same rare trait—useful when researching informal rural moneylenders or niche startups where no directory exists.

> B 4. Snowball = referrals from existing subjects (rare / hidden populations)

N062 · One quick past exam detail worth tucking into memory: Television Rating Points—or TRP—are measured by placing people-meters in a representative sample of households selected across regions and viewer segments, a classic applied sampling question.

> N Quick exam note: TRP uses sample panel households (applied stratified/multi-stage sampling)

N063 · Let us run a quick check on non-probability traps. Suppose a credit officer wants to study forty MSME borrowers and sixty Retail borrowers, so he stands near the lobby desk and interviews the first forty MSME visitors and the first sixty Retail visitors who walk in. Is that Stratified Random Sampling or Quota Sampling?

> H: 5 s

N064 · That is Quota Sampling. Setting subgroup counts looks like stratification, yet filling those counts with walk-ins instead of random selection makes it non-probability Quota Sampling.

> B Reveal: Quota Sampling (no random draw inside groups) ✓

## Parameter vs Statistic and the Sampling Distribution

N065 · Now shift to the second half of today's lesson: once Alka draws a clean random sample of one hundred files and calculates the average loan balance, how much can we trust that number?

> M Roadmap glow: Part 4 — Parameter vs Statistic, Sampling Distribution & Standard Error

N066 · First, recall a pair of terms from our very first class that gets tested repeatedly in past exam questions: Parameter versus Statistic.

> C Split card: Parameter (Population: μ, σ, N) vs Statistic (Sample: x̄, s, n)

N067 · Any summary measure—mean, median, mode, or standard deviation—calculated from the entire population of two thousand loans is called a Parameter. We write the population mean as Greek letter mu and the population standard deviation as Greek letter sigma.

> B Left: Parameter = Population measure (μ, σ, N) — fixed, usually unknown

N068 · When the exact same summary measure—mean, median, mode, or standard deviation—is calculated from a sample of one hundred loans, it is called a Statistic. We write the sample mean as x-bar and the sample standard deviation as small s.

> B Right: Statistic = Sample measure (x̄, s, n) — varies from sample to sample

N069 · Remember the matching initials: Parameter belongs to Population, Statistic belongs to Sample—P with P, S with S.

> G Anchor: Parameter ↔ Population (P-P) · Statistic ↔ Sample (S-S)

N070 · Now picture Alka drawing one random sample of one hundred loans and getting a sample mean x-bar of twelve point four lakh rupees. If Dheeraj draws a different random sample of one hundred loans from the very same branch, he might get eleven point eight lakh rupees.

> S Two sample trays on Gomti Bank desk showing x̄₁ = ₹12.4L and x̄₂ = ₹11.8L

N071 · Imagine repeating that process over and over across every possible random sample of size one hundred and plotting all those sample means on one graph. That probability distribution of sample means across all possible samples of size small n is called the Sampling Distribution of the Sample Mean.

> C Graphic: Wide Population curve (mean μ, SD σ) with a tall, narrow Sampling Distribution of x̄ nested inside it (mean μ, SD = σ ÷ √n)

N072 · Notice two remarkable properties of this sampling distribution. First, its center—the average of all possible sample means, written as expected value of x-bar—equals the true population mean mu. In plain words, the sample mean is an unbiased estimator of the population mean.

> B Write: E(x̄) = μ (unbiased center)

## Standard Error of the Sample Mean

N073 · Second, look at the width of that inner curve. Because averages smooth out extreme highs and lows, sample means cluster much more tightly around mu than individual loan files do.

> G Highlight the narrower inner curve of x̄

N074 · The standard deviation of that sampling distribution of a statistic has a special name: the Standard Error, written as SE.

> C Formula card: Standard Error of Sample Mean (infinite population / with replacement): SE(x̄) = σ ÷ √n

N075 · For an infinite population—or when sampling with replacement from a large population—the Standard Error of the sample mean equals the population standard deviation sigma divided by the square root of the sample size small n. When sigma is unknown, we estimate it using the sample standard deviation small s divided by the square root of small n.

> B Write: SE(x̄) = σ ÷ √n (or s ÷ √n when σ is unknown)

N076 · Pause and nail the distinction between Standard Deviation and Standard Error, because this is where many candidates lose easy marks.

> C Comparison box: SD (σ) = spread of INDIVIDUAL files | SE (σ ÷ √n) = spread of SAMPLE MEANS (x̄)

N077 · Standard Deviation watches one file—it tells you how widely individual loan balances scatter across the branch, and it does not shrink just because you pull a bigger sample. Standard Error watches the sample average—it tells you how much x-bar wobbles from sample to sample, and it shrinks steadily as sample size small n grows.

> G Anchor: "Standard Deviation watches one file; Standard Error watches the sample average"

N078 · Let us put numbers on Gomti Bank's daily deposit desk. Suppose the population standard deviation of daily branch deposits is thirty-six lakh rupees, and Dheeraj draws a random sample of eighty-one days. Assuming an infinite population, find the Standard Error of the sample mean.

> C Board: σ = ₹36 lakh | n = 81 days | Find SE(x̄)

N079 · On your basic eight-function calculator, take the square root of the sample size first. Press eighty-one, then press the square root key: you get nine. Now press thirty-six, divide by nine, equals: you get four.

> B Method 1: √81 = 9 → SE = 36 ÷ 9 = ₹4.00 lakh | Keys: 81 √ (9); 36 ÷ 9 = (4)

N080 · Let us double-check by an independent route—through the variance of the sample mean. Square thirty-six by pressing thirty-six times thirty-six: one thousand two hundred ninety-six. Divide by eighty-one: you get sixteen. Press the square root key on sixteen: you get four lakh rupees again. Exact match.

> B Method 2: Var(x̄) = (36 × 36) ÷ 81 = 1,296 ÷ 81 = 16 → SE = √16 = ₹4.00 lakh ✓

N081 · Think about what four lakh rupees means for Alka: individual days swing around the branch average by thirty-six lakh rupees, yet an eighty-one-day sample average wobbles by only four lakh rupees.

> N Individual swing = ₹36L vs 81-day mean wobble = ₹4L

N082 · Now your turn on the calculator. Suppose the population standard deviation of loan ticket sizes across the zone is forty-five lakh rupees, and Audit draws a random sample of two hundred twenty-five loans from a very large portfolio. Compute the Standard Error of the sample mean.

> C Board: σ = ₹45 lakh | n = 225 loans | Find SE(x̄) H: 10 s

N083 · Let us check your key presses. Press two hundred twenty-five, then the square root key: you get fifteen. Now press forty-five, divide by fifteen, equals: you get three lakh rupees.

> B Method 1: √225 = 15 → SE = 45 ÷ 15 = ₹3.00 lakh | Keys: 225 √ (15); 45 ÷ 15 = (3)

N084 · Quick verification via variance: forty-five times forty-five is two thousand twenty-five; divide by two hundred twenty-five to get nine; square root of nine is three lakh rupees.

> B Method 2: (45 × 45) ÷ 225 = 9 → √9 = ₹3.00 lakh ✓

N085 · Notice a subtle numerical trap in past exam questions: sometimes a question also hands you the sample mean—say, average balance is eighty lakh rupees—right alongside sigma and small n.

> N Distractor alert: sample mean x̄ is NOT used in SE = σ ÷ √n

N086 · Do not let that extra number distract you. The Standard Error formula needs only sigma and small n—the sample mean x-bar does not enter the calculation at all.

> B Cross out x̄ from SE calculation: only σ and n matter

## The Four-Times Sample Size Rule

N087 · Now watch Farooq walk into the most famous trap in sampling theory. Suppose at a sample size of thirty-six loans with a population standard deviation of twenty-four lakh rupees, the Standard Error is twenty-four divided by six, which equals four lakh rupees.

> C Board: σ = ₹24 lakh | n = 36 → SE = 24 ÷ √36 = 24 ÷ 6 = ₹4 lakh

N088 · Kalpana asks Alka to cut that Standard Error in half—from four lakh rupees down to two lakh rupees. Farooq immediately volunteers: let us double the sample from thirty-six files to seventy-two files!

> S Farooq suggesting n = 72 to halve the error

N089 · Let us test Farooq's guess on the calculator. Press seventy-two, then square root: you get roughly eight point four eight five three. Now divide twenty-four by eight point four eight five three: you get about two point eight three lakh rupees—nowhere near two lakh rupees!

> B Test n = 72: √72 ≈ 8.4853 → SE = 24 ÷ 8.4853 ≈ ₹2.83 lakh ≠ ₹2 lakh ✗

N090 · Why did doubling the files fail to halve the error? Because small n sits inside a square root in the denominator. Doubling small n only divides the Standard Error by the square root of two—roughly one point four one four.

> B Note: Doubling n divides SE by √2 ≈ 1.414 (only ~29% reduction)

N091 · To divide the denominator by two, the number inside the square root must grow by two times two, which is four. Multiply thirty-six by four: you get one hundred forty-four files. Check it: the square root of one hundred forty-four is twelve, and twenty-four divided by twelve is exactly two lakh rupees.

> B Fix: n = 36 × 4 = 144 → √144 = 12 → SE = 24 ÷ 12 = ₹2.00 lakh ✓

N092 · Keep this rule sharp in your head: four times the files to cut the wobble in half. And more generally, to cut the Standard Error by any factor m, you must multiply the sample size by m squared.

> G Anchor: "4× the files to halve SE" | General rule: shrink SE by factor m → multiply n by m × m

N093 · The near miss is picking double the sample size—seventy-two instead of one hundred forty-four—when an exam question asks how many observations are needed to cut Standard Error in half.

> N Near miss alert: 2×n (wrong) vs 4×n (correct)

N094 · Your turn to test that rule. A branch audit of forty-nine accounts produces a Standard Error of eight lakh rupees. How many accounts must be audited to cut the Standard Error in half, down to four lakh rupees?

> C Board: Current n = 49, SE = ₹8 lakh | Target SE = ₹4 lakh | Find new n H: 10 s

N095 · Let us check both ways. Directly by the four-times rule: press forty-nine, times four, equals—one hundred ninety-six accounts.

> B Method 1: 49 × 4 = 196 accounts ✓

N096 · Independent check via implied sigma: at forty-nine accounts, the square root is seven, so implied sigma is eight times seven, which is fifty-six lakh rupees. To reach a Standard Error of four, divide fifty-six by four to get fourteen, then fourteen times fourteen equals one hundred ninety-six accounts. Exact match.

> B Method 2: σ = 8 × √49 = 56 → √n = 56 ÷ 4 = 14 → n = 14 × 14 = 196 ✓

## Case Study · Vaigai Commercial Bank, Tiruchirappalli

N097 · Now let us leave Lucknow and travel south to Vaigai Commercial Bank in Tiruchirappalli for a five-question exam-style case study.

> S Vaigai Commercial Bank, Tiruchirappalli zonal office — Subramani, Deepa, Harikrishna

N098 · Branch Manager Subramani, Audit Officer Deepa, and Credit Officer Harikrishna are designing an audit of their zone's three thousand active borrowers spread across thirty branches. Look at the four-row table on the board: one thousand eight hundred Salaried borrowers, nine hundred Self-Employed borrowers, and three hundred Corporate borrowers, with a population standard deviation of loan balance equal to thirty lakh rupees. Audit plans a sample of one hundred files.

> C Board table (Trichy Case): Salaried 1,800 | Self-Employed 900 | Corporate 300 | Total N = 3,000 across 30 branches | σ = ₹30 lakh | Planned n = 100 H: 15 s

N099 · Question one. Deepa first tests Systematic Sampling on the full register of three thousand borrowers to draw one hundred files. What is the sampling interval k, and if she draws a random starting number of nine, which file number is the second file she picks?

> B Q1: N = 3,000, n = 100 → find k; random start = 9 → find 2nd file H: 10 s

N100 · Check your calculator: three thousand divided by one hundred equals thirty, so k is thirty. Starting at nine and adding thirty gives file number thirty-nine as the second file.

> B Q1 Answer: k = 3,000 ÷ 100 = 30 | 2nd file = 9 + 30 = 39 ✓

N101 · Question two. Harikrishna argues that borrower segments differ sharply, so they switch to proportionate Stratified Random Sampling of one hundred files. How many files must come from the Self-Employed stratum?

> B Q2: Self-Employed N_i = 900 out of N = 3,000; n = 100 → find Self-Employed sample count H: 10 s

N102 · Compute the share: one hundred times nine hundred is ninety thousand; divide by three thousand to get thirty files from Self-Employed. For completeness, Salaried gets sixty files and Corporate gets ten files, summing neatly to one hundred.

> B Q2 Answer: 100 × 900 ÷ 3,000 = 30 files (Salaried 60, Corporate 10; sum = 100) ✓

N103 · Question three. Subramani worries about travel cost across thirty branches. Instead of visiting all thirty, he randomly selects five branches and inspects every single loan file inside only those five branches. Which probability sampling design is Subramani using?

> B Q3: Pick 5 of 30 branches randomly → inspect ALL files inside those 5 branches H: 5 s

N104 · That is Cluster Sampling—branches are naturally heterogeneous clusters, and Subramani randomly selected a few whole clusters to inspect completely.

> B Q3 Answer: Cluster Sampling ✓

N105 · Question four. Assume an infinite population with population standard deviation thirty lakh rupees. At the planned sample size of one hundred files, what is the Standard Error of the sample mean?

> B Q4: σ = ₹30 lakh, n = 100 → find SE(x̄) H: 10 s

N106 · Press one hundred, square root: ten. Press thirty, divide by ten, equals: three lakh rupees. Double-check via variance: thirty times thirty is nine hundred; divide by one hundred to get nine; square root of nine is three lakh rupees.

> B Q4 Answer: √100 = 10 → SE = 30 ÷ 10 = ₹3.00 lakh ✓

N107 · Question five. Deepa wants to cut that Standard Error of three lakh rupees in half, down to one point five zero lakh rupees. How many loan files must the team audit?

> B Q5: Cut SE from ₹3.00 lakh to ₹1.50 lakh → find required n H: 10 s

N108 · Halving the Standard Error takes four times the sample size: one hundred times four equals four hundred files. Check: the square root of four hundred is twenty, and thirty divided by twenty is one point five zero lakh rupees. Five out of five—clean sweep.

> B Q5 Answer: 100 × 4 = 400 files | Check: 30 ÷ √400 = 30 ÷ 20 = ₹1.50 lakh ✓

## Rapid Recall and Homework

N109 · Before we wrap up, let us run a quick four-line recall of today's core anchors—try answering each one in your head during the pause.

> C Recap card: 4 Anchors (Strata vs Cluster · Parameter vs Statistic · SD vs SE · 4× Rule)

N110 · First: between Stratified and Cluster sampling, which one splits into homogeneous groups and samples from every single group?

> H: 8 s

N111 · Stratified Random Sampling—homogeneous inside, sample every slice. Cluster is heterogeneous inside, pick some whole boxes.

> B Tick 1: Stratified = homogeneous inside, every stratum ✓

N112 · Second: if you compute mean and standard deviation from a sample of one hundred accounts rather than the entire branch, are those numbers parameters or statistics?

> H: 8 s

N113 · Statistics—Parameter goes with Population, Statistic goes with Sample.

> B Tick 2: Sample → Statistic ✓

N114 · Third: what happens to the Standard Error if you quadruple your sample size—and what happens to the population Standard Deviation?

> H: 8 s

N115 · Standard Error drops to exactly half, because dividing by the square root of four divides by two. Meanwhile, the population Standard Deviation stays unchanged—it describes individual files, not sample averages.

> B Tick 3: 4× n → SE halves; σ unchanged ✓

N116 · Now here is your homework to bring to our next class, where we will tackle the Finite Population Correction factor, the Central Limit Theorem, and the Standard Error of a proportion.

> C Homework card: "If a sample of n = 25 gives a Standard Error of ₹6 lakh, what sample size n is needed to reduce the Standard Error to ₹2 lakh?"

N117 · If a sample of twenty-five gives a Standard Error of six lakh rupees, what sample size small n is needed to reduce the Standard Error to two lakh rupees? Work it on your basic calculator before the next session, and we will open with the answer.

> N Save answer for A15 warm-up

N118 · Rest well, and I will meet you in the next class.

> S Gomti Bank desk lights dim; closing slate
