# Full Check: CAIIB ABM Module A, Classes A13, A14 & A15 (Part 2 of 2)

## Part 2: The Syllabus (`A2.1`-`A2.6`, `A6.9`-`A6.11`)

### A2.1 Random Sampling (Class A14)

- **Status:** **Fully taught (one tiny TRP naming note).**
- **What is well taught:** Census vs Sample; Sampling Error vs Non-Sampling Error; Probability sampling (SRS with/without replacement, sampling frame, Systematic with k = N/n, random start, and periodicity trap; Stratified with homogeneous strata and proportionate allocation worked twice; Cluster with heterogeneous clusters and cost trade-off; explicit Stratified vs Cluster comparison); Non-Probability sampling (Convenience, Judgment/Purposive/Selective, Quota vs Stratified trap, Snowball).
- **What is thin or missing:** For **TRP (Television Rating Points)** (Q12), A14 describes people-meters in representative household panels across regions/segments without stating which named sampling method an exam key expects (recalled as Simple Random Sampling in older keys, though in practice stratified/multi-stage). Disproportionate/Neyman stratified allocation is not taught.
- **What a hard question could still ask:** A multi-part branch audit case mixing Systematic periodicity bias, proportionate stratified allocation counts, and distinguishing Quota from Stratified sampling.

### A2.2 Sampling Distributions (Class A14)

- **Status:** **Mostly taught -- missing Standard Error of a Sample Proportion.**
- **What is well taught:** Parameter (mu, sigma) vs Statistic (x-bar, s); definition of Sampling Distribution of the Sample Mean; unbiasedness E(x-bar) = mu; Standard Deviation vs Standard Error contrast; infinite-population SE(x-bar) = sigma/sqrt(n) (and s/sqrt(n)); ignoring distractor x-bar; the m^2 sample-size scaling rule (4x files to halve SE).
- **What is thin or missing:** **Standard Error of a Sample Proportion** SE(p-hat) = sqrt(pq/n) (tested directly in Q71, Q79, Q83, Q92). A14 covers only the sample mean.
- **What a hard question could still ask:** "Given a sample of 45 borrowers where 70% paid on time, compute the Standard Error of the sample proportion" (exact pattern of Q79 -- currently unanswerable from A14/A15 alone).

### A2.3 Sampling from Normal Populations (Class A15)

- **Status:** **Fully taught.**
- **What is well taught:** When the parent population is already normal, the sampling distribution of x-bar is exact normal for **any** sample size n (even n = 5, 9, 12), with mean mu and SE = sigma/sqrt(n); worked example at n = 9.
- **What is thin or missing:** A two-sided interval probability P(a less than or equal to x-bar less than or equal to b) (like Q76) is not explicitly walked through inside A15 (A15 walks through one-tail greater than and less than cases; students combine it with A12).
- **What a hard question could still ask:** A small-sample (n = 16 or n = 25) normal-population case asking for P(a less than x-bar less than b) using centre-to-Z table values.

### A2.4 Sampling from Non-Normal Populations (Class A15)

- **Status:** **Fully taught.**
- **What is well taught:** Skewed personal-loan histogram example; individual observations remain skewed while sample averages smooth out; n at least 30 rule for skewed/non-normal populations; explicit warning against the n = 50 exam decoy; worked n = 36 and n = 64 Z-score problems.
- **What is thin or missing:** Nothing material for CAIIB ABM (except SE of a proportion if tested under non-normal/binomial sampling).
- **What a hard question could still ask:** Testing whether a sample of n = 25 from a skewed portfolio qualifies under CLT (No) vs n = 25 from a normal portfolio (Yes).

### A2.5 Central Limit Theorem (Class A15)

- **Status:** **Fully taught.**
- **What is well taught:** Exact CLT statement; normal parent (any n) vs skewed parent (n at least 30); explicit debunking of the exam trap that SD(x-bar) = sigma (clarifying SD(x-bar) = sigma/sqrt(n) less than sigma); full 3-step calculator workflow (SE  o Z  o Z-table tail).
- **What is thin or missing:** Nothing material.
- **What a hard question could still ask:** A two-statement true/false question pairing "average of sample means equals mu" (True) with "standard deviation of sample means equals sigma" (False) -- directly nailed by A15.

### A2.6 Finite Population Multiplier (Class A15)

- **Status:** **Fully taught.**
- **What is well taught:** Exact formula FPM = sqrt((N-n)/(N-1)); square-root reminder (variance vs SD); both gatekeeper keys (without replacement **and** n/N greater than 5%**; full-census edge case (n = N =greater than FPM = 0, SE = 0); with-replacement edge case (skip FPM); worked calculations including N=100, n=25; N=2,200, n=200 (0.95); N=400, n=100; and N=6,250, n=900 (0.9253).
- **What is thin or missing:** Nothing material.
- **What a hard question could still ask:** A finite-population Z-score question where the student must first compute SE_( ext(finite)) = (sigma/sqrt(n))sqrt((N-n)/(N-1)) and then plug that finite SE into Z = (x-bar-mu)/SE_( ext(finite)).

### A6.9 Credit Risk (Class A13)

- **Status:** **Mostly taught (thin on undrawn EAD/CCF).**
- **What is well taught:** Expected Loss definition and formula EL = PD  imes LGD  imes EAD; Recovery Rate trap (LGD = 1 -  ext(Recovery Rate)); Expected Loss (pricing & provisions) vs Unexpected Loss (regulatory capital); three clean worked calculations.
- **What is thin or missing:** **Credit Conversion Factor (CCF)** for undrawn credit lines / cancelled contracts (relevant to Q132) and a brief mention of **Credit VaR / IRB vs Standardised approach** are not in A13.
- **What a hard question could still ask:** A loan with a sanctioned limit of Rs 50 crore (Rs 35 crore drawn, Rs 15 crore undrawn at 50% CCF), PD = 2%, Recovery Rate = 60% -greater than compute EAD and EL.

### A6.10 Value at Risk (Class A13)

- **Status:** **Fully taught (one minor 90% Z-cutoff omission).**
- **What is well taught:** VaR definition; strictly one-tailed nature (debunking 1.96 and 2.58); one-tailed Z values (95% = 1.645/1.65, 99% = 2.33); 1-day parametric VaR; multi-day sqrt(T) scaling; monthly-to-daily / sqrt( ext(trading days)) scaling; mean-adjusted VaR V  imes (Zsigma - mu) (working Q141's exact Rs 2,940 problem).
- **What is thin or missing:** **90% one-tailed Z-score (1.28)** (appeared as a decoy pair in Q142) and the **three VaR computation approaches** (Variance-Covariance / Parametric, Historical Simulation, Monte Carlo Simulation) are not named in A13.
- **What a hard question could still ask:** "Which of the following is NOT one of the three standard VaR methodologies?" or a 90% one-tailed VaR calculation requiring Z = 1.28.

### A6.11 Option Valuation (Class A13)

- **Status:** **Thin on named pricing models (Black-Scholes & Binomial).**
- **What is well taught:** Option definition (right, not obligation); European vs American exercise rules; Call & Put expiry payoffs floored at zero; Intrinsic Value + Time Value; Put-Call Parity (C + K e^(-rT) = P + S, European only) with three worked calculations; exact 5 inputs of the classic option pricing model (Spot, Strike, Time, Risk-free rate, Volatility -- excluding expected stock growth rate) and positive volatility effect on both calls and puts.
- **What is thin or missing:**
  1. A13 never **names** the **Black-Scholes (or Black-Scholes-Merton) model** (it only calls it *"the classic European option pricing model"*) nor states its formula structure C = S * N(d_1) - K e^(-rT) N(d_2).
  2. **Binomial Option Pricing Model** (1-step risk-neutral tree) and **Option Greeks** (Delta, Gamma, Theta, Vega, Rho) are not mentioned.
- **What a hard question could still ask:** "In the Black-Scholes option pricing formula C = S * N(d_1) - K e^(-rT) N(d_2), which parameter is NOT an input?" or "Which Option Greek measures sensitivity to volatility?" (Vega).

## Part 3: How the Exam Asks Today (18 Modern Questions -- 6 per Class)

### Class A13 (6 Questions)

1. **[No-options numerical + crore written as million]** A corporate term loan has an Exposure at Default (EAD) of **Rs 600 million**, a 1-year Probability of Default (PD) of **1.8%**, and an expected collateral Recovery Rate of **55%**. Calculate the 1-year **Expected Loss (EL)** in **Rs million**.

   - **Worked twice:**
     - *Method 1 (in Rs million):* LGD = 1 - 0.55 = 0.45. EL = 600 x 0.018 x 0.45 = 10.8 x 0.45 = **Rs 4.86 million**.
     - *Method 2 (converting to Rs crore, 1 crore = 10 million):* EAD = Rs 60 crore. EL% = 0.018 x 0.45 = 0.0081 (0.81%). EL = 60 x 0.0081 = Rs 0.486 crore = 0.486 x 10 = **Rs 4.86 million**.
   - **Answer:** **4.86** (Rs 4.86 million)
   - **Answered by A13?** **Yes.**



2. **[Five-question case study -- Three Desks Risk Sheet]** A bank's treasury and credit review covers: (i) a non-dividend stock trading at Spot S = Rs 640, with a European call at Strike K = Rs 600 priced at Rs 78 and discount factor e^(-rT) = 0.95; (ii) a Rs 40,000 equity portfolio with 1-month mean return mu = 6% and 1-month SD sigma = 10% at 95% confidence (Z = 1.65); and (iii) a corporate loan book.

   - *(a)* Using Put-Call Parity, find the fair price of the matching European put. -greater than PV(K) = 600 x 0.95 = 570; P = C + PV(K) - S = 78 + 570 - 640 = **Rs 8**. (Check: 78 + 570 = 648; 8 + 640 = 648.) -- **Answered by A13? Yes.**
   - *(b)* Does Put-Call Parity hold as an exact equality if these were American options? -greater than **No** -- European options only; early exercise breaks exact parity. -- **Answered by A13? Yes.**
   - *(c)* Calculate the 1-month 95% mean-adjusted VaR on the Rs 40,000 portfolio. -greater than *Method 1:* 40,000 x (1.65 x 0.10 - 0.06) = 40,000 x 0.105 = **Rs 4,200**. *Method 2:* 40,000 x 0.165 - 40,000 x 0.06 = 6,600 - 2,400 = **Rs 4,200**. -- **Answered by A13? Yes.**
   - *(d)* On the corporate loan book, which loss is absorbed by regulatory capital rather than loan pricing/provisions? -greater than **Unexpected Loss (UL)**. -- **Answered by A13? Yes.**
   - *(e)* What is the formal name of the classic five-input European option pricing model whose inputs are Spot, Strike, Time, Risk-free rate, and Volatility? -greater than **Black-Scholes (Black-Scholes-Merton) model**. -- **Answered by A13? No (model name MISSING from A13).**



3. **[Which statements are correct?]** Evaluate the following statements about Value at Risk (VaR):

   - (I) VaR is a strictly one-tailed measure guarding the left-hand loss tail.
   - (II) At 99% confidence, the two-tailed normal cutoff 2.58 is used for parametric VaR.
   - (III) Under independent zero-mean daily returns, 10-day VaR equals 1-day VaR multiplied by sqrt(10).
   - (IV) Higher asset volatility increases the value of both a European call and a European put.
   - Which are correct? (A) I and III only (B) I, III and IV only (C) II, III and IV only (D) All four
   - **Answer:** **(B) I, III and IV only** (Statement II is false: 99% one-tailed VaR uses Z = 2.33, never 2.58).
   - **Answered by A13?** **Yes.**



4. **[Which is NOT?]** Which of the following is **NOT** one of the five inputs to the classic Black-Scholes European option pricing model?

   - (A) Current spot price of the underlying asset
   - (B) Expected future annual growth rate of the stock
   - (C) Volatility of the underlying asset's returns
   - (D) Risk-free interest rate
   - **Answer:** **(B)** -- Expected future growth rate does not enter the model.
   - **Answered by A13?** **Yes.**



5. **[Calculate and then interpret]** A treasury bond portfolio is worth **Rs 80 crore**. Its **monthly** return volatility across **25 trading days** is **4.5%**. Using Z = 2.33 (99% confidence), calculate both the **1-day** and the **9-day** 99% VaR, and explain why dividing monthly volatility by 25 is wrong.

   - **Worked twice:**
     - *Method 1:* Daily volatility = 0.045 / sqrt(25) = 0.045 / 5 = 0.009 (0.9%). 1-day 99% VaR = 80 x 2.33 x 0.009 = **Rs 1.6776 crore**. 9-day 99% VaR = 1.6776 x sqrt(9) = 1.6776 x 3 = **Rs 5.0328 crore**.
     - *Method 2:* Monthly 99% VaR = 80 x 2.33 x 0.045 = Rs 8.388 crore. 1-day VaR = 8.388 / 5 = **Rs 1.6776 crore**; 9-day VaR = 8.388 x (3/5) = **Rs 5.0328 crore**.
   - **Interpretation:** Variance scales linearly with time, so standard deviation (volatility) scales with sqrt(days)); dividing by 25 instead of sqrt(25) = 5 would understate 1-day VaR by a factor of 5.
   - **Answer:** **1-day VaR = Rs 1.6776 crore; 9-day VaR = Rs 5.0328 crore.**
   - **Answered by A13?** **Yes.**



6. **[Decoy formula trap]** A European put option has a strike price of Rs 250 and expires today when the underlying stock trades at Rs 272. What is the put's expiry payoff? (Decoys: -Rs 22, Rs 22, Rs 250, Rs 0)

   - **Answer:** **Rs 0** (Put payoff = max(K - S_T, 0) = max(250 - 272, 0) = 0; never negative).
   - **Answered by A13?** **Yes.**

### Class A14 (6 Questions)

1. **[No-options numerical -- type a number]** A random sample of **36** loan accounts from a large portfolio yields a Standard Error of the sample mean equal to **Rs 9 lakh**. How many loan accounts (n) must be sampled to reduce the Standard Error to **Rs 3 lakh**?

   - **Worked twice:**
     - *Method 1 (m^2 scaling rule):* Reduction factor m = 9 / 3 = 3. Required n = 36 x 3^2 = 36 x 9 = **324**.
     - *Method 2 (via implied sigma):* sigma = SE x sqrt(n) = 9 x sqrt(36) = 54 lakh. For SE = 3, sqrt(n_(new))) = 54 / 3 = 18 =greater than n_(new)) = 18^2 = **324**.
   - **Answer:** **324**
   - **Answered by A14?** **Yes.**



2. **[Five-question case study -- Regional Audit Sampling]** A bank's zonal office oversees **2,500** MSME borrowers across **25** branches: **1,500** Micro, **750** Small, and **250** Medium enterprises. Population SD of loan balance is **Rs 40 lakh**. Audit wants a sample of **100** files.

   - *(a)* For Systematic Sampling from the full 2,500-file register, what is the sampling interval k, and if the random start is 14, what is the 3rd file picked? -greater than k = 2,500 / 100 = **25**; picks are 14, 39, **64**. -- **Answered by A14? Yes.**
   - *(b)* Under proportionate Stratified Random Sampling of 100 files, how many files come from the Small enterprise stratum? -greater than Sampling fraction = 100 / 2,500 = 0.04; Small = 750 x 0.04 = **30** files (Micro 60, Medium 10; sum = 100). -- **Answered by A14? Yes.**
   - *(c)* If Audit instead picks 4 branches at random out of 25 and audits every MSME file inside those 4 branches, which method is this? -greater than **Cluster Sampling**. -- **Answered by A14? Yes.**
   - *(d)* Assuming an infinite population, what is the Standard Error of the sample mean for n = 100 (even if the sample mean turns out to be Rs 62 lakh)? -greater than SE = 40 / sqrt(100) = 40 / 10 = **Rs 4 lakh** (ignore x-bar = 62). -- **Answered by A14? Yes.**
   - *(e)* If an officer instead stands at the lobby and interviews the first 60 Micro, 30 Small, and 10 Medium visitors who walk in, is that Stratified or Quota sampling? -greater than **Quota Sampling** (non-probability). -- **Answered by A14? Yes.**



3. **[Which statements are correct?]** Evaluate these statements on sampling errors and methods:

   - (I) Conducting a full census reduces sampling error to zero, but non-sampling error can still occur.
   - (II) In Stratified Sampling, units are homogeneous within each stratum and every stratum is sampled.
   - (III) A true Standard Error can be computed from Convenience or Judgmental sampling.
   - (IV) Mean and SD computed from a sample are called Statistics, whereas from a population they are called Parameters.
   - Which are correct? (A) I and II only (B) I, II and IV only (C) II, III and IV only (D) All four
   - **Answer:** **(B) I, II and IV only** (Statement III is false: non-probability samples have no known selection probability, so true SE cannot be calculated).
   - **Answered by A14?** **Yes.**



4. **[Which is NOT?]** Which of the following is **NOT** a probability sampling method?

   - (A) Systematic Sampling
   - (B) Cluster Sampling
   - (C) Purposive (Selective) Sampling
   - (D) Stratified Random Sampling
   - **Answer:** **(C) Purposive (Selective) Sampling** (it is a non-probability method, also called Judgment Sampling).
   - **Answered by A14?** **Yes.**



5. **[Calculate and then interpret -- Testing the MISSING SE(p) gap]** In a random sample of **96** retail loan accounts, **40%** (p = 0.40) opted for auto-debit. Calculate the **Standard Error of the sample proportion** SE(p-hat) and interpret what it measures.

   - **Worked twice:**
     - *Method 1:* q = 1 - 0.40 = 0.60. SE(p-hat) = sqrt((0.40 x 0.60) / 96) = sqrt(0.24 / 96) = sqrt(0.0025) = **0.05** (**5 percentage points**).
     - *Method 2:* sqrt(0.24) / sqrt(96) = 0.489898 / 9.797959 = **0.05**.
   - **Interpretation:** Across repeated random samples of 96 accounts, the sample auto-debit proportion typically wobbles by about +/-5 percentage points around the true population proportion.
   - **Answer:** **0.05 (5%)**
   - **Answered by A14?** **No (MISSING)** -- A14 teaches only SE(x-bar) = sigma/sqrt(n), not SE(p-hat) = sqrt(pq/n).



6. **[Conceptual trap -- Periodicity]** A branch audits daily cash registers over a full year by picking every **7th** day after a random start on Day 3 (a Wednesday). What specific flaw of Systematic Sampling ruins this audit?

   - **Answer:** **Periodicity** (a hidden 7-day weekly cycle matching k = 7 causes every single pick to land on a Wednesday, destroying representativeness).
   - **Answered by A14?** **Yes.**

### Class A15 (6 Questions)

1. **[No-options numerical -- type a number]** A bank's corporate branch holds exactly **500** accounts (N = 500) with population standard deviation **Rs 20 lakh**. An auditor draws **100** accounts (n = 100) **without replacement**. Compute the **finite-population Standard Error** of the sample mean (in Rs lakh, to 2 decimal places).

   - **Worked twice:**
     - *Method 1:* Check keys: without replacement and n/N = 100/500 = 20% greater than 5% -greater than FPM applies. Infinite SE = 20 / sqrt(100) = 2.00 lakh. FPM = sqrt((500 - 100)/(500 - 1)) = sqrt(400/499) = sqrt(0.801603) = 0.895323. Finite SE = 2.00 x 0.895323 = **Rs 1.79 lakh** (1.7906).
     - *Method 2 (via finite variance):* Var)(x-bar) = (20^2 / 100) x (400 / 499) = 4 x 0.801603 = 3.206413; SE = sqrt(3.206413) = **Rs 1.79 lakh** (1.7906).
   - **Answer:** **1.79** (Rs 1.79 lakh)
   - **Answered by A15?** **Yes.**



2. **[Five-question case study -- Skewed Portfolio & Gatekeeper Keys]** A regional bank has a heavily right-skewed personal-loan pool of **4,000** accounts (mu = Rs 18 lakh, sigma = Rs 12 lakh) and a small corporate desk of **80** accounts (sigma = Rs 16 lakh).

   - *(a)* If an auditor samples **25** accounts from the skewed 4,000-account pool, does the CLT n at least 30 rule guarantee approximate normality of x-bar? -greater than **No** (25 less than 30 on a skewed parent). -- **Answered by A15? Yes.**
   - *(b)* If the auditor instead samples **36** accounts from the 4,000-account pool, do individual loan sizes become normal? -greater than **No** -- individual loans stay right-skewed; only the sampling distribution of x-bar becomes approximately normal. -- **Answered by A15? Yes.**
   - *(c)* At n = 36 from N = 4,000, is the Finite Population Multiplier required? -greater than **No** -- 36 / 4,000 = 0.9% less than or equal to 5%, so Key 2 does not turn. -- **Answered by A15? Yes.**
   - *(d)* On the 80-account corporate desk, if the auditor pulls **16** accounts **with replacement**, should she apply FPM? -greater than **No** -- sampling *with replacement* fails Key 1; the pool never shrinks, so SE = 16 / sqrt(16) = Rs 4 lakh. -- **Answered by A15? Yes.**
   - *(e)* If she instead audits all **80** accounts of the corporate desk without replacement (a full census), what do FPM and SE become? -greater than Both drop to **0** (sqrt((80-80)/79) = 0). -- **Answered by A15? Yes.**



3. **[Which statements are correct?]** Evaluate these statements about the Central Limit Theorem (CLT):

   - (I) If the parent population is already normal, the sampling distribution of x-bar is exact normal for any sample size n.
   - (II) For a skewed parent population, the standard textbook cut-off for CLT normal approximation is n at least 30.
   - (III) The average of all possible sample means equals mu, and the standard deviation of all possible sample means equals sigma.
   - Which are correct? (A) I only (B) I and II only (C) II and III only (D) I, II and III
   - **Answer:** **(B) I and II only** (Statement III is false: SD(x-bar) = sigma/sqrt(n), not sigma).
   - **Answered by A15?** **Yes.**



4. **[Which is NOT?]** Which of the following statements about the Finite Population Multiplier (FPM) is **NOT** true?

   - (A) Its formula is sqrt((N - n)/(N - 1)).
   - (B) It is always less than or equal to 1 and reduces the infinite-population Standard Error.
   - (C) It must be applied whenever n/N greater than 5%, even if sampling is done with replacement.
   - (D) When n = N (a census), FPM equals zero.
   - **Answer:** **(C)** -- FPM applies **only** when sampling is **without replacement** *and* n/N greater than 5%.
   - **Answered by A15?** **Yes.**



5. **[Calculate and then interpret -- Two-sided CLT Z probability]** A skewed retail loan portfolio of **5,000** accounts has mu = Rs 24 lakh and sigma = Rs 12 lakh. A random sample of **64** accounts is drawn without replacement. Given centre-to-Z areas A(1.0) = 0.3413 and A(2.0) = 0.4772, find the probability that the sample mean x-bar lies **between Rs 21 lakh and Rs 25.5 lakh**.

   - **Worked twice:**
     - *Method 1 (adding centre-to-Z slices):* n = 64 at least 30 (CLT applies); n/N = 64/5000 = 1.28% less than or equal to 5% (skip FPM). SE = 12 / sqrt(64) = 12 / 8 = 1.5 lakh. Z_1 = (21 - 24)/1.5 = -2.0 (area = 0.4772); Z_2 = (25.5 - 24)/1.5 = +1.0 (area = 0.3413). Total probability = 0.4772 + 0.3413 = **0.8185** (**81.85%**).
     - *Method 2 (subtracting outer tails from 1):* Left tail below -2.0 = 0.5 - 0.4772 = 0.0228; Right tail above +1.0 = 0.5 - 0.3413 = 0.1587; Probability = 1 - 0.0228 - 0.1587 = **0.8185** (**81.85%**).
   - **Interpretation:** Even though individual loans are skewed, there is an 81.85% chance that the 64-loan sample average falls between Rs 21 lakh and Rs 25.5 lakh.
   - **Answer:** **0.8185 (81.85%)**
   - **Answered by A15?** **Yes** (using A15's CLT/SE/Z workflow together with A12's two-sided Z-table addition).



6. **[Old/decoy figure trap]** An exam statement asserts: *"According to the Central Limit Theorem, the sampling distribution of the sample mean from a non-normal population can only be approximated by a normal distribution when the sample size is at least 50."* True or False, and what is the correct threshold?

   - **Answer:** **False** -- the textbook threshold is **30** (n at least 30), not 50.
   - **Answered by A15?** **Yes.**

## Part 4: How Easily It Is Learnt

### Class A13 -- One Morning at Three Desks: Expected Loss, Value at Risk, and Options

- **Where a tired student new to the topic gets lost, and why:** At the transition from **Parametric VaR** (where four separate variations stack rapidly: 1-day VaR -greater than 10-day sqrt(T) VaR -greater than monthly-to-daily / sqrt(days)) VaR -greater than mean-adjusted V(Zsigma - mu) VaR) straight into **Put-Call Parity** with K e^(-rT). All three desks (Credit, Treasury, Options) live in one class, so a tired student who has never seen options before can lose track of why C + PV(K) = P + S holds without a brief payoff table showing the two expiry cases (S_T greater than K vs S_T less than or equal to K).
- **Terms used before they are explained:**
  - *"basis points"* (87.5 bps) is used right after 0.875% without defining 1 bp = 0.01% (clear from context, though worth a 3-word gloss for newcomers).
  - *"arbitrage"* is used in Put-Call Parity (*"prevent risk-free arbitrage profit"*) without a one-line definition.
  - *"hedging"* is used in the 5-input card (*"relies on hedging the payoff"*) without defining it.
- **Does the student have to recall something before hearing it?** No -- A13 opens by recapping the A12 normal-curve homework cleanly before applying one-tailed Z-scores.
- **Two ideas most easily confused, and whether the class sets them side by side:**
  1. **Recovery Rate vs Loss Given Default (LGD):** **Yes**, set side by side with a sharp hook (*"recovery is what you save; Loss Given Default is what you lose"*) and three worked subtractions.
  2. **One-tailed VaR Z-cutoffs (1.645 / 2.33) vs Two-tailed normal cutoffs (1.96 / 2.58):** **Yes**, set side by side explicitly (*"we never use the two-tailed normal cutoffs of one point nine six or two point five eight"*).
  3. **Expected Loss (pricing & provisions) vs Unexpected Loss (regulatory capital):** **Yes**, contrasted cleanly in one dedicated sentence and re-tested at the end.

### Class A14 -- One Hundred Files from Two Thousand: Sampling Methods and the Standard Error

- **Where a tired student new to the topic gets lost, and why:** In the **Standard Error scaling rule** (*"four times the files to cut the wobble in half"*) right after switching from sampling designs to sampling distributions. A tired newcomer has just absorbed 8 sampling methods (4 probability + 4 non-probability), then Parameter vs Statistic, then Sampling Distribution, and then must invert a square root in the denominator (sqrt(n)) to see why doubling n fails to halve SE.
- **Terms used before they are explained:**
  - *"unbiased estimator"* is used once (*"the sample mean is an unbiased estimator of the population mean"*) before formal estimation is taught in A16 -- A14 glosses it smoothly via E(x-bar) = mu, so it does not block comprehension.
  - *"variance"* is used in the double-check route (already taught in A07).
- **Does the student have to recall something before hearing it?** No -- A14 recaps the A13 VaR homework at the opening and explicitly reminds the student of Parameter vs Statistic.
- **Two ideas most easily confused, and whether the class sets them side by side:**
  1. **Stratified Random Sampling vs Cluster Sampling:** **Yes**, set side by side with a memorable anchor (*"Strata are same inside, sample every slice; Clusters are mixed inside, pick a few whole boxes"*).
  2. **Stratified Random Sampling vs Quota Sampling:** **Yes**, contrasted directly in a dedicated lobby walk-in quick check.
  3. **Standard Deviation vs Standard Error:** **Yes**, contrasted directly (*"Standard Deviation watches one file... Standard Error watches the sample average"*).

### Class A15 -- Lopsided Loans, Smooth Averages: Central Limit Theorem and Small Populations

- **Where a tired student new to the topic gets lost, and why:** Keeping straight **when to skip FPM vs when to apply FPM** alongside **normal vs skewed parent** -- two separate gatekeeping rules (CLT: normal = any n, skewed = n at least 30; FPM: without replacement *and* n/N greater than 5%). A tired student can accidentally mix the two thresholds (e.g., applying n at least 30 to FPM or 5% to CLT).
- **Terms used before they are explained:**
  - *"histogram"* and *"right-skewed"* are assumed from A02 and A08 (appropriate for Class A15).
  - All 6 symbols (mu, sigma, x-bar, n, N, SE) are named upfront and repeated in plain words beside every step -- very clear.
- **Does the student have to recall something before hearing it?** No -- A15 recaps the A14 homework at the start and states Z-table centre-to-Z values right inside every problem.
- **Two ideas most easily confused, and whether the class sets them side by side:**
  1. **Distribution of individual observations vs Sampling distribution of sample means:** **Yes**, set side by side explicitly (*"single loans stay lopsided; only their averages grow a bell"*) and re-tested via Kannan's objection in the Vellore case study.
  2. **Sampling with replacement vs Sampling without replacement (for FPM):** **Yes**, contrasted directly in both Key 1 and Question 5 of the Vellore case study.
  3. **Normal parent (any n) vs Skewed parent (n at least 30):** **Yes**, contrasted with a dedicated rule (*"normal parent, any size; skewed parent, thirty or more"*).

## Part 5: A Mind Map for Each Class

### A13 -- Expected Loss, Value at Risk & Options

- **Centre:** A13 -- Expected Loss, Value at Risk & Options
  - **Credit Expected Loss**
    - EL = PDxLGDxEAD
    - LGD: 1-Recovery
    - EL: pricing and provisions
    - UL: regulatory capital
    - Undrawn EAD: CCF (+)
  - **Value at Risk (VaR)**
    - One-tailed loss cutoff only
    - 95%: 1.645 or 1.65
    - 99% 2.33; 90% 1.28 (+)
    - Never 1.96 or 2.58
    - Multi-day: multiply by sqrtT
    - Month-to-day: divide by sqrtdays
    - Mean-adjusted: V(Zsigma - mu)
  - **Options & Payoffs**
    - Right, not obligation
    - European: expiry date only
    - American: any day
    - Payoff floor is zero
    - Price: Intrinsic + Time
  - **Put-Call Parity & Inputs**
    - C+PV(K) = P+S
    - European options only
    - 5 Black-Scholes inputs (+)
    - Spot, Strike, Time, r,sigma
    - Growth rate excluded
    - Higher sigma raises both

### A14 -- Sampling Methods & Standard Error

- **Centre:** A14 -- Sampling Methods & Standard Error
  - **Census vs Errors**
    - Census: zero sampling error
    - Non-sampling: data/entry flaws
    - Bigger n: fixes sampling
    - Parameter: Population (mu, sigma)
    - Statistic: Sample (x-bar, s)
  - **Probability Sampling**
    - SRS: equal selection chance
    - Systematic: k = N/n
    - Systematic trap: periodicity
    - Stratified: homogeneous, sample all
    - Cluster: heterogeneous, pick few
  - **Non-Probability Sampling**
    - No true Standard Error
    - Convenience: easiest to reach
    - Judgment: purposive/selective
    - Quota: non-random subgroup counts
    - Snowball: referrals, rare traits
  - **Sampling Distribution & SE**
    - E(x-bar) = mu (unbiased)
    - SE(x-bar) = sigma/sqrtn
    - Ignore x-bar in SE
    - Halve SE: 4x sample
    - Cut by m: m^2xn
    - SE(p) = sqrt(pq/n) (+)

### A15 -- Central Limit Theorem & Small Populations

- **Centre:** A15 -- Central Limit Theorem & Small Populations
  - **Central Limit Theorem**
    - Single loans stay skewed
    - Sample averages grow bell
    - Normal parent: any n
    - Skewed parent: nat least30
    - Decoy trap: not 50
    - SD(x-bar)=sigma/sqrtn (not sigma)
  - **CLT Probability Steps**
    1. SE = sigma/sqrtn
       2. Z = (x-bar-mu)/SE
    - Step 3: Z-table tail
    - Two-sided sum: P(aless thanx-barless thanb) (+)
  - **Finite Population Multiplier**
    - FPM = sqrt((N-n)/(N-1))
    - Always less than or equal to 1
    - Root ratio, shrink error
    - Census (n=N): FPM=0
  - **Two Gatekeeper Keys**
    - Key 1: without replacement
    - Key 2: n/Ngreater than5%
    - With replacement: skip FPM
    - n/Nless than or equal to5%: skip FPM

## Part 6: What to Add (Prioritised -- Most Often Asked First)

1. **Class A14 (`A2.2`) -- Standard Error of a Sample Proportion (asked in Q71, Q79, Q83, Q92)**

   - **Exact fact / worked formula to add:** When estimating a population proportion p (e.g., share of accounts defaulting or using auto-debit) from a random sample of size n (infinite population or with replacement), the Standard Error of the sample proportion p-hat is: SE(p-hat) = sqrt((p * q / n)),   where ) q = 1 - p
     - *Worked check (Q79 pattern):* Given p = 0.70, q = 0.30, n = 45: SE(p-hat) = sqrt((0.70 x 0.30) / 45) = sqrt(0.21 / 45) = sqrt(0.004667) = **0.0683** (rounded to 0.068).
     - *(When sampling without replacement from a finite population with n/N greater than 5%, multiply by FPM = sqrt((N-n)/(N-1)).)*
   - **Source:** Standard statistical formula for the sampling distribution of a binomial sample proportion ( ext(Var)(p-hat) = Var)(X/n) = (npq)/n^2 = pq/n =greater than SE(p-hat) = sqrt(pq/n)).



2. **Class A13 (`A6.11`) -- Name the Black-Scholes Model, Its Formula Structure, and Brief Note on Binomial / Greeks (syllabus `A6.11`)**

   - **Exact fact / worked formula to add:** Explicitly name the five-input model taught in A13 as the **Black-Scholes (or Black-Scholes-Merton) Option Pricing Model** for European options on a non-dividend-paying asset: C = S * N(d_1) - K e^(-rT) * N(d_2) where S = spot price, K = strike price, T = time to expiry, r = risk-free rate, sigma = volatility (and expected stock growth rate is **not** an input**. Add a two-line mention of the **Binomial Option Pricing Model** (discrete up/down price tree) and the key **Option Greeks** (Delta = sensitivity to spot price, Vega = sensitivity to volatility, Theta = time decay).
   - **Source:** Standard Black-Scholes-Merton European call pricing equation (worked formula above; syllabus `A6.11` Option Valuation).



3. **Class A13 (`A6.10`) -- 90% One-Tailed VaR Z-Score (`1.28`) and the Three VaR Methodologies (Q142, syllabus `A6.10`)**

   - **Exact fact / worked formula to add:**
     - Add the **90% one-tailed VaR Z-cutoff = 1.28** alongside 95% (1.645 or 1.65) and 99% (2.33) so candidates do not fall for the two-tailed 90% decoy (1.645) seen in Q142.
     - Name the **three standard VaR approaches**: **(1) Parametric / Variance-Covariance** (uses normal distribution mu, sigma, Z -- taught in A13), **(2) Historical Simulation** (uses past actual return percentiles, no normality assumption), and **(3) Monte Carlo Simulation** (generates thousands of random price paths).
   - **Source:** Standard normal one-tailed quantile Phi^-1(0.90) = 1.2816 ~= 1.28 (and Basel market-risk VaR methodology taxonomy; seen in Q142).



4. **Class A15 (`A2.3` / `A2.5`) -- One Worked Two-Sided Interval Probability Example P(a less than or equal to x-bar less than or equal to b) (asked in Q76)**

   - **Exact fact / worked formula to add:** Add one short worked example finding P(a less than or equal to x-bar less than or equal to b) across both sides of mu (compute Z_1 = (a - mu)/SE less than 0 and Z_2 = (b - mu)/SE greater than 0, then **add** the two centre-to-Z table areas**.
     - *Worked check (Q76 pattern):* mu = 98.6, sigma = 17.2, n = 25 =greater than SE = 17.2/5 = 3.44; Z_1 = (92 - 98.6)/3.44 = -1.92 (area 0.4726); Z_2 = (102 - 98.6)/3.44 = +0.99 ~= 1.00 (area 0.3413); P(92 less than or equal to x-bar less than or equal to 102) = 0.4726 + 0.3413 = **0.8139**.
   - **Source:** Standard normal sampling-distribution interval formula P(a less than or equal to x-bar less than or equal to b) = Phi((b-mu)/SE) - Phi((a-mu)/SE).



5. **Class A13 (`A6.9`) -- Brief Note on Undrawn Commitments / Credit Conversion Factor (CCF) in EAD (Q132)**

   - **Exact fact / worked formula to add:** One line explaining that for partially drawn or off-balance-sheet credit lines, EAD = Drawn Amount** + (Undrawn Amount) x CCF)), and if a revocable/uncommitted facility is cancelled before default, the undrawn exposure drops out of EAD.
   - **Source:** Standard Basel credit-risk EAD decomposition formula (worked formula above; seen in Q132).



6. **Class A14 (`A2.1`) -- Clarify TRP Sampling Method Tag (Q12)**

   - **Exact fact to add:** Keep A14's accurate description of TRP people-meters across regions and viewer segments, and add one brief exam-day note that older CAIIB recall keys have mapped the TRP question to **Simple Random Sampling** (while real-world TRP panels use stratified multi-stage random sampling).
   - **Source:** **NO PRIMARY SOURCE** -- seen in past CAIIB ABM exam recall (Q12).
