# JAIIB IEIFS — Class Plans: B07 to B11 (Part 1 of 2: B07, B08, B09)

## Input File Verification (All Files in Pack B07–B11)

All 10 CSV files in CAIIB/JAIIB/IEIFS/\_plan/ were read in full and match the counts and last IDs in to_gemini.md:

| **File**          | **Rows Seen** | **Last ID** | **Match** |
|-------------------|---------------|-------------|-----------|
| B07_facts.csv     | 13            | N18-1       | Exact     |
| B07_questions.csv | 23            | IEIFS-1503  | Exact     |
| B08_facts.csv     | 19            | F3-84       | Exact     |
| B08_questions.csv | 23            | IEIFS-1513  | Exact     |
| B09_facts.csv     | 5             | N3-11       | Exact     |
| B09_questions.csv | 20            | IEIFS-1517  | Exact     |
| B10_facts.csv     | 10            | N3-15       | Exact     |
| B10_questions.csv | 36            | IEIFS-1537  | Exact     |
| B11_facts.csv     | 14            | N12-8       | Exact     |
| B11_questions.csv | 26            | IEIFS-1584  | Exact     |

Also read: CAIIB/JAIIB/IEIFS/\_plan/pattern.md (used for question forms, sums, and case design only; all rules, figures, and dates below come strictly from the numbered facts).

# Class B07 — Measuring Inflation: WPI, CPI and Their Weights (B3.5)

### 1. Goal & Opening

- **Goal:** By the end of this class, an officer can separate CPI, WPI, PPI, and GDP Deflator by compiler, base year, basket, and valuation basis, state India's statutory inflation target band, and compute index inflation and GDP deflator on a basic calculator.

- **Opening (Tawa Bank, Itarsi):** On a Friday morning, Mythili brings two clippings to the tea table—one newspaper says "retail inflation cooled to 4.8%", while the grain-mandi merchant at the counter complains his wholesale wheat and steel bills jumped 7%. Deshraj points to the mandi rate board outside and the grocery bill in Mythili's purse: "The mandi board and your kitchen bill are two different thermometers." Anusuya adds the branch angle: "And RBI only sets our loan rates by one of those thermometers."

### 2. Steps (7 Steps)

- **Step 1 — Why one economy needs three price thermometers (CPI vs WPI vs GDP Deflator):**

  - *Link from opening:* Mythili sees two different inflation numbers on the same morning; first she needs to know what each index actually measures.

  - Explain **price index** in one plain sentence using a visible object: a single score showing how much costlier a fixed shopping trolley or mandi truckload has become compared to a chosen starting year ("base year = 100").

  - Introduce the three gauges side by side: **CPI** (retail household basket—goods and services bought by families), **WPI** (wholesale factory-gate/mandi goods before retail), and **GDP Deflator** (all domestically produced final goods and services in the whole economy, excluding imports).

  - Note the inflation-rate formula carried from B06 (F3-54, \[FACT?\] if checked within B07 alone): \[(Index_new − Index_old) / Index_old\] × 100, plus its reverse form to find an earlier index value.

- **Step 2 — CPI Combined: Base 2024=100, basket, weights, and markets (F3-60, F3-61, N3-6):**

  - *Link from Step 1:* Since Mythili's grocery bill is retail inflation, start with the exact CPI series in force today.

  - State the changing figure **once, slowly, with date**: on **12 February 2026**, MoSPI launched the new All-India **CPI series with Base Year 2024=100**, using HCES 2023–24 weights, expanding weighted items from **299 to 358** (**308 goods, 50 services**) across **12 COICOP 2018 divisions**.

  - One-line old-option trap: *"Options may still show Base 2012=100, 6 groups, and 299 items."*

  - Give **Food & Beverages combined weight**: **36.753%** under COICOP 2018 (or **40.104%** on the old 6-group structure; old trap: 45.863% in CPI 2012). Market coverage: **1,465 rural** and **1,395 urban** markets across **434 towns** plus **12 online markets** (old CPI 2012 excluded rural housing and e-commerce prices).

  - Compiler & frequency (N3-6): compiled and published **monthly** by the **National Statistical Office (NSO), MoSPI**, using price data collected **weekly** from urban and rural markets.

- **Step 3 — CPI-IW vs CPI Combined (N3-5):**

  - *Link from Step 2:* Deshraj checks his dearness allowance circular and spots "Base 2016=100"—Mythili asks why his circular disagrees with her 2024=100 headline.

  - Clarify that **Base 2016=100** belongs to **CPI-IW (Consumer Price Index for Industrial Workers)** compiled by the Labour Bureau, distinct from All-India **CPI Combined (Base 2024=100, MoSPI/NSO)**.

- **Step 4 — WPI Base 2022–23, basket weights, and the new PPIs (F3-62, F3-63, N3-7, N12-4):**

  - *Link from Step 3:* Now Anusuya turns to the grain-mandi merchant's complaint—wholesale prices live in WPI, not CPI.

  - State the changing figure **once, slowly, with date**: in **June 2026** (effective from the May 2026 index), the **Office of Economic Adviser (Ministry of Commerce & Industry)** revised **WPI** from Base 2011–12 to **Base 2022–23** (released **monthly**) and introduced **Producer Price Indices**: **Output PPI**, **Input PPI**, and **Service PPI (7 services)**.

  - One-line old-option traps: *"Options may still show Base 2011–12, a draft 2017–18 proposal, 697 items, or 64.23% Manufactured Products weight."*

  - Give the revised **WPI 2022–23 basket & weights** (N12-4): expanded from 697 to **957 items**; **Manufactured Products** carries the highest weight at **63.13%**, followed by **Primary Articles (22.76%)** and **Fuel & Power (14.11%)**. Memory hook: **M-P-F = 63-23-14** ("Most Prices come from Factories").

  - Valuation basis (F3-63): **WPI (2022–23), Output PPI, and Service PPI** are compiled at **Basic Price** (excluding net taxes and trade & transport margins), whereas **Input PPI** uses **Purchaser's Price**.

- **Step 5 — GDP Deflator: the whole-economy price gauge (N3-8):**

  - *Link from Step 4:* Neither CPI nor WPI captures government roads, factory machinery, and every domestic service together—so economists step back to the GDP Deflator.

  - Plain 1-sentence intro: **GDP Deflator** compares what this year's entire domestic output costs at today's prices (Nominal GDP) against what the same output would cost at base-year prices (Real GDP).

  - Formula: GDP Deflator = (Nominal GDP / Real GDP) × 100. Base year = 100; a deflator of 110 means overall domestic prices are **10% higher** than the base year.

  - Contrast with CPI/WPI: covers **all domestically produced goods and services** (including capital and government goods), **excludes imports**, and is released quarterly/annually (whereas CPI and WPI are monthly).

- **Step 6 — Which thermometer RBI targets, and what happens if it misses (N18-1, F3-64, F3-65, F3-66):**

  - *Link from Step 5:* Anusuya brings the discussion back to the branch's loan book: "Which of these three gauges actually moves our interest rates?"

  - Timeline story with cause-and-effect hook:

    1.  **January 2014 (N18-1)**: RBI adopted **CPI** as its headline inflation measure (shifting away from WPI because households live on retail prices, not mandi prices).

    2.  **25 March 2026 Gazette notification (F3-64, F3-65)**: Central Government retained India's **CPI headline inflation target at 4%**, with **upper tolerance 6%** and **lower tolerance 2%** (4% ± 2%), renewed for the five-year period **April 1, 2026 to March 31, 2031** (old trap: previous period was April 1, 2021 to March 31, 2026).

    3.  **Failure accountability (F3-66)**: Under **Section 45ZN of the RBI Act, 1934**, if average CPI stays outside **2%–6% for three consecutive quarters**, RBI must submit a **written report to the Central Government** stating (i) reasons for failure, (ii) remedial actions, and (iii) estimated timeline to return to target.

- **Step 7 — Side-by-side CPI vs WPI vs GDP Deflator mastery check & numerical drill:**

  - *Link from Step 6:* Mythili puts all three indices into one 4-row card (Compiler, Base Year, Scope/Valuation, Frequency/Policy Use) and works two calculator sums (CPI % inflation and GDP Deflator).

### 3. Depth per Step

- **Step 1 (Intro & 3 gauges):** Asked often — teach slowly with the mandi board vs kitchen bill analogy.

- **Step 2 (CPI 2024=100, NSO, weights):** Asked often (11+ recalls on CPI, 9 on NSO, 11 on frequency) — teach slowly with exact 2026 figures and 1-line 2012 traps.

- **Step 3 (CPI-IW 2016=100):** Asked occasionally (IEIFS-0340) — 1 clear contrast line.

- **Step 4 (WPI 2022–23, OEA, weights, PPIs):** Asked often (compiler, highest weight, base year, Basic vs Purchaser's price) — teach slowly with M-P-F hook.

- **Step 5 (GDP Deflator):** Asked often (8+ recalls + numerical sums) — teach slowly with worked example.

- **Step 6 (RBI CPI adoption, 4% ± 2% for 2026–31, Sec 45ZN):** Asked often — teach slowly with timeline and 3-quarter rule.

- **Step 7 (Comparison card & sums):** Asked often (compare + sum forms surging in 2025–26) — slow worked walkthrough + quick-fire check.

### 4. Confusions (5 Pairs)

1.  **CPI Compiler vs WPI Compiler:** Officers assign both to NSO. *Test:* Retail family basket (CPI) = **NSO (MoSPI)**; Wholesale factory/mandi basket (WPI) = **Office of Economic Adviser (Ministry of Commerce & Industry)**.

2.  **CPI Combined (2024=100) vs CPI-IW (2016=100) vs Old CPI (2012=100):** Officers mix up the three base years. *Test:* Headline All-India CPI is **2024=100** (since 12 Feb 2026); **2016=100** is **CPI-IW** (Labour Bureau); **2012=100** is retired.

3.  **Basic Price vs Purchaser's Price in WPI/PPI:** Officers swap which PPI uses which price. *Test:* **WPI, Output PPI, and Service PPI** use **Basic Price** (no net taxes/margins); only **Input PPI** uses **Purchaser's Price**.

4.  **CPI vs GDP Deflator on Imports:** Officers think GDP Deflator covers everything bought by Indians. *Test:* **CPI** includes imported consumer goods; **GDP Deflator** covers only **domestically produced** goods and services (excludes imports).

5.  **Failure Trigger (1 month vs 3 consecutive quarters):** Officers think one 6.5% monthly print triggers a Section 45ZN report. *Test:* Breach must average outside **2%–6% for three consecutive quarters**.

### 5. Mind Map

- **Centre:** Measuring Inflation (B07)

  - **CPI Combined**

    - NSO (MoSPI), monthly

    - Base 2024=100 (Feb 2026)

    - 358 items, 12 divisions

    - Food weight 36.753%

    - CPI-IW base 2016=100

  - **WPI & PPIs**

    - OEA (Commerce), monthly

    - Base 2022–23 (Jun 2026)

    - 957 items; Mfg 63.13%

    - Basic Price (WPI/Output/Service)

    - Purchaser's Price (Input PPI)

  - **GDP Deflator**

    - (Nominal / Real) × 100

    - All domestic output

    - Excludes imports

    - Base = 100

  - **RBI Target (Sec 45ZN)**

    - CPI adopted Jan 2014

    - 4% ± 2% (2%–6%)

    - 2026–2031 renewed Mar 2026

    - Miss: 3 consecutive quarters

    - Written report to Govt

### 6. Sums (Basic 4-Function Calculator: + − × ÷ % √)

- **Sum 1 — Forward CPI Inflation Rate:** CPI stood at **132.0** in March 2025 and **138.6** in March 2026. Find the annual CPI inflation rate.

  - *Slow method:* 138.6 − 132.0 = 6.6 → 6.6 ÷ 132.0 = 0.05 → × 100 = **5.00%**.

  - *Fast method:* 138.6 ÷ 132.0 = 1.05 → − 1 = 0.05 → × 100 = **5.00%**.

  - *Examiner distractor:* Dividing 6.6 by the **new** CPI (138.6) instead of the **old** CPI (132.0), which gives 4.76%.

- **Sum 2 — Reverse CPI (Finding Prior Month's Index):** December CPI is **159.2** after a **−0.5%** change from November. Find November CPI.

  - *Slow method:* Multiplier = 1 − 0.005 = 0.995 → 159.2 ÷ 0.995 = **160.00**.

  - *Fast method:* Type 159.2 ÷ 0.995 = **160.00**.

  - *Examiner distractor:* Adding 0.5% of 159.2 (159.2 × 1.005 = 159.996 ≈ 160.00 works close for tiny %, but fails on larger swings—always divide by (1 + r) or (1 − r)).

- **Sum 3 — GDP Deflator & Price-Level Change:** Nominal GDP = **₹780 crore**, Real GDP = **₹650 crore** (ignore WPI = 114 given as filler). Find the GDP Deflator and overall inflation over the base year.

  - *Slow method:* 780 ÷ 650 = 1.2 → × 100 = **120** → 120 − 100 = **+20% price rise** over the base year.

  - *Fast method:* 780 ÷ 650 × 100 = **120** (i.e., **+20%**).

  - *Examiner distractor:* Flipping the ratio (650 ÷ 780 × 100 = 83.33) or using the irrelevant WPI figure.

### 7. Case (5-Mark) & 5 Past-Exam Style Questions

- **5-Mark Case (Godavari Commercial Bank, Rajahmundry):** Raghavan, a credit analyst at Godavari Commercial Bank in Rajahmundry, is reviewing a briefing note prepared by his junior Sneha on India's inflation gauges as of December 2026. The note lists: (i) Nominal GDP = ₹990 lakh crore and Real GDP = ₹825 lakh crore; (ii) CPI Combined rose from 104.0 to 109.2 over the past year; (iii) WPI Manufactured Products accounts for 63.13% of the 957-item basket; and (iv) average headline CPI stayed at 6.4%, 6.2%, and 6.1% across three consecutive quarters.

  1.  Using Sneha's GDP figures, what is the GDP Deflator, and what does it say about domestic prices relative to the base year? *(Ans: (990 / 825) × 100 = 120; domestic prices are 20% above the base year.)*

  2.  Calculate the year-on-year CPI inflation rate from the two CPI index values. *(Ans: \[(109.2 − 104.0) / 104.0\] × 100 = 5.00%.)*

  3.  Which agency compiles and publishes the 957-item WPI series (Base 2022–23), and at what price basis is it valued? *(Ans: Office of Economic Adviser, Ministry of Commerce & Industry; Basic Price.)*

  4.  Based on the three consecutive quarters of headline CPI above 6%, what statutory obligation is triggered under Section 45ZN of the RBI Act, 1934? *(Ans: RBI has failed to maintain the 4% ± 2% inflation target and must submit a written report to the Central Government stating reasons, remedial actions, and estimated return timeline.)*

  5.  Under the Gazette notification dated 25 March 2026, for which five-year window does this 4% ± 2% target remain in force? *(Ans: April 1, 2026 to March 31, 2031.)*

<!-- -->

- **5 Past-Exam Style Questions (Untouched Points):**

  1.  *(Incorrect-statement)* Which of the following statements about India's CPI Base 2024=100 (launched 12 February 2026) is **NOT** correct? (a) It uses HCES 2023–24 weights; (b) It covers 358 weighted items across 12 COICOP 2018 divisions; (c) Food & Beverages carries a 45.863% weight; (d) Price data are collected from 1,465 rural, 1,395 urban, and 12 online markets. *(Ans: (c) — 45.863% was CPI 2012; in CPI 2024=100, Food & Beverages is 36.753% under COICOP 2018.)*

  2.  *(Define/Compare)* Among WPI (Base 2022–23), Output PPI, Input PPI, and Service PPI, which index is compiled at **Purchaser's Price** rather than Basic Price? *(Ans: Input PPI.)*

  3.  *(Time/Distinction)* Base year **2016=100** applies to which Indian consumer price index? *(Ans: CPI-IW — Consumer Price Index for Industrial Workers.)*

  4.  *(Who/Periodicity)* Which of the following pairs of indicator and compiler is **incorrectly** matched? (a) CPI Combined — NSO (MoSPI), monthly; (b) WPI — Office of Economic Adviser (Commerce & Industry), monthly; (c) GDP Deflator — NSO (MoSPI), quarterly/annual; (d) WPI — NSO (MoSPI), weekly. *(Ans: (d).)*

  5.  *(Time)* In which month and year did the Reserve Bank of India adopt the Consumer Price Index (CPI) as its headline inflation measure? *(Ans: January 2014.)*

### 8. Homework

- **Question:** "When inflation stays high and savers demand a higher return before locking up their money in a 3-year deposit at Tawa Bank, is the interest rate decided by how much people **save and invest** in factories, or by how much **cash** people want to keep in their pockets?" *(Answered in B08's opening.)*

### Machine-Checked Mapping Table (B07)

lesson,step,fids,qids

B07,1,,IEIFS-0337 IEIFS-0351 IEIFS-1497

B07,2,F3-60 F3-61 N3-6,IEIFS-0338 IEIFS-0341 IEIFS-0343 IEIFS-1494 IEIFS-1503

B07,3,N3-5,IEIFS-0340

B07,4,F3-62 F3-63 N3-7 N12-4,IEIFS-0352 IEIFS-1498 IEIFS-1499

B07,5,N3-8,IEIFS-0339 IEIFS-0348 IEIFS-0349 IEIFS-1495 IEIFS-1496

B07,6,N18-1 F3-64 F3-65 F3-66,IEIFS-1501 IEIFS-1502

B07,7,,IEIFS-0342 IEIFS-0347 IEIFS-0350

B07,CHECK,,IEIFS-1500



- **CHECK note (IEIFS-1500):** The proven answer in B07_questions.csv states RBI adopted CPI Combined in **April 2014**, whereas fact N18-1 states **January 2014**; reconcile the exact month before scripting (both 2014, Urjit Patel report Jan 2014 vs bi-monthly policy adoption Apr 2014). *(Note also that IEIFS-0337, IEIFS-0351, IEIFS-1497 reference F3-54 from B06 for the generic percentage-change formula, and IEIFS-1495/IEIFS-1496 also reference F4-62 from a later GDP unit; all are fully teachable in B07 using N3-8 and the B06 carryover formula.)*

# Class B08 — Why Interest Exists: The Classical View and Keynes (B4.1–B4.6)

### 1. Goal & Opening

- **Goal:** By the end of this class, an officer can contrast the Classical real theory of interest with Keynes's monetary Liquidity Preference Theory, name the three motives for holding cash, explain the inverse bond-price/interest-rate link and the liquidity trap, and trace shifts in Money Supply (Ms) and Money Demand (Md).

- **Opening (Tawa Bank, Itarsi — answers B07 Homework):** Mythili returns with the B07 homework question: a local soya-oil mill owner wants a 5-year machinery loan at 9%, while a retired railway guard insists on keeping ₹6 lakh in his savings account rather than locking it into a 3-year FD unless he gets 8%. Deshraj smiles: "Two hundred years of economics argued over that exact counter—old economists looked at the mill owner's machine and the guard's patience; Keynes looked only at the cash sitting in the guard's passbook." Anusuya sets the class frame: "Today we compare both views, because examiners love testing which economist said what."

### 2. Steps (7 Steps)

- **Step 1 — Classical Theory of Interest: real saving vs real investment (F3-67, F3-68):**

  - *Link from opening:* Start with the older view Deshraj mentioned—interest as a purely **real** price for physical capital, not a money-market price.

  - Plain 1-sentence intro: **Real phenomenon** means interest comes from physical saving (postponing buying a scooter today) and physical investment (buying a soya-crushing machine), not from printing currency.

  - Proponents: **Alfred Marshall, A.C. Pigou, and Irving Fisher**. Also called Demand and Supply Theory, Real Theory, Capital Theory, or Savings-Investment Theory.

  - Curves as a story first: Savers supply capital (**upward-sloping Saving curve**—higher r rewards waiting/abstinence); factory owners demand capital (**downward-sloping Investment curve**—driven by **marginal productivity of capital**). Equilibrium r sits where **Saving = Investment (S = I)**.

<!-- -->

- **Step 2 — Classical full-employment assumption & Keynes's critique (N3-9, F3-69):**

  - *Link from Step 1:* Mythili asks: "If factories are shut in a recession, do savers still save just because r rises?"

  - Classical assumption (N3-9): **Full employment** automatically holds via flexible wages, prices, and interest rates (**Say's Law**: *"supply creates its own demand"*).

  - Keynes's critique (F3-69): Classical theory is **indeterminate** because saving depends on **income (Y)**, which itself changes whenever investment and interest rates move; it also ignores **hoarding / liquidity preference** and assumes unrealistic full employment during recessions.

- **Step 3 — Keynes's Liquidity Preference Theory (1936) & the 3 motives (F3-70, F3-71):**

  - *Link from Step 2:* Having torn down the Classical view, John Maynard Keynes wrote *The General Theory of Employment, Interest and Money* (**1936**) and offered a purely **monetary** theory.

  - Plain 1-sentence intro: **Liquidity preference** is the desire to hold ready cash in your hand or savings account rather than lock it into bonds; **interest** is the **reward for parting with liquidity** for a specified period.

  - Two-asset choice (cash vs bonds) and **Three Motives for holding cash** (F3-71)—memory hook **T-P-S ("Tea, Pharmacy, Share-market")**:

    1.  **Transactions motive** — daily bills (depends on **income Y**).

    2.  **Precautionary motive** — medical/rainy-day emergencies (depends on **income Y**).

    3.  **Speculative motive** — waiting for better bond prices (depends **inversely on interest rate r**).

  - Trap callout: *"Preference motive"* is NOT one of the three motives!

- **Step 4 — Money Demand Curve (Md), inverse bond-price link, and Liquidity Trap (F3-73, F3-74, F3-75, F3-72):**

  - *Link from Step 3:* Now put Mythili's guard on a board: vertical axis = interest rate r, horizontal axis = quantity of money demanded Md.

  - Equation (F3-74): Md = L1(Y) + L2(r), where L1(Y) = transactions + precautionary (rises with Y) and L2(r) = speculative (falls as r rises). Hence Md slopes **downward** (F3-73: higher r raises the opportunity cost of holding zero-interest cash).

  - **Inverse bond-price link (F3-75):** When market r is **high**, bond prices are **low** (cheap to buy, likely to rise) → people buy bonds, holding **less speculative cash**. When r is **low**, bond prices are **high** (risk of capital loss if r rises) → people hold **cash**.

  - **Liquidity Trap (F3-72):** At a very low interest rate, everyone expects bond prices to fall, so the speculative Md curve becomes **perfectly elastic (horizontal)**. Pumping in more money cannot push r lower—**monetary policy becomes ineffective; fiscal policy works**.

- **Step 5 — Money-market equilibrium (Ms = Md) & bond-market adjustment (F3-76, F3-77, F3-78):**

  - *Link from Step 4:* Anusuya draws a **vertical** line for the central bank's fixed Money Supply (Ms) cutting across the downward-sloping Md curve—that crossing sets equilibrium interest rate r\*.

  - Adjustment if r \> r\* (e.g., actual 12% vs equilibrium 10%, F3-77): **Excess money supply** → people hold more cash than they want → they **buy bonds** → bond prices **rise** → interest rate **falls** back to r\*.

  - Adjustment if r \< r\* (F3-78): **Cash shortage (Md \> Ms)** → people **sell bonds** to get cash → bond prices **fall** → interest rate **rises** back to r\*.

- **Step 6 — Shifting Money Supply (Ms) & transmission to GDP (F3-79, F3-80, F3-81):**

  - *Link from Step 5:* What if RBI prints/injects extra liquidity? The vertical Ms line shifts **rightward**.

  - Normal case (F3-79, F3-80): Higher Ms → excess cash → bond buying → **lower r** → **higher investment I** → **higher aggregate demand and output Y** (via the multiplier).

  - Liquidity-trap exception (F3-81): On the horizontal stretch of Md, shifting Ms rightward leaves r\* **unchanged** because the public simply absorbs all added cash.

- **Step 7 — Shifting Money Demand (Md / LP1 → LP2) vs moving along Md (F3-82, F3-83, F3-84):**

  - *Link from Step 6:* Finally, Mythili asks what moves the Md curve itself when Ms stays fixed.

  - **Movement ALONG Md**: caused **only** by a change in the **interest rate r**.

  - **Rightward/upward shift (LP1 → LP2, raising r\*)**: rise in **real income Y**, rise in **general price level P** (F3-82), or **heightened economic uncertainty / financial panic** (F3-84, unless the central bank accommodates with extra liquidity).

  - **Leftward shift (lowering r\*)**: **financial innovations** that reduce cash need—**UPI, digital payments, ATMs, interest-bearing sweep accounts** (F3-83).

### 3. Depth per Step

- **Step 1 (Classical theory & proponents):** Asked often (7+ recalls on other names, 6+ on proponents) — teach slowly with clear side-by-side labels.

- **Step 2 (Full employment & Keynes's critique):** Asked regularly (IEIFS-0353, 0355, 1506) — teach clearly with the recession example.

- **Step 3 (Keynes LPT, 1936 book, 3 motives):** Asked very often (18+ recalls on LPT, 12 on Keynes, 6 on book) — teach slowly with T-P-S hook.

- **Step 4 (Md curve, inverse bond link, Liquidity Trap):** Asked very often — teach slowly with bond-price see-saw visual.

- **Step 5 (Ms = Md equilibrium & adjustment):** Asked regularly (IEIFS-1511, 5 recalls) — teach slowly with the 12% vs 10% bond-buying walkthrough.

- **Step 6 (Ms shift & transmission + trap exception):** Asked regularly (IEIFS-1512) — teach clearly with arrow chain Ms ↑ → r ↓ → I ↑ → Y ↑.

- **Step 7 (Md shifters: income, prices, UPI, panic):** Asked regularly (IEIFS-0366, 1510, 1513) — teach clearly with movement-vs-shift test.

### 4. Confusions (5 Pairs)

1.  **Classical Theory vs Keynesian LPT:** Officers swap "real" and "monetary". *Test:* Classical = **real** (saving/waiting = investment); Keynes = **monetary** (reward for **parting with liquidity**, Ms = Md).

2.  **Classical Theory vs Loanable Funds Theory:** Officers lump them together. *Test:* Classical (Marshall, Pigou, Fisher) is **purely real**; Loanable Funds (Robertson, Ohlin) mixes real saving/investment with monetary hoarding/bank credit.

3.  **Transactions/Precautionary vs Speculative Motive:** Officers tie transactions demand to r. *Test:* **Transactions & Precautionary** depend on **income Y** (L1(Y)); **Speculative** depends **inversely on r** (L2(r)).

4.  **Movement ALONG Md vs Shift OF Md:** Officers shift Md when r changes. *Test:* Change in **r** = movement **along** Md; change in **Y, P, UPI, or panic** = **shift** of Md.

5.  **Policy Power inside a Liquidity Trap:** Officers think monetary policy is strongest when rates are near zero. *Test:* Inside a liquidity trap (horizontal Md), **monetary policy is ineffective**; **fiscal policy** is effective.

### 5. Mind Map

- **Centre:** Theories of Interest (B08)

  - **Classical (Real)**

    - Marshall, Pigou, Fisher

    - Saving = Investment

    - Reward for waiting

    - Full employment, Say's Law

    - Indeterminate (Keynes critique)

  - **Keynes LPT (1936)**

    - Purely monetary phenomenon

    - Parting with liquidity

    - Transactions & Precautionary: Y

    - Speculative: inverse to r

    - Bonds & r: inverse

  - **Equilibrium (Ms = Md)**

    - Vertical Ms, downward Md

    - r \> r\*: buy bonds

    - r \< r\*: sell bonds

    - Liquidity trap: horizontal Md

  - **Curve Shifts**

    - Ms right → r falls

    - Y, P, panic → Md right

    - UPI/ATMs → Md left

    - r change: move along

### 6. Sums

- No numerical calculation sums are tested in B08; keep the 12% vs 10% bond-adjustment example conceptual (no calculator drill needed).

### 7. Case (5-Mark) & 5 Past-Exam Style Questions

- **5-Mark Case (Kaveri Nagar Bank, Erode):** Meenakshi, a treasury trainee at Kaveri Nagar Bank in Erode, is studying a money-market chart where the vertical Money Supply curve (Ms) intersects the downward-sloping Money Demand curve (Md) at an equilibrium interest rate of 8%. Yesterday, short-term rates briefly stood at 10% before settling back to 8%. Next month, festive retail sales surge across the city, raising nominal incomes while Ms stays unchanged; simultaneously, a rumour of bank stress causes households to hoard extra cash.

  1.  When the market rate stood at 10% (above the 8% equilibrium), was there an excess supply of money or an excess demand for money, and what bond-market action brought the rate back to 8%? *(Ans: Excess supply of money; households bought bonds, pushing bond prices up and interest rates down to 8%.)*

  2.  How do the surge in festive nominal income and the cash-hoarding panic shift the Md curve, and what happens to the equilibrium interest rate (with fixed Ms)? *(Ans: Both shift Md rightward/upward, raising the equilibrium interest rate above 8%.)*

  3.  Suppose instead that Erode's shops rapidly adopt UPI and interest-bearing sweep accounts. Which way does Md shift, and what happens to r\*? *(Ans: Md shifts leftward, lowering r\*.)*

  4.  Under Keynes's Liquidity Preference Theory, which two cash-holding motives are driven by income Y, and which motive is driven inversely by r? *(Ans: Transactions and Precautionary depend on Y; Speculative depends inversely on r.)*

  5.  If the economy fell into a Keynesian liquidity trap at very low interest rates, how would a rightward shift in Ms affect r\*? *(Ans: r\* would remain unchanged because Md is horizontal and the public absorbs all added cash.)*

<!-- -->

- **5 Past-Exam Style Questions (Untouched Points):**

  1.  *(Who)* Who authored *The General Theory of Employment, Interest and Money* (1936) and propounded that interest is a purely monetary phenomenon? *(Ans: John Maynard Keynes.)*

  2.  *(Define)* By which alternative names is the Classical Theory of the Rate of Interest also known? *(Ans: Real Theory, Savings-Investment Theory, Capital Theory, or Demand and Supply Theory.)*

  3.  *(Incorrect-statement)* Which of the following is **NOT** one of Keynes's three motives for holding liquid money? (a) Transactions motive; (b) Precautionary motive; (c) Speculative motive; (d) Preference motive. *(Ans: (d) Preference motive.)*

  4.  *(Define)* Which core assumption of the Classical theory of employment (linked to Say's Law) was Keynes's main target of criticism? *(Ans: The assumption of automatic full employment via flexible wages, prices, and interest rates.)*

  5.  *(Define)* Trace the Keynesian monetary transmission chain when the central bank shifts Ms rightward outside a liquidity trap. *(Ans: Higher Ms → lower interest rate r → higher investment I → higher aggregate demand and output Y via the multiplier.)*

### 8. Homework

- **Question:** "Keynes proved Classical saving depends on income Y, while Classical economists said income depends on investment I and r—so if goods-market saving/investment and money-market liquidity preference both depend on Y and r, how can we pin down r and Y at the **exact same time** on one graph?" *(Answered in B09's opening.)*

### Machine-Checked Mapping Table (B08)

lesson,step,fids,qids

B08,1,F3-67 F3-68,IEIFS-0354 IEIFS-0356 IEIFS-0357 IEIFS-1504 IEIFS-1505

B08,2,N3-9 F3-69,IEIFS-0353 IEIFS-0355 IEIFS-1506

B08,3,F3-70 F3-71,IEIFS-0359 IEIFS-0360 IEIFS-0361 IEIFS-0362 IEIFS-0363 IEIFS-0364 IEIFS-0365 IEIFS-1508 IEIFS-1509

B08,4,F3-72 F3-73 F3-74 F3-75,IEIFS-1507

B08,5,F3-76 F3-77 F3-78,IEIFS-1511

B08,6,F3-79 F3-80 F3-81,IEIFS-1512

B08,7,F3-82 F3-83 F3-84,IEIFS-0366 IEIFS-1510 IEIFS-1513



# Class B09 — IS and LM: Two Markets on One Graph (B4.7)

### 1. Goal & Opening

- **Goal:** By the end of this class, an officer can explain the Hicks-Hansen IS-LM synthesis, state the market, slope, and derivation order of IS and LM, and trace how fiscal policy (IS shift) and monetary policy (LM shift) move equilibrium income Y and interest rate r.

- **Opening (Tawa Bank, Itarsi — answers B08 Homework):** Mythili holds up two sticky notes from yesterday's homework: "One note says the soya mill's investment sets r; the other says the guard's cash preference sets r—both need to know the town's income Y first!" Anusuya draws a single X on the branch whiteboard: "Just like railway tracks from Delhi and Mumbai cross at Itarsi Junction, **John Hicks (1937)** and **Alvin Hansen** put both markets on one graph—the crossing point gives you Y and r together."

### 2. Steps (5 Steps)

- **Step 1 — What the Hicks-Hansen IS-LM Synthesis joins together (F3-85):**

  - *Link from opening:* Start with the two names and the two halves they stitched into one picture.

  - Plain 1-sentence intro: **IS-LM** is a single map with **income (Y)** on the horizontal floor and **interest rate (r)** on the vertical wall, showing where the **goods market (IS)** and the **money market (LM)** are both in balance at once.

  - Originators: **John Hicks (1937)** and **Alvin Hansen**—synthesising Classical real-sector equilibrium (**IS**: Investment = Saving, goods market) and Keynesian monetary-sector equilibrium (**LM**: Liquidity preference = Money supply, money market) to determine **r and Y simultaneously**.

<!-- -->

- **Step 2 — The IS Curve: goods market, downward slope, and fiscal shifts (F3-86):**

  - *Link from Step 1:* First trace the "goods-train" track—the **IS curve** (real sector, I = S).

  - Why **IS slopes DOWNWARD**: lower interest rate r → cheaper loans for Itarsi's factories → higher investment I → higher equilibrium income Y.

  - *(Note \[FACT?\] for two textbook exam stems IEIFS-1516 and IEIFS-1517 not explicitly written in F3-86: the slope of IS depends on the interest sensitivity of investment and the size of the multiplier, and the horizontal shift from ΔG equals ΔG × k.)*

  - **Fiscal policy shifts IS:** Expansionary fiscal policy (higher government spending G or lower taxes T) shifts **IS RIGHTWARD** → **higher Y and higher r** (the higher r partially **crowds out** private investment). Contractionary fiscal policy shifts **IS LEFTWARD**.

- **Step 3 — The LM Curve: money market, upward slope, and monetary shifts (F3-87, N3-11):**

  - *Link from Step 2:* Now lay the "money-train" track across it—the **LM curve** (money market, L = M, derived from Keynes's Liquidity Preference Theory).

  - Why **LM slopes UPWARD**: higher income Y → shoppers and traders need more transactions cash L1(Y) → with fixed Ms, interest rate r must **rise** to clear the money market.

  - **Monetary policy shifts LM (NEVER IS):**

    - Expansionary monetary policy (higher Ms, F3-87) shifts **LM RIGHTWARD** → **higher Y and lower r**.

    - Contractionary monetary policy (e.g., selling government securities via **OMOs** or **raising CRR**, N3-11) shrinks bank liquidity and Ms → shifts **LM LEFTWARD (upward)** → **higher r**, curbs investment and aggregate demand, and moderates inflation.

- **Step 4 — The 4-step Hicks-Hansen sequence (N3-10):**

  - *Link from Step 3:* Examiners love testing the exact order in which Hicks and Hansen build equilibrium—teach it as a 4-stop railway story with hook **G-M-X-S ("Goods, Money, Cross, Shift")**:

    1.  **Goods (IS):** Derive saving-investment schedule and goods-market equilibrium (I = S) across interest rates → downward-sloping **IS**.

    2.  **Money (LM):** Combine transactions/precautionary demand L1(Y), speculative demand L2(r), and fixed Ms → upward-sloping **LM**.

    3.  **Cross (Y\*, r\*):** Intersect IS and LM in (Y, r) space → simultaneous equilibrium in both markets.

    4.  **Shift (Policy):** Shift **IS** for fiscal policy or **LM** for monetary policy to trace the new Y and r.

<!-- -->

- **Step 5 — Side-by-side policy matrix (Fiscal vs Monetary on IS-LM):**

  - *Link from Step 4:* Anusuya puts a 2-row card on the desk so Mythili can answer any 4-statement elimination question in 10 seconds:

    - Fiscal expansion (G ↑ / T ↓) → **IS right** → Y ↑, r ↑ (crowding out).

    - Monetary expansion (Ms ↑) → **LM right** → Y ↑, r ↓.

    - Monetary tightening (OMO sale / CRR hike) → **LM left** → Y ↓, r ↑ (cools inflation).

### 3. Depth per Step

- **Step 1 (Hicks-Hansen & dual-market definition):** Asked very often (17+ recalls on IS-LM, 7 on who merged them) — teach slowly with the railway-junction crossing visual.

- **Step 2 (IS slope & fiscal shift):** Asked very often (IEIFS-0367, 0372, 0373, 0378, 1515) — teach slowly with clear crowding-out note.

- **Step 3 (LM slope & monetary expansion/tightening):** Asked very often (IEIFS-0374, 0383, 1514) — teach slowly with OMO sale / CRR hike example.

- **Step 4 (4-step sequence):** Asked regularly in Order form (IEIFS-0368, 0369) — teach as the G-M-X-S story.

- **Step 5 (Policy matrix):** Asked very often in multi-statement stems (IEIFS-1515, 0374) — quick visual drill.

### 4. Confusions (4 Pairs)

1.  **IS Slope vs LM Slope:** Officers flip which slopes down and which slopes up. *Test:* **IS** slopes **down** (lower r boosts I and Y); **LM** slopes **up** (higher Y raises cash demand and r).

2.  **Which Policy Shifts Which Curve:** Officers shift LM for government spending or IS for RBI rate moves. *Test:* **Government (G, T — fiscal)** shifts **IS**; **RBI (Ms, OMO, CRR — monetary)** shifts **LM**.

3.  **Direction of r under Fiscal vs Monetary Expansion:** Officers think both expansions lower r. *Test:* Fiscal expansion (**IS right**) **raises r** (crowding out); monetary expansion (**LM right**) **lowers r**.

4.  **Originators of IS-LM:** Officers pick Adam Smith or Irving Fisher. *Test:* **John Hicks (1937)** and **Alvin Hansen** created the IS-LM synthesis (joining Classical IS with Keynesian LM).

### 5. Mind Map

- **Centre:** IS-LM Model (B09)

  - **Originators**

    - John Hicks (1937)

    - Alvin Hansen

    - Joins Classical + Keynes

    - Sets Y and r

  - **IS Curve (Goods)**

    - Investment = Saving

    - Slopes downward

    - Fiscal expansion: IS right

    - Y rises, r rises

    - Causes crowding out

  - **LM Curve (Money)**

    - Liquidity = Money supply

    - Slopes upward

    - Monetary expansion: LM right

    - Y rises, r falls

    - OMO sale: LM left

  - **4-Step Order (G-M-X-S)**

    - Derive IS (I=S)

    - Derive LM (L=M)

    - Intersect for Y\*, r\*

    - Shift IS or LM

### 6. Sums

- No numerical calculator sums in B09 (purely graphical/conceptual).

### 7. Case (5-Mark) & 5 Past-Exam Style Questions

- **5-Mark Case (Mahanadi Bank, Cuttack):** Vivek, an economic researcher at Mahanadi Bank in Cuttack, is explaining two simultaneous national policy announcements to his branch credit team on a whiteboard showing income Y on the horizontal axis and interest rate r on the vertical axis. Policy A is a major central government highway spending package (G ↑). Policy B is an RBI inflation-control move selling government securities via Open Market Operations (OMOs) and raising CRR.

  1.  Which two economists synthesised the real-sector and monetary-sector frameworks into this IS-LM graph? *(Ans: John Hicks (1937) and Alvin Hansen.)*

  2.  Which curve does Policy A (higher government highway spending) shift, in which direction, and what happens to Y and r? *(Ans: Shifts the IS curve rightward, raising both equilibrium income Y and interest rate r.)*

  3.  What unintended effect on private investment can Policy A's higher interest rate produce? *(Ans: Partial crowding out of private investment.)*

  4.  Which curve does Policy B (OMO sales and CRR hike) shift, in which direction, and does it shift the IS curve? *(Ans: Shifts the LM curve leftward/upward, raising r and curbing investment/demand; it does NOT shift the IS curve.)*

  5.  State the equilibrium condition and slope of each curve (IS and LM). *(Ans: IS = goods market I = S, downward-sloping; LM = money market L = M, upward-sloping.)*

<!-- -->

- **5 Past-Exam Style Questions (Untouched Points):**

  1.  *(Define)* From which economic theory is the LM curve derived in the Hicks-Hansen synthesis? *(Ans: Keynes's Liquidity Preference Theory of Interest.)*

  2.  *(Order)* Arrange the four stages of the Hicks-Hansen IS-LM synthesis in the correct sequence: (1) Shift IS or LM for policy impact; (2) Derive the downward-sloping IS curve from I = S; (3) Intersect IS and LM in (Y, r) space for simultaneous (Y\*, r\*); (4) Derive the upward-sloping LM curve from L1(Y) + L2(r) = Ms. *(Ans: 2 → 4 → 3 → 1.)*

  3.  *(Incorrect-statement)* Which statement about the IS-LM model is **incorrect**? (a) Along IS, planned investment equals saving; (b) Along LM, money demand equals money supply; (c) The intersection determines Y and r simultaneously; (d) Expansionary monetary policy shifts the IS curve rightward. *(Ans: (d) — monetary expansion shifts LM rightward, not IS.)*

  4.  *(Define)* Why does the LM curve slope upward to the right? *(Ans: Higher income Y increases transactions demand for money, requiring a higher interest rate r to restore money-market equilibrium for a fixed money supply.)*

  5.  *(Define)* What happens to Y and r when expansionary monetary policy shifts the LM curve rightward? *(Ans: Equilibrium income Y rises and the equilibrium interest rate r falls.)*

### 8. Homework

- **Question:** "Even when the IS and LM curves cross neatly on paper, real towns like Itarsi do not grow in a straight line—some years the grain mandi booms and overtime runs late, and two years later sheds stand empty. What do economists call these economy-wide waves, and how many phases do they pass through?" *(Answered in B10's opening.)*

### Machine-Checked Mapping Table (B09)

lesson,step,fids,qids

B09,1,F3-85,IEIFS-0371 IEIFS-0372 IEIFS-0375 IEIFS-0376 IEIFS-0377 IEIFS-0379 IEIFS-0380 IEIFS-0381 IEIFS-0382 IEIFS-1514

B09,2,F3-86,IEIFS-0367 IEIFS-0373 IEIFS-0378

B09,3,F3-87 N3-11,IEIFS-0374 IEIFS-0383

B09,4,N3-10,IEIFS-0368 IEIFS-0369

B09,5,,IEIFS-1515

B09,CHECK,,IEIFS-1516 IEIFS-1517



- **CHECK note (IEIFS-1516, IEIFS-1517):** Fact F3-86 states that the IS curve slopes downward and shifts rightward on higher government spending G, but does **not** explicitly state the horizontal shift formula (ΔG × k, tested in IEIFS-1516) or the two slope determinants (interest elasticity of investment and size of multiplier, tested in IEIFS-1517). Add one short fact row for those two textbook points before scripting.


# JAIIB IEIFS — Class Plans: B07 to B11 (Part 2 of 2: B10, B11 & End-of-Pack Note)

## Input File Verification (All Files in Pack B07–B11)

All 10 CSV files in CAIIB/JAIIB/IEIFS/\_plan/ were read in full and match the counts and last IDs in to_gemini.md:

| **File**          | **Rows Seen** | **Last ID** | **Match** |
|-------------------|---------------|-------------|-----------|
| B07_facts.csv     | 13            | N18-1       | Exact     |
| B07_questions.csv | 23            | IEIFS-1503  | Exact     |
| B08_facts.csv     | 19            | F3-84       | Exact     |
| B08_questions.csv | 23            | IEIFS-1513  | Exact     |
| B09_facts.csv     | 5             | N3-11       | Exact     |
| B09_questions.csv | 20            | IEIFS-1517  | Exact     |
| B10_facts.csv     | 10            | N3-15       | Exact     |
| B10_questions.csv | 36            | IEIFS-1537  | Exact     |
| B11_facts.csv     | 14            | N12-8       | Exact     |
| B11_questions.csv | 26            | IEIFS-1584  | Exact     |

Also read: CAIIB/JAIIB/IEIFS/\_plan/pattern.md (used for question forms, sums, and case design only; all rules, figures, and dates below come strictly from the numbered facts).

# Class B10 — The Business Cycle and Its Phases (B5.1, B5.2)

### 1. Goal & Opening

- **Goal:** By the end of this class, an officer can identify the defining traits of a business cycle, classify leading, coincident, and lagging indicators, sequence and diagnose all phases (Expansion/Boom, Peak, Contraction/Recession, Trough/Depression, Recovery) and V-shaped recovery, and state the matching counter-cyclical policy and banking impact.

- **Opening (Tawa Bank, Itarsi — answers B09 Homework):** Mythili answers her own B09 homework at the morning huddle: she shows Anusuya two folders from the Itarsi factory estate—two years ago the cement and tractor-trailer yards ran double shifts and begged for working-capital loans; today unsold cement bags are stacked to the shed roof and two accounts have slipped into overdue. Deshraj taps the ledger: "Every town rides waves—good years, peak heat, slowdown, bottom, and climb-back. Economists call that the **business cycle**, and no boom lasts forever."

### 2. Steps (7 Steps)

- **Step 1 — What a business cycle is (and what it is NOT) (F3-88, F3-89):**

  - *Link from opening:* Before naming the phases, Mythili needs the exact traits examiners test in 6-statement "NOT a characteristic" questions.

  - Plain 1-sentence intro: A **business cycle** is a **wave-like, recurrent** rise and fall in the whole economy's output, jobs, income, and prices—like tides that keep returning, but never on a fixed calendar clock.

  - Core traits: **Recurrent** (booms never continue indefinitely), **NOT strictly periodic** (no fixed 5-year or 10-year clock in duration or amplitude), **synchronic and pervasive / economy-wide** across sectors (NOT confined to a few industries), and **international** in transmission.

  - Sector severity (F3-89): **Durable-goods and capital-goods** industries (cement, machinery, tractors) swing far more sharply than **non-durable consumer goods** (salt, soap, milk). Also note contractions are typically sharper/more sudden than expansions (IEIFS-1521).

- **Step 2 — Leading, Coincident, and Lagging indicators (F3-90):**

  - *Link from Step 1:* Anusuya asks how a bank branch knows which way the wave is turning before loans sour.

  - Teach as a 3-car train passing Itarsi station—hook **L-C-L ("Engine, Coaches, Guard-van")**:

    1.  **Leading indicators** (turn *before* GDP): **stock indices, new building permits, PMI new orders**.

    2.  **Coincident indicators** (move *with* GDP): **industrial production, retail sales, payrolls**.

    3.  **Lagging indicators** (turn *after* GDP): **unemployment rate, CPI, bank NPA ratios**.

- **Step 3 — The 4 Classic Phases in order + Recovery (F3-91, N3-13, N3-14):**

  - *Link from Step 2:* Now walk around the full wave in strict sequence—hook **E-P-C-T-R ("Every Peak Comes To Rest, then Rises")**:

    1.  **Expansion / Boom:** Rising GDP, falling unemployment, growing spending, profits, credit, and optimism; late-stage **Boom** reaches near-full capacity with rising wages, prices, and demand exceeding sustainable output.

    2.  **Peak:** Upper turning point at or near full capacity with rising cost pressures—immediately followed by **Recession/Contraction** (never lasting forever).

    3.  **Contraction / Recession:** Moderate downturn after a peak (technically often **two consecutive quarters of negative GDP growth**), falling demand and sales, **unplanned/involuntary inventory build-up**, price cuts, low/falling inflation, declining capex, and rising unemployment.

    4.  **Trough / Depression:** Lowest turning point. A **Depression** is far deeper and more prolonged than a standard recession—severely depressed aggregate demand, **lowest prices / deflation risk**, heavy unemployment, excess capacity, and broad stagnation.

    5.  **Recovery (N3-14):** Follows the **Trough/Depression** and leads back into **Expansion/Boom**—output/GDP, employment, household income, investment, and credit demand turn upward again while inflation remains moderate and fresh NPA slippages ease.

<!-- -->

- **Step 4 — Deep dive: Boom vs Recession vs Depression (N3-13):**

  - *Link from Step 3:* Because 15+ past questions test picking the exact phase from a list of symptoms, put **Boom**, **Recession**, and **Depression** side by side with one killer clue each: Boom = near-full capacity + rising wages/prices; Recession = moderate downturn + 2 negative GDP quarters + involuntary inventory; Depression = severe prolonged trough + lowest prices + mass unemployment.

- **Step 5 — Recovery Shapes: V-Shaped ("V Type Economy") vs U, L, W, K (N3-12, N3-15):**

  - *Link from Step 4:* Not every climb out of a trough looks the same—Deshraj draws five letters on a notepad.

  - **V-shaped recovery ("V Type Economy")**: a **sharp, steep contraction** followed immediately by an equally **swift, strong rebound** back to or above the pre-crisis output trajectory, leaving **minimal permanent scarring** to productive capacity.

  - Contrast in 1 line each: **U-shaped** (prolonged flat bottom/trough), **L-shaped** (prolonged stagnation), **W-shaped** (double-dip), **K-shaped** (uneven sectoral recovery).

- **Step 6 — Counter-Cyclical Policy: RBI vs Government (F3-92):**

  - *Link from Step 5:* Mythili asks what authorities do when the wave swings too high or too low.

  - **Counter-cyclical policy** means leaning *against* the wave:

    - **Overheating Expansion/Boom:** **Tighten** — raise repo rate (monetary) and cut fiscal deficit (fiscal) to cool inflation.

    - **Contraction/Recession:** **Stimulate** — cut repo rate (monetary), raise public spending, and cut taxes (fiscal) to revive demand.

  <!-- -->

  - Trap callout (IEIFS-0384): Controlling money supply and interest rates is **monetary policy (RBI)**, NOT fiscal policy (Government).

<!-- -->

- **Step 7 — Banking Impact across phases (F3-93):**

  - *Link from Step 6:* Anusuya closes the loop on Tawa Bank's own balance sheet: in **Expansion**, credit growth and fee income surge—the hidden danger is **lax underwriting**; in **Contraction/Trough**, defaults and **NPAs peak**, which is why **counter-cyclical capital buffers** are built during good years.

### 3. Depth per Step

- **Step 1 (Characteristics: recurrent, non-periodic, pervasive):** Asked very often (18+ recalls + 5 incorrect-statement Qs) — teach slowly with clear TRUE/FALSE triggers.

- **Step 2 (Leading / Coincident / Lagging indicators):** Asked regularly (IEIFS-0385) — teach with the 3-car train hook.

- **Step 3 (4 phases + Recovery order):** Asked very often (Rank \#8 top sub-topic, 8/8 cycles, 30 distinct Qs) — teach slowly with E-P-C-T-R order hook.

- **Step 4 (Boom vs Recession vs Depression clues):** Asked very often (IEIFS-0388, 0389, 0396–0399, 1522, 1525–1537) — teach slowly with symptom table.

- **Step 5 (V-shaped recovery vs U/L/W/K):** Asked often (IEIFS-0391 8 recalls, 0400, 1527) — teach clearly with 5-letter visual.

- **Step 6 (Counter-cyclical policy):** Asked regularly (IEIFS-0384, 1523, 1534) — teach clearly with monetary vs fiscal boundary.

- **Step 7 (Banking impact & NPAs):** Asked in topic/scenario stems (IEIFS-0395, 0398, 0399, 1526) — clear branch-ledger walkthrough.

### 4. Confusions (5 Pairs)

1.  **Recurrent vs Strictly Periodic:** Officers mark "occurs every 5 or 10 years" as true. *Test:* Business cycles **recur**, but are **NOT strictly periodic** in duration or amplitude.

2.  **Recession vs Depression:** Officers use the two words interchangeably. *Test:* **Recession** is a moderate downturn (often 2 consecutive quarters of negative GDP growth); **Depression** is a **severe, prolonged trough** with lowest prices and heavy unemployment.

3.  **Peak vs Trough:** Officers slip on rapid-fire stems. *Test:* **Peak** = highest turning point (before Recession); **Trough** = lowest turning point (before Recovery).

4.  **Lagging vs Leading Indicators:** Officers call unemployment or bank NPAs "leading". *Test:* **Stock indices, building permits, PMI new orders** = **Leading**; **unemployment, CPI, NPAs** = **Lagging**.

5.  **V-Shaped vs U-Shaped vs W-Shaped Recovery:** Officers blur the shapes. *Test:* **V** = swift immediate rebound (minimal scarring); **U** = prolonged flat bottom; **W** = double-dip; **L** = lasting stagnation; **K** = uneven sectors.

### 5. Mind Map

- **Centre:** Business Cycles (B10)

  - **Core Traits**

    - Wave-like and recurrent

    - Not strictly periodic

    - Synchronic and pervasive

    - Capital goods swing sharper

  - **Indicators (L-C-L)**

    - Leading: stocks, permits, PMI

    - Coincident: output, sales, payrolls

    - Lagging: unemployment, CPI, NPAs

  - **Phases (E-P-C-T-R)**

    - Expansion / Boom: overheating

    - Peak: upper turning point

    - Recession: 2 negative quarters

    - Depression / Trough: lowest prices

    - Recovery: climb from trough

  - **Recovery Shapes**

    - V: sharp drop, swift rebound

    - U: prolonged flat trough

    - W: double-dip recovery

    - L: lasting stagnation

    - K: uneven sectoral split

  - **Policy & Banks**

    - Boom: tighten rates, deficit

    - Recession: cut rates, spend

    - Expansion: lax underwriting risk

    - Contraction: NPAs peak

### 6. Sums

- No numerical calculator sums in B10.

### 7. Case (5-Mark) & 5 Past-Exam Style Questions

- **5-Mark Case (Sabarmati Bank, Anand):** Harpreet, a branch risk officer at Sabarmati Bank in Anand, reviews the local industrial belt after three consecutive years of strong GDP growth, falling unemployment, soaring credit off-take, and rising wage pressures. Six months later, GDP contracts for two consecutive quarters, machinery manufacturers report unplanned inventory build-up and cut prices, and corporate fresh slippages rise. The central bank responds by cutting its policy rate, while the government raises public infrastructure spending.

  1.  Which business-cycle phase describes the earlier three-year period of rising GDP, falling unemployment, and growing spending and profits? *(Ans: Expansion / Boom phase.)*

  2.  Which phase has the economy entered after two consecutive quarters of negative GDP growth with unplanned inventory build-up and price cuts? *(Ans: Contraction / Recession phase.)*

  3.  Between capital-goods makers (machinery) and non-durable consumer-goods makers (packaged food), which sector will fluctuate more sharply during this downturn? *(Ans: Capital-goods / durable-goods sector.)*

  4.  Classify **bank NPA ratios** and **PMI new orders** into leading, coincident, or lagging indicators. *(Ans: Bank NPA ratios = Lagging indicator; PMI new orders = Leading indicator.)*

  5.  What kind of policy response are the central bank (rate cut) and government (higher public spending) conducting? *(Ans: Counter-cyclical expansionary policy—monetary easing and fiscal stimulus.)*

<!-- -->

- **5 Past-Exam Style Questions (Untouched Points):**

  1.  *(Incorrect-statement)* Which of the following is **NOT** a characteristic of a business cycle? (a) Recurrent and wave-like; (b) Pervasive and synchronic across sectors; (c) Strictly periodic with a fixed 5-year length; (d) International in transmission. *(Ans: (c).)*

  2.  *(Define)* In which phase of the business cycle are the prices of goods at their lowest alongside severely depressed demand and heavy unemployment? *(Ans: Depression / Trough phase.)*

  3.  *(Order)* Which phase of the business cycle immediately follows the **Peak (Boom)**, and which phase immediately follows the **Trough**? *(Ans: Contraction/Recession follows Peak; Recovery follows Trough.)*

  4.  *(Define)* Which recovery shape features a sharp, steep contraction followed immediately by a rapid, strong rebound back to pre-crisis output with minimal permanent scarring? *(Ans: V-shaped recovery / "V Type Economy".)*

  5.  *(Define)* Which phase follows the Trough when GDP, employment, and credit demand turn upward again while inflation remains moderate and fresh NPA slippages ease? *(Ans: Recovery phase.)*

### 8. Homework

- **Question:** "When the business cycle overheats into a Boom or dips into a Recession, we just said RBI raises or cuts the **policy repo rate**—but *who* inside or outside RBI actually votes on that rate, how many people sit at the table, and what breaks a 3–3 tie?" *(Answered in B11's opening.)*

### Machine-Checked Mapping Table (B10)

lesson,step,fids,qids

B10,1,F3-88 F3-89,IEIFS-0385 IEIFS-1518 IEIFS-1519 IEIFS-1520 IEIFS-1521

B10,2,F3-90,

B10,3,F3-91 N3-14,IEIFS-0387 IEIFS-0390 IEIFS-0392 IEIFS-0393 IEIFS-0394 IEIFS-0395 IEIFS-0399 IEIFS-1524 IEIFS-1529 IEIFS-1530 IEIFS-1532 IEIFS-1533 IEIFS-1535

B10,4,N3-13,IEIFS-0388 IEIFS-0389 IEIFS-0396 IEIFS-0397 IEIFS-0398 IEIFS-1522 IEIFS-1525 IEIFS-1526 IEIFS-1528 IEIFS-1531 IEIFS-1536 IEIFS-1537

B10,5,N3-12 N3-15,IEIFS-0391 IEIFS-0400 IEIFS-1527

B10,6,F3-92,IEIFS-0384 IEIFS-1523 IEIFS-1534

B10,7,F3-93,



# Class B11 — Who Sets the Repo Rate: The Monetary Policy Committee (B6.1)

### 1. Goal & Opening

- **Goal:** By the end of this class, an officer can state India's statutory monetary policy objective, operating target (WACR), LAF corridor structure, and current December 2026 policy repo rate, and accurately answer every legal rule on the 6-member Monetary Policy Committee (Sections 45ZA, 45ZB, 45ZI, 45ZN, tenure, quorum, casting vote, and silent period).

- **Opening (Tawa Bank, Itarsi — answers B10 Homework):** At 10:00 AM on a Friday, the tea-stall TV outside Tawa Bank flashes *"MPC hikes Repo Rate by 50 bps to 6.00%"*. Mythili asks Deshraj about yesterday's homework: "Everyone says 'RBI hiked the rate'—does the Governor decide alone in Mumbai?" Anusuya steps out from her cabin with her former HO treasury insight: "Not alone since 2016! Six people sit around one table—three from RBI and three appointed by the Central Government—and their vote is binding on RBI."

### 2. Steps (7 Steps)

- **Step 1 — Primary objective & statutory inflation target (N3-17, F4-1, F4-6):**

  - *Link from opening:* Before meeting the six voters, ask *what rulebook* they are voting to enforce.

  - **Primary objective (N3-17):** Under the **Preamble to the RBI Act, 1934**, the primary objective of monetary policy in India is to **maintain price stability while keeping in mind the objective of growth** (NOT growth alone, NOT exchange-rate stability, and NOT fiscal tasks like setting income tax rates).

  - **Who sets the inflation target (F4-1):** Under **Section 45ZA of the RBI Act, 1934**, the **Central Government** determines the inflation target (in terms of **CPI**) **once in every five years** in consultation with RBI and notifies it in the Official Gazette (currently **4% ± 2%** for April 1, 2026–March 31, 2031, taught in B07).

  - **Accountability on failure (F4-6):** If RBI fails to meet the target (CPI outside 4% ± 2% for **3 consecutive quarters**), it must submit a report to the Central Government explaining **reasons for failure**, **proposed remedial actions**, and **estimated time-period** to achieve the target.

<!-- -->

- **Step 2 — Constitution & 6-Member Composition of the MPC (N12-7, F4-2, F4-3):**

  - *Link from Step 1:* Now that the Central Government has set the 4% ± 2% target, who votes to keep inflation inside it?

  - **Legal birth (N12-7):** Under **Section 45ZB of the RBI Act, 1934** (inserted by the **Finance Act, 2016**), the **Central Government** constitutes the **Monetary Policy Committee (MPC)** by Official Gazette notification—**first constituted on 29 September 2016** (trap: NOT 2018, and NOT by RBI alone).

  - **6 Members in a 3 + 3 split (F4-2)** — hook **"G-D-O + 3 External"** (*5 members excluding the Chairperson*):

    - **3 RBI (internal):** (1) **RBI Governor** (ex-officio **Chairperson**), (2) **Deputy Governor in charge of Monetary Policy**, (3) **one RBI officer** nominated by the Central Board.

    - **3 External:** appointed by the **Central Government**.

    - *Exclusion trap:* Finance Minister, Finance Secretary, Chief Economic Adviser, or SEBI Chairman are **NOT** MPC members.

  - **Binding power & tenure (F4-2, F4-3):** MPC decisions are **binding on RBI** (MPC declares the policy repo rate). External members hold office for **4 years** and are **NOT eligible for re-appointment**.

- **Step 3 — Meetings, Quorum, Casting Vote, and Silent Period (F4-4, F4-5, F4-7, N12-8):**

  - *Link from Step 2:* Mythili asks how the six members actually run a meeting and what happens if they split 3–3.

  - **Meeting frequency (F4-4):** Under **Section 45ZI(1) of the RBI Act, 1934**, RBI must organise **at least 4 meetings a year** (statutory minimum); in practice, **6 bi-monthly meetings** are held annually. *(Trap: "statutorily required to meet at least 6 times" is FALSE!)*

  - **Quorum (F4-5):** **4 Members**, which **must include the Governor** (or, in the Governor's absence, the **Deputy Governor who is an MPC Member**)—not just any 4 members.

  - **Voting & tie-breaker (F4-7):** Each member has **one vote**; in case of an **equality of votes (3–3 tie)**, the **Governor** has a **second or casting vote**.

  - **Silent (blackout) period (N12-8):** Under RBI MPC and Monetary Policy Process Regulations, 2016, MPC members observe a silent period starting **7 days before** the voting/decision day and ending **7 days after** policy announcement (total 14-day window; do not confuse with the 14th-day publication of MPC minutes).

- **Step 4 — Operating Target (WACR) & the Symmetric LAF Corridor (F4-19, N3-20):**

  - *Link from Step 3:* Once the MPC votes on the Repo Rate, how does Anusuya's former Mumbai treasury desk make overnight market rates obey that vote?

  - Plain 1-sentence intro: The **Weighted Average Call Rate (WACR)** is the average interest rate banks charge each other for overnight loans—it is the **operating target** of India's monetary policy (F4-19), steered close to the policy repo rate through liquidity management.

  - **Symmetric LAF Corridor (N3-20):** Effective **April 2022**, the Liquidity Adjustment Facility (LAF) corridor sits symmetrically around the **policy Repo Rate**, with the **MSF rate as the ceiling** and the **SDF rate as the floor** (old trap: before April 8, 2022, Fixed Rate Reverse Repo / FRRR was the floor).

- **Step 5 — Today's Policy Repo Rate & RBI Projections (F4-11, F4-13):**

  - *Link from Step 4:* Anchor the framework in the exact numbers flashing on the Itarsi tea-stall TV.

  - State the changing figures **once, slowly, with date**:

    - **Effective December 4, 2026 (F4-11)**: MPC raised the policy **Repo Rate by 50 bps to 6.00%**, retaining the stance of **calibrated tightening** *(old trap: options may still show 5.25% before Dec 4, 2026, or 5.50% in Jul 2025)*.

    - **As of December 4, 2026 (F4-13)**: RBI projected **FY 2026–27 real GDP growth at 7.5%** and **CPI inflation at 5.3%** (Q3: 6.3%, Q4: 6.1%).

- **Step 6 — Hawkish (Contractionary) vs Dovish (Expansionary) Policy & Monetary vs Fiscal (F4-11, carryover N3-11, F3-92):**

  - *Link from Step 5:* Mythili asks what "calibrated tightening" means in plain branch language.

  - **Hawkish / contractionary policy:** Fights inflation by **raising policy interest rates** and/or absorbing liquidity → shifts LM leftward → **interest rate rises, investment falls, equilibrium income/output falls** (cools aggregate demand).

  - **Expansionary / counter-cyclical easing:** When GDP slows for two quarters and unemployment rises, RBI **lowers benchmark interest rates** to stimulate investment, consumption, and jobs.

  - **Monetary vs Fiscal boundary:** Monetary policy is RBI's tool for the cost and availability of money (price stability & growth); government spending and taxation are **fiscal policy** (Government of India).

- **Step 7 — Quick Statutory Recap Card (Sections 45ZA, 45ZB, 45ZI, 45ZN):**

  - *Link from Step 6:* Deshraj writes the four RBI Act sections on a single sticky note for Mythili's desk—**ZA** (Target, 5 yrs), **ZB** (Board/Committee of 6, Sept 2016), **ZI** (Meetings ≥ 4/yr), **ZN** (Notice/Report on 3-quarter miss).

### 3. Depth per Step

- **Step 1 (Primary objective & Sec 45ZA target):** Asked often (IEIFS-0409, 0418, 0439, 1569, 1572) — teach slowly with Government-vs-RBI distinction.

- **Step 2 (Sec 45ZB, 6 members 3+3, 4-yr non-renewable):** Asked very often (Rank \#1 sub-topic B6.1, 8/8 cycles; 9+ recalls on MPC, 7+ on member count) — teach slowly with "excluding Chairperson = 5" trap.

- **Step 3 (Min 4 meetings, quorum 4 + Governor, casting vote, 7+7 silent period):** Asked very often (IEIFS-0405, 0432, 1548, 1558) — teach slowly with every numeric trap.

- **Step 4 (WACR operating target & SDF–Repo–MSF corridor):** Asked often (IEIFS-0461, 0473) — teach clearly with floor/ceiling visual.

- **Step 5 (Dec 4, 2026 Repo 6.00%, calibrated tightening, FY27 projections):** Asked as live figure — give once slowly with date + old-rate trap.

- **Step 6 (Hawkish/contractionary vs easing & monetary vs fiscal):** Asked regularly (IEIFS-0423, 1557, 1571, 1572) — clear directional drill.

- **Step 7 (4-section card):** Quick consolidation for elimination stems.

### 4. Confusions (5 Pairs)

1.  **Statutory Minimum Meetings (4) vs Practical Meetings (6):** Officers mark "required to meet at least 6 times" as true. *Test:* Law (**Sec 45ZI(1)**) mandates **at least 4 meetings/year**; practice is **6 bi-monthly** meetings.

2.  **Who Sets the Inflation Target vs Who Sets the Repo Rate:** Officers say RBI sets both. *Test:* **Central Government** (in consultation with RBI) sets the **CPI target** every 5 years (Sec 45ZA); **MPC** sets the **policy Repo Rate** (binding on RBI).

3.  **Total MPC Members (6) vs Members Excluding Chairperson (5):** Officers miss the phrase "excluding the Chairman". *Test:* **6 total** (3 RBI + 3 GoI external); **5 excluding the RBI Governor** (Chairperson).

4.  **Operating Target (WACR) vs Primary Objective (Price Stability):** Officers swap the two. *Test:* **Primary objective** = **price stability** (keeping growth in mind); **operating target** = **Weighted Average Call Rate (WACR)**.

5.  **Silent Period (7 days before + 7 days after) vs Minutes Publication (14th day):** Officers mix the two 14-day windows. *Test:* Silent/blackout period = **7 days before** decision day to **7 days after** announcement.

### 5. Mind Map

- **Centre:** Monetary Policy Committee (B11)

  - **Mandate (RBI Act)**

    - Price stability + growth

    - Target: Central Govt, 5 yrs

    - Sec 45ZA: CPI target

    - Sec 45ZN: 3-qtr miss report

  - **MPC Structure (Sec 45ZB)**

    - First constituted: 29 Sep 2016

    - 6 members: 3 RBI + 3 Govt

    - Governor: ex-officio Chair

    - External tenure: 4 yrs, once

    - Decisions binding on RBI

  - **Rules & Process**

    - Min 4 meetings (Sec 45ZI)

    - 6 bi-monthly in practice

    - Quorum: 4 incl. Governor

    - 3–3 tie: Governor casting vote

    - Silent period: 7 before, 7 after

  - **Rates & Corridor (Dec 2026)**

    - Operating target: WACR

    - Corridor: SDF floor, MSF ceiling

    - Repo: 6.00% (4 Dec 2026)

    - Stance: calibrated tightening

    - FY27: GDP 7.5%, CPI 5.3%

### 6. Sums

- No numerical calculator sums in B11.

### 7. Case (5-Mark) & 5 Past-Exam Style Questions

- **5-Mark Case (Sutlej Co-op Bank, Ludhiana):** Gurpreet, an officer at Sutlej Co-op Bank in Ludhiana, is briefing branch staff after the MPC's December 4, 2026 bi-monthly review. At the meeting, all six members attend; three vote for a 50 bps hike and three vote for a 25 bps hike. Following the decision, the policy Repo Rate stands at 6.00% under a calibrated tightening stance, with RBI projecting FY 2026–27 real GDP growth at 7.5% and CPI inflation at 5.3%. A junior clerk asks whether the Finance Secretary sits on the committee and whether the external members can be re-appointed after their term ends.

  1.  In the 3–3 tie described above, who breaks the tie, and what is that vote called? *(Ans: The RBI Governor exercises a second or casting vote.)*

  2.  Answer the junior clerk's two questions: is the Finance Secretary an MPC member, and can the three Central Government-appointed external members be re-appointed? *(Ans: No—the Finance Secretary is NOT a member; external members serve 4 years and are NOT eligible for re-appointment.)*

  3.  Suppose two members had fallen ill and only four members attended—including the three external members and the nominated RBI officer, but neither the Governor nor the MPC Deputy Governor. Would the quorum be valid? *(Ans: No—quorum is 4 members AND must include the Governor, or in the Governor's absence, the Deputy Governor who is an MPC Member.)*

  4.  What is the **operating target** of India's monetary policy framework, and which two rates form the ceiling and floor of the symmetric LAF corridor around the 6.00% Repo Rate? *(Ans: Operating target = Weighted Average Call Rate (WACR); ceiling = MSF rate, floor = SDF rate.)*

  5.  Under RBI MPC Regulations, 2016, for how many days before and after the policy announcement must MPC members observe the silent (blackout) period? *(Ans: 7 days before the voting/decision day and 7 days after the policy announcement.)*

<!-- -->

- **5 Past-Exam Style Questions (Untouched Points):**

  1.  *(Incorrect-statement)* Which of the following statements about the Monetary Policy Committee (MPC) is **NOT** correct? (a) It is constituted by the Central Government under Section 45ZB of the RBI Act, 1934; (b) It was first constituted on 29 September 2016; (c) It is statutorily required to meet at least 6 times a year; (d) Its decisions are binding on RBI. *(Ans: (c) — Section 45ZI(1) mandates at least 4 meetings a year; 6 bi-monthly meetings are held in practice.)*

  2.  *(Who)* Under Section 45ZA of the RBI Act, 1934, who determines India's CPI inflation target and how often? *(Ans: The Central Government, in consultation with RBI, once every five years.)*

  3.  *(Define)* According to the Preamble to the RBI Act, 1934, what is the primary objective of monetary policy in India? *(Ans: To maintain price stability while keeping in mind the objective of growth.)*

  4.  *(Define)* What is the macroeconomic effect of a hawkish (contractionary) monetary policy on the interest rate, investment, and equilibrium income? *(Ans: Interest rate rises, investment falls, and equilibrium income/output falls.)*

  5.  *(Figure)* Excluding the Chairperson, how many members sit on the Monetary Policy Committee? *(Ans: 5 members — 2 other RBI members and 3 Central Government-appointed external members.)*

### 8. Homework

- **Question:** "We now know the 6-member MPC votes on the Repo Rate and uses SDF as the floor and MSF as the ceiling—but how exactly do Repo, SDF, MSF, CRR, SLR, and Open Market Operations pull cash out of or push cash into Tawa Bank's account with RBI?" *(Answered in B12's opening.)*

### Machine-Checked Mapping Table (B11)

lesson,step,fids,qids

B11,1,N3-17 F4-1 F4-6,IEIFS-0409 IEIFS-0418 IEIFS-0439 IEIFS-0450 IEIFS-1569 IEIFS-1572

B11,2,N12-7 F4-2 F4-3,IEIFS-0406 IEIFS-0460 IEIFS-0464 IEIFS-1544 IEIFS-1545 IEIFS-1579 IEIFS-1581 IEIFS-1582 IEIFS-1583 IEIFS-1584

B11,3,F4-4 F4-5 F4-7 N12-8,IEIFS-0405 IEIFS-0432 IEIFS-1548 IEIFS-1558

B11,4,F4-19 N3-20,IEIFS-0461 IEIFS-0473

B11,5,F4-11 F4-13,

B11,6,,IEIFS-0423 IEIFS-1557 IEIFS-1571

B11,CHECK,,IEIFS-0424



- **CHECK note (IEIFS-0424):** IEIFS-0424 tests OMO purchase vs OMO sale as contractionary/expansionary monetary policy and cites F4-20 and N3-25, neither of which is in B11_facts.csv; move it to the quantitative monetary policy tools class (B12/B13) where F4-20 lives.

# End-of-Pack Note (B07–B11)

- **Does any class need something taught later?**

  - **B07** uses the generic percentage-change inflation formula (F3-54, taught in B06) and **GDP Deflator** (N3-8, while Nominal/Real GDP itself is taught in the National Income unit later—B07 gives a self-contained 1-sentence plain intro so learners are never blocked).

  - **B09** references OMO sales and CRR hikes (N3-11) and the expenditure multiplier (IEIFS-1516) before the monetary tools (B12/B13) and fiscal/multiplier classes—briefly define OMO/CRR in 1 plain line inside B09 and flag IEIFS-1516/IEIFS-1517 for a missing fact row.

<!-- -->

- **Is any class too full or too thin?**

  - **B08** (19 facts, 6 sub-topics B4.1–B4.6) is full but cohesive as one 2-part story (Classical vs Keynes); keep Steps 5–7 crisp so it does not overrun.

  - **B09** (5 facts, 1 sub-topic B4.7) is compact on facts yet carries 20 high-frequency past questions—ideal length for a focused, visual, high-scoring class; **B07**, **B10**, and **B11** are well balanced.
