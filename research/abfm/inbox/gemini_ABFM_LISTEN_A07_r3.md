# Blind Listening Review — ABFM A07 ("The Bridge under Water")

## Part 1: The Student

### 1. What I actually remember (and what is fuzzy)

**What stuck after one listen:**

- **Contingency planning vs Scenario planning vs Contingency approach:**
  - **Contingency planning** is a "sheet in a drawer" (Plan B) with four parts: a sharp **trigger** (e.g., bridge closed for 2 days), immediate action, who has authority to activate it, and an annual drill/test. Worth doing only when the cost is justified.
  - **Scenario planning** paints 3–4 full pictures of the future (good, bad, strange) when many variables shift together; it forces teams to question assumptions.
  - **Contingency approach** is a management philosophy ("it depends on the situation—no one best way"), not a Plan B sheet.
- **Forecasting:**
  - **Horizons:** In Indian banking books (default if unspecified), short = up to 1 year, medium = 1–3 years, long = 3–5+ years. Operations books use shorter spans (short <3 months, medium up to 2 years, long >2 years).
  - **Qualitative methods (no past data):** Jury of executive opinion (risk: senior boss dominates), **Delphi technique** (anonymous written rounds so no loud voice pushes the room), sales force/field officers, buyer intentions, surveys/samples.
  - **Quantitative / Time series (extrapolation):** Four components multiplied together—**Trend** (long-term direction), **Seasonality** (repeating yearly jumps like Deepavali/June umbrellas), **Cycle** (multi-year economic swings), and **Randomness** (one-off shocks like software downtime).
  - **Smoothing methods:** Simple moving average (May 105, June 120, July 135 → 120), Weighted moving average (weights sum to 1; 0.2/0.3/0.5 → 124.5), and Exponential smoothing (only 2 numbers—actual last month and old forecast—blended using **alpha**, e.g., \$0.4 \times 135 + 0.6 \times 115 = 123\$; higher alpha reacts faster).
  - **Error measures:** MAE (average absolute error), RMSE (squares errors before averaging and rooting, so big mistakes hurt more), and MAPE (percentage error—fails if actual sales are zero in any month).
- **Decision making:**
  - Belongs to the **Planning** function. **Programmed** (routine, rule-based, like salary overdraft) vs **Non-programmed** (new, incomplete facts, like buying a bank van).
  - **Three principles:** Definition (name the real problem), Evidence (facts, not gut feeling), and Identity (the same fact looks different through different eyes—flood hurts Vaishali, helps the farmer).
  - **Six steps:** Notice need/problem → collect options → compare → choose → implement/use → look back/evaluate.
  - **Under risk (EMV):** Weight each payoff by probability and subtract upfront cost (van: \$60 \times 0.6 + 15 \times 0.4 - 20 = ₹22\text{ lakh}\$ vs counter ₹16 lakh; trap: don't forget to subtract the ₹20 lakh cost).
  - **Under uncertainty (no probabilities):** **Maximax** (best of best), **Maximin** (Wald—best of worst), **Minimax regret** (Savage—smallest maximum missed opportunity), **Hurwicz** (mix of optimistic/pessimistic), and **Laplace** (all outcomes equally likely).
  - **Human & group traps:** **Bounded rationality** (Herbert Simon) leads to **satisficing** (taking the first good-enough option). **Escalation of commitment** (throwing ₹20 lakh more into a failed ₹50 lakh app). Group decisions give more ideas and buy-in, but cost **more time and money**. **Groupthink** (staying quiet to keep peace) is fought with a **devil's advocate** (1 person argues against) or **dialectical inquiry** (2 opposing teams).

**What is fuzzy:**

- **Weighted moving average arithmetic on the fly:** I remember the concept (weights sum to 1, recent months get higher weight), though doing \$105 \times 0.2 + 120 \times 0.3 + 135 \times 0.5\$ purely in my head on a phone took effort.
- **Minimax regret numbers:** I remember the logic ("regret = what you missed compared to the best choice in that outcome") and that it's by Savage, though tracking the exact `-5 to +10 = 15` vs `20 to 40 = 20` by ear alone requires full concentration.

---

### 2. Connected class or separate points stuck together? (Topic jumps)

It feels like **one seamlessly connected class**! The flooded Kundgol bridge drives the entire hour: emergency Plan B (contingency planning) → forecasting next quarter's loans after the flood → deciding between a mobile bank van and a rented counter → the Kumta 5-mark caselet → ordering the blue van and discovering the next lesson's problem ("who does what"). There are **no jarring topic jumps** anywhere.

---

### 3. Where I would get lost or confused

Honestly, nowhere would I stop or rewind—everything is explained with crisp, everyday Indian banking examples. Just two very small friction spots on audio-only listening:

1. **Mental arithmetic load in the weighted moving average pause:**

   > "May zero point two, June zero point three, July zero point five. Together they must be one. One hundred and five, one hundred and twenty, one hundred and thirty-five. Take each one times its weight, and add. (pause 20 seconds)" Even with 20 seconds, holding six numbers in memory and computing three decimal products plus their sum without pen and paper after office is tough on a phone.

2. **Passing callback to an earlier lesson:**

   > "You remember Ketan's three old bosses. The third one always said, it depends." If I'm listening to this lesson standalone (or forgot Ketan's bosses from an earlier class), this brief callback feels slightly insiders-only—though the next sentence explains the contingency approach clearly anyway.

---

### 4. Where it feels clumsy, robotic, choppy, or repetitive when heard aloud

Very clean overall—almost zero clumsy lines. Only two tiny phrasing bumps sounded slightly translated when heard aloud:

> - "And his friend says, every branch must be led in another way." ("in a different way" sounds more natural in Indian English than "in another way".)
> - "The villages behind the bridge need a bank, also when it rains." ("even when it rains" sounds more natural than "also when it rains".)

---

### 5. Questions and pauses: do they help or break the flow?

Every single question and pause **helps** and keeps a massive syllabus (contingency planning + forecasting + decision theory + groupthink) feeling light and interactive.

- **Worth keeping:** All of them—especially the Kumta 5-mark caselet, the EMV van calculation (with the ₹42 lakh trap callout), the Delphi vs meeting check, the satisficing vs escalation of commitment pair, and both "Look away from the screen" recalls.
- **None should be cut.**

---

### 6. How the teacher could say the rough spots better (simple Indian English)

1. **Another way:** "And his friend says, every branch must be led in a different way."
2. **Also when it rains:** "The villages across the bridge need a bank, even when it rains."

---

### 7. Scores out of 10 & Would I pay?

- **Clarity:** **9 / 10** *(complex quantitative topics like exponential smoothing, RMSE/MAPE, EMV, and minimax regret are made effortlessly clear without a single textbook wall).*
- **Flow between topics:** **9 / 10** *(the flooded bridge → forecasting → blue bank van arc holds three huge chapters together like a single story).*
- **How well it prepares me for exam questions:** **9 / 10** *(hits every CAIIB distinction and trap: Indian vs operations horizons, contingency planning vs approach, MAPE divide-by-zero catch, EMV upfront cost trap, Wald vs Savage, group decision time/cost trap).*
- **How likely I am to keep watching:** **9 / 10** *(zero boredom, sharp humour like "snow in Hubballi", and a great cliffhanger into organising).*

**Would I pay for a course of lessons like this?** **Yes, without a second thought—I would share this class with a friend.** Turning forecasting formulas and decision-theory matrices into something I can actually follow on my phone after branch hours is exactly what a CAIIB course should do.

---

## Part 2: The Fixes

1. OLD: "And his friend says, every branch must be led in another way." NEW: "And his friend says, every branch must be led in a different way." Why: "in a different way" sounds more natural in spoken Indian English than "in another way".

2. OLD: "The villages behind the bridge need a bank, also when it rains." NEW: "The villages behind the bridge need a bank, even when it rains." Why: Replaces slightly translated "also when it rains" with natural spoken phrasing.

---

## Part 3: The Pauses

Only one minor pause fault:

1. **`May zero point two, June zero point three, July zero point five. Together they must be one. One hundred and five, one hundred and twenty, one hundred and thirty-five. Take each one times its weight, and add. (pause 20 seconds)`**
   - **Fault: Heavy mental calculation for audio-only listening.** Even at 20 seconds, recalling all six figures and multiplying three decimals (\$105 \times 0.2 + 120 \times 0.3 + 135 \times 0.5\$) without pen and paper on a phone is tight. All other pauses in the lesson are well-timed and properly taught beforehand.
