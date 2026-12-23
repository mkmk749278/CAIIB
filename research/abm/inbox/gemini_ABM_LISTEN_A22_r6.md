# Blind Listening Review — ABM Lesson A22 (Round 6)

## Part 1: the student

### 1. What I remember after one listen (and what is fuzzy)

**What stuck with me:**

- **Three pieces of Linear Programming:** Decision variables (\$X\$ and \$Y\$, both \$\ge 0\$ — the non-negativity constraint keeping the graph in the top-right quadrant), objective function (maximise contribution \$Z\$ or minimise cost \$C\$), and constraints (resource caps use \$\le\$; minimum floors use \$\ge\$). A sales target like ₹200 lakh is an objective, not a constraint.
- **Graphing & shading:** Set \$Y = 0\$ for the X-intercept (never \$X = 0\$) and \$X = 0\$ for the Y-intercept. Test the origin \$(0, 0)\$: shade toward the origin when true (\$\le\$), away from the origin when false (\$\ge\$). The overlap is the feasible region.
- **Corner-point rule:** Never test interior points — the optimal mix always sits at a corner (extreme point). Drop any outer axis intercept that violates the other constraint, solve the crossing corner by eliminating one variable, and evaluate \$Z\$ or \$C\$ at every feasible corner.
- **Isoprofit line & three special graphical outcomes:** An isoprofit line connects mixes earning the same profit. Special outcomes: **multiple optimal solutions** (objective line parallel to a fully used constraint wall, two corners tie), **infeasible** (no shaded overlap), and **unbounded** (feasible region opens forever — a missing cap in banking).
- **Method boundaries:** A flat graph handles only two variables (\$X\$ and \$Y\$); three or more products need the **simplex method**. Matching an equal number of officers to jobs one-to-one in a square cost table is the **assignment problem**, solved by the **Hungarian method** (add a dummy row/column of zeros if not square; for profits, subtract every number from the largest first).

**What is fuzzy:**

- **The Hungarian Method worked example (3 officers × 3 jobs):** I heard the starting numbers (`9, 2, 7`; `6, 4, 3`; `5, 8, 1`) and the rules (subtract row minimums, subtract column minimums, cover zeros with lines), but the voice **never read out the reduced table or where the zeros ended up** after Step 1 and Step 2! When it suddenly asked *"So who gets which job? Choose zeros, one in each row, and one in each column,"* I had zero idea where the zeros were on my phone.

---

### 2. Connected class or separate points stuck together? (Every jump)

Almost the entire lesson flows like a textbook-perfect class — the exponential smoothing homework, Alka's Lucknow housing-vs-MSME mix, the gold/personal loan drill, Farooq's cost-minimisation ad campaign, the three special outcomes, and Kshipra Bank in Ujjain all connect seamlessly. Only **one late-added block** feels crammed in:

1. **Full Hungarian Method algorithm crammed in right before Kshipra Bank:**

   > "Let us do a small one. Three officers and three jobs. Alka's table shows the hours. Officer one: nine, two, seven. Officer two: six, four, three. Officer three: five, eight, one." Right after finishing graphical Linear Programming, an entire second multi-step matrix algorithm (row reduction, column reduction, covering zeros with lines, adjusting uncovered entries, dummy rows/columns, and profit conversion) gets compressed into a dozen rapid-fire sentences right before we jump to Kshipra Bank's graphical LP case study.

---

### 3. Where I got lost or confused

1. **Screen-only Hungarian Method reduction and impossible blind quiz (I would stop/rewind here):**

   > "Step one, go row by row. In each row, find the smallest number and subtract it from that row. Now each row has a zero. Step two, do the same column by column. Only the first column has no zero. Its smallest is three, so take three away. Step three, cover all the zeros with as few straight lines as you can. If the number of lines equals the number of officers, you can assign. Here it takes three lines for three officers. So who gets which job? Choose zeros, one in each row, and one in each column. (pause 12 seconds)" Listening on a phone after office, neither Step 1 nor Step 2 tells me the new numbers or where the zeros sit! Asking me to pick one zero per row and column in 12 seconds when I have never been told where the zeros are is impossible without staring at the screen (and even if I tried to subtract two rounds of a 3×3 table in my head, 12 seconds isn't enough).

2. **Label mismatch (`"Three questions"` followed by three rules):**

   > "Three questions on this from the papers. The table must be square, so if the numbers are unequal, add a dummy row or column of zeros. Each officer gets only one job. And if the table shows profits, subtract every number from the largest one first, then do the same steps." Hearing *"Three questions on this from the papers"* made me brace for three quiz questions with pauses; instead, it reads three quick exam rules. Saying *"Three exam rules from past papers"* avoids that flicker.

---

### 4. Clumsy, robotic, choppy, or repetitive lines aloud

Almost the entire graphical LP narration is warm, smooth, and natural. Only the late-added Hungarian Method block turns choppy and clipped:

> "Let us do a small one. Three officers and three jobs. Alka's table shows the hours." "Three questions on this from the papers."

---

### 5. Questions and pauses — helpful or flow-breaking?

The graphical LP drills are superb — the quick intercept warm-up (`3X + 4Y = 30`), the full gold/personal loan drill (with *"This one is long, so stop the video if you need to"* and 20 seconds), and all five Kshipra Bank questions test every angle cleanly.

- **Worth keeping:** All of them (none spoil the answer before the pause).
- **Needs fixing:** The Hungarian zero-picking pause (`12 seconds`) doesn't work by ear until Steps 1 and 2 actually read out the reduced rows/zeros, and two Kshipra Bank pauses (`15 seconds` on Q2 intersection and Q5 tying corners) are slightly tight (listed in Part 3).

---

### 6. How the teacher could say it better (for items 2–4)

- **Hungarian Method Steps 1 and 2:** Read out the reduced numbers after Step 1 (`7, 0, 5`; `3, 1, 0`; `4, 7, 0`) and after Step 2 (`4, 0, 1` in column one, telling the student which jobs have zeros for each officer) so a phone listener can actually solve the zero-assignment puzzle.
- **Hungarian exam rules:** Say *"Three exam rules on this from past papers"* instead of *"Three questions on this from the papers."*

---

### 7. Scores out of 10 & would I pay for this course?

- **Clarity:** 7 / 10 *(capped at 7 solely because I would stop/rewind at the screen-only Hungarian Method reduction and quiz; the entire graphical Linear Programming class is genuinely 9/10 teaching)*
- **Flow between topics:** 7 / 10 *(seamless graphical LP arc, interrupted only by cramming the full Hungarian algorithm in right before Kshipra Bank)*
- **Exam preparation:** 9 / 10 *(covers maximisation, minimisation, dropped outer intercepts, infeasibility, unboundedness, multiple optimal solutions, simplex boundary, and Hungarian method rules)*
- **Likely to keep watching:** 8 / 10

**Would I pay for a course of lessons like this?** **Yes, definitely.** The graphical Linear Programming teaching is as clear as any classroom teacher I have ever heard — you can literally see the graph in your head even on audio. Just read out the reduced rows in that Hungarian example so it matches the standard of the rest of the lesson, and it is an effortless 9/10.

---

## Part 2: the fixes

1. OLD: "In each row, find the smallest number and subtract it from that row. Now each row has a zero." NEW: "In each row, subtract the smallest number: row one drops by two to seven, zero, five; row two drops by three to three, one, zero; and row three drops by one to four, seven, zero." Why: Gives the phone listener the actual reduced rows instead of jumping silently past the subtraction.

2. OLD: "Only the first column has no zero. Its smallest is three, so take three away." NEW: "Only the first column has no zero, and its smallest number is three, so subtracting three turns the first column into four, zero, one, leaving zeros at job two for officer one, jobs one and three for officer two, and job three for officer three." Why: Tells the listener where every zero now sits so they can genuinely solve the assignment question during the pause without staring at the screen.

3. OLD: "Three questions on this from the papers. The table must be square, so if the numbers are unequal, add a dummy row or column of zeros." NEW: "Three exam rules on this from past papers: first, the table must be square, so if the numbers are unequal, add a dummy row or column of zeros." Why: Fixes the "Three questions" label mismatch since the voice lists three rules rather than asking three questions.

---

## Part 3: the pauses

1. **Hungarian Method zero assignment (`"So who gets which job? Choose zeros, one in each row, and one in each column. (pause 12 seconds)"`)**

   - **Fault:** Too short (and currently impossible by voice alone because the reduced table and zero positions are never spoken). Even after reading out the zero positions, tracing unique zeros across a 3×3 matrix for the first time **needs 18 seconds.**



2. **Kshipra Bank Question 2 — corner intersection (`"find the corner point where the valuation line three X plus two Y equals one hundred twenty crosses the legal line X plus two Y equals eighty. (pause 15 seconds)"`)**

   - **Fault (minor):** Slightly short to subtract the two equations (`2X = 40`, `X = 20`) and substitute back (`20 + 2Y = 80`, `Y = 30`) on a phone. **Needs 20 seconds.**



3. **Kshipra Bank Question 5 — tying corners and special result (`"Compute Z at forty comma zero and at twenty comma thirty, and name the special graphical result that appears. (pause 15 seconds)"`)**

   - **Fault (minor):** Slightly short to compute `60 × 40 = 2,400` and `60 × 20 + 40 × 30 = 2,400` on a basic calculator and name "multiple optimal solutions." **Needs 20 seconds.**

*(No pause gives away the answer before the pause.)*
