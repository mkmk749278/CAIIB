# STUDENT_ABM_A_15: the whole subject as a student · A19 to A19

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_15.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 15 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Advanced Bank Management (ABM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```
Repair faults first: a question without its answer, a broken promise between classes, a word used before it is explained, a rule that contradicts another class, a sentence nobody would say. NEW is the whole line, as a warm teacher says it: full sentences, no lists of bare figures, no slashes or symbols, no instruction to us. Leave a line alone if it is only a matter of taste. The pictures' maps are not to be repaired here.

## The classes

### Class A19: Turning Two Columns into a Forecast: Linear Regression, the Two Lines, and Standard Error of Estimate

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Dheeraj closes his notebook on last class's correlation check: a correlation of minus zero point seven zero squares to plus zero point four nine. So forty-nine per cent of the movement is explained and fifty-one per cent is not. The square has no minus sign.
N002: Step up beside Dheeraj's desk in Lucknow — keep your basic calculator close, and let us turn two moving columns into a forecast a branch manager can act on.
N003: Regional Credit Head Kalpana has sent Alka a one-line question on the five Lucknow months we studied last time, where marketing spend in lakh rupees sat beside new deposits in crore rupees.
N004: Across those five months, marketing spend climbs from two lakh up to ten lakh rupees, while fresh deposits climb from ten crore up to twenty-eight crore rupees.
N005: Kalpana wants one plain number before she approves next month's budget: if Lucknow spends twelve lakh rupees on marketing, how many crore rupees of new deposits should Alka expect?
N006: By the end you will build both regression lines on a basic calculator, read correlation straight from two slopes, and say how far off a forecast usually is.
[MIND MAP ON SCREEN: Lesson compass — "Y on X · X on Y · r from Slopes · Standard Error · Extrapolation"]

**Drawing the Best-Fit Line of Y on X**
N007: Last time, correlation only told Alka that marketing spend and fresh deposits move strongly together, without giving her a rupee forecast for twelve lakh.
N008: To turn a relationship into a forecast, we fit the regression line of Y on X, where X is the known driver we control and Y is the outcome we want to predict.
N009: In that equation, predicted Y equals the intercept plus the slope of Y on X times X, and textbooks write that slope of Y on X as b y x.
N010: The intercept is where the line crosses the vertical axis when spend is zero, and the slope of Y on X tells Alka how many extra crore of deposits arrive for every extra one lakh spent.
N011: Out of all the straight lines Dheeraj could draw through Lucknow's five dots, ordinary least squares picks the one line that makes the sum of squared vertical errors between actual deposits and predicted deposits as small as possible.
N012: Why do we square every vertical miss before adding them up? Because positive misses above the line and negative misses below the line would otherwise cancel each other out and make a terrible line look spotless.
N013: Now the slope. Exams give you the inputs in three ways, and one rule holds in all three: we predict Y from X, so X sits at the bottom. Take the first way now, and the other two when a sheet needs them.
N014: The first way starts from gaps. For each month, how far is X from its average, and how far is Y from its average? Multiply the two gaps and add up: that is the sum of cross products. Divide it by the sum of the squared X gaps.
N017: Once you know the slope, finding the intercept takes one step because every least squares line is guaranteed to pass straight through the point of averages, mean X and mean Y.
N018: So the intercept equals mean Y minus the slope of Y on X times mean X.
N019: Alka needs to reply to Kalpana's twelve-lakh budget note before lunch, so let us run Lucknow's numbers right now: mean marketing spend is six lakh, mean deposits is eighteen crore, the sum of squared X deviations is forty, and the sum of cross products is eighty-eight.
N020: First find the slope of Y on X: divide the cross-product sum eighty-eight by the squared X deviations forty, and eighty-eight divided by forty gives two point two zero.
N021: In plain branch terms, every extra one lakh rupees Lucknow spends on marketing brings in roughly two point two zero crore rupees of fresh deposits.
N022: Next find the intercept: multiply the slope two point two zero by mean spend six to get thirteen point two zero, then subtract thirteen point two zero from mean deposits eighteen to get four point eight zero.
N023: So Lucknow's regression line of Y on X is predicted deposits equals four point eight zero plus two point two zero times marketing spend.
N024: Now plug in Kalpana's twelve lakh rupees: multiply two point two zero by twelve to get twenty-six point four zero, then add the intercept four point eight zero to get thirty-one point two zero crore rupees.
N025: That gives Alka a grounded answer for Kalpana: a twelve-lakh marketing push points to about thirty-one point two zero crore in fresh deposits, and not a guess from last month.
N025a: Before the note goes out, Dheeraj has a doubt. X is in lakh rupees and Y is in crore rupees. Is that allowed in one line?
(pause 5 seconds)
N025b: Yes. X and Y never need the same unit, and past exams have asked this. X can be square feet and Y can be rupees. The slope only says how much Y changes for one unit of X.
N026: Right then, Farooq places a second sheet on the desk from another cluster where the branch manager wants to forecast quarterly fee income Y when outreach spend X reaches fourteen lakh.
N027: The sheet gives four figures: covariance of X and Y is one hundred eight, standard deviation of X is six, mean X is ten, and mean Y is forty-five.
N027a: No gaps this time, so here is the second way. Divide the covariance by the variance of X. X is still at the bottom.
N028: Dheeraj starts to divide one hundred eight by six, and Alka taps his wrist. Six is the standard deviation. The variance is its square.
N029: Your turn now: build the regression line of Y on X from those four numbers and forecast fee income when spend is fourteen, pausing the video if you want a little extra time on the keys.
(pause 30 seconds)
N030: Let us work it out step by step: first square the standard deviation of X, so six times six equals thirty-six.
N031: Now divide covariance one hundred eight by variance thirty-six, which gives a slope of Y on X equal to three.
N032: Next find the intercept: multiply slope three by mean X ten to get thirty, and subtract thirty from mean Y forty-five to get fifteen, so the line is predicted Y equals fifteen plus three X.
N033: Plug in fourteen: three times fourteen is forty-two, plus fifteen gives fifty-seven lakh rupees.
N034: So fourteen lakh of outreach points to fifty-seven lakh of fee income. If you forget to square the six, the slope comes out as eighteen, six times too steep.
N034a: The third way is for a question that gives the correlation. Multiply it by the standard deviation of Y, and divide by the standard deviation of X. Once more, X is at the bottom.

**Rearranging a Jumbled Line, Increments, and Units**
N035: Once you have those three ways to build a slope from data, watch for another exam twist: sometimes the paper does not give you raw data at all. It gives a finished line, but in a jumbled form. Kalpana's analyst sends one just like that: five Y minus twenty X minus one hundred equals zero, and Alka wants to know how much extra spend X is needed to lift deposits Y by twenty-eight units.
N036: Whenever an equation arrives jumbled like this, isolate Y alone on the left before reading the slope: move minus twenty X and minus one hundred to the right so they turn positive, giving five Y equals one hundred plus twenty X.
N037: Now divide every single term by five, which leaves Y equals twenty plus four X, so the slope of Y on X is four.
N038: Because every one-unit rise in X lifts Y by four units, divide the target rise twenty-eight by the slope four, and twenty-eight divided by four gives seven units.
N039: The intercept, twenty, never entered this sum. When the question asks only for a change, the fixed part drops out.
N040: Try a quick increment check for a retail desk whose loan equation is Y equals eighty plus eight X: if the branch wants Y to rise by twenty units, how much must X increase?
(pause 10 seconds)
N041: Divide the target rise twenty by the slope eight, and twenty divided by eight gives two point five units, leaving the intercept eighty untouched.

**Why There Are Two Lines: The Line of X on Y**
N046: Just before closing, Kalpana sends a reverse question: suppose head office fixes a deposit target Y first and asks how much marketing spend X a branch must budget to reach it.
N047: Dheeraj grabs his pen to take Lucknow's line, Y equals four point eight zero plus two point two zero X, and algebraically flip it around to solve for X, and Alka stops him right away.
N048: You cannot just flip Y on X backward to predict X from Y, because Y on X was built to shrink vertical errors, whereas predicting X from Y must shrink horizontal errors, which produces a genuinely different line unless correlation is perfect plus one or minus one.
N049: That second line is the regression line of X on Y, where predicted X equals a new intercept plus the slope of X on Y times Y, and textbooks write that slope as b x y.
N050: All three ways still work, with one change. We now predict X, so Y goes to the bottom. Divide the cross products by the squared Y gaps, or the covariance by the variance of Y.
N051: And because this line also passes through the same point of averages, its intercept equals mean X minus the slope of X on Y times mean Y.
N052: Alka needs this reverse line so she can budget marketing spend whenever Kalpana hands down a deposit target, so let us run Lucknow's numbers: cross-product sum is eighty-eight, sum of squared Y deviations is one hundred ninety-eight, mean X is six, and mean Y is eighteen.
N053: Divide eighty-eight by one hundred ninety-eight on your calculator, and you get zero point four four four four as the slope of X on Y.
N054: Now the intercept. Zero point four four four four times mean deposits eighteen rounds to eight. Mean spend six minus eight gives minus two.
N055: So the line of X on Y is: spend equals minus two, plus zero point four four four four times deposits. Each extra crore of target calls for about zero point four four lakh of extra marketing.
N056: Put both Lucknow lines on the same graph and notice one striking geometric fact: both lines cross right at the point of averages, mean X six and mean Y eighteen.
N057: That always holds, which means whenever a past exam gives you two regression equations without any data table and asks for the two means, you simply solve the two equations together and their crossing point gives you mean X and mean Y.
N058: The angle between those two crossing lines also speaks for itself: when correlation is zero, the two lines stand perpendicular at ninety degrees, and as correlation grows stronger toward plus one or minus one, the scissors close until both lines merge into one single line.
N059: Now Farooq brings a staffing puzzle from Lucknow's loan processing desk: he wants to estimate how many staff hours X to roster when thirty-five loan files Y arrive on a busy morning.
N060: His past records give four numbers: mean hours X is twelve, mean files Y is thirty, covariance of X and Y is twenty, and standard deviation of Y is five.
N061: Work out the regression line of X on Y and estimate the staffing hours needed for thirty-five files, pausing the video if you want extra time.
(pause 30 seconds)
N062: First square the standard deviation of Y: five times five equals twenty-five.
N063: Divide covariance twenty by variance twenty-five, and twenty divided by twenty-five gives zero point eight zero as the slope of X on Y.
N064: Next find the intercept: multiply zero point eight zero by mean files thirty to get twenty-four, then subtract twenty-four from mean hours twelve to get minus twelve, giving predicted X equals minus twelve plus zero point eight zero Y.
N065: Now plug in thirty-five files: zero point eight zero times thirty-five is twenty-eight, and minus twelve plus twenty-eight equals sixteen hours.
N066: Sixteen staff hours for thirty-five files. Farooq writes it on the roster.

**Finding Correlation from the Two Slopes**
N067: Dheeraj looks at Lucknow's two slopes side by side and notices something neat: one slope has the standard deviation of Y divided by the standard deviation of X, and the other has the standard deviation of X divided by the standard deviation of Y, so multiplying them cancels both standard deviations completely and leaves correlation squared.
N068: Therefore, correlation r equals the square root of the product of the two slopes, and it always takes the same sign as the two slopes.
N069: Let us check Lucknow's two slopes right now as a real cross-check: multiply two point two zero by zero point four four four four to get zero point nine seven seven eight, press square root, and you get plus zero point nine eight eight eight — matching our correlation class to four decimal places.
N070: Three checks follow straight from this link.
[MIND MAP ON SCREEN: Three consequences of b_yx × b_xy = r²]
N071: First, both slopes and correlation always carry the same sign: if both slopes are negative, correlation must be negative, so never forget the minus sign after pressing the square root key.
N072: Second, because correlation squared can never exceed one, the product of the two slopes can never exceed one — if one slope is bigger than one, the other must be smaller than one to keep their product at or below one.
N073: Third, if a question hands you two unlabeled equations and asks which is Y on X and which is X on Y, test one pairing: if the product of the two slopes turns out larger than one, that pairing is impossible, so flip them.
N074: Farooq pulls out a service-quality sheet where branch queue wait time pushes customer satisfaction down, giving a slope of Y on X equal to minus one point six zero and a slope of X on Y equal to minus zero point four zero, and Alka wants to know how strong that negative pull really is.
N075: Multiply one point six zero by zero point four zero to get zero point six four, press square root to get zero point eight zero, and then attach the common minus sign of both slopes so correlation equals minus zero point eight zero.
N076: So long queues and unhappy customers go together strongly. Alka asks for a second teller at peak hours.
N077: Now check a recovery sheet yourself: comparing overdue days against recovery rate gives a slope of Y on X equal to minus one point two five and a slope of X on Y equal to minus zero point two zero — what is the correlation coefficient r?
(pause 10 seconds)
N078: Multiply one point two five by zero point two zero to get zero point two five, press square root to get zero point five zero, and attach the common minus sign to get minus zero point five zero.
N079: A moderate negative link: the longer an account is overdue, the less of it comes back.

**Standard Error of Estimate and Extrapolation**
N080: Kalpana replies to Alka's thirty-one point two zero crore deposit forecast with one sharp risk question: how wide is the typical miss around your regression line?
N081: The tool that answers Kalpana is the standard error of estimate, which is simply the standard deviation of the prediction errors around the regression line — the smaller it is, the tighter the actual dots hug the line, and if every dot sits dead on the line, it equals zero.
N082: For simple linear regression, the standard error of estimate equals the square root of the sum of squared errors divided by n minus two.
N083: Look at the bottom: n minus two, never n and never n minus one. The line has already used the data twice, once to fix the intercept and once to fix the slope. Textbooks call this losing two degrees of freedom.
N084: There is a quick way to the sum of squared errors. Start with all the movement in Y: the sum of its squared gaps. Take away the part the line explains: the slope times the sum of cross products. What is left over is the error.
N085: Alka wants to send Kalpana that exact error band for Lucknow's five months, where the sum of squared Y deviations is one hundred ninety-eight, the slope of Y on X is two point two zero, and the cross-product sum is eighty-eight.
N086: Multiply slope two point two zero by eighty-eight to get one hundred ninety-three point six zero, then subtract that from one hundred ninety-eight to leave four point four zero as the sum of squared errors.
N087: Dheeraj starts to divide four point four zero by five, and Alka points to the denominator: five minus two is three, so divide four point four zero by three to get one point four six six seven.
N088: Press the square root key on one point four six six seven, and the standard error of estimate equals one point two one one one crore rupees.
N089: So Alka tells Kalpana that the forecast of thirty-one point two zero crore is usually off by about one point two one crore, up or down.
N089a: Kalpana wants more than "usually". She wants a band that is right nineteen times out of twenty. With many branches in the data, we take one point nine six standard errors on each side.
N089b: So if a forecast is fifty crore and the standard error is three crore, pause the video if you need a moment and find the ninety-five per cent band.
(pause 18 seconds)
N089c: Multiply one point nine six by three, and you get five point eight eight on each side. From forty-four point one two to fifty-five point eight eight crore.
N090: Now try a standard error of estimate sum yourself: a branch analyst fits a simple linear regression across six branches and gets a sum of squared errors equal to sixteen, so what is the standard error of estimate?
(pause 10 seconds)
N091: Subtract two from six to get four, divide sixteen by four to get four, and take the square root of four to get two point zero zero.
N092: Dividing by six would have given one point six three and dividing by five would have given one point seven nine, both understating the real forecast error that the branch must plan for.
N093: Before we step out of Lucknow, Farooq jokes that if twelve lakh brings thirty-one crore, then spending fifty lakh on marketing must bring over one hundred fourteen crore.
N094: Alka shuts that idea down right away: Lucknow's line was built only on spends between two lakh and ten lakh rupees, so forecasting at twelve lakh sits right beside the observed edge and is reasonable with caution.
N095: Plugging in fifty lakh is dangerous extrapolation far outside the observed data, because once spend climbs that high, the local market saturates and the straight-line pattern bends or breaks down completely.
N095a: One last slope shortcut shows up in past papers when a question does not give you the gaps from the mean, only plain totals. Put n times the sum of XY minus sum of X times sum of Y on top, and below it put n times the sum of X squared minus the square of the sum of X.
N095b: Pause the video and try it on five branches where the sum of X is fifteen, the sum of Y is forty, the sum of XY is one hundred forty, and the sum of X squared is fifty-five: what is the slope?
(pause 30 seconds)
N095c: On top, five times one hundred forty is seven hundred, minus fifteen times forty which is six hundred, leaving one hundred. Below, two hundred seventy-five minus two hundred twenty-five is fifty. The slope is two.
N095d: And the intercept, as always, is mean of Y minus slope times mean of X. Here mean of Y is forty divided by five, which is eight, and mean of X is fifteen divided by five, which is three. So eight minus two times three is two.

**Case Study: Indravati Bank, Jagdalpur**
N096: Now step into a fresh five-question branch case at Indravati Bank in Jagdalpur, where Branch Manager Mukul, Credit Officer Leela, and Audit Officer Tushar are reviewing twelve branches to see how annual credit growth X in per cent drives annual non-performing asset growth Y in per cent.
N097: Leela places their twelve-branch summary sheet on the table: mean credit growth is fourteen per cent, mean non-performing asset growth is forty per cent, covariance of X and Y is sixty, standard deviation of X is five, standard deviation of Y is fifteen, and the sum of squared errors around the Y on X line is nine hundred seventy-two.
N098: First, Mukul wants the working equation linking credit growth to non-performing asset growth so he can stress-test next year's targets: using covariance sixty, standard deviation of X five, mean X fourteen, and mean Y forty, find the regression line of Y on X, pausing the video if you need longer.
(pause 25 seconds)
N099: Square standard deviation five to get variance twenty-five, then divide covariance sixty by twenty-five to get a slope of Y on X equal to two point four zero.
N100: Multiply two point four zero by mean credit growth fourteen to get thirty-three point six zero, and subtract that from mean non-performing asset growth forty to get an intercept of six point four zero, so the line is predicted Y equals six point four zero plus two point four zero X.
N101: If you got twelve, you divided by five and forgot to square it. A slope of two point four means that one per cent more credit growth goes with two point four per cent more growth in bad loans.
N102: Second, Mukul plans eighteen per cent credit growth next year while a zonal circular asks about fifty per cent growth: using the line six point four zero plus two point four zero X, forecast non-performing asset growth at eighteen per cent and decide whether the line holds at fifty per cent.
(pause 20 seconds)
N103: Multiply two point four zero by eighteen to get forty-three point two zero, and add six point four zero to get forty-nine point six zero per cent.
N104: Eighteen per cent sits close to Jagdalpur's fourteen per cent average, whereas fifty per cent lies far outside the branch data: plugging fifty into this line is risky extrapolation, so Mukul budgets provisions near forty-nine point six zero per cent and refuses to rely on the line at fifty per cent.
N105: Third, Audit Officer Tushar wants to know how tightly credit growth and bad-loan growth move together before filing his regional audit note: using covariance sixty, standard deviation of X five, and standard deviation of Y fifteen, find the correlation r. Remember, it is the covariance divided by the two standard deviations multiplied together.
(pause 10 seconds)
N106: Multiply standard deviation five by standard deviation fifteen to get seventy-five, then divide covariance sixty by seventy-five to get plus zero point eight zero.
N107: Many pick covariance divided by just one standard deviation and land above one, which is impossible for correlation; a clean plus zero point eight zero tells Tushar's audit note that faster lending and rising non-performing assets move closely together in Jagdalpur.
N108: Fourth, Leela wants to work backward from a capped bad-loan figure to safe credit growth and verify that both lines agree: using covariance sixty and standard deviation of Y fifteen, find the slope of X on Y and check its product with two point four zero against correlation squared.
(pause 26 seconds)
N109: Square fifteen to get variance two hundred twenty-five, divide sixty by two hundred twenty-five to get zero point two six six seven, and multiply two point four zero by zero point two six six seven to get zero point six four zero zero — which matches zero point eight zero squared.
N110: Avoid dividing covariance by twenty-five instead of two hundred twenty-five, because predicting X from Y always puts Y's variance on the bottom; with both slopes reconciling to zero point six four, Leela has a verified reverse slope for her credit cap sheet.
N111: Fifth, Tushar asks how wide the usual forecast miss is around Jagdalpur's line so Mukul can set his budget: with twelve branches and a sum of squared errors of nine hundred seventy-two, calculate the standard error of estimate.
(pause 15 seconds)
N112: Subtract two from twelve to get ten, divide nine hundred seventy-two by ten to get ninety-seven point two, and press the square root key to get nine point eight six per cent.
N113: Do not fall for dividing by twelve to get nine point zero zero per cent, because a straight line always uses up two degrees of freedom; knowing the typical miss is about nine point eight six per cent either side tells Mukul to keep a clear provisioning buffer.

**Six Quick Exam-Style Questions**
N114: Mukul has his answers. Four short checks now, on points where easy marks are lost.
[MIND MAP ON SCREEN: Six rapid exam checks — "Unlabeled Lines · Intersection · Angle · Units · Mixed Signs · OLS Target"]
N115: Question one: an exam gives two unlabeled lines, Y equals four plus two X and X equals one plus zero point three Y — does keeping the first as Y on X and the second as X on Y pass the slope-product check, or must you swap them?
(pause 7 seconds)
N116: Keep them as written: multiplying slope two by slope zero point three gives zero point six zero, which stays at or below one, whereas swapping them would produce a slope product above one, which is impossible.
N117: Question two: the line of Y on X is Y equals two plus two X, and the line of X on Y is X equals one plus zero point four Y. What are the two means? Stop the video and work it out.
(pause 40 seconds)
N118: Both lines pass through the two means, so solve them together. In the second line, put two plus two X in place of Y. Zero point four times two is zero point eight, and zero point four times two X is zero point eight X. Add the one that was already there. So X equals one point eight plus zero point eight X.
N118a: Take zero point eight X to the left. Zero point two X equals one point eight, so mean X is nine. Now the first line: two plus twice nine is twenty. Mean Y is twenty.
N119: Question three: what is the angle between the two regression lines when correlation is zero, and what happens to them when correlation is plus one or minus one?
(pause 8 seconds)
N120: At zero correlation they cross at ninety degrees, perpendicular to each other, and at plus one or minus one they coincide into a single straight line.
N123: Question four: a junior officer reports that the slope of Y on X is plus one point two and the slope of X on Y is minus zero point five — what is wrong with that sheet?
(pause 5 seconds)
N124: Both slopes must carry the same sign as correlation, so one positive slope and one negative slope is mathematically impossible and signals a calculation error.

**Closing Recall and Next Class**
N127: Four things from memory. Where do the two lines always cross? Which sign does the correlation take? What do we divide by in the standard error of estimate? And why do we not forecast far beyond our data?
(pause 20 seconds)
N128: Both lines cross at the point of averages, correlation takes the common sign of both slopes, the standard error divides by n minus two, and forecasting far beyond observed X is risky extrapolation.
[MIND MAP ON SCREEN: centre "Linear Regression" · "Line Y on X: Y = a + byx × X; OLS minimises sum of squared vertical errors; Intercept a = meanY - byx×meanX; X and Y need not match units" · "Three Slope Formulas: Sum cross products / sum squared X; Covariance / variance of X (trap); r × (SD_Y / SD_X); Rearrange jumbled lines to isolate Y" · "Line X on Y: Cannot flip Y on X algebraically; Minimises horizontal errors, Y on bottom; Intercept = meanX - bxy×meanY; Both lines cross at (meanX, meanY)" · "Correlation from Slopes: r = root(byx × bxy); r takes common sign of slopes (trap); Product byx × bxy never exceeds 1; r=0 gives 90 degrees, +-1 coincides" · "Forecast Error and Limits: SE of estimate = root(SSE/(n-2)); SSE = sum(y²) - byx×sum(xy); Loses 2 degrees of freedom; Far beyond observed X is risky extrapolation"]
N129: One tiny habit before you put your pen down: jot on the top corner of your rough sheet that Y on X keeps X on the bottom and X on Y keeps Y on the bottom.
N130: And carry one homework sum into our next class on time series: given two regression lines, Y equals ten plus zero point eight X and X equals five plus zero point five Y, work out the correlation coefficient r on your basic calculator.
N131: Keep Lucknow's two crossing lines in your notebook. Next time we follow one branch ledger through the calendar.
