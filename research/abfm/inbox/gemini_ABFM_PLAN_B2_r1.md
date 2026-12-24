# CAIIB ABFM — Class Plans: B07 to B08 (ABFM_PLAN_B2 · r1 · Part 1)

## Input Verification (Files Read & Checked)

- **`B07_facts.csv`**: **21 rows**, last id `B3.2f9` (matches request)
- **`B07_questions.csv`**: **18 rows**, last id `B3.9-52` (matches request)
- **`B08_facts.csv`**: **44 rows**, last id `B3.8f9` (matches request)
- **`B08_questions.csv`**: **11 rows**, last id `C1.1-28` (matches request)
- **Additional references checked**: `story.md` (Module B story: Varada Tools Limited, Haveri — Shailaja, Dattatreya, Tejas) and `CAIIB/_gemini/handoff/ABFM_PATTERN/from_gemini.md` (r1 examiner pattern: rising multi-question cases, linked numericals with hidden intermediate steps, 3-statement flipped-word traps, Assertion–Reason, and no-option typed sums).

---

# Class B07: Which project? The decision and its cash flows

## 1. Goal & Opening

- **Goal**: Decide which long-term project creates wealth and build its complete after-tax cash flow timeline from Year 0 to shutdown day without falling into accounting-profit or sunk-cost traps.
- **Opening (Module B Story — Varada Tools Limited, Haveri)**: Varada Tools Limited (sales about ₹60 crore, making hand tools and small farm pumps in Haveri) has never had to choose between two big investments before. Tonight, **Shailaja** (MD) spreads two glossy brochures on her desk: a new ₹10 crore solar-assisted pump line, and a ₹6 crore upgrade to the old hand-tool bay. **Dattatreya** (finance head) sits across from her with his basic calculator, already frowning at a consultant's ₹20 lakh market-survey invoice paid last month. Across the table sits **Tejas**, credit officer from Mandovi Bank, who must decide whether his bank should lend for the new pump line. Tejas asks the question every bank officer asks first: *"If the new pump line shows ₹2 crore accounting profit a year, isn't that enough to say yes?"* Shailaja shakes her head: *"Paper profit doesn't buy steel or pay your bank's EMI. Show me the real cash, year by year."*

## 2. Steps (7 Steps)

### Step 1: Why a new pump line is not a routine purchase

- **Link from opening**: Tejas wants to know why a ₹10 crore pump line needs a different rulebook from buying next month's steel.
- **Depth**: **Asked often** (`B3.1-1` recalled 3 times, `B3.1-8` recalled once) — teach slowly with Varada's contrast between buying monthly steel (reversible working capital) and installing a 5-year pump line (large, irreversible capital budgeting commitment).
- **Core teaching points**:
  - Capital budgeting commits large long-term funds to fixed assets/projects; errors are strategic, affect financial performance and risk over many years, and are costly or impossible to reverse (`B3.1f1`, `B3.1f5`).
  - **Primary objective**: maximise **shareholder wealth** (positive NPV — present value of cash inflows exceeds initial capital outlay), NOT accounting profit maximisation, because accounting profit ignores timing and risk (`B3.1f1`, `B3.1f2`).
  - **Where proposals originate** (organisation-wide, not just finance): small cost-reduction, replacement, and plant-rejuvenation proposals rise from the **plant/operating level**, whereas expansion and diversification (like Varada's new pump line) originate at **top management** (`B3.1f4`).

### Step 2: Sorting the proposal pile and checking six doors before spending a rupee

- **Link from Step 1**: Shailaja knows the goal is wealth; now she has four different proposals on her desk — how does she sort them and check whether a project is even buildable?
- **Depth**: **Asked often inside general capital budgeting recalls** (`B3.1-1`, `B3.1-8`) — teach the 4 proposal types crisply with a sorting card, and teach the **six feasibility facets** as a story in order with a memory hook.
- **Core teaching points**:
  - **Proposal types**:
    1. **Accept–Reject (Independent)**: each stands on its own; NPV and IRR agree (`B3.1f3`).
    2. **Mutually Exclusive**: picking one kills the other (solar pump line vs competing bay in the same shed); NPV and IRR can conflict (`B3.1f3`).
    3. **Capital Rationing**: a hard (external) or soft (internal) funds ceiling caps spending — rank by **Profitability Index (PI)** (NPV per rupee of scarce capital), and for **indivisible** projects test feasible combinations for maximum total NPV (`B3.1f3`, `B3.1f7`).
    4. **Contingent (Dependent/Complementary)**: accepting Project A forces Project B (e.g., a captive power plant alongside a smelter) — evaluate together as **one combined package**, never in isolation (`B3.1f8`).
  - **Six Feasibility Facets (Story Order + Memory Hook: "Big Men Test Farms, Economies, Ecology" → B-M-T-F-E-E)**:
    1. **Business description** (what Varada is building),
    2. **Market feasibility** (will farmers buy the pumps?),
    3. **Technical feasibility** (can Haveri's plant and power line actually make them?),
    4. **Financial feasibility** (do cash inflows beat the outlay?),
    5. **Economic (social) feasibility** (does the wider economy gain?),
    6. **Ecological analysis** (will effluent or noise break environmental rules? Financial viability alone fails if technical or ecological feasibility fails) (`B3.1f6`).

### Step 3: Shailaja's lens vs Tejas's lens (Company vs Bank)

- **Link from Step 2**: The pump line passes all six feasibility checks, yet Tejas still hesitates to sign Mandovi Bank's sanction note — why are Shailaja and Tejas looking at different numbers?
- **Depth**: **Asked once** (`B3.1-10`, 2026-06) — one clear side-by-side comparison line.
- **Core teaching points**:
  - **Investment appraisal (company — Shailaja)**: evaluates profit and **wealth creation** for equity owners via **NPV / IRR** (`B3.1f9`).
  - **Loan appraisal (bank — Tejas)**: evaluates **creditworthiness and repayment safety** via **DSCR, CIBIL, and collateral** (`B3.1f9`).

### Step 4: Spreading the machine's cost across its life (SLM Depreciation)

- **Link from Step 3**: Before Dattatreya can calculate tax and cash flow on the new pump machine, he needs the annual depreciation charge that reduces Varada's tax bill.
- **Depth**: **Asked once** (`B3.2-3`, 2023-06; plus SLM half of `B3.9-52`) — one clear formula in Shailaja's words first, then a worked calculator sum.
- **Core teaching points**:
  - Shailaja's words: *"Take what the machine costs to buy and install, knock off what we'll get as scrap at the end, and split the rest evenly across its working years."*
  - **Straight-Line Method (SLM)**:
    - \$\text{Depreciable Base} = \text{Original Installed Cost (Purchase + Freight + Installation)} - \text{Estimated Salvage Value}\$
    - \$\text{Annual Depreciation} = \dfrac{\text{Original Installed Cost} - \text{Salvage Value}}{\text{Useful Life}}\$
    - \$\text{Depreciation Rate (%)} = \dfrac{\text{Annual Depreciation}}{\text{Depreciable Base}} \times 100\$
    - Annual depreciation stays **constant** every year (unlike WDV, which declines), and \$\text{Book Value after Year } k = \text{Original Installed Cost} - (k \times \text{Annual Depreciation})\$ (`B3.2f11`; `B3.2f9` repeats the base formula).

### Step 5: Why profit is not cash — Cash Flow After Tax (CFAT / OCF)

- **Link from Step 4**: Dattatreya has the depreciation figure; now Tejas asks why we subtract depreciation to find tax and then immediately add it right back!
- **Depth**: **Asked very often** (`B3.2-2` recalled 6 times, plus `B3.1-3`, `B3.2-8`, `B3.2-9`, `B3.2-10`, `B3.2-12`, `B3.2-15` — **7 questions**) — teach slowly with two equivalent ways to compute CFAT and a calculator check.
- **Core teaching points**:
  - Shailaja's words: *"Depreciation never leaves Varada's bank account — it only lowers our tax bill. So after we pay tax, we put depreciation back into our pocket."*
  - **Two equivalent formulas** (`B3.2f1`, `B3.2f2`):
    1. \$\text{CFAT (or OCF)} = \text{PAT} + \text{Depreciation}\$ (also written \$\text{EBIT}(1 - t) + \text{Depreciation}\$ when interest is excluded).
    2. \$\text{CFAT} = (\text{Sales} - \text{Cash Costs})(1 - t) + (\text{Depreciation} \times t) = \text{PBDT}(1 - t) + \text{Depreciation Tax Shield}\$.
  - Never discount accounting profit (PAT) directly; always convert to after-tax cash flow (`B3.2f2`).

### Step 6: What stays in and what stays out of the cash table

- **Link from Step 5**: Dattatreya knows how to compute operating CFAT; now Tejas pulls four tricky items from Varada's file — the ₹20 lakh market survey already paid, the idle company shed, ₹40 lakh of existing factory rent, and ₹60 lakh of bank interest — and asks which ones go into the spreadsheet.
- **Depth**: **Asked often inside cash-flow cases & theory** (`B3.2-5`, `B3.2-13`, and core of `B3.2-1`) — teach slowly using a 5-rule "IN vs OUT" gate.
- **Core teaching points**:
  - **Incremental rule**: include ONLY additional cash inflows and outflows caused directly by accepting the project; **exclude** allocated existing fixed overheads that do not change (`B3.2f3`).
  - **Sunk costs → OUT**: past expenditures already incurred (last month's ₹20 lakh survey, historical R&D, book value of old equipment) are irrelevant and excluded. *(Watch out: current market salvage value and its tax effect ARE relevant; book value alone is sunk)* (`B3.2f4`).
  - **Opportunity costs → IN (as outflow)**: foregone benefit of the next best alternative use of an existing asset (Varada's idle shed that could be rented out) MUST be included even with zero out-of-pocket spend (`B3.2f5`).
  - **Product cannibalisation (erosion) → IN (as negative cash flow)**: if the new solar pump eats into sales of Varada's existing diesel pumps, the lost cash flow on existing pumps must be deducted (`B3.2f12`).
  - **Financing cash flows → OUT**: interest on debt, loan principal repayments, and dividends are excluded from operating cash flows because financing cost is already built into the discount rate (**WACC**); deducting interest AND discounting at WACC double-counts debt cost (`B3.2f7`).

### Step 7: Launch day to shutdown day — Working capital and terminal cash flow

- **Link from Step 6**: Dattatreya has clean Year 1–4 operating cash flows; now Shailaja asks what extra cash is locked up on Day 0 to stock pump parts, and what cash comes back when the line shuts down in Year 4.
- **Depth**: **Asked very often** (`B3.2-1` recalled 5 times, `B3.2-4` recalled once) — teach slowly with a complete Year 0 → Year \$n\$ cash-flow assembly sum.
- **Core teaching points**:
  - **Year 0 Net Working Capital (NWC)**: extra working capital needed at launch is a **Year 0 cash outflow**; at project end (Year \$n\$), it is **recaptured as a terminal cash inflow** (`B3.2f6`). Forgetting Year \$n\$ recovery understates NPV.
  - **After-tax Salvage Value**: \$\text{After-Tax Salvage} = \text{Salvage Value} - t \times (\text{Salvage Value} - \text{Book Value})\$ (`B3.2f8`, `B3.2f13`). If Salvage > Book Value, pay tax on the gain; if Salvage < Book Value, get a tax shield on the loss.
  - **Terminal Year Cash Flow** = Final-year Operating CFAT + After-Tax Salvage Value + Recapture of NWC (`B3.2f8`, `B3.2f13`).

## 3. Confusions (5 Pairs)

1. **Accounting Profit (PAT) vs Cash Flow After Tax (CFAT)**: Officers discount PAT directly. **One-line test**: *Did cash leave the bank for depreciation? No — always add depreciation back to PAT.*
2. **Sunk Cost vs Opportunity Cost**: Officers drop company-owned land because no new cheque is written, or include last year's survey because a cheque was written. **One-line test**: *Can saying "no" to the project save or free this rupee? If yes, it's relevant (opportunity cost); if no, it's gone forever (sunk).*
3. **Interest Expense in Cash Flows vs in WACC**: Officers deduct loan interest from CFAT and then discount at WACC. **One-line test**: *Interest lives in the discount rate (WACC), never in operating cash flows — put it in both and you punish the project twice.*
4. **Investment Appraisal (Company) vs Loan Appraisal (Bank)**: Officers mix NPV/IRR with DSCR/collateral. **One-line test**: *Owners ask "does this build wealth?" (NPV/IRR); lenders ask "will our loan come back safely?" (DSCR, CIBIL, collateral).*
5. **Product Cannibalisation vs Sunk Cost**: Officers ignore lost sales of existing products as "already ours". **One-line test**: *If launching the new line steals future cash from our own old line, deduct that loss as a real incremental outflow.*

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: B07 Project Cash Flows
  - **Capital Budgeting Basics**
    - Maximise shareholder wealth
    - Large irreversible outlays
    - Plant vs top-down origin
    - Six feasibility facets
  - **Proposal Types**
    - Independent accept-reject
    - Mutually exclusive choices
    - Capital rationing uses PI
    - Contingent evaluated together
  - **Two Appraisal Lenses**
    - Company checks NPV IRR
    - Bank checks DSCR collateral
  - **SLM & CFAT**
    - Cost minus salvage divided
    - Constant annual SLM charge
    - CFAT adds back depreciation
    - Depreciation shields tax cash
  - **In vs Out Rules**
    - Incremental cash only
    - Sunk costs excluded
    - Opportunity costs included
    - Cannibalisation deducted
    - Interest excluded from CFAT
  - **Start & End Cash**
    - Year 0 NWC outflow
    - Terminal NWC recaptured
    - After-tax salvage added

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 (SLM Depreciation & Book Value — Varada's Pump Machine)

- **Question**: Varada buys a CNC pump lathe for ₹9 crore, pays ₹1 crore for freight and installation, expects ₹2 crore salvage value after 4 years, and uses SLM. What is the annual depreciation and the Book Value after Year 2?
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Installed Cost: `9 + 1 = 10` (₹10 crore)
  2. Depreciable Base: `10 − 2 = 8` (₹8 crore)
  3. Annual Depreciation: `8 ÷ 4 = 2` (**₹2 crore/year**)
  4. Book Value after Year 2: `2 × 2 = 4`; `10 − 4 = 6` (**₹6 crore**)
- **Decision meaning**: Every year for 4 years, ₹2 crore of non-cash depreciation will shield Varada's taxable profit before the lathe's book value reaches ₹2 crore at Year 4.
- **Second way to check**: Depreciation Rate = `2 ÷ 8 × 100 = 25%` of depreciable base per year; after 2 years, 50% of the ₹8 crore depreciable base (`₹4 crore`) is written off, leaving `10 − 4 = ₹6 crore` Book Value. Verified.

### Sum 2 (Operating CFAT — Two Equivalent Routes)

- **Question**: Varada's new pump line brings annual sales of ₹10 crore, cash operating costs of ₹5 crore, SLM depreciation of ₹2 crore, and a 30% tax rate. Find annual CFAT (OCF).
- *(Pause — try before looking)*
- **Calculator key presses (Route 1 — PAT + Dep)**:
  1. PBDT: `10 − 5 = 5` (₹5 crore)
  2. EBIT: `5 − 2 = 3` (₹3 crore)
  3. Tax @ 30%: `3 × 30 % = 0.9` (₹0.90 crore)
  4. PAT: `3 − 0.9 = 2.1` (₹2.10 crore)
  5. CFAT: `2.1 + 2 = 4.1` (**₹4.10 crore**)
- **Decision meaning**: Even though the income statement shows only ₹2.10 crore profit, the pump line actually puts **₹4.10 crore** of free cash into Varada's account each year.
- **Second way to check (Route 2 — Tax-Shield Formula)**: `PBDT × (1 − t) + Dep × t` → `5 × 0.7 = 3.5`; `2 × 0.3 = 0.6`; `3.5 + 0.6 = 4.1` (**₹4.10 crore**). Identical.

### Sum 3 (Year 0 Outflow & Terminal Year Cash Flow with Tax on Salvage)

- **Question**: Continuing Sum 2: Varada puts ₹1 crore into extra Net Working Capital at Year 0 (recovered in full at Year 4). The lathe's Year 4 Book Value is ₹2 crore, but Varada actually sells it for ₹2.50 crore scrap (tax rate 30%). Find (a) Year 0 total cash outflow and (b) Year 4 total terminal cash flow.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Year 0 Outflow: `10 + 1 = 11` (**₹11.00 crore**)
  2. Gain on Salvage: `2.5 − 2 = 0.5` (₹0.50 crore)
  3. Tax on Gain: `0.5 × 30 % = 0.15` (₹0.15 crore)
  4. After-Tax Salvage: `2.5 − 0.15 = 2.35` (₹2.35 crore)
  5. Terminal Year 4 Cash Flow: `4.1 + 2.35 + 1 = 7.45` (**₹7.45 crore**)
- **Decision meaning**: Leaving out Year 0 NWC hides ₹1 crore of upfront cash needed; leaving out Year 4 NWC recovery and after-tax salvage hides ₹3.35 crore of real cash coming back.
- **Second way to check**: Non-operating terminal cash = Book Value recovery (`₹2.00 cr`, tax-free) + after-tax gain (`0.50 × 0.70 = ₹0.35 cr`) + NWC recovery (`₹1.00 cr`) = `₹3.35 cr`; plus Year 4 CFAT `₹4.10 cr` = `₹7.45 cr`. Verified.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case Study: Kaveri Agro Mills Ltd., Erode

Kaveri Agro Mills Ltd. in Erode is evaluating a new automated spice-grinding line costing ₹40 lakh (purchase price ₹36 lakh plus ₹4 lakh freight and installation), with a 4-year life and ₹4 lakh estimated salvage value under SLM. Launching the line requires ₹6 lakh of extra Net Working Capital at Year 0 (fully recovered at Year 4). Last month, the company paid ₹3 lakh to a market agency for a demand study. The line will sit in an idle warehouse owned by Kaveri that currently earns ₹2 lakh/year in rent (pre-tax) from a neighbour. Annual incremental sales are ₹30 lakh, incremental cash operating costs are ₹12 lakh, and existing manual spice sales will lose ₹2 lakh/year in pre-tax cash contribution due to cannibalisation. Allocated head-office overheads of ₹4 lakh/year will not change. The tax rate is 30%. At Year 4, the machine is sold for ₹6 lakh.

- **Q1 (Typed / No-option numerical)**: Calculate the annual SLM depreciation (in ₹ lakh).
  - **Answer**: `(36 + 4 − 4) ÷ 4 = 36 ÷ 4 = ₹9.00 lakh/year`.
- **Q2**: Which of the following items should be **excluded** when computing Year 0 and annual operating cash flows? (A) ₹3 lakh market study & ₹4 lakh unchanged head-office overheads (B) ₹2 lakh lost warehouse rent (C) ₹2 lakh cannibalisation loss (D) ₹4 lakh installation cost.
  - **Answer**: **(A)** — sunk cost and unchanged allocated overheads are excluded; opportunity cost (B), cannibalisation (C), and installation cost (D) are all relevant.
- **Q3 (Typed / No-option numerical)**: Calculate the annual incremental CFAT (in ₹ lakh), including opportunity cost and cannibalisation.
  - **Answer**: Incremental PBDT = `30 − 12 − 2 (rent lost) − 2 (cannibalisation) = ₹14 lakh`. EBIT = `14 − 9 = ₹5 lakh`. PAT = `5 × 0.70 = ₹3.50 lakh`. CFAT = `3.50 + 9 = ₹12.50 lakh`. *(Check: `14 × 0.70 + 9 × 0.30 = 9.80 + 2.70 = ₹12.50 lakh`.)*
- **Q4**: What is the net after-tax salvage value at Year 4 (in ₹ lakh)?
  - **Answer**: Year 4 Book Value = `40 − (4 × 9) = ₹4 lakh`. Gain = `6 − 4 = ₹2 lakh`. Tax on gain = `2 × 0.30 = ₹0.60 lakh`. After-tax salvage = `6 − 0.60 = ₹5.40 lakh`.
- **Q5**: What is the total terminal Year 4 cash flow (in ₹ lakh)?
  - **Answer**: `12.50 (CFAT) + 5.40 (after-tax salvage) + 6.00 (NWC recovery) = ₹23.90 lakh`.

### 5 Past-Exam Style Questions (Points Not Touched by the Case)

1. **Three-Statement Check (Capital Budgeting Types & Feasibility)**: Consider three statements: (I) Under capital rationing for divisible projects, projects are ranked by Profitability Index rather than raw NPV. (II) Contingent projects should be evaluated separately so each proves its own NPV. (III) Financial viability alone is enough to approve a project even if ecological feasibility fails. Which is/are correct?
   - **Answer**: **Only (I)** is correct. Contingent projects must be evaluated as a combined package (`B3.1f8`), and all six feasibility facets must pass (`B3.1f6`).
2. **Assertion–Reason (Financing Cash Flows)**: **Assertion (A)**: Interest paid on a term loan taken for a factory expansion is excluded from the project's operating cash flows. **Reason (R)**: The cost of debt is already reflected in the discount rate (WACC), so deducting interest in CFAT would double-count financing cost.
   - **Answer**: **Both A and R are true, and R is the correct explanation of A** (`B3.2f7`).
3. **Lens Distinction**: When a corporate borrower submits a project report to a commercial bank, how does the bank's **loan appraisal** differ from the company's **investment appraisal**?
   - **Answer**: Company investment appraisal evaluates wealth creation via NPV/IRR; bank loan appraisal evaluates creditworthiness and repayment safety via DSCR, CIBIL, and collateral (`B3.1f9`).
4. **Proposal Origin**: Where do small cost-reduction and plant-rejuvenation proposals typically originate compared to expansion and diversification proposals?
   - **Answer**: Cost-reduction, replacement, and plant-rejuvenation proposals originate at the **plant/operating level** and move upwards; expansion and diversification originate at **top management** (`B3.1f4`).
5. **Typed Numerical (Quick CFAT from EBIT)**: A textile firm's new loom generates EBIT of ₹250 lakh with depreciation of ₹50 lakh and a 30% tax rate. What is its annual CFAT?
   - **Answer**: `PAT = 250 × 0.70 = ₹175 lakh`; `CFAT = 175 + 50 = ₹225 lakh` (`B3.2f1`, `B3.2f2`).

## 7. Homework (Bridges to B08)

- Shailaja has the pump line's annual cash flows on paper, and she asks Dattatreya: *"Wait — where did that ₹10 crore annual sales number come from, and if sales jump 20% next year, will we run out of cash before we even finish building the line?"* (Answered in **B08's opening**.)

## 8. Machine-Checked Coverage Table (B07)

```
lesson,step,fids,qids
B07,1,B3.1f1 B3.1f2 B3.1f4 B3.1f5,B3.1-1 B3.1-8
B07,2,B3.1f3 B3.1f6 B3.1f7 B3.1f8,
B07,3,B3.1f9,B3.1-10
B07,4,B3.2f11,B3.2-3
B07,5,B3.2f1 B3.2f2,B3.1-3 B3.2-2 B3.2-8 B3.2-9 B3.2-10 B3.2-12 B3.2-15
B07,6,B3.2f3 B3.2f4 B3.2f5 B3.2f7 B3.2f12,B3.2-5 B3.2-13
B07,7,B3.2f6 B3.2f8 B3.2f13,B3.2-1 B3.2-4
B07,SAME,B3.2f9,
B09,MOVE,,B3.2-7 B3.2-11
B07,CHECK,,B3.9-52
```

- **CHECK note (`B3.9-52`)**: The Straight-Line Method depreciation half is answered by `B3.2f11`/`B3.2f9` in B07 Step 4, but the Bond Value half relies on `B1.5f9` (from an earlier class) which is not present in `B07_facts.csv`.

---

# Class B08: Forecasts and budgets: sales, production, cash, project cost

## 1. Goal & Opening

- **Goal**: Turn a sales forecast into linked production, material, and cash budgets, calculate Additional Funds Needed (AFN) and project capital cost (with margin money), and measure cost efficiency and gross margin.
- **Opening (Module B Story — Varada Tools Limited, Haveri)**: Answering B07's homework question, **Dattatreya** opens three notebooks on **Shailaja's** desk the next morning. *"You asked where the ₹10 crore pump-sales forecast came from — and whether fast growth could drain our bank account even while we make a profit."* He points to last quarter's pump sales (100, 120, 140 units) and reminds **Tejas** (Mandovi Bank): *"A factory doesn't fail because it lacks orders. It fails when sales outrun cash, or when builders forget escalation, customs duty, and margin money."* Today, Shailaja, Dattatreya, and Tejas build Varada's full financial plan — from sales forecast to factory budgets, monthly cash floor, and total project cost.

## 2. Steps (8 Steps)

### Step 1: Three horizons, pro forma statements, Cash Conversion Cycle, and the matching rule

- **Link from opening**: Before plugging numbers into any formula, Shailaja wants to know which forecast covers next month's cash crunch, which covers a 3-year machine upgrade, and which covers a 7-year new factory.
- **Depth**: **Asked often** (`B3.3-1`, `B3.9-16` recalled twice, plus core of `B3.3-2`/`B3.3-3`/`B3.3-4`/`C1.1-28`) — teach slowly with a 3-horizon table and Varada's CCC example.
- **Core teaching points**:
  - **Financial forecasting** uses past, current, and **pro forma** (forward-looking) statements built on explicit assumptions — and always **starts with the sales forecast** (`B3.3f2`, `B3.3f15` — Module B3, not C1 valuation).
  - **Three horizons**:
    - **Short-term (≤ 1 year)**: liquidity, working-capital/inventory control, Cash Conversion Cycle, higher near-term accuracy, proactive cash-deficit detection, timely credit lines/OD (`B3.3f1`, `B3.3f9`).
    - **Medium-term (1–5 years)**: equipment replacement/modernisation CapEx aligned with multi-year debt schedules; balances reliability with multi-year planning (`B3.3f1`, `B3.3f9`, `B3.4f1`).
    - **Long-term (> 5 years)**: strategic greenfield expansion, capacity growth, LT debt/equity; carries wider estimation error (`B3.3f1`, `B3.3f9`, `B3.4f1`).
  - **Cash Conversion Cycle (CCC)**: \$\text{CCC} = \text{Inventory Period} + \text{Receivables Period} - \text{Payables Period}\$ (shorter CCC = less short-term external borrowing) (`B3.3f3`).
  - **Hedging (Matching) Principle**: fund **temporary/seasonal** current assets with short-term credit; fund **permanent** current assets and fixed assets with long-term capital — never fund long-term fixed assets with short-term working capital borrowings (asset–liability mismatch) (`B3.3f1`, `B3.3f13`).

### Step 2: Turning history into a sales forecast — Quantitative methods, SMA, and WMA

- **Link from Step 1**: Shailaja agrees every forecast starts with sales; now Dattatreya shows how to turn Varada's last three months of pump sales into Month 4's number.
- **Depth**: **Asked once directly** (`B3.9-44`, 2026-12) and inside `B3.3-4`/`C1.1-28` — teach with one crisp worked SMA + WMA sum.
- **Core teaching points**:
  - **Three standard quantitative forecasting techniques**: percentage-of-sales method, time-series trend/moving-average analysis, and regression analysis linking capital needs to sales volume (`B3.3f14`; historical sinking-fund write-off is NOT a forecasting technique).
  - **Simple Moving Average (SMA)**: averages the last \$n\$ periods equally: \$\text{SMA}*{t+1} = (Y_t + Y*{t-1} + \dots + Y_{t-n+1}) / n\$. Trap: a very large window \$n\$ lags behind a sharp upward trend (`B3.3f10`, `B3.3f12`).
  - **Weighted Moving Average (WMA)**: \$\text{WMA} = \sum (w_i \times Y_i)\$ where \$\sum w_i = 1\$. Assign the **heaviest weight to the MOST RECENT period**, not the oldest — responds faster to recent shifts (`B3.3f12`).

### Step 3: Can growth starve a profitable firm? Additional Funds Needed (AFN)

- **Link from Step 2**: Dattatreya's sales forecast shows a 20% jump; Tejas smiles and says *"More sales means more profit, so no loan needed!"* — Dattatreya pulls out the AFN formula to prove how fast growth can still cause **overtrading**.
- **Depth**: **Asked often inside forecasting cases** (`B3.3-4`, `C1.1-28`, `B3.3-2`) — teach slowly with a worked calculator sum.
- **Core teaching points**:
  - Rapid sales growth creates cash deficits even for profitable firms (**overtrading**) when spontaneous asset growth outpaces spontaneous liabilities and retained earnings (`B3.3f4`).
  - Shailaja's words: *"Extra machines and stock we must buy, minus extra supplier credit we get automatically, minus the profit we keep inside Varada."*
  - **AFN Formula (Percentage-of-Sales at full capacity)**: \$\$\text{AFN} = \left(\frac{A^*}{S_0}\right)\Delta S - \left(\frac{L^*}{S_0}\right)\Delta S - (M \times S_1 \times \text{RR})\$\$ where \$A^*\$ = assets tied directly to sales, \$L^*\$ = spontaneous liabilities (payables/accruals ONLY — **exclude** long-term debt & notes payable), \$S_0\$ = base sales, \$S_1\$ = projected sales, \$\Delta S = S_1 - S_0\$, \$M\$ = net profit margin, \$\text{RR} = 1 - \text{payout ratio}\$ (`B3.3f16`; `B3.4f2` repeats the formula and highlights using \$S_1\$, not \$S_0\$, for retained earnings). Check excess capacity before scaling fixed assets (`B3.3f16`).

### Step 4: Who sets the budget and how? Top-down, Bottom-up, ZBB, Flexible & Master Budget map

- **Link from Step 3**: Varada knows how much external funding it needs; now Shailaja must decide whether she sets the spending ceilings from the top or asks her engineers to build estimates from the shop floor.
- **Depth**: **Asked inside planning & forecasting cases** (`B3.3-2`, `B3.3-3`) — clear side-by-side comparison card.
- **Core teaching points**:
  - **Budgeting styles**:
    - **Top-down**: senior management sets overall ceiling and cascades down the Work Breakdown Structure (WBS) → strict capital control, risk of missing ground-level technical costs (`B3.3f6`).
    - **Bottom-up**: built from smallest work elements (man-hours, machine-hours) upward through WBS → higher technical accuracy, risk of **padding/slack** (`B3.3f7`).
    - **Zero-Based Budgeting (ZBB)**: every rupee justified from zero each cycle (eliminates historical inertia); **PPBS** links long-term goals to programs and portfolios (`B3.3f8`).
  - **Static vs Flexible Budget**: static = single planned volume (distorts variance if actual volume differs); flexible = adjusts variable costs to actual volume (`B3.5f7`).
  - **Master Budget = Two Halves**:
    1. **Operating Budgets**: sales, production, materials, labour, overhead, S&A → culminates in **Budgeted Income Statement** (`B3.5f2`, `B3.5f9`).
    2. **Financial Budgets**: capital asset budget, **cash budget**, **budgeted balance sheet** (`B3.5f2`). *(Classic trap: Cash Budget is a FINANCIAL budget, not an operating budget!)*

### Step 5: From Sales to Factory Floor — The Operating Budget Chain

- **Link from Step 4**: Shailaja picks the master-budget map; now Dattatreya chains the factory budgets in exact sequence so Varada buys the right amount of steel.
- **Depth**: **Syllabus core + case building block** — teach as a single chained story with a memory hook ("**S**ales **P**ushes **M**aterials, **L**abour, **O**verhead, **S&A**").
- **Core teaching points**:
  - **Principal Budget Factor (Key Factor)**: usually the **Sales Budget** (units × price), prepared FIRST (`B3.5f1`, `B3.5f3`). Exception: if a scarce resource (raw material, machine hours, skilled labour) caps output below demand, that **binding constraint** overrides sales as the starting budget (`B3.5f8`).
  - **Production Budget**: \$\text{Budgeted Production} = \text{Budgeted Sales} + \text{Desired Closing FG} - \text{Opening FG}\$ (`B3.5f4`).
  - **Three Manufacturing Functional Budgets** follow directly: Direct Materials Purchase, Direct Labour, Manufacturing Overhead (`B3.5f5`, `B3.6f1`).
    - \$\text{Required Material Purchases} = (\text{Budgeted Production Units} \times \text{Material per Unit}) + \text{Desired Closing RM} - \text{Opening RM}\$ (`B3.6f2`).
  - **Selling & Administrative (S&A) Budget**: variable selling commissions + fixed admin salaries; **exclude non-cash depreciation** when flowing to the cash budget (`B3.5f6`, `B3.6f1`).

### Step 6: Profit on paper vs cash in the bank — Cash Forecast (Cash Budget)

- **Link from Step 5**: The operating budgets promise a healthy profit, so Tejas asks: *"Why do you still need a 90-day overdraft?"* Dattatreya opens the **Cash Budget**.
- **Depth**: **Asked often** (`B3.7-1`, `B3.9-34`, plus `B3.3-2`) — teach slowly with a 2-month collection-lag & minimum-cash-floor sum.
- **Core teaching points**:
  - **Purpose**: prepared on a rolling short-term basis (weekly/monthly/quarterly, e.g., 90-day treasury forecast) strictly on a **cash basis** (unlike accrual income statements) to spot **cash surpluses** (invest/repay debt) or **cash deficits** (arrange short-term credit/OD) (`B3.7f1`, `B3.7f3`, `B3.7f6`, `B3.7f7`).
  - **Three building blocks**: cash collections schedule + cash disbursements schedule + capital/financing flows (`B3.7f2`).
  - **Strict exclusions**: **depreciation/amortisation** (non-cash), **bad debts** (uncollectible), and **unpaid accrued expenses** NEVER enter the cash budget (`B3.7f2`, `B3.7f4`, `B3.7f7`).
  - **Collection lags**: credit sales turn into cash over future months (e.g., 20% cash, 50% Month +1, 30% Month +2) (`B3.7f4`).
  - **Closing Cash & Minimum Floor**: \$\text{Closing Cash} = \text{Opening Cash} + \text{Receipts} - \text{Payments}\$. If projected closing cash falls below the bank/treasury **minimum target balance**, \$\text{Short-Term Borrowing Required} = \text{Minimum Balance} - \text{Projected Closing Cash}\$ (i.e., Minimum Floor + Cash Deficit) (`B3.7f1`, `B3.7f3`, `B3.7f5`).

### Step 7: Pricing the whole pump factory — Project Cost Estimation, 10 Heads & Margin Money

- **Link from Step 6**: Monthly working cash is safe; now Tejas must appraise Varada's **Total Project Cost** before sanctioning the term loan.
- **Depth**: **Syllabus heavy + tested in forecasting cases** (`B3.3f5` in `B3.3-2`/`B3.9-34`; `B3.8f1–f7` syllabus) — teach the 3 accuracy bands and WC Margin Money slowly; put the 10 project-cost heads and Work Element Costing / BoM on a clean memory card.
- **Core teaching points**:
  - **Three Project Cost Estimate Accuracy Bands (narrowing as engineering matures)**:
    1. **Order of Magnitude** (conceptual, no engineering data): **±35%**;
    2. **Approximate**: **±15%**;
    3. **Definitive** (detailed engineering data): **±5%** (`B3.3f5`).
  - **Capital outlay vs operating cost**: pre-operative expenses and **Interest During Construction (IDC)** are capitalised into project cost; sunk pre-feasibility costs before the decision date are excluded (`B3.8f1`).
  - **10 Major Heads of Total Project Capital Cost** (Memory Hook — **"A Landed Builder Plants Ancillary Invisible Specials Over Escalating Margins"**): (1) Advance expenditure, (2) Land & site development, (3) Buildings/civil works, (4) Plant & machinery, (5) Ancillary assets, (6) Invisible expenses (patents/know-how), (7) Special/pre-operative items, (8) Overheads, (9) **Escalation & contingencies** (protects against construction price rises and overruns; e.g., 5% on buildings, 10% on P&M), (10) **Margin money for working capital** (`B3.8f2`, `B3.8f3`, `B3.8f7`).
  - **Landed Cost of Imported Plant & Machinery**: Base CIF + spares + freight & insurance + customs/import duties + installation/erection charges (+ contingency on top) (`B3.8f3`).
  - **Indian Project Appraisal WC Margin Money Norm**:
    - \$\text{Working Capital Gap} = \text{Total Current Assets} - \text{Current Liabilities (excl. bank finance)}\$
    - \$\text{Margin Money} = 25% \times \text{Working Capital Gap}\$ (**funded from long-term sources** — promoters' equity/term loan — and included in project capital cost)
    - \$\text{Bank Finance} = \text{Working Capital Gap} - \text{Margin Money}\$ (`B3.8f2`, `B3.8f4`).
  - **Project Budgeting Tools (Card)**: **Work Element Costing** = `(labour hrs × rate) + materials + overhead % of direct labour` (`B3.8f5`); **Bill of Materials (BoM)** lists material descriptions, supplier, expected cost, shelf life, and scrap value; supporting services (travel/transport) are estimated as % of total direct cost (`B3.8f6`).

### Step 8: Checking the build and the margin — Gross Profit Ratio & Cost Efficiency

- **Link from Step 7**: Six months into building and selling the pumps, Shailaja runs two quick health-check ratios on her basic calculator.
- **Depth**: **Asked once each** (`B3.8-2` in 2025-12; `B3.8-3` in 2026-06) — one clear formula and calculator check each.
- **Core teaching points**:
  - **Gross Profit Margin Ratio**: \$\dfrac{\text{Net Sales} - \text{COGS}}{\text{Net Sales}} \times 100\$, where \$\text{Net Sales} = \text{Total Sales} - \text{Sales Returns}\$ (`B3.8f8`). *(Trap: never forget to subtract Sales Returns first!)*
  - **Project Cost Efficiency (%)**: \$\dfrac{\text{Allowable (Budgeted) Cost}}{\text{Actual Cost}} \times 100\$; **> 100%** means under budget (**favourable**) (`B3.8f9`). *(Trap: never invert to Actual/Allowable!)*

## 3. Confusions (5 Pairs)

1. **Cash Budget: Operating vs Financial Budget**: Officers put Cash Budget under Operating Budgets. **One-line test**: *Does it track rupees moving in/out of the bank? Yes — it is a FINANCIAL budget, and depreciation never enters it.*
2. **AFN Spontaneous Liabilities (\$L^*\$) vs Total Debt**: Officers include term loans or notes payable in \$L^*\$ or multiply margin by base sales \$S_0\$. **One-line test**: Only payables/accruals grow automatically with sales (\$L^\$); retained earnings always uses projected sales \$S_1\$.*
3. **WMA Weights (Newest vs Oldest)**: Officers apply the highest weight to Month 1. **One-line test**: *Heaviest weight always goes to the MOST RECENT period, and all weights must sum to 1.*
4. **Margin Money Funding (Long-Term vs Short-Term Cash Credit)**: Officers treat 25% WC Margin Money as a bank cash credit limit. **One-line test**: *Margin Money (25% of WC Gap) is funded from LONG-TERM capital and sits inside Total Project Cost.*
5. **Project Cost Efficiency Formula (Allowable/Actual vs Actual/Allowable)**: Officers divide Actual by Allowable and misread >100% as bad. **One-line test**: *Allowable on TOP, Actual on BOTTOM — above 100% means you beat the budget (favourable).*

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre**: B08 Forecasts & Budgets
  - **Horizons & Liquidity**
    - Short medium long terms
    - Starts with sales forecast
    - CCC equals Inv+Rec−Pay
    - Hedging matches asset maturity
  - **Quantitative Forecasts**
    - SMA averages recent periods
    - WMA weights newest highest
    - AFN exposes overtrading risk
    - Exclude debt from L*
  - **Master Budget System**
    - Top-down vs bottom-up
    - ZBB justifies from zero
    - Static vs flexible budgets
    - Operating vs financial halves
  - **Operating Budget Chain**
    - Key factor starts chain
    - Production adds closing FG
    - Materials add closing RM
    - Exclude depreciation from cash
  - **Cash Budget**
    - Strict cash basis only
    - Collection lags plus floor
    - Borrowing covers floor shortfall
  - **Project Cost & Ratios**
    - Bands ±35 ±15 ±5%
    - Ten capital cost heads
    - Margin money 25% gap
    - GP uses Net Sales
    - Efficiency Allowable over Actual

## 5. Worked Sums (Basic Calculator: `+ − × ÷ % √`)

### Sum 1 (3-Month SMA & WMA — Varada Pump Units)

- **Question**: Varada sold 100, 120, and 140 solar pumps in Months 1, 2, and 3. Find Month 4's forecast using (a) 3-month SMA and (b) WMA with weights 0.5 (most recent), 0.3, and 0.2.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. SMA: `100 + 120 + 140 = 360`; `360 ÷ 3 = 120` (**120 pumps**)
  2. WMA: `0.5 × 140 = 70`; `0.3 × 120 = 36`; `0.2 × 100 = 20`; `70 + 36 + 20 = 126` (**126 pumps**)
- **Decision meaning**: WMA (126) tracks Varada's rising demand faster than SMA (120) because it gives half the weight to Month 3.
- **Second way to check**: WMA minus SMA = `0.5×(+20) + 0.3×(0) + 0.2×(−20) = +10 − 4 = +6` above 120 = `126`. Verified.

### Sum 2 (Additional Funds Needed — AFN for Varada)

- **Question**: Varada's current sales \$S_0 = ₹60\$ crore, projected sales \$S_1 = ₹72\$ crore (\$\Delta S = ₹12\$ crore). Assets tied to sales \$A^* = ₹30\$ crore (50% of \$S_0\$); spontaneous liabilities \$L^* = ₹12\$ crore (20% of \$S_0\$). Net profit margin \$M = 10%\$, dividend payout = 60% (so retention ratio \$\text{RR} = 40%\$). Operating at full capacity, find AFN.
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. Required Asset Increase: `30 ÷ 60 = 0.5`; `0.5 × 12 = 6` (₹6.00 crore)
  2. Spontaneous Liability Increase: `12 ÷ 60 = 0.2`; `0.2 × 12 = 2.4` (₹2.40 crore)
  3. Retained Earnings Addition: `72 × 10 % = 7.2`; `7.2 × 40 % = 2.88` (₹2.88 crore)
  4. AFN: `6 − 2.4 − 2.88 = 0.72` (**₹0.72 crore** external funds needed)
- **Decision meaning**: Even with ₹7.20 crore of profit, Varada must raise ₹72 lakh of external funds to support 20% sales growth without a cash crunch.
- **Second way to check**: Net asset funding needed = `(0.5 − 0.2) × 12 = 0.3 × 12 = ₹3.60 cr`; internal retained earnings = `₹2.88 cr`; gap = `3.60 − 2.88 = ₹0.72 cr`. Verified.

### Sum 3 (Working Capital Gap, Margin Money & Project Cost Efficiency)

- **Question**: (a) Varada's new pump line needs Total Current Assets of ₹4 crore and has non-bank Current Liabilities of ₹1 crore. Under Indian project appraisal norms, find the Working Capital Gap, Margin Money (25%), and Bank Finance. (b) If Varada's allowable civil-works cost was ₹125 lakh and actual cost came in at ₹115 lakh, find Project Cost Efficiency (%).
- *(Pause — try before looking)*
- **Calculator key presses**:
  1. WC Gap: `4 − 1 = 3` (**₹3.00 crore**)
  2. Margin Money: `3 × 25 % = 0.75` (**₹0.75 crore**, funded from long-term capital)
  3. Bank Finance: `3 − 0.75 = 2.25` (**₹2.25 crore**)
  4. Cost Efficiency: `125 ÷ 115 × 100 = 108.6956...` → **108.70%** (favourable, > 100%)
- **Decision meaning**: Varada must include ₹75 lakh of long-term margin money inside Total Project Cost; Mandovi Bank funds ₹2.25 crore as working capital finance. Civil works finished under budget (108.70% efficiency).
- **Second way to check**: Bank Finance = `75% × 3 = ₹2.25 cr` (`2.25 + 0.75 = ₹3.00 cr`). Cost saved = `₹10 lakh` on ₹115 lakh actual → `1 + (10 ÷ 115) = 1.0870` = `108.70%`. Verified.

## 6. Case Study (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case Study: Narmada Packaging Pvt. Ltd., Indore

Narmada Packaging Pvt. Ltd. in Indore is preparing its Q1 operating and cash budgets while expanding a corrugated-box unit. Budgeted sales for January are 5,000 cartons; Opening Finished Goods are 800 cartons and Desired Closing Finished Goods are 1,200 cartons. Each carton uses 2 kg of kraft paper; Opening Raw Material is 1,500 kg and Desired Closing Raw Material is 2,000 kg. For January cash budgeting, Opening Cash is ₹4 lakh, expected cash collections from sales are ₹18 lakh, cash disbursements (materials, wages, cash overheads) are ₹20 lakh, and monthly depreciation is ₹2 lakh. The treasurer maintains a minimum closing cash balance of ₹3 lakh. Separately, the expansion's allowable installation cost was ₹50 lakh, while actual cost was ₹46 lakh.

- **Q1 (Typed / No-option numerical)**: Calculate Budgeted Production (in cartons) for January.
  - **Answer**: `5,000 + 1,200 − 800 = 5,400 cartons` (`B3.5f4`).
- **Q2 (Typed / No-option numerical)**: Calculate Required Kraft Paper Purchases (in kg) for January.
  - **Answer**: Usage = `5,400 × 2 = 10,800 kg`; Purchases = `10,800 + 2,000 − 1,500 = 11,300 kg` (`B3.6f2`).
- **Q3**: What is the projected closing cash balance **before** any short-term borrowing?
  - **Answer**: `4 + 18 − 20 = ₹2 lakh` (depreciation of ₹2 lakh is non-cash and excluded) (`B3.7f1`, `B3.7f2`).
- **Q4**: How much short-term borrowing is required in January to meet the ₹3 lakh minimum cash floor?
  - **Answer**: `3 − 2 = ₹1 lakh` (`B3.7f5`).
- **Q5 (Typed / No-option numerical)**: Calculate the Project Cost Efficiency (%) for the installation.
  - **Answer**: `(50 ÷ 46) × 100 = 108.70%` (favourable, under budget) (`B3.8f9`).

### 5 Past-Exam Style Questions (Points Not Touched by the Case)

1. **Three-Statement Check (Budgets & Forecasting)**: Consider three statements: (I) The Cash Budget is classified under Operating Budgets in a Master Budget. (II) Under Zero-Based Budgeting, every program must be justified from a zero base each cycle rather than incrementing last year's budget. (III) Where machine capacity restricts output below market demand, machine capacity replaces sales as the Principal Budget Factor. Which are correct?
   - **Answer**: **(II) and (III)** only. Cash Budget is a **Financial** budget (`B3.5f2`, `B3.3f8`, `B3.5f8`).
2. **Estimate Accuracy Ordering**: Match the project cost estimate stage to its variation band: (1) Order of Magnitude, (2) Approximate, (3) Definitive — with (P) ±5%, (Q) ±35%, (R) ±15%.
   - **Answer**: **1–Q (±35%), 2–R (±15%), 3–P (±5%)** (`B3.3f5`).
3. **Hedging Principle**: Under the hedging (matching) principle of working-capital financing, how should **permanent** current assets and **seasonal** current assets be financed?
   - **Answer**: Permanent current assets (and fixed assets) with **long-term capital**; temporary/seasonal current assets with **short-term** spontaneous or bank credit (`B3.3f13`).
4. **Typed Numerical (Gross Profit Margin Ratio)**: A trading firm reports Total Sales of ₹5,00,000, Sales Returns of ₹20,000, and Cost of Goods Sold of ₹3,00,000. Calculate the Gross Profit Ratio (%).
   - **Answer**: `Net Sales = 5,00,000 − 20,000 = ₹4,80,000`; `GP = 4,80,000 − 3,00,000 = ₹1,80,000`; `GP Ratio = (1,80,000 ÷ 4,80,000) × 100 = 37.5%` (`B3.8f8`).
5. **Horizon Advantage**: What is the primary advantage of **medium-term forecasting (1–5 years)** compared to long-term forecasting (>5 years)?
   - **Answer**: It aligns equipment replacement/modernisation CapEx with multi-year debt repayment schedules while retaining higher reliability and lower estimation error than >5-year forecasts (`B3.3f9`, `B3.4f1`).

## 7. Homework (Bridges to B09)

- Now that Varada has both its Year 0–4 cash flows (from B07) and its verified sales, cash, and project-cost budgets (from B08), Shailaja puts her pen down and asks Dattatreya: *"We spend ₹11 crore today and get ₹4.10 crore a year plus ₹7.45 crore at the end — is that actually worth it at 10% cost of capital, and how do we judge Payback, ARR, NPV, IRR, and PI?"* (Answered in **B09's opening**.)

## 8. Machine-Checked Coverage Table (B08)

```
lesson,step,fids,qids
B08,1,B3.3f1 B3.3f2 B3.3f3 B3.3f9 B3.3f13 B3.3f15 B3.4f1,B3.3-1 B3.9-16
B08,2,B3.3f10 B3.3f12 B3.3f14,B3.9-44
B08,3,B3.3f4 B3.3f16,B3.3-4 C1.1-28
B08,4,B3.3f6 B3.3f7 B3.3f8 B3.5f2 B3.5f7 B3.5f9,B3.3-2 B3.3-3
B08,5,B3.5f1 B3.5f3 B3.5f4 B3.5f5 B3.5f6 B3.5f8 B3.6f1 B3.6f2,
B08,6,B3.7f1 B3.7f2 B3.7f3 B3.7f4 B3.7f5 B3.7f6 B3.7f7,B3.7-1 B3.9-34
B08,7,B3.3f5 B3.8f1 B3.8f2 B3.8f3 B3.8f4 B3.8f5 B3.8f6 B3.8f7,
B08,8,B3.8f8 B3.8f9,B3.8-2 B3.8-3
B08,SAME,B3.4f2,
```

---

## End-of-Pack Editorial Notes

- **Does any class need something taught later?**
  - **B07** contains two NPV-discounting questions (`B3.2-7`, `B3.2-11`) that depend on `B3.9f3`/`B3.9f29` (NPV discounting, taught in **B09**), and one hybrid question (`B3.9-52`) whose Bond Value half (`B1.5f9`) was taught earlier. Moving `B3.2-7` and `B3.2-11` to B09 keeps B07 focused cleanly on cash-flow estimation before discounting.
- **Is a class too full or too thin?**
  - **B07** (21 facts, 18 questions) is well-balanced and tight — ideal for one focused class on capital budgeting decisions and CFAT.
  - **B08** (44 facts, 11 questions) is **slightly full**: it packs forecasting (horizons, CCC, SMA/WMA, AFN), the full master/operating/cash budget chain, and 10-head project cost appraisal into one class; splitting `B3.3–B3.4` (Forecasting & AFN) from `B3.5–B3.8` (Budgets & Project Cost) would give tired officers more breathing room if schedule permits.
