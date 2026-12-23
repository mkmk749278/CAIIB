# ABM PLAN A r1 — Part 1: Lessons A01 to A08 (Module A: Statistics)

Companion files in this folder:

- **Part 1 (from_gemini_ABM_PLAN_A_r1.md)**: Lessons A01–A08 (Units A1 and A3: Data foundations, Frequency tables, Averages, Dispersion, Skewness & Kurtosis; 37 fact rows across 18 sub-topics).

- **Part 2 (from_gemini_ABM_PLAN_A_r1_part2.md)**: Lessons A09–A16 (Units A6, A2, A7a: Probability, Random variables, Binomial/Poisson, Normal/z, Banking probability, Sampling, CLT/FPC, Estimators; 25 fact rows across 21 sub-topics).

- **Part 3 (from_gemini_ABM_PLAN_A_r1_part3.md)**: Lessons A17–A22, A22b, A23 (Units A7b, A4, A5, A8, A9: Confidence intervals, Correlation, Regression, Time series, Seasonal/Forecasting, LP Graphic, Simplex, Simulation; 30 fact rows across 17 sub-topics), plus **Order review**, **56-sub-topic Coverage Table**, and **Bank questions no lesson answers**.

Rules followed across all three parts:

- Course order from course_plan.md (24 lessons covering all 56 official sub-topics A1.1–A9.2 and all 92 fact rows in gemini_ABM_FACTS_AB_r1.md).

- AB_status.md wins where it corrects a fact or bank-audit row (in particular: \$\text{SE}(r) = \sqrt{(1-r^2)/(n-2)}\$ in A18; 1.645 vs 1.65 convention in A13/A17; z vs t condition in A17; and flagging eGyanKosh/NCERT pages not opened by the checker under Section 9).

- Every worked sum uses fresh numbers solved twice by two independent methods on the basic 8-function exam calculator (+ − × ÷ % √).

- Plain English for bank officers; no coaching wording, no real person or branch names.

## Lesson A01 · What statistics is for, and where it misleads (A1.1, A1.2, A1.3, A1.4 · 10 fact rows)

1.  **Goal**: After this lesson, the officer can separate population parameters from sample statistics, classify discrete vs continuous and primary vs secondary data, and convert inclusive class intervals into exclusive boundaries without misreading averages.

2.  **Opening**: A regional office memo claims "average savings balance across our zone rose by ₹18,000 last quarter," yet your branch teller sees most customers still holding under ₹5,000. One large corporate trust account moved in last month—and unless you know what statistics hides, a single outlier can push a branch into the wrong target band.

3.  **Teaches, in order**:

    - **Recalls from earlier**: None (first lesson of Module A).

    - **A1.1 Importance of Statistics** (1 fact row): Statistics as a body of methods for making wise decisions under uncertainty in banking, economics, and policy—not just tables of raw numbers.

    - **A1.2 Functions of Statistics** (1 fact row): Condensing unwieldy data into clear summaries, enabling comparisons across branches/periods, guiding policy, testing claims, and supporting forecasts.

    - **A1.3 Limitation or Demerits of Statistics** (1 fact row): Deals with aggregates (never a single customer), covers only quantifiable facts (not borrower integrity directly), statistical laws hold true only on average, and figures can mislead if context or data quality is ignored.

    - **A1.4 Definitions** (7 fact rows):

      1.  Population vs Sample — Population parameter (\$\mu, \sigma, N\$) vs sample statistic (\$\bar{x}, s, n\$).

      2.  Discrete data — Countable whole numbers (customers visiting a branch, number of bounced cheques, doctors among 100 applicants).

      3.  Continuous data — Measured values on a continuum that can take fractional values (loan processing time, interest rates, weight, account age).

      4.  Primary vs Secondary data — Primary is collected firsthand by the investigator for the current purpose; secondary was compiled earlier by another agency (e.g., RBI reports, Census) and must be checked for suitability and reliability.

      5.  Exclusive class intervals — Upper limit is excluded from the class and placed in the next class (e.g., 20–30, 30–40: a value of 30 goes into 30–40); adjustment factor to convert inclusive to exclusive is \$(\text{LL}*{\text{next}} - \text{UL}*{\text{curr}}) \div 2\$.

      6.  Inclusive class intervals — Both lower and upper limits belong to the same class (e.g., 0–4, 5–9, 10–14), leaving a gap between classes.

      7.  Class width and class mark — \$\text{Class Mark} = (\text{UL} + \text{LL}) \div 2\$; \$\text{Class Width} = \text{Upper Boundary} - \text{Lower Boundary}\$ (and for inclusive intervals, add 1 to \$\text{UL} - \text{LL}\$ when integers are separated by 1).

4.  **Confusions**:

    - *Wrong belief*: "Mean, median, and standard deviation are always called parameters." → *One-line test*: Ask "Did I measure every account in the whole bank (parameter) or only a sample of 50 accounts (statistic)?"

    - *Wrong belief*: "If a measured variable like age or loan tenure is rounded to whole years, it becomes discrete." → *One-line test*: Ask "Could the true value sit at 4.5 years between 4 and 5?" If yes, it is continuous.

    - *Wrong belief*: "In the class 0–4, 5–9, 10–14, the class width is \$4 - 0 = 4\$, and it is an exclusive class." → *One-line test*: Check whether 4 repeats as the next lower limit—it does not (so it is inclusive), and true boundaries −0.5 to 4.5 give width \$4.5 - (-0.5) = 5\$.

    - *Wrong belief*: "In an exclusive class 20–30, a value of exactly 30 sits inside 20–30." → *One-line test*: Remember the name *exclusive*—the upper limit is excluded and pushed up to 30–40.

5.  **Picture**: A two-panel "Banker's Lens" diagram: left side shows a whole bank vault (Population: μ, σ, N) with a magnifying glass pulling out a tray of 40 loan files (Sample: x̄, s, n); right side shows a number-line ruler comparing inclusive blocks (11–20 \| gap \| 21–30) snapping into seamless exclusive boundaries (10.5–20.5 \| 20.5–30.5).

6.  **Sums**:

    - **Kind 1 — Converting inclusive intervals to true boundaries, width, and class mark**:

      - *Problem*: A branch groups borrower ages into inclusive classes 11–20, 21–30, 31–40. Find the adjustment factor, true boundaries, class width, and class mark of the first class.

      - *Method 1 (Boundary formula)*: Adjustment factor \$= (21 - 20) \div 2 = 0.5\$. True boundaries of 11–20 \$= 11 - 0.5 = 10.5\$ and \$20 + 0.5 = 20.5\$. Width \$= 20.5 - 10.5 = \mathbf{10}\$. Class mark \$= (10.5 + 20.5) \div 2 = 31 \div 2 = \mathbf{15.5}\$.

      - *Method 2 (Direct integer check & next-class step)*: Count integers 11 through 20 \$\Rightarrow 20 - 11 + 1 = \mathbf{10}\$ (width). Next lower limit minus current lower limit \$= 21 - 11 = \mathbf{10}\$ (confirms width). Class mark from raw limits \$= (11 + 20) \div 2 = 31 \div 2 = \mathbf{15.5}\$ (matches Method 1).

      - *Calculator keys*: 21 − 20 = ÷ 2 = (0.5); 11 + 20 = ÷ 2 = (15.5).

<!-- -->

1.  **How it is asked**:

    - *Discrete vs continuous variables (MCQ)*: Identify which items from a 4-item list (bank footfall, exam duration, river flow, count of doctors) are discrete. *(Past exam: bank.csv Row 7, A1.1, https://youtu.be/-FrUPkgOtS4 \[7:13\])*.

    - *Outlier definition (MCQ)*: Name the term for an extreme value far away from the rest of a series like 5, 7, 3, 4, 98. *(Past exam: bank.csv Row 6, A1.1, June 2024, https://youtu.be/XGrWKbkzEAg \[8:47\])*.

    - *Primary vs secondary data (Case MCQ)*: In an MSME loan case study, classify questionnaire data gathered directly by field officers from 40 borrowers. *(Past exam: bank.csv Row 8, A1.1, https://youtu.be/LcnuyG-FqEc \[2:40\])*.

    - *Inclusive class interval identification (MCQ)*: Given 0–4, 5–9, 10–14 (or 21–30, 31–40), identify whether the grouping is inclusive or exclusive. *(Past exam: bank.csv Row 20, A1.2, Dec 2024, https://youtu.be/RTLgIRbYZvg \[18:29\]; Row 29, A1.3, June 2025, https://youtu.be/KNWWW_R7a1E \[40:37\])*.

    - *Class width calculation (No-option numerical / MCQ)*: Compute class width from highest value, lowest value, and number of intervals (e.g., 22 to 26 or 22 to 46 in 6 intervals). *(Past exam: bank.csv Row 5, A1.1, June 2024, https://youtu.be/XGrWKbkzEAg \[7:14\]; Row 28, A1.3, June 2025, https://youtu.be/KNWWW_R7a1E \[33:20\])*.

    - *Sample statistic vs population parameter (MCQ)*: Identify what mean, median, mode, and SD are called when they describe a sample rather than a population. *(Past exam: bank.csv Row 509, tagged A3.10, June 2024, https://youtu.be/iNwMWuISF1o \[12:12\])*.

2.  **Case**: *Branch MSME Survey Caselet*: A credit officer surveys 60 small traders across 4 districts using an in-person form to check monthly turnover (₹ lakh) and number of staff, while pulling district GDP figures from an RBI handbook. Questions test: (a) which dataset is primary vs secondary, (b) which variable is discrete (staff count) vs continuous (turnover), (c) converting turnover brackets 10–19, 20–29 into exclusive boundaries, and (d) why one ₹9 crore wholesaler makes the mean misleading.

3.  **Check before the script**: Fact rows for A1.1, A1.2, A1.3, and A1.4 rows \#4–#7 cite eGyanKosh PDFs (P-BU-12.pdf, Unit-5.pdf, Unit-2.pdf) that could not be opened by the automated checker per AB_status.md—verify quotes directly before locking the script.

4.  **Homework**: A branch records daily ATM cash-out counts (0, 2, 1, 4) and average ATM uptime in hours (23.4, 21.8, 24.0). Which variable is discrete, which is continuous, and if uptime is grouped into 20–22 and 22–24 (exclusive), which class holds 22.0?

## Lesson A02 · Collecting data, tables and frequency distributions (A1.5, A1.6, A1.7 · 5 fact rows)

1.  **Goal**: After this lesson, the officer can choose the right data-collection and classification basis, unpack a "less-than" cumulative frequency table into individual class frequencies, and compute relative frequency and frequency density.

2.  **Opening**: Ahead of a quarterly audit, your regional manager sends a "less-than" table showing 30 home-loan accounts below ₹40 lakh and 54 below ₹60 lakh, and asks how many loans actually sit in the ₹40–60 lakh slab. If you read 54 as the class frequency instead of subtracting 30, every ratio and chart you submit will be wrong.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Exclusive vs inclusive boundaries, class width, and primary vs secondary data (A01).

    - **A1.5 Collection of Data** (1 fact row): Direct personal interview, indirect oral investigation, mail/questionnaire, telephone, observation, and secondary published sources—matching method to cost, coverage, and respondent literacy.

    - **A1.6 Classification and Tabulation** (1 fact row): Four bases of classification—geographical (by district/state), chronological (by year/quarter), qualitative (by attribute such as gender or loan category), and quantitative (by numerical size); parts of a statistical table (title, stub, caption, body, footnote, source note).

    - **A1.7 Frequency Distribution** (3 fact rows):

      1.  Cumulative frequency (less-than \$\text{CF}*i = \sum*{j \le i} f_j\$ and more-than \$\text{CF}*i = \sum*{j \ge i} f_j\$) and relative frequency (\$\text{RF} = f_i \div N\$).

      2.  Ogive curves — Less-than ogive plots upper class boundaries against less-than CF (rising curve); more-than ogive plots lower class boundaries against more-than CF (falling curve).

      3.  Histogram, frequency polygon, and ogive intersection — Equal-width histogram bar height \$= f\$; unequal-width histogram bar height \$= \text{Frequency Density} = f \div \text{class width}\$; the x-coordinate where less-than and more-than ogives cross gives the **median**; frequency polygon joins class midpoints.

4.  **Confusions**:

    - *Wrong belief*: "In a table headed 'Marks less than 30, 40, 50, 60', the numbers 10, 13, 18, 25 are class frequencies." → *One-line test*: Check if the numbers keep growing monotonically—if they do, they are cumulative frequencies; subtract the prior row (25 − 18 = 7) before doing anything else.

    - *Wrong belief*: "Frequency density is always frequency divided by total observations \$N\$." → *One-line test*: Divide by **total \$N\$** for *relative frequency* (a share out of 1); divide by **class width \$h\$** for *frequency density* (observations per unit of width).

    - *Wrong belief*: "Both less-than and more-than ogives are plotted against class midpoints." → *One-line test*: Midpoints belong to the *frequency polygon*; less-than ogive uses **upper** boundaries, and more-than ogive uses **lower** boundaries.

    - *Wrong belief*: "Where the two ogives intersect gives the arithmetic mean." → *One-line test*: Half the observations lie below and half above the intersection—that is the **median**, never the mean.

5.  **Picture**: A single split-screen chart built from one branch loan table: left panel shows the "unpeeling" of a less-than CF column by subtraction arrows into individual \$f_i\$ bars of unequal width (height \$= f_i / h_i\$); right panel shows the rising less-than ogive and falling more-than ogive crossing cleanly at the median on the x-axis.

6.  **Sums**:

    - **Kind 1 — Unpacking a less-than CF table for class frequency, relative frequency, and frequency density (unequal widths)**:

      - *Problem*: 60 branch housing loans are given as a less-than table: \<20L: 6, \<30L: 15, \<40L: 30, \<60L: 54, \<80L: 60. Find the individual frequency and frequency density of 30–40L and 40–60L, and the relative frequency of 40–60L.

      - *Method 1 (Successive subtraction & formulas)*:

        - 30–40L: \$f = 30 - 15 = \mathbf{15}\$; width \$= 40 - 30 = 10\$; \$\text{FD} = 15 \div 10 = \mathbf{1.5}\$.

        - 40–60L: \$f = 54 - 30 = \mathbf{24}\$; width \$= 60 - 40 = 20\$; \$\text{FD} = 24 \div 20 = \mathbf{1.2}\$; \$\text{RF} = 24 \div 60 = \mathbf{0.40}\$ (40%).

      - *Method 2 (Re-summing check & area check)*: All derived frequencies: \$6 + 9 + 15 + 24 + 6 = 60\$ (matches \<80L: 60). Histogram bar area check: 30–40L area \$= 1.5 \times 10 = 15\$; 40–60L area \$= 1.2 \times 20 = 24\$; RF check: \$0.10 + 0.15 + 0.25 + 0.40 + 0.10 = 1.00\$.

      - *Calculator keys*: 54 − 30 = (24); ÷ 20 = (1.2); 24 ÷ 60 = (0.4).

<!-- -->

1.  **How it is asked**:

    - *Frequency density from a disguised less-than CF table (No-option numerical / Case)*: Given \<30 to \<80 cumulative counts (10, 13, ..., 25, 34, 40), find frequency density for 50–60 ((25−18)/10 = 0.7). *(Past exam: bank.csv Row 81, A1.7, June 2023 & Dec 2026, https://youtu.be/uz4ClW7uCHs \[7:50\])*.

    - *Counting observations inside an exclusive interval (No-option numerical)*: Given 17 raw values including three 30s, find the frequency of exclusive interval 20–30 (excluding 30). *(Past exam: bank.csv Row 77, A1.7, June 2024 & June 2025, https://ambitiousbaba.com/caiib-abm-memory-based-paper-7-july-2024/)*.

    - *Relative frequency calculation (MCQ)*: Survey of 100 customers (25 buy Product A) or 30 die tosses (6 occurrences of 3)—compute relative frequency. *(Past exam: bank.csv Row 70, A1.6, June 2025, https://youtu.be/8EhWsjgZ4IM \[14:26\]; Row 82, A1.7, June 2025, https://youtu.be/Jx5TlHvhpBo \[37:59\])*.

    - *Number of classes or class width from range (No-option numerical)*: Given min 120, max 225, width 15, find number of classes (7); or min 40, max 100, 6 classes (10). *(Past exam: bank.csv Row 78, A1.7, Dec 2023, https://youtu.be/ncKk-e9S3iA \[14:26\]; Row 101, A1.7, June 2025, https://youtu.be/j9mU8rWI0FA \[17:22\])*.

    - *Basis of classification (Case MCQ)*: In an MSME loan table sorted district-wise, name the basis of classification (geographical). *(Past exam: bank.csv Row 21, tagged A1.2, https://youtu.be/LcnuyG-FqEc \[5:19\])*.

    - *Bank-answer warning*: bank.csv Row 36 (A1.7) wrongly calls 0–4, 5–9, 10–14 "Exclusive"—teach it explicitly as **Inclusive**.

2.  **Case**: *Branch Deposit Slab Audit Caselet*: A branch submits a 5-row "Deposits less than ₹X lakh" table with unequal slabs (\<1L, \<2L, \<5L, \<10L, \<20L). The officer must: (a) unpack individual slab counts, (b) compute frequency density for 5–10L vs 10–20L, (c) state why the taller raw-count bar is not the densest bar, and (d) identify the median slab from the cumulative column.

3.  **Check before the script**: Fact rows A1.5 \#1, A1.6 \#1, and A1.7 \#2–#3 cite eGyanKosh PDFs (Unit-5.pdf, Unit-2.pdf) not opened by the automated checker per AB_status.md—verify quotes before scripting.

4.  **Homework**: In a table of 50 accounts, less-than CF for \<₹10L is 14 and \<₹30L is 38. What is the class frequency, relative frequency, and frequency density of the ₹10L–₹30L slab?

## Lesson A03 · Arithmetic mean: simple, grouped, combined (A3.1, A3.2 · 3 fact rows)

1.  **Goal**: After this lesson, the officer can compute raw, grouped, step-deviation, and combined arithmetic means, and back-solve a missing subgroup average or missing class frequency on the basic calculator.

2.  **Opening**: Your zone merges two rural branches with an urban branch and reports the simple average of their three branch-mean loan sizes—ignoring that the urban branch has four times as many accounts. On the exam and in management reporting, averaging averages without weights is the fastest way to get the wrong number.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Class marks / midpoints (UL + LL) / 2 and frequency tables (A01, A02).

    - **A3.1 Arithmetic Mean** (2 fact rows):

      1.  Raw (\$\bar{x} = \sum x / n\$), discrete grouped (\$\sum fx / \sum f\$), and continuous grouped (\$\sum fm / \sum f\$, where \$m\$ is class midpoint). Core algebraic properties: sum of deviations from mean is zero (\$\sum(x - \bar{x}) = 0\$); affected by change of origin and scale; pulled strongly by outliers.

      2.  Assumed mean / step-deviation shortcut: \$\bar{X} = A + (\sum fd / N) \times i\$, where \$d = (m - A)/i\$ (for equal class widths \$i\$).

    - **A3.2 Combined Arithmetic Mean** (1 fact row): \$\bar{X}\_c = (N_1\bar{X}\_1 + N_2\bar{X}\_2 + \dots + N_k\bar{X}\_k) \div (N_1 + N_2 + \dots + N_k)\$, and reverse-solving for a missing subgroup mean or subgroup count.

4.  **Confusions**:

    - *Wrong belief*: "The combined mean of two branches is just \$(\bar{X}\_1 + \bar{X}\_2) \div 2\$." → *One-line test*: Check if \$N_1 = N_2\$; if group sizes differ, every mean must be multiplied by its own headcount first.

    - *Wrong belief*: "When using step-deviation \$\bar{X} = A + (\sum fd / N) \times i\$, you can forget to multiply by class width \$i\$." → *One-line test*: Remember \$d\$ was divided by \$i\$ to shrink the numbers, so you must multiply back by \$i\$ at the end.

    - *Wrong belief*: "In a reverse-mean problem (50 matches avg 25; first 20 avg 10; find remaining 30 avg), you divide the leftover total by the wrong count or by 50." → *One-line test*: Always subtract BOTH the totals (\$1250 - 200 = 1050\$) AND the counts (\$50 - 20 = 30\$) before dividing (bank.csv Row 313 trap).

    - *Wrong belief*: "When salary groups are given in mixed units (₹7 lakh vs ₹50,000), you can plug 7 and 50 into the same formula." → *One-line test*: Convert every group to the same unit (all in ₹ lakh or all in ₹) before multiplying (bank.csv Rows 132–133 bank-answer error!).

5.  **Picture**: A see-saw balance beam where each loan group sits as a stack of weights (\$N_i\$) at its average position (\$\bar{X}\_i\$), and the fulcrum automatically shifts toward the heavier stack to land at \$\bar{X}\_c\$.

6.  **Sums**:

    - **Kind 1 — Grouped continuous arithmetic mean (direct & step-deviation)**:

      - *Problem*: Daily NEFT voucher totals (₹ lakh) over 40 days: 10–20 (\$f=4\$), 20–30 (\$f=8\$), 30–40 (\$f=14\$), 40–50 (\$f=10\$), 50–60 (\$f=4\$). Find the mean.

      - *Method 1 (Direct \$\sum fm / N\$)*: Midpoints \$m = 15, 25, 35, 45, 55\$. Products \$fm = 60, 200, 490, 450, 220 \Rightarrow \sum fm = 1,420\$. \$N = 40\$. \$\bar{X} = 1,420 \div 40 = \mathbf{35.50}\$ ₹ lakh.

      - *Method 2 (Step-deviation with \$A = 35, i = 10\$)*: \$d = -2, -1, 0, +1, +2\$. \$fd = -8, -8, 0, +10, +8 \Rightarrow \sum fd = +2\$. \$\bar{X} = 35 + (2 \div 40) \times 10 = 35 + 0.50 = \mathbf{35.50}\$ ₹ lakh.

      - *Calculator keys*: 4 × 15 = 60 … sum 1420 ÷ 40 = (35.5).

    <!-- -->

    - **Kind 2 — Combined arithmetic mean across 3 staff grades**:

      - *Problem*: A branch has 25 officers averaging ₹40k, 35 clerks averaging ₹60k, and 20 managers averaging ₹90k (in ₹ thousands). Find the overall average.

      - *Method 1 (Weighted totals)*: Total \$= 25 \times 40 + 35 \times 60 + 20 \times 90 = 1,000 + 2,100 + 1,800 = 4,900\$. Total staff \$= 25 + 35 + 20 = 80\$. \$\bar{X}\_c = 4,900 \div 80 = \mathbf{61.25}\$ (₹61,250).

      - *Method 2 (Deviation from 60k)*: Deviations from 60 are \$-20, 0, +30\$. Weighted deviation \$= (25 \times -20 + 35 \times 0 + 20 \times 30) \div 80 = (-500 + 600) \div 80 = +100 \div 80 = +1.25\$. \$\bar{X}\_c = 60 + 1.25 = \mathbf{61.25}\$ (₹61,250).

      - *Calculator keys*: 25 × 40 = (1000); 35 × 60 = (2100); 20 × 90 = (1800); 1000 + 2100 + 1800 = ÷ 80 = (61.25).

<!-- -->

1.  **How it is asked**:

    - *Reverse-solving remaining subgroup mean (No-option numerical)*: Overall average of 25 (or 50) observations and average of the first 20 are given; find the average of the remaining observations. *(Past exam: bank.csv Row 249, A3.1, Dec 2023 & Dec 2024, https://youtu.be/Jx5TlHvhpBo \[33:20\]; Row 313, A3.2, Dec 2023 & Dec 2024, https://youtu.be/gjlz_vuV7vk \[18:28\])*.

    - *Missing frequency from grouped mean (No-option numerical)*: Given class intervals 0–10 to 40–50, one unknown frequency \$x\$, and \$\bar{X} = 25\$, solve for \$x\$. *(Past exam: bank.csv Row 252, A3.1, June 2023 & June 2024, https://youtu.be/a0ES0dUqQhc \[0:04\])*.

    - *Weighted / combined salary average (Case MCQ / No-option)*: Branch staff across 3 grades (officers, clerks, sub-staff) with different headcounts and salaries; find overall mean. *(Past exam: bank.csv Row 261, A3.1, June 2024, https://youtu.be/NDrEdIzkHwc \[4:49\])*.

    - *Grouped mean in a multi-question retail loan case (Case)*: 80 retail loans grouped in 5 classes; find mean ticket size (26.75 lakh). *(Past exam: bank.csv Row 304, A3.1, https://youtu.be/LcnuyG-FqEc \[18:21\])*.

    - *Bank-answer warnings*: bank.csv Row 108 truncates 370/7 to 52.8 instead of 52.86; Rows 132–133 mix ₹ lakh and ₹ thousands and get the wrong combined salary (true answer ₹4,08,333.33).

2.  **Case**: *Regional Branch Staff Cost Caselet*: A zonal HR note gives three cadres (40 clerks @ ₹45,000, 30 officers @ ₹75,000, 10 senior managers @ ₹1,20,000) plus a grouped table of monthly overtime hours with one missing class frequency \$x\$ and a stated mean of 14 hours. The officer calculates the combined salary, checks how adding one ₹6 lakh executive shifts the mean, and solves for \$x\$.

3.  **Check before the script**: Fact rows A3.1 \#2 (step-deviation) and A3.2 \#1 (combined AM) cite eGyanKosh PDFs (Unit-8.pdf) not opened by the automated checker per AB_status.md—verify quotes before scripting.

4.  **Homework**: A branch has 30 gold loans averaging ₹1.20 lakh and 20 personal loans averaging ₹3.70 lakh. What is the combined average loan size across all 50 accounts?

## Lesson A04 · Geometric and harmonic mean (A3.3, A3.4 · 4 fact rows)

1.  **Goal**: After this lesson, the officer can compute compounded growth rates with the geometric mean, equal-rupee average cost or speed with the harmonic mean, and solve two-number GM² = AM × HM problems on a basic calculator.

2.  **Opening**: A treasury fund earns +25% in Year 1 and −20% in Year 2, and a junior officer reports an average annual return of (+25% − 20%) / 2 = +2.5%—even though ₹1,00,000 grew to ₹1,25,000 and then fell straight back to ₹1,00,000 (0% return). Whenever money compounds across years or a fixed rupee amount buys units at different NAVs, the arithmetic mean lies.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Arithmetic mean and why simple averaging fails on ratios/rates (A03).

    - **A3.3 Geometric Mean** (2 fact rows):

      1.  Raw \$\text{GM} = (x_1 x_2 \cdots x_n)^{1/n}\$; compounded growth rate / CAGR \$= \left(\prod(1 + r_i)\right)^{1/n} - 1\$. On an 8-function exam calculator, compute \$4\text{th}\$ root by pressing √ twice and \$2\text{nd}\$ root by pressing √ once; requires all observations strictly positive.

      2.  Order inequality: for positive numbers, \$\text{AM} \ge \text{GM} \ge \text{HM}\$ (equality holds only when all values are identical); for two positive numbers, \$\text{GM}^2 = \text{AM} \times \text{HM}\$.

    - **A3.4 Harmonic Mean** (2 fact rows):

      1.  Raw \$\text{HM} = N \div \sum(1/x_i)\$; used when averaging rates with a fixed numerator (equal-rupee SIP at different NAVs, equal-distance trips at different speeds).

      2.  Definition: reciprocal of the arithmetic mean of reciprocals; undefined if any value is zero.

<!-- -->

1.  **Confusions**:

    - *Wrong belief*: "To find the geometric mean of +20% and −10%, multiply 20 × (−10)." → *One-line test*: Always convert percentage returns into growth factors (1 + r) first (1.20 and 0.90), take the \$n\$th root, and subtract 1 at the end.

    - *Wrong belief*: "The harmonic mean of 45, 50, 55, 60 can be 60.6." → *One-line test*: Any average (AM, GM, or HM) must lie strictly between the smallest and largest observation—and \$\text{HM} \le \text{GM} \le \text{AM}\$ (bank.csv Row 157 error!).

    - *Wrong belief*: "For a monthly SIP of ₹10,000 at NAVs 25, 40, 50, 100, the average cost per unit is the arithmetic mean ₹53.75." → *One-line test*: Ask "Did I buy equal *units* (use AM) or invest equal *rupees* (use HM)?" Equal rupees means you bought more units when NAV was cheap, so HM (₹42.11) is lower than AM.

    - *Wrong belief*: "You cannot compute a 4-year geometric mean without a scientific calculator." → *One-line test*: Remember \$x^{1/4} = \sqrt{\sqrt{x}}\$—press the √ key twice on the basic exam calculator.

2.  **Picture**: A 3-lane banking decision signpost: Lane 1 (Additive totals: salary, loan amount) \$\rightarrow\$ **AM**; Lane 2 (Compounding percentages: multi-year portfolio return, deposit CAGR) \$\rightarrow\$ **GM**; Lane 3 (Fixed rupee / fixed distance rates: SIP NAV cost, speed) \$\rightarrow\$ **HM**—with the ladder AM ≥ GM ≥ HM printed underneath.

3.  **Sums**:

    - **Kind 1 — 4-year CAGR via Geometric Mean (two √ presses)**:

      - *Problem*: A bank's bond portfolio posts 4 annual returns: +20%, −10%, +25%, +12%. Find the geometric mean annual return (CAGR).

      - *Method 1 (Growth factors + double √)*: Factors \$= 1.20, 0.90, 1.25, 1.12\$. Product \$= 1.20 \times 0.90 \times 1.25 \times 1.12 = 1.5120\$. Press √ once \$\Rightarrow 1.229634\$. Press √ again \$\Rightarrow 1.108889\$. \$\text{CAGR} = (1.108889 - 1) \times 100 = \mathbf{10.89%}\$.

      - *Method 2 (₹1,00,000 ending-value check)*: Sequential balance: \$1,00,000 \times 1.20 = 1,20,000 \rightarrow \times 0.90 = 1,08,000 \rightarrow \times 1.25 = 1,35,000 \rightarrow \times 1.12 = ₹1,51,200\$. Check compounding at 10.8889%: \$1,00,000 \times 1.108889^4 = ₹1,51,200.00\$ (exact match).

      - *Calculator keys*: 1.2 × 0.9 × 1.25 × 1.12 = √ √ − 1 = × 100 = (10.8889).

    <!-- -->

    - **Kind 2 — Equal-rupee SIP average cost via Harmonic Mean**:

      - *Problem*: An investor puts ₹10,000 each month for 4 months at NAVs ₹25, ₹40, ₹50, and ₹100. Find the average cost per unit.

      - *Method 1 (HM formula)*: \$\sum(1/x) = 1/25 + 1/40 + 1/50 + 1/100 = 0.040 + 0.025 + 0.020 + 0.010 = 0.095\$. \$\text{HM} = 4 \div 0.095 = \mathbf{₹42.11}\$ (42.1053).

      - *Method 2 (Direct total rupees ÷ total units)*: Units bought \$= 400 + 250 + 200 + 100 = 950\$ units. Total invested \$= ₹40,000\$. Average cost \$= 40,000 \div 950 = \mathbf{₹42.11}\$ (42.1053, exact match).

      - *Calculator keys*: 1 ÷ 25 = (0.04) + 0.025 + 0.02 + 0.01 = (0.095); 4 ÷ 0.095 = (42.1053).

    - **Kind 3 — Two-number relation \$\text{GM}^2 = \text{AM} \times \text{HM}\$**:

      - *Problem*: For two positive numbers, \$\text{AM} = 32\$ and \$\text{HM} = 18\$. Find \$\text{GM}\$.

      - *Method 1 (Formula)*: \$\text{GM} = \sqrt{32 \times 18} = \sqrt{576} = \mathbf{24}\$.

      - *Method 2 (Check inequality & reconstruct numbers)*: \$32 \> 24 \> 18\$ satisfies \$\text{AM} \> \text{GM} \> \text{HM}\$. Sum \$= 64\$, product \$= 576 \Rightarrow\$ numbers are 11.09 and 52.91 (\$\text{AM}=32, \text{GM}=24, \text{HM}=18\$).

<!-- -->

1.  **How it is asked**:

    - *GM = sqrt(AM × HM) (No-option numerical / MCQ)*: Given AM = 25 and HM = 15, find GM (19.36). *(Past exam: bank.csv Row 341 & 342, A3.3, Dec 2024, https://ambitiousbaba.com/caiib-abm-memory-based-paper-24-november-2024/; Row 375, A3.4, June 2023, https://youtu.be/3gPTnklqUwU \[5:48\])*.

    - *Which mean is largest (MCQ)*: Compare AM, GM, and HM for positive unequal numbers (AM). *(Past exam: bank.csv Row 393, A3.4, June 2024, https://youtu.be/iNwMWuISF1o \[15:14\])*.

    - *Best use of Geometric Mean (MCQ)*: Identify annual compounded portfolio return as the key property of GM. *(Past exam: bank.csv Row 361, A3.3, June 2024, https://youtu.be/iNwMWuISF1o \[5:33\])*.

    - *Treasury bond CAGR case (Case)*: Compute 3-year GM return for +25%, −20%, +44% and ending value of ₹1 lakh. *(Past exam: bank.csv Rows 306–307, tagged A3.1, https://youtu.be/LcnuyG-FqEc \[26:04\])*.

    - *SIP average NAV cost (Case / No-option)*: Compute HM for NAVs 20, 30, 60 (30) or raw values 2, 3, 6 (3). *(Past exam: bank.csv Row 308, tagged A3.1, https://youtu.be/LcnuyG-FqEc \[33:04\]; Row 9, tagged A1.1, https://youtu.be/apBKSjl6kZs \[16:14\])*.

    - *Bank-answer warnings*: bank.csv Row 143 gives 52.50 (the AM!) as the GM of 45, 50, 55, 60 (true GM 52.20); Row 157 gives 60.6 as HM of 45, 50, 55, 60 (true HM 51.90).

2.  **Case**: *Wealth Desk Portfolio & SIP Review*: A customer holds a debt fund returning +12%, −5%, +18%, +8% over 4 years and runs a ₹20,000 monthly equity SIP across 4 NAVs (40, 50, 80, 100). The officer computes the true 4-year CAGR (GM), the average SIP purchase cost (HM), and verifies why both beat the misleading simple arithmetic average.

3.  **Check before the script**: Per gemini_ABM_FACTS_AB_r1.md Section 4 ("No Source Yet"), grouped Geometric Mean, explicit GM² = AM × HM derivation, and grouped Harmonic Mean (N / Σ(f/x)) were not verbatim in the opened pages; also A3.4 \#1–#2 cite eGyanKosh Unit-8.pdf (unopened by checker per AB_status.md). Verify against an open textbook before scripting.

4.  **Homework**: An investor buys ₹12,000 of gold ETF units at ₹60 per unit in Month 1 and ₹12,000 at ₹120 per unit in Month 2. Why is the average cost per unit ₹80 and not ₹90?

## Lesson A05 · Median, quartiles and mode (A3.5, A3.6 · 4 fact rows)

1.  **Goal**: After this lesson, the officer can compute raw and grouped median, quartiles (\$Q_1, Q_3\$), and mode, and solve for any missing average using the empirical relation Mode = 3 Median − 2 Mean.

2.  **Opening**: Your branch's 11 home-loan sanctions this week are mostly between ₹18 lakh and ₹28 lakh, plus one ₹4 crore bungalow loan that pulls the mean to ₹56 lakh. To quote a realistic "typical" loan size for the branch, you need positional averages—median, quartiles, and mode—that ignore the ₹4 crore outlier.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Less-than cumulative frequency (A02) and arithmetic mean (A03).

    - **A3.5 Median and Quartiles** (2 fact rows):

      1.  Raw data: **sort ascending first**; Median at \$(N+1)/2\$ (for even \$N\$, average the \$N/2\$-th and \$(N/2 + 1)\$-th values); **3 quartiles** (\$Q_1, Q_2=\text{Median}, Q_3\$) divide ordered data into **4 equal parts**.

      2.  Grouped continuous data: \$\text{Median} = L + \frac{N/2 - cf}{f} \times h\$; \$Q_1 = L + \frac{N/4 - cf}{f} \times h\$; \$Q_3 = L + \frac{3N/4 - cf}{f} \times h\$ (using true lower boundary \$L\$ if inclusive).

    - **A3.6 Mode** (2 fact rows):

      1.  Raw data: most frequent value (tied top frequencies = bimodal/multimodal, **never averaged**). Grouped continuous data: \$\text{Mode} = L + \frac{f_1 - f_0}{2f_1 - f_0 - f_2} \times h\$, where \$f_1\$ is modal class frequency, \$f_0\$ preceding, \$f_2\$ succeeding.

      2.  Empirical relation for moderately skewed distributions: \$\text{Mode} = 3,\text{Median} - 2,\text{Mean}\$ (equivalently \$\text{Mean} - \text{Mode} = 3(\text{Mean} - \text{Median})\$).

<!-- -->

1.  **Confusions**:

    - *Wrong belief*: "Just pick the middle number in the list as printed to get the median." → *One-line test*: Always sort the numbers smallest-to-largest first—an unsorted middle number is a classic CAIIB trap.

    - *Wrong belief*: "Four quartiles divide a dataset into four equal parts." → *One-line test*: Count the cuts needed to slice a loaf into 4 pieces—you make **3 cuts** (\$Q_1, Q_2, Q_3\$), never 4 (bank.csv Row 419).

    - *Wrong belief*: "In the grouped median formula, cf is the cumulative frequency of the median class itself." → *One-line test*: cf is always the cumulative frequency of the class **just before** the median class; using the median class's own CF makes \$(N/2 - cf)\$ negative!

    - *Wrong belief*: "If 11 and 12 each appear twice, the mode is their average 11.5." → *One-line test*: Mode is the most frequent *actual* value—tied peaks make the series **bimodal** (11 and 12), never 11.5 (bank.csv Row 454 error!).

    - *Wrong belief*: "The empirical formula is Mode = 2 Median − 3 Mean." → *One-line test*: Remember **3M − 2M** in alphabetical order of the second word: 3 Median − 2 Mean (and check that when Mean = Median = 10, 3(10) − 2(10) = 10).

2.  **Picture**: A horizontal "Loan Ticket Ladder" of 80 sorted loans marked with 3 vertical cut flags (Q1 at 25%, Median/Q2 at 50%, Q3 at 75%), paired with a frequency bar mountain showing the tallest peak (f1) flanked by f0 and f2 to show how mode pulls toward the taller neighbor.

3.  **Sums**:

    - **Kind 1 — Grouped Median, \$Q_1\$, \$Q_3\$, Mode, and Empirical Check**:

      - *Problem*: 80 personal loans (₹ lakh): 0–10 (\$f=5\$), 10–20 (\$f=13\$), 20–30 (\$f=27\$), 30–40 (\$f=20\$), 40–50 (\$f=15\$). Find Median, \$Q_1\$, \$Q_3\$, and Mode.

      - *Method 1 (Grouped formulas)*: Less-than CF: 5, 18, 45, 65, 80 (\$N=80, h=10\$).

        - **Median** (\$N/2 = 40\$, class 20–30): \$20 + \frac{40 - 18}{27} \times 10 = 20 + \frac{220}{27} = 20 + 8.1481 = \mathbf{28.15}\$ ₹ lakh.

        - **\$Q_1\$** (\$N/4 = 20\$, class 20–30): \$20 + \frac{20 - 18}{27} \times 10 = 20 + \frac{20}{27} = \mathbf{20.74}\$ ₹ lakh.

        - **\$Q_3\$** (\$3N/4 = 60\$, class 30–40): \$30 + \frac{60 - 45}{20} \times 10 = 30 + \frac{150}{20} = \mathbf{37.50}\$ ₹ lakh.

        - **Mode** (modal class 20–30, \$f_1=27, f_0=13, f_2=20\$): \$20 + \frac{27 - 13}{54 - 13 - 20} \times 10 = 20 + \frac{14}{21} \times 10 = \mathbf{26.67}\$ ₹ lakh.

      - *Method 2 (Top-down check & empirical check)*:

        - Median from top of 20–30: \$30 - \frac{45 - 40}{27} \times 10 = 30 - 1.8519 = \mathbf{28.15}\$ (exact match).

        - Mode using \$\Delta_1 = 27 - 13 = 14\$ and \$\Delta_2 = 27 - 20 = 7\$: \$20 + \frac{14}{14 + 7} \times 10 = 20 + 6.6667 = \mathbf{26.67}\$ (exact match).

        - Mean \$= (5\times 5 + 15\times 13 + 25\times 27 + 35\times 20 + 45\times 15) \div 80 = 2,270 \div 80 = 28.375\$; empirical mode \$= 3(28.1481) - 2(28.375) = 27.69\$ (close to 26.67, confirming moderate right-skew).

      - *Calculator keys*: 40 − 18 = ÷ 27 = × 10 = + 20 = (28.1481); 14 ÷ 21 = × 10 = + 20 = (26.6667).

<!-- -->

1.  **How it is asked**:

    - *Empirical relation numerical (No-option numerical / MCQ)*: Given Mode = 5 and Mean = 6, find Median (17/3 = 5.67); note the exam sometimes omits the formula. *(Past exam: bank.csv Rows 402, 429, 432, 456, A3.5/A3.6, June 2023–June 2026, https://youtu.be/b4NBTfmKM1M \[1:31\], https://youtu.be/iNwMWuISF1o \[33:40\])*.

    - *Raw median of unsorted even-count series (No-option numerical)*: 6 monthly loan values (15, 26, 32, 21, 17, 24) or 12 values—sort first and average the two middle numbers. *(Past exam: bank.csv Row 399, A3.5, June 2024, https://youtu.be/Jx5TlHvhpBo \[47:15\]; Row 414, A3.5, Dec 2023, https://youtu.be/r3WoDenXbV8 \[27:05\])*.

    - *Number of quartiles (MCQ)*: How many quartiles divide a dataset into 4 equal parts (3). *(Past exam: bank.csv Row 419, A3.5, June 2024, https://youtu.be/iNwMWuISF1o \[15:44\])*.

    - *Grouped median & empirical mode in a retail loan case (Case)*: 80 retail loans—find grouped median (26.67L) and empirical mode (26.50L; avoid rounding 80/3 early!). *(Past exam: bank.csv Rows 303 & 305, tagged A3.1, https://youtu.be/LcnuyG-FqEc \[11:54\])*.

    - *Grouped mode & reverse-solving missing frequency (No-option numerical)*: Compute grouped mode, or back-solve a missing class frequency when Mode = 115 is given. *(Past exam: bank.csv Row 430, A3.6, Dec 2025 & June 2026, https://youtu.be/or6dMAD1MVk \[5:51\]; Row 349, tagged A3.3, June 2026, https://youtu.be/3cFyZHXF8Ms \[3:09\])*.

2.  **Case**: *Branch Home-Loan Ticket Caselet*: A 5-class frequency table of 80 sanctioned home loans is given (with one class frequency missing in Part 2). The officer computes Median, \$Q_1\$, \$Q_3\$, and grouped Mode, checks the empirical relation against the Mean, and explains to the credit committee why Median beats Mean when one ₹3 crore loan enters the book.

3.  **Check before the script**: Fact rows A3.5 \#2 and A3.6 \#1–#2 cite eGyanKosh Unit-8.pdf (unopened by checker per AB_status.md)—verify exact wording before scripting.

4.  **Homework**: In a moderately skewed branch deposit distribution, Mean = ₹42,000 and Median = ₹39,000. Estimate the Mode using the empirical relation.

## Lesson A06 · Range and quartile deviation (A3.7, A3.8, A3.9 · 4 fact rows)

1.  **Goal**: After this lesson, the officer can distinguish absolute from relative measures of dispersion and compute Range, Interquartile Range, Quartile Deviation, and their dimensionless coefficients.

2.  **Opening**: Two branches both average ₹25 lakh per SME loan, yet Branch X's loans all sit between ₹20 lakh and ₹30 lakh while Branch Y's run from ₹2 lakh to ₹95 lakh. Averages only tell you the centre; dispersion tells you how wildly the risk is spread around that centre.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Quartiles \$Q_1\$ and \$Q_3\$ (A05).

    - **A3.7 Introduction to Measures of Dispersion** (1 fact row): Why averages alone are incomplete; **absolute measures** carry original units (₹, days, %) — Range, Quartile Deviation, Mean Deviation, Standard Deviation; **relative measures** are dimensionless ratios/percentages used to compare datasets with different units or means — Coefficient of Range, Coefficient of QD, Coefficient of MD, Coefficient of Variation.

    - **A3.8 Range and Coefficient of Range** (1 fact row): \$\text{Range} = L - S\$ (largest minus smallest); \$\text{Coefficient of Range} = \frac{L - S}{L + S}\$. Fast to compute, but uses only two extreme values and is wrecked by a single outlier.

    - **A3.9 Quartile Deviation and Coefficient of Quartile Deviation** (2 fact rows):

      1.  Interquartile Range \$\text{IQR} = Q_3 - Q_1\$ (middle 50% spread); Quartile Deviation (semi-interquartile range) \$\text{QD} = \frac{Q_3 - Q_1}{2}\$. Immune to extreme outliers and usable with open-ended classes.

      2.  Coefficient of Quartile Deviation \$= \frac{Q_3 - Q_1}{Q_3 + Q_1}\$.

4.  **Confusions**:

    - *Wrong belief*: "Interquartile Range and Quartile Deviation are the same formula." → *One-line test*: **IQR** is the full middle-50% width (\$Q_3 - Q_1\$); **QD** is *half* of it (\$\frac{Q_3 - Q_1}{2}\$, hence "semi-interquartile range").

    - *Wrong belief*: "You can compare the risk of a ₹-lakh loan book and a ₹-crore corporate book directly using their Ranges." → *One-line test*: Absolute measures depend on scale and units—switch to a **relative** measure (Coefficient of Range or Coefficient of QD) whenever units or averages differ.

    - *Wrong belief*: "In Coefficient of QD, divide by \$Q_3 - Q_1\$ or divide QD by \$Q_2\$." → *One-line test*: Both Coefficient of Range \$\frac{L - S}{L + S}\$ and Coefficient of QD \$\frac{Q_3 - Q_1}{Q_3 + Q_1}\$ follow the exact same twin pattern: **(Difference) ÷ (Sum)**.

    - *Wrong belief*: "Mean Deviation is covered in its own separate syllabus sub-topic." → *One-line test*: Mean Deviation (\$\sum \|x - \bar{x}\|/n\$ or from median) sits under A3.7 (general dispersion) and has been asked in 2024–2025 exams—include a quick 2-line formula check alongside Range and QD.

5.  **Picture**: A horizontal box-and-whisker sketch of branch turnaround times showing the full span from \$S\$ to \$L\$ (Range), the solid middle box from \$Q_1\$ to \$Q_3\$ (IQR), and a bracket cutting that box in half (QD), with an outlier star far to the right pulling the Range while leaving the box untouched.

6.  **Sums**:

    - **Kind 1 — Range, Coefficient of Range, IQR, QD, and Coefficient of QD**:

      - *Problem*: Branch loan-processing times (days) have smallest value \$S = 12\$, largest value \$L = 68\$, \$Q_1 = 24\$, and \$Q_3 = 44\$. Find Range, Coefficient of Range, IQR, QD, and Coefficient of QD.

      - *Method 1 (Direct formulas)*:

        - \$\text{Range} = 68 - 12 = \mathbf{56\text{ days}}\$; \$\text{Coeff. of Range} = \frac{68 - 12}{68 + 12} = \frac{56}{80} = \mathbf{0.70}\$.

        - \$\text{IQR} = 44 - 24 = \mathbf{20\text{ days}}\$; \$\text{QD} = \frac{20}{2} = \mathbf{10\text{ days}}\$; \$\text{Coeff. of QD} = \frac{44 - 24}{44 + 24} = \frac{20}{68} = \mathbf{0.2941}\$ (29.41%).

      - *Method 2 (Mid-range / Mid-quartile check)*: Mid-range \$= (68 + 12)/2 = 40\$, half-range \$= 28 \Rightarrow \text{Coeff. of Range} = 28 / 40 = \mathbf{0.70}\$ (matches). Mid-quartile \$= (44 + 24)/2 = 34\$, \$\text{QD} = 10 \Rightarrow \text{Coeff. of QD} = 10 / 34 = \mathbf{0.2941}\$ (exact match).

      - *Calculator keys*: 68 − 12 = (56); 68 + 12 = (80); 56 ÷ 80 = (0.7); 44 − 24 = (20); ÷ 2 = (10); 20 ÷ 68 = (0.2941).

<!-- -->

1.  **How it is asked**:

    - *IQR formula (MCQ)*: State the formula for interquartile range using quartiles (Q3 − Q1). *(Past exam: bank.csv Row 483, A3.9, June 2026, https://youtu.be/or6dMAD1MVk \[16:48\])*.

    - *Mean deviation from mean or median (No-option numerical)*: Compute \$\sum \|x - \text{Median}\| / n\$ or \$\sum \|x - \bar{x}\| / n\$ for ungrouped data. *(Past exam: bank.csv Row 462, A3.7, June 2024, Dec 2025 & June 2026, https://ambitiousbaba.com/caiib-abm-memory-based-paper-7-july-2024/; Row 468, A3.7, Dec 2025, https://youtu.be/c1wrVJkmZ7c \[7:36\])*.

    - *Range from raw values (MCQ / No-option)*: Compute Range or identify spread for a stated interval (18–30). *(Past exam: bank.csv Row 470, A3.8, June 2025, https://ambitiousbaba.com/caiib-abm-memory-based-paper-1-june-2025/)*.

    - *Outlier impact on dispersion (MCQ)*: Why an extreme value distorts Range while QD remains stable. *(Past exam: bank.csv Row 467, A3.7, June 2024, https://youtu.be/NDrEdIzkHwc \[6:24\])*.

2.  **Case**: *Two-Branch Turnaround Consistency Caselet*: Branch A processes loans in 5 to 45 days (\$Q_1 = 10, Q_3 = 18\$) because of one stuck court-clearance file, whereas Branch B runs 8 to 32 days (\$Q_1 = 12, Q_3 = 26\$). Comparing Range vs QD and their coefficients shows Branch A is actually far more consistent for typical borrowers.

3.  **Check before the script**: Fact rows A3.7 \#1 and A3.9 \#1–#2 cite eGyanKosh Unit-9.pdf (unopened by checker per AB_status.md)—verify quotes before scripting. Also verify a clean primary quote for Mean Deviation since it appeared in 2024–2026 exams under A3.7.

4.  **Homework**: If a loan turnaround table has an open-ended top class ("Above 60 days"), why can you still compute Quartile Deviation even though you cannot compute Range?

## Lesson A07 · Standard deviation and coefficient of variation (A3.10 · 3 fact rows)

1.  **Goal**: After this lesson, the officer can compute population (\$\sigma\$) and sample (\$s\$) standard deviation, apply linear scaling rules to variance, and use Coefficient of Variation (CV) to compare relative consistency across two datasets.

2.  **Opening**: Two investment schemes are pitched to your branch's HNI clients: Fund A averages 12% return with an SD of 3%, while Fund B averages 20% return with an SD of 6%. Looking only at SD makes Fund A look safer—until you divide SD by Mean (CV) and see which fund gives less wobble per unit of return.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Arithmetic mean (A03), absolute vs relative dispersion (A06), and parameter vs statistic (A01).

    - **A3.10 Standard Deviation and Coefficient of Variation** (3 fact rows):

      1.  Sample Standard Deviation (\$n - 1\$ denominator, Bessel's correction): \$s = \sqrt{\frac{\sum(x - \bar{x})^2}{n - 1}}\$ (grouped: \$\sqrt{\frac{\sum f(m - \bar{x})^2}{N - 1}}\$). Shortcut identity: \$\sum(x - \bar{x})^2 = \sum x^2 - n\bar{x}^2\$.

      2.  Population Standard Deviation (\$N\$ denominator): \$\sigma = \sqrt{\frac{\sum(x - \mu)^2}{N}}\$; Variance \$= \text{SD}^2\$. Linear transformation rule: adding a constant \$b\$ leaves SD and Variance unchanged; multiplying by \$a\$ multiplies SD by \$\|a\|\$ and Variance by \$a^2\$ (\$\text{Var}(aX + b) = a^2\text{Var}(X)\$).

      3.  Coefficient of Variation: \$\text{CV} = \frac{\text{SD}}{\text{Mean}} \times 100\$ (dimensionless %; lower CV = more consistent/less relative variability; requires strictly positive mean). Also back-solving Mean from SD and CV: \$\text{Mean} = \frac{\text{SD}}{\text{CV}} \times 100\$.

4.  **Confusions**:

    - *Wrong belief*: "Always divide squared deviations by \$n\$, whether the data is a sample or a population." → *One-line test*: Check the wording—census/population uses **\$N\$**; sample uses **\$n - 1\$** (bank.csv Row 517 & Pattern 4.6 trap; state both if a question is silent).

    - *Wrong belief*: "Given \$\text{SD} = 15\$ and \$\text{CV} = 50%\$, Mean \$= 15 \div 50 = 0.30\$." → *One-line test*: Write the × 100 on paper! \$\text{Mean} = (15 \div 50) \times 100 = 30\$ (in original data units, never % — fixes bank.csv Rows 39 & 147 errors!).

    - *Wrong belief*: "If \$\text{Var}(X) = 3\$, then \$\text{Var}(4X + 2) = 4 \times 3 + 2 = 14\$." → *One-line test*: Constants shift the whole curve without stretching it (drop + 2), and variance is in *squared* units so multiply by \$4^2 = 16 \Rightarrow 16 \times 3 = 48\$ (bank.csv Row 446).

    - *Wrong belief*: "A higher CV means better consistency." → *One-line test*: CV measures *variation*—**lower** CV means tighter, more consistent performance.

5.  **Picture**: Two side-by-side target boards for Branch A and Branch B showing darts clustered around each bullseye, with a formula callout turning raw spread (SD) into relative spread (CV = SD / Mean × 100) and a red box highlighting the \$N\$ vs \$n - 1\$ switch.

6.  **Sums**:

    - **Kind 1 — Sample SD, Population SD, and CV (direct deviations & \$\sum x^2\$ shortcut)**:

      - *Problem*: Daily ATM cash-out alerts over 5 days are 12, 16, 20, 24, 28. Compute sample SD (\$s\$), population SD (\$\sigma\$), and CV (using sample SD).

      - *Method 1 (Deviations from Mean)*: \$\bar{x} = (12+16+20+24+28) \div 5 = 100 \div 5 = 20\$. Deviations: \$-8, -4, 0, +4, +8\$. Squares: \$64, 16, 0, 16, 64 \Rightarrow \sum(x - \bar{x})^2 = 160\$.

        - Sample variance \$= 160 \div (5 - 1) = 40 \Rightarrow s = \sqrt{40} = \mathbf{6.3246}\$; \$\text{CV}\_s = (6.3246 \div 20) \times 100 = \mathbf{31.62%}\$.

        - Population variance \$= 160 \div 5 = 32 \Rightarrow \sigma = \sqrt{32} = \mathbf{5.6569}\$; \$\text{CV}\_p = (5.6569 \div 20) \times 100 = \mathbf{28.28%}\$.

      - *Method 2 (Shortcut \$\sum x^2 - n\bar{x}^2\$)*: \$\sum x^2 = 144 + 256 + 400 + 576 + 784 = 2,160\$. \$n\bar{x}^2 = 5 \times 400 = 2,000\$. \$\text{SS} = 2,160 - 2,000 = 160\$ (exact match \$\Rightarrow s = \mathbf{6.3246}, \sigma = \mathbf{5.6569}\$).

      - *Calculator keys*: 160 ÷ 4 = √ (6.3246); ÷ 20 × 100 = (31.6228).

<!-- -->

1.  **How it is asked**:

    - *CV formula and direct calculation (MCQ / No-option)*: Compute CV given Mean = 100, SD = 20 (20%), or identify (SD / Mean) × 100. *(Past exam: bank.csv Row 485 & 503, A3.10, June 2023–Dec 2026, https://youtu.be/or6dMAD1MVk \[2:12\], \[4:19\])*.

    - *Back-solving Mean from SD and CV (No-option numerical)*: Given SD = 8 and CV = 10%, find Mean (80). *(Past exam: bank.csv Row 486, A3.10, June 2024, https://youtu.be/Jx5TlHvhpBo \[70:07\])*.

    - *SD from census/population variance (No-option numerical)*: Population variance = 65.98, find SD (8.12). *(Past exam: bank.csv Row 507, A3.10, June 2024, https://youtu.be/iNwMWuISF1o \[4:33\])*.

    - *Variance of raw series or grouped SD (No-option numerical)*: Variance of 4, 6, 5, 8, or SD from \$\sum(x-\bar{x})^2\$ with \$n=40\$, or grouped SD of 5 classes. *(Past exam: bank.csv Row 489, A3.10, June 2025, https://www.bankersadda.com/caiib-abm-exam-analysis-2025-01-june/; Row 498, June 2026, https://youtu.be/drZ1phO7FcY \[10:12\]; Row 519, https://youtu.be/s5glpabWHpw \[50:43\])*.

    - *Linear transformation of variance (No-option numerical)*: Given \$\text{Var}(X) = 3\$, find \$\text{Var}(4X + 2)\$ (48). *(Past exam: bank.csv Row 446, tagged A3.6, June 2023, https://youtu.be/8ycWgMjD8eo \[27:46\])*.

2.  **Case**: *Two-Branch Recovery Performance Caselet*: Branch North collects a mean of ₹40 lakh/month with SD ₹8 lakh; Branch South collects ₹65 lakh/month with SD ₹11.7 lakh. The officer computes both CVs (20% vs 18%), identifies Branch South as more consistent despite its larger raw SD, and checks what happens to SD and Variance if every monthly figure gets a ₹5 lakh bonus or is doubled.

3.  **Check before the script**: All 3 fact rows in A3.10 come from OpenStax (2-7-measures-of-the-spread-of-the-data) and NIST/SEMATECH—already opened and verified. No unopened sources remain for A07.

4.  **Homework**: Two equity funds have identical CVs of 25%, but Fund 1 has a mean return of 12% and Fund 2 has a mean return of 16%. What is the standard deviation of each fund?

## Lesson A08 · Skewness and kurtosis (A3.11 · 4 fact rows)

1.  **Goal**: After this lesson, the officer can diagnose positive vs negative skewness using mean–median–mode order and Pearson/Bowley coefficients, and classify curves as mesokurtic, leptokurtic, or platykurtic from \$\beta_2\$.

2.  **Opening**: Two loan portfolios both have the same average loss and the same standard deviation, yet one blows up in a crisis because its loss curve has a long right tail and a sharp, heavy-tailed peak. Skewness measures the tilt of the tail; kurtosis measures the peak and tail heaviness—and CAIIB tests both formulas and diagrams directly.

3.  **Teaches, in order**:

    - **Recalls from earlier**: Mean, Median, Mode, \$Q_1, Q_3\$ (A03, A05), and Standard Deviation (A07).

    - **A3.11 Skewness and Kurtosis** (4 fact rows):

      1.  Karl Pearson's skewness and symmetry: \$\text{Sk}\_1 = \frac{\text{Mean} - \text{Mode}}{\text{SD}}\$; \$\text{Sk}\_2 = \frac{3(\text{Mean} - \text{Median})}{\text{SD}}\$ (bounds \$-3 \le \text{Sk}\_2 \le +3\$). Positive (right) skew: long right tail, bulk on left, \$\text{Mean} \> \text{Median} \> \text{Mode}\$; Negative (left) skew: long left tail, bulk on right, \$\text{Mean} \< \text{Median} \< \text{Mode}\$; Symmetric: \$\text{Mean} = \text{Median} = \text{Mode}\$ (\$\text{Sk} = 0\$).

      2.  Bowley's (quantile) skewness: \$\text{Sk}\_B = \frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}\$ (bounds \$-1 \le \text{Sk}\_B \le +1\$; usable for open-ended tables).

      3.  Kurtosis (\$\beta_2\$) and Excess Kurtosis: \$\beta_2 = \frac{\mu_4}{\sigma^4} = \frac{\mu_4}{\mu_2^2}\$ (since \$\mu_2 = \sigma^2\$); normal curve has \$\beta_2 = 3\$; \$\text{Excess Kurtosis} = \beta_2 - 3\$.

      4.  Three kurtosis shapes: **Mesokurtic** (\$\beta_2 = 3\$, excess \$= 0\$, normal peak); **Leptokurtic** (\$\beta_2 \> 3\$, excess \$\> 0\$, sharp peak & fat tails); **Platykurtic** (\$\beta_2 \< 3\$, excess \$\< 0\$, flat peak & thin tails).

4.  **Confusions**:

    - *Wrong belief*: "In a positively skewed curve, the bulk of the observations sit on the right side of the mean." → *One-line test*: Skewness is named after the **long tail**, not the hump—positive skew has its tail on the right and its **bulk on the left** (bank.csv Rows 471 & 530!).

    - *Wrong belief*: "For kurtosis, \$\beta_2 = \mu_4 / \mu_2\$ (forgetting to square \$\mu_2\$)." → *One-line test*: Check dimensions—\$\mu_4\$ has 4th-power units and \$\mu_2\$ is variance (\$\sigma^2\$), so you MUST square \$\mu_2\$ (\$\mu_4 / \mu_2^2 = \mu_4 / \sigma^4\$) to make \$\beta_2\$ unitless (bank.csv Row 532).

    - *Wrong belief*: "Kurtosis \$= 0\$ means a normal curve." → *One-line test*: Distinguish **raw kurtosis \$\beta_2\$** (normal \$= 3\$) from **excess kurtosis \$\beta_2 - 3\$** (normal \$= 0\$).

    - *Wrong belief*: "Skewness measures peakedness and kurtosis measures asymmetry." → *One-line test*: Remember **S**kewness = **S**ideways tilt (asymmetry); **K**urtosis = **K**ing-sized peak (and tail heaviness) (bank.csv Row 535 swap trap!).

5.  **Picture**: Two stacked silhouettes: top row shows three curves side-by-side (Left-skewed with Mean \< Med \< Mode, Symmetric with all three equal, Right-skewed with Mode \< Med \< Mean and bulk shaded left); bottom row shows three overlaid peaks from the same center (sharp Leptokurtic \$\beta_2 \> 3\$, normal Mesokurtic \$\beta_2 = 3\$, flat Platykurtic \$\beta_2 \< 3\$).

6.  **Sums**:

    - **Kind 1 — Karl Pearson & Bowley Skewness**:

      - *Problem*: A loan-size distribution has \$\text{Mean} = 54\$, \$\text{Median} = 52\$, \$\text{Mode} = 48\$, \$\text{SD} = 8\$, \$Q_1 = 42\$, \$Q_3 = 68\$. Find \$\text{Sk}\_1\$, \$\text{Sk}\_2\$, and \$\text{Sk}\_B\$.

      - *Method 1 (Direct formulas)*: \$\text{Sk}\_1 = (54 - 48) \div 8 = 6 \div 8 = \mathbf{+0.75}\$. \$\text{Sk}\_2 = 3(54 - 52) \div 8 = 6 \div 8 = \mathbf{+0.75}\$. \$\text{Sk}\_B = (68 + 42 - 2 \times 52) \div (68 - 42) = (110 - 104) \div 26 = 6 \div 26 = \mathbf{+0.2308}\$.

      - *Method 2 (Sign & gap check)*: \$\text{Mean} (54) \> \text{Median} (52) \> \text{Mode} (48) \Rightarrow\$ positive skew confirmed; upper quartile gap \$(68 - 52 = 16)\$ exceeds lower gap \$(52 - 42 = 10)\$, so \$(16 - 10) \div (16 + 10) = 6 \div 26 = \mathbf{+0.2308}\$ (exact match).

    <!-- -->

    - **Kind 2 — Kurtosis \$\beta_2\$ from central moments**:

      - *Problem*: A symmetrical return series has \$\mu_2 = 9\$ and \$\mu_4 = 270\$. Find \$\beta_2\$, excess kurtosis, and curve type.

      - *Method 1 (Moment formula)*: \$\beta_2 = 270 \div 9^2 = 270 \div 81 = \mathbf{3.3333}\$. Excess kurtosis \$= 3.3333 - 3 = \mathbf{+0.3333} \Rightarrow\$ **Leptokurtic** (\$\beta_2 \> 3\$).

      - *Method 2 (Via SD)*: \$\sigma = \sqrt{9} = 3\$; \$\sigma^4 = 3 \times 3 \times 3 \times 3 = 81\$; \$\beta_2 = 270 \div 81 = \mathbf{3.3333}\$ (exact match).

      - *Calculator keys*: 9 × 9 = (81); 270 ÷ 81 = (3.3333); − 3 = (0.3333).

<!-- -->

1.  **How it is asked**:

    - *Pearson kurtosis formula & calculation (MCQ / No-option)*: Identify \$\beta_2 = \mu_4 / \mu_2^2\$ (or \$\mu_4 / \sigma^4\$) and compute \$\beta_2\$ for \$\mu_2 = 4, \mu_4 = 56 \Rightarrow 3.5\$ (Leptokurtic). *(Past exam: bank.csv Rows 526, 532, 533, A3.11, June 2026, https://youtu.be/BB_GYA2lurc \[15:53\], \[19:31\])*.

    - *Positive vs negative skew order & bulk location (MCQ)*: Where the bulk sits in positive skew (left of mean) and Mode \< Median \< Mean vs Mean \< Median \< Mode. *(Past exam: bank.csv Row 530, A3.11, Dec 2025, https://youtu.be/kTP08K7QTQI \[3:41\]; Rows 471, 476, 477, tagged A3.8/A3.9, June 2024 & Dec 2025, https://youtu.be/6dqW7bhKV8Y \[3:15\])*.

    - *Back-solving Mean from Pearson skewness (No-option numerical)*: Given \$\text{Sk} = +0.6\$, Median = 72, SD = 5, find Mean (73). *(Past exam: bank.csv Row 534, A3.11, https://youtu.be/ODOoI8dH5CM \[96:20\])*.

    - *Statement-swap & diagram identification (MCQ)*: Three statements swapping skewness and kurtosis definitions, or a visual diagram identifying leptokurtic/platykurtic peaks. *(Past exam: bank.csv Row 529 & 535, A3.11, https://youtu.be/s5glpabWHpw \[6:36\], https://youtu.be/euiGjgq4A0Y \[17:24\])*.

2.  **Case**: *Treasury Bond Return Shape Audit*: A risk analyst compares two daily yield-change distributions: Fund 1 has Mean = 18 bps, Median = 15 bps, SD = 6 bps, \$\mu_4 = 3,240\$; Fund 2 has Mean = 15 bps, Median = 17 bps, SD = 6 bps, \$\mu_4 = 2,592\$. The officer classifies each fund's skew direction, computes \$\text{Sk}\_2\$ and \$\beta_2\$ (2.5 platykurtic vs 2.0 platykurtic), and warns which fund hides positive tail skew.

3.  **Check before the script**: Fact rows A3.11 \#2 (Bowley skewness) and \#4 (kurtosis classification) cite eGyanKosh Unit-10.pdf (unopened by checker per AB_status.md)—verify quotes before scripting.

4.  **Homework**: If a symmetric distribution has standard deviation \$\sigma = 2\$ and fourth central moment \$\mu_4 = 64\$, is it mesokurtic, leptokurtic, or platykurtic?
