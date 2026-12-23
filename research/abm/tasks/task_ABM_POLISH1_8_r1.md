# Listening and line fixes: A22, A22b, A23

You are one person with two jobs. For each class below do both, one class after the other. Work only with the text in this file.

**1. Listen as the student.** I sit the CAIIB paper Advanced Bank Management in May / June 2027, my first attempt. I work in a branch, I hear
this at night on a phone, English is my third language. I hear only the voice (with the pictures of a video). Some lines were added later,
so look hard at the places where a new line does not join the line before it. Score clarity, flow, exam help and keep-watching out of
10. Anchors: 9 = I would send it to a friend; 8 = clear, small bumps; 7 = I followed with effort. Any place where I would stop or
rewind caps the score at 7.

**2. Repair it as the teacher.** For every place where the student stumbled, rewrite that line. Then listen again to the new version, and repeat
until it is 9 or you find nothing more. The teacher talks like a warm Indian teacher at the board: short sentences, plain words, a reason
before a rule, one question at a time. No slogans, no "exact same", "crisp", "lock in", no exclamation marks, no `**`. A list of more than
five things is not read aloud: say what they share and give two or three; the card on the screen shows them all (put `[CARD]` at the end of such an edit and
keep every name in the comment behind it). The machine has already found these faults, repair them too:
- A22: N006: a list read aloud (7 commas): put it on the card, say what the items share
- A22b: N045: a list read aloud (8 commas): put it on the card, say what the items share; N050: a list read aloud (9 commas): put it on the card, say what the items share; N053: a list read aloud (7 commas): put it on the card, say what the items share; N054: a list read aloud (7 commas): put it on the card, say what the items share
- A23: N003: a list read aloud (8 commas): put it on the card, say what the items share; N019: a list read aloud (7 commas): put it on the card, say what the items share; N034: a list read aloud (8 commas): put it on the card, say what the items share

**Never** change a fact, a number, a year, a name, a section, the count of things, a pause or an answer. No line may give away the answer of a later
question. Good lines stay as they are: no fix for the sake of fixing.

**Your answer**, for every class, in exactly this form (a missing `edits` block means no edits):

## <ID> · clarity X · flow X · exam X · keep watching X  (first listen) → X · X · X · X (after your fixes)
Stops: the line numbers where I stopped, a few words each
```edits
N012 | the whole new spoken line, one line, no quotation marks around it
N045 + | a new short line to come after N045 (only a bridge, never a new fact)
```

---

# A22

## Warm-up
N001 · First, the smoothing sum from last time, and then a Monday morning with too many files.
N002 · May actual branch deposits were two hundred crore rupees, May forecast was one hundred ninety crore rupees, and the smoothing constant alpha was zero point two zero.
N003 · Take the gap between actual and forecast: two hundred minus one hundred ninety equals ten crore. Multiply ten by zero point two zero to get two crore, and add that to one hundred ninety. Your June forecast is one hundred ninety two crore rupees.
N004 · Monday morning at Gomti Bank, Lucknow. Kalpana has called Alka with one question: what is the best your branch can earn this week?
N005 · This week, credit officer Dheeraj and his team have exactly one hundred credit officer hours available, and operations officer Farooq's audit desk has exactly one hundred ten audit hours available.
N006 · Alka's branch can process two loan products: housing loans, earning fifty thousand rupees per file after its direct costs, which the papers call its contribution, and micro, small, and medium enterprise loans, or MSME loans, earning forty thousand rupees per file.
N007 · Each housing loan needs two credit officer hours and one audit hour. Each MSME loan needs one credit officer hour and two audit hours. Alka asks Dheeraj: which mix of housing and MSME loans earns the highest total profit without breaking either hour limit?
N008 · Guessing mixes by trial and error wastes half the morning. Linear programming gives Alka the exact highest profit mix in three minutes on a simple flat graph.
N009 · Every such problem is built from three pieces.
N010 · Piece one is what we decide: the decision variables. Let X be the number of housing loans, and let Y be the number of MSME loans processed this week.
N011 · Notice one commonsense rule: a branch cannot sanction minus five loans. So X must be zero or more, and Y must be zero or more. We call this the non-negativity constraint, and it keeps our graph strictly inside the top right quadrant.
N012 · Piece two is what we want: the objective function. Alka wants to maximise total net contribution Z, in thousand rupees, equal to fifty X plus forty Y.
N013 · Piece three is what limits us: the constraints. These are straight line equations or inequalities caused by limited resources like hours, capital, or manpower.
N014 · For credit hours, two hours per housing loan plus one hour per MSME loan cannot exceed one hundred. So two X plus Y is less than or equal to one hundred.
N015 · For audit hours, one hour per housing loan plus two hours per MSME loan cannot exceed one hundred ten. So X plus two Y is less than or equal to one hundred ten.
N016 · One check that past papers have asked. In a standard maximisation problem with resource caps, constraints use the less than or equal to sign. And remember: a target like achieving two hundred lakh in sales is an objective, not a constraint.
N017 · Now how do we draw those two constraints on a graph? Every straight line needs just two anchor points: where it cuts the horizontal X axis, and where it cuts the vertical Y axis.
N018 · A trap that many fall into. To find where a line meets the X axis, put Y equal to zero, never X equal to zero.
N019 · Before we draw Alka's bigger Lucknow numbers, let us test that rule on a small line from a past paper: five X plus two Y greater than or equal to thirty. Turn it into an equals line: five X plus two Y equals thirty.
N020 · To find the X intercept, put Y as zero. That leaves five X equals thirty. Divide thirty by five, and the X intercept is six. To find the Y intercept, put X as zero. That leaves two Y equals thirty. Divide thirty by two, and the Y intercept is fifteen.
N021 · Try one quick intercept drill yourself. For the line three X plus four Y equals thirty, find both the X intercept and the Y intercept. (pause 10 s)
N022 · Put Y as zero: thirty divided by three equals ten, so the X intercept is ten. Put X as zero: thirty divided by four equals seven point five, so the Y intercept is seven point five.
N023 · Now let us draw Alka's two Lucknow lines. Line one is two X plus Y equals one hundred. Put Y as zero: one hundred divided by two gives fifty, so it hits the X axis at fifty comma zero. Put X as zero: Y equals one hundred, so it hits the Y axis at zero comma one hundred.
N024 · Line two is X plus two Y equals one hundred ten. Put Y as zero: X equals one hundred ten, so it hits the X axis at one hundred ten comma zero. Put X as zero: one hundred ten divided by two gives fifty five, so it hits the Y axis at zero comma fifty five.
N025 · Next, which side of each line do we shade? Test the origin, zero comma zero. For line one, zero plus zero is zero, which is less than one hundred. That is true, so we shade toward the origin.
N026 · For line two, zero plus zero is zero, which is less than one hundred ten. That is also true, so we shade toward the origin again.
N027 · The shaded overlap that obeys both hour limits and stays in the top right quadrant is called the feasible region. Every point inside or on its border is a valid loan mix that Alka's team can actually deliver.
N028 · Now comes the biggest time saver in linear programming. You do not need to test a single point strictly inside the shaded area. Because both the profit formula and the walls are straight lines, the best mix always sits at a corner, also called an extreme point.
N029 · Alka's shaded area forms a four-sided shape, and three of its corners sit right on the axes: zero comma zero, fifty comma zero, and zero comma fifty five — because one hundred ten comma zero breaks the credit hour cap, and zero comma one hundred breaks the audit hour cap.
N030 · We only need the fourth corner, where line one and line two cross each other. Let us solve two X plus Y equals one hundred and X plus two Y equals one hundred ten by taking one from the other.
N031 · Double every term of line one so the Y terms match: four X plus two Y equals two hundred. Now subtract line two, X plus two Y equals one hundred ten, from it.
N032 · Four X minus one X leaves three X, the two Y terms cancel out, and two hundred minus one hundred ten leaves ninety. Divide ninety by three on your calculator: X equals thirty housing loans.
N033 · Plug X equals thirty back into line one: two times thirty is sixty. Subtract sixty from one hundred, and Y equals forty MSME loans. Let us check line two as a double check: thirty plus two times forty is thirty plus eighty, which equals one hundred ten.
N034 · Now let us test Alka's profit formula, Z equals fifty X plus forty Y, at all four corners using a basic calculator.
N035 · Corner one, zero comma zero: zero profit. Corner two, fifty comma zero: press fifty times fifty, equals two thousand five hundred thousand, or twenty five lakh rupees.
N036 · Corner three, zero comma fifty five: press forty times fifty five, equals two thousand two hundred thousand, or twenty two lakh rupees.
N037 · Corner four, thirty comma forty: press fifty times thirty, equals one thousand five hundred. Note that down. Next press forty times forty, equals one thousand six hundred. Now add one thousand five hundred plus one thousand six hundred, equals three thousand one hundred thousand, or thirty one lakh rupees.
N038 · Both hour limits are used completely, and Alka reports to Kalpana that thirty housing loans and forty MSME loans earn the maximum thirty one lakh rupees.
N039 · Picture one extra term that past exams ask about: the isoprofit line. An isoprofit line is simply a straight line connecting all loan mixes that earn the same profit. As you slide that parallel line outward away from the origin, the very last corner it touches is thirty comma forty.
N040 · Your turn, from start to finish.
N041 · A branch earns thirty thousand rupees on each gold loan batch X, and twenty thousand rupees on each personal loan batch Y. Appraisal hours limit two X plus Y to at most eighty, and documentation hours limit X plus Y to at most fifty. Find the four corners and the maximum profit Z. This one is long, so stop the video if you need to. (pause 20 s)
N042 · Let us check your work step by step. First, the intercepts. For two X plus Y equals eighty, putting Y as zero gives X equals forty, and putting X as zero gives Y equals eighty.
N043 · For X plus Y equals fifty, putting Y as zero gives X equals fifty, and putting X as zero gives Y equals fifty. So the axis corners of the shaded overlap are zero comma zero, forty comma zero, and zero comma fifty.
N044 · Notice why fifty comma zero and zero comma eighty are left out: fifty comma zero breaks the appraisal cap of eighty hours, and zero comma eighty breaks the documentation cap of fifty hours. The common slip is testing an outer intercept like fifty comma zero that violates the other constraint.
N045 · Now find the intersection of two X plus Y equals eighty and X plus Y equals fifty. Subtract the second equation straight from the first: two X minus X gives X, Y minus Y cancels, and eighty minus fifty equals thirty.
N046 · Plug X equals thirty into X plus Y equals fifty, so Y equals twenty. Double check in the first line: two times thirty is sixty, plus twenty equals eighty, so both limits hold.
N047 · Now test Z equals thirty X plus twenty Y at all four corners. Zero comma zero gives zero. Forty comma zero gives thirty times forty, which is one thousand two hundred. Zero comma fifty gives twenty times fifty, which is one thousand.
N048 · At thirty comma twenty: press thirty times thirty to get nine hundred. Press twenty times twenty to get four hundred. Add nine hundred plus four hundred to get one thousand three hundred thousand, or thirteen lakh rupees.
N049 · That beats one thousand two hundred and one thousand. So thirty gold loan batches and twenty personal loan batches earn the top thirteen lakh rupees.
N050 · Now let us flip the problem around. Not every banking decision is about maximising profit. Often, a branch manager has to meet minimum targets at the smallest possible cost.
N051 · Farooq needs to run a local deposit campaign using radio spots X, costing four thousand rupees each, and digital ads Y, costing five thousand rupees each. He wants to minimise total cost C equals four X plus five Y, in thousand rupees.
N052 · Kalpana sets two strict minimum floors. First, local reach: two X plus Y must be at least twenty, so greater than or equal to twenty. Second, walk-in leads: X plus three Y must be at least twenty five, so greater than or equal to twenty five. And both X and Y are zero or more.
N053 · Notice the sign change: minimum requirements use greater than or equal to. Let us find the intercepts of both lines.
N054 · For two X plus Y equals twenty: put Y as zero to get X equals ten; put X as zero to get Y equals twenty. For X plus three Y equals twenty five: put Y as zero to get X equals twenty five; put X as zero and divide twenty five by three to get eight point three three.
N055 · Now test the origin zero comma zero. Zero is NOT greater than or equal to twenty, and zero is NOT greater than or equal to twenty five. So we shade away from the origin, upward and to the right.
N056 · Follow the bottom edge of this open shaded region. It has three corners: on the Y axis, zero comma twenty, because zero comma eight point three three fails the reach floor; on the X axis, twenty five comma zero, because ten comma zero fails the leads floor; and in the middle, where the two lines cross.
N057 · Let us solve the intersection of two X plus Y equals twenty and X plus three Y equals twenty five. Multiply the second equation by two: two X plus six Y equals fifty.
N058 · Subtract line one, two X plus Y equals twenty, from two X plus six Y equals fifty. Two X cancels, six Y minus Y leaves five Y, and fifty minus twenty leaves thirty. Divide thirty by five: Y equals six digital ads.
N059 · Plug Y equals six into two X plus Y equals twenty: twenty minus six is fourteen; fourteen divided by two gives X equals seven radio spots. Check line two: seven plus three times six is seven plus eighteen, which equals twenty five — right on the floor.
N060 · Now evaluate total cost C equals four X plus five Y at all three corners, looking for the smallest number.
N061 · At zero comma twenty: five times twenty equals one hundred thousand rupees. At twenty five comma zero: four times twenty five also equals one hundred thousand rupees.
N062 · At seven comma six: press four times seven to get twenty eight. Press five times six to get thirty. Add twenty eight plus thirty, equals fifty eight thousand rupees.
N063 · Seven radio spots and six digital ads, saving Farooq forty two thousand rupees compared to using only radio or only digital ads.
N064 · The graph can also end in three other ways, and theory questions ask their names.
N065 · Result one: many answers, called multiple optimal solutions. This happens when your same-profit or same-cost line runs parallel to a fully used limit wall, so two neighbouring corners tie for the best value, and every mix along the edge between them is equally optimal.
N066 · Result two: no answer, called an infeasible problem. This happens when the shaded constraint regions do not overlap at all, leaving an empty feasible region because two rules contradict each other.
N067 · Result three: no limit, called an unbounded solution. This happens when the feasible region opens outward forever in the direction of higher profit, so Z can grow without limit — which in real banking always signals a missing resource cap or a formulation mistake.
N068 · Remember two quick method boundaries too. First, a flat graph has only two axes, X and Y, so whenever a bank has three or more loan products, the graphical method cannot be used and you must switch to the simplex method, which we will learn in our very next class.
N069 · Second, past exams also ask about a special linear programming case called the assignment problem: matching an equal number of officers to jobs, one officer per job, in a square cost table to keep total cost or time as low as possible, which is solved by the Hungarian method.
N069a · Let us do a small one. Three officers and three jobs. Alka's table shows the hours. Officer one: nine, two, seven. Officer two: six, four, three. Officer three: five, eight, one.
N069b · Step one, go row by row. In each row, find the smallest number and subtract it from that row. Now each row has a zero.
N069c · Step two, do the same column by column. Only the first column has no zero. Its smallest is three, so take three away.
N069d · Step three, cover all the zeros with as few straight lines as you can. If the number of lines equals the number of officers, you can assign. Here it takes three lines for three officers. So who gets which job? Choose zeros, one in each row, and one in each column. (pause 12 s)
N069e · Officer one takes job two, officer two takes job one, and officer three takes job three. Now go back to the first table for the hours: two, six and one. Nine hours in all.
N069f · And if the lines are fewer than the officers? Take the smallest number that no line covers. Subtract it from all the uncovered numbers, add it where two lines cross, and try the lines again.
N069g · Three questions on this from the papers. The table must be square, so if the numbers are unequal, add a dummy row or column of zeros. Each officer gets only one job. And if the table shows profits, subtract every number from the largest one first, then do the same steps.
N070 · Now a new bank, and five questions.
N071 · Welcome to Kshipra Bank in Ujjain. Branch manager Devendra, credit officer Meenakshi, and audit officer Harsh are planning next week's mix of gold loan batches X, earning sixty thousand rupees per batch, and vehicle loan batches Y, earning forty five thousand rupees per batch.
N072 · Meenakshi has two strict weekly hour limits. Valuation desk hours allow at most one hundred twenty hours: three hours per gold batch plus two hours per vehicle batch. Legal desk hours allow at most eighty hours: one hour per gold batch plus two hours per vehicle batch. Both X and Y must be zero or more.
N073 · Question one: write both constraint inequalities and find the X intercept and Y intercept of the valuation line three X plus two Y equals one hundred twenty. (pause 15 s)
N074 · Let us check question one. The two constraints are three X plus two Y less than or equal to one hundred twenty, and X plus two Y less than or equal to eighty. For the valuation line, put Y as zero: one hundred twenty divided by three gives X intercept forty. Put X as zero: one hundred twenty divided by two gives Y intercept sixty.
N075 · Question two: find the corner point where the valuation line three X plus two Y equals one hundred twenty crosses the legal line X plus two Y equals eighty. (pause 15 s)
N076 · Subtract the legal line straight from the valuation line because both already have two Y. Three X minus X leaves two X; one hundred twenty minus eighty leaves forty. Divide forty by two: X equals twenty gold loan batches.
N077 · Plug X equals twenty into X plus two Y equals eighty: eighty minus twenty is sixty; sixty divided by two gives Y equals thirty vehicle loan batches. Double check in the valuation line: three times twenty is sixty, plus two times thirty which is sixty, equals one hundred twenty.
N078 · Question three: compute total contribution Z equals sixty X plus forty five Y at all feasible corners — zero comma zero, forty comma zero, twenty comma thirty, and zero comma forty — and tell Devendra the highest earning mix. (pause 25 s)
N079 · Let us check every corner. Zero comma zero earns zero. Forty comma zero earns sixty times forty, which is two thousand four hundred thousand, or twenty four lakh rupees. Zero comma forty earns forty five times forty, which is one thousand eight hundred thousand, or eighteen lakh rupees.
N080 · At twenty comma thirty: press sixty times twenty to get one thousand two hundred. Press forty five times thirty to get one thousand three hundred fifty. Add one thousand two hundred plus one thousand three hundred fifty, equals two thousand five hundred fifty thousand, or twenty five point five lakh rupees.
N081 · So twenty gold loan batches and thirty vehicle loan batches earn the maximum twenty five point five lakh rupees.
N082 · Question four: Harsh wants thirty gold batches and twenty vehicle batches — with valuation capped at three X plus two Y up to one hundred twenty and legal capped at X plus two Y up to eighty, is that mix inside the shaded region? (pause 15 s)
N083 · No. The legal desk could do it: thirty plus forty is seventy hours. But the valuation desk needs three times thirty, plus two times twenty: one hundred thirty hours, and it has one hundred twenty. A mix must pass every limit, not only one.
N084 · Question five, the final twist: suppose vehicle loan contribution drops from forty five thousand to forty thousand rupees, so the objective becomes Z equals sixty X plus forty Y. Compute Z at forty comma zero and at twenty comma thirty, and name the special graphical result that appears. (pause 15 s)
N085 · At forty comma zero: sixty times forty equals two thousand four hundred. At twenty comma thirty: sixty times twenty is one thousand two hundred, plus forty times thirty which is one thousand two hundred, also equals two thousand four hundred.
N086 · Because the objective line sixty X plus forty Y now has the same slope as the valuation wall, the one that is fully used, three X plus two Y equals one hundred twenty, both corners tie at twenty four lakh rupees. That is multiple optimal solutions — every mix on the line segment between twenty comma thirty and forty comma zero earns the same twenty four lakh rupees.
N087 · Homework, for the simplex method. Devendra makes ten gold batches and thirty vehicle batches. His legal desk had eighty hours: one hour for a gold batch, two for a vehicle batch. How many legal hours stay unused?
N088 · Keep the number: next time those unused hours get a name, and a column of their own. Walk to the corners first, always.

---

# A22b

## Warm-up
N001 · Last time we left some hours lying idle on a legal desk in Ujjain. Let us count them.
N002 · Ten gold batches take ten hours, thirty vehicle batches take sixty. Seventy used out of eighty, so ten legal hours stay unused.
N003 · Those ten idle hours now get a name: slack. Add the slack to the hours used, and "at most eighty" becomes "exactly eighty". On that one small step the whole simplex method stands. And unlike our flat graph, it works for four products as well as for two.
N004 · A recent paper gave a whole five mark case on it: the slack, the column that enters, the row that leaves, the final profit. We take the table calmly, one row and one column at a time.
N005 · And we take it on numbers you know. Branch manager Alka, credit officer Dheeraj, and operations officer Farooq are solving the same Lucknow loan mix from our last class, so you can watch each table hop cleanly from one corner of the graph to the next.
N006 · Remember the numbers: housing loans X earn fifty thousand rupees each, MSME loans Y earn forty thousand rupees each, credit officer hours are capped at one hundred, and audit hours are capped at one hundred ten.
N007 · Step one is standard form: turn every less than or equal to wall into an exact equals equation by adding a slack variable.
N008 · For credit hours, write two X plus Y plus S one equals one hundred. Here S one is simply the unused credit officer hours sitting idle.
N009 · For audit hours, write X plus two Y plus S two equals one hundred ten. Here S two is the unused audit hours sitting idle.
N010 · One question here: how much profit does a slack variable earn in the objective function Z? Zero rupees. Idle hours earn nothing, so Z equals fifty X plus forty Y plus zero S one plus zero S two.
N011 · One quick contrast for theory questions: less than or equal to adds a slack variable for unused hours; greater than or equal to subtracts a surplus variable for the extra above a floor and adds an artificial placeholder variable; and an exact equals constraint adds an artificial variable.
N011a · That artificial variable is only a helper. It must not stay in the answer. So in a profit problem we give it a huge loss, minus M, and in a cost problem a huge cost, plus M. The table then pushes it out by itself. This is called the Big M method.
N012 · Step two is setting up the first table. Where does simplex always start? Right at the origin corner, where Alka sanctions zero housing loans and zero MSME loans.
N013 · When X is zero and Y is zero, all one hundred credit hours sit in S one, all one hundred ten audit hours sit in S two, and total profit Z is zero. So S one and S two are our starting basic variables, the ones that are active in the plan now.
N014 · Now look at the bottom net evaluation row. Before we pick which loan enters the mix, let us clear up the two sign habits that confuse officers across different textbooks and exam papers.
N015 · Habit one is Z minus C: here, a negative number means profit still has room to rise, so you pick the most negative column to enter, and you stop when every entry is zero or positive.
N016 · Habit two is C minus Z: here, the signs are simply flipped, so you pick the largest positive column to enter, and you stop when every entry is zero or negative. Check the sign of the bottom row in your exam table to spot which habit the paper uses.
N017 · In our Lucknow table, we will use Z minus C. Here C is what one unit of a column earns. Z is what we give up to bring that unit in. At the start only idle hours are in the plan, and they earn nothing, so Z is zero everywhere. Z minus C is then minus fifty under X, minus forty under Y, zero under S one, and zero under S two.
N018 · Step three: which column enters the basis? Under Z minus C, look for the most negative number. Minus fifty beats minus forty, so X — housing loans — enters the basis. We call the X column the pivot column.
N019 · Step four: which row leaves the basis? We run the minimum positive ratio test, dividing each row's right hand side by its positive entry in the pivot column.
N020 · For row S one, divide one hundred by two on your calculator: that gives fifty. For row S two, divide one hundred ten by one: that gives one hundred ten.
N021 · Why do we pick the smaller ratio, fifty? Because credit hours run out at fifty housing loans, long before audit hours run out at one hundred ten. So S one leaves the basis, and the number two sitting at the crossing of column X and row S one is our pivot element.
N022 · One warning: in the minimum ratio test, never divide by zero and never divide by a negative number. Ignore any row whose pivot column entry is zero or negative. And if every single entry in the entering column is zero or negative, the solution is unbounded.
N023 · Your turn for a quick ratio test. Suppose an entering column has three rows: row S one has entry four and right hand side eighty; row S two has entry minus two and right hand side sixty; row S three has entry three and right hand side ninety. Which row leaves, and what is the minimum ratio? (pause 12 s)
N024 · Let us check together. First, skip row S two completely because minus two is negative. The near miss is dividing sixty by minus two and picking a negative ratio as the smallest.
N025 · Now test the two positive rows. Row S one: eighty divided by four equals twenty. Row S three: ninety divided by three equals thirty. The smaller positive ratio is twenty, so row S one leaves the basis.
N026 · Now back to Alka's Lucknow table for step five: building the new pivot row and clearing the other row. Never stare at the whole table — work one row at a time.
N027 · First, replace row S one with our new X row by dividing every single number in old row S one by the pivot element two.
N028 · Two divided by two is one. One divided by two is zero point five. One divided by two is zero point five. Zero divided by two is zero. And right hand side one hundred divided by two is fifty.
N029 · Next, update row S two so its entry in the X column becomes zero. The rule is simple: new row equals old row minus its pivot column number times the new pivot row.
N030 · Old row S two has one in the X column, so we simply subtract one times our new X row from old row S two, cell by cell.
N031 · One minus one is zero. Two minus zero point five is one point five. Zero minus zero point five is minus zero point five. One minus zero is one. And right hand side one hundred ten minus fifty equals sixty.
N032 · Pause and see where we just landed. We are at X equals fifty, Y equals zero, and profit Z equals fifty times fifty, which is two thousand five hundred thousand, or twenty five lakh rupees — the exact second corner of our graphical lesson.
N033 · Now let us recompute the bottom Z minus C row for Table one. Our basic profit coefficients are now fifty for X and zero for S two.
N034 · Check the Y column: fifty times zero point five equals twenty five, plus zero times one point five equals zero, so Z for Y is twenty five. Subtract C for Y, which is forty: twenty five minus forty equals minus fifteen.
N035 · Check the S one column: fifty times zero point five equals twenty five, minus zero equals plus twenty five. Under X it is zero, and under S two it is zero.
N036 · Can we stop? No, because column Y still shows minus fifteen. That means every MSME loan we bring in still adds fifteen thousand rupees of net extra profit after freeing up credit hours.
N037 · So Y enters. Run the ratio test on column Y and the right hand side. Row X: fifty divided by zero point five equals one hundred. Row S two: sixty divided by one point five equals forty.
N038 · Forty is smaller than one hundred, so row S two leaves the basis, and one point five is our new pivot element.
N039 · Build the new Y row by dividing every entry of row S two by one point five: zero stays zero; one point five divided by one point five is one; minus zero point five divided by one point five is minus one third; one divided by one point five is two thirds; and sixty divided by one point five is forty.
N040 · Now update row X: subtract zero point five times the new Y row from old row X. The right hand side: fifty minus half of forty, thirty. Under S one: zero point five plus half of one third, which is two thirds. Under S two: zero minus half of two thirds, which is minus one third.
N041 · Now check the final bottom row Z minus C with basic profits fifty for X and forty for Y. Under X and Y we get zero and zero.
N042 · Under S one: fifty times two thirds is one hundred thirds, plus forty times minus one third is minus forty thirds, giving sixty thirds, which equals plus twenty.
N043 · Under S two: fifty times minus one third is minus fifty thirds, plus forty times two thirds is eighty thirds, giving thirty thirds, which equals plus ten.
N044 · Look at the entire bottom row: zero, zero, plus twenty, plus ten. Not a single negative number remains. That is the end test: we have reached the optimal table.
N045 · Read Alka's final answer straight off the right hand side: X equals thirty housing loans, Y equals forty MSME loans, S one and S two are zero, and total profit Z is fifty times thirty, one thousand five hundred, plus forty times forty, one thousand six hundred, equals three thousand one hundred thousand, or thirty one lakh rupees — matching our graph to the exact rupee.
N046 · And that last row tells Alka one thing more. Look at plus twenty under S one and plus ten under S two. Those two numbers are the shadow prices.
N047 · What does a shadow price of twenty under S one tell Alka? If she arranges one extra credit officer hour next week, branch profit jumps by twenty thousand rupees. And one extra audit hour is worth ten thousand rupees.
N048 · Check it on your calculator: twenty times one hundred credit hours is two thousand; ten times one hundred ten audit hours is one thousand one hundred; two thousand plus one thousand one hundred equals exact three thousand one hundred. Every rupee of profit is accounted for by the value of the hours.
N048a · This cross-check has a name, duality. Every problem has a partner problem. If the first one looks for the most profit, the partner looks for the least cost. Limits become variables, and variables become limits. And both give the same final figure.
N049 · Now your turn to practice the two remaining table skills: first, computing one new row, and second, reading a finished table.
N050 · Suppose a new pivot row for X one is one, zero point five, zero point two five, zero, with right hand side twenty. An old row S two is three, five, zero, one, with right hand side ninety. Notice old row S two has three in the pivot column. Compute the new S two row, and pause the video if you want a little extra time. (pause 25 s)
N051 · Let us check each cell calmly. Multiply the new pivot row by three first: three, one point five, zero point seven five, zero, and sixty.
N052 · Now subtract from old row S two: three minus three is zero; five minus one point five is three point five; zero minus zero point seven five is minus zero point seven five; one minus zero is one; and ninety minus sixty is thirty. Let us verify the right hand side: three times twenty is sixty, ninety minus sixty is thirty. Clean.
N053 · Now try reading a finished final table. A final maximisation table shows basic variables X one equals twenty five earning forty thousand each, and X two equals fifteen earning thirty thousand each, with bottom Z minus C row showing zero, zero, plus fifteen under S one, and plus eight under S two. Is it optimal, what is total profit Z, and what is one extra hour of resource one worth? (pause 20 s)
N054 · Let us check. First, every Z minus C entry is zero or positive, so yes, it is optimal. Second, press forty times twenty five to get one thousand; press thirty times fifteen to get four hundred fifty; add them to get one thousand four hundred fifty thousand, or fourteen point five lakh rupees. Third, the shadow price under S one is fifteen, so one extra hour of resource one is worth fifteen thousand rupees.
N054a · A finished table can also carry a message. The papers ask for three such messages.
N054b · One. An artificial variable is still in the basis, with a value above zero. Then the limits fight each other, and there is no feasible answer.
N054c · Two. A variable outside the basis shows zero in the last row. Then another plan gives the same profit. More than one best answer.
N054d · Three. A variable is in the basis, but its value is zero. This is called degeneracy. It comes when two rows tie in the ratio test.
N055 · Now a new bank, and five questions in the style of the exam.
N056 · This is Nagavali Bank in Srikakulam. Branch manager Srinivas, credit officer Kavitha, and audit officer Ramesh are allocating weekly hours between crop loan batches X one, earning sixty thousand rupees each, and farm equipment loan batches X two, earning forty four thousand rupees each.
N057 · Field inspection hours are capped at eighty: four X one plus two X two less than or equal to eighty. Credit appraisal hours are capped at ninety: three X one plus five X two less than or equal to ninety. Both X one and X two are zero or more.
N058 · Question one: write both constraints in standard simplex form using slack variables S one and S two, and state their coefficients in the objective function Z. (pause 12 s)
N059 · Let us check question one. Four X one plus two X two plus S one equals eighty, and three X one plus five X two plus S two equals ninety. Both S one and S two carry coefficient zero in Z because unused hours earn nothing.
N060 · Question two: in the initial table at the origin, the Z minus C row shows minus sixty under X one, minus forty four under X two, zero under S one, and zero under S two. Which variable enters the basis? (pause 8 s)
N061 · Minus sixty is the most negative entry in Z minus C, so X one — crop loan batches — enters the basis.
N062 · Question three: in the entering X one column, row S one has entry four with right hand side eighty, and row S two has entry three with right hand side ninety. Compute both ratios, name the departing variable, and identify the pivot element. (pause 12 s)
N063 · Divide eighty by four to get twenty for row S one. Divide ninety by three to get thirty for row S two. Since twenty is smaller than thirty, row S one departs the basis, and the pivot element is four.
N064 · Question four: pivoting on four — with old right hand sides eighty and ninety, entry three in row S two, and sixty thousand profit per crop batch — find the new right hand side of row X one, the new right hand side of row S two, and total profit Z after iteration one. (pause 20 s)
N065 · First, new X one right hand side: eighty divided by pivot four equals twenty. Second, new S two right hand side: old ninety minus three times twenty, which is ninety minus sixty, equals thirty. Third, total profit Z: sixty times twenty equals one thousand two hundred thousand, or twelve lakh rupees.
N066 · Twelve lakh after one step, and the table can still improve.
N067 · Question five, the final step: suppose a later table reaches Z minus C equal to zero under X one, zero under X two, plus twelve under S one, and plus four under S two. Is this table optimal, and what do plus twelve and plus four tell Srinivas about hiring extra staff hours? (pause 12 s)
N068 · Every Z minus C value is zero or positive, so the table is optimal. Plus twelve under S one means one extra field inspection hour adds twelve thousand rupees; plus four under S two means one extra appraisal hour adds four thousand. So if Srinivas can add hours at only one desk, he adds them at inspection.
N069 · That closes our linear programming pair. Before we move to simulation in our final Module A class, take this quick check home with you.
N070 · In a simplex maximisation table where the entering column has entries minus two with right hand side forty, and plus five with right hand side one hundred, which row leaves the basis and what is the minimum ratio?
N071 · Bring the answer along. Next time the numbers stop standing still, and we let chance run the counter for a day.

---

# A23

## Warm-up
N001 · Farooq is standing beside the strongroom register at Gomti Bank in Lucknow, counting out cash packets for the morning counters, and he looks up with a tired smile. Welcome to the last class of Module A. By the end you will simulate a week at his counter by hand, on your basic calculator, and test a plan before it costs a rupee.
N002 · First, the simplex homework. The entering column had minus two against forty in the first row, and plus five against one hundred in the second. We never divide by a negative number, so the first row drops out. One hundred divided by five is twenty: the second row leaves, with a ratio of twenty.

## Why Simulation Exists
N003 · Now look at Farooq's morning headache. Every weekday at nine thirty, he has to requisition wrapped cash packets from the currency chest for the teller counters. Over the past one hundred working days, daily demand has bounced randomly between ten, twenty, thirty, and forty packets, with no neat pattern. If he orders too few, counters run dry before lunch; if he orders too many, idle cash sits in the branch vault earning nothing.
N004 · Alka steps over and asks why Dheeraj cannot simply run linear programming like he did last week. Dheeraj shakes his head: linear programming is a deterministic model, meaning every input is fixed and known with certainty, so algebra hands you one exact best answer. Here, customer demand changes by chance every single day; you need a stochastic model, meaning a model where inputs follow probability chances rather than fixed numbers.
N005 · That is what simulation does. In plain words, simulation means imitating a real banking system through a mathematical model so you can test what-if plans safely on paper or on a computer without disrupting live counters. It is used when a problem is too complex for a direct formula: a teller queue, the cash in an ATM, a stress test on the loan book. Outside banking, air-traffic control uses it too.
N006 · One quick thought before we touch any numbers. Simulation imitates a real system. So can a bank use it to look back at an old bottleneck, or only to plan ahead? (pause 5 s)
N007 · Both. It helps trace why a past queue built up, and it forecasts how a new plan will behave tomorrow. And managers use it along with their other statistical tools, not in place of them.

## The Five Steps and Random-Number Tags
N008 · To rehearse Farooq's mornings without moving real cash, we use Monte Carlo simulation—a method that feeds random numbers into a probability table to generate artificial days of demand. Here are the five steps. Do not learn them now; we will do each one with Farooq's numbers right after.
N009 · Step one: define the uncertain variable—here, daily demand for cash packets. Step two: turn past counts into probabilities by dividing each frequency by the total number of days, and add them down to build cumulative probabilities ending at one.
N010 · Step three: assign non-overlapping two-digit random-number tags to each demand level, matching its exact share of the hundred numbers from zero zero to nine nine. Step four: read each given random number and match it to its demand bucket across your simulated days. Step five: compute the simulated average demand, and any profit or cost the branch wants to check.
N011 · Here is Farooq's table, built from his last one hundred working days. Follow the first row. Ten packets were needed on twenty days out of one hundred, so the probability is zero point two zero. Twenty packets were needed on thirty-five days: zero point three five. Add the two, and the cumulative probability is zero point five five. Thirty packets on thirty days is zero point three zero, and the total climbs to zero point eight five. Forty packets on fifteen days is zero point one five, and the total ends at one.
N012 · Now step three, slowly, because easy marks go missing here. We have one hundred two-digit random numbers running from zero zero up to nine nine. Because zero zero itself counts as the first number, a twenty-per cent share takes the twenty numbers from zero zero to one nine—not zero zero to two zero.
N013 · Count it on your fingers if you ever doubt it: zero zero to zero nine is ten numbers, and one zero to one nine is another ten numbers, making exactly twenty. If you wrote zero zero to two zero, you would have twenty-one numbers, and twenty would overlap with the next row.
N014 · So on Farooq's board, ten packets gets zero zero to one nine. Twenty packets takes the next thirty-five numbers, starting right at two zero and ending at five four—one less than fifty-five. Thirty packets takes five five to eight four—one less than eighty-five. And forty packets takes eight five to nine nine, which is fifteen numbers, closing the full hundred with zero gaps and zero overlaps.
N015 · One small caution on exam tables: occasionally an exam paper numbers its hundred tags from zero one to one hundred, using zero zero to stand for one hundred. Under that convention, twenty per cent gets zero one to two zero and the next thirty-five per cent gets two one to five five—still exactly twenty and thirty-five numbers. Always check whether the question starts at zero zero or zero one, and never mix the two.

## Five Days by Me, Five Days by You
N016 · Now let us run Step four and Step five together on that table. First, I will simulate five days using five two-digit random numbers drawn from a table: fourteen, sixty-two, forty-five, ninety-one, and twenty-eight.
N017 · Day one: fourteen sits inside zero zero to one nine, so demand is ten packets. Day two: sixty-two sits inside five five to eight four, so demand is thirty packets. Day three: forty-five sits inside two zero to five four, so demand is twenty packets. Day four: ninety-one sits inside eight five to nine nine, so demand is forty packets. Day five: twenty-eight sits inside two zero to five four, so demand is twenty packets.
N018 · Now pick up your basic exam calculator and add the five demands: ten, thirty, twenty, forty and twenty. The screen shows one hundred twenty packets. Divide by five: twenty-four packets a day.
N019 · Now it is your turn on the same Lucknow table, which stays on the board in front of you. Simulate the next five days using these five random numbers on the board: zero five, eighty-nine, sixty-four, ninety-two, and fifty-eight. Map each number to its packet demand, add the five demands, and divide by five to get your simulated average. (pause 30 s)
N020 · Let us check every day together. Zero five falls in zero zero to one nine, giving ten packets. Eighty-nine falls in eight five to nine nine, giving forty packets. Sixty-four falls in five five to eight four, giving thirty packets. Ninety-two falls in eight five to nine nine, giving forty packets. Fifty-eight falls in five five to eight four, giving thirty packets.
N021 · On your basic calculator: press ten, plus forty, plus thirty, plus forty, plus thirty, equals—one hundred fifty packets. Press divide by five, equals—thirty packets per day.

## Simulated Average Against Expected Value
N022 · Hold on, says Farooq, looking puzzled. My five-day run gave twenty-four packets a day, and your five-day run on the same table gave thirty packets a day. Which one is the true long-run average?
N023 · Let us compute the theoretical expected value from our probability lesson, where you multiply each demand by its probability and add the products. On your basic calculator, because there are no brackets, work one product at a time and jot each figure down.
N024 · Ten times zero point two zero equals two. Twenty times zero point three five equals seven. Thirty times zero point three zero equals nine. Forty times zero point one five equals six. Now add them: two plus seven plus nine plus six equals twenty-four packets per day.
N025 · Look at what just happened. The true long-run expected value is twenty-four packets a day. In my five-day draw, luck happened to land right on twenty-four; in your five-day draw, three high random numbers pulled the average up to thirty. So a short simulation run wanders randomly around the true expected value, and only when you simulate a large number of days does the sample mean settle close to twenty-four.
N026 · Why does this matter to a branch manager? If Farooq trusts a five-day trial that happened to run hot at thirty, he will over-order cash every morning and lock up idle vault money. In practice, banks run hundreds or thousands of simulated days on a computer before setting branch cash limits.

## What Simulation Can and Cannot Do
N027 · Kalpana joins the desk from the regional office and asks the sharpest question of the morning: once Farooq runs a thousand simulated days, will simulation hand him the mathematically best number of packets to order? Think for a moment before answering. (pause 5 s)
N028 · No. Simulation does not find the best answer on its own, and papers ask this. Linear programming optimises; simulation only tests the specific plan you give it. If Farooq asks what happens if he stocks twenty-five packets, simulation estimates his average sales and shortage; if he wants to compare stocking thirty packets, he runs the simulation again and compares the two outcomes.
N028a · What else goes against it? It takes time, money, and people who know computers. Every run is only an estimate. And if the chances you put in are wrong, the answer is wrong.
N028b · A paper may give you three statements. One, it studies a real system through a model. Two, it needs computer knowledge. Three, it imitates the real system. Which are true? (pause 5 s)
N028c · All three. And if they ask where it is not used, look for the job where a plain formula gives the exact answer, like simple interest. Queues, stock, traffic and weather are all uncertain, so simulation helps there.
N029 · Before we leave Farooq's counter, three terms from his own set-up that come up in papers.
N030 · First, every simulation separates controllable inputs, the ones Farooq decides, such as how many packets to stock, from uncontrollable inputs, such as how many customers walk in.
N030a · Two checks come before anyone trusts the model, and their names look alike. Verification asks: did we build the model correctly, with no mistakes in the program? Validation asks: does it behave like the real branch?
N031 · Second, a simulation clock can advance in two ways. With fixed time steps, we check the counter at equal gaps, say every five minutes, and we may miss exactly when something happened. With next-event steps, the clock jumps straight from one customer to the next and skips the quiet minutes.
N032 · Third, you must set a clear stopping rule: stop after a fixed simulated period such as an eight-hour banking day, stop after a fixed count of customers or trials, or run until the average stops moving much, which is called a steady state.

## Case Study: Musi Commercial Bank, Warangal
N033 · Time to put all of this to work in a five-question exam-style case at a fresh branch. Srinath, Padmaja and Raghuram work at Musi Commercial Bank in Warangal. Their forex desk stocks thirty prepaid travel cards every morning; each card sold earns eighty rupees of net fee income, while each unsold card at day-end costs twenty rupees in holding and expiry loss.
N034 · Over the past fifty working days, daily demand for travel cards was twenty cards on fifteen days, thirty cards on twenty days, forty cards on ten days, and fifty cards on five days. That table stays on the board for all five questions, along with four random numbers for a four-day trial: eighteen, seventy-four, forty-two, and ninety-five.
N035 · Question one. Using the zero zero to nine nine convention, what is the probability for a demand of thirty cards, and what exact two-digit random-number tag interval does Padmaja assign to that row? (pause 20 s)
N036 · Twenty days divided by fifty total days equals zero point four zero. The first row, twenty cards, took fifteen divided by fifty, or zero point three zero—tags zero zero to two nine. Adding zero point four zero brings cumulative probability to zero point seven zero, so thirty cards gets tags three zero to six nine. The near miss is writing three zero to seven zero, which sneaks in forty-one numbers instead of forty.
N037 · Let us finish the remaining two tag rows on the board before Question two: forty cards has probability zero point two zero, cumulative zero point nine zero, tags seven zero to eight nine; fifty cards has probability zero point one zero, cumulative one point zero zero, tags nine zero to nine nine.
N038 · Question two. Using the four random numbers on the board—eighteen, seventy-four, forty-two, and ninety-five—compute the average simulated daily demand over those four days. (pause 15 s)
N039 · Map each random number: eighteen gives twenty cards, seventy-four gives forty cards, forty-two gives thirty cards, and ninety-five gives fifty cards. On your basic calculator: twenty plus forty plus thirty plus fifty equals one hundred forty; divide by four equals thirty-five cards per day. Do not mix it up with twenty-seven point five—that happens if you cap demand at the stock of thirty before averaging, which gives average sales rather than average demand.
N040 · Question three. Remember that Warangal stocks exactly thirty cards each morning, earns eighty rupees per card sold, and loses twenty rupees per unsold card. What is the branch's net profit across all four simulated days combined? (pause 25 s)
N041 · Go day by day. On day one only twenty are asked for: twenty sold, ten left over. On the other three days demand reaches the stock or passes it, so all thirty are sold. That makes one hundred ten cards sold and ten left. One hundred ten times eighty is eight thousand eight hundred. Ten times twenty is two hundred. The profit is eight thousand six hundred rupees. Whoever answers eight thousand eight hundred forgot the ten cards nobody bought.
N042 · Question four. Suppose on day five, Padmaja tests a dynamic stocking rule: order whatever number of cards was demanded the previous day. Day four's demand was fifty cards, so she stocks fifty cards on day five, and day five's random number is twelve. What is day five's net profit? (pause 15 s)
N043 · Random number twelve sits in zero zero to two nine, so day five demand is twenty cards. Having stocked fifty cards, Padmaja sells twenty cards and is left with thirty unsold cards. On your basic calculator: twenty times eighty equals one thousand six hundred rupees; thirty times twenty equals six hundred rupees; one thousand six hundred minus six hundred equals one thousand rupees net profit. Watch out for one thousand six hundred rupees—that ignores the steep six hundred rupee loss from over-ordering based on yesterday's spike.
N044 · Question five. Srinath looks at the four-day net profit of eight thousand six hundred rupees and asks Raghuram: does this run prove that stocking thirty cards is the mathematically best policy for Warangal? Give the two reasons why Raghuram should say no. (pause 10 s)
N045 · First, simulation is a what-if testing tool, not an optimisation tool—it only measures the policy you feed into it, so we have not even tested stocking thirty-five or forty cards. Second, four days is far too short a run; random luck makes small samples wander wildly, so Raghuram needs many more simulated days before recommending a permanent branch policy. Another common slip is blaming the random-number table itself, when the real flaw is treating a tiny what-if trial as an exact optimum.

## Closing Recall and Homework
N046 · Before we close Module A, pause and say four things from memory: the two-digit tag end rule, what a short run does, what simulation cannot guarantee, and the two ways a simulation clock can advance. (pause 20 s)
N047 · Here they are: for zero zero to nine nine tags, each row ends one below the cumulative percentage so zero zero to one nine holds twenty numbers; a short run wanders around the true expected value; simulation tests a policy rather than finding a guaranteed mathematical optimum; and a simulation clock advances either in fixed time ticks or by jumping from one event to the next.
N048 · Here is one quick homework problem for your Module A revision. In a zero zero to nine nine random-number table, if an event has a probability of zero point one five and the previous cumulative probability was zero point four zero, what exact two-digit random-number interval do you assign to this event?
N049 · Back in Lucknow, Farooq closes his strongroom register, Dheeraj stacks his last set of sheets, and Alka switches off the desk lamp as Kalpana waves from the doorway—our Gomti Bank team has walked with us through every corner of quantitative banking, and we leave them ready for Monday morning. Take a quiet breath, be proud of finishing Module A, and I will meet you fresh when people management begins in Module B.
