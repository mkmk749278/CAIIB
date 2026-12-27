# A22 · "Four Corners, One Best Mix: Linear Programming with a Graph" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A22_r1.md`), corrected by Claude; every sum checked · blind listening r1: 7.5 / 8 / 9 / 8.5, fixed; r2: 9 / 8.5 / 9 / 9 · second listen before recording, 27 Dec 2026, r9: 8 / 8 / 9.5 / 9, mended
- Syllabus: A8.1. Facts with opened sources: `gemini_ABM_SCRIPT_A22_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Kshipra Bank, Ujjain: Devendra, Meenakshi, Harsh.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Welcome back — before we step into Monday morning's loan desk, let us quickly check the exponential smoothing homework from last time.

> 1 S: "Opening board: ABM Lesson A22 — Linear Programming with a Graph. C Warm-up card: A21 Homework check."

N002 · May actual branch deposits were two hundred crore rupees, May forecast was one hundred ninety crore rupees, and the smoothing constant alpha was zero point two zero.

> 1 B: "Board: Actual = 200 cr, Forecast = 190 cr, alpha = 0.20."

N003 · Take the gap between actual and forecast: two hundred minus one hundred ninety equals ten crore. Multiply ten by zero point two zero to get two crore, and add that to one hundred ninety. Your June forecast is one hundred ninety two crore rupees.

> 1 B: "Step: 190 + (0.20 × 10) = 192.00 crore (check: 0.20 × 200 + 0.80 × 190 = 40 + 152 = 192)."

N004 · Monday morning at Gomti Bank, Lucknow. Kalpana has called Alka with one question: what is the best your branch can earn this week?

> 1 S: "Gomti Bank, Lucknow — Alka, Dheeraj, Farooq reviewing weekly staff capacity."

N005 · This week, credit officer Dheeraj and his team have exactly one hundred credit officer hours available, and operations officer Farooq's audit desk has exactly one hundred ten audit hours available.

> 1 C: "Capacity card: Credit officer hours <= 100 | Audit hours <= 110."

N006 · Alka's branch can process two loan products. Housing loans earn fifty thousand rupees per file after direct costs — which the papers call its contribution. Micro, small, and medium enterprise loans — or MSME loans — earn forty thousand rupees per file.

> 1 C: "Product card: Housing Loan (x) = ₹50,000 net | MSME Loan (y) = ₹40,000 net."

N007 · Each housing loan needs two credit officer hours and one audit hour. Each MSME loan needs one credit officer hour and two audit hours. Alka asks Dheeraj: which mix of housing and MSME loans earns the highest total profit without breaking either hour limit?

> 1 B: "Compact 4-row table: Housing (x): 2 credit hrs, 1 audit hr, ₹50k | MSME (y): 1 credit hr, 2 audit hrs, ₹40k | Limit: 100 credit hrs, 110 audit hrs."

N008 · Guessing mixes by trial and error wastes half the morning. Linear programming gives Alka the exact highest profit mix in three minutes on a simple flat graph.

> 1 G: "Highlight: Linear Programming — Graphical Method."

N009 · Every such problem is built from three pieces.

> 1 C: "Three building blocks card: (1) Decision variables, (2) Objective function, (3) Constraints."

N010 · Piece one is what we decide: the decision variables. Let X be the number of housing loans, and let Y be the number of MSME loans processed this week.

> 1 B: "Write: x = Housing Loans, y = MSME Loans."

N011 · Notice one commonsense rule: a branch cannot sanction minus five loans. So X must be zero or more, and Y must be zero or more. We call this the non-negativity constraint, and it keeps our graph strictly inside the top right quadrant.

> 1 B: "Write: x >= 0, y >= 0 (Non-negativity -> Quadrant I only)."

N012 · Piece two is what we want: the objective function. Alka wants to maximise total net contribution Z, in thousand rupees, equal to fifty X plus forty Y.

> 1 B: "Write: Maximise Z = 50x + 40y (₹ thousand)."

N013 · Piece three is what limits us: the constraints. These are straight line equations or inequalities caused by limited resources like hours, capital, or manpower.

> 1 B: "Write constraints: Credit hrs 2x + y <= 100 | Audit hrs x + 2y <= 110."

N014 · For credit hours, two hours per housing loan plus one hour per MSME loan cannot exceed one hundred. So two X plus Y is less than or equal to one hundred.

> 1 G: "Highlight: 2x + y <= 100."

N015 · For audit hours, one hour per housing loan plus two hours per MSME loan cannot exceed one hundred ten. So X plus two Y is less than or equal to one hundred ten.

> 1 G: "Highlight: x + 2y <= 110."

N016 · One check that past papers have asked. In a standard maximisation problem with resource caps, constraints use the less than or equal to sign. And remember: a target like achieving two hundred lakh in sales is an objective, not a constraint.

> 1 C: "Exam note: Maximisation resource caps use <= | Sales target = objective, not constraint | Parameters are known and deterministic."

N017 · Now how do we draw those two constraints on a graph? Every straight line needs just two anchor points: where it cuts the horizontal X axis, and where it cuts the vertical Y axis.

> 1 C: "Step 1 card: Drawing boundary lines via intercepts."

N018 · A trap that many fall into. To find where a line meets the X axis, put Y equal to zero, never X equal to zero.

> 1 G: "Red warning: X-intercept -> set y = 0! Y-intercept -> set x = 0!"

N019 · Before we draw Alka's bigger Lucknow numbers, let us test that rule on a small line from a past paper: five X plus two Y greater than or equal to thirty. Turn it into an equals line: five X plus two Y equals thirty.

> 1 B: "Example: 5x + 2y = 30."

N020 · To find the X intercept, put Y as zero. That leaves five X equals thirty. Divide thirty by five, and the X intercept is six. To find the Y intercept, put X as zero. That leaves two Y equals thirty. Divide thirty by two, and the Y intercept is fifteen.

> 1 B: "X-intercept (y=0): 30 ÷ 5 = 6 -> (6, 0) | Y-intercept (x=0): 30 ÷ 2 = 15 -> (0, 15)."

N021 · Try one quick intercept drill yourself. For the line three X plus four Y equals thirty, find both the X intercept and the Y intercept.

> 1 C: "Learner drill: 3x + 4y = 30 -> Find x-intercept and y-intercept" · H: 10 s

N022 · Put Y as zero: thirty divided by three equals ten, so the X intercept is ten. Put X as zero: thirty divided by four equals seven point five, so the Y intercept is seven point five.

> 1 B: "Solution: x-int = 30 ÷ 3 = 10 -> (10, 0) | y-int = 30 ÷ 4 = 7.5 -> (0, 7.5)."

N023 · Now let us draw Alka's two Lucknow lines. Line one is two X plus Y equals one hundred. Put Y as zero: one hundred divided by two gives fifty, so it hits the X axis at fifty comma zero. Put X as zero: Y equals one hundred, so it hits the Y axis at zero comma one hundred.

> 1 B: "Plot Line 1: 2x + y = 100 through (50, 0) and (0, 100)."

N024 · Line two is X plus two Y equals one hundred ten. Put Y as zero: X equals one hundred ten, so it hits the X axis at one hundred ten comma zero. Put X as zero: one hundred ten divided by two gives fifty five, so it hits the Y axis at zero comma fifty five.

> 1 B: "Plot Line 2: x + 2y = 110 through (110, 0) and (0, 55)."

N025 · Next, which side of each line do we shade? Test the origin, zero comma zero. For line one, zero plus zero is zero, which is less than one hundred. That is true, so we shade toward the origin.

> 1 B: "Shade below Line 1 (toward origin)."

N026 · For line two, zero plus zero is zero, which is less than one hundred ten. That is also true, so we shade toward the origin again.

> 1 B: "Shade below Line 2 (toward origin)."

N027 · The shaded overlap that obeys both hour limits and stays in the top right quadrant is called the feasible region. Every point inside or on its border is a valid loan mix that Alka's team can actually deliver.

> 1 G: "Highlight shaded quadrilateral feasible region."

N028 · Now comes the biggest time saver in linear programming. You do not need to test a single point strictly inside the shaded area. Because both the profit formula and the walls are straight lines, the best mix always sits at a corner, also called an extreme point.

> 1 C: "Fundamental Theorem card: Optimal solution ALWAYS lies at a corner (extreme) point — never strictly inside."

N029 · Alka's shaded area forms a four-sided shape, and three of its corners sit right on the axes: zero comma zero, fifty comma zero, and zero comma fifty five — because one hundred ten comma zero breaks the credit hour cap, and zero comma one hundred breaks the audit hour cap.

> 1 B: "Circle 3 axis corners: (0,0), (50,0), (0,55)."

N030 · We only need the fourth corner, where line one and line two cross each other. Let us solve two X plus Y equals one hundred and X plus two Y equals one hundred ten by taking one from the other.

> 1 B: "Solve intersection of 2x + y = 100 and x + 2y = 110."

N031 · Double every term of line one so the Y terms match: four X plus two Y equals two hundred. Now subtract line two, X plus two Y equals one hundred ten, from it.

> 1 B: "Step 1: (4x + 2y = 200) - (x + 2y = 110) -> 3x = 90."

N032 · Four X minus one X leaves three X, the two Y terms cancel out, and two hundred minus one hundred ten leaves ninety. Divide ninety by three on your calculator: X equals thirty housing loans.

> 1 B: "Step 2: 90 ÷ 3 = 30 -> x = 30."

N033 · Plug X equals thirty back into line one: two times thirty is sixty. Subtract sixty from one hundred, and Y equals forty MSME loans. Let us check line two as a double check: thirty plus two times forty is thirty plus eighty, which equals one hundred ten.

> 1 B: "Step 3: y = 100 - 60 = 40. Check Line 2: 30 + 2(40) = 110. Corner = (30, 40)."

N034 · Now let us test Alka's profit formula, Z equals fifty X plus forty Y, at all four corners using a basic calculator.

> 1 B: "Corner evaluation table (4 rows): Z = 50x + 40y (₹ thousand)."

N035 · Corner one, zero comma zero: zero profit. Corner two, fifty comma zero: press fifty times fifty to get two thousand five hundred — and since Z is in thousand rupees, that is twenty five lakh rupees.

> 1 B: "Row 1: (0,0) -> 0 | Row 2: (50,0) -> 50 × 50 = 2,500 (₹25.00 lakh)."

N036 · Corner three, zero comma fifty five: press forty times fifty five, equals two thousand two hundred. We count in thousand rupees, so that is twenty two lakh rupees.

> 1 B: "Row 3: (0,55) -> 40 × 55 = 2,200 (₹22.00 lakh)."

N037 · Corner four, thirty comma forty: press fifty times thirty, equals one thousand five hundred. Note that down. Next press forty times forty, equals one thousand six hundred. Now add one thousand five hundred plus one thousand six hundred, equals three thousand one hundred thousand, or thirty one lakh rupees.

> 1 B: "Row 4: (30,40) -> 50 × 30 = 1,500; 40 × 40 = 1,600; 1,500 + 1,600 = 3,100 (₹31.00 lakh — BEST)."

N038 · Both hour limits are used completely, and Alka reports to Kalpana that thirty housing loans and forty MSME loans earn the maximum thirty one lakh rupees.

> 1 G: "Green tick on (30, 40) -> ₹31.00 lakh."

N039 · Picture one extra term that past exams ask about: the isoprofit line. An isoprofit line is simply a straight line connecting all loan mixes that earn the same profit. As you slide that parallel line outward away from the origin, the very last corner it touches is thirty comma forty.

> 1 B: "Dashed parallel isoprofit line 50x + 40y = 3,100 touching (30, 40)."

N040 · Your turn, from start to finish.

> 1 C: "Learner Max-Profit Sum card: Maximise Z = 30x + 20y (₹ thousand) s.t. Appraisal 2x + y <= 80, Docs x + y <= 50, x, y >= 0"

N041 · A branch earns thirty thousand rupees on each gold loan batch X, and twenty thousand rupees on each personal loan batch Y. Appraisal hours limit two X plus Y to at most eighty, and documentation hours limit X plus Y to at most fifty. Find the four corners and the maximum profit Z. This one is long, so stop the video if you need to.

> 1 C: "Work it out" · H: 20 s

N042 · Let us check your work step by step. First, the intercepts. For two X plus Y equals eighty, putting Y as zero gives X equals forty, and putting X as zero gives Y equals eighty.

> 1 B: "Line 1 intercepts: (40, 0) and (0, 80)."

N043 · For X plus Y equals fifty, putting Y as zero gives X equals fifty, and putting X as zero gives Y equals fifty. So the axis corners of the shaded overlap are zero comma zero, forty comma zero, and zero comma fifty.

> 1 B: "Line 2 intercepts: (50, 0) and (0, 50). Axis corners: (0,0), (40,0), (0,50)."

N044 · Notice why fifty comma zero and zero comma eighty are left out: fifty comma zero breaks the appraisal cap of eighty hours, and zero comma eighty breaks the documentation cap of fifty hours. The common slip is testing an outer intercept like fifty comma zero that violates the other constraint.

> 1 G: "Warning: Outer intercepts (50,0) and (0,80) are OUTSIDE the feasible region!"

N045 · Now find the intersection of two X plus Y equals eighty and X plus Y equals fifty. Subtract the second equation straight from the first: two X minus X gives X, Y minus Y cancels, and eighty minus fifty equals thirty.

> 1 B: "Intersection: (2x + y = 80) - (x + y = 50) -> x = 30."

N046 · Plug X equals thirty into X plus Y equals fifty, so Y equals twenty. Double check in the first line: two times thirty is sixty, plus twenty equals eighty, so both limits hold.

> 1 B: "y = 50 - 30 = 20 -> Corner (30, 20). Check: 2(30) + 20 = 80."

N047 · Now test Z equals thirty X plus twenty Y at all four corners. Zero comma zero gives zero. Forty comma zero gives thirty times forty, which is one thousand two hundred. Zero comma fifty gives twenty times fifty, which is one thousand.

> 1 B: "Table: (0,0) -> 0 | (40,0) -> 1,200 | (0,50) -> 1,000."

N048 · At thirty comma twenty: press thirty times thirty to get nine hundred. Press twenty times twenty to get four hundred. Add nine hundred plus four hundred to get one thousand three hundred thousand, or thirteen lakh rupees.

> 1 B: "(30,20) -> 30 × 30 = 900; 20 × 20 = 400; 900 + 400 = 1,300 (₹13.00 lakh — OPTIMAL)."

N049 · That beats one thousand two hundred and one thousand. So thirty gold loan batches and twenty personal loan batches earn the top thirteen lakh rupees.

> 1 G: "Tick on (30, 20) -> ₹13.00 lakh."

N050 · Now let us flip the problem around. Not every banking decision is about maximising profit. Often, a branch manager has to meet minimum targets at the smallest possible cost.

> 1 S: "Section 2: Cost Minimisation with At-Least (>=) Constraints."

N051 · Farooq needs to run a local deposit campaign using radio spots X, costing four thousand rupees each, and digital ads Y, costing five thousand rupees each. He wants to minimise total cost C equals four X plus five Y, in thousand rupees.

> 1 C: "Min-Cost card: Minimise C = 4x + 5y (₹ thousand)."

N052 · Kalpana sets two strict minimum floors. First, local reach: two X plus Y must be at least twenty, so greater than or equal to twenty. Second, walk-in leads: X plus three Y must be at least twenty five, so greater than or equal to twenty five. And both X and Y are zero or more.

> 1 B: "Constraints: Reach 2x + y >= 20 | Leads x + 3y >= 25 | x, y >= 0."

N053 · Notice the sign change: minimum requirements use greater than or equal to. Let us find the intercepts of both lines.

> 1 B: "Step 1: Intercepts of both boundary lines."

N054 · For two X plus Y equals twenty: put Y as zero to get X equals ten; put X as zero to get Y equals twenty. For X plus three Y equals twenty five: put Y as zero to get X equals twenty five; put X as zero and divide twenty five by three to get eight point three three.

> 1 B: "Line 1: (10, 0) & (0, 20) | Line 2: (25, 0) & (0, 8.33)."

N055 · Now test the origin zero comma zero. Zero is NOT greater than or equal to twenty, and zero is NOT greater than or equal to twenty five. So we shade away from the origin, upward and to the right.

> 1 B: "Shade above/right of BOTH lines -> open feasible region bounded from below."

N056 · Follow the bottom edge of this open shaded region. It has three corners: on the Y axis, zero comma twenty, because zero comma eight point three three fails the reach floor; on the X axis, twenty five comma zero, because ten comma zero fails the leads floor; and in the middle, where the two lines cross.

> 1 B: "Circle the 3 lower corners: (0, 20), (25, 0), and the intersection."

N057 · Let us solve the intersection of two X plus Y equals twenty and X plus three Y equals twenty five. Multiply the second equation by two: two X plus six Y equals fifty.

> 1 B: "Step 2: 2 × (x + 3y = 25) -> 2x + 6y = 50."

N058 · Subtract line one, two X plus Y equals twenty, from two X plus six Y equals fifty. Two X cancels, six Y minus Y leaves five Y, and fifty minus twenty leaves thirty. Divide thirty by five: Y equals six digital ads.

> 1 B: "(2x + 6y = 50) - (2x + y = 20) -> 5y = 30 -> y = 6."

N059 · Plug Y equals six into two X plus Y equals twenty: twenty minus six is fourteen; fourteen divided by two gives X equals seven radio spots. Check line two: seven plus three times six is seven plus eighteen, which equals twenty five — right on the floor.

> 1 B: "x = (20 - 6) ÷ 2 = 7 -> Corner (7, 6). Check: 7 + 3(6) = 25."

N060 · Now evaluate total cost C equals four X plus five Y at all three corners, looking for the smallest number.

> 1 B: "Cost table (3 rows): C = 4x + 5y (₹ thousand)."

N061 · At zero comma twenty: five times twenty equals one hundred thousand rupees. At twenty five comma zero: four times twenty five also equals one hundred thousand rupees.

> 1 B: "(0, 20) -> 100 | (25, 0) -> 100."

N062 · At seven comma six: press four times seven to get twenty eight. Press five times six to get thirty. Add twenty eight plus thirty, equals fifty eight thousand rupees.

> 1 B: "(7, 6) -> 4 × 7 = 28; 5 × 6 = 30; 28 + 30 = 58 (₹58,000 — MINIMUM)."

N063 · Seven radio spots and six digital ads, saving Farooq forty two thousand rupees compared to using only radio or only digital ads.

> 1 G: "Green tick on (7, 6) -> ₹58,000."

N064 · The graph can also end in three other ways, and theory questions ask their names.

> 1 C: "Special Graphical Results Card (3 outcomes): (1) Many answers (Multiple optimal), (2) No answer (Infeasible), (3) No limit (Unbounded)."

N065 · Result one: many answers, called multiple optimal solutions. This happens when your same-profit or same-cost line runs parallel to a fully used limit wall, so two neighbouring corners tie for the best value, and every mix along the edge between them is equally optimal.

> 1 B: "Diagram 1: Objective line parallel to edge -> tie between two adjacent corners."

N066 · Result two: no answer, called an infeasible problem. This happens when the shaded constraint regions do not overlap at all, leaving an empty feasible region because two rules contradict each other.

> 1 B: "Diagram 2: Disjoint shaded regions -> no overlap -> Infeasible."

N067 · Result three: no limit, called an unbounded solution. This happens when the feasible region opens outward forever in the direction of higher profit, so Z can grow without limit — which in real banking always signals a missing resource cap or a formulation mistake.

> 1 B: "Diagram 3: Open region in Max direction -> Unbounded."

N068 · Keep two quick limits of the graph method in mind too. First, a flat graph has only two axes, X and Y, so whenever a bank has three or more loan products, the graphical method cannot be used and you must switch to the simplex method, which we will learn in our very next class.

> 1 C: "Boundary note 1: 2 variables -> Graphical Method | 3+ variables -> Simplex Method (A22b)."

N069 · Second, before our practice case, past exams also ask about one special linear programming problem called the assignment problem: matching an equal number of officers to jobs, one officer per job, in a square cost table to keep total cost or time as low as possible, using the Hungarian method.

> 1 C: "Boundary note 2 (Dec 2026 PYQ): Assignment Problem = n×n square matrix, 1-to-1 matching (1 officer -> 1 task), solved by Hungarian Method."

N069a · Let us do a small one. Three officers and three jobs. Alka's table shows the hours. Officer one: nine, two, seven. Officer two: six, four, three. Officer three: five, eight, one.


> 1 B: "Hours · Officer 1: 9, 2, 7 · Officer 2: 6, 4, 3 · Officer 3: 5, 8, 1"

N069b · Step one, go row by row. In each row, find the smallest number and take it away from the whole row. Row one drops by two. Row two drops by three. Row three drops by one. Now every row has a zero.


> 1 B: "Row step · 7, 0, 5 · 3, 1, 0 · 4, 7, 0"

N069c · Step two, do the same column by column. Only the first column has no zero. Its smallest number now is three. Subtract three from each entry there, and four, zero and one are left. Now see where the zeros stand. Officer one has a zero at job two. Officer two has zeros at jobs one and three. Officer three has a zero at job three.


> 1 B: "Column step · 4, 0, 5 · 0, 1, 0 · 1, 7, 0"

N069d · Step three, cover all the zeros with as few straight lines as you can. If the number of lines equals the number of officers, you can assign. Here it takes three lines for three officers. So who gets which job? Choose zeros, one in each row, and one in each column.


> 1 B: "3 officers = 3 lines → assign at the zeros" · H: 18 s

N069e · Officer one takes job two, officer two takes job one, and officer three takes job three. Now go back to the first table for the hours: two, six and one. Nine hours in all.


> 1 G: "1 → job 2 · 2 → job 1 · 3 → job 3 · total 2 + 6 + 1 = 9 hours"

N069f · And if the lines are fewer than the officers? Take the smallest number that no line covers. Subtract that smallest uncovered number from every uncovered cell, and add it wherever two lines cross. Leave cells on a single line unchanged, and draw the lines again.


> 1 C: "Lines fewer than n: smallest uncovered number → subtract from uncovered, add at crossings, repeat"

N069g · Three exam rules on this from past papers: first, the table must be square, so if the numbers are unequal, add a dummy row or column of zeros. Each officer gets only one job. And if the table shows profits, subtract every number from the largest one first, then do the same steps.


> 1 C: "Square table (else dummy of zeros) · one officer, one job · profits: largest − each number first"

N070 · That wraps up our graphical method and the assignment problem — now let us test all of our linear programming steps at a new bank with five exam-style questions.

> 1 S: "Capstone Case Study: Kshipra Bank, Ujjain."

N071 · Welcome to Kshipra Bank in Ujjain. Branch manager Devendra, credit officer Meenakshi, and audit officer Harsh are planning next week's mix of gold loan batches X, earning sixty thousand rupees per batch, and vehicle loan batches Y, earning forty five thousand rupees per batch.

> 1 C: "Ujjain Case Data: Max Z = 60x + 45y (₹ thousand)."

N072 · Meenakshi has two strict weekly hour limits. Valuation desk hours allow at most one hundred twenty hours: three hours per gold batch plus two hours per vehicle batch. Legal desk hours allow at most eighty hours: one hour per gold batch plus two hours per vehicle batch. Both X and Y must be zero or more.

> 1 B: "Constraints: Valuation 3x + 2y <= 120 | Legal x + 2y <= 80 | x, y >= 0."

N073 · Question one: write both constraint inequalities and find the X intercept and Y intercept of the valuation line three X plus two Y equals one hundred twenty.

> 1 C: "Case Q1: Write constraints + find x- and y-intercepts of 3x + 2y = 120" · H: 15 s

N074 · Let us check question one. The two constraints are three X plus two Y less than or equal to one hundred twenty, and X plus two Y less than or equal to eighty. For the valuation line, put Y as zero: one hundred twenty divided by three gives X intercept forty. Put X as zero: one hundred twenty divided by two gives Y intercept sixty.

> 1 B: "Q1 Answer: 3x + 2y <= 120, x + 2y <= 80 | Valuation intercepts: (40, 0) and (0, 60)."

N075 · Question two: find the corner point where the valuation line three X plus two Y equals one hundred twenty crosses the legal line X plus two Y equals eighty.

> 1 C: "Case Q2: Find intersection of 3x + 2y = 120 and x + 2y = 80" · H: 20 s

N076 · Subtract the legal line straight from the valuation line because both already have two Y. Three X minus X leaves two X; one hundred twenty minus eighty leaves forty. Divide forty by two: X equals twenty gold loan batches.

> 1 B: "Q2 Step 1: (3x + 2y = 120) - (x + 2y = 80) -> 2x = 40 -> x = 20."

N077 · Plug X equals twenty into X plus two Y equals eighty: eighty minus twenty is sixty; sixty divided by two gives Y equals thirty vehicle loan batches. Double check in the valuation line: three times twenty is sixty, plus two times thirty which is sixty, equals one hundred twenty.

> 1 B: "Q2 Step 2: 2y = 60 -> y = 30. Corner = (20, 30). Check: 3(20) + 2(30) = 120."

N078 · Question three: compute total contribution Z equals sixty X plus forty five Y at all feasible corners — zero comma zero, forty comma zero, twenty comma thirty, and zero comma forty — and tell Devendra the highest earning mix.

> 1 C: "Case Q3: Evaluate Z = 60x + 45y at (0,0), (40,0), (20,30), (0,40)" · H: 35 s

N079 · Let us check every corner. Zero comma zero earns zero. Forty comma zero earns sixty times forty, which is two thousand four hundred thousand, or twenty four lakh rupees. Zero comma forty earns forty five times forty, which is one thousand eight hundred thousand, or eighteen lakh rupees.

> 1 B: "Q3 Table: (0,0) -> 0 | (40,0) -> 2,400 | (0,40) -> 1,800."

N080 · At twenty comma thirty: press sixty times twenty to get one thousand two hundred. Press forty five times thirty to get one thousand three hundred fifty. Add one thousand two hundred plus one thousand three hundred fifty to get two thousand five hundred fifty — in thousand rupees, that is twenty five point five lakh rupees.

> 1 B: "Q3 Optimal: (20, 30) -> 60 × 20 = 1,200; 45 × 30 = 1,350; Total = 2,550 (₹25.50 lakh)."

N081 · So twenty gold loan batches and thirty vehicle loan batches earn the maximum twenty five point five lakh rupees.

> 1 G: "Green tick on (20, 30) -> ₹25.50 lakh."

N082 · Question four: Harsh wants thirty gold batches and twenty vehicle batches — with valuation capped at three X plus two Y up to one hundred twenty and legal capped at X plus two Y up to eighty, is that mix inside the shaded region?

> 1 C: "Q4: 30 gold + 20 vehicle: inside the region?" · H: 15 s

N083 · No. The legal desk could do it: thirty plus forty is seventy hours. But the valuation desk needs three times thirty, plus two times twenty: one hundred thirty hours, and it has one hundred twenty. A mix must pass every limit, not only one.

> 1 B: "3 × 30 + 2 × 20 = 130 > 120 ✗ · legal 30 + 40 = 70 ✓"

N084 · Question five, the final twist: suppose vehicle loan contribution drops from forty five thousand to forty thousand rupees, so the objective becomes Z equals sixty X plus forty Y. Compute Z at forty comma zero and at twenty comma thirty, and name the special graphical result that appears.

> 1 C: "Case Q5: With Z = 60x + 40y, evaluate (40,0) and (20,30) and name the special outcome" · H: 20 s

N085 · At forty comma zero: sixty times forty equals two thousand four hundred. At twenty comma thirty: sixty times twenty is one thousand two hundred, plus forty times thirty which is one thousand two hundred, also equals two thousand four hundred.

> 1 B: "Q5 Calc: (40,0) -> 2,400 | (20,30) -> 1,200 + 1,200 = 2,400 (TIE!)."

N086 · Because the objective line sixty X plus forty Y now has the same slope as the valuation wall, the one that is fully used, three X plus two Y equals one hundred twenty, both corners tie at twenty four lakh rupees. That is multiple optimal solutions — every mix on the line segment between twenty comma thirty and forty comma zero earns the same twenty four lakh rupees.

> 1 G: "Q5 Answer: Multiple optimal solutions along the edge from (20,30) to (40,0)."

> 1 M: centre "Linear Programming Graph" · "Three LP Pieces: Decision variables X, Y >= 0; Objective function Z = profit/cost; Constraints use <= cap, >= floor" · "Plotting and Shading: Put Y=0 for X-intercept (trap); Put X=0 for Y-intercept; Test origin (0,0) to shade" · "Feasible Corners: Optimal sits at feasible corner point; Solve crossing walls for inner corner; Evaluate Z at every corner point; Isoprofit line slides to farthest corner" · "Three Special Outcomes: Multiple optimal when Z parallels wall; Infeasible when shaded regions never overlap; Unbounded when region opens, missing cap" · "Method Boundaries: Graphical method handles 2 variables only (trap); 3+ variables need Simplex method; Assignment problem uses Hungarian method"

N087 · Homework, for the simplex method. Devendra makes ten gold batches and thirty vehicle batches. His legal desk had eighty hours: one hour for a gold batch, two for a vehicle batch. How many legal hours stay unused?

> 1 C: "Homework card (A22): (1) Why can't graphical method solve 4 products (x1, x2, x3, x4)? (2) What happens to a <= constraint when converted into an = equation?"

N088 · Keep the number: next time those unused hours get a name, and a column of their own. Walk to the corners first, always.

> 1 S: "Closing card: Next up — Lesson A22b (Linear Programming: Simplex Method)."
