# ABM PLAN A r1 — Part 2: Lessons A09 to A16 (Module A: Statistics)

Companion files in this folder:

- Part 1 (from_gemini_ABM_PLAN_A_r1.md): Lessons A01–A08 (Units A1 and A3: Data foundations, Frequency tables, Averages, Dispersion, Skewness & Kurtosis; 37 fact rows across 18 sub-topics).

- Part 2 (from_gemini_ABM_PLAN_A_r1_part2.md, this file): Lessons A09–A16 (Units A6, A2, A7a: Probability, Random variables, Binomial/Poisson, Normal/z, Banking probability, Sampling, CLT/FPC, Estimators; 25 fact rows across 21 sub-topics).

- Part 3 (from_gemini_ABM_PLAN_A_r1_part3.md): Lessons A17–A22, A22b, A23 (Units A7b, A4, A5, A8, A9: Confidence intervals, Correlation, Regression, Time series, Seasonal/Forecasting, LP Graphic, Simplex, Simulation; 30 fact rows across 17 sub-topics), plus Order review, 56-sub-topic Coverage Table, and Bank questions no lesson answers.

Rules followed across all lessons in Part 2:

- Course order from course_plan.md (Unit A6 Probability before Unit A2 Sampling and Unit A7 Estimation, because sampling distributions and confidence intervals rely on probability and the normal curve).

- All 25 fact rows for A6.1–A6.11, A2.1–A2.6, and A7.1–A7.3 from gemini_ABM_FACTS_AB_r1.md land in exactly one lesson, using exact official sub-topic names from coverage.csv (including A2.4 Sampling from Non- Normal Populations).

- AB_status.md governs where it corrects a fact or bank-audit row (including 1.645 vs 1.65 for 95% one-tailed VaR in A13, and flagging unopened or missing primary sources in Section 9).

- Every worked sum and side-check uses fresh numbers, verified twice by two independent methods on the basic 8-function exam calculator (+ − × ÷ % √).

- Plain English for Indian bank officers; no coaching wording, no real person or branch names.

## Lesson A09 · Probability: rules and conditional probability (A6.1, A6.2 · 4 fact rows)

1.  **Goal:** After this lesson, the officer can apply the complement, addition, multiplication, and independence rules, compute conditional probabilities without replacement, and revise prior probabilities using Bayes' Theorem.

2.  **Opening:** Your branch sources retail loans through two channels: 60% come through the branch desk (2% turn NPA) and 40% through Direct Selling Agents (5% turn NPA). When an audit flags a fresh NPA file at random, what is the chance it came through a DSA rather than the branch desk?

3.  **Teaches, in order:**

    - **Warm-up (answers A08 homework):** Given \$\sigma = 2\$ and \$\mu_4 = 64\$, \$\beta_2 = \mu_4 / \sigma^4 = 64 / 2^4 = 64 / 16 = 4 \> 3\$ (excess kurtosis \$= +1\$), so the symmetric curve is **leptokurtic** (sharp peak, heavier tails).

    - **Recalls from earlier:** Relative frequency as empirical probability (A02) and population vs sample space (A01).

    - **A6.1 Mathematical Definition of Probability (1 fact row):**

      1.  **Probability axioms, complement, mutually exclusive events, and addition rule:** \$0 \le P(A) \le 1\$; complement \$P(A') = 1 - P(A)\$; mutually exclusive (disjoint) events cannot occur together (\$P(A \cap B) = 0\$), so \$P(A \cup B) = P(A) + P(B)\$; general addition rule for overlapping events: \$P(A \cup B) = P(A) + P(B) - P(A \cap B)\$. Also classical (favorable / total equally likely outcomes) and empirical (relative frequency) views for dice, cards, and branch counts.

    - **A6.2 Conditional Probability (3 fact rows):**

      1.  **Conditional probability & multiplication rule:** \$P(A \mid B) = \frac{P(A \cap B)}{P(B)}\$ (for \$P(B) \> 0\$), giving the general multiplication rule \$P(A \cap B) = P(A \mid B) \cdot P(B)\$. Crucial for sequential draws **without replacement** (shrinking denominator).

      2.  **Independence:** Events \$A\$ and \$B\$ are independent iff \$P(A \mid B) = P(A)\$ (equivalently \$P(A \cap B) = P(A) \cdot P(B)\$) — knowing \$B\$ happened does not change the probability of \$A\$.

      3.  **Bayes' Theorem:** Revising prior probabilities \$P(A_i)\$ into posterior probabilities after observing evidence \$B\$: \$P(A_i \mid B) = \frac{P(B \mid A_i) \cdot P(A_i)}{\sum_j P(B \mid A_j) \cdot P(A_j)}\$.

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "Mutually exclusive events are independent." → *One-line test:* For two non-zero-probability events, mutually exclusive means if \$A\$ happens, \$B\$ **cannot** happen (\$P(B \mid A) = 0 \ne P(B)\$) — they are strongly *dependent*, never independent.

    - *Wrong belief:* "Always compute \$P(A \text{ or } B)\$ by simply adding \$P(A) + P(B)\$." → *One-line test:* Ask whether both can happen together (e.g., a customer holding *both* a Home Loan and an Auto Loan); if yes, subtract \$P(A \cap B)\$ once so you do not double-count the overlap.

    - *Wrong belief:* "When drawing 2 files without replacement, multiply \$(6/15) \times (6/15)\$." → *One-line test:* Without replacement removes the first file from both numerator and denominator: \$(6/15) \times (5/14)\$.

    - *Wrong belief:* "\$P(A \mid B)\$ and \$P(B \mid A)\$ are the same number." → *One-line test:* \$P(\text{NPA} \mid \text{DSA}) = 5%\$ (NPA rate among DSA loans), whereas \$P(\text{DSA} \mid \text{NPA}) = 62.5%\$ (share of NPAs that came from DSAs) — the condition after the bar sets the denominator!

2.  **Picture:** A split diagram: left side shows an overlapping Venn diagram (Home Loan, Auto Loan, shaded intersection subtracted once); right side shows a 2-branch probability tree (Branch Desk 0.60 → NPA 0.02 vs DSA 0.40 → NPA 0.05) with a reverse arrow highlighting how Bayes' Theorem works backward from the NPA leaf to its source branch.

3.  **Sums:**

    - **Kind 1 — Addition rule & complement (overlapping branch products):**

      - *Problem:* In a branch's retail book, 45% of customers hold a Home Loan (\$H\$), 30% hold an Auto Loan (\$A\$), and 12% hold both. Find the probability a randomly picked customer holds (a) at least one of the two loans, and (b) neither loan.

      - *Method 1 (General addition & complement):* \$P(H \cup A) = 0.45 + 0.30 - 0.12 = \mathbf{0.6300}\$ (63%). \$P(\text{neither}) = 1 - 0.63 = \mathbf{0.3700}\$ (37%).

      - *Method 2 (Disjoint Venn regions):* Home-only \$= 0.45 - 0.12 = 0.33\$; Auto-only \$= 0.30 - 0.12 = 0.18\$; Both \$= 0.12\$. Sum \$= 0.33 + 0.18 + 0.12 = \mathbf{0.6300}\$; remaining \$= 1 - 0.63 = \mathbf{0.3700}\$ (exact match).

      - *Calculator keys:* 0.45 + 0.30 - 0.12 = (0.63); 1 - 0.63 = (0.37).

    <!-- -->

    - **Kind 2 — Conditional probability without replacement (loan file audit):**

      - *Problem:* A tray has 15 loan files: 6 Priority Sector (PSL) and 9 Non-Priority. An auditor pulls 2 files at random without replacement. Find the probability that both are PSL files.

      - *Method 1 (Sequential multiplication):* \$P = \frac{6}{15} \times \frac{5}{14} = \frac{30}{210} = \frac{1}{7} = \mathbf{0.1429}\$ (14.29%).

      - *Method 2 (Combinations):* \$C(6, 2) = (6 \times 5) \div 2 = 15\$; \$C(15, 2) = (15 \times 14) \div 2 = 105\$. \$P = 15 \div 105 = \mathbf{0.1429}\$ (exact match).

      - *Calculator keys:* 6 × 5 ÷ 15 ÷ 14 = (0.142857).

    - **Kind 3 — Bayes' Theorem (opening DSA vs Branch NPA problem):**

      - *Problem:* Branch desk sources 60% of loans (NPA rate 2%); DSAs source 40% (NPA rate 5%). Given a randomly selected loan is NPA, find \$P(\text{DSA} \mid \text{NPA})\$.

      - *Method 1 (Bayes' formula):* \$P(\text{NPA}) = (0.60 \times 0.02) + (0.40 \times 0.05) = 0.0120 + 0.0200 = 0.0320\$. \$P(\text{DSA} \mid \text{NPA}) = 0.0200 \div 0.0320 = \mathbf{0.6250}\$ (62.50%).

      - *Method 2 (1,000-loan frequency table):* Out of 1,000 loans, 600 are Branch (2% = 12 NPAs) and 400 are DSA (5% = 20 NPAs). Total NPAs \$= 12 + 20 = 32\$. Share from DSA \$= 20 \div 32 = \mathbf{0.6250}\$ (exact match).

      - *Calculator keys:* 0.40 × 0.05 = (0.02); 0.60 × 0.02 + 0.02 = (0.032); 0.02 ÷ 0.032 = (0.625).

<!-- -->

1.  **How it is asked:**

    - Sequential draw without replacement (MCQ / No-option): 3 working bulbs drawn from 10 bulbs (6 defective, 4 good) giving \$(4/10)(3/9)(2/8) = 1/30\$. *(Past exam: bank.csv Row 784, A6.2, June 2023, [<u>https://youtu.be/Jx5TlHvhpBo</u>](https://youtu.be/Jx5TlHvhpBo) \[0:42\]; also Row 117 under A2.1, June 2023 & Dec 2024, [<u>https://youtu.be/G6kzf4qcWT0</u>](https://youtu.be/G6kzf4qcWT0) \[5:17\]).*

    - Two-dice prime-sum probability (MCQ / No-option): Two dice thrown together; find probability the sum is prime (\$15/36 = 5/12\$). *(Past exam: bank.csv Row 750 & 756, A6.1, Dec 2023, [<u>https://youtu.be/ZzM7B2vivUM</u>](https://youtu.be/ZzM7B2vivUM) \[8:47\], [<u>https://youtu.be/gjlz_vuV7vk</u>](https://youtu.be/gjlz_vuV7vk) \[7:29\]).*

    - Playing-card single or two-card draw (MCQ): Probability of drawing an Ace from 52 cards (\$4/52 = 1/13\$) or getting an Ace in 2 draws. *(Past exam: bank.csv Row 753 & 761, A6.1, Dec 2024, [<u>https://youtu.be/8ivyU4vR5WI</u>](https://youtu.be/8ivyU4vR5WI) \[7:44\], [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2024-24-november/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2024-24-november/)).*

    - Conditional probability & replacement-loop case study (Case Study): Testing defective items with replacement or computing \$P(A \mid B)\$ from a branch event table. *(Past exam: bank.csv Row 749, A6.1, June 2023 & Dec 2024, [<u>https://youtu.be/iNwMWuISF1o</u>](https://youtu.be/iNwMWuISF1o) \[43:24\]; Row 783, A6.2, Dec 2026, [<u>https://youtu.be/eXr9jkt8SHI</u>](https://youtu.be/eXr9jkt8SHI) \[10:19\]).*

    - Independent vs mutually exclusive events (MCQ): Identifying when \$P(A \cap B) = P(A) \cdot P(B)\$ holds vs when \$P(A \cap B) = 0\$. *(Past exam: bank.csv Row 757, A6.1, June 2023 & Dec 2026, [<u>https://youtu.be/3gPTnklqUwU</u>](https://youtu.be/3gPTnklqUwU) \[6:54\]).*

2.  **Case:** **KYC Alert Triage Caselet:** A bank's transaction-monitoring system flags 8% of alerts as genuinely suspicious (\$S\$) and 92% as false positives (\$S'\$). A new screening rule catches 90% of genuinely suspicious alerts (\$P(F \mid S) = 0.90\$) but also triggers on 10% of clean alerts (\$P(F \mid S') = 0.10\$). Questions: (1) What share of all alerts does the rule flag (\$P(F) = 0.1640\$)? (2) If an alert is flagged, what is the probability it is genuinely suspicious (\$0.072 / 0.164 = 43.90%\$)? (3) Why is \$P(S \mid F)\$ under 50% even though the rule is 90% accurate?

3.  **Check before the script:** All 4 fact rows in A6.1–A6.2 come from OpenStax (verified and opened by checker). Per gemini_ABM_FACTS_AB_r1.md §4 ("No Source Yet"), verify one clean primary quote for the classical (favorable / total) and empirical probability phrasing before scripting A6.1.

4.  **Homework:** A branch's debit-card fraud rate is 1% on domestic swipes and 4% on international swipes. If 80% of transactions are domestic and 20% are international, what is the overall fraud rate across all transactions?

## Lesson A10 · Random variables, expectation and standard deviation (A6.3, A6.4, A6.5 · 3 fact rows)

1.  **Goal:** After this lesson, the officer can classify discrete vs continuous random variables, verify a valid probability distribution table, and compute expected value \$E(X)\$, variance \$\text{Var}(X)\$, standard deviation \$\text{SD}(X)\$, and linear transforms \$aX + b\$.

2.  **Opening:** Your branch ATM goes out of cash 0, 1, 2, or 3 times on different days, and each cash-out costs the branch ₹500 in emergency cash-van charges plus a ₹200 fixed daily monitoring fee. Before budgeting monthly cash-van expenses, you need the probability-weighted average \$E(X)\$ and spread \$\text{SD}(X)\$—not a simple average of 0, 1, 2, 3.

3.  **Teaches, in order:**

    - **Warm-up (answers A09 homework):** Overall fraud rate \$= (0.80 \times 0.01) + (0.20 \times 0.04) = 0.008 + 0.008 = 0.016 = \mathbf{1.60%}\$ (notice international swipes are only 20% of volume yet cause half of all frauds!).

    - **Recalls from earlier:** Discrete vs continuous data (A01), weighted arithmetic mean (A03), variance and linear transformation \$\text{Var}(aX + b) = a^2\text{Var}(X)\$ (A07), and probability axioms (A09).

    - **A6.3 Random Variable (1 fact row):**

      1.  A **random variable** (\$X\$) maps each outcome of a random experiment to a real number. **Discrete RV**: takes countable values (number of loan defaults, ATM outages, cheques bounced). **Continuous RV**: takes any value in an interval (waiting time, interest rate, loan yield), where probability at any single exact point is zero (\$P(X = c) = 0\$) and probability is measured only over intervals (\$P(a \le X \le b)\$).

    - **A6.4 Probability Distribution of Random Variable (1 fact row):**

      1.  A valid discrete probability distribution (PMF) must satisfy two checks: (i) \$0 \le P(x) \le 1\$ for every \$x\$, and (ii) \$\sum P(x) = 1\$ exactly. (For continuous RVs, a PDF \$f(x) \ge 0\$ with total area under the curve \$= 1\$.) Always check \$\sum P(x) = 1\$ first—even in exam tables!

    <!-- -->

    - **A6.5 Expectation and Standard Deviation (1 fact row):**

      1.  **Expected Value (Mean):** \$E(X) = \mu = \sum x \cdot P(x)\$. **Variance:** \$\text{Var}(X) = \sigma^2 = \sum (x - \mu)^2 \cdot P(x) = E(X^2) - \[E(X)\]^2\$, where \$E(X^2) = \sum x^2 \cdot P(x)\$. **Standard Deviation:** \$\text{SD}(X) = \sqrt{\text{Var}(X)}\$. Linear transformation rules: \$E(aX + b) = aE(X) + b\$, \$\text{Var}(aX + b) = a^2\text{Var}(X)\$, \$\text{SD}(aX + b) = \|a\|\text{SD}(X)\$. For a Bernoulli (two-outcome) RV (\$X = 1\$ with prob \$p\$, \$X = 0\$ with prob \$1-p\$): \$E(X) = p\$ and \$\text{Var}(X) = p(1 - p)\$.

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "To find \$E(X)\$ for \$X = 0, 1, 2, 3\$, just take \$(0+1+2+3)/4 = 1.5\$." → *One-line test:* Unweighted averaging ignores probabilities—always multiply each \$x\$ by its own \$P(x)\$ and sum.

    - *Wrong belief:* "Any table of \$x\$ and \$P(x)\$ given in a problem is valid." → *One-line test:* Sum the \$P(x)\$ column first; if \$\sum P(x) \ne 1\$ (like \$0.20 + 0.15 + 0.25 + 0.30 = 0.90\$ in bank.csv audit Row 19), the table is invalid or missing a value!

    - *Wrong belief:* "\$E(X^2)\$ equals \$\[E(X)\]^2\$." → *One-line test:* Square every \$x\$ *before* multiplying by \$P(x)\$ to get \$E(X^2)\$; if they were equal, variance would always be zero!

    - *Wrong belief:* "For a continuous random variable, \$P(X = 5)\$ is a positive number." → *One-line test:* A single point on a continuous line has zero width, so \$P(X = 5) = 0\$; only intervals like \$P(4 \le X \le 6)\$ have positive probability.

2.  **Picture:** A 4-bar probability histogram for ATM cash-outs (\$X = 0, 1, 2, 3\$) balanced on a triangle fulcrum at \$\mu = 1.20\$, with a side-by-side calculation table showing the two variance columns—\$(x - \mu)^2 P(x)\$ vs \$x^2 P(x)\$—converging to the same \$\sigma^2 = 0.86\$.

3.  **Sums:**

    - **Kind 1 — Discrete RV: \$E(X)\$, \$\text{Var}(X)\$, and \$\text{SD}(X)\$:**

      - *Problem:* Daily ATM cash-out events at a branch follow \$X = 0, 1, 2, 3\$ with probabilities \$P(X) = 0.25, 0.40, 0.25, 0.10\$. Verify the distribution and compute \$E(X)\$, \$\text{Var}(X)\$, and \$\text{SD}(X)\$.

      - *Validity check:* All \$P(x) \in \[0,1\]\$ and \$0.25 + 0.40 + 0.25 + 0.10 = 1.00\$ (valid).

      - *Method 1 (Shortcut \$E(X^2) - \[E(X)\]^2\$):*

        - \$E(X) = (0 \times 0.25) + (1 \times 0.40) + (2 \times 0.25) + (3 \times 0.10) = 0 + 0.40 + 0.50 + 0.30 = \mathbf{1.2000}\$.

        - \$E(X^2) = (0 \times 0.25) + (1 \times 0.40) + (4 \times 0.25) + (9 \times 0.10) = 0 + 0.40 + 1.00 + 0.90 = 2.3000\$.

        - \$\text{Var}(X) = 2.3000 - (1.20)^2 = 2.3000 - 1.4400 = \mathbf{0.8600}\$. \$\text{SD}(X) = \sqrt{0.86} = \mathbf{0.9274}\$.

      - *Method 2 (Direct deviations \$\sum(x - \mu)^2 P(x)\$):*

        - \$(-1.2)^2(0.25) + (-0.2)^2(0.40) + (0.8)^2(0.25) + (1.8)^2(0.10) = (1.44)(0.25) + (0.04)(0.40) + (0.64)(0.25) + (3.24)(0.10) = 0.360 + 0.016 + 0.160 + 0.324 = \mathbf{0.8600} \Rightarrow \text{SD} = \mathbf{0.9274}\$ (exact match).

      - *Calculator keys:* 1.2 × 1.2 = (1.44); 2.3 - 1.44 = (0.86); √ (0.927362).

    <!-- -->

    - **Kind 2 — Linear transform \$Y = aX + b\$ (daily cash-van cost):**

      - *Problem:* Using \$X\$ above, daily cost is \$Y = 500X + 200\$ (₹). Find \$E(Y)\$, \$\text{Var}(Y)\$, and \$\text{SD}(Y)\$.

      - *Method 1 (Scaling rules):* \$E(Y) = 500(1.20) + 200 = \mathbf{₹800.00}\$; \$\text{Var}(Y) = 500^2 \times 0.86 = 250,000 \times 0.86 = \mathbf{215,000.00}\$; \$\text{SD}(Y) = 500 \times 0.927362 = \mathbf{₹463.68}\$.

      - *Method 2 (Direct from \$Y = 200, 700, 1200, 1700\$):* \$E(Y) = 200(0.25) + 700(0.40) + 1200(0.25) + 1700(0.10) = 50 + 280 + 300 + 170 = \mathbf{₹800.00}\$. \$\text{Var}(Y) = (-600)^2(0.25) + (-100)^2(0.40) + (400)^2(0.25) + (900)^2(0.10) = 90,000 + 4,000 + 40,000 + 81,000 = \mathbf{215,000.00} \Rightarrow \text{SD} = \sqrt{215,000} = \mathbf{₹463.68}\$ (exact match).

      - *Calculator keys:* 500 × 500 × 0.86 = (215000); √ (463.6809).

<!-- -->

1.  **How it is asked:**

    - Defining a continuous random variable (MCQ): Identifying the variable that can take any value within a range/interval. *(Past exam: bank.csv Row 801, 809, 810, A6.3, June 2023, Dec 2024, June 2026, [<u>https://youtu.be/tpy-O77cQHI</u>](https://youtu.be/tpy-O77cQHI) \[3:34\], [<u>https://youtu.be/sH8UrjVZPJc</u>](https://youtu.be/sH8UrjVZPJc) \[9:55\]).*

    - Discrete RV table — computing Mean, Variance, SD (Case Study / No-option numerical): Given a probability table of discrete outcomes, compute \$E(X)\$, \$\text{SD}(X)\$, and standard error. *(Past exam: bank.csv Row 813 & 818, A6.4, Dec 2021 & June 2023, [<u>https://ambitiousbaba.com/caiib-advanced-bank-management-recollected-questions-10-june-2023/</u>](https://ambitiousbaba.com/caiib-advanced-bank-management-recollected-questions-10-june-2023/); Row 820, A6.5, June 2025, [<u>https://youtu.be/j9mU8rWI0FA</u>](https://youtu.be/j9mU8rWI0FA) \[9:07\]).*

    - Two-outcome Bernoulli variance (MCQ / No-option): Borrower pays EMI on time (90%) or defaults (10%); variance \$= p(1 - p) = 0.90 \times 0.10 = 0.09\$. *(Past exam: bank.csv Row 822, A6.5, Dec 2025, [<u>https://youtu.be/InSb9z8356s</u>](https://youtu.be/InSb9z8356s) \[10:03\]).*

    - Linear transformation of variance (No-option numerical): Given \$\text{Var}(X) = 3\$, find \$\text{Var}(4X + 2) = 4^2 \times 3 = 48\$. *(Past exam: bank.csv Row 821, A6.5, June 2023, [<u>https://youtu.be/89qLOiuNKdU</u>](https://youtu.be/89qLOiuNKdU) \[0:30\]).*

    - Reading a probability chart / validating \$\sum P(x) = 1\$ (MCQ): Spotting missing probability or reading cumulative probabilities from a distribution chart. *(Past exam: bank.csv Row 812, A6.4, June 2026, [<u>https://www.oliveboard.in/blog/caiib-abm-exam-analysis/</u>](https://www.oliveboard.in/blog/caiib-abm-exam-analysis/)).*

2.  **Case:** **Branch Locker Demand Forecast Caselet:** A new branch estimates monthly demand for large lockers as \$X = 1, 2, 3, 4\$ with probabilities \$0.15, 0.35, k, 0.20\$. Questions: (1) Find the missing probability \$k\$ (\$1 - 0.70 = 0.30\$). (2) Compute expected monthly demand \$E(X)\$ (\$2.55\$) and \$\text{SD}(X)\$ (\$0.9734\$). (3) If annual rent is ₹4,000 per locker, find expected annual revenue from new bookings (\$₹10,200\$) and its SD (\$₹3,893.58\$).

3.  **Check before the script:** All 3 fact rows in A6.3–A6.5 come from OpenStax (verified and opened by checker). No unopened sources remain for A10.

4.  **Homework:** A Bernoulli loan-default indicator \$X\$ equals 1 if a borrower defaults (probability \$0.05\$) and 0 if the borrower pays on time (probability \$0.95\$). What are \$E(X)\$ and \$\text{Var}(X)\$?

## Lesson A11 · Binomial and Poisson (A6.6, A6.7 · 2 fact rows)

1.  **Goal:** After this lesson, the officer can recognise Binomial vs Poisson settings, compute probabilities, mean, variance, SD, and integer mode for Binomial distributions, and scale \$\lambda\$ to compute exact Poisson probabilities on the basic calculator.

2.  **Opening:** Two branch managers bring two different counting problems: one reviews a fixed batch of 10 home-loan applications (each independently having a 20% rejection chance); the other counts unexpected ATM breakdowns per day (averaging 3 per day, with no fixed upper cap). Use the wrong distribution and every probability you compute is off—here is how to tell them apart and compute both cleanly.

3.  **Teaches, in order:**

    - **Warm-up (answers A10 homework):** For Bernoulli \$p = 0.05\$, \$E(X) = p = \mathbf{0.05}\$ and \$\text{Var}(X) = p(1 - p) = 0.05 \times 0.95 = \mathbf{0.0475}\$ (and \$\text{SD} = \sqrt{0.0475} = 0.2179\$). Stacking \$n\$ independent copies of this exact Bernoulli trial gives the Binomial distribution!

    - **Recalls from earlier:** Discrete random variables, \$E(X)\$ and \$\text{Var}(X)\$ (A10), and Skewness/Kurtosis definitions (A08).

    - **A6.6 Binomial Distribution (1 fact row):**

      1.  **Conditions (BINS):** Fixed number of **n** independent Bernoulli trials, binary outcome (success/failure), constant probability \$p\$ (\$q = 1 - p\$).

      2.  **PMF & Moments:** \$P(X = r) = {}^nC_r , p^r q^{n-r}\$, where \${}^nC_r = \frac{n!}{r!(n-r)!}\$. **Mean** \$= np\$; **Variance** \$= npq\$ (always **strictly less** than Mean since \$q \< 1\$); **SD** \$= \sqrt{npq}\$.

      3.  **Mode (high-yield exam trap):** Compute \$m = (n + 1)p\$. If \$m\$ is **not an integer**, the unique mode is \$\lfloor (n+1)p \rfloor\$ (integer part only—never a decimal like 4.5!). If \$m\$ **is an integer**, the distribution is bimodal with modes \$m\$ and \$m - 1\$.

      4.  **Exam-tested shape formulas (June 2026):** Skewness \$= \frac{q - p}{\sqrt{npq}} = \frac{1 - 2p}{\sqrt{npq}}\$; Kurtosis \$\beta_2 = 3 + \frac{1 - 6pq}{npq}\$ (flag primary quote check before script).

    - **A6.7 Poisson Distribution (1 fact row):**

      1.  **Conditions:** Counting rare, independent events occurring at a constant average rate \$\lambda\$ per fixed time/space interval (no fixed upper limit \$n\$). Also approximates Binomial when \$n\$ is large and \$p\$ is small (\$\lambda = np\$).

      2.  **PMF & Moments:** \$P(X = x) = \frac{e^{-\lambda} \lambda^x}{x!}\$ (exam provides \$e^{-\lambda}\$ or \$e \approx 2.7183\$). **Signature identity:** \$\text{Mean} = \text{Variance} = \lambda\$, and \$\text{SD} = \sqrt{\lambda}\$.

      3.  **Interval scaling:** If rate is \$\lambda\$ per hour, then for \$k\$ hours the new parameter is \$k\lambda\$. Recurrence shortcut on basic calculator: \$P(X = x) = P(X = x - 1) \times \frac{\lambda}{x}\$.

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "For Binomial with \$n = 8, p = 0.5\$, the mode is \$(8+1)(0.5) = 4.5\$." → *One-line test:* A discrete count cannot be 4.5—take the floor \$\lfloor 4.5 \rfloor = \mathbf{4}\$ (fixes bank.csv audit Row 7 error across Rows 80, 223, 315!).

    - *Wrong belief:* "In a Binomial distribution, Variance can be larger than Mean." → *One-line test:* \$\text{Var} = npq = \text{Mean} \times q\$; since \$0 \< q \< 1\$, Binomial **always** has \$\text{Variance} \< \text{Mean}\$ (whereas Poisson has \$\text{Variance} = \text{Mean}\$).

    - *Wrong belief:* "If ATM errors average 2 per hour, then for a 3-hour shift keep \$\lambda = 2\$ and multiply the final probability by 3." → *One-line test:* Never multiply probabilities by 3 (they could exceed 1!)—scale \$\lambda\$ first to \$2 \times 3 = 6\$, then apply the Poisson formula.

    - *Wrong belief:* "For Poisson \$P(X \le 2)\$, only add \$P(1) + P(2)\$." → *One-line test:* Zero events (\$X = 0\$) is a valid outcome—always include \$P(0) = e^{-\lambda}\$!

2.  **Picture:** A side-by-side comparison card: left column **Binomial** (Fixed n trials, Mean = np \> Var = npq, Mode = floor((n+1)p)) vs right column **Poisson** (Rare events per interval, Mean = Var = λ, Recurrence: × λ/x), joined by a bridge arrow labeled "Large n, small p → λ = np".

3.  **Sums:**

    - **Kind 1 — Binomial Mean, Variance, SD, Mode, and exact \$P(X = 2)\$:**

      - *Problem:* A branch reviews \$n = 10\$ independent retail loan applications where each has a \$p = 0.20\$ probability of rejection (\$q = 0.80\$). Find the Mean, Variance, SD, Mode, and \$P(X = 2)\$.

      - *Moments & Mode:* \$\text{Mean} = 10 \times 0.20 = \mathbf{2.00}\$; \$\text{Var} = 10 \times 0.20 \times 0.80 = \mathbf{1.60}\$; \$\text{SD} = \sqrt{1.60} = \mathbf{1.2649}\$. Mode check: \$(n + 1)p = 11 \times 0.20 = 2.20\$ (non-integer) \$\Rightarrow\$ unique Mode \$= \lfloor 2.20 \rfloor = \mathbf{2}\$.

      - *Method 1 (Direct PMF):* \${}^{10}C_2 = (10 \times 9) \div 2 = 45\$; \$p^2 = 0.04\$; \$q^8 = 0.8^8 = 0.16777216\$. \$P(X = 2) = 45 \times 0.04 \times 0.16777216 = 1.80 \times 0.16777216 = \mathbf{0.3020}\$.

      - *Method 2 (Repeated squaring on basic calculator):* \$0.8 \times 0.8 = 0.64\$ (\$q^2\$); \$0.64 \times 0.64 = 0.4096\$ (\$q^4\$); \$0.4096 \times 0.4096 = 0.16777216\$ (\$q^8\$); multiply by \$45 \times 0.04 = 1.80 \Rightarrow \mathbf{0.3020}\$ (exact match).

      - *Calculator keys:* 0.8 × = × = × = (gives \$0.8^8 = 0.16777216\$); × 0.04 × 45 = (0.301990).

    <!-- -->

    - **Kind 2 — Poisson probabilities \$P(0)\$, \$P(1)\$, \$P(2)\$, \$P(X \le 2)\$, and SD:**

      - *Problem:* ATM breakdowns average \$\lambda = 3\$ per day (given \$e^{-3} = 0.0498\$). Find SD, \$P(X = 0)\$, \$P(X = 2)\$, and \$P(X \le 2)\$.

      - *Method 1 (Recurrence on basic calculator):* \$\text{SD} = \sqrt{3} = \mathbf{1.7321}\$. \$P(0) = e^{-3} = \mathbf{0.0498}\$; \$P(1) = 0.0498 \times (3 \div 1) = 0.1494\$; \$P(2) = 0.1494 \times (3 \div 2) = \mathbf{0.2241}\$. \$P(X \le 2) = 0.0498 + 0.1494 + 0.2241 = \mathbf{0.4233}\$.

      - *Method 2 (Direct formula):* \$P(2) = (0.0498 \times 3^2) \div 2! = (0.0498 \times 9) \div 2 = 0.4482 \div 2 = \mathbf{0.2241}\$; sum \$= 0.0498 \times (1 + 3 + 4.5) = 0.0498 \times 8.5 = \mathbf{0.4233}\$ (exact match).

      - *Calculator keys:* 0.0498 × 8.5 = (0.4233); 3 √ (1.732051).

<!-- -->

1.  **How it is asked:**

    - Poisson numerical & case study (No-option / Case Study): Given \$\lambda = 6\$, find probability of 4 or fewer occurrences (\$25 / e^6\$ or decimal) or rare-event counts. *(Past exam: bank.csv Row 843, A6.7, 5 cycles Dec 2023–Dec 2026, [<u>https://youtu.be/wOc1-0iX_kQ</u>](https://youtu.be/wOc1-0iX_kQ) \[13:11\]; Row 845, A6.7, June 2025, [<u>https://youtu.be/j9mU8rWI0FA</u>](https://youtu.be/j9mU8rWI0FA) \[2:51\]; Row 844, A6.7, June 2026, [<u>https://www.oliveboard.in/blog/caiib-abm-exam-analysis/</u>](https://www.oliveboard.in/blog/caiib-abm-exam-analysis/)).*

    - Mode of a Binomial distribution (MCQ / No-option): \$n = 8, p = 1/2 \Rightarrow\$ integer mode 4 (watch out for decoy 4.5!). *(Past exam: bank.csv Row 827 & 831, A6.6, June 2023 & Dec 2024, [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2023-10-june/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2023-10-june/); also Row 200 under A2.3 & Row 566 under A4.2).*

    - Binomial SD from sample count (No-option numerical): Out of 150 workers, 50 are smokers (\$p = 1/3\$); compute \$\text{SD} = \sqrt{150 \times (1/3) \times (2/3)} = \sqrt{33.3333} = 5.7735\$. *(Past exam: bank.csv Row 830, A6.6, June 2025, [<u>https://ambitiousbaba.com/caiib-abm-memory-based-paper-1-june-2025/</u>](https://ambitiousbaba.com/caiib-abm-memory-based-paper-1-june-2025/)).*

    - Binomial skewness & kurtosis (No-option / Formula MCQ): Computing \$(1 - 2p)/\sqrt{npq}\$ and \$3 + (1 - 6pq)/(npq)\$. *(Past exam: bank.csv Row 829 & 832, A6.6, June 2026, [<u>https://youtu.be/b4NBTfmKM1M</u>](https://youtu.be/b4NBTfmKM1M) \[19:25\]; Row 803 under A6.3, June 2026, [<u>https://youtu.be/3cFyZHXF8Ms</u>](https://youtu.be/3cFyZHXF8Ms) \[13:06\]).*

    - Identifying Binomial vs Poisson properties (MCQ): Mean \> Variance (Binomial) vs Mean = Variance (Poisson). *(Past exam: bank.csv Row 826 & 828, A6.6, 6 cycles June 2023–Dec 2026, [<u>https://youtu.be/gZ1nnNbKv0Y</u>](https://youtu.be/gZ1nnNbKv0Y) \[27:15\]).*

2.  **Case:** **Cheque-Bounce & Server-Outage Dual Caselet:** A clearing cell processes 200 cheques with a 1% bounce probability (\$n = 200, p = 0.01\$). Questions: (1) Compute exact Binomial Mean (\$2.00\$) and SD (\$\sqrt{1.98} = 1.4071\$). (2) Using Poisson approximation (\$\lambda = np = 2\$, \$e^{-2} = 0.1353\$), compute \$P(X = 0)\$ (\$0.1353\$), \$P(X = 1)\$ (\$0.2706\$), and \$P(X \ge 2)\$ (\$1 - 0.4059 = 0.5941\$). (3) Why is Poisson SD (\$\sqrt{2} = 1.4142\$) almost identical to Binomial SD (\$1.4071\$) here?

3.  **Check before the script:** Both fact rows in A6.6–A6.7 come from OpenStax (verified and opened by checker). Before scripting A11, verify one open primary source quote for Binomial Skewness \$(1-2p)/\sqrt{npq}\$ and Kurtosis \$3 + (1-6pq)/(npq)\$, since June 2026 exams tested them directly.

4.  **Homework:** If a Poisson random variable has a variance of 16, what are its mean and standard deviation?

## Lesson A12 · Normal distribution and the z table (A6.8 · 1 fact row)

1.  **Goal:** After this lesson, the officer can standardize any normal variable into a \$Z\$-score, convert \$Z\$-table areas into lower-tail, upper-tail, and between-two-values probabilities without center-vs-tail errors, and reverse-solve a cutoff \$x\$ from a target percentile.

2.  **Opening:** Your regional credit hub says personal-loan turnaround time averages 18 days with a standard deviation of 4 days, following a normal curve. The Zonal Head asks two questions: what share of files breach the 24-day SLA, and what day-cutoff marks the slowest 5% of branches? Both answers take two lines once you read the bell curve properly.

3.  **Teaches, in order:**

    - **Warm-up (answers A11 homework):** In a Poisson distribution, \$\text{Mean} = \text{Variance} = \lambda\$, so \$\text{Mean} = \mathbf{16}\$ and \$\text{SD} = \sqrt{16} = \mathbf{4}\$.

    - **Recalls from earlier:** Continuous random variables where \$P(X = c) = 0\$ (A10), Mean and SD (A03, A07), and mesokurtic symmetric curve with \$\text{Mean} = \text{Median} = \text{Mode}\$ (A08).

    - **A6.8 Normal Distribution (1 fact row):**

      1.  **Properties of the Normal curve:** Symmetric bell-shaped continuous distribution centered at \$\mu\$, completely defined by two parameters \$(\mu, \sigma)\$, total area \$= 1\$ (0.50 left of \$\mu\$, 0.50 right of \$\mu\$), tails asymptotic to the x-axis.

      2.  **Standard Normal Variate (\$Z\$-score):** \$Z = \frac{x - \mu}{\sigma} \sim N(0, 1)\$, measuring how many standard deviations \$x\$ sits above or below \$\mu\$. Reverse formula for cutoffs: \$x = \mu + z\sigma\$.

      3.  **Empirical Rule (68–95–99.7):** \$\mu \pm 1\sigma \approx 68.26%\$ (\$\approx 68%\$), \$\mu \pm 2\sigma \approx 95.44%\$ (\$\approx 95%\$, and \$\mu \pm 1.96\sigma = 95.00%\$), \$\mu \pm 3\sigma \approx 99.73%\$ (\$\approx 99.7%\$).

      4.  **Reading the \$Z\$-table safely (two table formats):** Exam questions usually give **center-to-\$Z\$ area** \$P(0 \le Z \le z)\$ (e.g., \$z = 1.50 \to 0.4332\$):

          - Upper tail \$P(Z \> +z) = 0.5000 - \text{area}(z)\$.

          - Lower tail \$P(Z \< -z) = 0.5000 - \text{area}(z)\$ (by symmetry).

          - Between two \$Z\$s on **opposite sides** of 0: **ADD** the two center-to-\$Z\$ areas.

          - Between two \$Z\$s on the **same side** of 0: **SUBTRACT** the smaller area from the larger area.

4.  **Confusions:**

    - *Wrong belief:* "If the \$Z\$-table shows 0.4332 for \$z = 1.50\$, then \$P(X \> 24) = 43.32%\$." → *One-line test:* Draw the bell curve! 0.4332 is the slice from the **center (\$Z = 0\$) to \$1.50\$**—the tail beyond \$1.50\$ is \$0.5000 - 0.4332 = \mathbf{0.0668}\$ (6.68%) (fixes bank.csv audit Row 4 & Row 24 errors!).

    - *Wrong belief:* "For \$P(50 \le X \le 65)\$ when \$\mu = 65, \sigma = 12\$ (\$Z = -1.25\$ to \$0\$), the answer is \$10.56%\$." → *One-line test:* Between \$-1.25\$ and the mean \$0\$ IS the center-to-\$Z\$ area (\$0.3944 = \mathbf{39.44%}\$); \$10.56%\$ is the tail *below 50* (bank.csv audit Row 24!).

    - *Wrong belief:* "A negative \$Z\$-score gives a negative probability." → *One-line test:* Probabilities are always between 0 and 1; a negative \$Z\$ only means \$x\$ lies to the **left** of the mean.

    - *Wrong belief:* "\$\mu \pm 2\sigma\$ is exactly 95.0%." → *One-line test:* \$\mu \pm 2\sigma\$ is **95.44%** (often rounded to 95.5% in CAIIB—bank.csv Row 942); exact 95.0% uses \$z = \pm \mathbf{1.96}\$.

5.  **Picture:** A clean bell curve centered at \$\mu\$ with three shaded bands (\$\pm 1\sigma = 68.3%\$, \$\pm 2\sigma = 95.4%\$, \$\pm 3\sigma = 99.7%\$) above a 4-panel mini-sketch showing the four area recipes: (1) Upper tail 0.5 − A, (2) Lower tail 0.5 − A, (3) Opposite sides A1 + A2, (4) Same side A2 − A1.

6.  **Sums:**

    - **Kind 1 — Forward \$Z\$-scores (upper tail, between, and lower tail):**

      - *Problem:* Branch loan turnaround time is normal with \$\mu = 18\$ days and \$\sigma = 4\$ days. Given center-to-\$Z\$ areas \$A(1.00) = 0.3413\$ and \$A(1.50) = 0.4332\$, find (a) \$P(X \> 24)\$, (b) \$P(14 \le X \le 22)\$, and (c) \$P(X \< 12)\$.

      - *Method 1 (Center-to-\$Z\$ table):*

        - \(a\) \$z = (24 - 18) \div 4 = +1.50 \Rightarrow P(X \> 24) = 0.5000 - 0.4332 = \mathbf{0.0668}\$ (6.68%).

        - \(b\) \$z_1 = (14 - 18) \div 4 = -1.00\$, \$z_2 = (22 - 18) \div 4 = +1.00\$ (opposite sides) \$\Rightarrow 0.3413 + 0.3413 = \mathbf{0.6826}\$ (68.26%).

        - \(c\) \$z = (12 - 18) \div 4 = -1.50 \Rightarrow P(X \< 12) = 0.5000 - 0.4332 = \mathbf{0.0668}\$ (6.68%).

      - *Method 2 (Cumulative \$\Phi(z)\$ check):* \$\Phi(1.50) = 0.9332 \Rightarrow 1 - 0.9332 = \mathbf{0.0668}\$; \$\Phi(1) - \Phi(-1) = 0.8413 - 0.1587 = \mathbf{0.6826}\$; \$\Phi(-1.50) = 1 - 0.9332 = \mathbf{0.0668}\$ (exact match).

      - *Calculator keys:* 24 - 18 = ÷ 4 = (1.5); 0.5 - 0.4332 = (0.0668).

    <!-- -->

    - **Kind 2 — Reverse \$Z\$-score (finding a percentile cutoff):**

      - *Problem:* For the same branch (\$\mu = 18, \sigma = 4\$), find the day-cutoff above which only the slowest 5% of loans fall (given one-tailed 5% \$z = 1.645\$).

      - *Method 1 (Reverse formula):* \$x = \mu + z\sigma = 18 + (1.645 \times 4) = 18 + 6.58 = \mathbf{24.5800}\$ days.

      - *Method 2 (Back-substitution check):* \$z = (24.58 - 18) \div 4 = 6.58 \div 4 = \mathbf{1.6450}\$ (exact match).

      - *Calculator keys:* 1.645 × 4 + 18 = (24.58).

<!-- -->

1.  **How it is asked:**

    - Shape and properties of the normal curve (MCQ): Identifying bell shape, symmetry, and Mean = Median = Mode. *(Past exam: bank.csv Row 865, A6.8, June 2026, [<u>https://youtu.be/or6dMAD1MVk</u>](https://youtu.be/or6dMAD1MVk) \[1:42\]).*

    - Direct \$Z\$-score and probability lookup (No-option / 5-question Case Study): Standardizing \$x\$ to \$Z\$, finding \$P(X \< 85)\$ or % scoring between 50 and 65. *(Past exam: bank.csv Row 853, 855, 857, 860, A6.8, June 2025 & June 2026, [<u>https://www.oliveboard.in/blog/caiib-abm-exam-analysis/</u>](https://www.oliveboard.in/blog/caiib-abm-exam-analysis/), [<u>https://youtu.be/drZ1phO7FcY</u>](https://youtu.be/drZ1phO7FcY) \[18:29\]; also Row 797 under A6.2).*

    - Reverse \$Z\$-score for top/bottom percentile cutoff (Case Study): Finding the minimum daily wage to be in the top 500 workers of a normal distribution. *(Past exam: bank.csv Row 356, tagged A3.3, June 2026, [<u>https://youtu.be/OsYrT0rt-OI</u>](https://youtu.be/OsYrT0rt-OI) \[15:33\]).*

    - Normal approximation to Binomial or Poisson (No-option numerical): Using \$\mu = np, \sigma = \sqrt{npq}\$ or \$\mu = \lambda, \sigma = \sqrt{\lambda}\$ to find tail \$Z\$-probabilities. *(Past exam: bank.csv audit Rows 4–5 under A2.1; Row 861, A6.8, June 2025, [<u>https://youtu.be/f8mQRMOpzFo</u>](https://youtu.be/f8mQRMOpzFo) \[1:42\]).*

    - \$Z\$-value from mean and standard error (No-option): Computing \$Z = (\bar{x} - \mu) / \text{SE}\$ (bridges directly into A15!). *(Past exam: bank.csv Row 864, A6.8, Dec 2026, [<u>https://youtu.be/lwB7XwX8Wg0</u>](https://youtu.be/lwB7XwX8Wg0) \[12:16\]).*

2.  **Case:** **ATM Cash-Withdrawal Distribution Caselet:** Daily cash withdrawals at an urban ATM are normally distributed with \$\mu = \text{₹}12\text{ lakh}\$ and \$\sigma = \text{₹}2.5\text{ lakh}\$ (given \$A(1.20) = 0.3849\$, \$A(1.645) = 0.4500\$). Questions: (1) If the branch loads ₹15 lakh, what is the probability the ATM runs out of cash (\$Z = +1.20 \to 0.5 - 0.3849 = 11.51%\$)? (2) How much cash must the branch load so stockout risk stays at or below 5% (\$12 + 1.645 \times 2.5 = \text{₹}16.1125\text{ lakh}\$)?

3.  **Check before the script:** Fact row A6.8 \#1 comes from OpenStax (6-1-the-standard-normal-distribution, verified and opened by checker). No unopened sources remain for A12.

4.  **Homework:** If exam scores are normal with \$\mu = 60\$ and \$\sigma = 10\$, what \$Z\$-score corresponds to a score of 75, and what % of candidates fall between 50 and 70?

## Lesson A13 · Probability in banking: credit risk, VaR, options (A6.9, A6.10, A6.11 · 3 fact rows)

1.  **Goal:** After this lesson, the officer can compute Expected Credit Loss (\$\text{EL} = \text{PD} \times \text{LGD} \times \text{EAD}\$), calculate 1-day, multi-day, and mean-adjusted parametric Value at Risk (VaR), and apply European option payoffs and Put-Call Parity.

2.  **Opening:** Every probability tool from A09–A12 pays off at a real bank desk: Credit Risk multiplies default probability by loss severity to price a corporate loan, Treasury uses the one-tailed normal \$Z\$-score to cap overnight bond-desk VaR, and Forex/Derivatives checks put and call quotes for arbitrage.

3.  **Teaches, in order:**

    - **Warm-up (answers A12 homework):** \$z = (75 - 60) / 10 = \mathbf{+1.50}\$; scores 50 to 70 are \$\mu \pm 1\sigma\$, which covers **68.26%** (\$\approx 68%\$).

    - **Recalls from earlier:** Expected value (A10) and one-tailed normal \$Z\$-cutoffs (A12: 95% one-tailed \$z = 1.645\$ or \$1.65\$; 99% one-tailed \$z = 2.326 \approx 2.33\$).

    - **A6.9 Credit Risk (1 fact row):**

      1.  **Expected Loss (EL):** \$\text{EL} = \text{PD} \times \text{LGD} \times \text{EAD}\$, where \$\text{PD}\$ = Probability of Default, \$\text{LGD} = 1 - \text{Recovery Rate}\$ (Loss Given Default), and \$\text{EAD}\$ = Exposure at Default. EL is covered by loan pricing and provisions; Unexpected Loss (UL) is absorbed by regulatory capital.

    - **A6.10 Value at Risk (1 fact row):**

      1.  **Parametric (Variance–Covariance) VaR:** Maximum expected loss over holding period \$t\$ at a chosen confidence level under normal returns:

          - Zero-mean (daily/trading desk): \$\text{VaR} = \text{Position} \times z \times \sigma \times \sqrt{t}\$ (square-root-of-time rule: \$\text{VaR}*{t\text{-day}} = \text{VaR}*{1\text{-day}} \times \sqrt{t}\$).

          - Mean-adjusted (longer horizon, e.g., 1-month/1-year): \$\text{VaR} = \text{Position} \times (z \cdot \sigma - \mu)\$.

          - **One-tailed \$z\$ values (AB_status.md rule):** For 95% VaR, both **1.645** and **1.65** are used in exams—always follow the \$z\$ value stated in the question (default to 1.645 if unstated, and check 1.65 against options); for 99% VaR, \$z = \mathbf{2.326}\$ (often **2.33**).

    <!-- -->

    - **A6.11 Option Valuation (1 fact row):**

      1.  **Payoffs at expiry & Put-Call Parity:** European Call payoff \$= \max(S_T - K, 0)\$; European Put payoff \$= \max(K - S_T, 0)\$. **Put-Call Parity (European options):** \$C + K e^{-rT} = P + S e^{-qT}\$ (or \$C + K e^{-rT} = P + S\$ with no dividend yield \$q = 0\$). **Black–Scholes 5 inputs:** Spot price (\$S\$), Strike (\$K\$), Risk-free rate (\$r\$), Volatility (\$\sigma\$), Time to maturity (\$T - t\$). (Also note conceptually: Option Price = Intrinsic Value + Time Value; higher volatility raises both call and put values.)

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "In \$\text{EL} = \text{PD} \times \text{LGD} \times \text{EAD}\$, plug in the Recovery Rate directly for LGD." → *One-line test:* Recovery is what you *save*; Loss Given Default is what you *lose*: \$\text{LGD} = 1 - \text{Recovery Rate}\$ (65% recovery \$\Rightarrow \text{LGD} = 35%\$).

    - *Wrong belief:* "Use \$z = 1.96\$ for 95% VaR and \$z = 2.58\$ for 99% VaR." → *One-line test:* VaR cares only about the **downside loss tail** (one-tailed!), so 95% uses **\$1.645\$ (or \$1.65\$)** and 99% uses **\$2.326 / 2.33\$**—never two-tailed \$1.96 / 2.58\$!

    - *Wrong belief:* "To turn 1-day VaR into 10-day VaR, multiply by 10." → *One-line test:* Multiply by **\$\sqrt{10} \approx 3.1623\$**, never by 10 (volatility scales with \$\sqrt{t}\$, not \$t\$).

    - *Wrong belief:* "Put-Call Parity \$C + K e^{-rT} = P + S\$ holds as an exact equality for American options." → *One-line test:* Early exercise breaks the equality—Put-Call Parity holds strictly for **European** options with the same strike and expiry.

2.  **Picture:** A 3-panel banking desk dashboard: Panel 1 **Credit Desk** (EAD × PD × (1 − Recovery) = EL), Panel 2 **Treasury VaR Curve** (bell curve with *only* the left 5% loss tail shaded at \$z = 1.645\$ and a × √t time-scaling badge), Panel 3 **Options Payoff Hockey-Sticks** (Call vs Put + Put-Call Parity balance scale).

3.  **Sums:**

    - **Kind 1 — Credit Risk Expected Loss (EL):**

      - *Problem:* A corporate term loan has \$\text{EAD} = \text{₹}40\text{ crore}\$, \$\text{PD} = 2.5%\$, and expected Recovery Rate \$= 65%\$. Calculate Expected Loss.

      - *Method 1 (Direct product):* \$\text{LGD} = 100% - 65% = 35% = 0.35\$. \$\text{EL} = 40 \times 0.025 \times 0.35 = \mathbf{₹0.3500\text{ crore}}\$ (**₹35.00 lakh**).

      - *Method 2 (EL % rate first):* \$\text{EL rate} = 2.5% \times 35% = 0.875% = 0.00875\$. \$\text{EL} = 40 \times 0.00875 = \mathbf{₹0.3500\text{ crore}}\$ (**₹35.00 lakh**, exact match).

      - *Calculator keys:* 40 × 0.025 × 0.35 = (0.35).

    <!-- -->

    - **Kind 2 — Parametric VaR (1-day, 10-day, and mean-adjusted 1-month):**

      - *Problem (a):* A treasury bond portfolio is worth ₹50 crore with daily return volatility \$\sigma = 1.2%\$. Find 1-day and 10-day VaR at 95% (\$z = 1.645\$) and 99% (\$z = 2.33\$).

        - *Method 1 (1-day then \$\times \sqrt{10}\$):*

          - 95% 1-day VaR \$= 50 \times 1.645 \times 0.012 = \mathbf{₹0.9870\text{ crore}}\$ (₹98.70 lakh). 10-day \$= 0.9870 \times \sqrt{10} = 0.9870 \times 3.162278 = \mathbf{₹3.1212\text{ crore}}\$ (₹312.12 lakh).

          - 99% 1-day VaR \$= 50 \times 2.33 \times 0.012 = \mathbf{₹1.3980\text{ crore}}\$ (₹139.80 lakh). 10-day \$= 1.3980 \times 3.162278 = \mathbf{₹4.4209\text{ crore}}\$ (₹442.09 lakh).

        - *Method 2 (10-day volatility first):* \$\sigma\_{10} = 0.012 \times \sqrt{10} = 0.0379473\$. 95% 10-day VaR \$= 50 \times 1.645 \times 0.0379473 = \mathbf{₹3.1212\text{ crore}}\$; 99% \$= 50 \times 2.33 \times 0.0379473 = \mathbf{₹4.4209\text{ crore}}\$ (exact match).

      - *Problem (b) — Mean-adjusted 1-month VaR (AB_status.md 1.645 vs 1.65 check):* Portfolio \$= \text{₹}50,000\$, 1-month mean return \$\mu = 8%\$, \$\sigma = 15%\$. Find 95% 1-month VaR.

        - At \$z = 1.645\$: \$50,000 \times (1.645 \times 0.15 - 0.08) = 50,000 \times (0.24675 - 0.08) = 50,000 \times 0.16675 = \mathbf{₹8,337.50}\$.

        - At \$z = 1.65\$: \$50,000 \times (1.65 \times 0.15 - 0.08) = 50,000 \times (0.2475 - 0.08) = 50,000 \times 0.1675 = \mathbf{₹8,375.00}\$.

        - *Check:* \$50,000 \times 0.15 \times 1.645 - 50,000 \times 0.08 = 12,337.50 - 4,000 = \mathbf{₹8,337.50}\$ (exact match).

      - *Calculator keys:* 10 √ × 0.012 × 1.645 × 50 = (3.121168).

    - **Kind 3 — European Put-Call Parity:**

      - *Problem:* A non-dividend stock trades at \$S = ₹520\$. A European call with strike \$K = ₹500\$ costs \$C = ₹42\$, and the discount factor \$e^{-rT} = 0.96\$ is given. Find the fair European put price \$P\$.

      - *Method 1 (Solve for \$P\$):* \$\text{PV}(K) = 500 \times 0.96 = ₹480\$. \$P = C + K e^{-rT} - S = 42 + 480 - 520 = \mathbf{₹2.00}\$.

      - *Method 2 (Parity balance check):* Left side \$C + \text{PV}(K) = 42 + 480 = ₹522.00\$; Right side \$P + S = 2 + 520 = ₹522.00\$ (exact match).

      - *Calculator keys:* 500 × 0.96 + 42 - 520 = (2).

<!-- -->

1.  **How it is asked:**

    - Expected Loss formula and numericals (MCQ / No-option): Identifying \$\text{EL} = \text{PD} \times \text{LGD} \times \text{EAD}\$, EAD meaning, and computing EL for ₹50 lakh loan at PD 0.01. *(Past exam: bank.csv Rows 870, 872, 873, 876, A6.9, Dec 2026, [<u>https://youtu.be/eXr9jkt8SHI</u>](https://youtu.be/eXr9jkt8SHI) \[3:19\], [<u>https://youtu.be/gZ1nnNbKv0Y</u>](https://youtu.be/gZ1nnNbKv0Y) \[28:58\], [<u>https://youtu.be/jjLEoPx-FOM</u>](https://youtu.be/jjLEoPx-FOM) \[54:08\]).*

    - Mean-adjusted 1-month VaR (MCQ / No-option): Portfolio ₹30,000, \$\mu = 10%\$, \$\sigma = 12%\$, 95% VaR (₹2,922 at \$z = 1.645\$ or ₹2,940 at \$z = 1.65\$—per AB_status.md, follow the \$z\$ given). *(Past exam: bank.csv Row 880, A6.10, Dec 2025, [<u>https://youtu.be/8ivyU4vR5WI</u>](https://youtu.be/8ivyU4vR5WI) \[60:28\]).*

    - Standard parametric VaR numerical (No-option): Computing 1-day or \$t\$-day VaR using \$z \cdot \sigma \cdot \sqrt{t}\$. *(Past exam: bank.csv Rows 878, 879, 881, 882, A6.10, Dec 2025 & Dec 2026, [<u>https://youtu.be/wNjdTM4vI1g</u>](https://youtu.be/wNjdTM4vI1g) \[30:13\], [<u>https://youtu.be/jjLEoPx-FOM</u>](https://youtu.be/jjLEoPx-FOM) \[8:27\]).*

    - Option Valuation (A6.11 — Tier D, 0 bank questions so far): Still taught per syllabus rule—focus on payoffs, Black–Scholes 5 inputs, and European Put-Call Parity.

2.  **Case:** **Integrated Treasury & Credit Risk Desk Caselet:** A bank holds (a) a ₹25 crore corporate loan with PD = 2% and collateral recovery = 60%, and (b) a ₹20 crore G-Sec bond position with daily volatility 0.8%. Questions: (1) Compute Expected Loss on the loan (\$25 \times 0.02 \times 0.40 = ₹0.20\text{ crore} = ₹20\text{ lakh}\$). (2) Compute 1-day and 9-day 99% VaR (\$z = 2.33\$) on the bond position (\$20 \times 2.33 \times 0.008 = ₹0.3728\text{ cr}\$; 9-day \$= 0.3728 \times \sqrt{9} = ₹1.1184\text{ cr}\$). (3) Why does 9-day VaR triple rather than multiply by 9?

3.  **Check before the script:** All 3 fact rows (Iowa State, MIT OCW, Columbia PDF) were opened and verified by checker. Per gemini_ABM_FACTS_AB_r1.md §4 ("No Source Yet"), verify one primary source for binomial option pricing tree and intrinsic vs time value wording if included in A6.11.

4.  **Homework:** If a portfolio's 1-day 95% VaR is ₹40 lakh, what is its 4-day 95% VaR (assuming independent daily returns with zero mean)?

## Lesson A14 · Sampling methods and sampling distributions (A2.1, A2.2 · 5 fact rows)

1.  **Goal:** After this lesson, the officer can distinguish all four probability sampling designs (Simple Random, Systematic, Stratified, Cluster) from non-probability sampling, calculate systematic intervals and proportionate strata allocations, and compute the Standard Error of the sample mean.

2.  **Opening:** Head Office Audit asks your zone to inspect 100 loan files out of 2,000 active accounts across Retail, MSME, and Agriculture. Picking the first 100 files in the cabinet is fast—and biased. Choosing between Simple Random, Systematic, Stratified, and Cluster sampling decides whether your audit estimate holds up, and Standard Error tells you how much that sample average can wobble.

3.  **Teaches, in order:**

    - **Warm-up (answers A13 homework):** \$\text{VaR}*{4\text{-day}} = \text{VaR}*{1\text{-day}} \times \sqrt{4} = 40 \times 2 = \mathbf{₹80\text{ lakh}}\$.

    - **Recalls from earlier:** Population parameter (\$\mu, \sigma, N\$) vs sample statistic (\$\bar{x}, s, n\$) (A01), and Standard Deviation (A07).

    - **A2.1 Random Sampling (4 fact rows):**

      1.  **Simple Random Sampling (SRS):** Every unit (and every possible sample of size \$n\$) has an equal selection probability \$1 / {}^NC_n\$ (using random number tables or lottery; with or without replacement).

      2.  **Systematic Sampling:** Compute sampling interval \$k = N / n\$, pick one random start in \$1 \dots k\$, then select every \$k\$-th item. Fast on ordered lists, but biased if the list has a periodic cycle matching \$k\$.

      3.  **Stratified Random Sampling:** Split a **heterogeneous** population into **homogeneous** non-overlapping **strata** (e.g., Retail, MSME, Agri), then draw a random sample from **every** stratum. Proportionate allocation: \$n_i = n \times (N_i / N)\$.

      4.  **Cluster Sampling:** Split a geographically dispersed population into **heterogeneous** groups (**clusters**, e.g., branches or districts), randomly select **some** clusters, and survey all (or a sub-sample) inside only the chosen clusters. Also note non-probability contrast (convenience, judgment, quota, snowball) for MCQ traps.

    - **A2.2 Sampling Distributions (1 fact row):**

      1.  **Sampling distribution of \$\bar{x}\$:** The probability distribution of sample means \$\bar{x}\$ across all possible samples of size \$n\$. Its mean is \$E(\bar{x}) = \mu\$.

      2.  **Standard Error (SE):** The standard deviation of the sampling distribution of a statistic. For an infinite population (or sampling with replacement): \$\text{SE}(\bar{x}) = \sigma\_{\bar{x}} = \frac{\sigma}{\sqrt{n}}\$ (estimated by \$\frac{s}{\sqrt{n}}\$ when \$\sigma\$ is unknown). Notice: to cut SE in **half**, you must **quadruple (\$4\times\$)** sample size \$n\$!

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "Stratified sampling and Cluster sampling are the same because both divide the population into groups." → *One-line test:* **Strata** are homogeneous inside and you sample from **every** stratum; **Clusters** are heterogeneous inside and you randomly pick **some** clusters (bank.csv Row 115 & Row 17!).

    - *Wrong belief:* "Standard Error is the same as Standard Deviation." → *One-line test:* \$\sigma\$ measures spread of **individual** values; \$\text{SE} = \sigma / \sqrt{n}\$ measures spread of **sample means** \$\bar{x}\$ and shrinks as \$n\$ grows.

    - *Wrong belief:* "Doubling sample size \$n\$ cuts Standard Error in half." → *One-line test:* Because of \$\sqrt{n}\$ in the denominator, doubling \$n\$ divides SE by \$\sqrt{2} \approx 1.414\$; you need **\$4n\$** to halve SE.

    - *Wrong belief:* "Picking every 10th customer starting from customer \#1 is purely random." → *One-line test:* Systematic sampling requires a **random starting point** between \$1\$ and \$k\$ first, then every \$k\$-th item.

2.  **Picture:** A 2×2 grid of the four random sampling designs drawn on a 12-dot branch map (SRS = scattered random dots; Systematic = evenly spaced every \$k\$-th dot; Stratified = 3 colour-coded bands with dots picked from *every* band; Cluster = 4 district boxes with 1 whole box circled), pointing down to a narrow bell curve of \$\bar{x}\$ inside a wide population curve showing \$\sigma\_{\bar{x}} = \sigma / \sqrt{n}\$.

3.  **Sums:**

    - **Kind 1 — Systematic interval \$k\$ & Proportionate Stratified Allocation:**

      - *Problem:* A zone has \$N = 2,000\$ loan accounts: 1,100 Retail, 600 MSME, and 300 Agriculture. A sample of \$n = 100\$ is planned. Find (a) the systematic sampling interval \$k\$, and (b) the proportionate stratified sample count for each stratum.

      - *Method 1 (Stratum share \$n \times N_i / N\$):* (a) \$k = 2,000 \div 100 = \mathbf{20}\$. (b) Retail \$= 100 \times (1,100 \div 2,000) = \mathbf{55}\$; MSME \$= 100 \times (600 \div 2,000) = \mathbf{30}\$; Agri \$= 100 \times (300 \div 2,000) = \mathbf{15}\$. Check: \$55 + 30 + 15 = 100\$.

      - *Method 2 (Sampling fraction \$f = n / N\$):* \$f = 100 \div 2,000 = 0.05\$ (5%). Retail \$= 1,100 \times 0.05 = \mathbf{55}\$; MSME \$= 600 \times 0.05 = \mathbf{30}\$; Agri \$= 300 \times 0.05 = \mathbf{15}\$ (exact match).

      - *Calculator keys:* 100 ÷ 2000 = (0.05); 1100 × 0.05 = (55).

    <!-- -->

    - **Kind 2 — Standard Error of Sample Mean (infinite population):**

      - *Problem:* Population SD of daily branch deposits is \$\sigma = ₹36\text{ lakh}\$, and a random sample of \$n = 81\$ days is drawn. Find \$\text{SE}(\bar{x})\$.

      - *Method 1 (Direct formula):* \$\sqrt{81} = 9\$; \$\text{SE} = 36 \div 9 = \mathbf{₹4.0000\text{ lakh}}\$.

      - *Method 2 (Via variance of \$\bar{x}\$):* \$\text{Var}(\bar{x}) = \sigma^2 \div n = (36 \times 36) \div 81 = 1,296 \div 81 = 16\$; \$\text{SE} = \sqrt{16} = \mathbf{₹4.0000\text{ lakh}}\$ (exact match).

      - *Calculator keys:* 81 √ (9); 36 ÷ 9 = (4).

<!-- -->

1.  **How it is asked:**

    - Identifying sampling methods by definition (MCQ): Equal probability for every sample (SRS), every \$k\$-th item (Systematic), heterogeneous population split into homogeneous groups (Stratified), randomly selecting whole groups (Cluster). *(Past exam: bank.csv Rows 115, 118, 119, 120, A2.1, June 2023–Dec 2024, [<u>https://youtu.be/sH8UrjVZPJc</u>](https://youtu.be/sH8UrjVZPJc) \[1:35\], [<u>https://ambitiousbaba.com/caiib-abm-memory-based-paper-7-july-2024/</u>](https://ambitiousbaba.com/caiib-abm-memory-based-paper-7-july-2024/); also Rows 15 & 17 under A1.2).*

    - Calculating systematic sampling interval \$k = N / n\$ (No-option): \$N = 200, n = 50 \Rightarrow k = 4\$. *(Past exam: bank.csv Row 16, tagged A1.2, June 2019, [<u>https://youtu.be/Vl_EauIHNjs</u>](https://youtu.be/Vl_EauIHNjs) \[118:51\]).*

    - Standard error for an infinite population (No-option / Case Study): Direct calculation of \$\sigma / \sqrt{n}\$ and formula identification across 5+ cycles. *(Past exam: bank.csv Rows 155, 156, 157, 160, A2.2, Dec 2022–Dec 2026, [<u>https://youtu.be/aUCiY7ZFx4g</u>](https://youtu.be/aUCiY7ZFx4g) \[3:14\], [<u>https://www.adda247.com/exams/jaiib-caiib/caiib-exam-analysis-2026-6-december/</u>](https://www.adda247.com/exams/jaiib-caiib/caiib-exam-analysis-2026-6-december/)).*

    - Sampling techniques case study (Case Study): Matching branch audit scenarios to SRS, Systematic, Stratified, or Cluster sampling. *(Past exam: bank.csv Row 116, A2.1, June 2025, [<u>https://youtu.be/k7ErfnYm4KU</u>](https://youtu.be/k7ErfnYm4KU) \[13:44\]).*

2.  **Case:** **Zonal Loan-Audit Sampling Design Caselet:** A zone has 4,000 borrowers across 40 branches: 2,400 Salaried, 1,200 Self-Employed, and 400 Corporate (\$\sigma = ₹24\text{ lakh}\$). Audit wants \$n = 144\$ files. Questions: (1) If Audit uses proportionate stratified sampling, how many files come from each segment (86.4→86, 43.2→43, 14.4→14; or with \$n = 100\$: 60, 30, 10)? (2) If Audit instead picks 6 branches at random and audits all files inside them, what method is that (Cluster)? (3) At \$n = 144\$, what is \$\text{SE}(\bar{x})\$ assuming an infinite population (\$24 / \sqrt{144} = ₹2.00\text{ lakh}\$)?

3.  **Check before the script:** All 5 fact rows in A2.1–A2.2 come from OpenStax (verified and opened by checker). No unopened sources remain for A14.

4.  **Homework:** If a sample of \$n = 25\$ gives a Standard Error of ₹6 lakh, what sample size \$n\$ is needed to reduce the Standard Error to ₹2 lakh?

## Lesson A15 · Standard error, central limit theorem, finite population (A2.3, A2.4, A2.5, A2.6 · 4 fact rows)

1.  **Goal:** After this lesson, the officer can decide when \$\bar{x}\$ is normal for normal vs non-normal populations, apply the Central Limit Theorem (\$n \ge 30\$) to compute sample-mean probabilities, and apply the Finite Population Multiplier (FPC) whenever sampling without replacement exceeds 5% of \$N\$.

2.  **Opening:** Individual SME loan balances in your branch are heavily right-skewed—a few huge accounts pull the tail way out. Yet if you audit a random sample of 36 accounts, the Central Limit Theorem lets you still use the normal \$Z\$-table for the *sample average*—and if 200 accounts are sampled from a finite pool of 1,201 accounts, the Finite Population Multiplier shrinks your Standard Error.

3.  **Teaches, in order:**

    - **Warm-up (answers A14 homework):** Cutting SE from ₹6 lakh to ₹2 lakh divides SE by 3, so \$n\$ must multiply by \$3^2 = 9\$: \$n = 25 \times 9 = \mathbf{225}\$ (check: \$\sigma = 6 \times \sqrt{25} = 30\$; \$30 / \sqrt{225} = 30 / 15 = 2\$).

    - **Recalls from earlier:** Normal distribution and \$Z\$-table (A12), and Standard Error \$\sigma / \sqrt{n}\$ (A14).

    - **A2.3 Sampling from Normal Populations (1 fact row):**

      1.  If the underlying population is already **normal** \$N(\mu, \sigma)\$, then the sampling distribution of \$\bar{x}\$ is **exact normal** \$\bar{x} \sim N(\mu, \sigma / \sqrt{n})\$ for **any** sample size \$n\$—even small samples (\$n \< 30\$, such as \$n = 5\$ or \$n = 16\$).

    - **A2.4 Sampling from Non- Normal Populations (1 fact row):**

      1.  If the parent population is **non-normal** (skewed or unknown shape), \$\bar{x}\$ is approximately normal \$N(\mu, \sigma / \sqrt{n})\$ only when \$n\$ is **large** (\$n \ge 30\$; if heavily skewed, \$n \ge 50\$ is safer). For small \$n \< 30\$ from a skewed population, normal \$Z\$-approximation does not hold.

    <!-- -->

    - **A2.5 Central Limit Theorem (1 fact row):**

      1.  **Central Limit Theorem (CLT):** Regardless of the shape of the population distribution (with finite mean \$\mu\$ and finite variance \$\sigma^2\$), as sample size \$n\$ grows large (\$n \ge 30\$), the sampling distribution of the sample mean \$\bar{x}\$ approaches a normal distribution with mean \$\mu\$ and standard error \$\sigma / \sqrt{n}\$: \$Z = \frac{\bar{x} - \mu}{\sigma / \sqrt{n}} \approx N(0, 1)\$.

    <!-- -->

    - **A2.6 Finite Population Multiplier (1 fact row):**

      1.  **Finite Population Correction / Multiplier (FPC):** \$\text{FPC} = \sqrt{\frac{N - n}{N - 1}}\$, so \$\sigma\_{\bar{x}} = \frac{\sigma}{\sqrt{n}} \cdot \sqrt{\frac{N - n}{N - 1}}\$.

      2.  **When to apply:** Only when sampling **without replacement** from a **finite** population and the sampling fraction exceeds 5% (\$n / N \> 0.05\$). Note FPC is always \$\le 1\$, so it always **reduces** Standard Error (at \$n = N\$, \$\text{FPC} = 0\$ because a full census has zero sampling error!).

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "You always need \$n \ge 30\$ to use the normal distribution for \$\bar{x}\$." → *One-line test:* Check the parent population! If the population is **already normal** (A2.3), \$\bar{x}\$ is normal for *any* \$n\$; \$n \ge 30\$ is needed for **non-normal** populations (A2.4/A2.5).

    - *Wrong belief:* "The Central Limit Theorem says the raw data values \$x\$ become normal when \$n \ge 30\$." → *One-line test:* Individual loan sizes stay skewed forever; CLT makes the distribution of **sample means \$\bar{x}\$** normal!

    - *Wrong belief:* "FPC is \$(N - n) / (N - 1)\$ without a square root." → *One-line test:* \$(N - n)/(N - 1)\$ adjusts *variance*; Standard Error is a standard deviation, so you MUST take the **square root** \$\sqrt{(N - n)/(N - 1)}\$ (bank.csv Row 204!).

    - *Wrong belief:* "Use FPC even when sampling with replacement, or when \$n = 20\$ out of \$N = 10,000\$." → *One-line test:* With replacement makes the population effectively infinite (no FPC); and \$20 / 10,000 = 0.2% \le 5%\$ means \$\text{FPC} \approx 0.999\$, so skip it.

2.  **Picture:** A 2-step flowchart: top splits into **"Population Normal? → Any \$n\$"** vs **"Population Non-Normal? → Need \$n \ge 30\$ (CLT)"**; bottom splits into **"Finite & \$n/N \> 5%\$ without replacement? → Multiply SE by \$\sqrt{(N-n)/(N-1)}\$"** vs **"Else → Use \$\sigma/\sqrt{n}\$"**.

3.  **Sums:**

    - **Kind 1 — Finite Population Multiplier (FPC) & Adjusted SE:**

      - *Problem:* A bank's SME book has \$N = 1,201\$ accounts with \$\sigma = ₹30\text{ lakh}\$. An auditor samples \$n = 200\$ accounts without replacement. Check the 5% rule, compute FPC, and find the finite-population Standard Error.

      - *5% check:* \$n / N = 200 \div 1,201 = 16.65% \> 5% \Rightarrow\$ apply FPC.

      - *Method 1 (Compute \$\text{SE}\_{\text{inf}}\$ and FPC separately):*

        - \$\text{SE}\_{\text{inf}} = 30 \div \sqrt{200} = 30 \div 14.142136 = 2.121320\$.

        - \$\text{FPC} = \sqrt{(1,201 - 200) \div (1,201 - 1)} = \sqrt{1,001 \div 1,200} = \sqrt{0.834167} = \mathbf{0.9133}\$.

        - \$\text{SE}\_{\text{finite}} = 2.121320 \times 0.913327 = \mathbf{₹1.9375\text{ lakh}}\$.

      - *Method 2 (Combined variance under one square root):* \$\text{Var}(\bar{x}) = (30^2 \div 200) \times (1,001 \div 1,200) = 4.5 \times 0.834167 = 3.753750\$; \$\text{SE}\_{\text{finite}} = \sqrt{3.753750} = \mathbf{₹1.9375\text{ lakh}}\$ (exact match).

      - *Calculator keys:* 1001 ÷ 1200 = √ (0.913327); × 30 ÷ 200 √ = (1.937460).

    <!-- -->

    - **Kind 2 — CLT probability for sample mean \$\bar{x}\$:**

      - *Problem:* Skewed MSME account balances have \$\mu = ₹48\text{ lakh}\$ and \$\sigma = ₹12\text{ lakh}\$. A random sample of \$n = 36\$ accounts is drawn (infinite/with replacement). Find \$P(\bar{x} \> ₹51\text{ lakh})\$ (given center-to-\$Z\$ area \$A(1.50) = 0.4332\$).

      - *Method 1 (CLT \$Z\$-score):* \$n = 36 \ge 30 \Rightarrow\$ CLT applies. \$\text{SE} = 12 \div \sqrt{36} = 12 \div 6 = 2.00\$. \$Z = (51 - 48) \div 2.00 = +1.50\$. \$P(\bar{x} \> 51) = 0.5000 - 0.4332 = \mathbf{0.0668}\$ (6.68%).

      - *Method 2 (Cumulative \$\Phi(Z)\$ check):* \$\Phi(1.50) = 0.9332 \Rightarrow 1 - 0.9332 = \mathbf{0.0668}\$ (exact match).

      - *Calculator keys:* 36 √ (6); 12 ÷ 6 = (2); 51 - 48 = ÷ 2 = (1.5); 0.5 - 0.4332 = (0.0668).

<!-- -->

1.  **How it is asked:**

    - Computing the Finite Population Multiplier alone (No-option / MCQ): \$N = 6,250, n = 900 \Rightarrow \sqrt{(6250 - 900)/(6250 - 1)} = \mathbf{0.9252}\$. *(Past exam: bank.csv Row 229, A2.6, [<u>https://youtu.be/Jx5TlHvhpBo</u>](https://youtu.be/Jx5TlHvhpBo) \[35:27\]).*

    - Finite Population Multiplier formula & case study (MCQ / Case Study): Identifying \$\sqrt{(N-n)/(N-1)}\$ and applying it to SE across 9 cycles. *(Past exam: bank.csv Row 228, A2.6, Dec 2023, June 2024, Dec 2025, [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2023-26-november/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2023-26-november/); Row 204 under A2.4, June 2024, [<u>https://youtu.be/4M9wDXIMaRU</u>](https://youtu.be/4M9wDXIMaRU) \[4:31\]; Row 887 under A7.1, June 2024 & Dec 2026, [<u>https://youtu.be/NDrEdIzkHwc</u>](https://youtu.be/NDrEdIzkHwc) \[24:28\]).*

    - Central Limit Theorem threshold trap (MCQ): Spotting the false statement claiming CLT starts only at \$n \ge 50\$ instead of \$n \ge 30\$. *(Past exam: bank.csv Row 201, A2.3, June 2024, [<u>https://youtu.be/XGrWKbkzEAg</u>](https://youtu.be/XGrWKbkzEAg) \[10:55\]; Row 217, A2.5, June 2023–June 2025, [<u>https://youtu.be/k7ErfnYm4KU</u>](https://youtu.be/k7ErfnYm4KU) \[11:40\]).*

    - Standard error of a sample mean vs proportion (MCQ): Distinguishing \$\sigma / \sqrt{n}\$ from \$\sqrt{pq/n}\$ and using \$\bar{x}\$ probability with \$n = 25\$ vs \$n = 40\$. *(Past exam: bank.csv Rows 197, 198, 205, 206, A2.3–A2.4, Dec 2025–Dec 2026, [<u>https://youtu.be/2zIDbWYa6sE</u>](https://youtu.be/2zIDbWYa6sE) \[13:50\], [<u>https://youtu.be/7suWgKQ2LH4</u>](https://youtu.be/7suWgKQ2LH4) \[14:00\]; Row 868 under A6.8, Dec 2022).*

2.  **Case:** **Branch Locker-Size Audit Caselet:** A bank branch has \$N = 500\$ active safe-deposit customers whose average annual visit count is \$\mu = 10\$ with \$\sigma = 3\$ (right-skewed). Audit samples \$n = 100\$ customers without replacement. Questions: (1) Why can you use the normal curve for \$\bar{x}\$ despite skewed visits (\$n = 100 \ge 30\$, CLT)? (2) Does FPC apply (\$100/500 = 20% \> 5% \Rightarrow\$ yes)? (3) Compute \$\text{SE}*{\text{inf}}\$ (\$0.3000\$), FPC (\$\sqrt{400/499} = 0.8953\$), and \$\text{SE}*{\text{finite}}\$ (\$0.2686\$).

3.  **Check before the script:** All 4 fact rows in A2.3–A2.6 come from University of Richmond (L6.pdf) and Penn State (stat506/Lesson01.html), verified and opened by checker. No unopened sources remain for A15.

4.  **Homework:** If you sample \$n = 50\$ accounts without replacement from a branch of \$N = 2,000\$ accounts, what is \$n/N\$ in %, and do you need the Finite Population Multiplier?

## Lesson A16 · Estimators and point estimates (A7.1, A7.2, A7.3 · 3 fact rows)

1.  **Goal:** After this lesson, the officer can distinguish an estimator (formula) from an estimate (number), evaluate the four properties of a good estimator (Unbiasedness, Consistency, Efficiency, Sufficiency), and compute unbiased point estimates for population mean, variance, SD, and proportion.

2.  **Opening:** You inspect 6 randomly picked vehicle loans at your branch and get an average ticket size of ₹29 lakh and sample variance 42.80. Why is the *formula* \$\bar{x} = \sum x / n\$ called an estimator, ₹29 lakh called a point estimate, and why did we divide variance by 5 (\$n - 1\$) instead of 6 (\$n\$)?

3.  **Teaches, in order:**

    - **Warm-up (answers A15 homework):** \$n / N = 50 / 2,000 = 0.025 = \mathbf{2.5%} \le 5%\$, so the Finite Population Multiplier is **not** needed (\$\sqrt{1950/1999} = 0.9877 \approx 1\$).

    - **Recalls from earlier:** Parameter vs statistic (A01), Bessel's correction \$n - 1\$ for sample variance (A07), and sampling distribution of \$\bar{x}\$ (A14).

    - **A7.1 Estimates (1 fact row):**

      1.  **Point Estimate vs Interval Estimate:** A **point estimate** gives a single best-guess number (e.g., \$\bar{x} = ₹29\text{ lakh}\$) for an unknown population parameter (\$\mu\$), with no built-in measure of precision. An **interval estimate** gives a range (point estimate − margin of error, point estimate + margin of error) with a stated confidence level (taught in full in A17).

    - **A7.2 Estimator and Estimates (1 fact row):**

      1.  **Estimator vs Estimate:** An **estimator** is the *rule or formula* (random variable, e.g., \$\bar{X} = \frac{1}{n}\sum X_i\$); an **estimate** is the *specific numerical value* computed from one observed sample (e.g., 29).

      2.  **Four Properties of a Good Estimator (heavily tested in CAIIB):**

          - **Unbiasedness:** Expected value of the estimator equals the true parameter: \$E(\hat{\theta}) = \theta\$ (e.g., \$E(\bar{x}) = \mu\$ and \$E(s^2) = \sigma^2\$ when dividing by \$n - 1\$).

          - **Consistency:** As sample size \$n \to \infty\$, the estimator converges in probability to the true parameter \$\theta\$ (variance shrinks toward 0, e.g., \$\text{Var}(\bar{x}) = \sigma^2 / n \to 0\$).

          - **Efficiency:** Among unbiased estimators, the one with the **smallest variance** (relative efficiency; hits the Cramér–Rao Lower Bound). Example: for a normal population, sample mean \$\bar{x}\$ is more efficient than sample median.

          - **Sufficiency:** Uses **all** relevant information contained in the sample about \$\theta\$ (no other statistic adds extra information about \$\theta\$; e.g., \$\bar{x}\$ is sufficient for \$\mu\$ in a normal population, whereas the range is not).

    <!-- -->

    - **A7.3 Point Estimates (1 fact row):**

      1.  **Standard Point Estimates:**

          - Population mean \$\mu \leftarrow\$ sample mean \$\bar{x} = \frac{\sum x}{n}\$.

          - Population proportion \$p \leftarrow\$ sample proportion \$\hat{p} = \frac{x}{n}\$.

          - Population variance \$\sigma^2 \leftarrow\$ unbiased sample variance \$s^2 = \frac{\sum(x - \bar{x})^2}{n - 1}\$ (and sample SD \$s = \sqrt{s^2}\$).

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "Estimator and estimate mean the same thing." → *One-line test:* **Estimator** = the *machine/formula* (\$\bar{X}\$); **Estimate** = the *number* that comes out (29).

    - *Wrong belief:* "If an estimator is unbiased, it is automatically efficient." → *One-line test:* Both sample mean and sample median are unbiased for a normal \$\mu\$, yet the sample mean has **smaller variance**—so only the mean is more *efficient*!

    - *Wrong belief:* "Sample variance \$\frac{1}{n}\sum(x - \bar{x})^2\$ is an unbiased estimator of \$\sigma^2\$." → *One-line test:* Dividing by \$n\$ systematically **underestimates** \$\sigma^2\$; you must divide by **\$n - 1\$** for unbiasedness (Bessel's correction).

    - *Wrong belief:* "Consistency and unbiasedness are the same property." → *One-line test:* **Unbiasedness** checks \$E(\hat{\theta}) = \theta\$ at a *fixed* \$n\$; **Consistency** checks whether \$\hat{\theta}\$ closes in on \$\theta\$ as **\$n \to \infty\$** (an estimator like \$\frac{1}{n}\sum(x-\bar{x})^2\$ is slightly biased for finite \$n\$, yet consistent as \$n \to \infty\$).

2.  **Picture:** A 4-target archery board labeled **Unbiased** (arrows centered on bullseye), **Efficient** (tightest cluster around bullseye), **Consistent** (cluster shrinks onto bullseye as \$n\$ increases), and **Sufficient** (uses every arrow in the quiver, leaving none wasted), with a callout box separating **Estimator (Formula)** from **Estimate (Number)**.

3.  **Sums:**

    - **Kind 1 — Point estimates of \$\mu\$, \$\sigma^2\$, \$\sigma\$, and \$p\$:**

      - *Problem:* A branch audits 6 randomly selected auto loans (₹ lakh): 20, 24, 28, 30, 34, 38. In a separate compliance check of 150 KYC files, 18 had minor address mismatches. Compute unbiased point estimates of population mean \$\mu\$, population variance \$\sigma^2\$, population SD \$\sigma\$, and mismatch proportion \$p\$.

      - *Method 1 (Deviations from \$\bar{x}\$):*

        - \$\sum x = 20 + 24 + 28 + 30 + 34 + 38 = 174 \Rightarrow \bar{x} = 174 \div 6 = \mathbf{₹29.0000\text{ lakh}}\$.

        - Deviations \$(x - 29) = -9, -5, -1, +1, +5, +9\$. Squares \$= 81, 25, 1, 1, 25, 81 \Rightarrow \text{SS} = 214\$.

        - Unbiased \$s^2 = 214 \div (6 - 1) = 214 \div 5 = \mathbf{42.8000}\$; \$s = \sqrt{42.80} = \mathbf{₹6.5422\text{ lakh}}\$. *(Contrast biased \$214 \div 6 = 35.6667\$—underestimates \$\sigma^2\$!)*

        - Proportion: \$\hat{p} = 18 \div 150 = \mathbf{0.1200}\$ (12.00%).

      - *Method 2 (Shortcut \$\sum x^2 - n\bar{x}^2\$):*

        - \$\sum x^2 = 400 + 576 + 784 + 900 + 1,156 + 1,444 = 5,260\$.

        - \$n\bar{x}^2 = 6 \times 29^2 = 6 \times 841 = 5,046\$.

        - \$\text{SS} = 5,260 - 5,046 = 214 \Rightarrow s^2 = 214 \div 5 = \mathbf{42.8000}\$, \$s = \mathbf{6.5422}\$ (exact match).

      - *Calculator keys:* 174 ÷ 6 = (29); 214 ÷ 5 = (42.8); √ (6.542171); 18 ÷ 150 = (0.12).

<!-- -->

1.  **How it is asked:**

    - Four properties of a good estimator (MCQ / Case Study): Naming and distinguishing Unbiasedness, Consistency, Efficiency, and Sufficiency—one of the highest-frequency Module A theory questions. *(Past exam: bank.csv Rows 910, 912, 914, 915, A7.2, Dec 2021, June 2026, Dec 2026, [<u>https://ambitiousbaba.com/caiib-paper-1-abm-recollected-questions-30th-jan-2022/</u>](https://ambitiousbaba.com/caiib-paper-1-abm-recollected-questions-30th-jan-2022/), [<u>https://youtu.be/2zIDbWYa6sE</u>](https://youtu.be/2zIDbWYa6sE) \[40:03\], [<u>https://youtu.be/7suWgKQ2LH4</u>](https://youtu.be/7suWgKQ2LH4) \[16:57\]; also Row 674 under A5.1).*

    - Point estimate of population mean from a small sample (No-option / MCQ): Sample 15, 14, 13, 11, 12 \$\Rightarrow\$ point estimate \$= 13\$. *(Past exam: bank.csv Row 921, A7.3, Dec 2024, [<u>https://youtu.be/Jx5TlHvhpBo</u>](https://youtu.be/Jx5TlHvhpBo) \[15:36\]).*

    - Case study on statistical estimation & point estimation (Case Study): Distinguishing point vs interval estimates, estimator vs estimate, and computing \$\bar{x}\$, \$s^2\$, and \$\hat{p}\$. *(Past exam: bank.csv Rows 883, 885, 911, 922, A7.1–A7.3, June 2023–Dec 2026, [<u>https://youtu.be/ImrKQaM6R4Y</u>](https://youtu.be/ImrKQaM6R4Y) \[11:31\], [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2024-24-november/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2024-24-november/)).*

    - Effect of larger sample size on estimator quality (MCQ): Connecting \$n \to \infty\$ to **Consistency** and smaller SE. *(Past exam: bank.csv Row 913, A7.2, Dec 2021, [<u>https://ambitiousbaba.com/caiib-paper-1-abm-recollected-questions-30th-jan-2022/</u>](https://ambitiousbaba.com/caiib-paper-1-abm-recollected-questions-30th-jan-2022/)).*

2.  **Case:** **Two-Estimator Audit Selection Caselet:** To estimate average branch deposit size from a normal population, Analyst A proposes the sample mean \$\bar{x}\$ (variance \$\sigma^2/n\$) while Analyst B proposes the sample median (variance \$\approx 1.57\sigma^2/n\$) and Analyst C proposes using only the first and last account in the ledger. Questions: (1) Which two estimators are unbiased (A and B)? (2) Between A and B, which is more **efficient** and why (A, lower variance)? (3) Which property does Analyst C violate by ignoring all middle accounts (**Sufficiency**)?

3.  **Check before the script:** All 3 fact rows in A7.1–A7.3 come from OpenStax and Stanford CS109 (7.8.pdf), verified and opened by checker. No unopened sources remain for A16.

4.  **Homework:** A branch's point estimate of average SME loan size is ₹45 lakh from a sample of \$n = 64\$ loans (\$\sigma = ₹16\text{ lakh}\$). Why is ₹45 lakh alone risky to report to the Credit Committee without a \$\pm\$ margin of error?
