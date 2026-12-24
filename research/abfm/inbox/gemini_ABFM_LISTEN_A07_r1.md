# Blind Listening Review — CAIIB ABFM Lesson A07 ("The Monsoon That Nobody Planned For")

---

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

**What stuck cleanly:**

- The bridge to Kundgol is flooded, the cash van cannot reach, and nobody planned for water. Writing a backup "second sheet" in advance for a specific event (what if the bridge closes for two days, RBI raises rates, or staff strike) is **contingency planning**. It needs four things: a sharp **trigger** (signal), immediate action (route cash via Shiggaon, open two hours in the panchayat hall), who has authority to activate it, and a yearly trial like a fire drill. You weigh the cost against the risk (worth it for a flooded bridge, not for snow in Hubballi).
- When many things can change at once, you build 3–4 pictures of the future (good, bad, strange) — that is **scenario planning**, and it makes it safe for the room to question one fixed forecast.
- **Contingency approach** (a management style: "it depends on the situation, no one best way") is different from **contingency planning** (a backup sheet in a drawer).
- **Forecasting horizons:** Indian books say short = up to 1 year, medium = 1–3 years, long = 3–5+ years. Operations books are tighter: short = under 3 months, medium = up to 2 years, long = beyond 2 years. Default to the Indian one if the question doesn't specify.
- **Qualitative forecasting** (no old data): **jury of executive opinion** (chiefs around a table — risk: biggest boss dominates), **Delphi technique** (anonymous written rounds with experts so no loud voice dominates), asking field officers (can be overly optimistic), or asking buyers / a sample.
- **Quantitative forecasting** (old figures in time order = **time series** / extrapolation) has four components: **trend**, **seasonality** (Deepavali/June umbrellas), **cycle** (multi-year economy swings), and **randomness** (one-off software crash). Methods: **moving average**, a weighted version giving recent months more weight, and an **alpha** method mixing last month's actual with last month's guess. Forecast errors: **MAE** (average without plus/minus), **RMSE** (squares errors so big mistakes hurt more), and **MAPE** (percentage error — fails if actual is zero).
- **Decision-making** belongs to the **planning** function. **Programmed decisions** have a routine rule (salary overdraft, savings account checklist); **non-programmed decisions** are one-off with missing facts (buying a bank van).
- Three principles: **Definition** (state the real problem), **Evidence** (facts, not gut feeling), and **Identity** (same fact looks different to different people/times). Six steps: notice need, collect options, compare, choose, use/implement, and look back (it never ends at the choice).
- **EMV** (Expected Monetary Value): weight each outcome by probability, add them, and subtract initial cost (van = 22 lakh vs counter = 16 lakh). Without probabilities: **Maximax** (best of best), **Maximin** (Wald — best of worst), **Minimax regret** (Savage — smallest regret/missed money), plus **Hurwicz** (mix of optimist/pessimist) and **Laplace** (equal chances).
- **Herbert Simon's bounded rationality** -> we can't check every option, so we pick the first "good enough" one (**satisficing**). Throwing more money at a failed project because money is already sunk = **escalation of commitment**.
- **Group decisions**: more ideas and buy-in, but take *more* time and cost (not less!). Danger: **groupthink** (too nice to disagree). Two cures: **devil's advocate** (one person argues against) and **dialectical inquiry** (two opposite teams debate).

**What is fuzzy:**

- The exact exam names of the second and third forecasting methods — the teacher never called them "weighted moving average" or "exponential smoothing", so I'd be stuck if the exam asks those names!
- What the letters **MAPE** stand for — the teacher expanded MAE and RMSE, then just said "MAPE".
- The exact **minimax regret** arithmetic (`minus five` to `ten` = `fifteen`) — flew by too fast without a table on audio.
- What **"the books multiply the four with each other"** means in practice.
- Whether the 9-month question in the quiz was supposed to say Indian *banking* book or Indian *marketing* book (the lesson taught banking books, then the quiz said marketing book!).

---

### 2. Connected class or separate points stuck together? (Topic jumps)

This is one of the best-connected classes I've heard — the monsoon-to-loan-forecast-to-bank-van arc ties contingency planning, forecasting, and decision-making into a single natural story. There are only **two abrupt jumps**:

1. **Sudden jump from Hubballi vans to Panaji's app:**

   > "Something else is not wise. Panaji has an app which nobody uses." We were right inside Ranjani's head in Hubballi looking at vans, and suddenly "Panaji" appears out of nowhere. Is Panaji another branch of our bank, or a random city? One word ("Our Panaji branch") would have prevented the jolt.

2. **Sudden break in character for an MCQ exam tip:**

   > "If all of that stands in the options, take all of the above." Up to that line we were inside a natural, calm story; suddenly it drops a blunt MCQ test-taking shortcut that feels slightly pasted in. (Useful for the exam, just a tiny jolt in tone.)

---

### 3. Where I got lost or confused (and would stop or rewind)

1. **Two major exam terms are NEVER named (major confusion for exam prep):**

   > "Then give each month a weight. May two tenths, June three tenths, July five tenths." "The third way needs only two figures. What really happened last month, and what you had thought before. You mix the two. The share of the new figure is called alpha." The teacher explains weighted moving average and exponential smoothing cleanly — and **never says their names!** If a CAIIB question asks "Which method uses alpha?" I won't recognize "exponential smoothing" because I only ever heard "the third way."

2. **MAPE is never expanded:**

   > "And as a percentage of what really came, it is called MAPE." Right after spelling out "mean absolute error" and "root mean square error", dropping "MAPE" without saying "Mean Absolute Percentage Error" made me wonder if I missed it.

3. **Minimax regret numbers fly by too fast on audio (I would rewind here):**

   > "With the van, if few come, he has minus five and could have had ten. He is sorry for fifteen. With the counter, if many come, he has twenty and could have had forty. He is sorry for twenty." On a phone without seeing a table, jumping straight from "minus five" and "ten" to "sorry for fifteen" made me stop and calculate why it wasn't five. Saying "the gap from minus five up to ten is fifteen" would make it click instantly.

4. **Word mismatch between lesson and quiz (I would rewind here):**

   - Earlier in the lesson: `"In Indian banking books, short means up to one year."`
   - In Short Q3: `"Three. A forecast for the next nine months. Short, medium or long, in an Indian marketing book? (pause 5 seconds)"` I genuinely paused and wondered: *Wait, did the teacher say marketing earlier or banking? Are they different?*



5. **Cryptic one-liner on time-series model:**

   > "The books multiply the four with each other." Dropped with zero context or follow-up — a beginner wonders "multiply four things to get what?"

6. **Fractions spoken as "two tenths / four tenths / six tenths" (slows down Indian listeners):**

   > "May two tenths, June three tenths, July five tenths." "Alpha is four tenths. So four tenths of the real one, and six tenths of the old guess." "Sixty with six tenths, fifteen with four tenths, and you add them." Indian bankers think in `0.2, 0.3, 0.5` or `20%, 30%, 50%` — translating "six tenths" in my head during a timed audio pause slowed me down every single time.

7. **Unexplained reference to a prior lesson:**

   > "Remember the third boss of Ketan, the one who said, it depends." If I haven't watched that earlier lesson recently, "the third boss of Ketan" sounds mysterious.

---

### 4. Where it feels clumsy, robotic, choppy, or repetitive aloud

1. **Non-Indian / awkward translated English phrases (stand out immediately to an Indian ear):**

   - `"How is this called, and why is it better than a meeting?"` — In Indian English we say *"What is this called"*, never *"How is this called"*.
   - `"What is this, and how would it be called with only one person?"` — Same awkward *"how would it be called"*.
   - `"Who decides from the stomach, or because he wants to be a hero, breaks the principle of evidence."` — *"from the stomach"* sounds odd aloud; *"by gut feeling"* is natural Indian English.
   - `"Fifty lakh are in it already, and it still does not work. So they put in another twenty, because otherwise the fifty would be lost. But the fifty are lost anyway."` — *"Fifty lakh is"* (not *"are"*).
   - `"Outside, the first blue can be seen over Hubballi."` — On audio, *"the first blue"* sounds cryptic before you realize it means the first patch of blue sky after the rain.



2. **Choppy staccato rhythm in a few spots:**

   - `"Then what we do at once. The cash comes over Shiggaon, and Vaishali opens two hours a day in the panchayat hall. Then who may say, now. And once a year you try it out, like a fire alarm."` — `"Then who may say, now."` is so clipped that by ear alone it's easy to miss that it means *who has the authority to trigger the plan*.

---

### 5. Questions and pauses — do they help or break the flow?

- **Worth keeping:** Almost all of them! The pacing of inline checks (contingency planning vs approach, Delphi, 3-month moving average, evidence vs identity, maximin, satisficing vs escalation), the **Kumta (Aghanashini Commercial Bank) 5-mark case**, and the **5 short questions** are genuinely engaging and feel like a real CAIIB paper without dragging.
- **Needs adjustment:**
  - The **weighted moving average** pause (15 seconds) is too short for doing three multiplications + addition in your head on a phone without hearing the three sales figures repeated.
  - The **final two recap pauses** (`What should have been on the second sheet?` — 8s for 4 items; `The three principles, and the six steps?` — 14s for 9 items!) ask for far too many items in one breath — splitting the last one or lengthening the pauses would make them much better.

---

### 6. How the teacher could say the weak spots better

1. **Name the two forecasting methods** right when introducing them ("weighted moving average" and "exponential smoothing"), and expand **MAPE** ("Mean Absolute Percentage Error").
2. **Use `point two / point three / point five` (or `zero point four / zero point six`)** instead of "two tenths / four tenths / six tenths", and repeat the three numbers once before the weighted-average pause.
3. **Explain the minimax regret gap aloud** ("from minus five up to ten is a gap of fifteen").
4. **Fix the quiz mismatch** so Short Q3 says "Indian banking book" (matching the lesson) instead of "Indian marketing book".
5. **Fix the non-Indian idioms**: "What is this called" instead of "How is this called", "by gut feeling" instead of "from the stomach", "Fifty lakh is" instead of "Fifty lakh are", "the first blue sky" instead of "the first blue", and "who has the authority to say, now" instead of "who may say, now."
6. **Anchor Panaji** ("Our Panaji branch has an app...") and **briefly explain the multiplicative line** ("The books combine all four by multiplying them together to get the total forecast").

---

### 7. Scores out of 10 & Would I pay for this course?

- **Clarity:** **7 / 10** *(capped at 7 because minimax regret's "minus five to ten = fifteen", the banking-vs-marketing mismatch, and the missing names for weighted moving average / exponential smoothing / MAPE would make me rewind or get confused)*
- **Flow between topics:** **8.5 / 10** *(genuinely brilliant storytelling — one of the best topic-to-topic arcs I've heard, with only the Panaji jump as a bump)*
- **How well it prepares me for exam questions:** **7 / 10** *(covers almost every CAIIB ABFM trap brilliantly, but omitting the exam terms "weighted moving average", "exponential smoothing", and the full form of "MAPE" could cost easy marks)*
- **How likely I am to keep watching:** **8 / 10** *(the voice, brevity, and Hubballi story kept me hooked even after office)*

**Would I pay for a course of lessons like this?** **Yes — definitely, once the missing exam terms and non-Indian phrasing are fixed.** The storytelling is miles ahead of boring slide-reading courses, and I actually remembered almost the entire syllabus of a dense management chapter on a single listen. Adding the three missing exam labels (weighted moving average, exponential smoothing, Mean Absolute Percentage Error), switching "tenths" to decimals, and fixing the 4–5 awkward English phrases turns this into a solid 9/10 class I would happily recommend to colleagues.

---

## Part 2: The Fixes

1. OLD: "Then who may say, now." NEW: "Then who has the authority to trigger it and say, start now." Why: "Then who may say, now" is too clipped on audio; spelling out authority makes the third element of a contingency plan instantly clear.

2. OLD: "How is this called, and why is it better than a meeting?" NEW: "What is this method called, and why is it better than a meeting?" Why: Fixes unnatural English ("How is this called") into natural Indian classroom English.

3. OLD: "The books multiply the four with each other." NEW: "In the standard model, the books multiply all four parts together to explain the final figure." Why: Clarifies why the four time-series components are multiplied instead of leaving a cryptic seven-word line hanging.

4. OLD: "Then give each month a weight. May two tenths, June three tenths, July five tenths." NEW: "This is a weighted moving average: give each month a weight — May zero point two, June zero point three, July zero point five." Why: Supplies the missing exam term ("weighted moving average") and replaces "two tenths / three tenths / five tenths" with decimals that Indian bankers compute naturally.

5. OLD: "The third way needs only two figures." NEW: "The third way, called exponential smoothing, needs only two figures." Why: Supplies the essential exam term ("exponential smoothing") so the student can recognize it on the CAIIB paper.

6. OLD: "Alpha is four tenths. So four tenths of the real one, and six tenths of the old guess." NEW: "Alpha is zero point four. So zero point four of the real figure, and zero point six of the old guess." Why: Replaces awkward fractions ("four tenths / six tenths") with standard decimals ("zero point four / zero point six").

7. OLD: "And as a percentage of what really came, it is called MAPE." NEW: "And as a percentage of what really came, it is called Mean Absolute Percentage Error, or MAPE." Why: Expands MAPE right after MAE and RMSE were expanded so the student isn't left guessing the acronym.

8. OLD: "Who decides from the stomach, or because he wants to be a hero, breaks the principle of evidence." NEW: "Whoever decides by gut feeling, or because he wants to be a hero, breaks the principle of evidence." Why: Replaces the unnatural idiom "from the stomach" with natural Indian English ("by gut feeling").

9. OLD: "Sixty with six tenths, fifteen with four tenths, and you add them." NEW: "Sixty multiplied by zero point six, fifteen multiplied by zero point four, and you add them." Why: Makes the EMV arithmetic much easier to follow by ear using standard decimals.

10. OLD: "With the van, if few come, he has minus five and could have had ten. He is sorry for fifteen." NEW: "With the van, if few come, he sits at minus five when he could have had ten — a gap of fifteen, so his regret is fifteen." Why: Explains the `10 - (-5) = 15` jump aloud so a phone listener doesn't rewind wondering why it isn't five.

11. OLD: "Panaji has an app which nobody uses. Fifty lakh are in it already, and it still does not work. So they put in another twenty, because otherwise the fifty would be lost. But the fifty are lost anyway." NEW: "Our Panaji branch has an app which nobody uses. Fifty lakh is in it already, and it still does not work. So they put in another twenty, because otherwise the fifty would be lost. But that fifty lakh is lost anyway." Why: Connects Panaji smoothly to the bank story and fixes the grammar ("Fifty lakh is" instead of "Fifty lakh are").

12. OLD: "What is this, and how would it be called with only one person?" NEW: "What is this called, and what is it called when only one person does it?" Why: Fixes unnatural phrasing ("how would it be called") into clean Indian English.

13. OLD: "Outside, the first blue can be seen over Hubballi." NEW: "Outside, the first patch of blue sky can be seen over Hubballi." Why: Prevents "the first blue" from sounding cryptic by ear alone.

14. OLD: "Three. A forecast for the next nine months. Short, medium or long, in an Indian marketing book?" NEW: "Three. A forecast for the next nine months. Short, medium or long, in an Indian banking book?" Why: Fixes the mismatch with the earlier line ("In Indian banking books, short means up to one year") so the student doesn't rewind in confusion.

---

## Part 3: The Pauses

Only the pauses with faults are listed below:

1. **Line:** `"Do it, month by month, and add. (pause 15 seconds)"`

   - **Fault:** Pause is too short to think and calculate on audio. The listener has to recall May (105), June (120), and July (135) from several lines earlier, multiply each by its weight (`0.2, 0.3, 0.5`), and sum three products (`21 + 36 + 67.5 = 124.5`) mentally on a phone. Needs at least 20–25 seconds.



2. **Line:** `"What does the van come to? (pause 14 seconds)"`

   - **Fault:** Slightly short for four-step mental audio arithmetic (`0.6 × 60 = 36`, `0.4 × 15 = 6`, `36 + 6 = 42`, minus the `20` lakh initial cost mentioned five lines earlier = `22`). 18–20 seconds is more comfortable for a first-time listener.



3. **Line:** `"Look away from the screen, and go back to the phone call. What should have been on the second sheet? (pause 8 seconds)"`

   - **Fault:** Pause is too short for recalling four distinct items (`a clear signal, what to do at once, who may start it, and trying it once a year`). Needs 12–15 seconds.



4. **Line:** `"And from the rain to the van. The three principles, and the six steps? (pause 14 seconds)"`

   - **Fault:** Pause is far too short for recalling nine items in one go (3 principles + 6 decision steps). Needs at least 20–25 seconds, or splitting into two separate pauses.
