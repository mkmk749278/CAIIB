# Blind Listening Review: ABM Lesson A22b (r6)

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

What stuck clearly in my own words:

- **Slack, surplus, artificial, and Big M:** Unused hours (like Ujjain's 10 idle legal hours) are called **slack**; adding slack turns a `<=` limit into an exact `=` equation, and slack earns zero profit in Z. A `>=` constraint subtracts a **surplus** variable and adds an **artificial** variable; an `=` constraint adds an artificial variable. Under the **Big M method**, artificial variables get `-M` in a profit problem (or `+M` in a cost problem) so the table pushes them out.
- **Starting table & bottom-row sign habits:** Simplex starts at the origin (`X = 0, Y = 0`), with slack variables S1 and S2 as the active basic variables and `Z = 0`. Under `Z - C`, pick the most negative column to enter and stop when every entry is `>= 0`. Under `C - Z`, pick the largest positive column to enter and stop when every entry is `<= 0`.
- **Minimum positive ratio test:** Divide each row's right-hand side by its positive entry in the pivot column and pick the smallest positive ratio. Never divide by zero or a negative number; if all entries in the entering column are zero or negative, the solution is **unbounded**.
- **Row pivot rule:** Divide the leaving row by the pivot element to get the new pivot row; update other rows using `new row = old row - (pivot-column entry × new pivot row)`.
- **Shadow prices & Duality:** In the optimal table (`Z - C >= 0`), the positive numbers under S1 and S2 are shadow prices (worth of one extra hour of that resource). Multiplying each shadow price by its available hours and adding equals total profit — that cross-check connects to **duality** (every max-profit problem has a min-cost partner where limits and variables swap, giving the same optimal figure).
- **Three special final-table messages:** Artificial variable still in basis above zero = infeasible; non-basic variable with zero in final row = multiple optimal solutions; basic variable equal to zero = **degeneracy** (from a ratio-test tie).

What felt fuzzy on a single phone listen:

- In the "Your turn to practice... computing one new row" drill, I could only calculate the right-hand side (`90 - 60 = 30`) because the voice never read out the other four entries of the pivot row or old row S2 before the pause.
- The rapid chain of thirds in Iteration 2 (`one hundred thirds`, `minus forty thirds`) is slightly dense by ear, though I reconnected cleanly at `X = 30, Y = 40, Z = 31 lakh` and shadow prices `+20` and `+10`.

### 2. Does it feel like one connected class, or separate points stuck together?

It feels like one cohesive, well-paced class from Ujjain's 10 idle hours through Lucknow's two simplex iterations, Big M, duality, the three special table messages, and the five-question Nagavali Bank Srikakulam case study. There are no jarring topic jumps.

### 3. Where would I get lost or confused?

1. **Unspoken row entries in the "Compute the new S two row" practice (I would stop here on a phone):**

   > "Look at the two rows on the board: our new pivot row for X one has right hand side twenty, and old row S two has three in the pivot column with right hand side ninety. Compute the new S two row, and pause the video if you want a little extra time." Because the other four cells of the new pivot row (`1, 0.5, 0.25, 0`) and old row S2 (`3, 5, 0, 1`) are never spoken before the 25-second pause, a phone listener cannot compute the row and is blindsided when the solution says "three, one point five, zero point seven five, zero, and sixty" and "five minus one point five".

### 4. Where does it feel clumsy, robotic, choppy, or repetitive aloud?

- Minor clipped wording:

  > "two thousand plus one thousand one hundred equals exact three thousand one hundred." ("equals exact" sounds clipped; "equals exactly" flows better.)

- Repeated `"Before we..."` bridge used twice:

  > "Before we pick which loan enters the mix..." "Before we move to simulation in our final Module A class..."

### 5. Do the questions and pauses help, or break the flow?

The questions and pauses are genuinely helpful and well-timed — every pause duration (8s, 12s, 20s, 25s) gives enough room to think and calculate. All of them are worth keeping once the full entries of both rows are spoken aloud in the row-update drill.

### 6. How the teacher could say it better

See Part 2 below for exact spoken replacements in simple Indian English.

### 7. Scores out of 10 & Verdict

- **Clarity:** 7 / 10 (capped at 7 solely because the row-update drill omits four of the five numbers in each row by ear)
- **Flow between topics:** 9 / 10 (smooth, logical progression from slack to shadow prices, duality, and Srikakulam)
- **Exam preparation:** 9.5 / 10 (covers every simplex step, sign convention, Big M, duality, degeneracy, and shadow prices)
- **Likelihood to keep watching:** 9 / 10
- **Overall:** **7 / 10** (otherwise a 9/10 class, capped at 7 only by the unspoken row numbers in the practice drill).
- **Would I pay for a course like this?** Yes. Simplex usually scares non-math bankers, and this class makes every step feel calm and doable on a basic calculator.

---

## Part 2: The Fixes

1. OLD: "Look at the two rows on the board: our new pivot row for X one has right hand side twenty, and old row S two has three in the pivot column with right hand side ninety. Compute the new S two row, and pause the video if you want a little extra time." NEW: "Look at the two rows on the board: our new pivot row for X one reads one, zero point five, zero point two five, zero, with right hand side twenty; and old row S two reads three, five, zero, one, with right hand side ninety. Compute the new S two row, and pause the video if you want a little extra time." Why: Speaks every cell of both rows aloud so a phone listener can actually compute the full new S two row during the pause.

2. OLD: "Check it on your calculator: twenty times one hundred credit hours is two thousand; ten times one hundred ten audit hours is one thousand one hundred; two thousand plus one thousand one hundred equals exact three thousand one hundred." NEW: "Check it on your calculator: twenty times one hundred credit hours is two thousand, ten times one hundred ten audit hours is one thousand one hundred, and two thousand plus one thousand one hundred equals exactly three thousand one hundred." Why: Fixes the slightly clipped "equals exact" to natural spoken Indian English.

3. OLD: "Before we move to simulation in our final Module A class, take this quick check home with you." NEW: "To wrap up today before simulation in our final Module A class, take this quick check home with you." Why: Removes the duplicate "Before we..." opening bridge in the same class.

---

## Part 3: The Pauses (Faults Only)

No pause has its answer leaked beforehand, and every pause duration is sufficient. Only one pause has a setup fault:

1. **Compute the new S two row** (`pause 25 seconds`) — Only the right-hand sides (`20` and `90`) and pivot entry (`3`) were spoken before the pause; the remaining cells of both rows were never read aloud (fixed in Part 2).
