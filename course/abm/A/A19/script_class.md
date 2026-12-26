# A19 · "Turning Two Columns into a Forecast: Linear Regression, the Two Lines, and Standard Error of Estimate" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r2 (`research/abm/inbox/gemini_ABM_SCRIPT_A19_r2.md`), corrected by Claude; sums and rules checked · blind listening r1: 7 / 7 / 9 / 8, fixed; r2: 8.5 / 8 / 9 / 8.5, fixed
- Syllabus: A6.2 (regression). Facts with opened sources: `gemini_ABM_SCRIPT_A19_r2_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative); case: Indravati Bank, Jagdalpur: Mukul, Leela, Tushar.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Dheeraj closes his notebook on last class's correlation check: a correlation of minus zero point seven zero squares to plus zero point four nine. So forty-nine per cent of the movement is explained and fifty-one per cent is not. The square has no minus sign.

> 1 S: Lucknow credit desk; Dheeraj closes correlation notebook · N: "r = −0.70 → r² = +0.49 (49% explained, 51% unexplained)"

N002 · Step up beside Dheeraj's desk in Lucknow — keep your basic calculator close, and let us turn two moving columns into a forecast a branch manager can act on.

> 2 C: "CAIIB Advanced Bank Management · Module A · Linear Regression & Standard Error of Estimate (OpenStax §13.4 · IGNOU Unit 14) · May / June 2027"

N003 · Regional Credit Head Kalpana has sent Alka a one-line question on the five Lucknow months we studied last time, where marketing spend in lakh rupees sat beside new deposits in crore rupees.

> 3 S: Alka opens Kalpana's memo beside the five-branch Lucknow table

N004 · Across those five months, marketing spend climbs from two lakh up to ten lakh rupees, while fresh deposits climb from ten crore up to twenty-eight crore rupees.

> 4 B: Lucknow 5-branch table — X (₹ lakh): 2, 4, 6, 8, 10 | Y (₹ crore): 10, 13, 18, 21, 28

N005 · Kalpana wants one plain number before she approves next month's budget: if Lucknow spends twelve lakh rupees on marketing, how many crore rupees of new deposits should Alka expect?

> 5 N: "Kalpana's question: Spend X = ₹12 lakh → Forecast deposits Y = ?"

N006 · By the end you will build both regression lines on a basic calculator, read correlation straight from two slopes, and say how far off a forecast usually is.

> 6 M: Lesson compass — "Y on X · X on Y · r from Slopes · Standard Error · Extrapolation"

## Drawing the Best-Fit Line of Y on X

N007 · Last time, correlation only told Alka that marketing spend and fresh deposits move strongly together, without giving her a rupee forecast for twelve lakh.

> 7 B: Split note — "Correlation: strength & direction | Regression: prediction equation"

N008 · To turn a relationship into a forecast, we fit the regression line of Y on X, where X is the known driver we control and Y is the outcome we want to predict.

> 8 C: "Regression line of Y on X: ŷ = a + b_yx · x"

N009 · In that equation, predicted Y equals the intercept plus the slope of Y on X times X, and textbooks write that slope of Y on X as b y x.

> 9 N: "ŷ = predicted Y · a = intercept · b_yx = slope of Y on X"

N010 · The intercept is where the line crosses the vertical axis when spend is zero, and the slope of Y on X tells Alka how many extra crore of deposits arrive for every extra one lakh spent.

> 10 G: Highlight intercept a on vertical axis and slope rise per 1-unit X

N011 · Out of all the straight lines Dheeraj could draw through Lucknow's five dots, ordinary least squares picks the one line that makes the sum of squared vertical errors between actual deposits and predicted deposits as small as possible.

> 11 B: Scatter plot of 5 dots with vertical residual bars (y − ŷ) · N: "OLS minimizes Σ(y − ŷ)²"

N012 · Why do we square every vertical miss before adding them up? Because positive misses above the line and negative misses below the line would otherwise cancel each other out and make a terrible line look spotless.

> 12 G: Show +error and −error cancelling without squares; squares keep every miss positive

N013 · Now the slope. Exams give you the inputs in three ways, and one rule holds in all three: we predict Y from X, so X sits at the bottom. Take the first way now, and the other two when a sheet needs them.

> 13 C: "Slope of Y on X → X at the bottom, every time"

N014 · The first way starts from gaps. For each month, how far is X from its average, and how far is Y from its average? Multiply the two gaps and add up: that is the sum of cross products. Divide it by the sum of the squared X gaps.

> 14 C: "Slope of Y on X = Σdx·dy ÷ Σdx²" · G: Σdx² at the bottom

N017 · Once you know the slope, finding the intercept takes one step because every least squares line is guaranteed to pass straight through the point of averages, mean X and mean Y.

> 17 C: "Intercept: a = ȳ − (slope of Y on X) × x̄ · Line always passes through (x̄, ȳ)"

N018 · So the intercept equals mean Y minus the slope of Y on X times mean X.

> 18 B: Write a = ȳ − b_yx · x̄ below the Lucknow summary box

N019 · Alka needs to reply to Kalpana's twelve-lakh budget note before lunch, so let us run Lucknow's numbers right now: mean marketing spend is six lakh, mean deposits is eighteen crore, the sum of squared X deviations is forty, and the sum of cross products is eighty-eight.

> 19 B: Lucknow summary — "n = 5 · x̄ = 6 · ȳ = 18 · Σdx² = 40 · Σdy² = 198 · Σdx·dy = 88"

N020 · First find the slope of Y on X: divide the cross-product sum eighty-eight by the squared X deviations forty, and eighty-eight divided by forty gives two point two zero.

> 20 B: Step 1 — "Slope = 88 ÷ 40 = 2.20 crore per lakh"

N021 · In plain branch terms, every extra one lakh rupees Lucknow spends on marketing brings in roughly two point two zero crore rupees of fresh deposits.

> 21 N: "2.20 = ₹2.20 crore extra deposits per ₹1 lakh spend"

N022 · Next find the intercept: multiply the slope two point two zero by mean spend six to get thirteen point two zero, then subtract thirteen point two zero from mean deposits eighteen to get four point eight zero.

> 22 B: Step 2 — "2.20 × 6 = 13.20 · a = 18 − 13.20 = 4.80"

N023 · So Lucknow's regression line of Y on X is predicted deposits equals four point eight zero plus two point two zero times marketing spend.

> 23 C: "Lucknow Y on X: ŷ = 4.80 + 2.20x"

N024 · Now plug in Kalpana's twelve lakh rupees: multiply two point two zero by twelve to get twenty-six point four zero, then add the intercept four point eight zero to get thirty-one point two zero crore rupees.

> 24 B: Step 3 — "2.20 × 12 = 26.40 · ŷ(12) = 4.80 + 26.40 = 31.20 crore"

N025 · That gives Alka a grounded answer for Kalpana: a twelve-lakh marketing push points to about thirty-one point two zero crore in fresh deposits, and not a guess from last month.

> 25 S: Alka writes ₹31.20 crore on Kalpana's budget memo

N025a · Before the note goes out, Dheeraj has a doubt. X is in lakh rupees and Y is in crore rupees. Is that allowed in one line?

> 1 C: "X in ₹ lakh · Y in ₹ crore → allowed?" · H: 5 s

N025b · Yes. X and Y never need the same unit, and past exams have asked this. X can be square feet and Y can be rupees. The slope only says how much Y changes for one unit of X.

> 1 N: "X and Y may have different units"


N026 · Right then, Farooq places a second sheet on the desk from another cluster where the branch manager wants to forecast quarterly fee income Y when outreach spend X reaches fourteen lakh.

> 26 S: Farooq hands Dheeraj a regional summary card

N027 · The sheet gives four figures: covariance of X and Y is one hundred eight, standard deviation of X is six, mean X is ten, and mean Y is forty-five.

> 27 B: Regional sheet — "Cov(X,Y) = 108 · σ_x = 6 · x̄ = 10 · ȳ = 45 · Forecast at X = 14"

N027a · No gaps this time, so here is the second way. Divide the covariance by the variance of X. X is still at the bottom.

> 1 C: "Slope of Y on X = Cov(X, Y) ÷ variance of X"


N028 · Dheeraj starts to divide one hundred eight by six, and Alka taps his wrist. Six is the standard deviation. The variance is its square.

> 28 S: Alka stops Dheeraj at the calculator · N: "Denominator is σ_x², never σ_x"

N029 · Your turn now: build the regression line of Y on X from those four numbers and forecast fee income when spend is fourteen, pausing the video if you want a little extra time on the keys.

> 29 C: "Find Y on X line & ŷ(14) | Cov = 108, σ_x = 6, x̄ = 10, ȳ = 45" · H: 30 s

N030 · Let us work it out step by step: first square the standard deviation of X, so six times six equals thirty-six.

> 30 B: Step 1 — "σ_x² = 6 × 6 = 36"

N031 · Now divide covariance one hundred eight by variance thirty-six, which gives a slope of Y on X equal to three.

> 31 B: Step 2 — "Slope = 108 ÷ 36 = 3.0"

N032 · Next find the intercept: multiply slope three by mean X ten to get thirty, and subtract thirty from mean Y forty-five to get fifteen, so the line is predicted Y equals fifteen plus three X.

> 32 B: Step 3 — "a = 45 − (3 × 10) = 15 → ŷ = 15 + 3x"

N033 · Plug in fourteen: three times fourteen is forty-two, plus fifteen gives fifty-seven lakh rupees.

> 33 B: Step 4 — "ŷ(14) = 15 + (3 × 14) = 15 + 42 = 57"

N034 · So fourteen lakh of outreach points to fifty-seven lakh of fee income. If you forget to square the six, the slope comes out as eighteen, six times too steep.

> 34 N: "Forecast = ₹57 lakh · Trap avoided: 108 ÷ 6 = 18 is wrong"

N034a · The third way is for a question that gives the correlation. Multiply it by the standard deviation of Y, and divide by the standard deviation of X. Once more, X is at the bottom.

> 1 C: "Slope of Y on X = r × σ_y ÷ σ_x"


## Rearranging a Jumbled Line, Increments, and Units

N035 · Once you have those three ways to build a slope from data, watch for another exam twist: sometimes the paper does not give you raw data at all. It gives a finished line, but in a jumbled form. Kalpana's analyst sends one just like that: five Y minus twenty X minus one hundred equals zero, and Alka wants to know how much extra spend X is needed to lift deposits Y by twenty-eight units.

> 35 S: Alka reads analyst email · B: "5Y − 20X − 100 = 0 · Target ΔY = 28 → Find ΔX"

N036 · Whenever an equation arrives jumbled like this, isolate Y alone on the left before reading the slope: move minus twenty X and minus one hundred to the right so they turn positive, giving five Y equals one hundred plus twenty X.

> 36 B: Step 1 — "5Y = 100 + 20X"

N037 · Now divide every single term by five, which leaves Y equals twenty plus four X, so the slope of Y on X is four.

> 37 B: Step 2 — "Y = 20 + 4X → slope = 4"

N038 · Because every one-unit rise in X lifts Y by four units, divide the target rise twenty-eight by the slope four, and twenty-eight divided by four gives seven units.

> 38 B: Step 3 — "ΔX = ΔY ÷ slope = 28 ÷ 4 = 7"

N039 · The intercept, twenty, never entered this sum. When the question asks only for a change, the fixed part drops out.

> 39 N: "For increments: ΔX = ΔY ÷ slope (intercept cancels)"

N040 · Try a quick increment check for a retail desk whose loan equation is Y equals eighty plus eight X: if the branch wants Y to rise by twenty units, how much must X increase?

> 40 C: "Y = 80 + 8X · Target ΔY = 20 → Find ΔX" · H: 10 s

N041 · Divide the target rise twenty by the slope eight, and twenty divided by eight gives two point five units, leaving the intercept eighty untouched.

> 41 B: "ΔX = 20 ÷ 8 = 2.5 (intercept 80 cancels)"

## Why There Are Two Lines: The Line of X on Y

N046 · Just before closing, Kalpana sends a reverse question: suppose head office fixes a deposit target Y first and asks how much marketing spend X a branch must budget to reach it.

> 46 S: Kalpana's follow-up note arrives — "Given deposit target Y, budget spend X"

N047 · Dheeraj grabs his pen to take Lucknow's line, Y equals four point eight zero plus two point two zero X, and algebraically flip it around to solve for X, and Alka stops him right away.

> 47 S: Alka shakes her head as Dheeraj tries to invert Y = 4.80 + 2.20x

N048 · You cannot just flip Y on X backward to predict X from Y, because Y on X was built to shrink vertical errors, whereas predicting X from Y must shrink horizontal errors, which produces a genuinely different line unless correlation is perfect plus one or minus one.

> 48 B: Side-by-side sketch — "Y on X: vertical errors | X on Y: horizontal errors"

N049 · That second line is the regression line of X on Y, where predicted X equals a new intercept plus the slope of X on Y times Y, and textbooks write that slope as b x y.

> 49 C: "Regression line of X on Y: x̂ = a' + b_xy · y"

N050 · All three ways still work, with one change. We now predict X, so Y goes to the bottom. Divide the cross products by the squared Y gaps, or the covariance by the variance of Y.

> 50 C: "Slope of X on Y: b_xy = Σdx·dy ÷ Σdy² = Cov(X,Y) ÷ σ_y² = r × (s_x ÷ s_y)"

N051 · And because this line also passes through the same point of averages, its intercept equals mean X minus the slope of X on Y times mean Y.

> 51 B: "a' = x̄ − (slope of X on Y) × ȳ"

N052 · Alka needs this reverse line so she can budget marketing spend whenever Kalpana hands down a deposit target, so let us run Lucknow's numbers: cross-product sum is eighty-eight, sum of squared Y deviations is one hundred ninety-eight, mean X is six, and mean Y is eighteen.

> 52 B: Lucknow X on Y inputs — "Σdx·dy = 88 · Σdy² = 198 · x̄ = 6 · ȳ = 18"

N053 · Divide eighty-eight by one hundred ninety-eight on your calculator, and you get zero point four four four four as the slope of X on Y.

> 53 B: Step 1 — "Slope of X on Y = 88 ÷ 198 = 0.4444"

N054 · Now the intercept. Zero point four four four four times mean deposits eighteen rounds to eight. Mean spend six minus eight gives minus two.

> 54 B: Step 2 — "(88 ÷ 198) × 18 = 8.00 · a' = 6 − 8 = −2.00"

N055 · So the line of X on Y is: spend equals minus two, plus zero point four four four four times deposits. Each extra crore of target calls for about zero point four four lakh of extra marketing.

> 55 C: "Lucknow X on Y: x̂ = −2.00 + 0.4444y"

N056 · Put both Lucknow lines on the same graph and notice one striking geometric fact: both lines cross right at the point of averages, mean X six and mean Y eighteen.

> 56 G: Two crossing lines meeting at dot (x̄, ȳ) = (6, 18)

N057 · That always holds, which means whenever a past exam gives you two regression equations without any data table and asks for the two means, you simply solve the two equations together and their crossing point gives you mean X and mean Y.

> 57 C: "Both lines ALWAYS intersect at (x̄, ȳ)"

N058 · The angle between those two crossing lines also speaks for itself: when correlation is zero, the two lines stand perpendicular at ninety degrees, and as correlation grows stronger toward plus one or minus one, the scissors close until both lines merge into one single line.

> 58 B: Angle visual — "r = 0 → 90° perpendicular | r = ±1 → lines coincide (0°)"

N059 · Now Farooq brings a staffing puzzle from Lucknow's loan processing desk: he wants to estimate how many staff hours X to roster when thirty-five loan files Y arrive on a busy morning.

> 59 S: Farooq holds a staffing roster sheet for 35 loan files

N060 · His past records give four numbers: mean hours X is twelve, mean files Y is thirty, covariance of X and Y is twenty, and standard deviation of Y is five.

> 60 B: Staffing data — "x̄ = 12 · ȳ = 30 · Cov(X,Y) = 20 · σ_y = 5 · Estimate X when Y = 35"

N061 · Work out the regression line of X on Y and estimate the staffing hours needed for thirty-five files, pausing the video if you want extra time.

> 61 C: "Find X on Y line & x̂(35) | x̄ = 12, ȳ = 30, Cov = 20, σ_y = 5" · H: 30 s

N062 · First square the standard deviation of Y: five times five equals twenty-five.

> 62 B: Step 1 — "σ_y² = 5 × 5 = 25"

N063 · Divide covariance twenty by variance twenty-five, and twenty divided by twenty-five gives zero point eight zero as the slope of X on Y.

> 63 B: Step 2 — "Slope of X on Y = 20 ÷ 25 = 0.80"

N064 · Next find the intercept: multiply zero point eight zero by mean files thirty to get twenty-four, then subtract twenty-four from mean hours twelve to get minus twelve, giving predicted X equals minus twelve plus zero point eight zero Y.

> 64 B: Step 3 — "a' = 12 − (0.80 × 30) = −12 → x̂ = −12 + 0.80y"

N065 · Now plug in thirty-five files: zero point eight zero times thirty-five is twenty-eight, and minus twelve plus twenty-eight equals sixteen hours.

> 65 B: Step 4 — "x̂(35) = −12 + (0.80 × 35) = −12 + 28 = 16 hours"

N066 · Sixteen staff hours for thirty-five files. Farooq writes it on the roster.

> 66 N: "Roster 16 staff hours for 35 loan files"

## Finding Correlation from the Two Slopes

N067 · Dheeraj looks at Lucknow's two slopes side by side and notices something neat: one slope has the standard deviation of Y divided by the standard deviation of X, and the other has the standard deviation of X divided by the standard deviation of Y, so multiplying them cancels both standard deviations completely and leaves correlation squared.

> 67 B: Proof strip — "(r × s_y/s_x) × (r × s_x/s_y) = r²"

N068 · Therefore, correlation r equals the square root of the product of the two slopes, and it always takes the same sign as the two slopes.

> 68 C: "r = ±√(b_yx × b_xy) · Sign matches the common sign of both slopes"

N069 · Let us check Lucknow's two slopes right now as a real cross-check: multiply two point two zero by zero point four four four four to get zero point nine seven seven eight, press square root, and you get plus zero point nine eight eight eight — matching our correlation class to four decimal places.

> 69 B: Lucknow cross-check — "√(2.20 × 0.4444) = √0.9778 = +0.9888"

N070 · Three checks follow straight from this link.

> 70 M: Three consequences of b_yx × b_xy = r²

N071 · First, both slopes and correlation always carry the same sign: if both slopes are negative, correlation must be negative, so never forget the minus sign after pressing the square root key.

> 71 N: "Rule 1: Both slopes and r always share the same sign"

N072 · Second, because correlation squared can never exceed one, the product of the two slopes can never exceed one — if one slope is bigger than one, the other must be smaller than one to keep their product at or below one.

> 72 N: "Rule 2: b_yx × b_xy = r² ≤ 1 (never > 1)"

N073 · Third, if a question hands you two unlabeled equations and asks which is Y on X and which is X on Y, test one pairing: if the product of the two slopes turns out larger than one, that pairing is impossible, so flip them.

> 73 N: "Rule 3: Unlabeled lines → if product > 1, swap the assignment"

N074 · Farooq pulls out a service-quality sheet where branch queue wait time pushes customer satisfaction down, giving a slope of Y on X equal to minus one point six zero and a slope of X on Y equal to minus zero point four zero, and Alka wants to know how strong that negative pull really is.

> 74 S: Farooq shows queue-time vs satisfaction sheet · B: "b_yx = −1.60 · b_xy = −0.40 → Find r"

N075 · Multiply one point six zero by zero point four zero to get zero point six four, press square root to get zero point eight zero, and then attach the common minus sign of both slopes so correlation equals minus zero point eight zero.

> 75 B: "1.60 × 0.40 = 0.64 → √0.64 = 0.80 → both negative → r = −0.80"

N076 · So long queues and unhappy customers go together strongly. Alka asks for a second teller at peak hours.

> 76 N: "r = −0.80 → strong negative drag from queue wait time"

N077 · Now check a recovery sheet yourself: comparing overdue days against recovery rate gives a slope of Y on X equal to minus one point two five and a slope of X on Y equal to minus zero point two zero — what is the correlation coefficient r?

> 77 C: "b_yx = −1.25 · b_xy = −0.20 → Find r" · H: 10 s

N078 · Multiply one point two five by zero point two zero to get zero point two five, press square root to get zero point five zero, and attach the common minus sign to get minus zero point five zero.

> 78 B: "1.25 × 0.20 = 0.25 → √0.25 = 0.50 → r = −0.50"

N079 · A moderate negative link: the longer an account is overdue, the less of it comes back.

> 79 N: "r = −0.50 → moderate inverse pull"

## Standard Error of Estimate and Extrapolation

N080 · Kalpana replies to Alka's thirty-one point two zero crore deposit forecast with one sharp risk question: how wide is the typical miss around your regression line?

> 80 S: Kalpana's reply on Alka's screen — "How wide is the usual miss?"

N081 · The tool that answers Kalpana is the standard error of estimate, which is simply the standard deviation of the prediction errors around the regression line — the smaller it is, the tighter the actual dots hug the line, and if every dot sits dead on the line, it equals zero.

> 81 C: "Standard Error of Estimate (S_e) = typical size of prediction errors (y − ŷ)"

N082 · For simple linear regression, the standard error of estimate equals the square root of the sum of squared errors divided by n minus two.

> 82 C: "S_e = √[ SSE ÷ (n − 2) ]"

N083 · Look at the bottom: n minus two, never n and never n minus one. The line has already used the data twice, once to fix the intercept and once to fix the slope. Textbooks call this losing two degrees of freedom.

> 83 G: Highlight (n − 2) in denominator · N: "2 parameters estimated (intercept & slope)"

N084 · There is a quick way to the sum of squared errors. Start with all the movement in Y: the sum of its squared gaps. Take away the part the line explains: the slope times the sum of cross products. What is left over is the error.

> 84 C: "Shortcut: SSE = Σdy² − (slope of Y on X × Σdx·dy)"

N085 · Alka wants to send Kalpana that exact error band for Lucknow's five months, where the sum of squared Y deviations is one hundred ninety-eight, the slope of Y on X is two point two zero, and the cross-product sum is eighty-eight.

> 85 B: Lucknow S_e inputs — "n = 5 · Σdy² = 198 · slope = 2.20 · Σdx·dy = 88"

N086 · Multiply slope two point two zero by eighty-eight to get one hundred ninety-three point six zero, then subtract that from one hundred ninety-eight to leave four point four zero as the sum of squared errors.

> 86 B: Step 1 — "2.20 × 88 = 193.60 · SSE = 198 − 193.60 = 4.40"

N087 · Dheeraj starts to divide four point four zero by five, and Alka points to the denominator: five minus two is three, so divide four point four zero by three to get one point four six six seven.

> 87 B: Step 2 — "n − 2 = 5 − 2 = 3 · 4.40 ÷ 3 = 1.4667"

N088 · Press the square root key on one point four six six seven, and the standard error of estimate equals one point two one one one crore rupees.

> 88 B: Step 3 — "S_e = √1.4667 = 1.2111 crore"

N089 · So Alka tells Kalpana that the forecast of thirty-one point two zero crore is usually off by about one point two one crore, up or down.

> 89 N: "Typical miss ≈ ±₹1.21 crore around the line"

N089a · Kalpana wants more than "usually". She wants a band that is right nineteen times out of twenty. With many branches in the data, we take one point nine six standard errors on each side.


> 1 S: the regression line with a shaded band on both sides "forecast ± 1.96 × standard error · 95 %"

N089b · So if a forecast is fifty crore and the standard error is three crore, pause the video if you need a moment and find the ninety-five per cent band.


> 1 C: "50 ± 1.96 × 3 = ? to ?" · H: 18 s

N089c · Multiply one point nine six by three, and you get five point eight eight on each side. From forty-four point one two to fifty-five point eight eight crore.


> 1 B: calculator "1.96 × 3 = 5.88 · 50 − 5.88 = 44.12 · 50 + 5.88 = 55.88"

N090 · Now try a standard error of estimate sum yourself: a branch analyst fits a simple linear regression across six branches and gets a sum of squared errors equal to sixteen, so what is the standard error of estimate?

> 90 C: "n = 6 · SSE = 16 → Find Standard Error of Estimate" · H: 10 s

N091 · Subtract two from six to get four, divide sixteen by four to get four, and take the square root of four to get two point zero zero.

> 91 B: "n − 2 = 4 · 16 ÷ 4 = 4 · S_e = √4 = 2.00"

N092 · Dividing by six would have given one point six three and dividing by five would have given one point seven nine, both understating the real forecast error that the branch must plan for.

> 92 N: "Trap: ÷ 6 → 1.63 (wrong) · ÷ 5 → 1.79 (wrong) · ÷ 4 → 2.00 (right)"

N093 · Before we step out of Lucknow, Farooq jokes that if twelve lakh brings thirty-one crore, then spending fifty lakh on marketing must bring over one hundred fourteen crore.

> 93 S: Farooq sketches X = 50 on the whiteboard; Alka raises a hand

N094 · Alka shuts that idea down right away: Lucknow's line was built only on spends between two lakh and ten lakh rupees, so forecasting at twelve lakh sits right beside the observed edge and is reasonable with caution.

> 94 B: Range bar — "Observed X: ₹2L to ₹10L · X = 12L (near edge) vs X = 50L (far outside)"

N095 · Plugging in fifty lakh is dangerous extrapolation far outside the observed data, because once spend climbs that high, the local market saturates and the straight-line pattern bends or breaks down completely.

> 95 N: "Extrapolation far outside observed X is a risky guess, not a forecast"

N095a · One last slope shortcut shows up in past papers when a question does not give you the gaps from the mean, only plain totals. Put n times the sum of XY minus sum of X times sum of Y on top, and below it put n times the sum of X squared minus the square of the sum of X.


> 1 C: "b = (n × ΣXY − ΣX × ΣY) ÷ (n × ΣX² − (ΣX)²)"

N095b · Pause the video and try it on five branches where the sum of X is fifteen, the sum of Y is forty, the sum of XY is one hundred forty, and the sum of X squared is fifty-five: what is the slope?


> 1 C: "n 5 · ΣX 15 · ΣY 40 · ΣXY 140 · ΣX² 55 · b = ?" · H: 30 s

N095c · On top, five times one hundred forty is seven hundred, minus fifteen times forty which is six hundred, leaving one hundred. Below, two hundred seventy-five minus two hundred twenty-five is fifty. The slope is two.


> 1 B: calculator "5 × 140 − 15 × 40 = 100 · 5 × 55 − 15 × 15 = 50 · 100 ÷ 50 = 2"

N095d · And the intercept, as always, is mean of Y minus slope times mean of X. Here mean of Y is forty divided by five, which is eight, and mean of X is fifteen divided by five, which is three. So eight minus two times three is two.


> 1 B: "a = 8 − 2 × 3 = 2 · line: Y = 2 + 2X"

## Case Study: Indravati Bank, Jagdalpur

N096 · Now step into a fresh five-question branch case at Indravati Bank in Jagdalpur, where Branch Manager Mukul, Credit Officer Leela, and Audit Officer Tushar are reviewing twelve branches to see how annual credit growth X in per cent drives annual non-performing asset growth Y in per cent.

> 96 S: Indravati Bank, Jagdalpur — Mukul, Leela, Tushar reviewing 12-branch credit sheet

N097 · Leela places their twelve-branch summary sheet on the table: mean credit growth is fourteen per cent, mean non-performing asset growth is forty per cent, covariance of X and Y is sixty, standard deviation of X is five, standard deviation of Y is fifteen, and the sum of squared errors around the Y on X line is nine hundred seventy-two.

> 97 B: Jagdalpur 12-branch sheet — "n = 12 · x̄ = 14% · ȳ = 40% · Cov = 60 · σ_x = 5 · σ_y = 15 · SSE = 972"

N098 · First, Mukul wants the working equation linking credit growth to non-performing asset growth so he can stress-test next year's targets: using covariance sixty, standard deviation of X five, mean X fourteen, and mean Y forty, find the regression line of Y on X, pausing the video if you need longer.

> 98 C: "Case Q1: Find Y on X line | Cov = 60, σ_x = 5, x̄ = 14, ȳ = 40" · H: 25 s

N099 · Square standard deviation five to get variance twenty-five, then divide covariance sixty by twenty-five to get a slope of Y on X equal to two point four zero.

> 99 B: Q1 Step 1 — "σ_x² = 25 · Slope = 60 ÷ 25 = 2.40"

N100 · Multiply two point four zero by mean credit growth fourteen to get thirty-three point six zero, and subtract that from mean non-performing asset growth forty to get an intercept of six point four zero, so the line is predicted Y equals six point four zero plus two point four zero X.

> 100 B: Q1 Step 2 — "a = 40 − (2.40 × 14) = 6.40 → ŷ = 6.40 + 2.40x"

N101 · If you got twelve, you divided by five and forgot to square it. A slope of two point four means that one per cent more credit growth goes with two point four per cent more growth in bad loans.

> 101 N: "Q1: ŷ = 6.40 + 2.40x · Near miss: 60 ÷ 5 = 12"

N102 · Second, Mukul plans eighteen per cent credit growth next year while a zonal circular asks about fifty per cent growth: using the line six point four zero plus two point four zero X, forecast non-performing asset growth at eighteen per cent and decide whether the line holds at fifty per cent.

> 102 C: "Case Q2: Forecast ŷ at X = 18%, and judge X = 50%" · H: 20 s

N103 · Multiply two point four zero by eighteen to get forty-three point two zero, and add six point four zero to get forty-nine point six zero per cent.

> 103 B: Q2 Step 1 — "ŷ(18) = 6.40 + (2.40 × 18) = 6.40 + 43.20 = 49.60%"

N104 · Eighteen per cent sits close to Jagdalpur's fourteen per cent average, whereas fifty per cent lies far outside the branch data: plugging fifty into this line is risky extrapolation, so Mukul budgets provisions near forty-nine point six zero per cent and refuses to rely on the line at fifty per cent.

> 104 N: "Q2: 49.60% at X = 18% · X = 50% = risky extrapolation"

N105 · Third, Audit Officer Tushar wants to know how tightly credit growth and bad-loan growth move together before filing his regional audit note: using covariance sixty, standard deviation of X five, and standard deviation of Y fifteen, find the correlation r. Remember, it is the covariance divided by the two standard deviations multiplied together.

> 105 C: "Case Q3: Compute r | Cov = 60, σ_x = 5, σ_y = 15" · H: 10 s

N106 · Multiply standard deviation five by standard deviation fifteen to get seventy-five, then divide covariance sixty by seventy-five to get plus zero point eight zero.

> 106 B: Q3 Solution — "r = 60 ÷ (5 × 15) = 60 ÷ 75 = +0.80"

N107 · Many pick covariance divided by just one standard deviation and land above one, which is impossible for correlation; a clean plus zero point eight zero tells Tushar's audit note that faster lending and rising non-performing assets move closely together in Jagdalpur.

> 107 N: "Q3: r = +0.80 (strong positive link)"

N108 · Fourth, Leela wants to work backward from a capped bad-loan figure to safe credit growth and verify that both lines agree: using covariance sixty and standard deviation of Y fifteen, find the slope of X on Y and check its product with two point four zero against correlation squared.

> 108 C: "Case Q4: Find slope of X on Y & verify product = r² | Cov = 60, σ_y = 15" · H: 26 s

N109 · Square fifteen to get variance two hundred twenty-five, divide sixty by two hundred twenty-five to get zero point two six six seven, and multiply two point four zero by zero point two six six seven to get zero point six four zero zero — which matches zero point eight zero squared.

> 109 B: Q4 Solution — "b_xy = 60 ÷ 225 = 0.2667 · 2.40 × 0.2667 = 0.6400 = (0.80)²"

N110 · Avoid dividing covariance by twenty-five instead of two hundred twenty-five, because predicting X from Y always puts Y's variance on the bottom; with both slopes reconciling to zero point six four, Leela has a verified reverse slope for her credit cap sheet.

> 110 N: "Q4: b_xy = 0.2667 · Reconciles to r² = 0.64"

N111 · Fifth, Tushar asks how wide the usual forecast miss is around Jagdalpur's line so Mukul can set his budget: with twelve branches and a sum of squared errors of nine hundred seventy-two, calculate the standard error of estimate.

> 111 C: "Case Q5: Find S_e | n = 12, SSE = 972" · H: 15 s

N112 · Subtract two from twelve to get ten, divide nine hundred seventy-two by ten to get ninety-seven point two, and press the square root key to get nine point eight six per cent.

> 112 B: Q5 Solution — "n − 2 = 10 · 972 ÷ 10 = 97.2 · S_e = √97.2 = 9.86%"

N113 · Do not fall for dividing by twelve to get nine point zero zero per cent, because a straight line always uses up two degrees of freedom; knowing the typical miss is about nine point eight six per cent either side tells Mukul to keep a clear provisioning buffer.

> 113 N: "Q5: S_e = 9.86% (÷ 12 → 9.00% is wrong)"

## Six Quick Exam-Style Questions

N114 · Mukul has his answers. Four short checks now, on points where easy marks are lost.

> 114 M: Six rapid exam checks — "Unlabeled Lines · Intersection · Angle · Units · Mixed Signs · OLS Target"

N115 · Question one: an exam gives two unlabeled lines, Y equals four plus two X and X equals one plus zero point three Y — does keeping the first as Y on X and the second as X on Y pass the slope-product check, or must you swap them?

> 115 C: "Q1: Y = 4 + 2X and X = 1 + 0.3Y — keep or swap?" · H: 7 s

N116 · Keep them as written: multiplying slope two by slope zero point three gives zero point six zero, which stays at or below one, whereas swapping them would produce a slope product above one, which is impossible.

> 116 B: "2 × 0.3 = 0.60 ≤ 1 → assignment valid"

N117 · Question two: the line of Y on X is Y equals two plus two X, and the line of X on Y is X equals one plus zero point four Y. What are the two means? Stop the video and work it out.

> 117 C: "Q2: Y = 2 + 2X and X = 1 + 0.4Y → Find (x̄, ȳ)" · H: 40 s

N118 · Both lines pass through the two means, so solve them together. In the second line, put two plus two X in place of Y. Zero point four times two is zero point eight, and zero point four times two X is zero point eight X. Add the one that was already there. So X equals one point eight plus zero point eight X.

> 118 B: "X = 1 + 0.4(2 + 2X) = 1.8 + 0.8X → 0.2X = 1.8 → x̄ = 9 · ȳ = 2 + 18 = 20 · check: 1 + 0.4 × 20 = 9 ✓"

N118a · Take zero point eight X to the left. Zero point two X equals one point eight, so mean X is nine. Now the first line: two plus twice nine is twenty. Mean Y is twenty.

> 1 C: "0.2X = 1.8 → x̄ = 9 · ȳ = 2 + 2 × 9 = 20"


N119 · Question three: what is the angle between the two regression lines when correlation is zero, and what happens to them when correlation is plus one or minus one?

> 119 C: "Q3: Angle between lines at r = 0 vs r = ±1?" · H: 8 s

N120 · At zero correlation they cross at ninety degrees, perpendicular to each other, and at plus one or minus one they coincide into a single straight line.

> 120 B: "r = 0 → 90° perpendicular · r = ±1 → coincide"

N123 · Question four: a junior officer reports that the slope of Y on X is plus one point two and the slope of X on Y is minus zero point five — what is wrong with that sheet?

> 123 C: "Q4: b_yx = +1.2, b_xy = −0.5 → What is wrong?" · H: 5 s

N124 · Both slopes must carry the same sign as correlation, so one positive slope and one negative slope is mathematically impossible and signals a calculation error.

> 124 N: "Impossible: both slopes must share one sign"

## Closing Recall and Next Class

N127 · Four things from memory. Where do the two lines always cross? Which sign does the correlation take? What do we divide by in the standard error of estimate? And why do we not forecast far beyond our data?

> 127 C: "Closing recall: Intersection · Sign rule · S_e denominator · Extrapolation" · H: 20 s

N128 · Both lines cross at the point of averages, correlation takes the common sign of both slopes, the standard error divides by n minus two, and forecasting far beyond observed X is risky extrapolation.

> 128 G: Tick all four closing recall pillars

> 1 M: centre "Linear Regression" · "Line Y on X: Y = a + byx × X; OLS minimises sum of squared vertical errors; Intercept a = meanY - byx×meanX; X and Y need not match units" · "Three Slope Formulas: Sum cross products / sum squared X; Covariance / variance of X (trap); r × (SD_Y / SD_X); Rearrange jumbled lines to isolate Y" · "Line X on Y: Cannot flip Y on X algebraically; Minimises horizontal errors, Y on bottom; Intercept = meanX - bxy×meanY; Both lines cross at (meanX, meanY)" · "Correlation from Slopes: r = root(byx × bxy); r takes common sign of slopes (trap); Product byx × bxy never exceeds 1; r=0 gives 90 degrees, +-1 coincides" · "Forecast Error and Limits: SE of estimate = root(SSE/(n-2)); SSE = sum(y²) - byx×sum(xy); Loses 2 degrees of freedom; Far beyond observed X is risky extrapolation"

N129 · One tiny habit before you put your pen down: jot on the top corner of your rough sheet that Y on X keeps X on the bottom and X on Y keeps Y on the bottom.

> 129 N: "Habit: Y on X → X below · X on Y → Y below"

N130 · And carry one homework sum into our next class on time series: given two regression lines, Y equals ten plus zero point eight X and X equals five plus zero point five Y, work out the correlation coefficient r on your basic calculator.

> 130 C: "Homework (A19): Y = 10 + 0.8X and X = 5 + 0.5Y → Find r"

N131 · Keep Lucknow's two crossing lines in your notebook. Next time we follow one branch ledger through the calendar.

> 131 C: "Next up: Time Series Analysis"
