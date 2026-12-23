# A22 · "Four Corners, One Best Mix: Linear Programming with a Graph" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 1 draft following ABM_SCRIPT_RULES.md + model_script_B05.md + model_script_A02.md + gemini_ABM_PLAN_A_r1_part3.md §A22

- Plan: gemini_ABM_PLAN_A_r1_part3.md §A22 + bank.csv A8.1 (and mis-tagged A7.1/A7.3 LP rows). Course order: A21 → A22 → A22b.

- Syllabus: A8.1 (Graphic Approach — decision variables, objective function, linear constraints, non-negativity, x- and y-intercepts, feasible region, extreme/corner points, isoprofit/isocost line, maximisation with `<=`, minimisation with `>=`, special results: multiple optimal, infeasible, unbounded, 3+ variables -> Simplex, and 1-line note on Assignment Problem).

- Facts & Proof: from_gemini_ABM_SCRIPT_A22_r1_part2.md (verified against opened IGNOU eGyanKosh Unit-5 Graphical Method & Unit-5 Assignment Problems). Sums: all worked sums and Bhopal 5-Q case verified twice in Python on the basic 8-function exam calculator (+ − × ÷ % √, no brackets, no x²).

- Story: Gomti Bank, Lucknow branch (illustrative), continuing with Alka (Branch Manager, she), Dheeraj (Credit Officer, he), Farooq (Operations Officer, he), and Kalpana (Regional Credit Head, she). Capstone 5-question case uses fresh faces at Narmada Bank, Bhopal: Devendra (Branch Manager), Meenakshi (Credit Officer), and Harsh (Audit Officer).

- Holds: checks and calculations placed strictly inside `> ...` cues; zero spoken digits; zero bold in spoken lines; zero banned phrases.

- Cue sheet: S scene · N note · G glow · C card · B board mark · H hold.

---

## Warm-up

N001 · Good to have you back in class, officers. Let us first clear the quick smoothing sum we left at the end of our last session.

> S Opening board: ABM Lesson A22 — Linear Programming with a Graph. C Warm-up card: A21 Homework check.

N002 · May actual branch deposits were two hundred crore rupees, May forecast was one hundred ninety crore rupees, and the smoothing constant alpha was zero point two zero.

> B Board: Actual = 200 cr, Forecast = 190 cr, alpha = 0.20.

N003 · Take the gap between actual and forecast: two hundred minus one hundred ninety equals ten crore. Multiply ten by zero point two zero to get two crore, and add that to one hundred ninety. Your June forecast is one hundred ninety two crore rupees.

> B Step: 190 + (0.20 × 10) = 192.00 crore (check: 0.20 × 200 + 0.80 × 190 = 40 + 152 = 192).

N004 · Now let us walk into Gomti Bank in Lucknow on a busy Monday morning. Regional credit head Kalpana has just called branch manager Alka with a classic banking puzzle.

> S Gomti Bank, Lucknow — Alka, Dheeraj, Farooq reviewing weekly staff capacity.

N005 · This week, credit officer Dheeraj and his team have exactly one hundred credit officer hours available, and operations officer Farooq's audit desk has exactly one hundred ten audit hours available.

> C Capacity card: Credit officer hours <= 100 | Audit hours <= 110.

N006 · Alka's branch can process two loan products: housing loans, earning a net contribution of fifty thousand rupees per file, and micro, small, and medium enterprise loans, or MSME loans, earning forty thousand rupees per file.

> C Product card: Housing Loan (x) = ₹50,000 net | MSME Loan (y) = ₹40,000 net.

N007 · Each housing loan needs two credit officer hours and one audit hour. Each MSME loan needs one credit officer hour and two audit hours. Alka asks Dheeraj: which mix of housing and MSME loans earns the highest total profit without breaking either hour limit?

> B Compact 4-row table: Housing (x): 2 credit hrs, 1 audit hr, ₹50k | MSME (y): 1 credit hr, 2 audit hrs, ₹40k | Limit: 100 credit hrs, 110 audit hrs.

N008 · Guessing mixes by trial and error wastes half the morning. Linear programming gives Alka the exact highest profit mix in three minutes on a simple flat graph.

> G Highlight: Linear Programming — Graphical Method.

N009 · Let us build the model cleanly from three simple pieces that every linear programming problem must have.

> C Three building blocks card: (1) Decision variables, (2) Objective function, (3) Constraints.

N010 · Piece one is what we decide: the decision variables. Let X be the number of housing loans, and let Y be the number of MSME loans processed this week.

> B Write: x = Housing Loans, y = MSME Loans.

N011 · Notice one commonsense rule: a branch cannot sanction minus five loans. So X must be zero or more, and Y must be zero or more. We call this the non-negativity constraint, and it keeps our graph strictly inside the top right quadrant.

> B Write: x >= 0, y >= 0 (Non-negativity -> Quadrant I only).

N012 · Piece two is what we want: the objective function. Alka wants to maximise total net contribution Z, in thousand rupees, equal to fifty X plus forty Y.

> B Write: Maximise Z = 50x + 40y (₹ thousand).

N013 · Piece three is what limits us: the constraints. These are straight line equations or inequalities caused by limited resources like hours, capital, or manpower.

> B Write constraints: Credit hrs 2x + y <= 100 | Audit hrs x + 2y <= 110.

N014 · For credit hours, two hours per housing loan plus one hour per MSME loan cannot exceed one hundred. So two X plus Y is less than or equal to one hundred.

> G Highlight: 2x + y <= 100.

N015 · For audit hours, one hour per housing loan plus two hours per MSME loan cannot exceed one hundred ten. So X plus two Y is less than or equal to one hundred ten.

> G Highlight: x + 2y <= 110.

N016 · Pause on one quick past exam check. In a standard maximisation problem with resource caps, constraints use the less than or equal to sign. And remember: a target like achieving two hundred lakh in sales is an objective, not a constraint.

> C Exam note: Maximisation resource caps use <= | Sales target = objective, not constraint | Parameters are known and deterministic.

N017 · Now how do we draw those two constraints on a graph? Every straight line needs just two anchor points: where it cuts the horizontal X axis, and where it cuts the vertical Y axis.

> C Step 1 card: Drawing boundary lines via intercepts.

N018 · Here is a trap that trips officers every single exam cycle. To find where a line meets the X axis, put Y equal to zero, never X equal to zero.

> G Red warning: X-intercept -> set y = 0! Y-intercept -> set x = 0!

N019 · Let us check that on a quick past exam line right now. Take five X plus two Y greater than or equal to thirty. Turn it into an equals line: five X plus two Y equals thirty.

> B Example: 5x + 2y = 30.

N020 · To find the X intercept, put Y as zero. That leaves five X equals thirty. Divide thirty by five, and the X intercept is six. To find the Y intercept, put X as zero. That leaves two Y equals thirty. Divide thirty by two, and the Y intercept is fifteen.

> B X-intercept (y=0): 30 ÷ 5 = 6 -> (6, 0) | Y-intercept (x=0): 30 ÷ 2 = 15 -> (0, 15).

N021 · Try one quick intercept drill yourself. For the line three X plus four Y equals thirty, find both the X intercept and the Y intercept. Pause and run the two divisions.

> C Learner drill: 3x + 4y = 30 -> Find x-intercept and y-intercept. H Hold 10s.

N022 · Let us verify. Put Y as zero: thirty divided by three equals ten, so the X intercept is ten. Put X as zero: thirty divided by four equals seven point five, so the Y intercept is seven point five.

> B Solution: x-int = 30 ÷ 3 = 10 -> (10, 0) | y-int = 30 ÷ 4 = 7.5 -> (0, 7.5).

N023 · Now let us draw Alka's two Lucknow lines. Line one is two X plus Y equals one hundred. Put Y as zero: one hundred divided by two gives fifty, so it hits the X axis at fifty comma zero. Put X as zero: Y equals one hundred, so it hits the Y axis at zero comma one hundred.

> B Plot Line 1: 2x + y = 100 through (50, 0) and (0, 100).

N024 · Line two is X plus two Y equals one hundred ten. Put Y as zero: X equals one hundred ten, so it hits the X axis at one hundred ten comma zero. Put X as zero: one hundred ten divided by two gives fifty five, so it hits the Y axis at zero comma fifty five.

> B Plot Line 2: x + 2y = 110 through (110, 0) and (0, 55).

N025 · Next, which side of each line do we shade? Test the origin, zero comma zero. For line one, zero plus zero is zero, which is less than one hundred. That is true, so we shade toward the origin.

> B Shade below Line 1 (toward origin).

N026 · For line two, zero plus zero is zero, which is less than one hundred ten. That is also true, so we shade toward the origin again.

> B Shade below Line 2 (toward origin).

N027 · The shaded overlap that obeys both hour limits and stays in the top right quadrant is called the feasible region. Every point inside or on its border is a valid loan mix that Alka's team can actually deliver.

> G Highlight shaded quadrilateral feasible region.

N028 · Now comes the biggest time saver in linear programming. You do not need to test a single point strictly inside the shaded area. Because both the profit formula and the walls are straight lines, the best mix always sits at a corner, also called an extreme point.

> C Fundamental Theorem card: Optimal solution ALWAYS lies at a corner (extreme) point — never strictly inside.

N029 · Look at Alka's shaded four sided shape. Three corners are already sitting right on the axes: zero comma zero, fifty comma zero, and zero comma fifty five.

> B Circle 3 axis corners: (0,0), (50,0), (0,55).

N030 · We only need the fourth corner, where line one and line two cross each other. Let us solve two X plus Y equals one hundred and X plus two Y equals one hundred ten cleanly by elimination.

> B Solve intersection of 2x + y = 100 and x + 2y = 110.

N031 · Double every term of line one so the Y terms match: four X plus two Y equals two hundred. Now subtract line two, X plus two Y equals one hundred ten, from it.

> B Step 1: (4x + 2y = 200) - (x + 2y = 110) -> 3x = 90.

N032 · Four X minus one X leaves three X, the two Y terms cancel out, and two hundred minus one hundred ten leaves ninety. Divide ninety by three on your calculator: X equals thirty housing loans.

> B Step 2: 90 ÷ 3 = 30 -> x = 30.

N033 · Plug X equals thirty back into line one: two times thirty is sixty. Subtract sixty from one hundred, and Y equals forty MSME loans. Let us check line two as a double check: thirty plus two times forty is thirty plus eighty, which equals one hundred ten. Exact match.

> B Step 3: y = 100 - 60 = 40. Check Line 2: 30 + 2(40) = 110. Corner = (30, 40).

N034 · Now let us test Alka's profit formula, Z equals fifty X plus forty Y, at all four corners using a basic calculator.

> B Corner evaluation table (4 rows): Z = 50x + 40y (₹ thousand).

N035 · Corner one, zero comma zero: zero profit. Corner two, fifty comma zero: press fifty times fifty, equals two thousand five hundred thousand, or twenty five lakh rupees.

> B Row 1: (0,0) -> 0 | Row 2: (50,0) -> 50 × 50 = 2,500 (₹25.00 lakh).

N036 · Corner three, zero comma fifty five: press forty times fifty five, equals two thousand two hundred thousand, or twenty two lakh rupees.

> B Row 3: (0,55) -> 40 × 55 = 2,200 (₹22.00 lakh).

N037 · Corner four, thirty comma forty: press fifty times thirty, equals one thousand five hundred. Note that down. Next press forty times forty, equals one thousand six hundred. Now add one thousand five hundred plus one thousand six hundred, equals three thousand one hundred thousand, or thirty one lakh rupees.

> B Row 4: (30,40) -> 50 × 30 = 1,500; 40 × 40 = 1,600; 1,500 + 1,600 = 3,100 (₹31.00 lakh — BEST).

N038 · Let us verify thirty comma forty once more. Fifty times thirty is one thousand five hundred; forty times forty is one thousand six hundred; their sum is three thousand one hundred. Both hour limits are used completely, and Alka reports to Kalpana that thirty housing loans and forty MSME loans earn the maximum thirty one lakh rupees.

> G Green tick on (30, 40) -> ₹31.00 lakh.

N039 · Picture one extra term that past exams ask about: the isoprofit line. An isoprofit line is simply a straight line connecting all loan mixes that earn the exact same profit. As you slide that parallel line outward away from the origin, the very last corner it touches is thirty comma forty.

> B Dashed parallel isoprofit line 50x + 40y = 3,100 touching (30, 40).

N040 · Now it is your turn to run a full maximisation sum from start to finish. Pause and work this branch mix on your basic calculator.

> C Learner Max-Profit Sum card: Maximise Z = 30x + 20y (₹ thousand) s.t. Appraisal 2x + y <= 80, Docs x + y <= 50, x, y >= 0. H Hold 20s.

N041 · A branch earns thirty thousand rupees on each gold loan batch X, and twenty thousand rupees on each personal loan batch Y. Appraisal hours limit two X plus Y to at most eighty, and documentation hours limit X plus Y to at most fifty. Find the four corners and the maximum profit Z. Take your time and work it out.

> H Hold 20s while learner solves.

N042 · Let us check your work step by step. First, the intercepts. For two X plus Y equals eighty, putting Y as zero gives X equals forty, and putting X as zero gives Y equals eighty.

> B Line 1 intercepts: (40, 0) and (0, 80).

N043 · For X plus Y equals fifty, putting Y as zero gives X equals fifty, and putting X as zero gives Y equals fifty. So the axis corners of the shaded overlap are zero comma zero, forty comma zero, and zero comma fifty.

> B Line 2 intercepts: (50, 0) and (0, 50). Axis corners: (0,0), (40,0), (0,50).

N044 · Notice why fifty comma zero and zero comma eighty are left out: fifty comma zero breaks the appraisal cap of eighty hours, and zero comma eighty breaks the documentation cap of fifty hours. The near miss is testing an outer intercept like fifty comma zero that violates the other constraint.

> G Warning: Outer intercepts (50,0) and (0,80) are OUTSIDE the feasible region!

N045 · Now find the intersection of two X plus Y equals eighty and X plus Y equals fifty. Subtract the second equation straight from the first: two X minus X gives X, Y minus Y cancels, and eighty minus fifty equals thirty.

> B Intersection: (2x + y = 80) - (x + y = 50) -> x = 30.

N046 · Plug X equals thirty into X plus Y equals fifty, so Y equals twenty. Double check in the first line: two times thirty is sixty, plus twenty equals eighty. Exact match.

> B y = 50 - 30 = 20 -> Corner (30, 20). Check: 2(30) + 20 = 80.

N047 · Now test Z equals thirty X plus twenty Y at all four corners. Zero comma zero gives zero. Forty comma zero gives thirty times forty, which is one thousand two hundred. Zero comma fifty gives twenty times fifty, which is one thousand.

> B Table: (0,0) -> 0 | (40,0) -> 1,200 | (0,50) -> 1,000.

N048 · At thirty comma twenty: press thirty times thirty to get nine hundred. Press twenty times twenty to get four hundred. Add nine hundred plus four hundred to get one thousand three hundred thousand, or thirteen lakh rupees.

> B (30,20) -> 30 × 30 = 900; 20 × 20 = 400; 900 + 400 = 1,300 (₹13.00 lakh — OPTIMAL).

N049 · Let us double check: nine hundred plus four hundred is one thousand three hundred, beating both one thousand two hundred and one thousand. So thirty gold loan batches and twenty personal loan batches earn the top thirteen lakh rupees.

> G Tick on (30, 20) -> ₹13.00 lakh.

N050 · Now let us flip the problem around. Not every banking decision is about maximising profit. Often, a branch manager has to meet minimum targets at the smallest possible cost.

> S Section 2: Cost Minimisation with At-Least (>=) Constraints.

N051 · Farooq needs to run a local deposit campaign using radio spots X, costing four thousand rupees each, and digital ads Y, costing five thousand rupees each. He wants to minimise total cost C equals four X plus five Y, in thousand rupees.

> C Min-Cost card: Minimise C = 4x + 5y (₹ thousand).

N052 · Kalpana sets two strict minimum floors. First, local reach: two X plus Y must be at least twenty, so greater than or equal to twenty. Second, walk-in leads: X plus three Y must be at least twenty five, so greater than or equal to twenty five. And both X and Y are zero or more.

> B Constraints: Reach 2x + y >= 20 | Leads x + 3y >= 25 | x, y >= 0.

N053 · Notice the sign change: minimum requirements use greater than or equal to. Let us find the intercepts of both lines.

> B Step 1: Intercepts of both boundary lines.

N054 · For two X plus Y equals twenty: put Y as zero to get X equals ten; put X as zero to get Y equals twenty. For X plus three Y equals twenty five: put Y as zero to get X equals twenty five; put X as zero and divide twenty five by three to get eight point three three.

> B Line 1: (10, 0) & (0, 20) | Line 2: (25, 0) & (0, 8.33).

N055 · Now test the origin zero comma zero. Zero is NOT greater than or equal to twenty, and zero is NOT greater than or equal to twenty five. So we shade away from the origin, upward and to the right.

> B Shade above/right of BOTH lines -> open feasible region bounded from below.

N056 · Look at the lower boundary of this open shaded region. It has three corners: on the Y axis, zero comma twenty, because zero comma eight point three three fails the reach floor; on the X axis, twenty five comma zero, because ten comma zero fails the leads floor; and in the middle, where the two lines cross.

> B Circle the 3 lower corners: (0, 20), (25, 0), and the intersection.

N057 · Let us solve the intersection of two X plus Y equals twenty and X plus three Y equals twenty five. Multiply the second equation by two: two X plus six Y equals fifty.

> B Step 2: 2 × (x + 3y = 25) -> 2x + 6y = 50.

N058 · Subtract line one, two X plus Y equals twenty, from two X plus six Y equals fifty. Two X cancels, six Y minus Y leaves five Y, and fifty minus twenty leaves thirty. Divide thirty by five: Y equals six digital ads.

> B (2x + 6y = 50) - (2x + y = 20) -> 5y = 30 -> y = 6.

N059 · Plug Y equals six into two X plus Y equals twenty: twenty minus six is fourteen; fourteen divided by two gives X equals seven radio spots. Check line two: seven plus three times six is seven plus eighteen, which equals twenty five. Exact match.

> B x = (20 - 6) ÷ 2 = 7 -> Corner (7, 6). Check: 7 + 3(6) = 25.

N060 · Now evaluate total cost C equals four X plus five Y at all three corners, looking for the smallest number.

> B Cost table (3 rows): C = 4x + 5y (₹ thousand).

N061 · At zero comma twenty: five times twenty equals one hundred thousand rupees. At twenty five comma zero: four times twenty five also equals one hundred thousand rupees.

> B (0, 20) -> 100 | (25, 0) -> 100.

N062 · At seven comma six: press four times seven to get twenty eight. Press five times six to get thirty. Add twenty eight plus thirty, equals fifty eight thousand rupees.

> B (7, 6) -> 4 × 7 = 28; 5 × 6 = 30; 28 + 30 = 58 (₹58,000 — MINIMUM).

N063 · Let us double check: four times seven is twenty eight, five times six is thirty, total fifty eight thousand rupees — saving Farooq forty two thousand rupees compared to using only radio or only digital ads.

> G Green tick on (7, 6) -> ₹58,000.

N064 · Before our capstone case study, put three special graphical results on one mental snapshot, because theory questions test them directly.

> C Special Graphical Results Card (3 outcomes): (1) Many answers (Multiple optimal), (2) No answer (Infeasible), (3) No limit (Unbounded).

N065 · Result one: many answers, called multiple optimal solutions. This happens when your isoprofit or isocost line runs strictly parallel to a binding constraint wall, so two neighbouring corners give the exact same best value, and every point on the edge joining them is equally optimal.

> B Diagram 1: Objective line parallel to edge -> tie between two adjacent corners.

N066 · Result two: no answer, called an infeasible problem. This happens when the shaded constraint regions do not overlap at all, leaving an empty feasible region because two rules contradict each other.

> B Diagram 2: Disjoint shaded regions -> no overlap -> Infeasible.

N067 · Result three: no limit, called an unbounded solution. This happens when the feasible region opens outward forever in the direction of higher profit, so Z can grow without limit — which in real banking always signals a missing resource cap or a formulation mistake.

> B Diagram 3: Open region in Max direction -> Unbounded.

N068 · Remember two quick method boundaries too. First, a flat graph has only two axes, X and Y, so whenever a bank has three or more loan products, the graphical method cannot be used and you must switch to the simplex method, which we will learn in our very next class.

> C Boundary note 1: 2 variables -> Graphical Method | 3+ variables -> Simplex Method (A22b).

N069 · Second, in a past exam, officers were asked about the assignment problem: an assignment problem is a special linear programming case where you match an equal number of officers to tasks on a strict one to one basis in a square cost table to minimise total cost or time, solved neatly by the Hungarian method.

> C Boundary note 2 (Dec 2026 PYQ): Assignment Problem = n×n square matrix, 1-to-1 matching (1 officer -> 1 task), solved by Hungarian Method.

N070 · Now let us test everything you just learned in a full five question banking case study.

> S Capstone Case Study: Narmada Bank, Bhopal.

N071 · Welcome to Narmada Bank in Bhopal. Branch manager Devendra, credit officer Meenakshi, and audit officer Harsh are planning next week's mix of gold loan batches X, earning sixty thousand rupees per batch, and vehicle loan batches Y, earning forty five thousand rupees per batch.

> C Bhopal Case Data: Max Z = 60x + 45y (₹ thousand).

N072 · Meenakshi has two strict weekly hour limits. Valuation desk hours allow at most one hundred twenty hours: three hours per gold batch plus two hours per vehicle batch. Legal desk hours allow at most eighty hours: one hour per gold batch plus two hours per vehicle batch. Both X and Y must be zero or more.

> B Constraints: Valuation 3x + 2y <= 120 | Legal x + 2y <= 80 | x, y >= 0.

N073 · Question one: write both constraint inequalities and find the X intercept and Y intercept of the valuation line three X plus two Y equals one hundred twenty. Pause and calculate.

> C Case Q1: Write constraints + find x- and y-intercepts of 3x + 2y = 120. H Hold 12s.

N074 · Let us check question one. The two constraints are three X plus two Y less than or equal to one hundred twenty, and X plus two Y less than or equal to eighty. For the valuation line, put Y as zero: one hundred twenty divided by three gives X intercept forty. Put X as zero: one hundred twenty divided by two gives Y intercept sixty.

> B Q1 Answer: 3x + 2y <= 120, x + 2y <= 80 | Valuation intercepts: (40, 0) and (0, 60).

N075 · Question two: find the corner point where the valuation line three X plus two Y equals one hundred twenty crosses the legal line X plus two Y equals eighty. Pause and solve.

> C Case Q2: Find intersection of 3x + 2y = 120 and x + 2y = 80. H Hold 15s.

N076 · Subtract the legal line straight from the valuation line because both already have two Y. Three X minus X leaves two X; one hundred twenty minus eighty leaves forty. Divide forty by two: X equals twenty gold loan batches.

> B Q2 Step 1: (3x + 2y = 120) - (x + 2y = 80) -> 2x = 40 -> x = 20.

N077 · Plug X equals twenty into X plus two Y equals eighty: eighty minus twenty is sixty; sixty divided by two gives Y equals thirty vehicle loan batches. Double check in the valuation line: three times twenty is sixty, plus two times thirty which is sixty, equals one hundred twenty. Exact match.

> B Q2 Step 2: 2y = 60 -> y = 30. Corner = (20, 30). Check: 3(20) + 2(30) = 120.

N078 · Question three: compute total contribution Z equals sixty X plus forty five Y at all feasible corners — zero comma zero, forty comma zero, twenty comma thirty, and zero comma forty — and tell Devendra the highest earning mix. Pause and run your calculator.

> C Case Q3: Evaluate Z = 60x + 45y at (0,0), (40,0), (20,30), (0,40). H Hold 18s.

N079 · Let us check every corner. Zero comma zero earns zero. Forty comma zero earns sixty times forty, which is two thousand four hundred thousand, or twenty four lakh rupees. Zero comma forty earns forty five times forty, which is one thousand eight hundred thousand, or eighteen lakh rupees.

> B Q3 Table: (0,0) -> 0 | (40,0) -> 2,400 | (0,40) -> 1,800.

N080 · At twenty comma thirty: press sixty times twenty to get one thousand two hundred. Press forty five times thirty to get one thousand three hundred fifty. Add one thousand two hundred plus one thousand three hundred fifty, equals two thousand five hundred fifty thousand, or twenty five point five lakh rupees.

> B Q3 Optimal: (20, 30) -> 60 × 20 = 1,200; 45 × 30 = 1,350; Total = 2,550 (₹25.50 lakh).

N081 · Let us verify once more: one thousand two hundred plus one thousand three hundred fifty equals two thousand five hundred fifty. So twenty gold loan batches and thirty vehicle loan batches earn the maximum twenty five point five lakh rupees.

> G Green tick on (20, 30) -> ₹25.50 lakh.

N082 · Question four: Harsh asks whether Devendra can keep using this same flat graph if the branch adds a third product, education loan batches, into the weekly allocation. Pause and answer.

> C Case Q4: Can the graphical method solve 3 loan products (x, y, z)? H Hold 8s.

N083 · No. A flat graph handles only two decision variables. With three or more loan products, Devendra must switch to the simplex method.

> B Q4 Answer: No — 3+ variables require the Simplex Method.

N084 · Question five, the final twist: suppose vehicle loan contribution drops from forty five thousand to forty thousand rupees, so the objective becomes Z equals sixty X plus forty Y. Compute Z at forty comma zero and at twenty comma thirty, and name the special graphical result that appears. Pause and check.

> C Case Q5: With Z = 60x + 40y, evaluate (40,0) and (20,30) and name the special outcome. H Hold 15s.

N085 · At forty comma zero: sixty times forty equals two thousand four hundred. At twenty comma thirty: sixty times twenty is one thousand two hundred, plus forty times thirty which is one thousand two hundred, also equals two thousand four hundred!

> B Q5 Calc: (40,0) -> 2,400 | (20,30) -> 1,200 + 1,200 = 2,400 (TIE!).

N086 · Because the objective line sixty X plus forty Y now has the exact same slope as the binding valuation wall three X plus two Y equals one hundred twenty, both corners tie at twenty four lakh rupees. That is multiple optimal solutions — every mix on the line segment between twenty comma thirty and forty comma zero earns the exact same twenty four lakh rupees.

> G Q5 Answer: Multiple optimal solutions along the edge from (20,30) to (40,0).

N087 · Before we finish, here is your homework question to carry into our next class on the simplex method. Why can a bank not solve a four product loan allocation linear programming problem using the graphical method, and what happens to a less than or equal to constraint when we convert it into an equals equation?

> C Homework card (A22): (1) Why can't graphical method solve 4 products (x1, x2, x3, x4)? (2) What happens to a <= constraint when converted into an = equation?

N088 · Jot down your two line answer, keep those corner point habits fresh, and I will meet you in our next class when we unlock the simplex table. Take care, officers.

> S Closing card: Next up — Lesson A22b (Linear Programming: Simplex Method).
