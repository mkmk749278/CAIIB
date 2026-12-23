# A17 · Facts, Bank Coverage, Double-Checked Sums, Blind Listening Pass & Uncertainties (Part 2)

Companion to: from_gemini_ABM_SCRIPT_A17_r1.md (114 lines, 3,710 spoken words, 0 lint issues).

## 1. Opened Primary Sources (Read in Full)

1.  **IGNOU — *Unit 7: Interval Estimation for One Population***  
    > URL: https://egyankosh.ac.in/bitstream/123456789/20546/1/Unit-7.pdf

    - **§7.1–7.2 (Definition & Interpretation)**: Confidence interval $[T_1, T_2]$ with confidence coefficient $1 - alpha$; repeated-sampling interpretation (in 100 random samples of size $n$, roughly $100(1-alpha)$ intervals capture the fixed true parameter $mu$; it is NOT a probability that a moving $mu$ lies inside a single already-calculated interval); interval length $L = T_2 - T_1$.

    - **§7.4 & Table 7.1 (Mean CI & Critical $Z$ Values)**: Two-sided critical values: 90% → $z = 1.645$ (5% each tail), 95% → $z = 1.96$ (2.5% each tail), 98% → $z = 2.33$, 99% → $z = 2.58$ (2.576; 0.5% each tail). Known $sigma$ uses $bar{x} pm z_{alpha/2}(sigma/sqrt{n})$; unknown $sigma$ uses $t$-distribution ($df = n - 1$) for small samples ($n < 30$) and $z$ with sample $s$ for large samples ($n ge 30$).

    - **§7.5 (Proportion CI)**: $hat{p} pm z_{alpha/2}sqrt{hat{p}(1-hat{p})/n}$.

    - **§7.9 (Sample Size Determination)**: $n = z^2sigma^2/E^2$ for mean and $n = z^2 p(1-p)/E^2$ for proportion; use conservative $p = 0.5$ when no prior estimate exists; always round $n$ UP to the next whole integer.

2.  **IGNOU — *Unit 13: Interval Estimation for Proportions***  
    > URL: https://egyankosh.ac.in/bitstream/123456789/105666/3/Unit-13.pdf

    - **§13.2 (Large-Sample Proportion CI)**: Standard error $text{SE}(hat{p}) = sqrt{hat{p}(1-hat{p})/n}$, large-sample normality conditions ($np > 15$ and $n(1-p) > 15$).

    - **§13.4 (Sample Size for Mean & Proportion)**: Derives $n = (zsigma/E)^2$ and $n = z^2 pq/E^2$, explicitly emphasizing rounding UP to the next integer so the target margin of error $E$ is never exceeded.

## 2. Full bank.csv Coverage Table (A7.4–A7.7 + Mis-Tagged CI Rows)

| **Bank Row**            | **Sub-topic**      | **Past Exam Pattern / Core Requirement**                                                                                | **Covered In Script**             |
|-------------------------|--------------------|-------------------------------------------------------------------------------------------------------------------------|-----------------------------------|
| 582, 649, 935           | A4.2 / A4.4 / A7.4 | 68.3% CI ($pm 1text{ SE}$) for population mean (fresh numbers used; avoided TV-ad numbers n=125, mean=3250, SD=615) | N033, N036–N041                   |
| 583, 584                | A4.2               | 90% CI ($z = 1.645$) and general interval estimation                                                                  | N028–N030, N041                   |
| 673                     | A5.1               | 95.5% CI ($pm 2text{ SE}$) with finite-population multiplier (FPC)                                                  | N033–N035, N044                   |
| 798                     | A6.2               | Normal curve area for $z = pm 1.96$ (95%) and $pm 2.58$ (99%)                                                     | N028–N030                         |
| 834                     | A6.6               | 95% confidence level recall                                                                                             | N029, N035                        |
| 919, 924, 929           | A7.2 / A7.3        | General $text{Point Estimate} pm z cdot text{SE}$ skeleton and point vs interval case study                       | N003–N004, N010–N011              |
| 933, 936, 937, 944, 949 | A7.4 / A7.5 / A7.6 | 4–5 question case study on SE, $z$-factor, lower/upper limits, interval width                                         | N089–N104 (Rajahmundry 5-Q case)  |
| 934, 941, 943           | A7.4 / A7.5        | 95% CI where $z = 1.96$ is NOT given in the question                                                                  | N027–N030, N095–N096              |
| 938, 939                | A7.5               | Effect of raising confidence (90% → 95%) on width (wider) and SE (unchanged)                                            | N018–N022, N097–N098              |
| 940, 942                | A7.5               | Exact confidence level for $pm 2text{ SE}$ = **95.5%** (95.44%)                                                     | N033–N035                         |
| 945                     | A7.5               | Rejecting a true null hypothesis = **Type I error** ($alpha$) vs Type II error ($beta$)                           | N084–N088 (dedicated 1-card item) |
| 946                     | A7.5               | Small sample $n = 25$ with known $sigma$ vs unknown $sigma$ ($z$ vs $t$-distribution)                       | N045–N046, N051–N052              |
| 956                     | A7.7               | 95% CI for population proportion ($hat{p} pm zsqrt{hat{p}hat{q}/n}$)                                             | N053–N064, N099–N101              |

## 3. Double-Checked Sums (Python-Verified, 2 Independent Methods, 8-Function Calculator Keys)

All calculations verified on basic 8-function exam calculator (+ − × ÷ % √, no brackets, no x²).

1.  **Warm-up (A16 Homework Answer — N003–N004)**: $n = 64$, $bar{x} = ₹45text{L}$, $sigma = ₹16text{L}$.

    - Method 1: $text{SE} = 16 div sqrt{64} = 16 div 8 = ₹2.00text{L}$.

    - Method 2: $sqrt{16^2 / 64} = sqrt{256/64} = sqrt{4} = ₹2.00text{L}$.

    - Keys: 16 ÷ 64 √ = → 2.

2.  **Sum 1 — Teacher Mean CI: 90%, 95%, 99% & $pm 2text{ SE}$ (Gomti Bank SME Loans — N036–N041)**: $bar{x} = 45$, $text{SE} = 2.00$.

    - 90% ($z = 1.645$): $E = 3.29 Rightarrow [41.71, 48.29]$, width $6.58$. Check: $(41.71+48.29)/2 = 45.00$, $(48.29-41.71)/2 = 3.29$.

    - 95% ($z = 1.96$): $E = 3.92 Rightarrow [41.08, 48.92]$, width $7.84$. Check: $(41.08+48.92)/2 = 45.00$, $(48.92-41.08)/2 = 3.92$.

    - 99% ($z = 2.58$): $E = 5.16 Rightarrow [39.84, 50.16]$, width $10.32$. Check: $(39.84+50.16)/2 = 45.00$, $(50.16-39.84)/2 = 5.16$.

    - Keys (95%): 2 × 1.96 = (3.92), 45 - 3.92 = (41.08), 45 + 3.92 = (48.92).

3.  **Sum 2 — Learner Mean CI (Gold Loans — N047–N050)**: $n = 100$, $bar{x} = ₹60,000$, $sigma = ₹15,000$, 95% ($z = 1.96$).

    - Method 1: $text{SE} = 15,000 div sqrt{100} = 1,500$; $E = 1.96 times 1,500 = 2,940 Rightarrow [₹57,060, ₹62,940]$.

    - Method 2: Midpoint $(57,060 + 62,940)/2 = 60,000$; half-width $(62,940 - 57,060)/2 = 2,940$.

    - Keys: 15 ÷ 100 √ = (1.5), × 1.96 = (2.94).

4.  **Sum 3 — Teacher Proportion CI (KYC Audit — N053–N059)**: $n = 200$, $x = 40$, 95% ($z = 1.96$).

    - Method 1: $hat{p} = 0.20, hat{q} = 0.80$; $text{SE} = sqrt{0.20 times 0.80 div 200} = sqrt{0.0008} = 0.028284$; $E = 1.96 times 0.028284 = 0.055437 Rightarrow [14.46%, 25.54%]$.

    - Method 2: $sqrt{0.16}/sqrt{200} = 0.40/14.142136 = 0.028284 Rightarrow E = 0.0554$.

    - Keys: 0.2 × 0.8 ÷ 200 = √ × 1.96 = (0.055437).

5.  **Sum 4 — Learner Proportion CI (Debit Cards — N060–N064)**: $n = 400$, $x = 256$, 95% ($z = 1.96$).

    - Method 1: $hat{p} = 0.64, hat{q} = 0.36$; $text{SE} = sqrt{0.64 times 0.36 div 400} = sqrt{0.000576} = 0.024$ (exact); $E = 1.96 times 0.024 = 0.04704 Rightarrow [59.30%, 68.70%]$.

    - Method 2: $(0.8 times 0.6)/20 = 0.48/20 = 0.024$.

    - Keys: 0.64 × 0.36 ÷ 400 = √ × 1.96 = (0.04704).

6.  **Sum 5 — Teacher Required Sample Size (Mean & Proportion — N066–N073)**:

    - Mean ($sigma = 16, E = 2.50, z = 1.96$): $(1.96 times 16 div 2.5)^2 = 12.544^2 = 157.3519 Rightarrow mathbf{158}$ (round UP). Method 2: $(3.8416 times 256)/6.25 = 157.3519$.

    - Proportion (worst-case $p = q = 0.50, E = 0.04, z = 1.96$): $(1.96 times 0.5 div 0.04)^2 = 24.5^2 = 600.25 Rightarrow mathbf{601}$ (round UP). Method 2: $(3.8416 times 0.25)/0.0016 = 600.25$.

    - Keys: 1.96 × 0.5 ÷ 0.04 = × = (600.25 → 601).

7.  **Sum 6 — Learner Required Sample Size (Teller Waiting Time — N074–N076)**: $sigma = 6, E = 1.5, z = 1.96$.

    - Method 1: $(1.96 times 6 div 1.5)^2 = 7.84^2 = 61.4656 Rightarrow mathbf{62}$ (round UP).

    - Method 2: $(3.8416 times 36)/2.25 = 61.4656$.

    - Keys: 1.96 × 6 ÷ 1.5 = × = (61.4656 → 62).

8.  **Sum 7 — Backwards from $[L, U]$ (Teacher & Learner — N077–N083)**:

    - Teacher $[28, 36]$: $bar{x} = (28+36)/2 = 32$, $E = (36-28)/2 = 4$. Check: $32 pm 4 = [28, 36]$.

    - Learner $[54%, 66%]$: $hat{p} = (54+66)/2 = 60%$, $E = (66-54)/2 = 6%$. Check: $60 pm 6 = [54, 66]$.

9.  **Case Study — Godavari Commercial Bank, Rajahmundry (N089–N104)**:

    - Q1: $text{SE}(bar{x}) = 12 div sqrt{64} = 12 div 8 = ₹1.50text{L}$.

    - Q2: 95% CI: $E = 1.96 times 1.50 = ₹2.94text{L} Rightarrow [₹47.06text{L}, ₹52.94text{L}]$.

    - Q3: 99% CI: SE unchanged ($₹1.50text{L}$), width increases, $E = 2.58 times 1.50 = ₹3.87text{L} Rightarrow [₹46.13text{L}, ₹53.87text{L}]$.

    - Q4: $hat{p} = 260 div 400 = 0.65$; $text{SE} = sqrt{0.65 times 0.35 div 400} = 0.023848$; $E = 1.96 times 0.023848 = 0.046743 Rightarrow [60.33%, 69.67%]$.

    - Q5: $n = (1.96 times 0.50 div 0.02)^2 = 49^2 = mathbf{2,401}$ (exact integer).

10. **A17 Homework (for A18 to open with — N113)**: 95% CI $[₹38text{L}, ₹46text{L}]$ → $bar{x} = (38+46)/2 = ₹42text{L}$, $E = (46-38)/2 = ₹4text{L}$.

## 4. Blind Listening Pass Log (Self-Audit)

- **Format & Hygiene**: 114 spoken lines (N001–N114), 3,710 spoken words, 0 digits in spoken text, 0 bold in spoken text, 0 banned phrases, 0 researcher names, 0 years in spoken lines, holds exclusively inside > ... cue lines.

- **Counts**: "The near miss is" = 1 (limit ≤ 1); "past exam" = 3 (limit ≤ 4).

- **Chain Continuity**: Opens by answering A16's exact SME loan homework (N002–N004); closes with A17's exact plan homework (N113).

- **Pacing & Listener Load**: Every formula taught with a teacher worked sum followed immediately by a learner pause sum using basic 8-function calculator steps; exact square root (0.024) chosen for learner proportion pause (N061–N064) to keep mental load crisp without frustration; Type I vs Type II error cleanly isolated on one dedicated card (N084–N088).

## 5. Uncertainties

- None. Both primary IGNOU textbooks (Unit 7 and Unit 13) were opened and read in full, all 10 sums were verified twice in Python, and all bank.csv rows for A7.4–A7.7 were cross-checked directly from the downloaded CSV.
