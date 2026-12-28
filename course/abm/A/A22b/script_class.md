# A22b · "Table by Table to the Best Mix: The Simplex Method" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A22b_r1.md`), corrected by Claude; every sum checked · blind listening r1: 7.5 / 9 / 9.5 / 8.5, fixed; r2: 8.5 / 9 / 9 / 9 · second listen before recording, 27 Dec 2026, r9: 7.5 / 9 / 9.5 / 9, mended, heard again · 27 Dec 2026, r10: 7 / 9 / 9 / 8, mended, heard again · second listen before recording, 27 Dec 2026, r11: 7 / 9 / 9 / 8, mended, heard again · second listen before recording, 27 Dec 2026, r12: 8 / 8.5 / 9.5 / 8.5, passed and mended
- Syllabus: A8.2. Facts with opened sources: `gemini_ABM_SCRIPT_A22b_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Nagavali Bank, Srikakulam: Srinivas, Kavitha, Ramesh.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Last time we left some hours lying idle on a legal desk in Ujjain. Let us count them.

> 1 S: "Opening board: ABM Lesson A22b — The Simplex Method. C Warm-up card: A22 Homework check."

N002 · Ten gold batches take ten hours, thirty vehicle batches take sixty. Seventy used out of eighty, so ten legal hours stay unused.

> 1 B: "Answer 1: 2D graph = max 2 variables; 3+ variables -> Simplex Method."

N003 · Those ten idle hours now get a name: slack. Add the slack to the hours used, and "at most eighty" becomes "exactly eighty". On that one small step the whole simplex method stands. And unlike our flat graph, it works for four products as well as for two.

> 1 B: "Answer 2: Add a non-negative slack variable (s >= 0) to turn <= into =."

N004 · A recent paper gave a whole five mark case on it: the slack, the column that enters, the row that leaves, the final profit. We take the table calmly, one row and one column at a time.

> 1 S: "Gomti Bank, Lucknow — Alka, Dheeraj, and Farooq revisiting A22's exact loan mix."

N005 · And we take it on numbers you know. Branch manager Alka, credit officer Dheeraj, and operations officer Farooq are solving the same Lucknow loan mix from our last class, so you can watch each table hop cleanly from one corner of the graph to the next.

> 1 C: "Recap card: Max Z = 50x + 40y (₹ thousand) | Credit hrs 2x + y <= 100 | Audit hrs x + 2y <= 110."

N006 · Remember the numbers: housing loans X earn fifty thousand rupees each, MSME loans Y earn forty thousand rupees each, credit officer hours are capped at one hundred, and audit hours are capped at one hundred ten.

> 1 C: "Keep recap card compact on top strip."

N007 · Step one is standard form: turn every less than or equal to constraint into an exact equation by adding a slack variable.

> 1 C: "Step 1 card: Standard Form with Slack Variables."

N008 · For credit hours, write two X plus Y plus S one equals one hundred. Here S one is simply the unused credit officer hours sitting idle.

> 1 B: "Equation 1: 2x + y + s1 = 100 (s1 = unused credit hours)."

N009 · For audit hours, write X plus two Y plus S two equals one hundred ten. Here S two is the unused audit hours sitting idle.

> 1 B: "Equation 2: x + 2y + s2 = 110 (s2 = unused audit hours)."

N010 · One question here: how much profit does a slack variable earn in the objective function Z? Zero rupees. Idle hours earn nothing, so Z equals fifty X plus forty Y plus zero S one plus zero S two.

> 1 G: "Red callout: Slack variables ALWAYS carry profit coefficient 0 in Z!"

N011 · One quick contrast for theory questions. Less than or equal to adds a slack variable, for unused hours. Greater than or equal to does two things. It subtracts a surplus variable, for the extra above a floor, and it adds an artificial variable, a placeholder. And an exact equals only adds an artificial variable.

> 1 C: "Mini-card: <= adds slack | >= subtracts surplus + adds artificial | = adds artificial."

N011a · That artificial variable is only a helper. It must not stay in the answer. So in a profit problem we give it a huge loss, minus M, and in a cost problem a huge cost, plus M. The table then pushes it out by itself. This is called the Big M method.


> 1 C: "Big M: artificial variable gets −M (max) or +M (min) → it is pushed out"

N012 · Step two is setting up the first table. Where does simplex always start? Right at the origin corner, where Alka sanctions zero housing loans and zero MSME loans.

> 1 C: "Table 0 (Origin corner: x = 0, y = 0, Z = 0). Highlight Basic column: s1 = 100, s2 = 110."

N013 · When X is zero and Y is zero, all one hundred credit hours sit in S one, all one hundred ten audit hours sit in S two, and total profit Z is zero. So S one and S two are our starting basic variables, the ones active in the plan now, which we call the basis.

> 1 C: "Keep ONLY Basic & RHS columns lit: s1 = 100, s2 = 110, Z = 0."

N014 · Now look at the bottom net evaluation row. Before we pick which loan enters the mix, let us clear up the two sign habits that confuse officers across different textbooks and exam papers.

> 1 C: "Sign-Habit Card: Two equivalent conventions."

N015 · Habit one is Z minus C: here, a negative number means profit still has room to rise, so you pick the most negative column to enter, and you stop when every entry is zero or positive.

> 1 G: "Highlight Habit 1 (z_j - c_j): Pick MOST NEGATIVE to enter -> Stop when ALL >= 0."

N016 · Habit two is C minus Z: here, the signs are simply flipped, so you pick the largest positive column to enter, and you stop when every entry is zero or negative. Check the sign of the bottom row in your exam table to spot which habit the paper uses.

> 1 G: "Highlight Habit 2 (c_j - z_j): Pick LARGEST POSITIVE to enter -> Stop when ALL <= 0."

N017 · In our Lucknow table, we will use Z minus C. Here C is what one unit of a column earns. Z is what we give up to bring that unit in. At the start only idle hours are in the plan, and they earn nothing, so Z is zero everywhere. Z minus C is then minus fifty under X, minus forty under Y, zero under S one, and zero under S two.

> 1 B: "Spotlight ONLY bottom row (z_j - c_j): x = -50, y = -40, s1 = 0, s2 = 0."

N018 · Step three: which column enters the basis? Under Z minus C, look for the most negative number. Minus fifty beats minus forty, so X — housing loans — enters the basis. We call the X column the pivot column.

> 1 G: "Spotlight X column (pivot column): entries 2 (row s1) and 1 (row s2)."

N019 · Step four: which row leaves the basis? We run the minimum positive ratio test, dividing each row's right hand side by its positive entry in the pivot column.

> 1 B: "Spotlight ONLY Pivot Column (X) & RHS: Row s1 -> 100 ÷ 2 = 50 | Row s2 -> 110 ÷ 1 = 110."

N020 · For row S one, divide one hundred by two on your calculator: that gives fifty. For row S two, divide one hundred ten by one: that gives one hundred ten.

> 1 B: "Ratios: s1 = 50 (smaller -> LEAVES), s2 = 110."

N021 · Why do we pick the smaller ratio, fifty? Because credit hours run out at fifty housing loans, long before audit hours run out at one hundred ten. So S one leaves the basis, and the number two sitting at the crossing of column X and row S one is our pivot element.

> 1 G: "Box pivot element 2 at (row s1, col x)."

N022 · One warning: in the minimum ratio test, never divide by zero and never divide by a negative number. Ignore any row whose pivot column entry is zero or negative. And if every single entry in the entering column is zero or negative, the solution is unbounded.

> 1 G: "Red warning: NEVER divide by 0 or negative! All entries <= 0 -> Unbounded."

N023 · Your turn for a quick ratio test. Suppose an entering column has three rows: row S one has entry four and right hand side eighty; row S two has entry minus two and right hand side sixty; row S three has entry three and right hand side ninety. Which row leaves, and what is the minimum ratio?

> 1 C: "Learner Drill 1 (Ratio Test): s1 (a=4, RHS=80) | s2 (a=-2, RHS=60) | s3 (a=3, RHS=90)" · H: 12 s

N024 · Let us check together. First, skip row S two completely because minus two is negative. The trap is dividing sixty by minus two and picking a negative ratio as the smallest.

> 1 B: "Cross out row s2 (negative entry -> skipped)."

N025 · Now test the two positive rows. Row S one: eighty divided by four equals twenty. Row S three: ninety divided by three equals thirty. The smaller positive ratio is twenty, so row S one leaves the basis.

> 1 B: "s1: 80 ÷ 4 = 20 (MIN -> leaves) | s3: 90 ÷ 3 = 30."

N026 · Now back to Alka's Lucknow table for step five: building the new pivot row and clearing the other row. Never stare at the whole table — work one row at a time.

> 1 B: "Spotlight ONLY old row s1: [2, 1, 1, 0 | 100], pivot = 2."

N027 · First, replace row S one with our new X row by dividing every single number in old row S one by the pivot element two.

> 1 B: "Divide each cell by 2."

N028 · Under X, two divided by two is one. Under Y, one divided by two is zero point five. Under S one, zero point five again. Under S two, zero stays zero. And on the right hand side, one hundred divided by two is fifty.

> 1 B: "New x-row: [1, 0.5, 0.5, 0 | 50]."

N029 · Next, update row S two so its entry in the X column becomes zero. The rule is simple: new row equals old row minus its pivot column number times the new pivot row.

> 1 C: "Formula strip: New Row = Old Row - (Pivot Col Entry × New Pivot Row)."

N030 · Old row S two has one in the X column, so we simply subtract one times our new X row from old row S two, cell by cell.

> 1 B: "Spotlight ONLY old s2 [1, 2, 0, 1 | 110] minus 1 × new x [1, 0.5, 0.5, 0 | 50]."

N031 · One minus one is zero. Two minus zero point five is one point five. Zero minus zero point five is minus zero point five. One minus zero is one. And right hand side one hundred ten minus fifty equals sixty.

> 1 B: "New s2-row: [0, 1.5, -0.5, 1 | 60]."

N032 · Pause and see where we just landed. We are at X equals fifty, Y equals zero, and profit Z equals fifty times fifty, which is two thousand five hundred — and since Z is in thousand rupees, that is twenty five lakh rupees, the exact second corner of our graphical lesson.

> 1 G: "Corner check: Table 1 = corner (50, 0), Z = 2,500 (₹25 lakh)."

N033 · Now let us recompute the bottom Z minus C row for Table one. Our basic profit coefficients are now fifty for X and zero for S two.

> 1 B: "Spotlight ONLY Y column [0.5, 1.5] and bottom row z_j - c_j."

N034 · Check the Y column: fifty times zero point five equals twenty five, plus zero times one point five equals zero, so Z for Y is twenty five. Subtract C for Y, which is forty: twenty five minus forty equals minus fifteen.

> 1 B: "Y col: z_y = 50(0.5) + 0(1.5) = 25 -> z_y - c_y = 25 - 40 = -15."

N035 · Check the S one column: fifty times zero point five equals twenty five, minus zero equals plus twenty five. Under X it is zero, and under S two it is zero.

> 1 B: "Table 1 bottom row (z_j - c_j): [0, -15, +25, 0]."

N036 · Can we stop? No, because column Y still shows minus fifteen. That means every MSME loan we bring in still adds fifteen thousand rupees of net extra profit after freeing up credit hours.

> 1 G: "Highlight -15 under Y -> Y enters!"

N037 · So Y enters. Run the ratio test on column Y and the right hand side. Row X: fifty divided by zero point five equals one hundred. Row S two: sixty divided by one point five equals forty.

> 1 B: "Ratios: Row x -> 50 ÷ 0.5 = 100 | Row s2 -> 60 ÷ 1.5 = 40 (MIN -> leaves). Pivot = 1.5."

N038 · Forty is smaller than one hundred, so row S two leaves the basis, and one point five is our new pivot element.

> 1 G: "Box pivot element 1.5 at (row s2, col y)."

N039 · Build the new Y row by dividing every entry of row S two by one point five. Under X, zero stays zero. Under Y, one point five becomes one. Under S one, minus zero point five becomes minus one third. Under S two, one becomes two thirds. And on the right hand side, sixty becomes forty.

> 1 B: "New y-row: [0, 1, -1/3, 2/3 | 40]."

N040 · Now update row X: subtract zero point five times the new Y row from old row X. The right hand side: fifty minus half of forty, thirty. Under S one, the new Y row has minus one third, and subtracting a minus means adding. Zero point five is one half. Half of one third is one sixth. And one half plus one sixth is two thirds. Under S two: zero minus half of two thirds, which is minus one third.

> 1 B: "New x-row RHS: 50 - (0.5 × 40) = 50 - 20 = 30. Full new x-row: [1, 0, 2/3, -1/3 | 30]."

N041 · Now check the final bottom row Z minus C with basic profits fifty for X and forty for Y. Under X and Y we get zero and zero.

> 1 B: "Spotlight ONLY slack columns s1 [2/3, -1/3] and s2 [-1/3, 2/3]."

N042 · Under S one, multiply each row's profit by its fraction and add: fifty times two thirds is one hundred thirds, and forty times minus one third is minus forty thirds; together that leaves sixty thirds, which simplifies cleanly to plus twenty.

> 1 B: "s1: 50(2/3) + 40(-1/3) = (100 - 40) ÷ 3 = +20."

N043 · Under S two: fifty times minus one third is minus fifty thirds, plus forty times two thirds is eighty thirds, giving thirty thirds, which equals plus ten.

> 1 B: "s2: 50(-1/3) + 40(2/3) = (-50 + 80) ÷ 3 = +10."

N044 · Look at the entire bottom row: zero, zero, plus twenty, plus ten. Not a single negative number remains. That is the end test: we have reached the optimal table.

> 1 G: "Optimal Table 2 bottom row: [0, 0, +20, +10] >= 0 -> OPTIMAL!"

N045 · Read Alka's final answer straight off the right hand side: X equals thirty housing loans, Y equals forty MSME loans, and both S one and S two are zero. Now the total profit Z. Fifty times thirty is one thousand five hundred. Forty times forty is one thousand six hundred. Together that is three thousand one hundred. We count in thousand rupees, so that is thirty one lakh, matching our graph to the exact rupee.

> 1 B: "Final answer: x = 30, y = 40, s1 = 0, s2 = 0, Z = 3,100 (₹31.00 lakh)."

N046 · And that last row tells Alka one thing more. Look at plus twenty under S one and plus ten under S two. Those two numbers are the shadow prices.

> 1 C: "Shadow Price card: s1 -> ₹20,000 per extra credit hour | s2 -> ₹10,000 per extra audit hour."

N047 · What does a shadow price of twenty under S one tell Alka? If she arranges one extra credit officer hour next week, branch profit jumps by twenty thousand rupees. And one extra audit hour is worth ten thousand rupees.

> 1 B: "Duality cross-check: (20 × 100) + (10 × 110) = 2,000 + 1,100 = 3,100!"

N048 · Check it on your calculator: twenty times one hundred credit hours is two thousand, ten times one hundred ten audit hours is one thousand one hundred, and two thousand plus one thousand one hundred equals exactly three thousand one hundred. Every rupee of profit is accounted for by the value of the hours.

> 1 G: "Green tick on 3,100 duality match."

N048a · This cross-check has a name, duality. Every problem has a partner problem, called the dual. If the first one looks for the most profit, the partner looks for the least cost. Each of our hour limits gets a shadow-price variable in the partner problem, and our profit figures become its limits. And both give the same final figure.


> 1 C: "Duality: max profit ↔ min cost · limits ↔ variables · same final value"

N049 · Now your turn to practice the two remaining table skills: first, computing one new row, and second, reading a finished table.

> 1 C: "Learner Drill 2 (New Row Elimination)."

N050 · Jot down these two rows carefully as I read them. The columns are X one and X two, then S one and S two, then the right hand side. Our new pivot row for X one reads one and zero point five. Then zero point two five and zero. And at the end twenty. The old row S two reads three and five. Then zero and one. And at the end ninety. Compute the new S two row, and pause the video if you want a little extra time.

> 1 B: "Old s2: [3, 5, 0, 1 | 90] minus 3 × New pivot [1, 0.5, 0.25, 0 | 20]" · H: 32 s

N051 · Let us check each cell calmly. Multiply the new pivot row by three first: three, one point five, zero point seven five, zero, and sixty.

> 1 B: "3 × New pivot = [3, 1.5, 0.75, 0 | 60]."

N052 · Now subtract from old row S two: three minus three is zero; five minus one point five is three point five; zero minus zero point seven five is minus zero point seven five; one minus zero is one; and ninety minus sixty is thirty. Let us verify the right hand side: three times twenty is sixty, ninety minus sixty is thirty. Clean.

> 1 B: "New s2 row: [0, 3.5, -0.75, 1 | 30]."

N053 · Now try reading a finished final table, and pause the video if you need a moment. Basic variable X one equals twenty five earning forty thousand each, and X two equals fifteen earning thirty thousand each. The bottom Z minus C row shows zero under X one and X two, plus fifteen under S one, and plus eight under S two. Is this table optimal, what is total profit Z, and what is one extra hour of resource one worth?

> 1 C: "Learner Drill 3 (Read Final Table): x1 = 25 (c=40), x2 = 15 (c=30), z_j - c_j = [0, 0, +15, +8]" · H: 30 s

N054 · Let us check. First, every Z minus C entry is zero or positive so the table is optimal. Second, press forty times twenty five to get one thousand and thirty times fifteen to get four hundred fifty; add them to get one thousand four hundred fifty — in thousand rupees, that is fourteen point five lakh rupees. Third, the shadow price under S one is fifteen — so one extra hour of resource one is worth fifteen thousand rupees.

> 1 B: "Solution: Optimal (all >= 0) | Z = 1,000 + 450 = 1,450 (₹14.50 lakh) | Shadow price s1 = ₹12k."

N054a · Before we go to a full bank case, one more thing about a finished table. It can carry a special message, and past exams test three of them.


> 1 C: "Three messages in the final table"

N054b · One. An artificial variable is still in the basis, with a value above zero. Then the limits fight each other. There is no feasible answer, and the problem is called infeasible.


> 1 C: "Artificial variable still there → infeasible"

N054c · Two. A variable outside the basis shows zero in the last row. Then another plan gives the same profit. We have more than one best answer, or multiple optimal solutions.


> 1 C: "Zero under a non-basic variable → multiple optimal solutions"

N054d · Three. A variable is in the basis, but its value is zero. This is called degeneracy. It comes when two rows tie in the ratio test.


> 1 C: "Basic variable = 0 → degenerate (tie in the ratio test)"

N055 · That covers every simplex rule and special table message — now let us test them step by step at a new bank with five exam-style questions.

> 1 S: "Capstone Case Study: Nagavali Bank, Srikakulam."

N056 · This is Nagavali Bank in Srikakulam. Branch manager Srinivas, credit officer Kavitha, and audit officer Ramesh are allocating weekly hours between crop loan batches X one, earning sixty thousand rupees each, and farm equipment loan batches X two, earning forty four thousand rupees each.

> 1 C: "Srikakulam Case: Max Z = 60x1 + 45x2 (₹ thousand)."

N057 · Field inspection hours are capped at eighty: four X one plus two X two less than or equal to eighty. Credit appraisal hours are capped at ninety: three X one plus five X two less than or equal to ninety. Both X one and X two are zero or more.

> 1 B: "Constraints: Inspection 4x1 + 2x2 <= 80 | Appraisal 3x1 + 5x2 <= 90."

N058 · Question one: write both constraints in standard simplex form using slack variables S one and S two, and state their coefficients in the objective function Z.

> 1 C: "Case Q1: Convert to standard form with slack variables s1, s2 and give their Z coefficients" · H: 12 s

N059 · Let us check question one. Four X one plus two X two plus S one equals eighty, and three X one plus five X two plus S two equals ninety. Both S one and S two carry coefficient zero in Z because unused hours earn nothing.

> 1 B: "Q1 Answer: 4x1 + 2x2 + s1 = 80; 3x1 + 5x2 + s2 = 90; Z = 60x1 + 45x2 + 0s1 + 0s2."

N060 · Question two: in the initial table at the origin, the Z minus C row shows minus sixty under X one, minus forty four under X two, zero under S one, and zero under S two. Which variable enters the basis?

> 1 C: "Case Q2: z_j - c_j = [-60, -44, 0, 0] -> Which variable enters?" · H: 8 s

N061 · Minus sixty is the most negative entry in Z minus C, so X one — crop loan batches — enters the basis.

> 1 B: "Q2 Answer: x1 enters (most negative z_j - c_j = -60)."

N062 · Question three: in the entering X one column, row S one has entry four with right hand side eighty, and row S two has entry three with right hand side ninety. Compute both ratios, name the departing variable, and identify the pivot element.

> 1 C: "Case Q3: Pivot col x1 -> s1 (4, RHS 80), s2 (3, RHS 90) -> Find ratios, departing variable, pivot" · H: 12 s

N063 · Divide eighty by four to get twenty for row S one. Divide ninety by three to get thirty for row S two. Since twenty is smaller than thirty, row S one departs the basis, and the pivot element is four.

> 1 B: "Q3 Answer: Ratios 20 vs 30 -> s1 departs; pivot element = 4."

N064 · Question four: pivoting on four — with old right hand sides eighty and ninety, entry three in row S two, and sixty thousand profit per crop batch — find the new right hand side of row X one, the new right hand side of row S two, and total profit Z after iteration one.

> 1 C: "Case Q4: Find new x1 RHS, new s2 RHS, and Z after Iteration 1" · H: 35 s

N065 · First, new X one right hand side: eighty divided by pivot four equals twenty. Second, new S two right hand side: old ninety minus three times twenty, which is ninety minus sixty, equals thirty. Third, total profit Z: sixty times twenty equals one thousand two hundred — in thousand rupees, that is twelve lakh rupees.

> 1 B: "Q4 Answer: x1 RHS = 80 ÷ 4 = 20 | s2 RHS = 90 - 3(20) = 30 | Z = 60 × 20 = 1,200 (₹12.00 lakh)."

N066 · Twelve lakh after one step, and the table can still improve.

> 1 G: "Tick on Q4 answers."

N067 · Question five, the final step: suppose a later table reaches Z minus C equal to zero under X one, zero under X two, plus twelve under S one, and plus four under S two. Is this table optimal, and what do plus twelve and plus four tell Srinivas about hiring extra staff hours?

> 1 C: "Case Q5: z_j - c_j = [0, 0, +12, +4] -> Optimal? What do +12 and +4 mean?" · H: 16 s

N068 · Every Z minus C value is zero or positive, so the table is optimal. Plus twelve under S one means one extra field inspection hour adds twelve thousand rupees; plus four under S two means one extra appraisal hour adds four thousand. So if Srinivas can add hours at only one desk, he adds them at inspection.

> 1 B: "Q5 Answer: Optimal! Shadow prices -> ₹12k/hr for inspection (s1), ₹4k/hr for appraisal (s2)."

N069 · That closes our linear programming pair. To wrap up today before simulation in our final Module A class, take this quick check home with you.

> 1 C: "Homework card (A22b): Entering column has a1 = -2 (RHS = 40) and a2 = +5 (RHS = 100). Which row leaves, and what is the minimum ratio?"

> 1 M: centre "Simplex Method" · "Standard Form: <= adds slack S, profit 0; >= subtracts surplus, adds artificial variable; = constraint adds artificial variable; Initial table starts at origin (0,0)" · "Entering Variable: Z-C row, most negative enters; Z-C optimal when all >= 0; C-Z row, largest positive enters; C-Z optimal when all <= 0" · "Leaving Row Ratio: Ratio = RHS / positive key entry; Smallest positive ratio leaves basis; Skip zero or negative entries (trap); All entries <= 0 means unbounded" · "Pivot and Update: New pivot row = Old / pivot; Other row = Old minus coeff*new; Zero out rest of key column" · "Optimal and Shadow Price: Shadow price sits under slack column; Extra profit per extra resource unit (trap); Unused resource gives zero shadow price; Dual gives the same Z" · "Messages: artificial left in basis = infeasible; Zero under a non-basic = many optima; Zero RHS = degenerate; Big M punishes artificials"

N070 · In a simplex maximisation table where the entering column has entries minus two with right hand side forty, and plus five with right hand side one hundred, which row leaves the basis and what is the minimum ratio?

> 1 C: "Keep homework card visible."

N071 · Bring the answer along. Next time the numbers stop standing still, and we let chance run the counter for a day.

> 1 S: "Closing card: Next up — Lesson A23 (Simulation)."
