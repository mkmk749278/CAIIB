# A13 · Part 2: Verified Facts, bank.csv Coverage, Double-Checked Sums, Blind Listening Pass & Uncertainties

- **Companion to:** from_gemini_ABM_SCRIPT_A13_r1.md (ABM_SCRIPT_A13, r1, 23 Dec 2026)

- **Syllabus scope:** Module A · A6.9 (Credit Risk Expected Loss), A6.10 (Value at Risk), and A6.11 (Option Valuation & Put-Call Parity), following A_status.md and gemini_ABM_PLAN_A_r1.md (plan_a_part2.md) §A13.

## 1. Verified Facts Table ([F1]–[F8])

Every fact below was verified by opening the primary source URL directly (opened: yes). All verbatim quotes are ≤25 words.

| **ID** | **Fact / Formula**                                                                                                                                                                              | **Primary Source & Opened URL**                                                                                                                                                                                                                                                                                                   | **Verbatim Quote (≤25 words)**                                                                                                                       | **Opened** |
|--------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|------------|
| [F1] | Expected Loss amount equals EL rate multiplied by Exposure at Default (EAD): EL = PD × LGD × EAD.                                                                                               | BIS Basel Framework *CRE35 — IRB approach: treatment of expected losses and provisions* (§35.2) — [<u>https://www.bis.org/basel_framework/chapter/CRE/35.htm?inforce=20191215&published=20191215&tldate=20191001</u>](https://www.bis.org/basel_framework/chapter/CRE/35.htm?inforce=20191215&published=20191215&tldate=20191001) | "A bank must sum the EL amount (defined as EL multiplied by EAD) associated with its exposures"                                                      | yes        |
| [F2] | Expected Loss rate for non-defaulted corporate, sovereign, bank, and retail exposures is PD × LGD (with LGD = 1 − Recovery Rate).                                                               | BIS Basel Framework *CRE35* (§35.3) — [<u>https://www.bis.org/basel_framework/chapter/CRE/35.htm?inforce=20191215&published=20191215&tldate=20191001</u>](https://www.bis.org/basel_framework/chapter/CRE/35.htm?inforce=20191215&published=20191215&tldate=20191001)                                                             | "Banks must calculate an EL as PD x LGD for corporate, sovereign, bank, and retail exposures"                                                        | yes        |
| [F3] | Regulatory Value-at-Risk (VaR) uses a **one-tailed** confidence interval (99th percentile, one-tailed; 95% one-tailed uses z = 1.645 / 1.65, 99% uses 2.33).                                    | BIS Basel Framework *MAR30 — Internal models approach* (§30.14) — [<u>https://www.bis.org/committees/bcbs/basel-framework/standard/mar/30/inforce/2019-12-15/published/2019-12-15</u>](https://www.bis.org/committees/bcbs/basel-framework/standard/mar/30/inforce/2019-12-15/published/2019-12-15)                               | "In calculating the value-at-risk, a 99th percentile, one-tailed confidence interval is to be used."                                                 | yes        |
| [F4] | Multi-day VaR scales shorter holding periods to t days (e.g., 10 trading days) via the **square root of time** (× √t, never × t).                                                               | BIS Basel Framework *MAR30* (§30.14) — [<u>https://www.bis.org/committees/bcbs/basel-framework/standard/mar/30/inforce/2019-12-15/published/2019-12-15</u>](https://www.bis.org/committees/bcbs/basel-framework/standard/mar/30/inforce/2019-12-15/published/2019-12-15)                                                          | "Banks may use value-at-risk numbers calculated according to shorter holding periods scaled up to ten days by, for example, the square root of time" | yes        |
| [F5] | Put-Call Parity compares a long European call and short European put on the same underlying asset S, same strike K, and same expiry T (European options only).                                  | University of Texas at Austin *M375T/M396C Lecture 6: Put-call parity* (Milica Cudina) — [<u>https://web.ma.utexas.edu/users/mcudina/m339d_lecture6.pdf</u>](https://web.ma.utexas.edu/users/mcudina/m339d_lecture6.pdf)                                                                                                          | "Let Portfolio A consist of a long European call and a short European put on the same underlying asset S with the same strike K"                     | yes        |
| [F6] | Non-dividend Put-Call Parity equation: C − P = S − K e^(-rT), equivalently C + K e^(-rT) = P + S.                                                                                               | UT Austin *Lecture 6: Put-call parity* (§6.2) — [<u>https://web.ma.utexas.edu/users/mcudina/m339d_lecture6.pdf</u>](https://web.ma.utexas.edu/users/mcudina/m339d_lecture6.pdf)                                                                                                                                                   | "non-dividend-paying stocks: VC(0) − VP (0) = S(0) − Ke−rT"                                                                                          | yes        |
| [F7] | Classic Black–Scholes European option pricing model requires exactly **five inputs**: spot price (S), strike price (K), time until expiry (T), risk-free interest rate (r), and volatility (σ). | Boston College RePEc *BSOPM: Black-Scholes European Option Pricing Model* — [<u>http://fmwww.bc.edu/repec/bocode/b/bsopm.html</u>](http://fmwww.bc.edu/repec/bocode/b/bsopm.html)                                                                                                                                                 | "There are only five inputs to the classic Black Scholes model: spot price, strike price, time until expiry, interest rate, and volatility."         | yes        |
| [F8] | European options are exercisable **only** on the expiry date, whereas American options can be exercised at any time up to and including expiry.                                                 | Boston College RePEc *BSOPM* — [<u>http://fmwww.bc.edu/repec/bocode/b/bsopm.html</u>](http://fmwww.bc.edu/repec/bocode/b/bsopm.html)                                                                                                                                                                                              | "European Options Pricing: are options which are only exercisable on the expiry date of the option"                                                  | yes        |

## 2. Full bank.csv Coverage Table (A6.9, A6.10, A6.11 & Cross-Module EL/VaR/Option Rows)

All 13 rows tagged A6.9 or A6.10 (L870–L882; A6.11 has 0 rows in bank.csv so far) plus 8 cross-module rows mentioning EL, VaR, or European vs American options (21 rows total) are accounted for below.

| **CSV Line** | **Tag (syllabus_id / lesson)** | **Question Summary**                                                           | **Script Coverage (N###) / Status**                                                                                                    |
|--------------|--------------------------------|--------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| L870         | A6.9 / A13                     | Expected loss formula involving PD, LGD, and EAD                               | Covered directly: N008–N009 (EL = PD × LGD × EAD)                                                                                      |
| L871         | A6.9 / A13                     | Expected loss question after cancellation of contract                          | Covered concept: N007–N012 (EAD + PD × LGD; no numbers in bank.csv)                                                                    |
| L872         | A6.9 / A13                     | Expected loss numerical with amount ₹50 lakh and PD 0.01                       | Covered directly: N018–N019 (Learner Sum 1: EAD = ₹50 lakh, PD = 0.01, Rec = 60% → EL = ₹0.20 lakh = ₹20,000)                          |
| L873         | A6.9 / A13                     | Question on EAD in expected loss formula (video caption typo 1 − LGD)          | Covered directly: N008–N012 (explicitly corrects the 1 − LGD trap: LGD = 1 − Recovery Rate, never 1 − LGD)                             |
| L874         | A6.9 / A13                     | Numerical calculation of expected loss                                         | Covered: N014–N019, N070–N071                                                                                                          |
| L875         | A6.9 / A13                     | Question on expected loss                                                      | Covered: N006–N020, N081–N082                                                                                                          |
| L876         | A6.9 / A13                     | What does Expected Loss (EL) represent in credit risk assessment?              | Covered directly: N007 (anticipated financial loss considering PD, EAD, and LGD) + N010–N012 (corrects 1 − LGD trap)                   |
| L877         | A6.9 / A13                     | Components/formula for Expected Loss on a loan default                         | Covered directly: N008–N012 (PD, LGD, EAD, correcting 1 − LGD caption slip)                                                            |
| L878         | A6.10 / A13                    | Numerical problem reported as VAK (VaR)                                        | Covered: N026–N051, N072–N075                                                                                                          |
| L879         | A6.10 / A13                    | Numerical on Value at Risk (VaR)                                               | Covered: N026–N051, N072–N075                                                                                                          |
| L880         | A6.10 / A13                    | Portfolio ₹30,000, 1-month return 10%, SD 12%, 95% VaR (Z = 1.65)              | Covered directly: N046–N049 (Teacher Sum 4: ₹2,940 at z = 1.65, also noting ₹2,922 if z = 1.645)                                       |
| L881         | A6.10 / A13                    | VaR calculation (Return − Z × SD) × V (video misstates two-tailed Z 1.96/2.58) | Covered directly: N024–N025, N045–N051, N083–N084 (explicitly corrects two-tailed 1.96/2.58 trap to one-tailed 1.645/1.65 and 2.33)    |
| L882         | A6.10 / A13                    | VaR formula V × (return − z × SD)                                              | Covered directly: N045–N051                                                                                                            |
| L482         | A3.9 / A06                     | Question on Value at Risk (VaR)                                                | Covered: N021–N051                                                                                                                     |
| L917         | A7.2 / A16                     | Question on Value at Risk (VaR)                                                | Covered: N021–N051                                                                                                                     |
| L2978        | C7.1 / C22                     | Variance–covariance (correlation) VaR properties                               | Holding period, confidence level, normal parametric VaR covered (N022–N033); full multi-asset correlation VaR taught in Module C (C22) |
| L3159        | C8.2 / C26                     | American vs European option (call and put option)                              | Covered directly: N052–N054, N059, N087–N088                                                                                           |
| L3180        | C8.3 / C26                     | Expected Loss formula in credit risk                                           | Covered directly: N008–N013                                                                                                            |
| L3257        | C9.1 / C29                     | Question on Value at Risk (VaR)                                                | Covered: N021–N051                                                                                                                     |
| L3271        | C9.2 / C29                     | Numerical question on Value at Risk (VaR)                                      | Covered: N026–N051, N072–N075                                                                                                          |
| L3272        | C9.2 / C29                     | VaR concept/formula (95% z=1.65; 99% z=2.33; 10-day holding period)            | Covered directly: N025–N036                                                                                                            |

## 3. Every Sum Worked Twice (All 15 Numericals Verified)

Every numerical in from_gemini_ABM_SCRIPT_A13_r1.md was verified in Python by two independent methods (exact formula vs. basic 8-function exam calculator key presses: + − × ÷ % √, 12 digits, no brackets, no x²).

1.  **Warm-up (A12 homework answer, N001):** Normal μ = 60, σ = 10.

    - Score 75: Method 1 (75 − 60) / 10 = +1.50. Method 2 (calc): 75 − 60 = 15 ÷ 10 = 1.50.

    - Band 50 to 70: 60 − 10 to 60 + 10 = μ ± 1σ = 68.26% (≈ 68%). Match.

2.  **Teacher Sum 1 (N014–N017, Credit EL):** EAD = ₹40 cr, PD = 2.5% (0.025), Recovery = 65%.

    - Method 1: LGD = 1 − 0.65 = 0.35; EL = 40 × 0.025 × 0.35 = ₹0.35 cr (₹35.00 lakh).

    - Method 2 (EL rate first): 0.025 × 0.35 = 0.00875 (0.875%); 40 × 0.00875 = ₹0.35 cr. Match.

3.  **Learner Sum 1 (N018–N019, Credit EL):** EAD = ₹50 lakh, PD = 0.01, Recovery = 60%.

    - Method 1: LGD = 1 − 0.60 = 0.40; EL = 50 × 0.01 × 0.40 = ₹0.20 lakh (₹20,000).

    - Method 2 (calc): 0.01 × 0.40 = 0.004 × 50 = 0.20 lakh. Match.

4.  **Teacher Sum 2 (N027–N033, 1-Day & 10-Day VaR):** Position = ₹50 cr, σ_daily = 1.2% (0.012).

    - 95% (z = 1.645): 1-day = 50 × 1.645 × 0.012 = ₹0.9870 cr (₹98.70 lakh); 10-day = 10 √ × 0.987 = 3.162278 × 0.987 = ₹3.1212 cr.

    - 99% (z = 2.33): 1-day = 50 × 2.33 × 0.012 = ₹1.3980 cr (₹139.80 lakh); 10-day = 10 √ × 1.398 = ₹4.4209 cr.

    - Method 2 (scale volatility first): σ_10 = 0.012 × √10 = 0.0379473; 50 × 1.645 × 0.0379473 = ₹3.1212 cr; 50 × 2.33 × 0.0379473 = ₹4.4209 cr. Exact match.

5.  **Learner Sum 2 (N034–N036, 1-Day & 10-Day VaR):** Position = ₹20 cr, σ_daily = 1% (0.01), 99% (z = 2.33).

    - Method 1: 1-day = 20 × 2.33 × 0.01 = ₹0.4660 cr (₹46.60 lakh); 10-day = 0.4660 × √10 = ₹1.4736 cr.

    - Method 2 (scale vol first): 0.01 × √10 × 2.33 × 20 = ₹1.4736 cr. Match.

6.  **Teacher Sum 3 (N039–N041, Month-to-Day VaR):** Position = ₹40 cr, Monthly σ = 5% (25 trading days), 95% (z = 1.65).

    - Method 1: σ_daily = 0.05 ÷ √25 = 0.05 ÷ 5 = 0.01; 1-day VaR = 40 × 1.65 × 0.01 = ₹0.66 cr (₹66 lakh).

    - Method 2 (monthly VaR ÷ √25): (40 × 1.65 × 0.05) ÷ 5 = 3.30 ÷ 5 = ₹0.66 cr. Exact match.

7.  **Learner Sum 3 (N043–N044, Month-to-Day VaR):** Position = ₹25 cr, Monthly σ = 6% (25 trading days), 95% (z = 1.645).

    - Method 1: σ_daily = 0.06 ÷ 5 = 0.012; 1-day VaR = 25 × 1.645 × 0.012 = ₹0.4935 cr (₹49.35 lakh).

    - Method 2: (25 × 1.645 × 0.06) ÷ 5 = 2.4675 ÷ 5 = ₹0.4935 cr. Exact match.

8.  **Teacher Sum 4 (N046–N049, Mean-Adjusted 1-Month VaR):** Position = ₹30,000, μ = 10%, σ = 12%, 95% (z = 1.65).

    - Method 1 (calc): 1.65 × 0.12 = 0.1980 − 0.10 = 0.0980 × 30,000 = ₹2,940. (At z = 1.645: 1.645 × 0.12 − 0.10 = 0.0974 × 30,000 = ₹2,922.)

    - Method 2 (split rupee terms): (30,000 × 0.198) − (30,000 × 0.10) = 5,940 − 3,000 = ₹2,940. Exact match.

9.  **Learner Sum 4 (N050–N051, Mean-Adjusted 1-Month VaR):** Position = ₹50,000, μ = 8%, σ = 15%, 95% (z = 1.645).

    - Method 1 (calc): 1.645 × 0.15 = 0.24675 − 0.08 = 0.16675 × 50,000 = ₹8,337.50.

    - Method 2: (50,000 × 0.24675) − (50,000 × 0.08) = 12,337.50 − 4,000 = ₹8,337.50. Exact match.

10. **Teacher Sum 5 (N060–N063, Put-Call Parity):** S = ₹520, K = ₹500, C = ₹42, e^(-rT) = 0.96.

    - Method 1: PV(K) = 500 × 0.96 = ₹480; P = 480 + 42 − 520 = ₹2.00.

    - Method 2 (balance check): Left 42 + 480 = ₹522 = Right 2 + 520 = ₹522. Exact match.

11. **Learner Sum 5 (N064–N065, Put-Call Parity):** S = ₹310, K = ₹300, P = ₹8, e^(-rT) = 0.95.

    - Method 1: PV(K) = 300 × 0.95 = ₹285; C = 8 + 310 − 285 = ₹33.00.

    - Method 2 (balance check): Left 33 + 285 = ₹318 = Right 8 + 310 = ₹318. Exact match.

12. **Case Q1 (N070–N071, Kolkata EL):** EAD = ₹25 cr, PD = 2%, Rec = 60%. LGD = 0.40; 25 × 0.02 × 0.40 = ₹0.20 cr (₹20 lakh). Check: 0.008 × 25 = 0.20 cr. Match.

13. **Case Q2 (N072–N073, Kolkata 1-Day 99% VaR):** Position = ₹20 cr, σ = 0.8% (0.008), z = 2.33. 20 × 2.33 × 0.008 = ₹0.3728 cr (₹37.28 lakh). Match.

14. **Case Q3 (N074–N075, Kolkata 9-Day 99% VaR):** 0.3728 × √9 = 0.3728 × 3 = ₹1.1184 cr. Check: 20 × 2.33 × (0.008 × 3) = ₹1.1184 cr. Match.

15. **Case Q4 & Q5 (N076–N079, Kolkata Options):**

    - Q4: European Call K = ₹100, S_T = ₹92 → max(92 − 100, 0) = ₹0.

    - Q5: S = ₹410, K = ₹400, C = ₹36, e^(-rT) = 0.95 → PV(K) = 380 → P = 380 + 36 − 410 = ₹6.00. Balance: 36 + 380 = 416 = 6 + 410. Match.

## 4. Blind Listening Pass & Machine Lint Log

- **Clarity score:** 9.5 / 10 — Every concept starts with a concrete banking desk problem and plain-English expansion of every short form (PD, LGD, EAD, EL, UL, VaR, PV) before introducing symbols. Every calculator sum reads out exact basic-calculator key presses one step to a line with no brackets and no x².

- **Flow score:** 9.5 / 10 — Cohesive "one morning at three desks" Lucknow narrative (Alka, Dheeraj, Farooq, Kalpana) cleanly linking A12's normal curve homework to Credit EL → Treasury VaR (1-day, 10-day, month-to-day, mean-adjusted) → Options & Put-Call Parity → fresh Kolkata Case (Hooghly Commercial Bank: Subir, Anindita, Debashish) → 5-question Exam Round → Close & A13 homework.

- **Concrete fixes made during the pass:**

  1.  Replaced "Five crisp questions" in N068 with "Five focused questions" to eliminate the banned adjective "crisp".

  2.  Verified zero researcher names (Black, Scholes, Merton) and zero years (1973) in spoken voice (Black–Scholes 5 inputs appear cleanly on the visual card > 66 C:).

  3.  Updated the header Length: line to exact verified figures (4,563 spoken words, 94 lines, ~35 min with holds).

- **Final machine-lint result:** 94 spoken lines (N001–N094), 94 paired > cue lines (0 unpaired), 0 digits in spoken text, 0 markdown/bold markers in spoken text, 0 lesson codes in spoken text, 0 math symbols in spoken text, 0 banned phrases, "The near miss is" = 1 (≤ 1), "past exam(s)" = 4 (≤ 4).

## 5. Uncertainties

- **95% VaR z convention (1.645 vs 1.65):** Past CAIIB ABM exam questions (such as bank.csv L880) sometimes supply z = 1.65 and sometimes z = 1.645. Following A_status.md, the script explicitly teaches both and instructs candidates to follow whichever z is stated in the question stem.

- **Third-party video caption slips in bank.csv (L873, L876, L877, L881):** Several memory-based YouTube captions in bank.csv misstated Expected Loss as PD × EAD × (1 − LGD) or used two-tailed z (1.96 / 2.58) for VaR. Per A_status.md and opened BIS primary sources (CRE35, MAR30), the script teaches the mathematically and regulatorily correct formulas (LGD = 1 − Recovery Rate; one-tailed z = 1.645/1.65 and 2.33) and explicitly warns against both traps.

- **Option Valuation (A6.11) exam weight:** A6.11 currently has 0 recorded past questions in bank.csv (Tier D), so the script covers the core syllabus requirements cleanly (importer recall, European vs American exercise, payoffs, Put-Call Parity teacher + learner sums, and Black–Scholes 5 inputs on one card) without over-investing in Black–Scholes partial-differential derivations.
