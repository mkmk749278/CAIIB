# ABM_SCRIPT_A23 r1 — Part 2 (Sources, Bank Coverage, Double-Checked Sums, Blind Listening)

## 1. Facts Checked Against Opened Primary / Open Textbook Sources

| Fact / Topic in Script | Opened Source URL | Status | How Used in Script |

|---|---|---|---|

| Simulation definition (imitating a real facility/process via a model when complex systems resist analytical formulas); deterministic vs stochastic classification; discrete-event simulation | https://www3.cs.stonybrook.edu/~cse529/chap1.pdf (Stony Brook CS 529, Ch. 1 Basic Simulation Modeling) | opened: yes | Voice (N004–N005) and cards (> 4 S, > 5 S) |

| Advantages & limitations of simulation (flexibility, easy what-if comparison of alternatives, studying long timeframes; stochastic runs produce only noisy estimates, not exact mathematical optima) | https://www3.cs.stonybrook.edu/~cse529/chap1.pdf (Slide 51, §1.9) | opened: yes | Voice (N025, N028, N045) and cards (> 25 S, > 28 S) |

| Time-advance mechanisms: fixed-increment time advance (equal ticks, modeling accuracy tradeoff) vs next-event / variable time advance (clock jumps from event to event, ignoring inactive periods) | https://www3.cs.stonybrook.edu/~cse529/chap1.pdf (Slides 14–15, §1.3.1) | opened: yes | One spoken line (N031) + card (> 31 S) |

| Stopping rules: fixed simulated period (e.g., 8-hour day = 480 min via end-simulation event), fixed count of events/customers (n delays), steady-state vs terminating runs | https://www3.cs.stonybrook.edu/~cse529/chap1.pdf (Slides 21, 40–41, §1.4.1 & §1.4.7) | opened: yes | One spoken line (N032) + card (> 32 S) |

| Controllable vs uncontrollable simulation inputs (decision levers like # of servers or inventory policy vs outside factors like weather/random arrivals) | https://people.cs.umass.edu/~phaas/CS590M/slides/slecture13a.pdf (UMass CS 590M, Slide 6) | opened: yes | One spoken line (N030) + card (> 30 S) |

| Deterministic analysis vs risk/stochastic simulation; cumulative distribution function (CDF) mapping of uniform random numbers to discrete outcomes; Monte Carlo sampling steps & sample mean estimator | http://www.ce.memphis.edu/7903/lecture12v1.pdf (University of Memphis, Lecture 12, pp. 8, 15, 18–19, 28–33) | opened: yes | Voice (N008–N014) and cards (> 8 N to > 14 S) |

*Note on eGyanKosh:* Per `to_gemini.md` and `A_status.md`, unopened eGyanKosh links were not relied on; every methodology point taught in voice and cards above was verified directly against the three opened university textbook/lecture PDFs listed above. No researcher names or historical years appear in the voice.

## 2. Coverage of Bank Rows (A9.1, A9.2, and Mis-Tagged Simulation Rows in `abm_bank.csv`)

| Bank Row(s) | Original Tag | Question / Exam Skill | Where Covered in A23 |

|---|---|---|---|

| 1002, 1005, 1007, 1008, 1010 | A9.1 | 5-mark Simulation case study: P(x) = freq/total, cumulative probability, random-number intervals, multi-day simulation | Lucknow 4-row table (N011–N021) + Warangal 5-Q Case (N033–N045) |

| 1003, 1004, 1006, 1009, 1012, 1013, 1018 | A9.1 | Definition of simulation, "what-if" stochastic model theory (NPA half of Row 1006 is Module C; annuity half of Row 1013 is old syllabus) | N004–N005, N028, N045 |

| 1014, 1015 | A9.1 | Perishable item stocking case study: total profit/loss over simulated days and mean units sold/demanded | Warangal Case Q2 (mean demand = 35, distinguishing demand vs capped sales) & Q3 (net profit ₹8,600 = ₹8,800 − ₹200) |

| 1016, 1017 | A9.1 | Dynamic ordering rule: ordering based on previous day's demand (or mean demand) given a specific random number | Warangal Case Q4 (Day 5 stock = Day 4 demand 50, RN 12 → demand 20 → net profit ₹1,000) |

| 1019, 983, 984, 985, 986, 987, 988, 989 | A9.1 & mis-tagged A8.1 | Simulation imitates a real system via model; studies past causes & future effects; used when size/complexity makes other tools hard; used WITH statistical & management techniques; applications (air traffic, queues, inventory, layout) | N005–N007 |

| 1020, 1021 | A9.2 | Monte Carlo simulation method with random numbers; applications of simulation | N005, N008–N021 |

| 629, 667, 925, 948 | Mis-tagged A4.3, A5.1, A7.3, A7.6 | Sample mean as point estimate in simulation; random-number interval table lookup; simulation theory | N016–N025, N035–N039 |

*Note:* Row 1011 (least squares method → regression) is mis-tagged under A9.1 and is taught in A19 (Regression).

## 3. Every Sum Worked Twice (Basic 8-Function Calculator: + − × ÷ % √)

1. **Warm-up (A22b Homework):** Entering column has $a_1 = -2$ (RHS 40), $a_2 = +5$ (RHS 100).

- *Method 1:* Negative entry $-2$ is ineligible; Row 2 ratio $= 100 div 5 = mathbf{20}$. Row 2 leaves.

- *Method 2 (Check):* $20 imes 5 = 100$ (exact match; $a_1 < 0$ excluded by non-negativity feasibility rule).

2. **Lucknow Master Table (100 days):** Demand 10 (20d), 20 (35d), 30 (30d), 40 (15d).

- *Method 1 (Probabilities & 00–99 tags):* $20/100=0.20$ (`00–19`), $35/100=0.35$ (cum $0.55$, `20–54`), $30/100=0.30$ (cum $0.85$, `55–84`), $15/100=0.15$ (cum $1.00$, `85–99`).

- *Method 2 (Count check):* $(19-0+1)+(54-20+1)+(84-55+1)+(99-85+1) = 20+35+30+15 = 100$ tags, zero gaps, zero overlaps.

3. **Narrator 5-Day Simulation (RNs: 14, 62, 45, 91, 28):**

- *Method 1:* Mapped demands $= 10, 30, 20, 40, 20$. Sum $= 10+30+20+40+20 = 120$. Mean $= 120 div 5 = mathbf{24.00}$ packets/day.

- *Method 2 (Deviation check around 24):* $(-14)+(+6)+(-4)+(+16)+(-4) = 0 Rightarrow$ mean $= 24.00$ (exact match).

4. **Learner 5-Day Simulation (RNs: 05, 89, 64, 92, 58):**

- *Method 1:* Mapped demands $= 10, 40, 30, 40, 30$. Sum $= 10+40+30+40+30 = 150$. Mean $= 150 div 5 = mathbf{30.00}$ packets/day.

- *Method 2 (Grouped check):* $1(10) + 2(30) + 2(40) = 10 + 60 + 80 = 150$; $150 div 5 = 30.00$ (exact match).

5. **Theoretical Expected Value $E(X)$:**

- *Method 1 ($sum x P(x)$):* $(10 imes 0.20) + (20 imes 0.35) + (30 imes 0.30) + (40 imes 0.15) = 2 + 7 + 9 + 6 = mathbf{24.00}$ packets/day.

- *Method 2 ($sum f x / sum f$):* $(200 + 700 + 900 + 600) div 100 = 2400 div 100 = mathbf{24.00}$ packets/day (exact match).

6. **Warangal Case Q1 (30-card row out of 50 days):**

- *Method 1:* $P(30) = 20 div 50 = 0.40$. Prior cum $P(20) = 15 div 50 = 0.30$ (`00–29`). New cum $= 0.70 Rightarrow$ tags `30–69`.

- *Method 2 (Count check):* $69 - 30 + 1 = 40$ tags $= 0.40 imes 100$ (exact match).

7. **Warangal Case Q2 (4-day mean demand, RNs: 18, 74, 42, 95):**

- *Method 1:* Demands $= 20, 40, 30, 50$. Total $= 140$. Mean $= 140 div 4 = mathbf{35.00}$ cards/day.

- *Method 2 (Symmetry check):* Uniformly spaced $20, 30, 40, 50$ has midpoint $(20+50)/2 = 35.00$ (exact match).

8. **Warangal Case Q3 (4-day net profit, stock = 30, ₹80 profit/sold, ₹20 loss/unsold):**

- *Method 1 (Aggregate):* Sold $= 20+30+30+30 = 110$; Unsold $= 10+0+0+0 = 10$. Net profit $= (110 imes 80) - (10 imes 20) = 8800 - 200 = mathbf{₹8,600}$.

- *Method 2 (Day-by-day):* Day 1: $20(80)-10(20)=1400$; Day 2: $30(80)=2400$; Day 3: $2400$; Day 4: $2400$. Sum $= 1400+2400+2400+2400 = mathbf{₹8,600}$ (exact match).

9. **Warangal Case Q4 (Day 5 stock = Day 4 demand 50, RN 12 → demand 20):**

- *Method 1:* Sold $= 20$, Unsold $= 30$. Net profit $= (20 imes 80) - (30 imes 20) = 1600 - 600 = mathbf{₹1,000}$.

- *Method 2 (Margin check):* Each sold unit contributes ₹80; each unsold costs ₹20; $20(80) - 30(20) = 1600 - 600 = mathbf{₹1,000}$ (exact match).

10. **A23 Homework Self-Check:** Prior cum $P = 0.40$ (tags `00–39`), event $P = 0.15$ (cum $0.55$) → tags `40–54` ($54 - 40 + 1 = 15$ numbers).

## 4. Blind-Listening Audit (First-Time Student Pass)

- **Clarity & Flow Score:** 9 / 10 (after fix).

- **Check performed:** Read all 49 spoken lines aloud without looking at the visual cues.

- Confirmed zero digits, zero symbols, zero pause-duration mentions, zero forbidden phrases (replaced "sealed" in N003 with "wrapped" so zero banned substrings remain).

- Verified every basic-calculator sequence reads left-to-right without brackets or memory keys.

- Verified Warangal's 5 case questions never repeat a chapter check and vary the near-miss phrasing ("The near miss is" used once in Q1; Q2–Q5 use varied phrasing).

- Verified the Lucknow Module A finale closes warmly in two lines (N049) with no list of earlier classes, and the greeting/goodbye/case names do not collide with any row of `abm_greetings.md`.
