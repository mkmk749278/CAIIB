# Blind Listening Review — ABFM C11 ("Forty Crore, Then the Chairs")

## Part 1: The student

### 1. What I actually remember after listening once (and what is fuzzy)

**What stuck:**
- **Four special cases where standard valuation breaks:** (1) young startups, (2) loss-making firms, (3) banks, and (4) distressed firms going under.
- **Startups:** No history, losses, high failure rate, and illiquid unlisted shares. Value top-down from market size → market share → target margin → reinvestment needed to grow. Discount rate starts high and falls as the firm matures. Even a zero-debt startup can die by running out of cash (**runway** = cash ÷ monthly **burn rate**, e.g. ₹3 crore ÷ ₹25 lakh = 12 months). **VC method:** discount future exit value at a high target return (30–60%) to get **post-money** value; subtract new investment for **pre-money** value; investor's stake is always `investment ÷ post-money`. Damodaran's alternative puts failure probability explicitly in the open (`survival probability × going-concern value + failure probability × liquidation value`).
- **Loss-making firms:** Always diagnose the *cause* first:
  - *Cyclical* (steel, 1 bad year in 10) → normalize using average margin across the cycle.
  - *Debt-heavy* (good operations, crushed by interest) → value the whole firm (FCFF).
  - *Young* → let margins climb gradually; never grow a negative number (grow sales instead).
  - *Obsolete* (telephone directories) → restructure or close.
  - Past losses shelter future taxes (`tax = 0` until carry-forward losses are used up). For multiples: negative profit → use **EV/EBITDA**; negative EBITDA too → use **EV/Sales**; negative P/E is meaningless.
- **Banks:** Deposits are raw material (like Rohini's cashews), not financing debt—so **no WACC, no EV, no FCFF**. Value equity directly via dividends, **excess return model** (`book value + PV of returns earned above cost of equity`), or **Price-to-Book** (`(ROE - g) / (Ke - g)`). Banks can't pay out 100% as dividends because RBI requires capital to grow loans.
- **Distressed firms:** Just bumping the discount rate to 25% still assumes the firm lives forever. Better: two-world weighted value (`survival value × survival prob + distress sale × failure prob`), Monte Carlo, adjusting each year's cash flow, or APV (unlevered value minus bankruptcy cost). Default probability comes from ratings history, bond prices, or **Altman's score** (>2.99 safe, <1.81 danger, between = grey). Cumulative 2-year default when annual default is 10% is `19%` (`1 - 0.9²`), not `10%`. Use peer beta re-levered with current debt and **no tax shield** (no profit = no tax saved). When assets < debt (`60 < 80`), equity still has value like a **call option**. In IBC liquidation, **Section 53** puts ordinary shareholders dead last (even behind preference shares).

**What is fuzzy:**
- **"What about the rate?"** early in the startup section—I wasn't sure whether it meant growth rate or discount rate until the answer came.
- **"Cash for all"** and **"no weighted average"** sounded vague compared to the exam terms **FCFF** and **WACC**.
- **Altman's score** never mentioned the word **"Z-score"**, which is what CAIIB questions actually call it.
- In the **Bhatkal 5-mark case**, nine numbers across three completely different firms were read out all at once before Question 1, so by Question 3 (bank) and Question 4 (forge) I had forgotten the inputs and had to stop.

---

### 2. Does it feel like one connected class, or separate points stuck together?

This is one of the best-structured lessons in the series! Giving the 4-firm roadmap right at the start ("One that's too young. One in the red. A bank. And one that's going under.") makes every section feel planned, and Nazeer's umbrella story bookends the whole class cleanly (even setting up stock options at the end). Only one tiny bump:
- In the doctor's waiting room recap at the end:
  > `"Think of a doctor's waiting room, and four patients in it. The child, the one with a fever, the bank clerk, and the very old one."`
  Calling the fourth patient `"the very old one"` slightly blurs **distressed/failing** with a mature/old firm.

---

### 3. Where I would get lost or confused

1. **"What about the rate?" doesn't say "discount rate":**
   > `"What about the rate? The same one for ever?"`
   Right after talking about tenfold sales growth, `"the rate"` sounds like growth rate rather than the discount rate.

2. **Informal substitutes for WACC and FCFF without naming them:**
   > `"So one values the whole firm, with the cash for all."`
   > `"And that's why there's no weighted average, no enterprise value and no cash for all."`
   `"cash for all"` and `"weighted average"` are cute, but on a phone after office a student preparing for CAIIB needs to hear **FCFF** and **WACC** at least once so it connects to exam options.

3. **Literal translation `"you know the sentence"` and unlabelled inputs for bank P/B:**
   > `"The ratio it deserves, you know the sentence. Return less growth, divided by the cost less growth. Fifteen, twelve, and growth six. What price to book does it deserve?"`
   `"sentence"` makes no sense for a formula, and `"Fifteen, twelve, and growth six"` doesn't say which is ROE and which is cost of equity.

4. **Altman's "Z-score" is never named:**
   > `"Altman made the best-known one, out of five ratios."`
   The cutoffs (`2.99`, `1.81`) are given, but never the term **Z-score**.

5. **Quick Question 6 says "A call option" when earlier it only said "an option":**
   > `"That's how an option pays."`
   Earlier it only called equity `"an option"`, so hearing `"A call option"` as the exact answer to Quick Question 6 feels slightly unannounced.

6. **Nine numbers across three firms dumped together in the Bhatkal case (stop-and-rewind moment):**
   > `"First a boat app. A fund wants a fifth of it for three crore. The app has two crore in the bank, and loses ten lakh a month. Second, a small bank. Return on equity fourteen per cent, cost of equity eleven, growth five. And third, a forge in trouble. Fifty crore if it lives, twenty if it dies, and the chance of dying is thirty per cent."`
   On audio without a printout in front of me, I cannot hold three different companies' numbers across four questions—by Question 3 and Question 4 I have to rewind to hear the bank's and forge's numbers again.

---

### 4. Where it feels clumsy, robotic, choppy, or repetitive when heard aloud

1. `"Umbrellas by telephone, says Nazeer."` — `"by phone"` or `"on call"` sounds far more natural in India.
2. `"A motorway company also makes losses in the first years."` — `"motorway"` is British; Indian bankers say `"highway"` or `"toll-road"`.
3. `"The ratio it deserves, you know the sentence."` — Literal translation (`"sentence"` instead of `"formula"`).
4. `"Who earns nothing pays no tax."` — Awkward translated phrasing (`"A firm that earns nothing pays no tax"`).
5. `"The firm's things are worth sixty crore."` / `"If the things are worth a hundred next year, the owners get twenty."` — Calling corporate assets `"things"` sounds odd and vague in a valuation class.
6. `"No, a middling one."` — `"an average year"` or `"a normal year"` sounds much more natural.
7. `"Padmini turns towards him with her whole chair."` — Slightly clunky phrasing (`"turns her chair right toward him"`).

---

### 5. Questions and pauses: what helps vs. what breaks flow

- **Worth keeping:** Almost every single one! The illiquidity check, runway (`12 months`), pre-money/post-money (`30`, `25%`, and `20/16`), Damodaran's survival-weighted value (`27 crore`), steel normalization (`18 crore`), negative-growth trap (`-12`), tax carry-forward (`None`), bank deposits = cashews, excess return (`3 crore` → `25` → `125`), Altman grey zone (`2.4`), equity-as-option (`60 < 80`), IBC Section 53 (`dead last`), and all 6 umbrella quick questions are crisp and engaging.
- **Breaks flow:** Question 3 and Question 4 of the Bhatkal case break flow purely because the inputs were read out 30+ seconds earlier mixed with two other firms. Also, the 2-year survival trap (`81 out of 100` in 7 seconds) and VC 2-year discounting (`90 / 1.5 / 1.5 = 40` in 12 seconds) are slightly rushed.

---

### 6. How the teacher could say it better

*(Concrete Indian English line edits are provided cleanly in Part 2 below.)*

---

### 7. Scores out of 10 & would I pay for this course?

- **Clarity:** **7 / 10** — Genuinely vivid explanations (deposits = cashews, runway, never grow a loss, two worlds for distress, equity as an option). Capped at 7 mainly because of the 3-firm number overload in the Bhatkal case (forced a rewind) and small gaps like `"the rate"`, `"the sentence"`, and not naming Altman's Z-score.
- **Flow between topics:** **8.5 / 10** — Best roadmap and narrative cohesion so far; Nazeer's umbrella startup and Malnad's stock-option twist at the end tie the whole class together smoothly.
- **Exam preparation:** **9 / 10** — Covers almost every tricky CAIIB ABFM special-situation question (runway/burn rate, pre- vs post-money, loss normalization & tax carry-forward, EV/EBITDA vs EV/Sales negative-EBITDA rule, why banks can't use WACC/EV/FCFF, excess return model, RBI capital retention, Altman 2.99/1.81, cumulative default trap, unlevered beta without tax shield, equity as call option, IBC Section 53 waterfall).
- **Likelihood to keep watching:** **8.5 / 10** — Smart, funny, and directly useful for the exam.

**Would I pay for a course of lessons like this?**
Yes—hands down. Fix the Bhatkal case so each firm's numbers are repeated right before its question, name `"discount rate"`, `"Altman Z-score"`, and `"call option"`, and replace `"the sentence"` / `"motorway"` / `"things"` with natural Indian English, and this is an easy 9/10 lesson I'd recommend to colleagues.

---

## Part 2: The fixes

1.
OLD: "Umbrellas by telephone, says Nazeer."
NEW: "Umbrellas on a phone call, says Nazeer."
Why: Sounds natural in Indian English instead of dated `"by telephone"`.

2.
OLD: "A motorway company also makes losses in the first years."
NEW: "A highway toll company also makes losses in its first few years."
Why: Replaces British `"motorway"` with familiar Indian banking terminology.

3.
OLD: "What about the rate? The same one for ever?"
NEW: "What about the discount rate? Does it stay the same forever?"
Why: Clarifies that `"the rate"` means the discount rate, not the growth rate.

4.
OLD: "No, a middling one."
NEW: "No, a normal, average year."
Why: Replaces awkward `"middling one"` with clear Indian classroom English.

5.
OLD: "So one values the whole firm, with the cash for all."
NEW: "So you value the whole firm using free cash flow to the firm—the cash available to everyone."
Why: Connects the plain-English phrase to the exam term (FCFF) and removes stiff `"one"`.

6.
OLD: "And that's why there's no weighted average, no enterprise value and no cash for all."
NEW: "And that's why for a bank there's no WACC, no enterprise value, and no free cash flow to the firm."
Why: Uses the exact exam terms so candidates recognize them immediately in MCQs.

7.
OLD: "The ratio it deserves, you know the sentence. Return less growth, divided by the cost less growth. Fifteen, twelve, and growth six. What price to book does it deserve?"
NEW: "You already know the formula for justified price to book: ROE minus growth, divided by cost of equity minus growth. Take ROE fifteen per cent, cost of equity twelve, and growth six. What price to book does it deserve?"
Why: Replaces literal translation `"sentence"` with `"formula"` and labels `15%` and `12%` clearly.

8.
OLD: "Altman made the best-known one, out of five ratios."
NEW: "Altman made the best-known one—the Z-score—out of five ratios."
Why: Names the exact exam term (`Z-score`) that CAIIB questions test.

9.
OLD: "Who earns nothing pays no tax."
NEW: "A firm that earns nothing pays no tax."
Why: Replaces awkward translated phrasing with natural English.

10.
OLD: "The firm's things are worth sixty crore."
NEW: "The firm's assets are worth sixty crore."
Why: Replaces vague `"things"` with the standard balance-sheet term `"assets"`.

11.
OLD: "If the things are worth a hundred next year, the owners get twenty."
NEW: "If the assets are worth a hundred next year, the owners get twenty."
Why: Consistent, clear terminology (`"assets"` instead of `"things"`).

12.
OLD: "That's how an option pays."
NEW: "That's exactly how a call option pays off."
Why: Introduces `"call option"` here so Quick Question 6 matches what was taught.

13.
OLD: "Question three. The price to book that the bank deserves?"
NEW: "Question three. For the small bank—ROE fourteen, cost of equity eleven, growth five—what price to book does it deserve?"
Why: Restates the bank's three numbers right before the question so a phone listener doesn't have to rewind.

14.
OLD: "Question four. The forge's value?"
NEW: "Question four. For the forge—fifty crore if it lives, twenty if it dies, thirty per cent chance of dying—what's its value?"
Why: Restates the forge's three numbers right before the question so the student can compute it without rewinding.

15.
OLD: "The child, the one with a fever, the bank clerk, and the very old one."
NEW: "The child, the one with a fever, the bank clerk, and the one in critical care."
Why: Matches the fourth category (distressed/failing) accurately instead of blurring it with an old/mature firm.

---

## Part 3: The pauses

1. **Pause 6 — `(pause 12 seconds)`** (`"In two years one could sell the firm for ninety crore. The gentleman wants fifty per cent a year. What's it worth today? (pause 12 seconds) Sixty, and then forty. Forty crore."`)
   - **Fault:** Too short. Realizing you divide `90` by `1.5` twice (`90 ÷ 1.5 = 60`, `60 ÷ 1.5 = 40`) mentally on a phone takes closer to 15–16 seconds on a first listen.

2. **Pause 28 — `(pause 7 seconds)`** (`"Ten per cent of such firms fail each year. How many are still alive after two years? (pause 7 seconds) Eighty-one of a hundred."`)
   - **Fault:** Too short. Catching the compounding trap (`90% × 90% = 81%`, not `100 - 20 = 80`) in your head needs ~10 seconds.

3. **Pause 35 — `(pause 10 seconds)`** (`"Question three. The price to book that the bank deserves? (pause 10 seconds) One and a half."`)
   - **Fault:** Too short. Because the bank's numbers (`14`, `11`, `5`) were spoken two questions earlier alongside two other firms, 10 seconds isn't enough to recall them and compute `(14 - 5) / (11 - 5)`.

4. **Pause 36 — `(pause 12 seconds)`** (`"Question four. The forge's value? (pause 12 seconds) Thirty-five and six. Forty-one crore."`)
   - **Fault:** Too short. Because the forge's numbers (`50`, `20`, `30%`) were spoken three questions earlier, 12 seconds isn't enough to recall them and compute `0.7 × 50 + 0.3 × 20`.
