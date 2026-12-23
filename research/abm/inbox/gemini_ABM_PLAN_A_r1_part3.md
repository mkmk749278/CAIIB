# ABM PLAN A r1 — Part 3: Lessons A17 to A23 (with A22b) & Module A Audit (Module A: Statistics)

Companion files in this folder:

- Part 1 (from_gemini_ABM_PLAN_A_r1.md): Lessons A01–A08 (37 fact rows across 18 sub-topics).

- Part 2 (from_gemini_ABM_PLAN_A_r1_part2.md): Lessons A09–A16 (25 fact rows across 21 sub-topics).

- Part 3 (from_gemini_ABM_PLAN_A_r1_part3.md, this file): Lessons A17–A22, A22b, A23 (30 fact rows across 17 sub-topics), plus **Order Review**, **Complete 56-Sub-Topic Coverage Table**, and **Bank Questions No Lesson Answers**.

Rules followed across Part 3:

- All 30 fact rows for A7.4–A7.7, A4.1–A4.4, A5.1–A5.6, A8.1–A8.2, and A9.1–A9.2 from gemini_ABM_FACTS_AB_r1.md land in exactly one lesson, using exact official sub-topic names from coverage.csv.

- AB_status.md governs: in **A18**, teach \$\text{SE}(r) = \sqrt{(1 - r^2) / (n - 2)}\$ (not \$(1 - r^2)/\sqrt{n}\$); in **A17**, state clearly that \$z\$ applies for \$n \< 30\$ only when population \$\sigma\$ is known (otherwise use \$t\$); and flag all eGyanKosh/NCERT pages not opened by the checker under Section 9.

- Every worked sum and side-check uses fresh numbers, verified twice by two independent methods on the basic 8-function exam calculator (+ − × ÷ % √).

- Plain English for Indian bank officers; no coaching wording, no real person or branch names.

## Lesson A17 · Confidence intervals: mean and proportion (A7.4, A7.5, A7.6, A7.7 · 4 fact rows)

1.  **Goal:** After this lesson, the officer can construct two-sided large-sample confidence intervals for a population mean and a population proportion, explain width trade-offs across confidence levels and sample sizes, and calculate the required sample size \$n\$ (always rounding up).

2.  **Opening:** Your branch samples 64 SME loans and finds an average ticket size of ₹45 lakh (\$\sigma = ₹16\text{ lakh}\$), while a compliance check of 200 accounts finds 40 missing updated KYC. Head Office does not want single point guesses—they want 95% and 99% confidence intervals and the sample size needed to hold margin of error within \$\pm 4%\$.

3.  **Teaches, in order:**

    - **Warm-up (answers A16 homework):** A point estimate (₹45 lakh) has zero width and almost never equals the exact population mean \$\mu\$; adding \$\pm\$ Margin of Error (\$z\_{\alpha/2} \times \text{SE}\$) tells the Credit Committee both the estimate and its precision.

    - **Recalls from earlier:** Normal \$Z\$-table (A12), Standard Error \$\sigma/\sqrt{n}\$ and FPC \$\sqrt{(N-n)/(N-1)}\$ (A14–A15), and point estimates \$\bar{x}, \hat{p}\$ (A16).

    - **A7.4 Interval Estimates (1 fact row):**

      1.  **Width trade-offs:** Confidence Interval \$= \text{Point Estimate} \pm \text{Margin of Error } (E)\$, where \$E = z\_{\alpha/2} \times \text{SE}\$. **Higher confidence level** (e.g., 90% → 95% → 99%) increases \$z\_{\alpha/2}\$ and makes the interval **wider** (more certain, less precise). **Larger sample size \$n\$** shrinks SE and makes the interval **narrower** (more precise).

    - **A7.5 Interval Estimates and Confidence Intervals (1 fact row):**

      1.  **Two-tailed critical \$z\_{\alpha/2}\$ values (must memorise for CAIIB):**

          - **90% CI:** \$z = \mathbf{1.645}\$ (5% in each tail)

          - **95% CI:** \$z = \mathbf{1.96}\$ (2.5% in each tail) — and note \$\pm 2\text{ SE}\$ corresponds to **95.44% / 95.5%** (asked directly in Dec 2025, bank.csv Row 942!)

          - **99% CI:** \$z = \mathbf{2.576}\$ (commonly rounded to **2.58**; 0.5% in each tail).

    <!-- -->

    - **A7.6 Interval Estimates of the Mean from Large Samples (1 fact row):**

      1.  **Formula (\$n \ge 30\$, or any \$n\$ if population is normal and \$\sigma\$ is known):** \$\bar{x} \pm z\_{\alpha/2} \cdot \frac{\sigma}{\sqrt{n}}\$ (replace \$\sigma\$ by sample \$s\$ when \$n \ge 30\$). If finite population without replacement and \$n/N \> 5%\$, multiply SE by \$\text{FPC} = \sqrt{(N-n)/(N-1)}\$.

      2.  **AB_status.md \$z\$ vs \$t\$ rule:** For small samples (\$n \< 30\$), **\$z\$ is valid ONLY when population \$\sigma\$ is known**; if \$\sigma\$ is unknown and \$n \< 30\$, use Student's \$t\$ with \$df = n - 1\$ instead of \$z\$.

    <!-- -->

    - **A7.7 Interval Estimates of the Proportion from Large Samples (1 fact row):**

      1.  **Proportion CI:** \$\hat{p} \pm z\_{\alpha/2} \cdot \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}\$, where \$\text{SE}(\hat{p}) = \sqrt{\frac{\hat{p}\hat{q}}{n}}\$ (\$\hat{q} = 1 - \hat{p}\$).

      2.  **Minimum sample size for target margin of error \$E\$:** \$n = \frac{z^2 \cdot p \cdot q}{E^2}\$ (for mean: \$n = \frac{z^2 \cdot \sigma^2}{E^2}\$). If no prior \$p\$ is known, use the conservative worst-case **\$p = 0.5, q = 0.5\$** (\$pq = 0.25\$). **Always round \$n\$ UP** to the next whole integer (600.25 → 601).

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "A 99% confidence interval is narrower ('more accurate') than a 90% confidence interval." → *One-line test:* To be 99% sure you catch \$\mu\$, you must cast a **wider net** (\$z = 2.58 \> 1.645\$)!

    - *Wrong belief:* "Use \$z = 1.645\$ for a 95% confidence interval." → *One-line test:* 1.645 is **one-tailed** 95% (VaR in A13) or **two-tailed** 90% CI; a two-tailed **95% CI** always uses **\$z = 1.96\$**.

    - *Wrong belief:* "When \$n = 25\$ and only sample SD \$s = 8\$ is known, still use \$z = 1.96\$." → *One-line test:* Per AB_status.md, \$z\$ for \$n \< 30\$ is right **only when population \$\sigma\$ is known**; unknown \$\sigma\$ with \$n \< 30\$ requires \$t\_{n-1}\$.

    - *Wrong belief:* "If the sample size formula gives \$n = 600.25\$, round to the nearest integer 600." → *One-line test:* Rounding down violates the margin-of-error cap \$E\$—always round **UP** to 601!

2.  **Picture:** A horizontal number line centered at \$\bar{x} = 45\$ showing two stacked brackets—inner bracket **95% CI \[41.08, 48.92\]** (\$z = 1.96\$) and wider outer bracket **99% CI \[39.84, 50.16\]** (\$z = 2.58\$)—next to a z-Value Lookup Card contrasting One-Tailed VaR vs Two-Tailed CI.

3.  **Sums:**

    - **Kind 1 — 95% and 99% Confidence Interval for Population Mean (large sample):**

      - *Problem:* From \$n = 64\$ SME loans, \$\bar{x} = ₹45\text{ lakh}\$ and \$\sigma = ₹16\text{ lakh}\$. Compute the 95% (\$z = 1.96\$) and 99% (\$z = 2.58\$) confidence intervals for \$\mu\$.

      - *Method 1 (SE then EBM):* \$\text{SE} = 16 \div \sqrt{64} = 16 \div 8 = ₹2.00\text{ lakh}\$.

        - 95% CI: \$E = 1.96 \times 2.00 = 3.92 \Rightarrow \[45 - 3.92,; 45 + 3.92\] = \mathbf{\[₹41.08\text{L},; ₹48.92\text{L}\]}\$ (width \$= 7.84\$).

        - 99% CI: \$E = 2.58 \times 2.00 = 5.16 \Rightarrow \[45 - 5.16,; 45 + 5.16\] = \mathbf{\[₹39.84\text{L},; ₹50.16\text{L}\]}\$ (width \$= 10.32\$).

      - *Method 2 (Midpoint & half-width check):* \$(41.08 + 48.92) \div 2 = 45.00\$, \$(48.92 - 41.08) \div 2 = 3.92 = 1.96 \times 2\$; \$(39.84 + 50.16) \div 2 = 45.00\$, \$(50.16 - 39.84) \div 2 = 5.16 = 2.58 \times 2\$ (exact match).

      - *Calculator keys:* 16 ÷ 64 √ = (2); × 1.96 = (3.92); 45 - 3.92 = (41.08).

    <!-- -->

    - **Kind 2 — 95% CI for Population Proportion & Required Sample Size:**

      - *Problem:* Out of \$n = 200\$ accounts, 40 need KYC updates. (a) Find the 95% CI for the true proportion \$p\$. (b) What minimum sample size guarantees a 95% margin of error within \$\pm 0.04\$ if no prior \$p\$ is known?

      - *Method 1 (Direct formulas):*

        - \(a\) \$\hat{p} = 40 \div 200 = 0.20\$, \$\hat{q} = 0.80\$. \$\text{SE}(\hat{p}) = \sqrt{(0.20 \times 0.80) \div 200} = \sqrt{0.16 \div 200} = \sqrt{0.0008} = 0.028284\$. \$E = 1.96 \times 0.028284 = 0.055437 \Rightarrow \mathbf{\[0.1446,; 0.2554\]}\$ (14.46% to 25.54%).

        - \(b\) Conservative \$p = q = 0.50\$: \$n = (1.96^2 \times 0.50 \times 0.50) \div 0.04^2 = (3.8416 \times 0.25) \div 0.0016 = 0.9604 \div 0.0016 = 600.25 \Rightarrow\$ round UP to \$\mathbf{601}\$.

      - *Method 2 (Alternative check):* (a) \$\text{SE} = \sqrt{0.16} \div \sqrt{200} = 0.40 \div 14.142136 = 0.028284 \Rightarrow E = 0.0554\$ (exact match). (b) \$(1.96 \times 0.50 \div 0.04)^2 = (0.98 \div 0.04)^2 = 24.5^2 = 600.25 \Rightarrow \mathbf{601}\$ (exact match).

      - *Calculator keys:* 0.2 × 0.8 ÷ 200 = √ × 1.96 = (0.055437); 1.96 × 0.5 ÷ 0.04 = × = (600.25 → 601).

<!-- -->

1.  **How it is asked:**

    - 95% CI where \$z\$ is NOT given in the question (No-option / Case Study): Expecting the officer to recall \$z = 1.96\$ (and 95.5% for \$\pm 2\text{ SE}\$). *(Past exam: bank.csv Rows 940, 941, 942, 943, A7.5, Dec 2025 & Dec 2026, [<u>https://youtu.be/gZ1nnNbKv0Y</u>](https://youtu.be/gZ1nnNbKv0Y) \[11:07\], [<u>https://youtu.be/kTP08K7QTQI</u>](https://youtu.be/kTP08K7QTQI) \[24:43\]).*

    - Effect of increasing confidence level (90% → 95%) on interval width (MCQ): Width increases while SE stays unchanged. *(Past exam: bank.csv Rows 938, 939, A7.5, June 2024, [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2024-07-july/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2024-07-july/)).*

    - Estimated Standard Error of a sample proportion (No-option / MCQ): Given \$\hat{p} = 0.7, n = 45 \Rightarrow \sqrt{0.7 \times 0.3 / 45} = 0.0683\$. *(Past exam: bank.csv Rows 950, 951, A7.7, Dec 2024–June 2026, [<u>https://youtu.be/Jx5TlHvhpBo</u>](https://youtu.be/Jx5TlHvhpBo) \[30:24\]).*

    - 4–5 question Confidence Interval case study (Case Study): Given \$n, \bar{x}, \sigma\$, compute SE, \$z\$-factor, lower limit, upper limit, and interval width. *(Past exam: bank.csv Rows 933, 935, 937, 944, A7.4–A7.5, June 2022–June 2025, [<u>https://youtu.be/pMJ7vdMCYfs</u>](https://youtu.be/pMJ7vdMCYfs) \[16:59\], [<u>https://ambitiousbaba.com/caiib-abm-memory-based-paper-1-june-2025/</u>](https://ambitiousbaba.com/caiib-abm-memory-based-paper-1-june-2025/)).*

2.  **Case:** **Branch Digital-Adoption Survey Caselet:** A bank surveys \$n = 400\$ savings customers and finds 260 use mobile banking (\$\hat{p} = 0.65\$). Questions: (1) Compute \$\text{SE}(\hat{p})\$ (\$\sqrt{0.65 \times 0.35 / 400} = 0.02385\$). (2) Compute the 95% CI (\$0.65 \pm 1.96 \times 0.02385 = \[60.33%,; 69.67%\]\$). (3) If management wants a narrower 95% CI of \$\pm 2%\$ next quarter (using \$p = 0.5\$ worst case), how many customers must be surveyed (\$n = (1.96 \times 0.5 / 0.02)^2 = 49^2 = 2,401\$)?

3.  **Check before the script:** All 4 fact rows in A7.4–A7.7 come from OpenStax (8-1-...) and Duke Stat 101 (lect6.pdf), verified and opened by checker. Note the OpenStax 8.1 minor typo printing 2.56 once instead of 2.576 / 2.58—always teach 2.576 / 2.58.

4.  **Homework:** If a 95% confidence interval for average branch deposit is \[₹38 lakh, ₹46 lakh\], what were the sample mean \$\bar{x}\$ and the margin of error \$E\$?

## Lesson A18 · Scatter diagrams and correlation (A4.1, A4.2 · 5 fact rows)

1.  **Goal:** After this lesson, the officer can read linear vs curved patterns on a scatter diagram, compute and interpret Karl Pearson's \$r\$, Spearman's rank \$\rho\$ (with and without ties), Coefficient of Determination \$r^2\$, Standard Error \$\text{SE}(r)\$, and Probable Error (PE).

2.  **Opening:** Your Zonal Head suspects that branches spending more on local marketing pull in higher retail deposits, and hands you 5 months of marketing spend (\$X\$) vs new deposits (\$Y\$). Before fitting any forecasting line, you plot the dots to check for linearity, compute \$r\$ to measure strength and direction, and check \$r^2\$ so nobody mistakes \$r = 0.80\$ for "80% explained."

3.  **Teaches, in order:**

    - **Warm-up (answers A17 homework):** Midpoint \$\bar{x} = (38 + 46) / 2 = \mathbf{₹42\text{ lakh}}\$; Margin of Error \$E = (46 - 38) / 2 = \mathbf{₹4\text{ lakh}}\$.

    - **Recalls from earlier:** Mean and Standard Deviation (A03, A07), and shortcut \$\sum x^2 - n\bar{x}^2\$ (A07).

    - **A4.1 Scatter Diagrams (1 fact row):**

      1.  Plot paired \$(x, y)\$ points on Cartesian axes to inspect **direction** (upward = positive, downward = negative), **strength** (tight band vs wide cloud), **linearity vs curvature** (a U-shaped curve can have \$r \approx 0\$ despite a strong relationship!), and **outliers** before computing \$r\$.

    - **A4.2 Correlation (4 fact rows + AB_status.md SE(r) rule):**

      1.  **Karl Pearson's Correlation Coefficient (\$r\$):** \$r = \frac{\sum(x - \bar{x})(y - \bar{y})}{\sqrt{\sum(x - \bar{x})^2 \sum(y - \bar{y})^2}} = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y}\$, strictly bounded by **\$-1 \le r \le +1\$** (any value like \$r = 1.2\$ is mathematically impossible—fixes bank.csv audit Row 10!). Correlation is unitless, symmetric (\$r\_{xy} = r\_{yx}\$), and **does not prove causation**.

      2.  **Spearman's Rank Correlation (\$\rho\$):** For ordinal ranks or monotonic non-linear data:

          - No ties: \$\rho = 1 - \frac{6\sum d^2}{n(n^2 - 1)}\$, where \$d = R_x - R_y\$.

          - With ties: add tie correction \$\sum \frac{m^3 - m}{12}\$ to \$\sum d^2\$ for every tied group of size \$m\$ across both \$X\$ and \$Y\$: \$\rho = 1 - \frac{6\left(\sum d^2 + \sum \frac{m^3 - m}{12}\right)}{n(n^2 - 1)}\$.

      3.  **Coefficient of Determination (\$r^2\$):** \$r^2 = \frac{\text{Explained Variance}}{\text{Total Variance}} = \frac{\text{SSR}}{\text{SST}}\$ = proportion of variance in \$Y\$ linearly explained by \$X\$; unexplained variance \$= 1 - r^2\$.

      4.  **Standard Error of \$r\$ (AB_status.md governing rule) & Probable Error (PE):**

          - **Standard Error of \$r\$ (AB_status.md):** Teach \$\text{SE}(r) = \sqrt{\frac{1 - r^2}{n - 2}}\$ (e.g., for \$r = 0.82314, n = 102\$: \$\sqrt{0.32244 / 100} = 0.0568 \approx 0.056\$—do NOT teach the older \$(1 - r^2)/\sqrt{n}\$ form as primary SE).

          - **Probable Error (PE):** \$\text{PE} = 0.6745 \cdot \frac{1 - r^2}{\sqrt{n}}\$; correlation is considered significant if \$\|r\| \> 6 \cdot \text{PE}\$, and sampling limits are \$r \pm \text{PE}\$.

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "If \$r = 0.80\$, then \$X\$ explains 80% of the variation in \$Y\$." → *One-line test:* Square \$r\$! Explained variance is \$r^2 = 0.80^2 = \mathbf{64%}\$, leaving \$36%\$ unexplained.

    - *Wrong belief:* "Given \$\text{Cov}(X, Y) = 24, \sigma_X = 4, \sigma_Y = 5\$, the correlation is \$24 / 20 = 1.20\$." → *One-line test:* \$r\$ can NEVER exceed \$+1\$ or drop below \$-1\$ (fixes bank.csv audit Row 10!).

    - *Wrong belief:* "If \$r = 0\$, then \$X\$ and \$Y\$ have no relationship at all." → *One-line test:* \$r = 0\$ means zero **linear** relationship—a curved (U-shaped) pattern on a scatter diagram can still have \$r = 0\$.

    - *Wrong belief:* "When two branches tie for 2nd place in Spearman rank correlation, skip the tie correction." → *One-line test:* Assign average rank 2.5 to both AND add \$(m^3 - m)/12 = (2^3 - 2)/12 = 0.5\$ to \$\sum d^2\$.

2.  **Picture:** A 5-panel scatter-diagram strip (r = +1, r ≈ +0.85, r = 0 cloud, r = 0 U-curve, r = −0.95) above a −1 to +1 thermometer bar showing \$r^2\$ explained-variance boxes underneath.

3.  **Sums:**

    - **Kind 1 — Karl Pearson \$r\$, \$r^2\$, \$\text{SE}(r)\$, and \$\text{PE}\$:**

      - *Problem (a):* Over 5 months, branch marketing spend \$X = \[2, 4, 6, 8, 10\]\$ (₹ lakh) and new deposits \$Y = \[10, 13, 18, 21, 28\]\$ (₹ crore). Compute \$r\$ and \$r^2\$.

        - *Method 1 (Deviations from means):* \$\bar{x} = 30 \div 5 = 6\$, \$\bar{y} = 90 \div 5 = 18\$. Deviations \$dx = \[-4, -2, 0, +2, +4\]\$, \$dy = \[-8, -5, 0, +3, +10\]\$. \$\sum dx^2 = 16+4+0+4+16 = 40\$; \$\sum dy^2 = 64+25+0+9+100 = 198\$; \$\sum dx,dy = 32+10+0+6+40 = 88\$.

        - \$r = 88 \div \sqrt{40 \times 198} = 88 \div \sqrt{7,920} = 88 \div 88.994382 = \mathbf{+0.9888}\$.

        - \$r^2 = 0.988826^2 = \mathbf{0.9778}\$ (**97.78%** explained, **2.22%** unexplained).

        - *Method 2 (Raw sums formula):* \$\sum X = 30, \sum Y = 90, \sum X^2 = 220, \sum Y^2 = 1,818, \sum XY = 628\$. Numerator \$= 5(628) - (30)(90) = 3,140 - 2,700 = 440\$. Denominator \$= \sqrt{\[5(220) - 900\]\[5(1,818) - 8,100\]} = \sqrt{200 \times 990} = \sqrt{198,000} = 444.9719\$. \$r = 440 \div 444.9719 = \mathbf{+0.9888}\$ (exact match).

      - *Problem (b) — \$\text{SE}(r)\$ (AB_status.md) and \$\text{PE}\$:* For a 52-branch study (\$n = 52\$) with \$r = 0.80\$:

        - \$\text{SE}(r) = \sqrt{(1 - 0.80^2) \div (52 - 2)} = \sqrt{0.36 \div 50} = \sqrt{0.0072} = \mathbf{0.0849}\$.

        - \$\text{PE} = 0.6745 \times (1 - 0.80^2) \div \sqrt{52} = 0.6745 \times 0.36 \div 7.211103 = \mathbf{0.0337}\$; \$6 \times \text{PE} = 0.2020\$. Since \$\|r\| = 0.80 \> 0.2020\$, \$r\$ is highly significant.

      - *Calculator keys:* 40 × 198 = √ (88.9944); 88 ÷ 88.9944 = (0.9888); 0.36 ÷ 50 = √ (0.084853).

    <!-- -->

    - **Kind 2 — Spearman Rank Correlation \$\rho\$ (without ties & with a tie):**

      - *Problem (a — no ties):* 5 branches ranked on Customer Service (\$R_x = 1, 2, 3, 4, 5\$) and Deposit Growth (\$R_y = 1, 3, 2, 5, 4\$).

        - *Method 1 (Rank formula):* \$d = \[0, -1, +1, -1, +1\] \Rightarrow \sum d^2 = 4\$. \$\rho = 1 - \frac{6 \times 4}{5(25 - 1)} = 1 - \frac{24}{120} = 1 - 0.20 = \mathbf{+0.8000}\$.

        - *Method 2 (Pearson \$r\$ on ranks):* Mean rank \$= 3\$; \$\sum(R_x - 3)^2 = \sum(R_y - 3)^2 = 10\$; \$\sum(R_x - 3)(R_y - 3) = 4 + 0 + 0 + 2 + 2 = 8 \Rightarrow r = 8 / \sqrt{10 \times 10} = \mathbf{+0.8000}\$ (exact match).

      - *Problem (b — with tie \$m = 2\$):* \$R_x = \[1, 2.5, 2.5, 4, 5\]\$, \$R_y = \[1, 2, 3, 5, 4\]\$. \$\sum d^2 = 0 + 0.25 + 0.25 + 1 + 1 = 2.5\$; tie correction \$= (2^3 - 2)/12 = 0.5\$. \$\rho = 1 - \frac{6(2.5 + 0.5)}{120} = 1 - \frac{18}{120} = \mathbf{+0.8500}\$.

<!-- -->

1.  **How it is asked:**

    - Correlation formula & covariance calculation (MCQ / No-option): Identifying \$r = \text{Cov}(X, Y) / (\sigma_X \sigma_Y)\$ and computing \$r\$ from a table. *(Past exam: bank.csv Rows 556, 557, 560, A4.2, 4+ cycles Dec 2022–Dec 2026, [<u>https://youtu.be/8ycWgMjD8eo</u>](https://youtu.be/8ycWgMjD8eo) \[6:20\], [<u>https://youtu.be/MoBU-mLp\_\_8</u>](https://youtu.be/MoBU-mLp__8) \[1:06\]).*

    - Interpreting \$r = -0.96\$ or \$r = 0.85\$ (MCQ): Strong negative vs strong positive linear correlation. *(Past exam: bank.csv Rows 561, 563, A4.2, June 2024 & June 2025, [<u>https://youtu.be/Jx5TlHvhpBo</u>](https://youtu.be/Jx5TlHvhpBo) \[71:38\], [<u>https://youtu.be/j9mU8rWI0FA</u>](https://youtu.be/j9mU8rWI0FA) \[2:21\]).*

    - Standard Error of \$r\$ (AB_status.md verified row): Given \$r = 0.82314, n = 102 \Rightarrow \sqrt{(1 - r^2)/(n - 2)} = 0.0568 \approx 0.056\$. *(Past exam: bank.csv audit Row 22 under A4.2 / A7.2).*

    - 5-mark Correlation Case Study (Case Study): Computing \$r\$ and \$r^2\$ from 5–7 paired observations (age vs sleep time, stock price vs profit). *(Past exam: bank.csv Rows 537, 559, 593, 594, A4.1–A4.2, June 2022–Dec 2023, [<u>https://youtu.be/gjlz_vuV7vk</u>](https://youtu.be/gjlz_vuV7vk) \[4:56\]).*

2.  **Case:** **Two-Branch Recovery vs Staff-Size Audit Caselet:** A regional analyst finds \$r = -0.90\$ between branch overdue NPA % and weekly borrower-visit frequency across \$n = 38\$ branches. Questions: (1) What does \$r = -0.90\$ indicate (strong negative linear relationship)? (2) What % of variance in NPA % is linearly explained by visit frequency (\$r^2 = 81%\$, leaving \$19%\$ unexplained)? (3) Compute \$\text{SE}(r)\$ (\$\sqrt{(1 - 0.81)/(38 - 2)} = \sqrt{0.19 / 36} = 0.0726\$) and \$\text{PE}\$ (\$0.6745 \times 0.19 / \sqrt{38} = 0.0208\$; \$6\text{PE} = 0.1248 \< 0.90 \Rightarrow\$ significant).

3.  **Check before the script:** Fact row A4.1 \#1 (Scatter Diagrams) cites eGyanKosh Unit-14.pdf (unopened by checker per AB_status.md)—verify quote before scripting. All 4 fact rows in A4.2 (OpenStax 13-1-... and gacbe.ac.in) were opened and verified; follow AB_status.md for \$\text{SE}(r) = \sqrt{(1-r^2)/(n-2)}\$.

4.  **Homework:** If \$r = -0.60\$, what is the Coefficient of Determination \$r^2\$, and what percentage of variation in \$Y\$ remains *unexplained* by \$X\$?

## Lesson A19 · Regression and standard error of estimate (A4.3, A4.4 · 2 fact rows)

1.  **Goal:** After this lesson, the officer can fit both regression lines (\$y\$ on \$x\$ and \$x\$ on \$y\$), extract \$r\$ with the right sign from two slopes, predict \$y\$ (or reverse-solve \$\Delta x\$ from \$\Delta y\$), and compute the Standard Error of Estimate (\$S_e\$) using \$n - 2\$ degrees of freedom.

2.  **Opening:** Correlation in A18 showed that branch marketing spend (\$X\$) and new deposits (\$Y\$) move together at \$r = +0.9888\$—now the Zonal Head asks: *"If we raise marketing spend to ₹12 lakh next month, how many crores of new deposits should we expect, and how wide is the typical prediction miss (\$S_e\$)?"*

3.  **Teaches, in order:**

    - **Warm-up (answers A18 homework):** \$r^2 = (-0.60)^2 = \mathbf{0.36}\$ (36% explained — always positive!), so unexplained variation \$= 1 - 0.36 = \mathbf{64%}\$.

    - **Recalls from earlier:** Scatter diagrams, \$\sum dx^2, \sum dy^2, \sum dx,dy\$, and Pearson's \$r\$ (A18), plus Bessel's \$n - 1\$ degrees-of-freedom idea (A07).

    - **A4.3 Regression (1 fact row):**

      1.  **Regression line of \$Y\$ on \$X\$ (predicting \$Y\$ from \$X\$):** \$\hat{y} = a + b\_{yx} x\$, where slope \$b\_{yx} = \frac{\sum(x - \bar{x})(y - \bar{y})}{\sum(x - \bar{x})^2} = \frac{\text{Cov}(X, Y)}{\sigma_X^2} = r \cdot \frac{s_y}{s_x}\$, and intercept \$a = \bar{y} - b\_{yx}\bar{x}\$.

      2.  **Regression line of \$X\$ on \$Y\$ (predicting \$X\$ from \$Y\$):** \$\hat{x} = a' + b\_{xy} y\$, where \$b\_{xy} = \frac{\sum(x - \bar{x})(y - \bar{y})}{\sum(y - \bar{y})^2} = r \cdot \frac{s_x}{s_y}\$, and \$a' = \bar{x} - b\_{xy}\bar{y}\$.

      3.  **Key exam properties:**

          - Both lines always **intersect at \$(\bar{x}, \bar{y})\$**.

          - **Sign rule:** \$b\_{yx}\$, \$b\_{xy}\$, and \$r\$ ALWAYS share the **same sign**! \$r = \pm\sqrt{b\_{yx} \cdot b\_{xy}}\$ (use **minus** if both slopes are negative).

          - **Product bound:** \$b\_{yx} \cdot b\_{xy} = r^2 \le 1\$ (if one slope is \$\> 1\$, the other MUST be \$\< 1\$).

          - **Unit & change rule:** Slope \$b\_{yx}\$ means each +1 unit increase in \$x\$ changes \$y\$ by \$b\_{yx}\$ units (\$\Delta y = b\_{yx} \Delta x \Rightarrow \Delta x = \Delta y / b\_{yx}\$); \$Y\$ and \$X\$ can be in **any** units (e.g., litres vs rupees — bank.csv Row 618!).

    - **A4.4 Standard Error of Estimate (1 fact row):**

      1.  **Formula (\$S_e\$):** Measures the average vertical residual scatter of actual \$y\$ around predicted \$\hat{y}\$: \$S_e = \sqrt{\frac{\sum(y - \hat{y})^2}{n - 2}}\$ (degrees of freedom \$= n - 2\$ because two parameters, \$a\$ and \$b\$, were estimated from the sample). Shortcut: \$\sum(y - \hat{y})^2 = \sum(y - \bar{y})^2 - b\_{yx}\sum(x - \bar{x})(y - \bar{y})\$. Smaller \$S_e\$ = tighter predictions.

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "Given \$b\_{yx} = -1.6\$ and \$b\_{xy} = -0.4\$, \$r = \sqrt{(-1.6)(-0.4)} = +0.80\$." → *One-line test:* Slopes are **negative**, so \$r\$ MUST be **\$-0.80\$** (the negative square root)!

    - *Wrong belief:* "You can use the \$y\$-on-\$x\$ equation \$y = 4.8 + 2.2x\$ backward to estimate \$x\$ from \$y\$ in general." → *One-line test:* Only for exact linear change (\$\Delta x = \Delta y / b\$ when the question gives one equation like \$Y = 110 + 9X\$); for statistical prediction of \$X\$ from \$Y\$, use the separate **\$x\$-on-\$y\$ regression line** (the two lines coincide only when \$\|r\| = 1\$).

    - *Wrong belief:* "Both regression slopes can be \$b\_{yx} = 1.5\$ and \$b\_{xy} = 0.9\$." → *One-line test:* Multiply them: \$1.5 \times 0.9 = 1.35 \> 1\$, impossible because \$b\_{yx} \cdot b\_{xy} = r^2 \le 1\$!

    - *Wrong belief:* "Divide \$\sum(y - \hat{y})^2\$ by \$n\$ (or \$n - 1\$) to get Standard Error of Estimate." → *One-line test:* Simple linear regression estimates **2** constants (\$a\$ and \$b\$), so \$S_e\$ divides by **\$n - 2\$**.

2.  **Picture:** A scatter plot with two crossing lines—solid blue **\$y\$-on-\$x\$** (minimising vertical red residual bars \$y - \hat{y}\$) and dashed green **\$x\$-on-\$y\$**—intersecting squarely at the bullseye dot \$(\bar{x}, \bar{y})\$, with a callout box for \$S_e = \sqrt{\sum(y - \hat{y})^2 / (n - 2)}\$.

3.  **Sums:**

    - **Kind 1 — Regression \$y\$ on \$x\$, \$x\$ on \$y\$, prediction, and \$r\$-check (continuing A18 data):**

      - *Problem:* From \$X = \[2, 4, 6, 8, 10\]\$ and \$Y = \[10, 13, 18, 21, 28\]\$ (\$\bar{x} = 6, \bar{y} = 18, \sum dx^2 = 40, \sum dy^2 = 198, \sum dx,dy = 88\$), fit \$y\$ on \$x\$, predict \$y\$ at \$x = 12\$, fit \$x\$ on \$y\$, and verify \$r\$.

      - *Method 1 (Direct slopes & intercepts):*

        - \$b\_{yx} = 88 \div 40 = \mathbf{2.2000}\$; \$a = 18 - (2.20 \times 6) = 18 - 13.20 = \mathbf{4.8000} \Rightarrow \hat{y} = 4.80 + 2.20x\$. At \$x = 12\$: \$\hat{y} = 4.80 + (2.20 \times 12) = 4.80 + 26.40 = \mathbf{31.2000}\$ (₹31.20 crore).

        - \$b\_{xy} = 88 \div 198 = \mathbf{0.4444}\$; \$a' = 6 - (0.444444 \times 18) = 6 - 8 = \mathbf{-2.0000} \Rightarrow \hat{x} = -2.00 + 0.4444y\$.

      - *Method 2 (Deviation form & \$r = \sqrt{b\_{yx} b\_{xy}}\$ check):* \$\hat{y} = 18 + 2.20(12 - 6) = 18 + 13.20 = \mathbf{31.2000}\$. Check \$r = +\sqrt{2.20 \times (88 / 198)} = \sqrt{0.977778} = \mathbf{+0.9888}\$ (matches A18 exactly!).

      - *Calculator keys:* 88 ÷ 40 = (2.2); 2.2 × 12 + 4.8 = (31.2).

    <!-- -->

    - **Kind 2 — Standard Error of Estimate (\$S_e\$):**

      - *Problem:* Using \$\hat{y} = 4.80 + 2.20x\$ for the 5 observations above, compute \$S_e\$.

      - *Method 1 (Direct residuals):* Predicted \$\hat{y} = \[9.2, 13.6, 18.0, 22.4, 26.8\]\$. Residuals \$(y - \hat{y}) = \[+0.8, -0.6, 0.0, -1.4, +1.2\]\$. Squares \$= \[0.64, 0.36, 0.00, 1.96, 1.44\] \Rightarrow \text{SSE} = 4.4000\$. \$S_e = \sqrt{4.40 \div (5 - 2)} = \sqrt{4.40 \div 3} = \sqrt{1.466667} = \mathbf{1.2111}\$ (₹1.21 crore).

      - *Method 2 (Algebraic shortcut \$\text{SSE} = \sum dy^2 - b\_{yx}\sum dx,dy\$):* \$\text{SSE} = 198 - (2.20 \times 88) = 198 - 193.60 = 4.4000 \Rightarrow S_e = \sqrt{4.40 \div 3} = \mathbf{1.2111}\$ (exact match).

      - *Calculator keys:* 2.2 × 88 = (193.6); 198 - 193.6 = ÷ 3 = √ (1.211060).

    - **Kind 3 — Negative slope sign-trap check:** Given \$b\_{yx} = -1.60\$ and \$b\_{xy} = -0.40\$: \$r = -\sqrt{(-1.60)(-0.40)} = -\sqrt{0.64} = \mathbf{-0.8000}\$ (negative sign preserved!).

<!-- -->

1.  **How it is asked:**

    - Increment question on a given regression line (No-option / MCQ — repeated across cycles!): Given \$Y = 110 + 9X\$, if \$Y\$ rises by 22.5, \$X\$ rises by \$22.5 / 9 = \mathbf{2.5}\$. *(Past exam: bank.csv Row 607, A4.3, Dec 2024 & Dec 2025, [<u>https://youtu.be/InSb9z8356s</u>](https://youtu.be/InSb9z8356s) \[14:16\]; also Row 808 under A6.3 & Row 836 under A6.6).*

    - Building regression equation from Covariance, SD, and Means (No-option / Case Study): Given \$\text{Cov}(X,Y) = 135\$, \$\sigma_X = 5\$, \$\bar{x} = 50\$, \$\bar{y}\$, compute \$b\_{yx} = \text{Cov}/\sigma_X^2 = 135/25 = 5.4\$ and intercept \$a\$. *(Past exam: bank.csv Rows 612, 614, A4.3, June 2025 & June 2026, [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2026/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2026/), [<u>https://youtu.be/ZUngfdQSkoA</u>](https://youtu.be/ZUngfdQSkoA) \[8:16\]; also Row 802 under A6.3).*

    - Meaning of \$a\$ and \$b\$ & variable units (MCQ): \$a\$ = y-intercept, \$b\$ = slope; independent variable in litres places no unit restriction on \$Y\$ ("Any unit"). *(Past exam: bank.csv Rows 611, 618, A4.3, Dec 2022–June 2026, [<u>https://youtu.be/zcroe0QrEMY</u>](https://youtu.be/zcroe0QrEMY) \[1:31\], [<u>https://ambitiousbaba.com/caiib-abm-memory-based-paper-7-july-2024/</u>](https://ambitiousbaba.com/caiib-abm-memory-based-paper-7-july-2024/)).*

    - Multi-question regression & \$S_e\$ case study (Case Study — 13 cycles, highest in Module A!): Computing \$b\_{yx}\$, \$a\$, predicted \$y\$, \$x\$-on-\$y\$ equation, and \$S_e\$. *(Past exam: bank.csv Rows 606, 608, 616, 638–641, A4.3, Dec 2020–Dec 2026, [<u>https://youtu.be/yFS-IodDOns</u>](https://youtu.be/yFS-IodDOns) \[18:38\], [<u>https://youtu.be/lwB7XwX8Wg0</u>](https://youtu.be/lwB7XwX8Wg0) \[34:39\]).*

2.  **Case:** **NPA vs Credit-Growth Regression Caselet:** Across 12 branches, \$\text{Cov}(X, Y) = 60\$, \$\sigma_X = 5\$ (credit growth %), \$\sigma_Y = 15\$ (NPA growth %), \$\bar{x} = 14\$, \$\bar{y} = 40\$. Questions: (1) Find \$b\_{yx}\$ (\$60 / 25 = 2.40\$) and regression equation of \$Y\$ on \$X\$ (\$a = 40 - 2.40 \times 14 = 6.40 \Rightarrow \hat{y} = 6.40 + 2.40x\$). (2) Predict \$Y\$ when \$X = 18\$ (\$6.40 + 43.20 = 49.60\$). (3) Compute \$r\$ (\$60 / (5 \times 15) = +0.80\$) and verify \$b\_{xy} = r^2 / b\_{yx} = 0.64 / 2.40 = 0.2667\$.

3.  **Check before the script:** Fact row A4.3 \#1 (Regression) cites eGyanKosh Unit-14.pdf (unopened by checker per AB_status.md)—verify quote before scripting. Fact row A4.4 \#1 (S_e) comes from OpenStax (13-4-the-regression-equation, verified and opened by checker).

4.  **Homework:** Two regression equations are \$y = 10 + 0.8x\$ and \$x = 5 + 0.5y\$. What is the correlation coefficient \$r\$ between \$x\$ and \$y\$?

## Lesson A20 · Time series: components, trend, cycles (A5.1, A5.2, A5.3 · 9 fact rows)

1.  **Goal:** After this lesson, the officer can separate the four time-series components (Secular Trend, Seasonal, Cyclical, Irregular), choose additive vs multiplicative decomposition, and compute Secular Trend using Freehand, Semi-Averages, Odd/Even Centered Moving Averages, and Least Squares.

2.  **Opening:** Your branch's quarterly deposits over 5 years show a steady climb, a sharp spike every Q3 festival quarter, a 3-year slowdown during an industry downturn, and a one-month dip during a city flood. Unless you separate long-term Trend (\$T\$), Seasonal (\$S\$), Cyclical (\$C\$), and Irregular (\$I\$), you will misread a festival spike as permanent growth.

3.  **Teaches, in order:**

    - **Warm-up (answers A19 homework):** \$b\_{yx} = +0.80\$ and \$b\_{xy} = +0.50\$ (both positive), so \$r = +\sqrt{0.80 \times 0.50} = \sqrt{0.40} = \mathbf{+0.6325}\$.

    - **Recalls from earlier:** Linear regression \$y = a + bx\$ (A19) and Arithmetic Mean (A03).

    - **A5.1 Variations in Time Series (3 fact rows):**

      1.  **Four components:** **Secular Trend (\$T\$)** (long-term smooth upward/downward movement), **Seasonal Variation (\$S\$)** (regular repeating pattern within **\$\le 1\$ year**—festivals, weather, quarter-ends), **Cyclical Variation (\$C\$)** (multi-year business-cycle waves **\$\> 1\$ year**), **Irregular / Random Variation (\$I\$)** (unpredictable one-off shocks—floods, strikes, wars).

      2.  **Additive model:** \$Y = T + S + C + I\$ (when seasonal swings stay constant in absolute rupee size; seasonal indices sum to 0).

      3.  **Multiplicative model:** \$Y = T \times S \times C \times I\$ (default in banking/economics when swings grow proportionally with trend; seasonal indices average 100—sum 400 for quarters or 1,200 for months).

      4.  **Decomposition:** Isolating systematic components (\$T, S, C\$) from random residual noise (\$I\$) before forecasting.

    - **A5.2 Trend Analysis (4 fact rows):**

      1.  **Freehand Curve:** Visual smooth line drawn through plotted time-series points; quick and exploratory, but subjective and not reproducible.

      2.  **Semi-Averages:** Split chronologically ordered series into 2 equal halves (**discard the middle observation if \$N\$ is odd!**), compute each half's mean, plot at each half's midpoint, and join with a straight line.

      3.  **Moving Averages (Odd & Even periods):** Odd period \$k\$ (e.g., 3-year or 5-year): average \$k\$ consecutive values and place at the middle period. **Even period** (e.g., 4-quarter): compute 4-quarter MAs (which fall *between* Q2 and Q3), then take a **2-period Centered Moving Average (CMA)** to realign onto Q3, Q4, etc.!

      4.  **Least Squares Linear Trend:** \$Y_c = a + bX\$. Set time origin at the center so **\$\sum X = 0\$** (for odd \$n\$: \$X = \dots, -2, -1, 0, +1, +2, \dots\$; for even \$n\$: half-year steps \$\dots, -3, -1, +1, +3, \dots\$). Then \$a = \frac{\sum Y}{n}\$ and \$b = \frac{\sum XY}{\sum X^2}\$.

    <!-- -->

    - **A5.3 Cyclical Variation (2 fact rows):**

      1.  **Four phases of a business cycle:** **Prosperity → Recession → Depression → Recovery** (wave-like oscillations around the trend).

      2.  **Period rule:** Cyclical variation always has an oscillation period **exceeding 1 year** (\$\> 1\$ year, variable length—unlike seasonal variation which repeats on fixed calendar dates within \$\le 1\$ year). Measured via the **Residual Method** (dividing/subtracting out \$T\$ and \$S\$ to leave \$C \times I\$, then smoothing out \$I\$).

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "Seasonal variation and Cyclical variation are interchangeable because both go up and down." → *One-line test:* Check the **calendar period**: fixed calendar repeat **\$\le 1\$ year** = **Seasonal**; multi-year business-cycle wave **\$\> 1\$ year** = **Cyclical** (bank.csv Row 660!).

    - *Wrong belief:* "In Semi-Averages with 5 years of data, include the middle year in both halves (or in the first half)." → *One-line test:* When \$N\$ is odd, **discard the middle observation** so both halves are equal!

    - *Wrong belief:* "A 4-quarter moving average can be plotted directly against Q2 or Q3 without another step." → *One-line test:* Even-period MAs land *between* quarters—you MUST run a **2-period Centered Moving Average** to align with actual quarters.

    - *Wrong belief:* "You can always use \$a = \sum Y / n\$ and \$b = \sum XY / \sum X^2\$ for any coding of \$X\$ (like \$X = 1, 2, 3, 4, 5\$)." → *One-line test:* Those shortcuts work **ONLY when \$\sum X = 0\$**! Check \$\sum X = 0\$ before plugging in.

2.  **Picture:** A 4-layer waterfall chart splitting a jagged branch-deposit line (Actual Y) into four stacked ribbons: straight upward slope (**Trend \$T\$**), annual sawtooth (**Seasonal \$S\$, \$\le 1\$ yr**), slow 4-year sine wave (**Cyclical \$C\$, \$\> 1\$ yr**), and tiny spikes (**Irregular \$I\$**).

3.  **Sums:**

    - **Kind 1 — Least Squares Linear Trend (odd \$n = 5\$):**

      - *Problem:* Branch deposits (₹ crore) for 2021–2025 are 210, 235, 250, 275, 305. Fit the linear trend \$Y_c = a + bX\$ and forecast 2027.

      - *Method 1 (Coded \$X\$ with origin 2023 so \$\sum X = 0\$):* \$X = \[-2, -1, 0, +1, +2\]\$ (\$\sum X = 0\$, \$\sum X^2 = 10\$). \$\sum Y = 1,275 \Rightarrow a = 1,275 \div 5 = \mathbf{255.00}\$. \$\sum XY = (-2)(210) + (-1)(235) + 0 + (1)(275) + (2)(305) = -420 - 235 + 0 + 275 + 610 = 230 \Rightarrow b = 230 \div 10 = \mathbf{23.00}\$. Trend: \$Y_c = 255 + 23X\$. For 2027 (\$X = 2027 - 2023 = +4\$): \$Y\_{2027} = 255 + (23 \times 4) = 255 + 92 = \mathbf{₹347.00\text{ crore}}\$.

      - *Method 2 (Uncoded \$t = 1 \dots 5\$, forecast \$t = 7\$):* \$\bar{t} = 3, \bar{y} = 255\$; \$\sum(t-3)(y-255) = 230\$, \$\sum(t-3)^2 = 10 \Rightarrow b = 23.00\$; intercept \$a_t = 255 - 23(3) = 186\$. At \$t = 7\$: \$186 + 23(7) = 186 + 161 = \mathbf{₹347.00\text{ crore}}\$ (exact match).

      - *Calculator keys:* 1275 ÷ 5 = (255); 230 ÷ 10 = (23); 23 × 4 + 255 = (347).

    <!-- -->

    - **Kind 2 — Semi-Averages (odd \$n = 5\$) & 4-Quarter Centered Moving Average:**

      - *Semi-Averages on 210, 235, 250, 275, 305:* Discard middle 250. Half 1 (2021–2022) mean \$= (210 + 235) \div 2 = \mathbf{222.50}\$ (at 2021.5); Half 2 (2024–2025) mean \$= (275 + 305) \div 2 = \mathbf{290.00}\$ (at 2024.5). Annual slope \$= (290.00 - 222.50) \div (2024.5 - 2021.5) = 67.50 \div 3 = \mathbf{22.50}\$ ₹ cr/year. *Check:* \$222.50 + 3(22.50) = 290.00\$.

      - *4-Quarter Centered MA on 6 quarters \[40, 52, 60, 48, 44, 56\]:*

        - 4Q MAs: \$(40+52+60+48)/4 = 50.0\$; \$(52+60+48+44)/4 = 51.0\$; \$(60+48+44+56)/4 = 52.0\$.

        - 2-period Centered MAs: Q3 \$= (50.0 + 51.0) \div 2 = \mathbf{50.50}\$; Q4 \$= (51.0 + 52.0) \div 2 = \mathbf{51.50}\$.

        - *Check (8-quarter weighted shortcut \$(Q_1 + 2Q_2 + 2Q_3 + 2Q_4 + Q_5)/8\$):* \$(40 + 104 + 120 + 96 + 44) \div 8 = 404 \div 8 = \mathbf{50.50}\$ (exact match!).

<!-- -->

1.  **How it is asked:**

    - Identifying the 4 components of time series (MCQ): Matching secular, seasonal, cyclical, irregular definitions and examples (e.g., long-run CPI trend = secular; business cycles \$\> 1\$ yr = cyclical). *(Past exam: bank.csv Rows 658, 660, 671, A5.1, Dec 2026, [<u>https://youtu.be/2zIDbWYa6sE</u>](https://youtu.be/2zIDbWYa6sE) \[37:27\]; Row 733 under A5.4).*

    - Least-squares linear trend table case study (Case Study / No-option): Fitting \$y = a + bx\$ to 5–9 years of sales/faculty PC data and forecasting a future year. *(Past exam: bank.csv Rows 653, 676, 681, A5.1–A5.2, Dec 2022–Dec 2026, [<u>https://youtu.be/s5glpabWHpw</u>](https://youtu.be/s5glpabWHpw) \[58:28\]; Rows 799–800 under A6.2).*

    - Moving average numerical & case study (Case Study / No-option): Computing 3-point, 4-point, or 5-point moving averages (watch out for arithmetic slips like bank.csv audit Row 23!). *(Past exam: bank.csv Rows 677, 679, 680, A5.2, Dec 2021–Dec 2026, [<u>https://ambitiousbaba.com/caiib-abm-memory-based-questions-6-december-2026/</u>](https://ambitiousbaba.com/caiib-abm-memory-based-questions-6-december-2026/); Row 712 under A5.3).*

    - Method to measure cyclical variation (MCQ): Residual method (removing \$T\$ and \$S\$). *(Past exam: bank.csv Row 716, A5.3, Dec 2021, [<u>https://youtu.be/vX6eopnTnRo</u>](https://youtu.be/vX6eopnTnRo)).*

2.  **Case:** **Branch Gold-Loan Growth Trend Caselet:** Annual gold-loan book (₹ crore) for 2022–2026 is 80, 92, 100, 112, 126. Questions: (1) Fit the least-squares linear trend with origin 2024 (\$\sum Y = 510 \Rightarrow a = 102\$; \$\sum XY = -160 - 92 + 0 + 112 + 252 = 112 \Rightarrow b = 112/10 = 11.20\$; \$Y_c = 102 + 11.20X\$). (2) Forecast 2028 (\$X = +4 \Rightarrow 102 + 44.80 = ₹146.80\text{ cr}\$). (3) Compute the 3-year moving averages for 2023, 2024, 2025 (90.67, 101.33, 112.67).

3.  **Check before the script:** Fact rows A5.1 \#1–#2, A5.2 \#1–#4, and A5.3 \#1–#2 (8 of 9 rows) cite eGyanKosh PDFs (Unit-14.pdf, Unit 11.pdf, Unit-7.pdf) which were unopened by checker per AB_status.md—verify quotes before scripting. Fact row A5.1 \#3 (NIST pmc444.htm) is already opened and verified.

4.  **Homework:** In a 6-year time series (2021 to 2026, even \$n = 6\$), what coded \$X\$-values can you assign so that \$\sum X = 0\$ without using decimals?

## Lesson A21 · Seasonal index, irregular variation, forecasting (A5.4, A5.5, A5.6 · 6 fact rows)

1.  **Goal:** After this lesson, the officer can compute and normalize Seasonal Indices (Simple Average and Ratio-to-Moving-Average), deseasonalise actual figures, distinguish Irregular Variation, compute Single Exponential Smoothing forecasts, and evaluate forecast accuracy using MAD, MAPE, and MSE.

2.  **Opening:** Your branch's Q3 retail loan disbursements hit ₹124 crore against a Q1 figure of ₹84 crore, and the sales team celebrates a 48% boom. Once you compute the Q3 Seasonal Index (118.10) and deseasonalise ₹124 crore back to ₹105.00 crore, you see whether true underlying growth actually happened—and then forecast Q4 using Exponential Smoothing.

3.  **Teaches, in order:**

    - **Warm-up (answers A20 homework):** For even \$n = 6\$ (2021–2026), place the origin midway between 2023 and 2024 and step by 2 (half-years): \$X = \mathbf{-5, -3, -1, +1, +3, +5}\$ (\$\sum X = 0\$, no decimals!).

    - **Recalls from earlier:** Multiplicative model \$Y = T \times S \times C \times I\$ and 4-quarter Centered Moving Average (A20).

    - **A5.4 Seasonal Variation (2 fact rows):**

      1.  **Simple Average Method (when no strong trend):** (1) Arrange by year & quarter/month → (2) Compute each season's average → (3) Compute grand average → (4) \$\text{SI} = \frac{\text{Season Avg}}{\text{Grand Avg}} \times 100\$.

      2.  **Ratio-to-Moving-Average Method (standard multiplicative method):** (1) Compute 4-quarter (or 12-month) MA → (2) 2-period Centered MA (CMA) → (3) Ratio \$= (Y / \text{CMA}) \times 100\$ → (4) Average (or modified mean/median) per season → (5) **Normalize** so quarterly SIs sum to **400** (monthly to **1,200**): \$\text{Adjusted SI} = \text{Raw SI} \times \frac{400}{\sum \text{Raw SI}}\$.

      3.  **Deseasonalising data:** \$\text{Deseasonalised } Y = \frac{\text{Actual } Y}{\text{SI}} \times 100\$ (removes seasonal distortion so you see true \$T \times C \times I\$).

    - **A5.5 Irregular Variation (1 fact row):**

      1.  **Residual random shocks:** \$I = Y - (T + S + C)\$ (additive) or \$I = \frac{Y}{T \times S \times C}\$ (multiplicative). Caused by unpredictable one-off events (floods, strikes, earthquakes, sudden policy shocks); never extrapolated into future forecasts.

    <!-- -->

    - **A5.6 Forecasting Techniques (3 fact rows):**

      1.  **Single Exponential Smoothing:** \$F_t = \alpha Y\_{t-1} + (1 - \alpha) F\_{t-1} = F\_{t-1} + \alpha(Y\_{t-1} - F\_{t-1})\$, where \$0 \< \alpha \le 1\$ is the smoothing constant. High \$\alpha\$ reacts fast to recent shifts (but chases noise); low \$\alpha\$ gives smoother forecasts (but lags shifts).

      2.  **Forecast Error Metrics:** Let error \$e_t = D_t - F_t\$ (Actual minus Forecast):

          - **MAD (Mean Absolute Deviation):** \$\text{MAD} = \frac{1}{n}\sum \|D_t - F_t\|\$ (average miss in original units).

          - **MAPE (Mean Absolute Percentage Error):** \$\text{MAPE} = \frac{1}{n}\sum \left(\frac{\|D_t - F_t\|}{D_t}\right) \times 100%\$ (scale-free % error).

          - **MSE (Mean Squared Error):** \$\text{MSE} = \frac{1}{n}\sum (D_t - F_t)^2\$ (penalises large misses heavily).

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "To deseasonalise actual sales \$Y\$, multiply \$Y \times (\text{SI} / 100)\$." → *One-line test:* If Q3 is a peak season (\$\text{SI} = 120\$), multiplying makes it *even bigger*! To strip seasonality out, **divide** by SI: \$(Y / \text{SI}) \times 100\$.

    - *Wrong belief:* "Four quarterly seasonal indices can sum to 396 or 405 and stay as-is." → *One-line test:* Quarterly SIs MUST sum to **400** (mean = 100); monthly SIs MUST sum to **1,200**—always normalize if off!

    - *Wrong belief:* "In Exponential Smoothing, a higher \$\alpha\$ (like 0.9) produces a smoother forecast." → *One-line test:* \$\alpha = 0.9\$ puts 90% weight on the latest noisy data point—**lower** \$\alpha\$ (like 0.1–0.2) produces a smoother line!

    - *Wrong belief:* "Heat-stroke patients in summer or sweet sales during Diwali are cyclical variations." → *One-line test:* Both repeat on fixed annual calendar seasons (\$\le 1\$ year) = **Seasonal Variation** (bank.csv Rows 722, 728, 730, 732!).

2.  **Picture:** A 5-step **Ratio-to-Moving-Average Conveyor Belt** (Raw Y → 4Q MA → 2-pt CMA → (Y/CMA)×100 → Normalize to 400 → Deseasonalise), paired with an **Exponential Smoothing Balance Beam** showing weight \$\alpha\$ on Latest Actual and \$(1 - \alpha)\$ on Old Forecast.

3.  **Sums:**

    - **Kind 1 — Simple Average Seasonal Index & Deseasonalisation:**

      - *Problem:* Quarterly branch disbursements (₹ cr) over 2 years: Year 1 \[80, 100, 120, 100\], Year 2 \[88, 108, 128, 116\]. Find all 4 Seasonal Indices, verify they sum to 400, and deseasonalise Q3 average 124.

      - *Method 1 (Quarter averages ÷ Grand average):*

        - Quarter averages: Q1 \$= 84.0\$, Q2 \$= 104.0\$, Q3 \$= 124.0\$, Q4 \$= 108.0\$. Sum \$= 420.0 \Rightarrow \text{Grand Avg} = 420.0 \div 4 = 105.00\$.

        - \$\text{SI}\_1 = (84/105)\times 100 = \mathbf{80.0000}\$; \$\text{SI}\_2 = (104/105)\times 100 = \mathbf{99.0476}\$; \$\text{SI}\_3 = (124/105)\times 100 = \mathbf{118.0952}\$; \$\text{SI}\_4 = (108/105)\times 100 = \mathbf{102.8571}\$.

        - Deseasonalised Q3 \$= (124 \div 118.0952) \times 100 = \mathbf{₹105.0000\text{ cr}}\$.

      - *Method 2 (Sum check):* \$80.0000 + 99.0476 + 118.0952 + 102.8571 = \mathbf{400.0000}\$ (exact match; no further normalization needed).

      - *Calculator keys:* 124 ÷ 105 × 100 = (118.0952); 124 ÷ 118.0952 × 100 = (105.00).

    <!-- -->

    - **Kind 2 — Single Exponential Smoothing + MAD, MSE, MAPE:**

      - *Problem:* With \$\alpha = 0.30\$ and initial forecast \$F_1 = 100\$, actual monthly loan logins are \$D_1 = 110, D_2 = 104, D_3 = 116\$. Compute \$F_2, F_3, F_4\$, and MAD, MSE, MAPE over periods 1–3.

      - *Method 1 (\$F_t = \alpha D\_{t-1} + (1 - \alpha) F\_{t-1}\$):*

        - \$F_2 = 0.3(110) + 0.7(100) = 33 + 70 = \mathbf{103.00}\$.

        - \$F_3 = 0.3(104) + 0.7(103.00) = 31.2 + 72.1 = \mathbf{103.30}\$.

        - \$F_4 = 0.3(116) + 0.7(103.30) = 34.8 + 72.31 = \mathbf{107.11}\$.

      - *Method 2 (Error-correction form \$F\_{t-1} + \alpha e\_{t-1}\$):* \$e_1 = 110 - 100 = +10.0 \Rightarrow F_2 = 100 + 3.0 = \mathbf{103.00}\$; \$e_2 = 104 - 103 = +1.0 \Rightarrow F_3 = 103 + 0.3 = \mathbf{103.30}\$; \$e_3 = 116 - 103.3 = +12.7 \Rightarrow F_4 = 103.3 + 3.81 = \mathbf{107.11}\$ (exact match).

      - *Error metrics:* \$\text{MAD} = (10.0 + 1.0 + 12.7) \div 3 = 23.7 \div 3 = \mathbf{7.9000}\$; \$\text{MSE} = (100 + 1 + 161.29) \div 3 = 262.29 \div 3 = \mathbf{87.4300}\$; \$\text{MAPE} = \[(10/110) + (1/104) + (12.7/116)\] \div 3 \times 100 = (0.090909 + 0.009615 + 0.109483) \div 3 \times 100 = \mathbf{7.0002%}\$.

      - *Calculator keys:* 0.3 × 116 + 0.7 × 103.3 = (107.11); 23.7 ÷ 3 = (7.9).

<!-- -->

1.  **How it is asked:**

    - Real-world examples of Seasonal Variation (MCQ — repeated across 4+ sources!): Doctor expecting more heat-stroke patients in summer; festival sweet sales = **Seasonal variation**. *(Past exam: bank.csv Rows 722, 728, 730, 732, A5.4, Dec 2022 & Dec 2023, [<u>https://youtu.be/gjlz_vuV7vk</u>](https://youtu.be/gjlz_vuV7vk) \[6:58\], [<u>https://youtu.be/eS741xKghlk</u>](https://youtu.be/eS741xKghlk) \[14:39\]).*

    - Seasonal Index via Ratio-to-Moving-Average & deseasonalisation (Case Study / No-option): Computing SI and deseasonalised values. *(Past exam: bank.csv Rows 720, 725, 731, A5.4, Dec 2021, June 2023, Dec 2026, [<u>https://www.oliveboard.in/blog/caiib-abm-exam-analysis/</u>](https://www.oliveboard.in/blog/caiib-abm-exam-analysis/); Row 806 under A6.3, June 2025).*

    - Irregular variation identification (MCQ): Floods, strikes, wars = Irregular/Random variation. *(Past exam: bank.csv Row 737, A5.5).*

    - Forecasting techniques (MCQ / Numerical): Exponential smoothing and moving-average forecasting. *(Past exam: bank.csv Rows 738, 739, 744, A5.6, June 2022 & June 2025, [<u>https://www.oliveboard.in/blog/caiib-abm-exam-analysis/</u>](https://www.oliveboard.in/blog/caiib-abm-exam-analysis/)).*

2.  **Case:** **Festival Cash-Demand Deseasonalisation Caselet:** A branch's 4 raw quarterly seasonal indices sum to 392 (Q1 = 80, Q2 = 96, Q3 = 120, Q4 = 96). Questions: (1) Compute the adjustment factor (\$400 / 392 = 1.020408\$) and normalized Q3 SI (\$120 \times 1.020408 = 122.45\$). (2) If Q3 ATM cash outflow was ₹245 lakh, compute deseasonalised outflow (\$245 / 122.45 \times 100 = ₹200.08\text{ lakh}\$). (3) If a sudden 3-day local transport strike cut Q3 cash outflow by ₹30 lakh, which component is that (Irregular)?

3.  **Check before the script:** Fact rows A5.4 \#1–#2, A5.5 \#1, and A5.6 \#3 cite eGyanKosh PDFs (Unit-14.pdf, Unit 11.pdf, Unit-7.pdf, unopened by checker per AB_status.md)—verify quotes before scripting. Fact row A5.6 \#1 (NIST pmc431.htm) and \#2 (MAD/MAPE) should also have their primary quote verified cleanly.

4.  **Homework:** If actual branch deposits in May were ₹200 crore and the May forecast was ₹190 crore, what is the June forecast using Single Exponential Smoothing with \$\alpha = 0.20\$?

## Lesson A22 · Linear programming by graph (A8.1 · 1 fact row)

1.  **Goal:** After this lesson, the officer can formulate a 2-variable Linear Programming Problem (objective function, linear constraints, non-negativity), compute \$x\$- and \$y\$-intercepts to shade the feasible region, and find the optimal corner point (extreme point).

2.  **Opening:** Your branch has 100 credit-officer hours and 110 audit hours available this week to process Housing Loans (\$x\$, earning ₹50,000 net contribution each) and MSME Loans (\$y\$, earning ₹40,000 each). Trial-and-error wastes hours; the Graphical Method finds the exact profit-maximising loan mix in 3 minutes by checking just four corners.

3.  **Teaches, in order:**

    - **Warm-up (answers A21 homework):** \$F\_{\text{June}} = 0.20(200) + 0.80(190) = 40 + 152 = \mathbf{₹192.00\text{ crore}}\$ (or \$190 + 0.20(10) = 192\$).

    - **Recalls from earlier:** Straight-line equations \$y = a + bx\$ and intercepts (A19).

    - **A8.1 Graphic Approach (1 fact row):**

      1.  **Three building blocks of every LPP:** (i) **Decision variables** (\$x, y \ge 0\$, **non-negativity constraints** keep the solution in Quadrant I), (ii) linear **Objective Function** (\$\text{Max}\$ or \$\text{Min } Z = c_1 x + c_2 y\$), and (iii) linear **Constraints** (expressed as \$\le\$ for standard maximisation resource caps, \$\ge\$ for minimisation requirements, or \$=\$).

      2.  **4-Step Graphical Method:**

          - Step 1: Turn each inequality into a boundary equation and find its **\$x\$-intercept** (set \$y = 0\$) and **\$y\$-intercept** (set \$x = 0\$).

          - Step 2: Plot lines in Quadrant I and test the origin \$(0, 0)\$ to shade the right half-plane (\$\le\$ usually toward origin; \$\ge\$ away from origin). The overlap of all shaded regions is the **Feasible Region**.

          - Step 3: Find all **Corner Points (Extreme Points)** by reading intercepts and solving simultaneous intersections of binding lines.

          - Step 4: Evaluate \$Z = c_1 x + c_2 y\$ at **every corner point** (Fundamental Theorem of LP: the optimum ALWAYS occurs at a corner point, never strictly inside!).

      3.  **Special graphical outcomes (MCQ traps):** **Isoprofit / Isocost line** (parallel lines of equal \$Z\$ pushed outward for Max / inward for Min), **Multiple optimal solutions** (objective line parallel to a binding constraint edge), **Infeasible** (empty shaded overlap), and **Unbounded** (feasible region opens to infinity in the direction of improvement).

4.  **Confusions:**

    - *Wrong belief:* "To find the \$x\$-intercept of \$5x + 2y \ge 30\$, set \$x = 0\$." → *One-line test:* On the \$x\$-axis, **\$y = 0\$**, so \$5x = 30 \Rightarrow x = \mathbf{6}\$ (bank.csv Row 961 & 971!).

    - *Wrong belief:* "You need to test interior points inside the feasible region to be sure you found the maximum." → *One-line test:* Because \$Z\$ and all constraints are linear, the optimal value ALWAYS lies at a **corner (extreme) point** (never strictly inside).

    - *Wrong belief:* "In a standard maximisation problem, constraints use \$\ge\$." → *One-line test:* Resource caps ("at most 100 hours") use **\$\le\$**; minimum-requirement problems use **\$\ge\$** (bank.csv Row 967!).

    - *Wrong belief:* "Graphical Method works for 3 or 4 loan products." → *One-line test:* A flat graph has only 2 axes (\$x\$ and \$y\$)—for 3+ decision variables, you MUST switch to the **Simplex Method** (A22b).

5.  **Picture:** A clean Quadrant-I Cartesian graph plotting 2x + y = 100 (intercepts (50, 0) and (0, 100)) and x + 2y = 110 (intercepts (110, 0) and (0, 55)), with the feasible quadrilateral shaded light blue, its 4 corners circled in red ((0,0), (50,0), (30,40), (0,55)), and a dashed **Isoprofit line** touching (30, 40) at \$Z = 3,100\$.

6.  **Sums:**

    - **Kind 1 — 2-Variable Branch Loan-Mix Maximisation (Graphical Method):**

      - *Problem:* Maximize \$Z = 50x + 40y\$ (₹ thousand) subject to Staff hours \$2x + y \le 100\$, Audit hours \$x + 2y \le 110\$, and \$x, y \ge 0\$. Find the intercepts, corner points, and maximum contribution \$Z\$.

      - *Method 1 (Corner-point enumeration):*

        - Intercepts: Line 1: (50, 0) and (0, 100); Line 2: (110, 0) and (0, 55).

        - Intersection of 2x + y = 100 and x + 2y = 110: From Line 1, \$y = 100 - 2x\$. Substitute into Line 2: \$x + 2(100 - 2x) = 110 \Rightarrow 200 - 3x = 110 \Rightarrow 3x = 90 \Rightarrow x = 30\$, \$y = 100 - 60 = 40\$.

        - Evaluate \$Z = 50x + 40y\$ at all 4 feasible corners:

          - (0, 0) \$\to Z = 0\$

          - (50, 0) \$\to Z = 2,500\$

          - **(30, 40) \$\to Z = 50(30) + 40(40) = 1,500 + 1,600 = \mathbf{3,100}\$ (₹31.00 lakh — OPTIMAL)**

          - (0, 55) \$\to Z = 40(55) = 2,200\$.

      - *Method 2 (Elimination & feasibility check):* Multiply Line 1 by 2: 4x + 2y = 200; subtract Line 2 (x + 2y = 110) \$\Rightarrow 3x = 90 \Rightarrow x = 30, y = 40\$. Check both constraints: \$2(30) + 40 = 100 \le 100\$ (binding), \$30 + 2(40) = 110 \le 110\$ (binding) (exact match!).

      - *Calculator keys:* 50 × 30 = (1500); 40 × 40 = (1600); 1500 + 1600 = (3100).

<!-- -->

1.  **How it is asked:**

    - Finding \$x\$- and \$y\$-intercepts of a linear inequality (No-option / MCQ — repeated across cycles!): For \$5x + 2y \ge 30\$, \$x\$-intercept \$= 6\$, \$y\$-intercept \$= 15\$; for \$3x + 4y \ge 30\$, \$x\$-intercept \$= 10\$, \$y\$-intercept \$= 7.5\$. *(Past exam: bank.csv Rows 961, 964, 971, 978, A8.1, Dec 2022 & June 2023, [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2023-10-june/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2023-10-june/), [<u>https://youtu.be/Ku8P8KhZ41M</u>](https://youtu.be/Ku8P8KhZ41M) \[22:11\]).*

    - Standard maximisation constraint sign & representation (MCQ): Maximisation constraints use \<=; constraints are linear equations or inequalities. *(Past exam: bank.csv Rows 967, 968, A8.1, Dec 2021, [<u>https://ambitiousbaba.com/caiib-paper-1-abm-recollected-questions-30th-jan-2022/</u>](https://ambitiousbaba.com/caiib-paper-1-abm-recollected-questions-30th-jan-2022/)).*

    - Isoprofit line & non-negativity constraint (MCQ): Role of isoprofit lines and \$x, y \ge 0\$. *(Past exam: bank.csv Rows 972, 977, A8.1, Dec 2021, [<u>https://youtu.be/\_m0ZM7K-ARs</u>](https://youtu.be/_m0ZM7K-ARs) \[9:11\]).*

    - 2-question or 5-mark LPP Case Study (Case Study — 10 cycles!): Formulating constraints, finding feasible corner points, and computing max profit \$Z\$. *(Past exam: bank.csv Rows 958, 959, 962, A8.1, Dec 2021–Dec 2026, [<u>https://youtu.be/ImrKQaM6R4Y</u>](https://youtu.be/ImrKQaM6R4Y) \[12:01\]).*

2.  **Case:** **Branch Marketing-Budget Minimisation Caselet:** A branch must run at least 12 radio spots (\$x\$) and digital ads (\$y\$) satisfying Reach constraint \$2x + y \ge 20\$ and Leads constraint \$x + 3y \ge 25\$ (\$x, y \ge 0\$) at cost \$Z = 4x + 5y\$ (₹ thousand). Questions: (1) Find the intercepts of both lines ((10,0),(0,20) and (25,0),(0,8.33)). (2) Find the intersection corner (x = 7, y = 6). (3) Compare all 3 feasible corners ((0,20) → 100, (7,6) → 58, (25,0) → 100) to find minimum cost ₹58,000 at (7, 6).

3.  **Check before the script:** Fact row A8.1 \#1 cites eGyanKosh Unit-4.pdf (124550/3/Unit-4.pdf, unopened by checker per AB_status.md)—verify quote before scripting.

4.  **Homework:** Why can a bank not solve a 4-product loan-allocation LPP (\$x_1, x_2, x_3, x_4\$) using the Graphical Method, and what happens to a \<= constraint when we convert it into an = equation?

## Lesson A22b · Simplex method (A8.2 · 1 fact row)

1.  **Goal:** After this lesson, the officer can convert \<= constraints into standard form using slack variables, read a Simplex tableau to pick the entering variable (pivot column) and leaving variable (minimum positive ratio test), execute one pivot step, and recognise optimality and shadow prices.

2.  **Opening:** June 2026 CAIIB ABM put a full 5-mark Simplex case study on screen—asking candidates to add slack variables, identify the entering and leaving variables, and read the optimal tableau. We solve the *exact same* branch loan-mix problem from A22 by Simplex so you can see every tableau row mirror a corner of the graph!

3.  **Teaches, in order:**

    - **Warm-up (answers A22 homework):** A 2D graph handles only 2 decision variables (4 products need 4 dimensions!), so we use the algebraic **Simplex Method**—converting each \<= constraint into an = equation by adding a non-negative **slack variable** (\$s_i \ge 0\$, representing unused resource capacity).

    - **Recalls from earlier:** Objective function, constraints, corner points, and the A22 loan-mix LP (Max Z = 50x + 40y s.t. 2x + y \<= 100, x + 2y \<= 110).

    - **A8.2 Simplex Method (1 fact row):**

      1.  **Step 1 — Standard form:** Add a non-negative **slack variable** (\$s_i \ge 0\$, profit coefficient \$0\$) to every \<= constraint (e.g., \$2x + y + s_1 = 100\$). *(Briefly contrast: \>= subtracts a **surplus** variable and adds an **artificial** variable; = adds an artificial variable.)*

      2.  **Step 2 — Initial Simplex tableau:** Start at the origin corner (\$x = 0, y = 0\$), where basic variables are the slack variables (\$s_1 = 100, s_2 = 110\$, \$Z = 0\$). Compute net evaluation row \$z_j - c_j\$ (or \$c_j - z_j\$—teach both sign conventions explicitly so neither surprises the officer!).

      3.  **Step 3 — Entering variable (Pivot Column):** For maximisation, pick the column with the **most negative \$z_j - c_j\$** (equivalently, the **largest positive \$c_j - z_j\$**).

      4.  **Step 4 — Leaving variable (Pivot Row — Minimum Ratio Test):** Compute \$\text{Ratio} = \text{RHS} \div a\_{ij}\$ **ONLY for strictly positive pivot-column entries (\$a\_{ij} \> 0\$)**; the **smallest non-negative ratio** leaves the basis. Their intersection is the **Pivot Element**.

      5.  **Step 5 — Pivot & Row Elimination:** Divide the pivot row by the pivot element to make it 1; eliminate all other entries in the pivot column to 0 (New Row = Old Row − (Pivot Col Entry × New Pivot Row)).

      6.  **Step 6 — Optimality Test & Shadow Prices:** Stop (maximisation) when **all \$z_j - c_j \ge 0\$** (equivalently all \$c_j - z_j \le 0\$). The final \$z_j - c_j\$ values under the slack columns (\$s_1, s_2\$) are the **Shadow Prices** (extra profit per additional unit of each binding resource!).

4.  **Confusions:**

    - *Wrong belief:* "In the minimum ratio test, divide RHS by every number in the pivot column—including 0 or negative numbers." → *One-line test:* **NEVER** divide by 0 or a negative entry (\$a\_{ij} \le 0\$); ignore those rows completely!

    - *Wrong belief:* "A slack variable has a profit contribution in the objective function." → *One-line test:* Unused hours earn zero rupees—slack variables ALWAYS enter the objective function with coefficient **\$0\$**.

    - *Wrong belief:* "Mixing up the \$z_j - c_j\$ convention with the \$c_j - z_j\$ convention." → *One-line test:* Check the sign of \$x\$ in the initial tableau (when \$c_B = 0\$): if \$x\$ shows **\$-50\$**, the tableau uses \$z_j - c_j\$ (pick most negative; stop when all \$\ge 0\$); if \$x\$ shows **\$+50\$**, it uses \$c_j - z_j\$ (pick most positive; stop when all \$\le 0\$).

    - *Wrong belief:* "If all \$a\_{ij} \le 0\$ in the pivot column, the problem is infeasible." → *One-line test:* No positive ratio in the entering column means the variable can grow forever—the problem is **unbounded**, not infeasible.

5.  **Picture:** A 3-step visual staircase linking the A22 graph corners directly to the 3 Simplex tableaus: **Tableau 0** ((0, 0), \$Z = 0\$) → **Tableau 1** ((50, 0), \$Z = 2,500\$) → **Tableau 2** ((30, 40), \$Z = 3,100\$, all \$z_j - c_j \ge 0\$), with the pivot column shaded yellow, pivot row shaded blue, and pivot cell boxed in red.

6.  **Sums:**

    - **Kind 1 — Complete 2-Iteration Simplex Solution (matching A22 LP):**

      - *Problem:* Maximize \$Z = 50x + 40y + 0s_1 + 0s_2\$ subject to \$2x + y + s_1 = 100\$ and \$x + 2y + s_2 = 110\$ (\$x, y, s_1, s_2 \ge 0\$).

      - *Method 1 (Simplex Tableau, \$z_j - c_j\$ convention):*

        - **Initial Tableau:** Basic \$s_1 = 100, s_2 = 110\$; \$z_j - c_j = \[-50, -40, 0, 0\]\$; \$Z = 0\$.

          - Entering = **\$x\$** (most negative \$-50\$). Ratios: \$s_1: 100 \div 2 = \mathbf{50}\$ (min, leaves); \$s_2: 110 \div 1 = 110\$. Pivot \$= \mathbf{2}\$.

        - **Iteration 1:** New \$x\$-row \$= \[1, 0.5, 0.5, 0 \mid 50\]\$; New \$s_2\$-row \$= \[1, 2, 0, 1 \mid 110\] - 1 \times \[1, 0.5, 0.5, 0 \mid 50\] = \[0, 1.5, -0.5, 1 \mid 60\]\$.

          - \$c_B = \[50, 0\] \Rightarrow z_j = \[50, 25, 25, 0\]\$; \$z_j - c_j = \[0, \mathbf{-15}, 25, 0\]\$; \$Z = 2,500\$.

          - Entering = **\$y\$** (\$-15\$). Ratios: \$x: 50 \div 0.5 = 100\$; \$s_2: 60 \div 1.5 = \mathbf{40}\$ (min, leaves). Pivot \$= \mathbf{1.5}\$.

        - **Iteration 2 (Optimal):** New \$y\$-row \$= \[0, 1, -1/3, 2/3 \mid 40\]\$; New \$x\$-row \$= \[1, 0.5, 0.5, 0 \mid 50\] - 0.5 \times \[0, 1, -1/3, 2/3 \mid 40\] = \[1, 0, 2/3, -1/3 \mid 30\]\$.

          - \$c_B = \[50, 40\] \Rightarrow z_j = \[50, 40, 20, 10\]\$; \$z_j - c_j = \[\mathbf{0, 0, +20, +10}\] \ge 0 \Rightarrow\$ **OPTIMAL!**

          - Solution: **\$x = 30, y = 40, s_1 = 0, s_2 = 0, Z = \mathbf{3,100}\$** (₹31.00 lakh). Shadow prices: \$s_1 = ₹20\text{k/hr}\$, \$s_2 = ₹10\text{k/hr}\$.

      - *Method 2 (Duality / Shadow-price cross-check + A22 graph match):* Total resource value at shadow prices \$= (20 \times 100) + (10 \times 110) = 2,000 + 1,100 = \mathbf{3,100}\$ — matches primal \$Z = 3,100\$ and A22's graphical corner (30, 40)!

      - *Calculator keys:* 100 ÷ 2 = (50); 60 ÷ 1.5 = (40); 20 × 100 + 10 × 110 = (3100).

<!-- -->

1.  **How it is asked:**

    - Definition and purpose of a slack variable (MCQ / Numerical — 4+ sources!): Variable added to a \<= constraint to convert it into an equation, representing unused capacity. *(Past exam: bank.csv Rows 991, 993, 999, 1000, A8.2, Dec 2021–June 2026, [<u>https://youtu.be/z-\_k3BZnHFA</u>](https://youtu.be/z-_k3BZnHFA) \[11:28\], [<u>https://youtu.be/89qLOiuNKdU</u>](https://youtu.be/89qLOiuNKdU) \[5:43\]).*

    - 5-mark Simplex Case Study (Case Study — heavily tested in June 2026!): Identifying entering variable, leaving variable (departing variable), slack values, and steps of the Simplex process. *(Past exam: bank.csv Rows 990, 994, 995, 996, 997, 998, A8.2, June 2026 & Dec 2026, [<u>https://ambitiousbaba.com/caiib-abm-memory-based-questions-31-may-2026/</u>](https://ambitiousbaba.com/caiib-abm-memory-based-questions-31-may-2026/), [<u>https://youtu.be/b4NBTfmKM1M</u>](https://youtu.be/b4NBTfmKM1M) \[53:44\], [<u>https://youtu.be/oC-m6SDMgZM</u>](https://youtu.be/oC-m6SDMgZM) \[10:54\]).*

2.  **Case:** **One-Step Simplex Tableau Reading Caselet (June 2026 Exam Style):** Given an intermediate maximisation tableau with basic variables \$s_1\$ (RHS = 80, col \$x_1 = 4\$, col \$x_2 = 2\$) and \$s_2\$ (RHS = 90, col \$x_1 = 3\$, col \$x_2 = 5\$), and net row \$z_j - c_j = \[-60, -45, 0, 0\]\$. Questions: (1) Which variable enters (\$x_1\$, most negative \$-60\$)? (2) Compute both ratios (\$80/4 = 20\$ vs \$90/3 = 30\$) and identify the departing variable (\$s_1\$). (3) What is the pivot element (4) and the new RHS of \$x_1\$ (80 / 4 = 20)?

3.  **Check before the script:** Fact row A8.2 \#1 cites eGyanKosh Unit-6.pdf (29589/1/Unit-6.pdf, unopened by checker per AB_status.md)—verify quote before scripting.

4.  **Homework:** In a Simplex maximisation tableau where the entering column has entries a_1 = -2 (RHS 40) and a_2 = +5 (RHS 100), which row leaves the basis and what is the minimum ratio?

## Lesson A23 · Simulation (A9.1, A9.2 · 2 fact rows)

1.  **Goal:** After this lesson, the officer can explain Monte Carlo simulation vs deterministic models, build non-overlapping two-digit random-number intervals from a probability table, run a multi-day simulation trial, and compute simulated average demand and profit on the basic calculator.

2.  **Opening:** Your branch wants to decide how many gold-loan appraisal kits (or cash packets) to stock each morning when daily customer demand bounces randomly between 10, 20, 30, and 40 packets. No clean closed-form formula fits complex queues and random arrivals—so Monte Carlo Simulation lets you rehearse 5 or 100 virtual days using random numbers before spending a single rupee.

3.  **Teaches, in order:**

    - **Warm-up (answers A22b homework):** Ignore a_1 = -2 (never divide by a negative entry!); the only valid ratio is 100 ÷ 5 = 20, so **Row 2 leaves** with ratio **20**.

    - **Recalls from earlier:** Probability distribution tables (\$\sum P(x) = 1\$) and Expected Value \$E(X)\$ (A10), and Cumulative Frequency (A02).

    - **A9.1 Simulation Exercise (1 fact row):**

      1.  **5-Step Monte Carlo Simulation Procedure:**

          - Step 1: Define the uncertain variable(s) (e.g., daily customer demand or teller arrival time).

          - Step 2: Assign probabilities \$P(x)\$ (from historical frequency / total) and compute **Cumulative Probability** (ending at 1.00).

          - Step 3: Assign **non-overlapping random-number intervals** (00–99 for 2-digit numbers, or 01–100—check which convention the exam table uses!). Example for 00–99: if \$P = 0.20\$, assign 00–19 (20 numbers, ending at \$20 - 1 = 19\$); next \$P = 0.35\$ (cum 0.55) gets 20–54.

          - Step 4: Map each given random number into its matching outcome across \$N\$ simulated days/trials.

          - Step 5: Compute the simulated average \$\frac{1}{N}\sum X_i\$ (and profit/cost if asked).

    - **A9.2 Simulation Methodology (1 fact row):**

      1.  **What-if stochastic modeling vs deterministic modeling:** Deterministic models assume fixed inputs and yield one exact answer (like LP in A22); **Stochastic (Monte Carlo) simulation** incorporates random variability to test "what-if" scenarios when analytical math is intractable (queues, ATM cash buffers, branch staffing, credit-portfolio stress tests).

      2.  **Advantages & Limitations:** Safe, inexpensive experimentation without disrupting live branch operations; compresses months into minutes. **Limitation:** Simulation does **NOT** produce an exact mathematical optimum (unlike LP)—it evaluates only the policies you test, and results depend on sample size \$N\$ and input-probability quality.

<!-- -->

1.  **Confusions:**

    - *Wrong belief:* "For probabilities 0.20 and 0.35, assign two-digit random numbers 00–20 and 20–55." → *One-line test:* Count the integers in 00–20—that is **21** numbers, and 20 is **double-counted**! Always use non-overlapping ranges: **00–19** (20 numbers) and **20–54** (35 numbers).

    - *Wrong belief:* "Simulation finds the guaranteed mathematically optimal solution like Linear Programming." → *One-line test:* LP **optimises**; Simulation is a **"what-if" descriptive tool** that estimates average performance for a policy you choose.

    - *Wrong belief:* "In a 5-day simulation, the simulated mean must always equal the theoretical expected value \$E(X)\$." → *One-line test:* Short runs fluctuate randomly around \$E(X)\$; only as the number of trials \$N\$ grows large does the simulated average converge toward \$E(X)\$.

    - *Wrong belief:* "When an exam uses 01–100 (with 00 representing 100), a probability of 0.20 gets 00–19." → *One-line test:* Check whether the problem starts at 00 (00–19) or 01 (01–20)—both give exactly 20 numbers; never mix the two!

2.  **Picture:** A 5-step **Monte Carlo Loop** (Historical Freq → Prob P(x) → Cumulative Prob → Non-overlapping 00–99 Buckets → Feed Random Numbers → Simulated Days & Average) with a red warning magnifying glass zoomed onto 00–19 \| 20–54 (no overlap!).

3.  **Sums:**

    - **Kind 1 — 5-Day Monte Carlo Branch Demand Simulation:**

      - *Problem:* Daily demand for branch gold-loan packets follows: 10 (\$P = 0.20\$), 20 (\$P = 0.35\$), 30 (\$P = 0.30\$), 40 (\$P = 0.15\$). Using 00–99 random-number tags and 5 random numbers 14, 62, 45, 91, 28, simulate 5 days of demand and compare the simulated average against theoretical \$E(X)\$.

      - *Method 1 (Tag table + 5-day simulation):*

        - Cumulative probabilities & non-overlapping 00–99 intervals:

          - 10 (\$0.20\$, cum \$0.20\$) \$\to\$ **00–19**

          - 20 (\$0.35\$, cum \$0.55\$) \$\to\$ **20–54**

          - 30 (\$0.30\$, cum \$0.85\$) \$\to\$ **55–84**

          - 40 (\$0.15\$, cum \$1.00\$) \$\to\$ **85–99**

        - Map 5 random numbers: 14 → 10, 62 → 30, 45 → 20, 91 → 40, 28 → 20.

        - Total simulated demand \$= 10 + 30 + 20 + 40 + 20 = 120\$; Simulated 5-day average \$= 120 \div 5 = \mathbf{24.00}\$ packets/day.

      - *Method 2 (Theoretical Expected Value check):* \$E(X) = (10 \times 0.20) + (20 \times 0.35) + (30 \times 0.30) + (40 \times 0.15) = 2.0 + 7.0 + 9.0 + 6.0 = \mathbf{24.00}\$ packets/day (in this 5-day draw, simulated average matches \$E(X)\$ exactly!).

      - *Calculator keys:* 10 + 30 + 20 + 40 + 20 = ÷ 5 = (24).

<!-- -->

1.  **How it is asked:**

    - 5-mark Simulation Case Study with random numbers (Case Study — 7 cycles, Dec 2020–Dec 2026!): Building probability = frequency / total, cumulative probability, random-number intervals, mapping 10 random numbers, and computing mean sales and profit (e.g., perishable item cost ₹40, price ₹50, profit ₹10/unit → 10-day demand 295, mean 29.5, profit ₹2,950). *(Past exam: bank.csv Rows 1002, 1007, 1008, 1014, 1015, 1016, A9.1, June 2023–Dec 2026, [<u>https://youtu.be/LBszBdVH0Vc</u>](https://youtu.be/LBszBdVH0Vc) \[2:04\], [<u>https://youtu.be/2zIDbWYa6sE</u>](https://youtu.be/2zIDbWYa6sE) \[36:26\], [<u>https://youtu.be/3cFyZHXF8Ms</u>](https://youtu.be/3cFyZHXF8Ms) \[52:24\]).*

    - Definition & "What-if" model theory (MCQ): Identifying simulation as a stochastic "what-if" experimentation technique (not an optimisation tool). *(Past exam: bank.csv Rows 1004, 1006, A9.1, Dec 2020–Dec 2026, [<u>https://youtu.be/z-\_k3BZnHFA</u>](https://youtu.be/z-_k3BZnHFA) \[22:23\], [<u>https://youtu.be/2zIDbWYa6sE</u>](https://youtu.be/2zIDbWYa6sE) \[13:50\]).*

2.  **Case:** **Perishable Branch Cheque-Book / Prepaid-Card Stocking Caselet:** A branch stocks 25 prepaid travel cards daily (profit ₹100 per card sold, ₹40 holding/expiry loss per unsold card). Using the 5-day simulated demands \[10, 30, 20, 40, 20\] from Sum 1 (actual sales capped at stock 25: \[10, 25, 20, 25, 20\], unsold \[15, 0, 5, 0, 5\]): Questions: (1) Total cards sold (100) and total unsold (25). (2) Net 5-day profit (100 × 100 − 25 × 40 = ₹10,000 − ₹1,000 = ₹9,000, average ₹1,800/day). (3) Why is testing stock = 25 vs stock = 30 a classic simulation "what-if" decision?

3.  **Check before the script:** Both fact rows (A9.1 \#1 and A9.2 \#1) cite eGyanKosh Unit-4.pdf (124550/3/Unit-4.pdf, unopened by checker per AB_status.md)—verify quotes before scripting. Per gemini_ABM_FACTS_AB_r1.md §4 ("No Source Yet"), verify one primary source for the explicit deterministic-vs-stochastic comparison table and simulation limitations list before scripting A9.2.

4.  **Homework:** In a 00–99 random-number table where an event has probability 0.15 and prior cumulative probability was 0.40, what exact two-digit random-number interval do you assign to this event? *(Answer for self-check in Module A Revision: 40–54, exactly 15 numbers.)*

# Module A Order Review

Checked every lesson from **A01 to A23 (including A22b)** for forward dependencies (whether any lesson relies on a concept taught later) and topic cohesion:

1.  **Overall Sequence (A1 → A3 → A6 → A2 → A7 → A4 → A5 → A8 → A9) — PASS (zero broken prerequisites):**

    - Putting **Unit A6 (Probability, A09–A13)** *before* **Unit A2 (Sampling, A14–A15)** and **Unit A7 (Estimation, A16–A17)** is strictly better than the official syllabus order (A1, A2, A3, A4, A5, A6, A7, A8, A9): A14–A15 (Sampling Distributions & CLT) and A17 (Confidence Intervals) cannot be understood without Normal Distribution and the \$Z\$-table (A12).

    - Putting **Unit A3 (Averages & Dispersion, A03–A08)** right after **Unit A1 (A01–A02)** ensures Mean, SD, Variance scaling, and Skewness/Kurtosis are mastered before Random Variables (A10), Binomial/Poisson (A11), and Correlation/Regression (A18–A19).

    - Putting **Unit A4 (Correlation & Regression, A18–A19)** right before **Unit A5 (Time Series, A20–A21)** means Least-Squares Trend (\$Y = a + bX\$ in A20) directly reuses the regression slope/intercept mechanics already mastered in A19.

    - **A22 (Graphic Approach)** and **A22b (Simplex Method)** are already properly split by topic (2D geometric method vs algebraic tableau method), and **A23 (Simulation)** closes the module cleanly using probability tables from A10.

2.  **One Minor Nuance (Optional, No Mandatory Reorder):**

    - **A13 (A6.9 Credit Risk, A6.10 Value at Risk, A6.11 Option Valuation)** sits right after A12 (Normal Distribution), which works well because VaR directly applies the one-tailed normal \$Z\$-score just taught in A12, and EL applies expectation from A10. No forward dependency exists—keep A13 in its current slot (A13) so Unit A6 stays intact.

3.  **Splits Proposed:** **None.** Every lesson groups tightly related sub-topics; A8.1 and A8.2 are already separated into A22 and A22b. Do not split any other lesson (never split for length).

# Complete 56-Sub-Topic Coverage Table (Module A)

Every official sub-topic name below is **exact** as in coverage.csv (including the space in A2.4 Sampling from Non- Normal Populations). All **56 official sub-topics** and all **92 fact rows** from gemini_ABM_FACTS_AB_r1.md land in exactly one lesson (zero missing). Bank question counts show both raw bank.csv rows tagged to each sub-topic (total **1,020**) and deduplicated asked_questions from coverage.csv (total **678**).

| **sub-topic**                                                 | **lesson**                           | **number of fact rows** | **number of bank questions served**           |
|---------------------------------------------------------------|--------------------------------------|-------------------------|-----------------------------------------------|
| A1.1 Importance of Statistics                                 | A01                                  | 1                       | 9 (7 in coverage.csv)                         |
| A1.2 Functions of Statistics                                  | A01                                  | 1                       | 13 (11 in coverage.csv)                       |
| A1.3 Limitation or Demerits of Statistics                     | A01                                  | 1                       | 21 (19 in coverage.csv)                       |
| A1.4 Definitions                                              | A01                                  | 7                       | 19 (13 in coverage.csv)                       |
| A1.5 Collection of Data                                       | A02                                  | 1                       | 5 (3 in coverage.csv)                         |
| A1.6 Classification and Tabulation                            | A02                                  | 1                       | 7 (2 in coverage.csv)                         |
| A1.7 Frequency Distribution                                   | A02                                  | 3                       | 39 (25 in coverage.csv)                       |
| A2.1 Random Sampling                                          | A14                                  | 4                       | 40 (27 in coverage.csv)                       |
| A2.2 Sampling Distributions                                   | A14                                  | 1                       | 42 (30 in coverage.csv)                       |
| A2.3 Sampling from Normal Populations                         | A15                                  | 1                       | 5 (4 in coverage.csv)                         |
| A2.4 Sampling from Non- Normal Populations                    | A15                                  | 1                       | 15 (11 in coverage.csv)                       |
| A2.5 Central Limit Theorem                                    | A15                                  | 1                       | 11 (5 in coverage.csv)                        |
| A2.6 Finite Population Multiplier                             | A15                                  | 1                       | 17 (12 in coverage.csv)                       |
| A3.1 Arithmetic Mean                                          | A03                                  | 2                       | 68 (45 in coverage.csv)                       |
| A3.2 Combined Arithmetic Mean                                 | A03                                  | 1                       | 22 (18 in coverage.csv)                       |
| A3.3 Geometric Mean                                           | A04                                  | 2                       | 36 (25 in coverage.csv)                       |
| A3.4 Harmonic Mean                                            | A04                                  | 2                       | 27 (18 in coverage.csv)                       |
| A3.5 Median and Quartiles                                     | A05                                  | 2                       | 27 (18 in coverage.csv)                       |
| A3.6 Mode                                                     | A05                                  | 2                       | 37 (22 in coverage.csv)                       |
| A3.7 Introduction to Measures of Dispersion                   | A06                                  | 1                       | 8 (3 in coverage.csv)                         |
| A3.8 Range and Coefficient of Range                           | A06                                  | 1                       | 6 (2 in coverage.csv)                         |
| A3.9 Quartile Deviation and Coefficient of Quartile Deviation | A06                                  | 2                       | 8 (5 in coverage.csv)                         |
| A3.10 Standard Deviation and Coefficient of Variation         | A07                                  | 3                       | 36 (23 in coverage.csv)                       |
| A3.11 Skewness and Kurtosis                                   | A08                                  | 4                       | 16 (9 in coverage.csv)                        |
| A4.1 Scatter Diagrams                                         | A18                                  | 1                       | 20 (14 in coverage.csv)                       |
| A4.2 Correlation                                              | A18                                  | 4                       | 50 (27 in coverage.csv)                       |
| A4.3 Regression                                               | A19                                  | 1                       | 39 (25 in coverage.csv)                       |
| A4.4 Standard Error of Estimate                               | A19                                  | 1                       | 8 (5 in coverage.csv)                         |
| A5.1 Variations in Time Series                                | A20                                  | 3                       | 23 (18 in coverage.csv)                       |
| A5.2 Trend Analysis                                           | A20                                  | 4                       | 31 (22 in coverage.csv)                       |
| A5.3 Cyclical Variation                                       | A20                                  | 2                       | 13 (11 in coverage.csv)                       |
| A5.4 Seasonal Variation                                       | A21                                  | 2                       | 17 (11 in coverage.csv)                       |
| A5.5 Irregular Variation                                      | A21                                  | 1                       | 1 (1 in coverage.csv)                         |
| A5.6 Forecasting Techniques                                   | A21                                  | 3                       | 11 (4 in coverage.csv)                        |
| A6.1 Mathematical Definition of Probability                   | A09                                  | 1                       | 34 (26 in coverage.csv)                       |
| A6.2 Conditional Probability                                  | A09                                  | 3                       | 18 (13 in coverage.csv)                       |
| A6.3 Random Variable                                          | A10                                  | 1                       | 11 (8 in coverage.csv)                        |
| A6.4 Probability Distribution of Random Variable              | A10                                  | 1                       | 8 (4 in coverage.csv)                         |
| A6.5 Expectation and Standard Deviation                       | A10                                  | 1                       | 6 (5 in coverage.csv)                         |
| A6.6 Binomial Distribution                                    | A11                                  | 1                       | 17 (12 in coverage.csv)                       |
| A6.7 Poisson Distribution                                     | A11                                  | 1                       | 10 (8 in coverage.csv)                        |
| A6.8 Normal Distribution                                      | A12                                  | 1                       | 17 (9 in coverage.csv)                        |
| A6.9 Credit Risk                                              | A13                                  | 1                       | 8 (6 in coverage.csv)                         |
| A6.10 Value at Risk                                           | A13                                  | 1                       | 5 (4 in coverage.csv)                         |
| A6.11 Option Valuation                                        | A13                                  | 1                       | 0 (0 in coverage.csv)                         |
| A7.1 Estimates                                                | A16                                  | 1                       | 27 (13 in coverage.csv)                       |
| A7.2 Estimator and Estimates                                  | A16                                  | 1                       | 11 (6 in coverage.csv)                        |
| A7.3 Point Estimates                                          | A16                                  | 1                       | 12 (4 in coverage.csv)                        |
| A7.4 Interval Estimates                                       | A17                                  | 1                       | 4 (4 in coverage.csv)                         |
| A7.5 Interval Estimates and Confidence Intervals              | A17                                  | 1                       | 11 (11 in coverage.csv)                       |
| A7.6 Interval Estimates of the Mean from Large Samples        | A17                                  | 1                       | 2 (1 in coverage.csv)                         |
| A7.7 Interval Estimates of the Proportion from Large Samples  | A17                                  | 1                       | 8 (6 in coverage.csv)                         |
| A8.1 Graphic Approach                                         | A22                                  | 1                       | 32 (23 in coverage.csv)                       |
| A8.2 Simplex Method                                           | A22b                                 | 1                       | 12 (10 in coverage.csv)                       |
| A9.1 Simulation Exercise                                      | A23                                  | 1                       | 18 (9 in coverage.csv)                        |
| A9.2 Simulation Methodology                                   | A23                                  | 1                       | 2 (1 in coverage.csv)                         |
| **TOTAL (56 sub-topics)**                                     | **24 lessons (A01–A23, incl. A22b)** | **92**                  | **1,020 bank.csv rows (678 in coverage.csv)** |

# Bank Questions No Module A Lesson Answers

The following rows tagged under Module A in bank.csv fall **outside** the 56 official Module A sub-topics (or are mis-filed from other modules / old pre-2023 syllabus / garbled single-word recalls), so no Module A lesson teaches them in full:

| **bank.csv Row** | **Tagged ID** | **Cycle(s)** | **Question Summary**                                                                          | **Source URL**                                                                                                                                        | **Why No Module A Lesson Answers It**                                                                                                                                          |
|------------------|---------------|--------------|-----------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 3                | A1.1          | 2025-12      | Case study reported as "LSD Case Study"                                                       | [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2025-30-november/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2025-30-november/) | Garbled / ambiguous recall (Least Significant Difference / Latin Square Design or acronym typo); not in official Module A syllabus.                                            |
| 54               | A1.4          | 2021-12      | Technical competencies, leadership attributes, interpersonal skills, and job knowledge in HRM | (old syllabus recall in bank.csv)                                                                                                                     | Mis-filed Module B (HRM) question—belongs in Module B (B5.4 / B12).                                                                                                            |
| 55               | A1.4          | —            | Question on locus of control (Q36)                                                            | (old syllabus recall in bank.csv)                                                                                                                     | Mis-filed Module B (HRM personality) question—belongs in Module B (B3.1 / B06).                                                                                                |
| 140              | A2.1          | 2022-12      | Compound interest, sampling methods, and controlling/monitoring                               | (old syllabus recall in bank.csv)                                                                                                                     | Sampling part is served by A14, but **compound interest** is old pre-2023 syllabus (moved to JAIIB AFM) and **controlling/monitoring** belongs to Module C/D.                  |
| 515              | A3.10         | —            | Between-group and within-group variation (Q28)                                                | (old syllabus recall in bank.csv)                                                                                                                     | **ANOVA** decomposition—outside the 56 official Module A sub-topics.                                                                                                           |
| 945              | A7.5          | 2026-06      | Rejecting a true null hypothesis is called what type of error? (Type I error)                 | [<u>https://youtu.be/s23ojB-0Qj0</u>](https://youtu.be/s23ojB-0Qj0) \[4:41\]                                                                          | **Hypothesis testing** (Type I / Type II errors) is not an official Module A sub-topic (can be added as a 1-card exam bonus note in A17 if desired, since June 2026 asked it). |
| 947              | A7.5          | —            | What does ANOVA (Analysis of Variance) test?                                                  | [<u>https://youtu.be/ePoj7r1vCas</u>](https://youtu.be/ePoj7r1vCas) \[3:05\]                                                                          | **ANOVA / F-test** is outside the 56 official Module A sub-topics.                                                                                                             |
| 960              | A8.1          | 2026-12      | Question on the assignment problem                                                            | [<u>https://www.oliveboard.in/blog/caiib-abm-exam-analysis/</u>](https://www.oliveboard.in/blog/caiib-abm-exam-analysis/)                             | **Assignment Problem (Hungarian method)** is a specialised LP extension not listed under A8.1 (Graphic) or A8.2 (Simplex).                                                     |
| 966              | A8.1          | 2024-12      | Question reported as "Substitution"                                                           | [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2024-24-november/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2024-24-november/) | Single-word recall without context (could be algebraic substitution in LP or old-syllabus economics substitution effect).                                                      |
| 969              | A8.1          | 2023-06      | Question reported as "SRY Assign" (likely assignment/LP)                                      | [<u>https://www.bankersadda.com/caiib-abm-exam-analysis-2023-10-june/</u>](https://www.bankersadda.com/caiib-abm-exam-analysis-2023-10-june/)         | Garbled recall; if Assignment Problem, outside A8.1/A8.2.                                                                                                                      |
| 1006             | A9.1          | 2026-12      | Question on NPA definition and Simulation theory (What-if model)                              | [<u>https://youtu.be/2zIDbWYa6sE</u>](https://youtu.be/2zIDbWYa6sE) \[13:50\]                                                                         | Simulation half is answered in A23; **NPA definition** half belongs to Module C (C8.1 / C25).                                                                                  |
| 1013             | A9.1          | 2020-12      | Question on annuity and question on simulation                                                | [<u>https://youtu.be/FZ8UTMbwFu4</u>](https://youtu.be/FZ8UTMbwFu4) \[2:02\]                                                                          | Simulation half is answered in A23; **annuity / TVM** was pre-2023 old syllabus (moved to JAIIB AFM).                                                                          |

*(Note: Numerous other rows in bank.csv are mis-tagged within Module A—for example, probability rows under A1.2/A2.1/A4.1, regression rows under A6.3/A6.6, or FPM rows under A7.1. All of those ARE answered by their proper Module A lesson and are cited by content across Parts 1–3.)*
