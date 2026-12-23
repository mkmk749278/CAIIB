# Blind Listening Review — ABM Lesson A05 (Round 6)

## Part 1: the student

### 1. What I remember after one listen (and what is fuzzy)

**What stuck with me:**

- Why we need positional averages: one extreme outlier (like a four-crore bungalow loan alongside ten regular ₹18L–₹28L home loans) drags the arithmetic mean to ₹56 lakh, more than double what ten of eleven borrowers took.
- **Raw Median:** Always sort from smallest to largest first. Odd count = exact middle value; even count = average of the two middle values. Extreme outliers at the top or bottom cannot spoil it.
- **Quartiles:** Three cuts divide sorted data into four equal quarters (Q1 = 25th percentile, Q2 = 50th percentile = always equal to the median, Q3 = 75th percentile). Never say four quartiles. For a plain list, Q1 sits at position \$(n + 1) / 4\$ and Q3 sits at \$3(n + 1) / 4\$.
- **Raw Mode:** Most frequent value; also works on non-numeric categories (housing, gold, vehicle, education loans). Two tied peaks = bimodal — never average the two peaks.
- **Grouped Median & Quartiles:** Build the less-than cumulative frequency column, find where \$N/2\$ (median), \$N/4\$ (Q1), or \$3N/4\$ (Q3) lands, and plug in the **preceding** cumulative frequency (one rung before the median class — never the class's own CF, which turns the numerator negative). For inclusive brackets (like 11–20, 21–30), subtract 0.5 from the lower limit (21 becomes 20.5) while keeping width 10.
- **Grouped Mode:** Modal class has the highest frequency (\$f_1\$), with preceding neighbour \$f_0\$ and succeeding neighbour \$f_2\$. Formula pulls the mode toward whichever neighbour is heavier. Needs equal width and exclusive brackets; still works with open-ended top/bottom brackets.
- **Smudged missing frequency (mode and median):** Always peel off the lower boundary and class width first so the algebra stays small, solve for the missing frequency or preceding CF, and plug the answer back in to verify.
- **Empirical relation** (moderately skewed distributions): \$\text{Mode} = 3\text{ Median} - 2\text{ Mean}\$ — an estimate, never an exact law. Never swap the weights into \$2\text{ Median} - 3\text{ Mean}\$.

**What is fuzzy:**

- **The raw quartiles waiting-time example:** I understood \$(n + 1)/4 = 3\$rd item and \$3 \times 3 = 9\$th item, but the voice never read out the eleven waiting times on the card, so "the third value is five minutes and the ninth value is fifteen minutes" came out of nowhere by ear.
- **Kota Questions 2 and 3 (grouped median and grouped mode):** I understood the formulas, but the voice never read out the five row frequencies of Kota's table, so when the answer suddenly used preceding cumulative frequency `16`, `f0 = 12`, and `f2 = 18`, I couldn't follow along on my phone without looking at the screen.
- **The cross-multiplication step in the smudged \$f_1\$ mode sum:** Hearing `f-one minus twelve` on the left and `one point two f-one minus sixteen point eight` on the right in one long spoken sentence was slightly dense to hold in my head on a phone.

---

### 2. Connected class or separate points stuck together? (Every jump)

Almost the entire lesson flows like one well-built Lucknow class — the cash-van homework leads cleanly into Alka's eleven-loan sheet, and every new tool answers a real branch question — with **one noticeable late-added bump**:

1. **Abrupt style shift into raw-list quartiles:**

   > "When the data is a plain list, not a table, count a position. Arrange it from small to large, and the first quartile stands at the place n plus one, divided by four. The third quartile is at three times that place. Look at the eleven customer waiting times sorted on the card, running from two minutes up to twenty minutes. What are the first and third quartiles? (pause 10 seconds)" Right before this, the tone is warm and anchored in Alka's Lucknow loan book ("Three cuts make four slices..."). Suddenly the sentences turn clipped and terse ("When the data is a plain list, not a table, count a position"), and out of nowhere we are staring at "eleven customer waiting times sorted on the card" without even hearing the eleven numbers. It clearly feels stitched in late.

---

### 3. Where I got lost or confused

1. **Screen-only raw quartiles quiz — impossible by voice alone (I would stop/rewind here):**

   > "Look at the eleven customer waiting times sorted on the card, running from two minutes up to twenty minutes. What are the first and third quartiles? (pause 10 seconds)" If I am listening on my phone after office, I literally cannot answer this because the voice only tells me the range ("from two minutes up to twenty minutes") and never reads the eleven values. Then the answer says "so the third value is five minutes" and "the ninth value is fifteen minutes" — numbers I never heard.

2. **Screen-only Kota overdraft table — Questions 2 and 3 impossible by voice alone (I would stop/rewind here):**

   > "Kota's five-row overdraft table stands on the card in inclusive lakh brackets, running from one to ten up to forty-one to fifty, with sixty accounts in total. The middle bracket of twenty-one to thirty holds twenty accounts, and the cumulative column climbs from four up to sixty." For Lucknow's 80-loan table earlier, the teacher carefully read every bracket and every frequency aloud. For Kota, the teacher skips the other four row counts — yet Question 2 expects me to know the preceding cumulative frequency is `16`, and Question 3 expects me to know `f0 = 12` and `f2 = 18`. Listening on a phone without staring at the card, I am completely stuck on both questions.

3. **Dense spoken algebra in the smudged \$f_1\$ mode example:**

   > "Now cross-multiply one side at a time: keep f-one minus twelve on the left, and on the right multiply zero point six by two f-one to get one point two f-one, minus zero point six times twenty-eight, which is sixteen point eight." On a phone after work, holding both sides of that equation while doing `0.6 × 2` and `0.6 × 28` in one continuous sentence is a bit heavy. Splitting it into two short sentences makes it much easier to track by ear.

4. **Smudged median learner check has no "stop the video" cue:**

   > "Let us run one quick learner check on a smudged median table standing on the board: total count is eighty, printed median is thirty-five in the thirty to forty bracket of width ten, and the median class frequency is twenty-four. Find the missing preceding cumulative frequency. (pause 15 seconds)" Right before this, the smudged mode drill told me *"Stop the video if you want a full minute for it."* Here, there are four reverse-algebra steps on a basic calculator and no cue to stop the video, so 15 seconds catches me halfway through.

---

### 4. Clumsy, robotic, choppy, or repetitive lines aloud

1. **Clipped, robotic wording on the raw quartiles insert:**

   > "When the data is a plain list, not a table, count a position." Compared to the natural Indian English in the rest of the class, "count a position" and "stands at the place n plus one, divided by four" sound stiff and translated rather than how a teacher speaks aloud.

2. **Name pileup in the Kota branch transition:**

   > "Let us leave Lucknow for a five-question branch case at Chambal Bank's Kota branch, where Branch Manager Sangeeta, Credit Officer Pankaj, and Operations Officer Manish are reviewing sixty small-business overdraft accounts before a zonal audit." Dropping a new bank, new city, and three titled officer names in one long sentence right before a 5-row table adds unnecessary mental clutter.

---

### 5. Questions and pauses — helpful or flow-breaking?

The drills are genuinely excellent and cover every single CAIIB exam pattern (unsorted median, grouped Q3, smudged mode, smudged median, empirical back-solve, inclusive 0.5 boundary, bimodal, qualitative mode, open-ended slab).

- **Worth keeping:** All of them are strong exam drills — especially the Lucknow Q3 drill, smudged \$f_2\$ mode, smudged median, the empirical relation back-solves, the Kota 5-question case (once the 5 row counts are spoken aloud!), and the 6 quick past-paper questions at the end.
- **Needs fixing:**
  - The **11 waiting times quartiles quiz** needs all eleven values spoken aloud (or a shorter 7-value list read aloud) so it actually works by ear.
  - **Kota Q2 and Q3** need the five row counts read aloud in the Kota table intro AND either longer pauses (25 seconds) or a "stop the video" cue.
  - Several calculator/sorting pauses (`7 seconds`, `10 seconds`, `15 seconds` without a stop-video cue) are slightly too short for a tired candidate on a phone after office (listed in Part 3).

---

### 6. How the teacher could say it better (for items 2–4)

- **Raw quartiles transition:** Bridge smoothly from the three-cuts idea ("When you have a plain sorted list rather than a grouped table, finding those cuts is simple: arrange the figures from smallest to largest, and count to position n plus one divided by four for the first quartile.") and read out the waiting times aloud so a phone listener isn't left blind.
- **Kota table intro:** Read all five inclusive brackets and their account counts aloud (just like you did for Lucknow's table!) — one to ten has four, eleven to twenty has twelve, twenty-one to thirty has twenty, thirty-one to forty has eighteen, and forty-one to fifty has six — so Kota Questions 2 and 3 work cleanly by ear.
- **Smudged \$f_1\$ cross-multiplication:** Break the right-hand multiplication into two short, clear spoken steps so the listener isn't juggling four terms in one breath.
- **Smudged median learner check:** Add a quick "Stop the video if you need longer" cue just like the smudged mode check right before it.
- **Kota branch intro:** Trim the three full officer titles down to just their names so the sentence breathes before the numbers start.

---

### 7. Scores out of 10 & would I pay for this course?

- **Clarity:** 7 / 10 *(capped at 7 because I would stop/rewind at the screen-only 11 waiting times quiz and the screen-only Kota Q2/Q3 table; everything else in the lesson is crystal-clear 9/10 teaching)*
- **Flow between topics:** 8 / 10 *(very smooth Lucknow narrative from start to finish, with only the clipped raw-quartiles insert feeling slightly stitched in)*
- **Exam preparation:** 9 / 10 *(outstanding — covers raw/grouped median, Q1/Q3, raw/grouped mode, smudged missing frequencies, inclusive 0.5 boundary, bimodal trap, open-ended slabs, and empirical back-solving with exact basic-calculator steps)*
- **Likely to keep watching:** 8 / 10

**Would I pay for a course of lessons like this?** **Yes, definitely.** Aside from the two screen-dependent spots (not reading out the 11 waiting times and not reading out the 5 Kota row counts) and a few slightly rushed pauses, this is genuinely top-notch CAIIB teaching. The explanations make the formulas intuitive, every exam trap is called out clearly, and the basic-calculator walkthroughs feel built for real branch officers. Fix those two screen-only gaps and widen the tighter pauses, and this is an easy 9/10 class I would recommend to colleagues.

---

## Part 2: the fixes

1. OLD: "When the data is a plain list, not a table, count a position. Arrange it from small to large, and the first quartile stands at the place n plus one, divided by four." NEW: "When you have a plain list rather than a grouped table, just arrange the figures from smallest to largest and find the first quartile at position n plus one, divided by four." Why: Replaces the abrupt, clipped late-added transition with smooth spoken Indian English that flows naturally from the three-cuts explanation.

2. OLD: "Now cross-multiply one side at a time: keep f-one minus twelve on the left, and on the right multiply zero point six by two f-one to get one point two f-one, minus zero point six times twenty-eight, which is sixteen point eight." NEW: "Now cross-multiply one side at a time, keeping f-one minus twelve on the left. On the right, zero point six times two f-one gives one point two f-one, and zero point six times twenty-eight gives sixteen point eight, so the right side is one point two f-one minus sixteen point eight." Why: Splits a heavy spoken-algebra sentence into two clean breaths so a phone listener can follow both multiplications without losing the left side.

3. OLD: "Let us run one quick learner check on a smudged median table standing on the board: total count is eighty, printed median is thirty-five in the thirty to forty bracket of width ten, and the median class frequency is twenty-four. Find the missing preceding cumulative frequency. (pause 15 seconds)" NEW: "Let us run one quick learner check on a smudged median table standing on the board: total count is eighty, printed median is thirty-five in the thirty to forty bracket of width ten, and the median class frequency is twenty-four. Find the missing preceding cumulative frequency, and stop the video if you need longer. (pause 15 seconds)" Why: Adds the same pause cue used on the smudged mode drill so a student doing four reverse-algebra steps on a basic calculator is not cut off mid-sum.

4. OLD: "Let us leave Lucknow for a five-question branch case at Chambal Bank's Kota branch, where Branch Manager Sangeeta, Credit Officer Pankaj, and Operations Officer Manish are reviewing sixty small-business overdraft accounts before a zonal audit." NEW: "Let us leave Lucknow for a five-question branch case at Chambal Bank's Kota branch, where Sangeeta, Pankaj, and Manish are reviewing sixty small-business overdraft accounts before a zonal audit." Why: Keeps all three names intact while trimming the stacked titles so the opening flows cleanly into the table.

5. OLD: "Kota's five-row overdraft table stands on the card in inclusive lakh brackets, running from one to ten up to forty-one to fifty, with sixty accounts in total. The middle bracket of twenty-one to thirty holds twenty accounts, and the cumulative column climbs from four up to sixty." NEW: "Kota's five-row overdraft table stands on the card in inclusive lakh brackets with sixty accounts in total: one to ten has four accounts, eleven to twenty has twelve, twenty-one to thirty has twenty, thirty-one to forty has eighteen, and forty-one to fifty has six, so the cumulative column climbs from four up to sixty." Why: Reads out all five row counts (matching how Lucknow's table was read earlier) so a phone listener can actually solve Kota Questions two and three without staring at the screen.

*(Note on the eleven customer waiting times card: because the other seven waiting times are not in the spoken text, they cannot be added here without inventing data — the teacher should read out all eleven waiting times aloud before asking for the first and third quartiles.)*

---

## Part 3: the pauses

1. **Four unsorted loan amounts median (`"What is the median? (pause 7 seconds)"`)**

   - **Fault:** Too short to mentally sort four two-digit numbers (`32, 14, 26, 20`) and average the middle two after office. **Needs 12 seconds.**



2. **Eleven customer waiting times quartiles (`"What are the first and third quartiles? (pause 10 seconds)"`)**

   - **Fault:** Too short to compute both \$(11 + 1)/4 = 3\$rd item and \$3 \times 3 = 9\$th item and count along eleven values (and currently impossible by voice alone because the eleven values are not read aloud). **Needs 15 seconds** (after reading the values).



3. **Smudged median preceding cumulative frequency (`"Find the missing preceding cumulative frequency. (pause 15 seconds)"`)**

   - **Fault:** Too short for four reverse-algebra steps on a basic calculator without a "stop the video" cue. **Needs 25 seconds** (or a "stop the video" cue).



4. **Empirical relation learner check — find median from mean 18 and mode 12 (`"Using the empirical relation, find the median. (pause 10 seconds)"`)**

   - **Fault:** Slightly short to rearrange \$3\text{ Median} = \text{Mode} + 2\text{ Mean}\$, add \$12 + 36 = 48\$, and divide by 3 on a first listen. **Needs 15 seconds.**



5. **Kota Question 2 — grouped median (`"calculate the grouped median overdraft limit in lakh rupees. (pause 15 seconds)"`)**

   - **Fault:** Too short for a full grouped median calculation on a basic calculator without a "stop the video" cue. **Needs 25 seconds** (or a "stop the video" cue).



6. **Kota Question 3 — grouped mode (`"Find the grouped mode in lakh rupees. (pause 15 seconds)"`)**

   - **Fault:** Too short for a full grouped mode calculation (\$f_1 - f_0\$ over \$2f_1 - f_0 - f_2\$, times width, plus lower boundary) on a basic calculator without a "stop the video" cue. **Needs 25 seconds** (or a "stop the video" cue).



7. **Kota Question 4 — empirical mode (`"Estimate the mode using the empirical relation. (pause 10 seconds)"`)**

   - **Fault:** Slightly short to compute \$3 \times 29 - 2 \times 32 = 87 - 64 = 23\$ on a basic calculator. **Needs 15 seconds.**



8. **Quick Question 5 — median of five unsorted balances (`"What is the median? (pause 7 seconds)"`)**

   - **Fault:** Too short to mentally sort five two-digit numbers (`45, 12, 30, 18, 25`) heard aloud and pick the third. **Needs 12 seconds.**



9. **Quick Question 6 — empirical arithmetic mean (`"Using the empirical relation, find the estimated arithmetic mean. (pause 10 seconds)"`)**

   - **Fault:** Slightly short to rearrange \$2\text{ Mean} = 3\text{ Median} - \text{Mode}\$, compute \$60 - 14 = 46\$, and divide by 2. **Needs 15 seconds.**

*(No pause gives away the answer before the pause.)*
