# ABFM_PLAN_B6 r1 — Class Plans for B18, B19, and B20

## Input File Inventory Check

| File | Rows Seen | Last ID | Matches Prompt |
| :---- | ----: | :---- | :---- |
| `B18_facts.csv` | 16 | `B6.1f13` | Yes |
| `B18_questions.csv` | 61 | `B6.1-64` | Yes |
| `B19_facts.csv` | 12 | `B6.2f11` | Yes |
| `B19_questions.csv` | 24 | `B6.2-24` | Yes |
| `B20_facts.csv` | 25 | `B6.4f8` | Yes |
| `B20_questions.csv` | 40 | `B6.4-6` | Yes |

**Part split:**

- **Part 1 (`from_gemini_ABFM_PLAN_B6_r1_part1.md`):** Input inventory + **B18** + **B19** (complete with machine-checked CSV tables and load notes).
- **Part 2 (`from_gemini_ABFM_PLAN_B6_r1_part2.md`):** **B20** (complete with machine-checked CSV table and load note).

# B18: Cost, volume and profit: where the loss stops (`B6.1`)

## 1. Goal & Opening

**Goal:** Show how selling price, variable cost, fixed cost, and sales volume decide when Varada Tools Limited stops losing money, hits a target profit, stays safely above break-even, or shuts down a line temporarily.

**Opening (Varada Tools Limited, Haveri):**
The new farm pump line at Varada Tools Limited in Haveri is finally humming. Shailaja walks down to the shop floor, wipes oil off her palm, and sits across from Dattatreya, her finance head, and Tejas, the credit officer from Mandovi Bank who must sign off on the working-capital limit.
"Dattatreya," Shailaja asks, "we already spend ₹20 lakh a year just keeping this line's lights, shed, and core team running. Each pump sells for ₹10,000, and the metal, motor, and power inside one pump cost ₹6,000. Forget accounting jargon — **how many pumps must we sell before the losses stop?**"
Dattatreya opens his notebook and reaches for his basic calculator. "Every pump leaves behind ₹4,000 to pay off the ₹20 lakh bill first. Let's check that twice before Tejas puts a rupee into his credit note."

*(Varada Tools working figures used across this class: Selling price = ₹10,000/pump · Variable cost = ₹6,000/pump · Annual fixed cost = ₹20,00,000 · Expected annual sales = 800 pumps (₹80,00,000) · Tax rate = 25% · Avoidable fixed cost = ₹12,00,000 (₹8,00,000 unavoidable).)*

---

## 2. Steps

> **Rule from Module B:** Every formula is introduced first as a plain sentence in Shailaja's words, then as a sum, and only then as a name and letters. Do not introduce more than three new formulas without a quick oral check.
>

1. **Marginal Costing, Contribution & P/V Ratio**
   *Starts the class:* Before asking when losses stop, we must know how much cash one extra pump leaves behind after paying for its own materials and power.

   - *Shailaja's sentence:* "First take off what vanishes when we don't make the pump; what's left pays the fixed bills and then becomes profit."
   - Cover Marginal Cost vs. Absorption Costing (`B6.1f16`), Contribution (`B6.1f1`, `B6.1f4`), P/V Ratio, and its exact twin Variable Cost Ratio summing to 100% (`B6.1f15`).
   - *(Quick Check 1 before Step 2: If variable cost is 60% of sales, what is P/V Ratio without touching the calculator?)*



2. **Gross Profit Ratio vs. P/V Ratio**
   *Link from Step 1:* Now that we can read Contribution as a share of sales, we must separate it from Gross Profit Ratio so we don't mix accounting statements with CVP decisions.

   - Show why Gross Profit = Net Sales − COGS (which already deducts fixed factory overheads under absorption costing), whereas P/V Ratio deducts *only* variable costs (`B6.1f14`).



3. **Break-Even Point (Units & Rupees)**
   *Link from Step 2:* With the true Contribution per pump and P/V Ratio clear, we can now answer Shailaja's opening question: where does the loss stop?

   - *Shailaja's sentence:* "Divide the fixed annual bill by what one pump leaves behind, and you know the exact pump count where profit is zero."
   - Compute BEP in units (`FC ÷ CM/u`) and in rupees (`FC ÷ P/V Ratio`) (`B6.1f2`, `B6.1f5`).
   - *(Quick Check 2 before Step 4: What is Total Contribution at the break-even point?)*



4. **How Price, Cost & Volume Move BEP (and Relevant Range)**
   *Link from Step 3:* Once Tejas sees the break-even count of 500 pumps, he asks what happens if Shailaja raises the price, cuts steel costs, or launches at low early volume.

   - Show how higher price or lower variable cost lowers BEP, higher fixed cost raises BEP, and low initial launch volume spreads fixed costs over fewer units (`B6.1f3`).
   - State the relevant-range boundary and CVP assumptions (constant selling price, constant unit VC, constant total FC, constant sales mix, no inventory change) (`B6.1f9`). Emphasize that changing CVP factors alters BEP, payback, and investment decisions — *never* product quality.



5. **Target Profit Sales (Pre-Tax & After-Tax)**
   *Link from Step 4:* Breaking even only keeps the doors open; Mandovi Bank and Shailaja also need to know what sales bring home a real profit after tax.

   - *Shailaja's sentence:* "Add the profit you want *before tax* to the fixed bill, then divide by what each pump leaves behind."
   - Compute Target Profit sales pre-tax and after-tax (`PBT = Target PAT ÷ (1 − t)`) (`B6.1f6`).
   - *(Quick Check 3 before Step 6: Why can't you add ₹12 lakh PAT directly to ₹20 lakh fixed cost?)*



6. **Margin of Safety (Rupees, % & Operating Risk)**
   *Link from Step 5:* Knowing the target is 900 pumps or expected sales are 800 pumps, Tejas asks how far demand can fall during a bad monsoon before losses start.

   - *Shailaja's sentence:* "Measure the sales cushion above break-even — that's the room you have to slip before the red ink begins."
   - Compute MOS (₹) = Actual Sales − BEP Sales = Profit ÷ P/V Ratio, and MOS (%) = MOS ÷ Actual Sales = 1 ÷ DOL (`B6.1f7`).



7. **Multi-Product Mix, Shut-Down Point & Cost Indifference**
   *Link from Step 6:* Real factories rarely sell one pump at one cost setup forever — Shailaja must handle mixed products, weak seasons, and whether to buy a more automated machine.

   - Multi-product BEP via weighted-average Contribution Margin / P/V Ratio (`B6.1f8`).
   - Shut-Down Point = Avoidable Fixed Costs ÷ CM/u (`B6.1f10`).
   - Cost Indifference Point = Difference in Fixed Costs ÷ Difference in Variable Cost per unit (`B6.1f11`).



8. **Integrated CVP Case Drills (No-Option Exam Practice)**
   *Link from Step 7:* Finally, we put all seven pieces together in raw percentage-and-rupee scenarios with no MCQ options, matching today's IIBF exam pattern (`abfm_pattern_r1.txt`).

   - Drill reverse-solving selling price from target EBIT, hidden VC% → P/V Ratio conversions, and comparing two operating setups.

---

## 3. Depth

*(Grounded strictly in `times` from `abfm_b6_B18_questions.csv`: 61 unique questions, total `times` = 129 across 2023–2026 cycles.)*

- **Step 1 — Marginal Costing, Contribution & P/V Ratio:** **asked often** — 11 questions, 12 total appearances (`B6.1-4` ×2, `B6.1-8` ×1, `B6.1-9` ×1, `B6.1-10` ×1, `B6.1-16` ×1, `B6.1-40` ×1, `B6.1-44` ×1, `B6.1-47` ×1, `B6.1-48` ×1, `B6.1-49` ×1, `B6.1-59` ×1).
- **Step 2 — Gross Profit Ratio vs. P/V Ratio:** **asked often** — 5 questions, 7 total appearances (`B6.1-3` ×3, `B6.1-32` ×1, `B6.1-34` ×1, `B6.1-37` ×1, `B6.1-51` ×1).
- **Step 3 — Break-Even Point (Units & Rupees):** **asked often** — *heaviest part of B18* — 22 questions, 74 total appearances (includes `B6.1-1` ×39, `B6.1-24` ×9 [`CHECK`], `B6.1-25` ×7, `B6.1-18` ×1 [`CHECK`], plus 18 other ×1 recalls).
- **Step 4 — How Price, Cost & Volume Move BEP:** **asked often** — 10 questions, 16 total appearances (`B6.1-2` ×4, `B6.1-5` ×2, `B6.1-6` ×2, `B6.1-29` ×2, plus 6 ×1 recalls including `B6.1-11`, `B6.1-14`, `B6.1-15`, `B6.1-35`, `B6.1-55`, `B6.1-58`).
- **Step 5 — Target Profit Sales (Pre-Tax & After-Tax):** **asked often** *(via `B6.1-27` ×2 [`CHECK`] plus embedded inside case studies)* — note: after-tax PAT→PBT conversion itself has **never asked** as a standalone recall (`B6.1f6` tested pre-tax reverse-solve in `B6.1-27`), so teach it briefly as a mandatory trap guard.
- **Step 6 — Margin of Safety (Rupees, % & DOL Link):** **asked often** *(3 standalone ×1 questions plus cases)* — 3 standalone questions, 3 total appearances (`B6.1-36` ×1, `B6.1-42` ×1, `B6.1-56` ×1).
- **Step 7 — Multi-Product Mix, Shut-Down Point & Cost Indifference:** **asked often** for setup comparison (`B6.1-26` ×5 [`CHECK`], `B6.1-12` ×1, `B6.1-41` ×1 = 7 appearances); **never asked** standalone for Shut-Down Point (`B6.1f10`) or pure Cost Indifference Point (`B6.1f11`) — teach both concisely for 1-minute mastery.
- **Step 8 — Integrated CVP Case Drills:** **asked often** — 6 questions, 8 total appearances (`B6.1-7` ×2, `B6.1-28` ×2, `B6.1-13` ×1, `B6.1-21` ×1, `B6.1-43` ×1, `B6.1-52` ×1).

*(Verified total: 11 + 5 + 22 + 10 + 1 + 3 + 3 + 6 = 61 questions · 12 + 7 + 74 + 16 + 2 + 3 + 7 + 8 = 129 total `times`.)*

---

## 4. Confusions

1. **Contribution Margin per unit vs. P/V Ratio**
   *Mix-up:* Dividing Fixed Cost by P/V Ratio and calling the answer "units", or dividing by Contribution per unit and calling it "rupees".
   *One-line test:* Divide by **rupees per unit** to get **units**; divide by a **percentage/ratio** to get **rupees**.

2. **Gross Profit Ratio vs. P/V Ratio**
   *Mix-up:* Treating Gross Profit ÷ Net Sales as P/V Ratio.
   *One-line test:* Gross Profit deducts **COGS** (which includes fixed factory overhead under absorption costing); P/V Ratio deducts **only variable costs**.

3. **Variable Cost Ratio vs. Fixed Cost Ratio**
   *Mix-up:* Subtracting Fixed Cost ÷ Sales from 100% to find P/V Ratio.
   *One-line test:* P/V Ratio and **Variable Cost Ratio** sum to 100% — Fixed Cost is a lump sum, never part of that 100% split.

4. **After-Tax Target Profit (PAT) vs. Pre-Tax Profit (PBT)**
   *Mix-up:* Adding Target PAT directly to Fixed Cost before dividing by Contribution per unit or P/V Ratio.
   *One-line test:* Fixed costs are tax-deductible, so always convert **PAT ÷ (1 − tax rate)** to PBT *before* adding Fixed Cost.

5. **Shut-Down Point vs. Break-Even Point**
   *Mix-up:* Closing the factory the moment sales slip below BEP (where accounting profit turns negative).
   *One-line test:* Never shut down while **Contribution > Avoidable Fixed Costs** — staying open cuts the loss on unavoidable fixed costs.

---

## 5. Mind Map

*(Centre, branches, leaves — every leaf ≤ 4 words.)*

- **Centre: CVP & BEP**
  - **Core Building Blocks**
    - Marginal costing rule
    - Fixed period cost
    - Contribution equals S−V
    - P/V equals C÷S
    - VC ratio complement
    - Gross profit contrast
  - **Break-Even Point**
    - Profit equals zero
    - Units: FC ÷ CM
    - Rupees: FC ÷ P/V
    - Higher SP lowers BEP
    - Lower VC lowers BEP
    - Higher FC raises BEP
  - **Assumptions & Range**
    - Relevant range limit
    - Step-fixed cost jump
    - Constant selling price
    - Constant unit VC
    - No inventory change
    - Quality stays unchanged
  - **Target & Cushion**
    - Pre-tax target formula
    - Convert PAT to PBT
    - MOS: Sales − BEP
    - MOS: Profit ÷ P/V
    - MOS% equals 1/DOL
    - Lower operating risk
  - **Factory Decisions**
    - Multi-product sales mix
    - Weighted-average P/V ratio
    - Avoidable fixed costs
    - Shut-down volume floor
    - Cost indifference crossover
    - Higher leverage magnifies

---

## 6. Sums (Varada Tools Limited, Haveri)

*(Each sum worked **twice** on a basic calculator using only `+ − × ÷ % √`.)*

### Data Box (Varada Tools Pump Line)

- Selling price per pump (\$P\$) = ₹10,000
- Variable cost per pump (\$V\$) = ₹6,000 (60% of sales)
- Annual fixed cost (\$FC\$) = ₹20,00,000 (of which ₹12,00,000 avoidable, ₹8,00,000 unavoidable)
- Expected annual sales = 800 pumps (₹80,00,000)
- Corporate tax rate (\$t\$) = 25%

---

#### Sum 1: Contribution & P/V Ratio

**Question:** Find Contribution per pump, Total Contribution at 800 pumps, and P/V Ratio.
*(Pause: try mentally before pressing keys.)*

- **Way 1 (Per-unit method):**
  - Key presses: `10000 - 6000 =` → **₹4,000** (Contribution per pump).
  - Total Contribution: `4000 × 800 =` → **₹32,00,000**.
  - P/V Ratio: `4000 ÷ 10000 × 100 =` → **40%**.
- **Way 2 (Totals & complement check):**
  - Sales: `800 × 10000 =` → `8000000`.
  - VC: `800 × 6000 =` → `4800000`.
  - Contribution: `8000000 - 4800000 =` → **₹32,00,000**.
  - VC %: `4800000 ÷ 8000000 × 100 =` → `60%`. P/V Ratio: `100 - 60 =` → **40%**.
- **Decision meaning:** Every ₹100 of pump sales leaves ₹40 to pay fixed bills and build profit.

---

#### Sum 2: Break-Even Point (Units & Rupees)

**Question:** How many pumps (and what sales value) must Varada Tools sell to hit zero profit?
*(Pause.)*

- **Way 1 (Unit formula first):**
  - Key presses (units): `2000000 ÷ 4000 =` → **500 pumps**.
  - Key presses (rupees): `500 × 10000 =` → **₹50,00,000**.
- **Way 2 (P/V Ratio check):**
  - Key presses (rupees): `2000000 ÷ 0.4 =` → **₹50,00,000**.
  - Verify profit = 0: `500 × 10000 = 5000000`; `500 × 6000 = 3000000`; `5000000 - 3000000 - 2000000 =` → **0**.
- **Decision meaning:** Loss stops at **500 pumps** (₹50 lakh); the 501st pump earns the first ₹4,000 of profit.

---

#### Sum 3: Target Profit Sales (Pre-Tax & After-Tax)

**Question:** Find the sales (units and ₹) needed to earn (a) **₹16,00,000 pre-tax profit**, and (b) **₹12,00,000 after-tax profit** at 25% tax rate.
*(Pause.)*

- **Way 1 (Direct target formula):**
  - (a) Pre-tax units: `2000000 + 1600000 = 3600000` → `3600000 ÷ 4000 =` → **900 pumps**.
  - (a) Pre-tax ₹: `3600000 ÷ 0.4 =` → **₹90,00,000**.
  - (b) Convert PAT to PBT: `1 - 0.25 = 0.75` → `1200000 ÷ 0.75 =` → **₹16,00,000 PBT**.
  - Add FC and divide: `2000000 + 1600000 = 3600000 ÷ 4000 =` → **900 pumps** (**₹90,00,000**).
- **Way 2 (Forward P&L check at 900 pumps):**
  - Sales: `900 × 10000 = 9000000`. VC: `900 × 6000 = 5400000`.
  - Contribution: `9000000 - 5400000 = 3600000`.
  - PBT: `3600000 - 2000000 =` → **₹16,00,000**.
  - Tax @ 25%: `1600000 × 25 % = 400000`.
  - PAT: `1600000 - 400000 =` → **₹12,00,000**. ✓
- **Decision meaning:** Expected sales of 800 pumps fall 100 pumps short of Shailaja's ₹12 lakh PAT goal.

---

#### Sum 4: Margin of Safety (Rupees, % & DOL Link)

**Question:** At expected sales of 800 pumps (₹80,00,000), calculate MOS in rupees, MOS %, and Operating Profit.
*(Pause.)*

- **Way 1 (Sales gap method):**
  - Operating Profit: `800 × 4000 = 3200000 - 2000000 =` → **₹12,00,000**.
  - MOS (₹): `8000000 - 5000000 =` → **₹30,00,000**.
  - MOS (%): `3000000 ÷ 8000000 × 100 =` → **37.5%**.
- **Way 2 (Profit ÷ P/V & DOL check):**
  - MOS (₹): `1200000 ÷ 0.4 =` → **₹30,00,000**.
  - DOL: `3200000 ÷ 1200000 =` → `2.6667`.
  - MOS (%): `1 ÷ 2.6667 × 100 =` → **37.5%**. ✓
- **Decision meaning:** Pump sales can fall **37.5%** (300 pumps) before Varada Tools hits zero profit.

---

#### Sum 5: Shut-Down Point

**Question:** During a severe drought, pump demand drops. Of the ₹20 lakh annual fixed cost, ₹12 lakh is avoidable if the line closes temporarily (₹8 lakh is unavoidable depreciation/lease). Find the Shut-Down Point in units and rupees.
*(Pause.)*

- **Way 1 (Formula method):**
  - Key presses (units): `1200000 ÷ 4000 =` → **300 pumps**.
  - Key presses (rupees): `300 × 10000 =` → **₹30,00,000**.
- **Way 2 (Compare total loss at 250 pumps vs. closing):**
  - Stay open at 250 pumps: `250 × 4000 = 1000000` (Contribution) − `2000000` (FC) = **−₹10,00,000 loss**.
  - Close temporarily: Unavoidable FC only = **−₹8,00,000 loss**.
  - At exactly 300 pumps: `300 × 4000 = 1200000 - 2000000 =` → **−₹8,00,000 loss** (identical to closing!).
- **Decision meaning:** Between **300 and 500 pumps**, keep the line running — it loses money overall, yet still reduces the unavoidable ₹8 lakh bill. Below **300 pumps**, shut down temporarily.

---

#### Sum 6: Cost Indifference Point

**Question:** Shailaja considers automating the pump line. Fixed cost rises from **₹20,00,000 to ₹28,00,000** (+₹8,00,000), while variable cost drops from **₹6,000 to ₹5,000/pump** (−₹1,000/pump). At what volume are both options equal in total cost?
*(Pause.)*

- **Way 1 (Crossover formula):**
  - Extra FC: `2800000 - 2000000 = 800000`.
  - VC saving/unit: `6000 - 5000 = 1000`.
  - Indifference volume: `800000 ÷ 1000 =` → **800 pumps**.
- **Way 2 (Total cost check at 800 pumps):**
  - Current setup: `2000000 + (800 × 6000) = 2000000 + 4800000 =` → **₹68,00,000**.
  - Automated setup: `2800000 + (800 × 5000) = 2800000 + 4000000 =` → **₹68,00,000**. ✓
- **Decision meaning:** Below 800 pumps, stay semi-manual (lower fixed risk). Above 800 pumps, automate (higher operating leverage pays off).

---

## 7. Case & 5 Extra Questions

### 5-Mark Case Study *(Different company, town & people — IIBF style)*

**Kaveri Agro Valves Limited, Erode** is managed by **Meenakshi** (MD) and **Raghav** (CFO). The company manufactures brass irrigation valves sold at **₹1,500 per unit**. Variable cost is **60% of selling price** and annual fixed cost is **₹18,00,000**. Current budgeted sales are **5,000 valves** per year. The corporate tax rate is **25%**. Meenakshi is also considering renting an extra warehouse shed for **₹1,80,000/year** (fixed cost) to stock faster during peak season.

1. **Calculate the Contribution per unit and P/V Ratio.**
   - *Answer:* VC/u = 60% × ₹1,500 = ₹900. Contribution/u = ₹1,500 − ₹900 = **₹600**. P/V Ratio = 100% − 60% = **40%** (check: 600 ÷ 1,500 = 40%).
2. **Calculate the current Break-Even Point in units and in rupees.**
   - *Answer:* BEP (units) = ₹18,00,000 ÷ ₹600 = **3,000 valves**. BEP (₹) = ₹18,00,000 ÷ 0.40 = **₹45,00,000** (check: 3,000 × ₹1,500 = ₹45 lakh).
3. **Calculate the Margin of Safety in rupees and as a percentage at 5,000 valves.**
   - *Answer:* Actual Sales = 5,000 × ₹1,500 = ₹75,00,000. MOS (₹) = ₹75,00,000 − ₹45,00,000 = **₹30,00,000**. MOS (%) = (30L ÷ 75L) × 100 = **40%**.
4. **How many valves must Kaveri Agro Valves sell to earn a Target Profit After Tax (PAT) of ₹9,00,000?**
   - *Answer:* Required PBT = ₹9,00,000 ÷ (1 − 0.25) = ₹12,00,000. Sales (units) = (₹18,00,000 + ₹12,00,000) ÷ ₹600 = **5,000 valves** (₹75,00,000).
5. **If Meenakshi rents the extra warehouse shed (+₹1,80,000 fixed cost), what is the new BEP in units (no options)?**
   - *Answer:* New FC = ₹18,00,000 + ₹1,80,000 = ₹19,80,000. New BEP (units) = ₹19,80,000 ÷ ₹600 = **3,300 valves** (+300 valves; monthly/annual profit falls by ₹1,80,000 at unchanged volume).

---

### 5 Extra MCQs *(Points not touched by the case above, in our own words)*

1. **Gross Profit Ratio vs. P/V Ratio (`B6.1f14`):**
   A trading firm reports gross sales of ₹10,00,000, sales returns of ₹40,000, and Cost of Goods Sold (COGS) of ₹6,00,000. What is its Gross Profit Ratio?
   (a) 40.0%  (b) 37.5%  (c) 60.0%  (d) 36.0%

   - **Answer: (b) 37.5%** — Net Sales = ₹9,60,000; Gross Profit = ₹3,60,000; GP Ratio = (3.6 ÷ 9.6) × 100 = 37.5%.



2. **Marginal Costing Concept (`B6.1f16`):**
   Under marginal costing, how are fixed manufacturing overheads treated for product costing and short-term decision-making?
   (a) Absorbed into closing inventory at a pre-determined rate
   (b) Capitalised and depreciated over machine life
   (c) Treated as period costs written off in full to the Profit & Loss account
   (d) Added to direct labour to compute prime cost

   - **Answer: (c)** — Only variable costs are charged to product units; fixed costs are period costs.



3. **CVP Factor Sensitivity (`B6.1f3`):**
   When any CVP factor (selling price, cost, or sales volume) changes, which of the following are directly affected? *(i) Break-even point · (ii) Payback period · (iii) Product quality · (iv) Investment decision*
   (a) (i) and (ii) only  (b) (i), (ii), and (iii) only  (c) (i), (ii), and (iv) only  (d) (i), (ii), (iii), and (iv)

   - **Answer: (c) (i), (ii), and (iv) only** — Physical product quality is not altered by CVP parameters.



4. **Multi-Product Sales Mix Shift (`B6.1f8`):**
   A factory sells two tools: Tool A (P/V Ratio 50%) and Tool B (P/V Ratio 20%). If total revenue stays unchanged at ₹50 lakh, but the sales mix shifts heavily from Tool A to Tool B, what happens to the company's composite Break-Even Point?
   (a) It rises  (b) It falls  (c) It remains unchanged  (d) It becomes zero

   - **Answer: (a) It rises** — Weighted-average P/V ratio drops when volume shifts toward the lower-margin product, pushing BEP higher.



5. **Shut-Down Point Logic (`B6.1f10`):**
   A seasonal unit earns total Contribution of ₹9,00,000, incurs avoidable fixed costs of ₹7,00,000, and unavoidable fixed costs of ₹5,00,000 (net operating loss = ₹3,00,000). What should management do in the short run?
   (a) Shut down immediately because net profit is negative
   (b) Keep operating because Contribution exceeds avoidable fixed costs by ₹2,00,000
   (c) Raise fixed costs to reduce unit cost
   (d) Ignore avoidable fixed costs completely

   - **Answer: (b)** — Staying open loses ₹3 lakh instead of ₹5 lakh (shutting down saves only ₹7 lakh avoidable FC while giving up ₹9 lakh Contribution).

---

## 8. Homework (Sets up **B19** Relevant Costing)

The next morning, a local foundry near Haveri offers to supply **pump casings** to Varada Tools for **₹1,800 each**. Dattatreya's full absorbed unit cost sheet shows a casing costs **₹2,100** (including ₹500 of allocated depreciation on an idle CNC machine sitting on the shop floor that has no other use).
**Question for Tejas:** Should Shailaja buy the casings at ₹1,800 or keep making them in-house — and **which exact costs actually change** when she switches from make to buy? *(Bring two columns to B19: "Costs that change" vs. "Costs that stay the same".)*

---

## Machine-Checked CSV Table

```
lesson,step,fids,qids
B18,1,B6.1f1 B6.1f4 B6.1f15 B6.1f16,B6.1-4 B6.1-8 B6.1-9 B6.1-10 B6.1-16 B6.1-40 B6.1-44 B6.1-47 B6.1-48 B6.1-49 B6.1-59
B18,2,B6.1f14,B6.1-3 B6.1-32 B6.1-34 B6.1-37 B6.1-51
B18,3,B6.1f2 B6.1f5,B6.1-1 B6.1-17 B6.1-19 B6.1-20 B6.1-22 B6.1-23 B6.1-25 B6.1-30 B6.1-31 B6.1-33 B6.1-38 B6.1-45 B6.1-50 B6.1-54 B6.1-57 B6.1-60 B6.1-61 B6.1-62 B6.1-63 B6.1-64
B18,4,B6.1f3 B6.1f9,B6.1-2 B6.1-5 B6.1-6 B6.1-11 B6.1-14 B6.1-15 B6.1-29 B6.1-35 B6.1-55 B6.1-58
B18,5,B6.1f6,
B18,6,B6.1f7,B6.1-36 B6.1-42 B6.1-56
B18,7,B6.1f8 B6.1f10 B6.1f11,B6.1-12 B6.1-41
B18,8,,B6.1-7 B6.1-13 B6.1-21 B6.1-28 B6.1-43 B6.1-52
B18,SAME,B6.1f12,
B18,SAME,B6.1f13,
B18,CHECK,,B6.1-18 B6.1-24 B6.1-26 B6.1-27
```

**Notes on `SAME` and `CHECK` rows:**

- `SAME` (`B6.1f12`): Repeats the BEP formulas (`FC / (P - V)` and `FC / P/V Ratio`) already in `B6.1f2` and `B6.1f5`.
- `SAME` (`B6.1f13`): Repeats the Margin of Safety definition and ratio already in `B6.1f7`.
- `CHECK` (`B6.1-18`): Recall writes `FC = 10,009` (likely typo for `10,000` matching `B6.1-19`); literal answer is 1,000.9 units vs. clean 1,000 units.
- `CHECK` (`B6.1-24`): Printed recall answer mixes "1,000 units" from another question with the correct **3,600 units** (`18,00,000 ÷ 500`).
- `CHECK` (`B6.1-26`): Printed recall answer wrongly merges 6,000 units/₹6L and misstates total contribution as ₹36L instead of ₹360L (correct BEP: 86.67 vs. 89.67 units).
- `CHECK` (`B6.1-27`): Printed recall answer wrongly solves for units (18,000) assuming an unstated CPU = ₹400; correct reverse-solved selling price = **₹1,320/unit**.

**Dependency / Load Note:**
B18 uses Operating Leverage (`DOL`, taught in B04–B06) lightly for the `MOS % = 1 / DOL` link and sets up Relevant Costing (`B19`); it needs nothing taught later. Load is **slightly full** (16 facts, 61 questions, 6 worked sums), so trim Step 2 and Step 7 lectures tightly to keep the class within a single session.

# CAIIB ABFM — Class Plan B19: Which cost matters for this decision? (`B6.2`)

---

## 1. Goal & Opening

**Goal:** Distinguish relevant future differential costs (avoidable costs and opportunity costs) from irrelevant sunk and unavoidable costs to solve short-term business decisions—Make-or-Buy, Special Order, Sell-or-Process-Further, Keep-or-Eliminate, and Limiting Factor ranking.

**Opening (Varada Tools Limited, Haveri):** At the close of B18, Shailaja slid a quotation across the conference table in Haveri. A local foundry offered to supply Varada Tools' pump casings at **₹420 each**, while the company's costing sheet printed the full absorbed cost at **₹460 each**. "We save ₹40 a casing—why aren't we signing today?" asked **Tejas**, the Mandovi Bank credit officer reviewing the working-capital note. **Dattatreya**, the finance head, tapped his basic calculator and pointed out to the shop floor behind the glass wall: "Look at the casting bay, Tejas. If we stop making those casings, the factory rent and the old foundry machine's depreciation do not walk out the gate. And what else could we put in that idle bay?" **Shailaja** leaned forward: "Before I sign any purchase order, show me which rupees actually change tomorrow—and which rupees are just history printed on paper."

---

## 2. Steps

*Each step states its one-line link from the previous step.*

### Step 1: Relevant vs. Irrelevant, Sunk & Unavoidable Costs

- *Link from Opening:* Before judging the ₹420 quote, Shailaja and Tejas need a hard filter to keep only the rupees that change because of the decision.
- **Shailaja's sentence:** *"Only count money we still have to spend in the future, and only if it changes when we pick one door over the other."*
- Two conditions for **relevance** (differential analysis): **(1) Future cash flow** AND **(2) Differs across alternatives**.
- **Avoidable costs** (all variable costs plus alternative-specific fixed costs) can be eliminated by choosing one alternative over another → **RELEVANT** in the short run. (In the long run, virtually all costs—including expiring leases—become avoidable.)
- **Unavoidable committed / common fixed overheads** continue regardless of the choice → **IRRELEVANT** in the short run.
- **Sunk costs** (past unrecoverable expenditures—historical purchase price, book value of existing machinery, prior R&D, prior advertising) cannot be changed by any current choice → **ALWAYS IRRELEVANT**. Word cues: *"prior"*, *"already spent"*, *"last year"*.
- *(Coverage note: `B6.2f11` repeats this rule verbatim—tagged `SAME` in the CSV table below.)*

### Step 2: Opportunity Cost (Alternative Cost)

- *Link from Step 1:* Having crossed out past cash already spent, Tejas asks about the opposite case—a choice that spends zero cash today but gives up tomorrow's income.
- **Shailaja's sentence:** *"If using our own bay or machine stops us from earning rent or resale value elsewhere, that lost income is a real cost of saying yes."*
- **Opportunity Cost (Alternative Cost)** = the non-cash potential benefit or net income foregone by choosing one course of action over the next-best alternative.
- It requires **zero out-of-pocket cash outlay**, yet it is **always relevant**.
- **Asset rule:** Always use the **current market resale / realizable value** (opportunity cost) of an existing owned asset diverted to a project—**never** its historical purchase price or book value (which is a sunk cost).

### Step 3: Make-or-Buy (Outsourcing)

- *Link from Step 2:* With avoidable costs and opportunity cost in hand, Dattatreya can finally test the local foundry's ₹420 pump-casing quote against making casings in-house.
- **Shailaja's sentence:** *"Compare the outside supplier's bill only against the costs that actually vanish if we stop making it, plus whatever rent or profit the freed bay can earn."*
- **Decision rule:** Compare **External Purchase Price** vs. **(Direct Materials + Direct Labour + Variable OH + Avoidable Fixed OH + Opportunity Cost of Freed Capacity)**.
- Exclude unavoidable allocated fixed overhead from the cost to make; include any lost rental or alternative profit if the freed space/machine has another use.

### Step 4: Special Order (Idle Capacity vs. Full Capacity)

- *Link from Step 3:* Outsourcing asks whether to drop regular production to buy outside; a special order asks the mirror question—should we accept a one-time low-price order below full absorbed cost?
- **Shailaja's sentence:** *"If the machine is sitting idle, take any special order that pays more than the extra costs it creates; if the machine is full, charge it for the regular profit we lose."*
- **At idle capacity:** Accept if **Special Price > Incremental Variable Cost + Order-Specific Fixed Cost**. Never reject solely because the special price is below full absorbed cost.
- **At full capacity:** Add **Opportunity Cost** (lost contribution from displaced regular sales) to the minimum acceptable price.
- **Qualitative check:** Watch the risk of angering existing full-price customers or triggering price cuts.

### Step 5: Sell-or-Process-Further (Split-Off Decisions)

- *Link from Step 4:* Just as a special order ignores sunk capacity overhead, deciding whether to polish or upgrade a joint product ignores every rupee spent before the split-off point.
- **Shailaja's sentence:** *"Forget what it cost to reach the fork in the road; only ask if the extra selling price beats the extra finishing bill."*
- **Formula (Shailaja's words first, then letters):** Process further if *(Final Sales Value − Sales Value at Split-Off) > Further Processing Costs*.
- **Joint costs incurred before the split-off point** are sunk and strictly irrelevant—never let allocated joint costs sway this decision.

### Step 6: Keep-or-Eliminate & Shut-Down vs. Continue

- *Link from Step 5:* The same fork-in-the-road logic decides whether a "loss-making" pump line should stay open below its accounting break-even point.
- **Shailaja's sentence:** *"As long as a product pays all its own variable bills and its own avoidable fixed bills, keep it running—shutting it down only loses whatever help it gave toward the factory rent."*
- Compare **Lost Contribution** against **Avoidable Segment Fixed Costs**; ignore unavoidable allocated corporate fixed overheads.
- Dropping a "loss-making" segment whose **Contribution > Avoidable Fixed Costs** **reduces** total firm profit.
- **Short-run Shut-Down Point:** `Avoidable Fixed Costs ÷ Contribution per Unit`. Even below BEP, continue operating in the short run while `Contribution > Avoidable Fixed Costs`.

### Step 7: Limiting Factor (Key Factor / Scarce Resource Ranking)

- *Link from Step 6:* Finally, when all active lines pass the keep test but one scarce resource—like CNC lathe hours or raw material kg—caps production, Shailaja must decide what to run first.
- **Shailaja's sentence:** *"When the lathe hours run out, don't ask which pump earns the most per pump—ask which pump earns the most per hour on that lathe."*
- **Formula:** `Contribution per unit of Limiting Factor = (Selling Price − Variable Cost) ÷ Units of Limiting Factor per product`.
- Rank products strictly by **Contribution per Limiting Factor Unit**, NOT contribution per product unit, to maximise total profit.

---

## 3. Depth (Grounded in `abfm_b6_B19_questions.csv`)

| Step | Topic | Assigned `qid`s (sum of `times`) | Exam Depth |
| :---- | :---- | :---- | :---- |
| Step 1 | Relevant vs. Irrelevant, Sunk & Unavoidable Costs | `B6.2-1` (8), `B6.2-2` (4), `B6.2-3` (4), `B6.2-5` (1), `B6.2-6` (1), `B6.2-7` (1), `B6.2-9` (1), `B6.2-10` (1), `B6.2-14` (1), `B6.2-21` (1), `B6.2-24` (1) → **24 hits across 11 `qid`s** | **asked often** |
| Step 2 | Opportunity Cost (Alternative Cost) | `B6.2-8` (3), `B6.2-11` (1), `B6.2-12` (1), `B6.2-13` (1), `B6.2-16` (1), `B6.2-20` (1), `B6.2-23` (1) → **9 hits across 7 `qid`s** | **asked often** |
| Step 3 | Make-or-Buy (Outsourcing) | 0 dedicated `qid`s *(note: `B6.2-8` references `B6.2f6` indirectly as an opportunity-cost example)* | **never asked** |
| Step 4 | Special Order (Idle vs. Full Capacity) | 0 dedicated `qid`s | **never asked** |
| Step 5 | Sell-or-Process-Further & Joint Costs | 0 dedicated `qid`s | **never asked** |
| Step 6 | Keep-or-Eliminate & Shut-Down vs. Continue | `B6.2-4` (1), `B6.2-15` (1), `B6.2-17` (1), `B6.2-18` (1), `B6.2-19` (1), `B6.2-22` (1) → **6 hits across 6 `qid`s** | **asked often** |
| Step 7 | Limiting Factor (Key Factor Ranking) | 0 dedicated `qid`s | **never asked** |

*Teaching-time rule:* Spend the bulk of drill time on Steps 1, 2, and 6 (**asked often** across 2023–2026, including 3-statement true/false traps and ₹-value bank scenarios like `B6.2-23` and `B6.2-24`), and teach Steps 3, 4, 5, and 7 tightly via worked decision sums because multi-mark cases increasingly test short-term decision logic.

---

## 4. Confusions (What Officers Mix Up)

1. **Sunk Cost vs. Opportunity Cost** *(seen in `B6.2-11`, `B6.2-23`, `B6.2-24`, trap `B6.2f12`)*
   - *One-line test:* Ask *"Was it already paid in the past?"* → **Sunk** (ignore); *"Is it future income we give up today by using an owned asset?"* → **Opportunity Cost** (include at current resale/rental value, never book value).
2. **Avoidable Fixed Cost vs. Unavoidable Committed / Common Fixed Cost** *(seen in `B6.2-5`, `B6.2-7`, `B6.2-18`, trap `B6.2f4`/`B6.2f9`)*
   - *One-line test:* Ask *"Does this fixed bill disappear the day we drop the line or outsource?"* → Yes = **Avoidable** (relevant); No = **Unavoidable** (irrelevant in the short run).
3. **Full Absorbed Cost vs. Incremental Cost (Special Order & Make-or-Buy)** *(trap `B6.2f2`/`B6.2f6`/`B6.2f8`)*
   - *One-line test:* Full absorbed cost mixes in old factory rent; for an idle-capacity order or outsourcing quote, keep only **extra costs created or eliminated** by the choice.
4. **Accounting Loss-Making Line vs. Shut-Down Decision (Below BEP)** *(seen in `B6.2-4`, `B6.2-15`, trap `B6.2f9`)*
   - *One-line test:* Check **Contribution minus Avoidable Fixed Costs**—if positive, keep operating in the short run even if net profit after allocated corporate OH is negative.
5. **Contribution per Product Unit vs. Contribution per Limiting Factor Unit** *(trap `B6.2f2`/`B6.2f10`)*
   - *One-line test:* Divide contribution by the **scarce resource used per unit** (machine hours or kg), never rank by ₹ contribution per unit alone.

---

## 5. Mind Map (Max 4 Words per Leaf)

- **Centre:** Relevant Costing (`B6.2`)
  - **Relevance Filter**
    - Future cash flow
    - Differs across alternatives
    - Avoidable costs relevant
    - Unavoidable common irrelevant
    - Sunk costs ignored
    - Word cue prior
  - **Opportunity Cost**
    - Next-best alternative foregone
    - Zero cash outlay
    - Always relevant cost
    - Current resale value
    - Ignore book value
    - Also alternative cost
  - **Make or Buy**
    - Compare supplier quote
    - Avoidable internal costs
    - Exclude common overhead
    - Add freed-space profit
  - **Special Order**
    - Idle ignores absorption
    - Check order-specific fixed
    - Full adds opportunity
    - Guard customer goodwill
  - **Split-Off Decisions**
    - Incremental revenue gain
    - Less further processing
    - Joint costs sunk
    - Ignore joint allocation
  - **Keep or Shutdown**
    - Lost contribution test
    - Versus avoidable fixed
    - Below BEP continue
    - Ignore allocated corporate
  - **Limiting Factor**
    - Scarce resource cap
    - Contribution per factor
    - Not per unit
    - Maximise total contribution

---

## 6. Sums (Varada Tools Limited, Haveri — Worked Twice on Basic Calculator)

### Sum 1: Make-or-Buy with Avoidable Fixed OH + Opportunity Cost (Pump Casings)

- **Shailaja's sentence:** *"Add up only the costs that stop if we outsource, plus any rent we lose if we keep the bay; compare that against the supplier's bill."*
- **Question:** Varada Tools needs **1,000 pump casings/year**. Local foundry quotes **₹420/casing**. Internal costs: Direct Material ₹200, Direct Labour ₹100, Variable OH ₹50, Avoidable supervisor salary (line-specific fixed OH) ₹30,000/year, Unavoidable allocated factory fixed OH ₹80,000/year (making full absorbed cost ₹460/casing).
  - **(A)** If the casting bay has **no other use**, make or buy?
  - **(B)** If freeing the casting bay lets Varada rent it out for **₹60,000/year**, make or buy?
- *(Pause before looking at keys.)*
- **Method 1 — Basic calculator key presses (Total ₹/year):**
  - Variable cost per casing: `200 + 100 + 50 =` → **350**
  - Total variable cost: `350 × 1000 =` → **3,50,000**
  - Supplier bill: `420 × 1000 =` → **4,20,000**
  - **(A) No other use:** `350000 + 30000 =` → **₹3,80,000**; vs supplier `420000 − 380000 =` → **₹40,000 saved by MAKING**.
  - **(B) Bay rented for ₹60,000:** `380000 + 60000 =` → **₹4,40,000**; vs supplier `440000 − 420000 =` → **₹20,000 saved by BUYING**.
- **Decision meaning:** Do **not** compare ₹420 against the ₹460 absorbed ledger cost. With no other use, **MAKE** (saves ₹40,000); once the bay earns ₹60,000 rent, **BUY** (saves ₹20,000).
- **Method 2 — Second way to check (Per-unit ₹):**
  - Avoidable fixed OH/unit: `30000 ÷ 1000 =` **30**. Opportunity cost/unit: `60000 ÷ 1000 =` **60**.
  - **(A):** Make `350 + 30 =` **₹380** vs Buy **₹420** → Make saves `40 × 1000 =` **₹40,000**. ✓
  - **(B):** Make `380 + 60 =` **₹440** vs Buy **₹420** → Buy saves `20 × 1000 =` **₹20,000**. ✓

### Sum 2: Special Order — Idle Capacity vs. Full Capacity (Standard Farm Pumps)

- **Shailaja's sentence:** *"Take the special order only if its extra sales cover its extra bills—and if our line is full, also cover the regular profit we push out."*
- **Question:** Varada sells standard farm pumps at **₹1,000/unit** (Variable Cost ₹600, Allocated Fixed OH ₹250; full absorbed cost ₹850). A regional dealer offers a one-time special order for **200 pumps at ₹700/unit**, requiring **₹10,000** of special packing/inspection fixed cost.
  - **(A)** At **idle capacity**, accept or reject?
  - **(B)** At **full capacity**, if accepting displaces **100 regular sales**, accept or reject?
- *(Pause before looking at keys.)*
- **Method 1 — Basic calculator key presses (Total incremental ₹):**
  - Incremental revenue: `200 × 700 =` → **1,40,000**
  - Incremental variable cost: `200 × 600 =` → **1,20,000**
  - **(A) Idle capacity:** `140000 − 120000 − 10000 =` → **+₹10,000 (ACCEPT)**
  - Regular contribution per unit: `1000 − 600 =` → **400**
  - Lost contribution (100 units): `100 × 400 =` → **40,000**
  - **(B) Full capacity:** `10000 − 40000 =` → **−₹30,000 (REJECT)**
- **Decision meaning:** Under idle capacity, **ACCEPT** even though ₹700 is below the ₹850 absorbed cost; under full capacity, **REJECT** because displaced regular sales erase the gain and leave a ₹30,000 loss.
- **Method 2 — Second way to check (Minimum special price/unit):**
  - **(A) Idle:** `600 + (10000 ÷ 200) =` `600 + 50 =` **₹650/unit**. Offered ₹700 > ₹650 → gain `(700 − 650) × 200 =` **+₹10,000**. ✓
  - **(B) Full:** `650 + (40000 ÷ 200) =` `650 + 200 =` **₹850/unit**. Offered ₹700 < ₹850 → loss `(850 − 700) × 200 =` **₹30,000**. ✓

### Sum 3: Limiting Factor Ranking (CNC Lathe Hours)

- **Shailaja's sentence:** *"Divide each pump's contribution by the lathe hours it eats—fill the lathe with the highest earner per hour first."*
- **Question:** Next month, Varada's CNC lathe has **1,000 scarce machine hours**. Two pumps compete for it:
  - **Model A (Standard Farm Pump):** Selling Price ₹1,000, Variable Cost ₹600, Lathe Hours **4 hrs/unit**, Max Demand **200 units**.
  - **Model B (Heavy Orchard Pump):** Selling Price ₹1,500, Variable Cost ₹900, Lathe Hours **10 hrs/unit**, Max Demand **100 units**. Find the optimal production mix and total contribution.
- *(Pause before looking at keys.)*
- **Method 1 — Basic calculator key presses (Contribution per lathe hour):**
  - Model A contribution/unit: `1000 − 600 =` **400**; per hour: `400 ÷ 4 =` **₹100/hr** (**Rank 1**)
  - Model B contribution/unit: `1500 − 900 =` **600**; per hour: `600 ÷ 10 =` **₹60/hr** (**Rank 2**)
  - Allocate Rank 1 (Model A): `200 × 4 =` **800 hrs** used; remaining `1000 − 800 =` **200 hrs**
  - Allocate Rank 2 (Model B): `200 ÷ 10 =` **20 units**
  - Total contribution: `(200 × 400) + (20 × 600) =` `80000 + 12000 =` **₹92,000**
- **Decision meaning:** Even though Model B earns ₹600/unit (> ₹400/unit), Model A earns **₹100/hr** (> ₹60/hr) and must be produced first up to its demand ceiling.
- **Method 2 — Second way to check (Hours × rate/hr & wrong-mix comparison):**
  - Optimal: `(800 × 100) + (200 × 60) =` `80000 + 12000 =` **₹92,000**. ✓
  - Wrong mix (100 units of B first = 1,000 hrs): `100 × 600 =` **₹60,000** → **₹32,000 worse** than optimal. ✓

---

## 7. Case & 5 Extra Questions

### 5-Mark Case Study (Different Company, Town & People)

**Godavari Agro Gears Pvt. Ltd., Nashik** (MD: **Rajeshwar**; Finance Controller: **Sunita**; Plant Head: **Vikram**) is reviewing three pending decisions before seeking a working-capital enhancement from its bank:

1. **Old CNC Grinder:** Purchased 4 years ago for **₹40 lakh** (current book value **₹18 lakh**). It can be sold today in the used-machine market for **₹25 lakh**, or diverted to a new gearbox line.
2. **Prior Prototype Spend:** Last year, the firm spent **₹6 lakh** on market-feasibility research for the new gearbox line. Launching it now requires **₹30 lakh** of additional tooling and trial runs.
3. **Component Outsourcing & Idle Bay:** An external vendor quotes **₹520/unit** for 2,000 gear housings/year. In-house cost per unit is Direct Material ₹280, Direct Labour ₹120, Variable OH ₹60, Avoidable line-supervisor cost ₹40,000/year, and Unavoidable allocated factory rent ₹1,40,000/year (full absorbed cost ₹550/unit). If outsourced, the freed bay has no alternative rental or production use.

**Sub-questions & Answers:**

1. *(1 mark)* **What is the opportunity cost of diverting the old CNC grinder to the new gearbox line, and how should the ₹40 lakh purchase price and ₹18 lakh book value be treated?**
   - **Answer:** Opportunity cost = **₹25 lakh** (current realizable resale value foregone). Both the ₹40 lakh historical purchase price and ₹18 lakh book value are **sunk costs** and must be ignored.
2. *(1 mark)* **In evaluating the launch of the new gearbox line, which expenditure(s) from point 2 are relevant?**
   - **Answer:** Only the **future incremental ₹30 lakh** launch outlay is relevant. The prior ₹6 lakh feasibility spend is a **sunk cost** and strictly irrelevant.
3. *(1 mark)* **Compute the total relevant internal cost of making 2,000 gear housings/year.**
   - **Answer:** Variable cost/unit = `280 + 120 + 60 = ₹460` → `2,000 × 460 = ₹9,20,000` + Avoidable supervisor `₹40,000` = **₹9,60,000** (or **₹480/unit**). The ₹1,40,000 unavoidable allocated rent is ignored.
4. *(1 mark)* **Should Rajeshwar accept the ₹520/unit outsourcing quote or continue making in-house? Quantify the annual Rupee impact.**
   - **Answer:** Supplier bill = `2,000 × 520 = ₹10,40,000`. **Continue MAKING in-house**; making saves `10,40,000 − 9,60,000 =` **₹80,000/year** (₹40/unit).
5. *(1 mark)* **Sunita flags that at full capacity, the firm would instead have to forfeit ₹1,10,000/year of contribution from another product if it keeps making the gear housings. Does the decision change?**
   - **Answer:** Yes—adding the ₹1,10,000 opportunity cost pushes the relevant make cost to `9,60,000 + 1,10,000 = ₹10,70,000` vs. buy `₹10,40,000`. **BUY (outsource)**, saving **₹30,000/year**.

### 5 Extra Past-Exam Style MCQs (Points Not Touched by the Case)

1. *(Sell-or-Process-Further & Joint Costs — `B6.2f7`)* A chemical processor incurs **₹12 lakh** in joint costs before split-off to produce Product X. At split-off, Product X can be sold for **₹15 lakh**. If processed further at an additional cost of **₹4 lakh**, it can be sold for **₹21 lakh**. What should management do, and how are the ₹12 lakh joint costs treated?

   - (a) Sell at split-off; joint costs reduce incremental gain to −₹10 lakh
   - (b) Process further; incremental gain is **₹2 lakh** and joint costs are **sunk/irrelevant**
   - (c) Process further; total profit increases by ₹14 lakh
   - (d) Indifferent; both options leave ₹12 lakh unrecovered
   - **Answer:** **(b)** *(Incremental revenue = 21 − 15 = ₹6 lakh; incremental cost = ₹4 lakh; net gain = +₹2 lakh. Pre-split-off joint costs are sunk.)*



2. *(Keep-or-Eliminate / Shut-Down Below BEP — `B6.2f9`)* A division operates **below its accounting break-even point**, reporting sales of ₹10 lakh, variable costs of ₹6 lakh, avoidable division fixed costs of ₹2.5 lakh, and unavoidable allocated corporate overheads of ₹3 lakh (showing a book loss of ₹1.5 lakh). What is the short-run profit impact if the division is shut down immediately?

   - (a) Profit increases by ₹1.5 lakh
   - (b) Profit decreases by **₹1.5 lakh**
   - (c) Profit remains unchanged
   - (d) Profit increases by ₹3.0 lakh
   - **Answer:** **(b)** *(Contribution = 10 − 6 = ₹4 lakh vs. avoidable FC = ₹2.5 lakh → division contributes ₹1.5 lakh toward unavoidable corporate OH. Closing it drops total firm profit by ₹1.5 lakh.)*



3. *(3-Statement Concept Trap — `B6.2f1`, `B6.2f4`, `B6.2f5`)* Consider the following statements regarding relevant costing for short-term decisions:

   1. Sunk costs are always irrelevant because they cannot be altered by current choices.
   2. Opportunity costs are always relevant even when they involve no cash outlay.
   3. Allocated common fixed overheads that continue regardless of the decision are relevant because every product must absorb its fair share. Which of the statements given above is/are correct?
   - (a) 1 only
   - (b) 1 and 2 only
   - (c) 2 and 3 only
   - (d) 1, 2 and 3
   - **Answer:** **(b)** *(Statement 3 is false: continuing allocated common fixed overheads are unavoidable and irrelevant in short-term decisions.)*



2. *(Special Order Qualitative Risk — `B6.2f8`)* A pump maker has idle capacity and receives a special order priced above incremental variable cost plus order-specific fixed cost, yet below regular selling price. Besides incremental profitability, which qualitative risk should management evaluate before accepting?

   - (a) Historical depreciation on the factory building
   - (b) Prior-year R&D spent designing the standard pump
   - (c) Risk of angering existing full-price customers who discover the lower price
   - (d) Book value of the idle machine on the balance sheet
   - **Answer:** **(c)** *(Full-price customer resentment/price erosion is the primary qualitative risk in special-order pricing.)*



3. *(Limiting Factor Ranking — `B6.2f10`)* When raw material supply (kg) is strictly capped in the short run, a multi-product firm should rank its products in order of priority based on:

   - (a) Highest selling price per unit
   - (b) Highest contribution per product unit
   - (c) Highest **contribution per kg of raw material** used
   - (d) Lowest allocated fixed overhead per unit
   - **Answer:** **(c)** *(With a scarce resource/limiting factor, maximise contribution per unit of the limiting factor.)*

---

## 8. Homework (Bridge to B20)

Varada Tools sells two lines from the same Haveri plant: **high-volume standard farm pumps** and **low-volume custom orchard pumps**. Using one plant-wide overhead rate based on machine hours, the custom orchard pumps look hugely profitable while the standard farm pumps look squeezed. **Tejas**, ask yourself two questions before next class:

1. Could a single overhead rate be hiding the extra setup, inspection, and scheduling work eaten by low-volume custom orders—distorting the true cost per pump?
2. Beyond rupee margins, what non-financial or ethical factors must **Shailaja** weigh before dropping or repricing either line?

*(Sets up **B20**: Activity-Based Costing, Cost Efficiency & Beyond-the-Numbers Costing.)*

---

## Machine-Checked CSV Table

```
lesson,step,fids,qids
B19,1,B6.2f1 B6.2f3 B6.2f4 B6.2f5,B6.2-1 B6.2-2 B6.2-3 B6.2-5 B6.2-6 B6.2-7 B6.2-9 B6.2-10 B6.2-14 B6.2-21 B6.2-24
B19,2,B6.2f12,B6.2-8 B6.2-11 B6.2-12 B6.2-13 B6.2-16 B6.2-20 B6.2-23
B19,3,B6.2f2 B6.2f6,
B19,4,B6.2f8,
B19,5,B6.2f7,
B19,6,B6.2f9,B6.2-4 B6.2-15 B6.2-17 B6.2-18 B6.2-19 B6.2-22
B19,7,B6.2f10,
SAME,1,B6.2f11,
```

- **`SAME` note:** `B6.2f11` (*"Exclude sunk costs; include incremental and opportunity costs"*) only repeats `B6.2f1` and `B6.2f5` without adding a new rule, formula, or trap.
- **`MOVE` / `CHECK` note:** None — all 12 `fid`s belong to `B19` (`B6.2`), and all 24 `qid`s have valid proven answers consistent with the facts CSV. *(Minor source observation: `B6.2-4`, `B6.2-15`, `B6.2-17`, and `B6.2-18` reference `B6.1f10` from **B18** for the CVP Shut-Down Point denominator; `B6.2-3` and `B6.2-8` reference `B3.2f4`/`B3.2f5` from capital budgeting.)*

**Dependency & load note:**

1. B19 uses Contribution, Break-Even Point, and Shut-Down Point already taught in **B18** (`B6.1`) and sunk/opportunity cost rules from earlier Module B capital budgeting (`B3.2`); it does **not** need anything taught later in **B20**.
2. Load is **well-balanced but front-loaded**: Steps 1, 2, and 6 carry all 24 recalled questions (heavy conceptual & bank-scenario drilling), while Steps 3, 4, 5, and 7 are lighter (0 dedicated recalls) and stay concise via three quick Varada Tools sums.
