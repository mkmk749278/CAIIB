# Blind Listening Review — ABFM A07 ("The Monsoon That Nobody Planned For")

## Part 1: The Student

### 1. What I actually remember (without looking back) — and what is fuzzy

- **What stuck well:**

  - **Contingency planning:** Preparing a Plan B in advance for when things go wrong (it doesn't prevent the flood; you just open the drawer instead of panicking). Four things on the sheet: a sharp **trigger** (e.g., bridge closed 2 days), immediate **action** (cash via Shiggaon, panchayat hall 2 hrs/day), **who has authority** to activate it, and **testing it once a year** like a fire drill. Weigh cost vs risk (bridge yes, snow in Hubballi no).
  - **Scenario planning:** When multiple things can change together, paint 3–4 pictures of the future (good, bad, strange) so the room is allowed to doubt a single forecast. Used by airlines, telecom, computer makers.
  - **Contingency planning vs Contingency approach:** Planning = a backup sheet in a drawer. Approach = a management philosophy ("it depends on the situation — no one best way").
  - **Forecasting horizons:** Indian banking books: **short = up to 1 year**, medium = 1–3 years, long = 3–5+ years (default if exam doesn't specify). Operations books: short = under 3 months, medium = up to 2 years, long = beyond 2 years.
  - **Qualitative forecasting (no past data):** **Jury of executive opinion** (bosses around a table — risk: biggest boss dominates), **Delphi technique** (anonymous written rounds shared back so experts can revise without peer pressure), asking sales/field staff (can be overly optimistic), asking buyers directly or via a sample.
  - **Quantitative forecasting (time series / extrapolation):** Four components multiplied together — **trend**, **seasonality**, **cycle**, and **randomness**. Three smoothing methods:
    - **Moving average** (equal weight to recent months: 105, 120, 135 → 120).
    - **Weighted moving average** (weights sum to 1; recent month gets higher weight → 124.5).
    - **Exponential smoothing** (uses only last actual and last forecast, blended with **alpha**: higher alpha = faster reaction to newest month; `0.4 × 135 + 0.6 × 115 = 123`).
  - **Forecast error measures:** **MAE** (average error ignoring plus/minus), **RMSE** (squares errors so big mistakes hurt more, then takes root), **MAPE** (percentage of actual — fails if actual is 0).
  - **Decision-making basics:** Belongs to the **planning** function. **Programmed** (routine, rule exists, like salary overdraft) vs **non-programmed** (new, no rule, missing facts, like buying a mobile bank van). Three principles: **definition** (identify real problem), **evidence** (facts over gut feeling), **identity** (same fact looks different to different people/times). **Six steps** ending with looking back/reviewing.
  - **EMV & Uncertainty rules:** **EMV** = probability-weighted payoffs minus initial cost (van = `36 + 6 - 20 = 22 lakh` vs counter = `16 lakh`). Without probabilities: **Maximax** (best of best), **Maximin / Wald** (best of worst), **Minimax regret / Savage** (smallest missed gain), **Hurwicz** (mix of optimist and pessimist), **Laplace** (all cases equally likely).
  - **Behavioural & Group decisions:** **Bounded rationality** (Herbert Simon) → **satisficing** (choosing the first "good enough" option). **Escalation of commitment** (throwing good money after sunk money — ₹50 lakh Panaji app). Group decisions give more ideas and buy-in, but cost **more time and money** (exam trap!). **Groupthink** remedies: **devil's advocate** (one critic) and **dialectical inquiry** (two opposing teams).


- **What is fuzzy:**

  - **Minimax regret (Savage) math by ear:** Working out `-5` vs `10` = regret of `15` and `20` vs `40` = regret of `20` while listening on a phone, right in the middle of five unfamiliar names (Maximax, Maximin/Wald, Minimax regret/Savage, Hurwicz, Laplace), went by too fast — I had to stop and mentally replay the numbers.
  - **RMSE formula:** The voice said *"If you first square them, and take the root at the end"* without mentioning taking the **average (mean)** of the squared errors, so the "M" in RMSE felt slightly fuzzy.
  - **Sales force / buyer survey exam names:** Jury of executive opinion and Delphi got their exact textbook names, while asking field officers and buyers stayed descriptive without naming *sales force composite* or *market/consumer survey*.

---

### 2. Connected class or separate points? Every jump that made me think "wait, why are we talking about this now?"

This is **a remarkably well-connected class** — the Kundgol flood leads naturally into contingency planning, forecasting branch demand, deciding between a mobile van and a counter, group decision-making, and a cliffhanger on organising. Only **two small jumps** stood out:

1. **Slightly abrupt jump from contingency approach into forecasting:**

   > *"Vaishali is dry again, and now Ranjani needs a figure. How many home loans will the region give in the next quarter?"*
   >
   - *"Vaishali is dry again"* felt a bit random (we only heard her shouting on the phone from Kundgol, not getting soaked), and suddenly we are forecasting quarterly home loans.
2. **Abrupt jump into Kumta case study:**

   > *"Now for five marks to the coast, to Kumta. Kalpana looks after the money market at the Aghanashini Commercial Bank."*
   >
   - Jumps straight to a new town, bank, and cast without a half-sentence signpost saying it's a 5-mark exam case study.

---

### 3. Where would I get lost or confused?

1. **Information overload in the 5 uncertainty rules (I would stop/rewind here):**

   > *"With the van, if few come, he has minus five and could have had ten. From minus five up to ten the gap is fifteen, so he is sorry for fifteen. With the counter, if many come, he has twenty and could have had forty. He is sorry for twenty. He wants the smallest sorrow, and that is the van. This is minimax regret, by Savage. Two more by name. Hurwicz stands between the cheerful one and the careful one, and mixes them. And Laplace says, if I know nothing, then every case is equally likely."*
   >
   - Five decision criteria + three author names + negative-number regret calculations packed into one continuous run with no pause to breathe. Hearing *"minus five up to ten"* and *"sorry for fifteen"* on a phone forced me to mentally rewind.
2. **Missing "average" in the RMSE explanation:**

   > *"If you first square them, and take the root at the end, the big mistakes hurt more. That is the root mean square error."*
   >
   - Skips taking the **average (mean)** of the squared errors before taking the square root.
3. **Unexplained reference to an earlier episode ("Ketan's three old bosses"):**

   > *"You remember Ketan's three old bosses. The third one always said, it depends."*
   >
   - Minor, because the next sentence explains *"it depends"*, but as a fresh listener trying out this lesson first, *"You remember Ketan's three old bosses"* briefly made me wonder if I missed a key concept.

---

### 4. Where does it feel clumsy, robotic, choppy or repetitive when heard aloud?

Mostly smooth and conversational, with a few literal-translation phrases that stick out aloud:

> - *"The books on operations count much tighter."* — Sounds odd; *"use shorter time windows"* is natural.
> - *"A little more than before, because July is louder now."* — Calling a month's figure *"louder"* sounds quirky/translated; *"carries more weight"* matches the topic.
> - *"If you take the average of the mistakes, without plus and minus, that is the mean absolute error."* — *"ignoring plus and minus signs"* is clearer than *"without plus and minus"*.
> - *"Then what speaks for it and against it. And how soon can we have it? They are all right, so if the paper lists them, it is all of the above."* — *"what speaks for it and against it"* is stiff (*"pros and cons"*), and *"They are all right"* momentarily sounds like *"they are okay"* instead of *"all of these are valid criteria"*.
> - *"He wants the smallest sorrow, and that is the van."* — *"smallest regret"* is both more natural and directly reinforces the exam term *minimax regret*.
> - *"There are two medicines."* — Calling devil's advocate and dialectical inquiry *"medicines"* sounds translated (*"remedies"* or *"ways to beat it"*).
> - *"Notice it, and collect the ways."* — *"collect the options"* is much clearer than *"collect the ways"*.

---

### 5. Do the questions and pauses help, or break the flow? Which to keep and which to drop?

**They help tremendously.** The calculations (3-month moving average, weighted moving average with a generous 20-second pause, EMV) and the Kumta 5-mark case study make the concepts stick on the first listen.

- **Keep all of them** — none feel wasted or intrusive.
- **Minor tweaks:** Give 2–3 extra seconds on the EMV calculation (14s → 16–17s, since it has two multiplications, an addition, and a subtraction) and on Rapid-fire Q4 (4s → 5s).

---

### 6. How the teacher could say it better (for places in 2 to 4)

- **Forecasting bridge:** *"Once the Kundgol flood settles, Ranjani turns to next quarter's numbers. How many home loans will the region give in the next three months?"*
- **Operations horizon:** *"Operations management books use much shorter periods: short is under three months, medium is up to two years, and long is beyond that."*
- **Weighted moving average:** *"One hundred and twenty-four and a half lakh — a little higher than before, because July carries more weight now."*
- **MAE & RMSE:** *"If you average the errors while ignoring plus and minus signs, that is the mean absolute error. If you square the errors, average them, and take the square root at the end, big mistakes hurt much more — that is the root mean square error."*
- **Comparison criteria:** *"Then the pros and cons, and how soon we can launch it. All of these are valid criteria, so if the exam lists them, choose 'all of the above'."*
- **Minimax regret:** *"From minus five up to ten, he missed out on fifteen lakh, so his regret is fifteen... He wants the smallest possible regret, and that is the van. This is minimax regret, by Savage."*
- **Groupthink remedies:** *"There are two ways to beat groupthink."*
- **Kumta bridge:** *"Now let's try a five-mark exam case study from Kumta on the coast."*
- **Final recap:** *"Notice the problem, and collect the options. Compare them, and choose one. Act on it, and review it afterwards."*

---

### 7. Scores out of 10 & Would I pay for this course?

- **Clarity:** **7 / 10** *(capped at 7 strictly because the rapid-fire 5 uncertainty rules + negative-number regret math made me stop and rewind on audio, plus the missing "average" in RMSE; the rest of the lesson is an 8.5)*
- **Flow between topics:** **8 / 10** *(very cohesive branch story from flood to forecasting to van decision to groupthink)*
- **How well it prepares me for exam questions:** **8.5 / 10** *(hits every high-frequency ABFM trap — Indian vs operations horizons, Delphi vs jury, MAPE divide-by-zero, EMV minus initial cost, Wald/Savage/Hurwicz/Laplace, Simon's bounded rationality/satisficing, groupthink remedies, and a spot-on 5-mark case study)*
- **How likely I am to keep watching:** **8.5 / 10** *(genuinely enjoyable, well-paced calculations, and a smart cliffhanger)*

**Would I pay for a course of lessons like this?** **Yes, without hesitation.** If the rest of the course teaches dry quantitative and management topics this vividly — with real branch stories, worked mental-math drills, and exact exam traps — it is easily worth paying for. Tightening the minimax-regret pacing and smoothing a handful of translated phrases would make this a 9/10 class.

---

## Part 2: The Fixes

1. OLD: "Vaishali is dry again, and now Ranjani needs a figure." NEW: "Once the Kundgol flood settles, Ranjani needs a figure for the next quarter." WHY: Removes the slightly odd "Vaishali is dry again" line and bridges naturally into quarterly forecasting.

2. OLD: "The books on operations count much tighter." NEW: "The books on operations use much shorter periods." WHY: "Use much shorter periods" is immediately clear Indian English where "count much tighter" sounds translated.

3. OLD: "A little more than before, because July is louder now." NEW: "A little more than before, because July carries more weight now." WHY: "Carries more weight" sounds natural and reinforces "weighted moving average".

4. OLD: "If you take the average of the mistakes, without plus and minus, that is the mean absolute error." NEW: "If you take the average of the mistakes, ignoring plus and minus signs, that is the mean absolute error." WHY: "Ignoring plus and minus signs" is clearer on audio than "without plus and minus".

5. OLD: "If you first square them, and take the root at the end, the big mistakes hurt more. That is the root mean square error." NEW: "If you first square them, take their average, and then take the square root at the end, the big mistakes hurt more. That is the root mean square error." WHY: Includes the missing "average" step so the explanation matches the "mean" in RMSE.

6. OLD: "Then what speaks for it and against it. And how soon can we have it? They are all right, so if the paper lists them, it is all of the above." NEW: "Then the pros and cons, and how soon we can have it. All of these are valid, so if the paper lists them, it is all of the above." WHY: Replaces stiff "what speaks for it and against it" and ambiguous "They are all right" with natural, unambiguous English.

7. OLD: "From minus five up to ten the gap is fifteen, so he is sorry for fifteen. With the counter, if many come, he has twenty and could have had forty. He is sorry for twenty. He wants the smallest sorrow, and that is the van." NEW: "From minus five up to ten the gap is fifteen, so his regret is fifteen. With the counter, if many come, he has twenty and could have had forty, so his regret is twenty. He wants the smallest regret, and that is the van." WHY: Uses "regret" instead of "sorry/sorrow" so it sounds natural and locks in the exam term "minimax regret".

8. OLD: "There are two medicines." NEW: "There are two remedies." WHY: "Remedies" sounds natural in a management class where "medicines" sounds literally translated.

9. OLD: "Now for five marks to the coast, to Kumta." NEW: "Now let's try a five-mark case study from Kumta on the coast." WHY: Adds a clean signpost into the new bank and characters.

10. OLD: "Notice it, and collect the ways." NEW: "Notice the problem, and collect the options." WHY: "Collect the options" is much clearer than "collect the ways".

---

## Part 3: The Pauses

Only listing faults among the `(pause N seconds)` markers:

1. **`Sixty times zero point six, fifteen times zero point four, and you add them. Then you take away what you paid at the beginning. That is the expected monetary value, EMV. What does the van come to? (pause 14 seconds)`**
   - **Slightly too short:** Doing two decimal multiplications (`60 × 0.6 = 36`, `15 × 0.4 = 6`), adding them (`42`), and remembering to subtract the initial cost (`20`) purely by ear takes a beat longer than 14 seconds for a tired listener (16–18 seconds would match the comfortable 20-second pause used earlier for weighted moving average).
2. **`Four. Somebody opens a savings account by the checklist. Is that a programmed decision or not? (pause 4 seconds)`**
   - **Slightly too short:** 4 seconds after a 14-word question feels a touch rushed on audio; 5–6 seconds is more comfortable.
