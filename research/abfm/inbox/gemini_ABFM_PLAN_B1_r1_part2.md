# ABFM_PLAN_B1 r1 — Part 2 (B04, B05, B06)

## File Verification Block

| File | Exact Row Count | First ID | Last ID | Status |
| :---- | ----: | :---- | :---- | :---- |
| `B04_facts.csv` | 18 | `B2.3f1` | `B2.4f9` | Verified |
| `B04_questions.csv` | 57 | `B2.3-1` | `B3.8-1` | Verified |
| `B05_facts.csv` | 23 | `B2.1f1` | `B2.2f9` | Verified |
| `B05_questions.csv` | 92 | `B1.1-18` | `B3.9-41` | Verified |
| `B06_facts.csv` | 9 | `B2.5f1` | `B2.5f9` | Verified |
| `B06_questions.csv` | 78 | `B2.4-17` | `B3.9-97` | Verified |

*Additional file read:* `story.md` (15 lines — Varada Tools Limited, Haveri; Shailaja MD, Dattatreya finance head, Tejas credit officer of Mandovi Bank. All 6 file counts and last IDs match `to_gemini.md` exactly.)

**Shared Varada Tools Limited Baseline Numbers (used consistently across B04–B06):**

- Sales: **₹60 crore** | Variable cost: **₹36 crore** (60%) | Contribution: **₹24 crore** (P/V ratio 40%)
- Fixed operating cost: **₹12 crore** | **EBIT**: **₹12 crore**
- Interest: **₹4 crore** (₹40 crore loan at 10%) | **EBT**: **₹8 crore**
- Corporate tax rate: **25%** (tax ₹2 crore) | **PAT**: **₹6 crore** | Equity shares: **1 crore** | **EPS**: **₹6.00**
- Derived baseline metrics: Operating BEP = **₹30 crore**, Margin of Safety = **50%**, **DOL = 2.0**, **ICR = 3.0 times**, **DFL = 1.5**, **DCL = 3.0**.

---

# B04 — Operating leverage: when fixed costs push the profit (B2.3, B2.4)

## 1. Goal & Opening

- **Goal:** Calculate and interpret Operating Leverage (DOL) and show why fixed operating costs magnify both profit jumps and profit drops when sales move.
- **Opening (Varada Tools Limited):** Tejas brings back B03's homework question: *"Why does a 10% swing in Varada Tools' pump sales swing operating profit by far more than 10% once factory costs are locked in?"* Shailaja points to the Haveri workshop floor: *"Whether we sell 54,000 pumps or 66,000 pumps, the shed rent, permanent machine depreciation, and supervisors' salaries of ₹12 crore do not shrink. Variable steel and motors move with sales, so every extra ₹100 of sales leaves ₹40 of contribution. Because ₹12 crore is already fixed, that extra ₹40 hits profit directly."* Dattatreya writes down ₹60 crore sales, ₹36 crore variable cost, ₹24 crore contribution, ₹12 crore fixed operating cost, and ₹12 crore EBIT on the notepad to prove it.

## 2. Steps

1. **Three buckets of operating cost & EBIT** — `B2.3f1`, `B2.3f2`, `B2.3f4`

   - *Link from previous step:* Opening scene — separating costs that move with sales from costs that stay locked in.
   - **Depth:** asked often — taught slowly with an example
   - Classify costs into fixed (rent, lease, salaries, depreciation), variable (materials, hourly wages, commissions), and semi-variable (must be split into fixed and variable parts).
   - Shailaja's sentence: *"First take out the costs that move with every pump; what is left must pay our locked-in factory bills, and the rest is operating profit."*
   - Sum (Varada Tools): ₹60 Cr − ₹36 Cr = ₹24 Cr; ₹24 Cr − ₹12 Cr = ₹12 Cr.
   - Name & letters: **Contribution = Sales − Variable Cost (`C = S − VC`)**; **EBIT = Contribution − Fixed Operating Cost (`EBIT = C − FC`)**.
   - Emphasize: if fixed operating cost is zero, operating leverage does not exist (`DOL = 1`). Fixed operating cost > variable cost signals operating leverage.



2. **Three drivers, favourability & business (operating) risk** — `B2.3f3`, `B2.3f5`, `B2.3f6`, `B2.3f7`, `B2.3f8`

   - *Link from previous step:* Now that EBIT sits below fixed cost, see what drives the squeeze and when it turns dangerous.
   - **Depth:** asked often — taught slowly with an example
   - Three drivers: (1) Fixed costs, (2) Contribution margin, (3) Volume of sales. Interest and taxes do NOT belong here.
   - Favourable when `C > FC` (`EBIT > 0`); unfavourable when `C < FC` (operating loss).
   - Higher fixed operating costs push up the **Operating Break-Even Point (`BEP units = FC / Contribution per unit`)**, raising **operating (business) risk** and liquidity strain in downturns. Note caution: high operating leverage firms should keep debt low.



3. **Measuring the push: Degree of Operating Leverage (DOL)** — `B2.3f9`, `B2.4f1`, `B2.4f2`

   - *Link from previous step:* Tejas asks for one number to compare two factories' operating risk side by side.
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"Divide what is left after variable costs by our operating profit."*
   - Sum (Varada Tools): ₹24 Cr ÷ ₹12 Cr = **2.0**.
   - Name & letters: **DOL = Contribution / EBIT = (S − VC) / (S − VC − FC) = Q(P − V) / [Q(P − V) − F]**.
   - **Check (after 3 formulas):** Quick oral check — why must interest inside "total fixed cost" be excluded before computing DOL? (`B2.4-35`: interest is a financing cost, not an operating cost.)



4. **Shortcut when variable cost is hidden: P/V ratio** — `B2.4f9`

   - *Link from previous step:* In exams, variable cost is sometimes not given directly — only the Profit-Volume (P/V) ratio.
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"Out of every ₹100 of sales, how many rupees stay after variable cost?"*
   - Sum (Varada Tools): ₹24 Cr ÷ ₹60 Cr = **40%** (0.40); Contribution = ₹60 Cr × 0.40 = ₹24 Cr.
   - Name & letters: **P/V Ratio (Contribution Margin Ratio) = Contribution / Sales = (S − VC) / S**, so **Contribution = Sales × P/V Ratio**. (Also `ΔProfit / ΔSales × 100` in marginal costing.)



5. **What DOL predicts: the percentage-change formula** — `B2.4f5`, `B2.4f8`

   - *Link from previous step:* Using Varada Tools' DOL of 2.0, test B03's homework number — a 10% swing in sales.
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"If sales move by some percent, operating profit moves by DOL times that percent."*
   - Sum (Varada Tools): 10% sales rise → `2.0 × 10% = +20%` EBIT rise (₹12 Cr → ₹14.4 Cr). Same on the downside: −10% sales → −20% EBIT (₹12 Cr → ₹9.6 Cr).
   - Name & letters: **DOL = (%ΔEBIT) / (%ΔSales)**. Zero fixed cost gives **DOL = 1.0** (never 0). Remind Tejas: DOL changes whenever base sales level changes.



6. **BEP, Margin of Safety & capital-budgeting warning** — `B2.4f3`, `B2.4f4`, `B2.4f6`, `B2.4f7`

   - *Link from previous step:* As sales fall toward break-even, watch what happens to DOL — and why Shailaja hesitates before replacing labour with a fixed-cost machine.
   - **Depth:** asked often — taught slowly with an example (MOS link & BEP undefined DOL); asked once — one clear line (`B2.4f7` historical origin in capital budgeting)
   - Shailaja's sentence: *"Flip the safety cushion — a thin cushion means a giant profit swing."*
   - Sum (Varada Tools): BEP sales = ₹12 Cr ÷ 0.40 = ₹30 Cr; MOS Ratio = `(60 − 30) / 60 = 50% (0.50)`; `1 / 0.50 = 2.0 = DOL`.
   - Name & letters: **DOL = 1 / Margin of Safety Ratio** (`MOS% = (Sales − BEP) / Sales = EBIT / Contribution`).
   - Behaviour chart: Above BEP → **DOL > 1** (falls toward 1 as sales grow); exactly at BEP (`EBIT = 0`) → **DOL undefined / infinite**; below BEP (`EBIT < 0`) → **DOL negative**. Replacing variable labour with fixed machinery lifts FC, cuts EBIT (at constant volume/price), and raises DOL — warning against heavy debt.

## 3. Confusions

1. **Fixed operating cost vs interest cost:** Officers put loan interest inside fixed cost when computing DOL. *One-line test:* Does the cost come from running the factory/office (DOL) or from borrowing money (DFL)? Exclude interest.
2. **Contribution / EBIT vs Sales / EBIT:** Officers divide Sales by EBIT. *One-line test:* Always subtract Variable Cost first — the numerator of DOL is **Contribution**, never Sales.
3. **Zero fixed cost → DOL = 1 vs 0:** Officers guess "no leverage = 0". *One-line test:* If sales rise 10% and fixed cost is zero, EBIT also rises 10%, so `10% ÷ 10% = 1.0`, never `0`.
4. **P/V Ratio vs Net Profit Margin:** Officers subtract fixed cost or tax before dividing by sales. *One-line test:* P/V ratio stops at **Contribution ÷ Sales**; never subtract fixed cost.
5. **High OL "favourable" vs "safe":** Officers treat `C > FC` (PDF typo sometimes calls it "favourable financial leverage") as risk-free. *One-line test:* High DOL helps when sales rise, but hurts equally hard when sales fall — it raises **business risk**.

## 4. Mind Map

- **Operating Leverage (B04)**
  - **Cost Structure**
    - Fixed operating costs
    - Variable costs move
    - Split semi-variable costs
    - Interest excluded here
  - **Core Formula**
    - Contribution minus FC
    - DOL = C / EBIT
    - %ΔEBIT ÷ %ΔSales
    - Zero FC gives 1
  - **P/V Shortcut**
    - Contribution ÷ Sales
    - Sales × P/V = C
  - **BEP & MOS**
    - BEP: DOL undefined
    - Below BEP: negative
    - DOL = 1 ÷ MOS
  - **Risk & Decisions**
    - Business risk measure
    - Automation raises DOL
    - Keep debt low

## 5. Sums (Basic Calculator: `+ − × ÷ % √`)

**Sum 1 — Baseline DOL & 10% sales shock (Varada Tools)**

- *Question:* Varada Tools has Sales ₹60 Cr, Variable Cost ₹36 Cr, Fixed Operating Cost ₹12 Cr, and Debt ₹40 Cr at 10% interest. Find DOL and the new EBIT if sales rise 10%.
- *Pause:* Separate operating cost from interest before touching the calculator.
- *Key presses:* `60 − 36 =` (24, Contribution) → `24 − 12 =` (12, EBIT) → `24 ÷ 12 =` (**2**). New EBIT: `10 % × 2 =` (+20%) → `12 + 20 % =` (**14.4**). (Ignore ₹4 Cr interest!)
- *Answer:* **DOL = 2.0**; a 10% rise in sales pushes EBIT up **20%** to **₹14.4 crore**.
- *Decision line:* Because factory costs of ₹12 Cr are locked in, Tejas sees operating profit swings twice as fast as sales.
- *Second check (via MOS):* P/V = `24 ÷ 60 = 0.4`; BEP = `12 ÷ 0.4 = 30`; MOS = `(60 − 30) ÷ 60 = 0.5`; `1 ÷ 0.5 = 2.0`. ✓

**Sum 2 — DOL using P/V Ratio**

- *Question:* Using Varada Tools' P/V ratio of 40%, Sales ₹60 Cr, and Fixed Operating Cost ₹12 Cr, compute DOL without being given Variable Cost.
- *Pause:* Get Contribution from P/V ratio first.
- *Key presses:* `60 × 40 % =` (24, Contribution) → `24 − 12 =` (12, EBIT) → `24 ÷ 12 =` (**2**).
- *Answer:* **DOL = 2.0**.
- *Decision line:* Even from a terse bank ratio sheet showing only P/V% and FC, Tejas can still size up business risk in 5 seconds.
- *Second check (rebuilt VC):* VC = `60 × 60 % = 36`; `(60 − 36) ÷ (60 − 36 − 12) = 24 ÷ 12 = 2.0`. ✓

## 6. Case & Past-Exam Questions

### 5-Mark Case (different company, town, people)

**Godavari Pipes**, Rajahmundry (MD **Meenakshi**, finance head **Raghav**) sells farm irrigation pipes for **₹50 lakh**. Variable cost is **60%** of sales (₹30 lakh), fixed operating cost is **₹12 lakh**, and term-loan interest is **₹3 lakh**.

1. What is Contribution and EBIT?
   - *Answer:* Contribution = 50 − 30 = **₹20 lakh**; EBIT = 20 − 12 = **₹8 lakh** (ignore interest).
2. Calculate the Degree of Operating Leverage (DOL).
   - *Answer:* DOL = `20 ÷ 8 =` **2.5 times**.
3. If sales increase by 10% next season, what happens to EBIT?
   - *Answer:* `%ΔEBIT = 2.5 × 10% =` **+25%** (EBIT rises from ₹8 lakh to ₹10 lakh).
4. Calculate the Margin of Safety (MOS) ratio and verify DOL via MOS.
   - *Answer:* P/V ratio = `20 ÷ 50 = 40%`; BEP sales = `12 ÷ 0.40 = ₹30 lakh`; MOS = `(50 − 30) ÷ 50 =` **40% (0.40)**; `DOL = 1 ÷ 0.40 = 2.5`.
5. If Godavari Pipes automates its plant, raising fixed operating cost from ₹12 lakh to ₹15 lakh (same sales & VC), what happens to EBIT and DOL?
   - *Answer:* EBIT drops to `20 − 15 = ₹5 lakh`; DOL jumps to `20 ÷ 5 =` **4.0 times** — higher business risk.

### 5 Past-Exam Style Questions (covering points not in the case)

1. **At the operating break-even point, what is the value of DOL?**
   - *Answer:* **Undefined / infinite**, because `EBIT = 0`, making `Contribution / 0` undefined.
2. **A firm has zero fixed operating costs (`FC = 0`). What is its DOL?**
   - *Answer:* **1.0** (not 0), because Contribution equals EBIT, so a 10% sales rise gives a 10% EBIT rise.
3. **If a company's fixed operating costs significantly exceed its variable costs, what type of leverage and risk is high?**
   - *Answer:* **High operating leverage** and higher **operating (business) risk** (liquidity strain in recessions, higher BEP).
4. **How should semi-variable costs be treated before computing operating leverage?**
   - *Answer:* They must be **split into their fixed and variable components** so only fixed operating costs sit in FC and variable parts stay in VC.
5. **What does a negative DOL indicate?**
   - *Answer:* The firm is operating **below its operating break-even point**, where `EBIT < 0` (operating loss).

## 7. Homework (answered inside B05's opening)

Varada Tools has **₹12 crore** of operating profit (EBIT) and pays **₹4 crore** of fixed interest on its ₹40 crore term loan at 10%. If EBIT jumps **20%** (from our 10% sales rise), does profit before tax (EBT) also jump **20%** — or **more**? Calculate the new EBT and tell Shailaja why.

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
B04,1,B2.3f1 B2.3f2 B2.3f4,B2.3-2 B2.3-5 B2.3-6 B2.3-15 B2.3-16 B2.4-27 B2.5-7
B04,2,B2.3f3 B2.3f5 B2.3f6 B2.3f7 B2.3f8,B2.3-3 B2.3-10 B2.3-12 B2.3-17 B2.4-37 B2.4-40
B04,3,B2.3f9 B2.4f1 B2.4f2,B2.3-1 B2.3-7 B2.3-8 B2.3-9 B2.3-13 B2.3-14 B2.4-1 B2.4-2 B2.4-3 B2.4-6 B2.4-7 B2.4-8 B2.4-11 B2.4-12 B2.4-13 B2.4-14 B2.4-16 B2.4-21 B2.4-22 B2.4-30 B2.4-32 B2.4-34 B2.4-35 B2.4-36 B2.4-39 B2.4-41 B2.4-42 B2.5-25 B2.5-26 B3.8-1
B04,4,B2.4f9,B2.4-18 B2.4-23
B04,5,B2.4f5 B2.4f8,B2.3-4 B2.4-19 B2.4-20 B2.4-31 B2.4-38 B2.5-27
B04,6,B2.4f3 B2.4f4 B2.4f6 B2.4f7,B2.4-5 B2.4-10
B06,MOVE,,B2.4-24 B2.4-26 B2.4-33
B04,CHECK,,B2.4-15
```

- **CHECK note (`B2.4-15`):** Recall asks *"Which of the following is NOT used when calculating DOL?"* but provides no options, and the stored answer says *"None excluded; all 4 used in DOL"* — cannot verify without the original 4 MCQ choices.

---

# B05 — Financial leverage: when interest pushes the owners' share (B2.1, B2.2)

## 1. Goal & Opening

- **Goal:** Calculate and interpret Financial Leverage (DFL), EPS, Financial Break-Even Point, Interest Coverage Ratio, and balance-sheet leverage ratios — including the preference-dividend tax gross-up.
- **Opening (Varada Tools Limited):** Tejas brings back B04's homework answer: *"When EBIT jumped **20%** from ₹12 Cr to ₹14.4 Cr, Mandovi Bank's interest stayed fixed at ₹4 Cr. So EBT jumped from ₹8 Cr to ₹10.4 Cr — a **30%** jump, not 20%!"* Shailaja grins: *"So the bank loan pushes our owners' profit harder than our factory does?"* Dattatreya nods cautiously: *"Yes, and it cuts just as hard on the way down. Because we pay fixed interest before tax, debt creates a second lever — financial leverage."*

## 2. Steps

1. **What financial leverage is, tax shield & double-edged weapon** — `B2.1f1`, `B2.1f3`, `B2.1f4`, `B2.1f5`, `B2.1f8`, `B2.1f10`

   - *Link from previous step:* Opening scene — fixed interest sits *below* EBIT and magnifies the owners' profit.
   - **Depth:** asked often — taught slowly with an example
   - Arises from fixed-charge capital (debentures, term loans, preference shares).
   - **Trading on equity (favourable leverage):** works ONLY when `ROI (EBIT / Capital Employed) > pre-tax cost of debt (Kd)`. Below that, leverage is unfavourable.
   - **Tax relief:** interest is tax-deductible (`Tax Shield = Interest × Tax Rate`), lowering WACC.
   - **All-equity firm:** zero debt & zero preference shares means no magnification (`DFL = 1.0`, not `0`).
   - **Double-edged weapon:** volatile EBIT + heavy debt = bankruptcy risk because interest must be paid regardless of earnings.



2. **Measuring the second push: Degree of Financial Leverage (DFL)** — `B2.1f6`, `B2.1f11`, `B2.2f1`, `B2.2f3`, `B2.2f8`

   - *Link from previous step:* Just as DOL compared Contribution to EBIT, DFL compares EBIT to what is left for owners after interest.
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"Divide our operating profit by the profit left after paying the bank's interest."*
   - Sum (Varada Tools): ₹12 Cr ÷ (₹12 Cr − ₹4 Cr) = `12 ÷ 8` = **1.5**.
   - Name & letters: **DFL = EBIT / EBT = EBIT / (EBIT − I)** (without preference dividend); **DFL = (%ΔEPS) / (%ΔEBIT)** (note: equals `%ΔEBT / %ΔEBIT` when there is no preference dividend; ignore textbook typos writing `%ΔEPS / %ΔEBT`).
   - Check prediction: `1.5 × 20%` EBIT rise = **+30%** EPS rise (and symmetrical on the downside).



3. **EPS & the preference-dividend gross-up trap** — `B2.1f9`, `B2.2f9`

   - *Link from previous step:* What if Varada Tools also had preference shareholders who must be paid *after* tax?
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"Preference dividend is paid after tax, so we must earn more before tax just to pay it."*
   - Sum (Varada Tools, if it had `PD = ₹1.5 Cr` at `t = 25%`): pre-tax cost of PD = `1.5 ÷ (1 − 0.25) = ₹2 Cr`. Denominator = `12 − 4 − 2 = ₹6 Cr`, so **DFL = 12 ÷ 6 = 2.0**.
   - Name & letters: **EPS = [(EBIT − I)(1 − t) − DP] / N**; **DFL = EBIT / [EBIT − I − DP / (1 − t)]**.
   - **Check (after 3 formulas):** Why do we divide `DP` by `(1 − t)` instead of subtracting `DP` directly? Because missing the gross-up understates the fixed pre-tax charge and understates DFL.



4. **Financial Break-Even Point (FBEP) & DFL sign chart** — `B2.2f2`, `B2.2f4`, `B2.2f5`, `B2.2f6`, `B2.2f7`

   - *Link from previous step:* Just like operating BEP turned DOL infinite, financial BEP turns DFL infinite.
   - **Depth:** asked often — taught slowly with an example
   - **FBEP** is the EBIT where `EPS = 0`: **`FBEP = I + DP / (1 − t)`**. (For Varada Tools with no PD: ₹4 Cr; with ₹1.5 Cr PD: ₹6 Cr.)
   - Sign rules: `EBIT > FBEP` → **DFL > 1** (falls toward 1 as EBIT rises); `EBIT = FBEP` → **DFL undefined/infinite**; `0 < EBIT < FBEP` → **EBIT positive, EBT negative, DFL negative**.
   - Low DFL = lower interest burden & lower financial risk; `I = 0, DP = 0` → `DFL = 1.0`.



5. **Tejas's lender check: Interest Coverage Ratio (ICR)** — `B2.1f2`, `B2.1f7`

   - *Link from previous step:* DFL measures risk for shareholders; Tejas needs the lender's version — how many times can operating profit pay the bank's interest?
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"How many times over can our operating profit cover this year's interest bill?"*
   - Sum (Varada Tools): `12 ÷ 4 =` **3.0 times**.
   - Name & letters: **ICR (Times Interest Earned) = EBIT / Interest**. (Uses **EBIT**, NOT PAT or EBITDA. `ICR = 1` means `EBT = 0`. Note: DSCR adds principal repayment in the denominator.)



6. **Balance-sheet leverage ratios (compact card)** — `B2.1f12`, `B2.1f13`, `B2.1f14`

   - *Link from previous step:* Finish with three ratio definitions from the balance sheet that exams occasionally test alongside DFL.
   - **Depth:** asked once — one clear line (each)
   - **Debt-to-Equity Ratio** = `Total Debt (or Long-Term Debt) / Shareholders' Equity` (check the question's convention for liabilities vs long-term debt).
   - **Equity Multiplier** = `Total Assets / Total Shareholders' Equity = 1 + (Total Debt / Total Equity)` (3rd factor in 3-step DuPont ROE; don't invert it!).
   - **Present-value (market-value) leverage** = `Market Value of Debt / (Market Value of Debt + Market Value of Equity)` (used in WACC and MM theorems over book value).

## 3. Confusions

1. **DFL = 0 vs DFL = 1 when debt is zero:** Officers think "no loan = 0". *One-line test:* With zero interest and zero preference dividend, `EBIT ÷ EBIT = 1.0`, never `0`.
2. **Operating BEP vs Financial BEP (negative DFL trap):** Officers hear "below break-even, positive EBIT" and guess operating leverage (`B2.4-4`, `B2.4-9`). *One-line test:* Below **operating** BEP, EBIT is negative (DOL negative); **positive EBIT below BEP** means `0 < EBIT < FBEP` (DFL negative).
3. **Subtracting `DP` directly vs `DP / (1 − t)`:** Officers forget tax on preference dividends. *One-line test:* Interest is pre-tax; preference dividend is **after-tax**, so always divide `DP` by `(1 − t)`.
4. **ICR numerator (EBIT vs PAT/EBITDA):** Officers plug PAT into ICR. *One-line test:* Interest is paid *before* tax, so **ICR = EBIT ÷ Interest**.
5. **Equity Multiplier vs Equity Ratio:** Officers compute `Equity / Assets`. *One-line test:* Multiplier is always **≥ 1**, so put **Assets ÷ Equity** (`= 1 + D/E`).

## 4. Mind Map

- **Financial Leverage (B05)**
  - **Fixed Charges**
    - Debt & pref shares
    - Tax shield lowers WACC
    - ROI > Kd favourable
    - Zero debt: DFL 1
  - **DFL Formula**
    - EBIT ÷ EBT
    - %ΔEPS ÷ %ΔEBIT
    - Gross up DP/(1−t)
    - EPS after tax, DP
  - **FBEP & Signs**
    - FBEP = I+DP/(1−t)
    - At FBEP: infinite
    - Below FBEP: negative
  - **Lender & BS Ratios**
    - ICR = EBIT ÷ I
    - D/E solvency ratio
    - EM = Assets ÷ Equity
    - Market-value weights

## 5. Sums (Basic Calculator: `+ − × ÷ % √`)

**Sum 1 — Baseline DFL, ICR & EPS (Varada Tools, no preference dividend)**

- *Question:* Varada Tools has EBIT ₹12 Cr, Interest ₹4 Cr (₹40 Cr loan at 10%), tax rate 25%, and 1 Cr equity shares. Find DFL, ICR, and EPS.
- *Pause:* Remember ICR uses EBIT, DFL uses EBIT ÷ EBT, and EPS subtracts tax.
- *Key presses:*
  - EBT: `12 − 4 =` (8)
  - DFL: `12 ÷ 8 =` (**1.5**)
  - ICR: `12 ÷ 4 =` (**3**)
  - EPS: `8 × 0.75 ÷ 1 =` (**6.00**)
- *Answer:* **DFL = 1.5**, **ICR = 3.0 times**, **EPS = ₹6.00**.
- *Decision line:* Tejas is comfortable lending at 3× interest cover while knowing EPS swings 1.5× faster than EBIT.
- *Second check (via +20% EBIT shock):* New EBIT = `12 + 20 % = 14.4`; new EBT = `14.4 − 4 = 10.4`; `%ΔEBT = (10.4 − 8) ÷ 8 = 0.30 (+30%)`; `30% ÷ 20% = 1.5`. ✓

**Sum 2 — DFL with Preference Dividend (tax gross-up)**

- *Question:* Same Varada Tools (EBIT ₹12 Cr, Interest ₹4 Cr, tax 25%, 1 Cr shares), plus **₹1.5 Cr preference dividend**. Find FBEP, DFL, and EPS.
- *Pause:* Gross up preference dividend by `(1 − 0.25) = 0.75` FIRST.
- *Key presses:*
  - Pre-tax PD: `1.5 ÷ 0.75 =` (2)
  - FBEP: `4 + 2 =` (**6**)
  - DFL: `12 ÷ (12 − 6) = 12 ÷ 6 =` (**2**)
  - EPS: `(12 − 4) × 0.75 − 1.5 =` `6 − 1.5 =` (**4.50**)
- *Answer:* **FBEP = ₹6 Cr**, **DFL = 2.0**, **EPS = ₹4.50**.
- *Decision line:* Adding ₹1.5 Cr of after-tax preference dividend raises FBEP from ₹4 Cr to ₹6 Cr and lifts shareholder risk from 1.5 to 2.0.
- *Second check (via +10% EBIT shock):* New EBIT = `13.2`; new EPS = `(13.2 − 4) × 0.75 − 1.5 = 6.9 − 1.5 = 5.40`; `%ΔEPS = (5.40 − 4.50) ÷ 4.50 = 0.20 (+20%)`; `20% ÷ 10% = 2.0`. ✓

## 6. Case & Past-Exam Questions

### 5-Mark Case (different company, town, people)

**Nilgiri Tea Processors**, Coonoor (MD **Anitha**, finance head **Karthik**) reports **EBIT of ₹20 lakh**, **interest of ₹5 lakh**, **preference dividend of ₹4 lakh**, corporate **tax rate of 20%**, and **2 lakh equity shares**.

1. What is the Interest Coverage Ratio (ICR)?
   - *Answer:* `ICR = 20 ÷ 5 =` **4.0 times**.
2. Compute the pre-tax equivalent of preference dividend and the Financial Break-Even Point (FBEP).
   - *Answer:* `DP / (1 − t) = 4 ÷ 0.80 = ₹5 lakh`; `FBEP = 5 + 5 =` **₹10 lakh**.
3. Calculate the Degree of Financial Leverage (DFL) *with* preference dividend.
   - *Answer:* `DFL = 20 ÷ (20 − 5 − 5) = 20 ÷ 10 =` **2.0 times**.
4. What would DFL be if there were *no* preference dividend?
   - *Answer:* `DFL = 20 ÷ (20 − 5) = 20 ÷ 15 =` **1.33 times** (omitting the preference dividend hides substantial leverage!).
5. Compute current EPS.
   - *Answer:* `EPS = [(20 − 5) × 0.80 − 4] ÷ 2 = (12 − 4) ÷ 2 =` **₹4.00 per share**.

### 5 Past-Exam Style Questions (covering points not in the case)

1. **When does financial leverage become favourable ("trading on equity")?**
   - *Answer:* Only when **Return on Investment (ROI) exceeds the pre-tax cost of debt (`Kd`)**.
2. **A firm is financed 100% by equity shares. What is its DFL?**
   - *Answer:* **1.0** (not 0), so EPS moves in exact 1:1 proportion with EBIT.
3. **What does a negative DFL tell an analyst?**
   - *Answer:* Operating profit is **positive but below the Financial Break-Even Point** (`0 < EBIT < FBEP`), resulting in negative EBT/EPS.
4. **How are Debt-to-Equity Ratio and Equity Multiplier mathematically linked?**
   - *Answer:* **`Equity Multiplier = 1 + (Total Debt / Total Equity) = Total Assets / Total Equity`**.
5. **Why do WACC and Modigliani-Miller prefer market-value (PV) leverage over book-value leverage?**
   - *Answer:* Market-value weights **`D / (D + E)`** avoid historical accounting distortions in book-value equity.

## 7. Homework (answered inside B06's opening)

For Varada Tools, **DOL = 2.0** and **DFL = 1.5**. Should we **add** them (`2.0 + 1.5 = 3.5`) or **multiply** them (`2.0 × 1.5 = 3.0`) to find how much **EPS** jumps when **sales** rise 10%? Prove your answer using our Varada Tools numbers (₹60 Cr → ₹66 Cr sales).

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
B05,1,B2.1f1 B2.1f3 B2.1f4 B2.1f5 B2.1f8 B2.1f10,B2.1-1 B2.1-14 B2.1-20 B2.1-21 B2.1-22 B2.1-29 B2.1-38 B2.2-12 B2.2-42
B05,2,B2.1f6 B2.1f11 B2.2f1 B2.2f3 B2.2f8,B2.1-16 B2.1-23 B2.1-24 B2.1-34 B2.2-1 B2.2-2 B2.2-4 B2.2-5 B2.2-7 B2.2-8 B2.2-14 B2.2-16 B2.2-18 B2.2-19 B2.2-20 B2.2-21 B2.2-22 B2.2-24 B2.2-26 B2.2-27 B2.2-31 B2.2-32 B2.2-36 B2.2-37 B2.2-38 B2.2-39 B2.2-40 B2.2-43 B2.4-29 B2.5-17 B2.5-20 B2.5-22 B2.5-23 B2.5-24
B05,3,B2.1f9 B2.2f9,B2.1-7 B3.9-15 B2.2-17
B05,4,B2.2f2 B2.2f4 B2.2f5 B2.2f6 B2.2f7,B2.1-13 B2.1-26 B2.2-3 B2.2-6 B2.2-11 B2.2-13 B2.2-34 B2.2-41 B2.4-4 B2.4-9
B05,5,B2.1f2 B2.1f7,B2.1-2 B2.1-11 B2.1-12 B2.1-15 B2.1-17 B2.1-18 B2.1-19 B2.1-25 B2.1-35 B2.1-36 B2.1-37 B2.1-39 B2.1-40 B2.2-9 B2.2-23 B2.2-28 B2.2-29 B2.2-30 B2.2-35 B2.4-28 B3.9-37 B3.9-41
B05,6,B2.1f12 B2.1f13 B2.1f14,B1.1-18 B1.6-6 B2.1-5 B2.1-6 B2.1-10 B2.1-33 B2.2-10 B2.4-25
B06,MOVE,,B2.1-3 B2.1-4 B2.1-8 B2.1-9
B05,CHECK,,B2.1-32 B2.2-33
```

- **CHECK note (`B2.1-32`):** Unconfirmed host recall combining ICR (`B2.1f2/f7`) with Module C relative P/E valuation (`C3.2f1/f4/f12`).
- **CHECK note (`B2.2-33`):** Recall asks to *"find fixed interest"* when `EBIT/EBT nil`; stored answer says `If EBIT=0 & EBT=0 then I=0` — garbled/truncated prompt with missing data or options.

---

# B06 — Both together: combined leverage (B2.5)

## 1. Goal & Opening

- **Goal:** Combine Operating and Financial Leverage into Degree of Combined (Total) Leverage (DCL) to measure total risk from sales to EPS and judge which mix of fixed costs and debt is safe.
- **Opening (Varada Tools Limited):** Tejas checks B05's homework with Dattatreya: *"When sales rose **10%** (₹60 Cr → ₹66 Cr), EBIT rose **20%** (₹12 Cr → ₹14.4 Cr), and EBT & EPS rose **30%** (₹8 Cr → ₹10.4 Cr; ₹6.00 → ₹7.80). That's `2.0 × 1.5 =` **3.0**, NOT `2.0 + 1.5 = 3.5`!"* Shailaja writes both levers on one line: *"Factory leverage amplifies sales into EBIT; bank leverage amplifies EBIT into EPS. Together they multiply — that is our total risk."*

## 2. Steps

1. **Multiplying the two levers: Degree of Combined Leverage (DCL)** — `B2.5f1`, `B2.5f2`, `B2.5f9`

   - *Link from previous step:* Opening proof — the two percentage jumps compound, so DCL multiplies DOL and DFL.
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"Multiply the factory push by the bank push to get the total push from sales to owners' earnings."*
   - Sum (Varada Tools): `2.0 × 1.5 =` **3.0**.
   - Name & letters: **DCL (or DTL) = DOL × DFL = (%ΔEPS) / (%ΔSales)**. (NEVER add `DOL + DFL`.)



2. **The direct shortcut (EBIT cancels out)** — `B2.5f3`

   - *Link from previous step:* Write both fractions side by side — `(Contribution / EBIT) × (EBIT / EBT)` — and cross out EBIT.
   - **Depth:** asked often — taught slowly with an example
   - Shailaja's sentence: *"Skip the middle line — just divide Contribution by profit before tax."*
   - Sum (Varada Tools, no PD): `24 ÷ 8 =` **3.0**. With `PD = ₹1.5 Cr` (t=25%, grossed-up ₹2 Cr): `24 ÷ (12 − 4 − 2) = 24 ÷ 6 =` **4.0**.
   - Name & letters: **DCL = Contribution / EBT** (without PD); **DCL = Contribution / [EBIT − I − DP / (1 − t)]** (with PD).



3. **Linking sales straight to EPS** — `B2.5f4`

   - *Link from previous step:* Use DCL in one jump to stress-test next year's sales forecast.
   - **Depth:** asked often — taught slowly with an example
   - Sum (Varada Tools): 10% sales rise → `3.0 × 10% = +30%` EPS (₹6.00 → ₹7.80). 10% sales drop → **−30%** EPS (₹6.00 → ₹4.20).
   - Name & letters: **`%ΔEPS = DCL × %ΔSales`**.
   - **Check (after 3 formulas):** If `DOL = 3.0`, `DFL = 2.0`, and sales rise `10%`, what is `%ΔEPS`? (`6.0 × 10% = +60%`, NOT `50%`.)



4. **Missing-component puzzles & minimum DCL** — `B2.5f8`

   - *Link from previous step:* Exams love giving two of `{DOL, DFL, DCL}` and asking for the third — plus the zero-fixed-cost floor.
   - **Depth:** asked often — taught slowly with an example
   - Rearrange: **`DOL = DCL / DFL`** and **`DFL = DCL / DOL`**.
   - Minimum total leverage for a profitable unlevered firm (`FC = 0`, `I = 0`, `DP = 0`): `DOL = 1`, `DFL = 1`, so **`DCL = 1.0`** (never `0`).



5. **Total risk matrix: which mix should Shailaja choose?** — `B2.5f5`, `B2.5f6`, `B2.5f7`

   - *Link from previous step:* Finish the leverage block with the strategic question for Mandovi Bank and Varada Tools.
   - **Depth:** asked often — taught slowly with an example
   - **High DOL + High DFL:** **Dangerously risky** — both fixed costs multiply, causing severe EPS swings and insolvency risk. (Never recommend as ideal!)
   - **Low DOL + High DFL:** **Most advantageous return/risk blend** — low business risk (low operating BEP) lets the firm safely use debt tax shields.
   - **High DOL + Low DFL:** **Balanced, cautious mix** — high fixed-asset business risk (e.g., airlines, steel, heavy machinery) is offset by equity-heavy financing.
   - *Bridge note (`B2.5-14`):* A firm with high DOL + high DFL must track **DCL** (total risk) alongside its **Hurdle Rate / minimum IRR** (covered in B07–B09).

## 3. Confusions

1. **Adding `DOL + DFL` instead of multiplying `DOL × DFL`:** Officers write `2 + 1.5 = 3.5`. *One-line test:* Leverage compounds step by step, so **DCL = DOL × DFL** (verify with `C ÷ EBT`).
2. **Minimum DCL = 0 vs 1.0:** Officers guess zero fixed costs + zero debt = 0. *One-line test:* `1 × 1 = 1.0` — sales and EPS move 1:1.
3. **"High DOL + High DFL" mistaken for high-efficiency:** Officers assume more leverage is always better. *One-line test:* High + High multiplies risk; safe mixes are **Low DOL + High DFL** or **High DOL + Low DFL**.
4. **Forgetting `DP / (1 − t)` in the DCL shortcut:** Officers write `C / EBT` even when preference dividend exists. *One-line test:* Subtract `DP / (1 − t)` from EBT in the denominator whenever preference shares are present.

## 4. Mind Map

- **Combined Leverage (B06)**
  - **Core Product**
    - DCL = DOL × DFL
    - Never add them
    - %ΔEPS ÷ %ΔSales
    - Min profitable = 1
  - **Direct Formula**
    - EBIT cancels out
    - C ÷ EBT
    - Minus DP/(1−t)
  - **Missing Factor**
    - DOL = DCL ÷ DFL
    - DFL = DCL ÷ DOL
  - **Risk Mix**
    - High + High: risky
    - Low DOL + High DFL
    - High DOL + Low DFL

## 5. Sums (Basic Calculator: `+ − × ÷ % √`)

**Sum 1 — Baseline DCL & Sales-to-EPS shock (Varada Tools)**

- *Question:* Varada Tools has Contribution ₹24 Cr, Fixed Cost ₹12 Cr, Interest ₹4 Cr, and no preference dividend. Find DCL and the % change in EPS if sales drop 10%.
- *Pause:* Calculate two ways — multiply DOL × DFL, then check with `C ÷ EBT`.
- *Key presses:*
  - Way 1: `24 ÷ (24 − 12) =` (2, DOL) → `12 ÷ (12 − 4) =` (1.5, DFL) → `2 × 1.5 =` (**3**).
  - Shock: `3 × 10 % =` (**−30%** EPS drop).
- *Answer:* **DCL = 3.0**; a 10% drop in sales cuts EPS by **30%** (from ₹6.00 to ₹4.20).
- *Decision line:* Any ₹1 drop in sales wipes out 3× as much in owners' earnings percentage — Shailaja must keep a healthy sales buffer.
- *Second check (`C ÷ EBT`):* `24 ÷ 8 =` **3.0**. ✓

**Sum 2 — Back-solving a missing lever**

- *Question:* Suppose a peer lender reports DCL = 3.0 and DOL = 2.0. Find its DFL.
- *Pause:* Remember DCL is a product, so divide.
- *Key presses:* `3 ÷ 2 =` (**1.5**).
- *Answer:* **DFL = 1.5**.
- *Decision line:* Even without the borrower's interest figure, Tejas can isolate financial risk from combined and operating leverage.
- *Second check:* `2.0 × 1.5 = 3.0`. ✓

## 6. Case & Past-Exam Questions

### 5-Mark Case (different company, town, people)

**Kaveri Packaging**, Mysuru (MD **Prakash**, finance head **Sunita**) evaluates two plant options at **₹100 lakh sales**, **₹10 lakh interest**, and **no preference dividend**:

- **Plant X (Automated):** Variable cost ₹60 lakh, Fixed operating cost ₹20 lakh.
- **Plant Y (Semi-automated):** Variable cost ₹70 lakh, Fixed operating cost ₹10 lakh.
1. Compute Contribution, EBIT, and EBT for both plants.
   - *Answer:* **Plant X:** `C = 40`, `EBIT = 20`, `EBT = 10` (₹ lakh). **Plant Y:** `C = 30`, `EBIT = 20`, `EBT = 10` (₹ lakh).
2. Calculate DOL and DFL for both plants.
   - *Answer:* **Plant X:** `DOL = 40/20 = 2.0`, `DFL = 20/10 = 2.0`. **Plant Y:** `DOL = 30/20 = 1.5`, `DFL = 20/10 = 2.0`.
3. Calculate DCL for both plants using `C / EBT`.
   - *Answer:* **Plant X:** `DCL = 40/10 =` **4.0**. **Plant Y:** `DCL = 30/10 =` **3.0**.
4. If sales rise by 5%, what is the % change in EPS under each plant?
   - *Answer:* **Plant X:** `4.0 × 5% =` **+20%**. **Plant Y:** `3.0 × 5% =` **+15%**.
5. Which plant is safer if Mysuru packaging demand dips unexpectedly?
   - *Answer:* **Plant Y** (`DCL = 3.0 < 4.0`), because lower fixed operating cost limits downside EPS collapse while holding the same debt.

### 5 Past-Exam Style Questions (covering points not in the case)

1. **What is the Degree of Combined Leverage (DCL) formula when preference dividend `DP` is present?**
   - *Answer:* **`DCL = Contribution / [EBIT − I − DP / (1 − t)]`**.
2. **A firm experiences a 9% increase in sales, 27% increase in EBIT, and 36% increase in EBT. Find DOL, DCL, and DFL.**
   - *Answer:* `DOL = 27/9 =` **3.0**; `DCL = 36/9 =` **4.0**; `DFL = 4.0/3.0 =` **1.33**.
3. **Which leverage combination is considered the most advantageous blend for maximising return while controlling risk?**
   - *Answer:* **Low DOL + High DFL** (low operating risk lets the firm safely use debt tax shields).
4. **Why should capital-intensive industries (like steel or airlines) generally keep financial leverage low?**
   - *Answer:* They already carry **high DOL** from heavy fixed assets; adding high debt would create a dangerous **High DOL + High DFL** risk profile.
5. **What is the minimum positive DCL for a profitable firm with zero fixed operating costs and zero debt/preference capital?**
   - *Answer:* **1.0** (`DOL = 1 × DFL = 1`).

## 7. Homework (bridges to B07)

Varada Tools now knows its current leverage profile (**DOL = 2.0, DFL = 1.5, DCL = 3.0**). Next, Shailaja wants to add a **new pump line** — buying new machines raises fixed operating costs and may need another loan. Before Tejas checks whether Mandovi Bank should fund it, write down the **one question** Dattatreya must answer first: *is the cash coming back from the new pump line over its life worth the money going out today?* (This opens **B07: Capital Budgeting & Time Value of Money**.)

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
B06,1,B2.5f1 B2.5f2 B2.5f9,B2.4-17 B2.5-1 B2.5-2 B2.5-3 B2.5-10 B2.5-11 B2.5-13 B2.5-15 B2.5-16 B2.5-18 B2.5-29 B2.5-32 B2.5-36 B2.5-37 B2.5-43 B2.5-52 B2.5-69 B2.5-81
B06,2,B2.5f3,B2.5-4 B2.5-6 B2.5-8 B2.5-9 B2.5-19 B2.5-21 B2.5-30 B2.5-31 B2.5-33 B2.5-34 B2.5-35 B2.5-39 B2.5-41 B2.5-42 B2.5-45 B2.5-47 B2.5-48 B2.5-49 B2.5-50 B2.5-51 B2.5-54 B2.5-55 B2.5-56 B2.5-57 B2.5-58 B2.5-59 B2.5-60 B2.5-61 B2.5-62 B2.5-63 B2.5-64 B2.5-65 B2.5-66 B2.5-70 B2.5-71 B2.5-73 B2.5-74 B2.5-75 B2.5-77 B2.5-78 B2.5-79 B2.5-82 B2.5-84
B06,3,B2.5f4,B2.5-12 B2.5-38 B2.5-53 B2.5-80 B2.5-83
B06,4,B2.5f8,B2.5-28 B2.5-40 B2.5-44 B2.5-46 B2.5-67 B2.5-76
B06,5,B2.5f5 B2.5f6 B2.5f7,B2.5-5 B2.5-14 B2.5-68 B2.5-72 B3.9-97
B06,CHECK,,B3.9-40
```

- **CHECK note (`B3.9-40`):** Missing-zeros typo in recall — states `Sales = ₹40000` vs `Variable Cost = 1500000`; intended Sales is ₹40,00,000 (giving `DCL = 1.2136`), whereas literal ₹40,000 produces negative contribution and `DCL = 0.7684`.

---

## End-of-Part Review Notes (B04–B06)

- **Needs something taught later:** `B2.5-14` (Hurdle Rate / minimum IRR) and `B3.9-97` (ROI comparison) in B06 naturally bridge forward to **B07–B09** (capital budgeting), while `B2.4-24`, `B2.4-26`, and `B2.4-33` (bundling DOL, DFL, and DCL) were moved from B04 to **B06**, and `B2.1-3`, `B2.1-4`, `B2.1-8`, `B2.1-9` were moved from B05 to **B06**.
- **Class pacing (too full or too thin):** **B04** (18 facts, 57 questions) is well-paced; **B05** (23 facts, 92 questions) is slightly full (keep Step 6 balance-sheet ratios as a 1-line-each quick card so DFL/FBEP numericals breathe); **B06** (9 facts, 78 questions) is light on new theory and heavy on drill questions—ideal as a consolidation class.
