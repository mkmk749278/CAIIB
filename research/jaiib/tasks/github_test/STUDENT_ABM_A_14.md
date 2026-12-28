# STUDENT_ABM_A_14: the whole subject as a student · A18 to A18

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_14.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 14 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A18: Two Columns Side by Side: Scatter Diagrams and Correlation

**Warm-up**
N001: Settle in beside Alka's desk at Lucknow; today two columns sit side by side on the ledger, and we find out whether they truly move together.
N002: Before we open today's sheet, let us clear the homework from last time on confidence intervals.
N003: A ninety-five per cent confidence interval for average branch deposit ran from thirty-eight lakh rupees to forty-six lakh rupees. What were the sample mean and the margin of error? Take a moment and work out both numbers.
(pause 7 seconds)
N004: The sample mean sits right in the middle of the interval: add thirty-eight and forty-six to get eighty-four, divide by two, and you get forty-two lakh rupees.
N005: The margin of error is half the width: subtract thirty-eight from forty-six to get eight, divide by two, and you get four lakh rupees. Forty-two plus or minus four gives you thirty-eight to forty-six.
N006: Now turn to the fresh envelope on Alka's desk at Gomti Bank's Lucknow branch. Regional Credit Head Kalpana has sent over five months of numbers from the branch.
N007: One column shows what Lucknow spent each month on local marketing, in lakh rupees. The second column shows new retail deposits brought in that same month, in crore rupees.
N008: Dheeraj glances down the two columns and says, in the months when we spend more on local marketing, more deposits seem to come in — is that really true, and how strongly do the two move together?
N009: Alka smiles and says, before we promise Kalpana a forecasting formula next week, we have to measure the link cleanly and make sure we are not fooling ourselves.
N010: By the end of this class, you will be able to read a scatter diagram and compute correlation from raw pairs, totals, covariance, or ranks. You will also explain what the square of correlation really tells you and separate standard error from probable error.

**Reading a scatter diagram**
N011: Before Dheeraj touches a single calculator key, Alka hands him a sheet of graph paper. Always look at the dots first.
N012: Put the first variable, called X, along the horizontal axis — here, monthly marketing spend. Put the second variable, called Y, up the vertical axis — here, new retail deposits.
N013: Every month becomes one single dot on the page, placed where its X value meets its Y value. Five months give five dots. That picture of paired dots is a scatter diagram.
N014: A scatter diagram tells you four things at a glance, before you do any arithmetic at all.
N015: First, direction. When the dots climb from bottom left to top right — high X paired with high Y, low X paired with low Y — the link is positive. When the dots fall from top left to bottom right — high X paired with low Y — the link is negative.
N016: Second, strength. If the dots hug a narrow imaginary straight line, the linear link is strong. If the dots spread into a wide, loose cloud, the linear link is weak.
N017: Watch one neat edge case here: if all the dots lie perfectly on a flat horizontal line, Y never changes at all as X moves, so that flat line actually shows no relationship.
N018: Third, shape — straight line versus curve. This is where rushing straight to a formula trips people up.
N019: Picture a clean U-shaped curve of dots: Y starts high, drops smoothly to a bottom in the middle, and rises smoothly back up on the right. There is a clear, strong pattern between X and Y, yet a straight-line correlation score comes out near zero because the left half falls while the right half climbs.
N020: Fourth, outliers. One stray dot sitting far away from the main cluster can drag a straight-line correlation score sharply up or down. Spotting it on the scatter diagram warns you before you trust the number.
N021: Keep this first line in your notebook: plot the dots before you press a key — a tight U still scores near zero.
N022: Quick check before we bring in numbers. Suppose Farooq plots customer wait time on the vertical axis against the number of open teller counters on the horizontal axis, and the dots fall in a tight narrow band from top left to bottom right. What direction and what strength does that scatter diagram show?
(pause 5 seconds)
N023: Strong negative linear link. As open counters go up, wait time drops steadily, and because the dots sit tightly along a straight downward band, the link is strong.

**Pearson correlation from five pairs**
N024: Lucknow's five dots climb in a tight upward band, so a straight line makes sense. Now Dheeraj wants one number that captures both direction and strength.
N025: That number is Pearson correlation, also called the product-moment correlation coefficient, written with a lowercase letter r.
N026: First, four rules about r, because questions are built on them.
N027: Rule one: r always stays between minus one and plus one, inclusive. Plus one means every dot sits on a rising straight line. Minus one means every dot sits on a falling straight line. Zero means no straight-line correlation. Any answer like plus one point two or minus one point zero five is mathematically impossible.
N028: Rule two: r has no units and never changes when you shift or rescale the data. Turn rupees into lakh rupees, or add a fixed bonus to every month — r stays identical. Rule three: r is symmetric, so the correlation of X with Y is the same number as the correlation of Y with X, and it shares the same plus or minus sign as the slope of the best-fit line.
N029: Rule four: correlation does not prove causation. Even if marketing spend and deposits move together tightly, a third factor — like a festive season or a new residential township opening near the branch — could be pushing both up at the same time. The second line for your notebook: correlation stays inside minus one and plus one, and correlation never proves cause.
N030: Now let us compute r for Lucknow's five months using the deviation method, which is the cleanest way when the means are neat whole numbers. The five pairs stand on the board.
N031: First, find the two means from the five pairs on the board. The five marketing spends — starting at two and stepping up to ten — add up to thirty; divide by five and the mean of X is six. The five deposit figures — running from ten up to twenty-eight — add up to ninety; divide by five and the mean of Y is eighteen.
N032: Second, subtract each mean from its column to get the deviations, called dx and dy, shown row by row on the board. Subtracting six from X gives deviations from minus four up to plus four. Subtracting eighteen from Y gives deviations from minus eight up to plus ten.
N033: Third, build three totals: the sum of squared dx, the sum of squared dy, and the sum of dx times dy.
N034: Square each dx on the board — from sixteen down to zero and back to sixteen — and they add up to forty. Square each dy — from sixty-four up to one hundred — and they add up to one hundred and ninety-eight. Multiply each pair of dx and dy row by row on the board — starting at thirty-two and ending at forty — and the five products add up to eighty-eight.
N035: Now run those three totals on your basic eight-function calculator, one step per line. Forty times one hundred and ninety-eight equals seven thousand nine hundred twenty.
N036: Press the square root key once. You get eighty-eight point nine nine four four.
N037: Now divide the top total by that denominator: eighty-eight divided by eighty-eight point nine nine four four equals zero point nine eight eight eight.
N038: Plus zero point nine eight eight eight. Dheeraj tells Alka, Lucknow's five months show a very strong positive linear correlation between local marketing spend and new deposits.
N039: Your turn on the board. Five nearby branches track monthly staff training hours as X against monthly customer complaints as Y. Training hours rise from one to five, one more at each branch. Complaints in the same order are ten, nine and six. Then four and one. Work out Pearson r using the deviation method. Because this takes more than three calculator steps, pause the video if you want extra time.
(pause 25 seconds)
N040: Let us walk through it step by step. The mean of X is fifteen divided by five, which is three. The mean of Y is thirty divided by five, which is six.
N041: Subtract the means on the board: dx runs from minus two up to plus two while dy runs in reverse from plus four down to minus five. Notice how the signs point in opposite directions — expect a negative r.
N042: Now total the three columns on the board. The squared dx values add up to ten. The squared dy values add up to fifty-four. The five products of dx and dy — all zero or negative — add up to minus twenty-three.
N043: On the basic calculator: ten times fifty-four equals five hundred forty. Press the square root key to get twenty-three point two three seven nine. Divide minus twenty-three by twenty-three point two three seven nine — you get minus zero point nine eight nine eight. Very strong negative linear correlation: more training hours went hand in hand with fewer complaints.

**Correlation from given totals and covariance**
N044: In past exams, you will not always be handed raw pairs. Very often the question gives you summary numbers straight away — either covariance and two standard deviations, or raw column totals. Here are both shortcuts.
N045: Shortcut one: when you are given covariance of X and Y — which simply measures how X and Y move together in raw units — along with the standard deviation of X and the standard deviation of Y, Pearson r is simply covariance divided by the product of the two standard deviations.
N046: Watch how fast it runs. Suppose a credit report gives covariance equal to eighteen, standard deviation of X equal to five, and standard deviation of Y equal to four point five. Multiply five by four point five to get twenty-two point five. Divide eighteen by twenty-two point five — you get plus zero point eight zero.
N047: And remember our boundary check: if covariance ever came out larger than the product of the two standard deviations — say twenty-four over twenty giving one point two zero — something is wrong. Check the figures again. That number is impossible because r can never cross plus one or minus one.
N048: Your turn by ear. Covariance of X and Y is minus twelve point six, standard deviation of X is three point five, and standard deviation of Y is six. Compute Pearson r.
(pause 10 seconds)
N049: Multiply three point five by six to get twenty-one. Divide minus twelve point six by twenty-one — you get minus zero point six zero. Moderate-to-strong negative correlation, clean and exact.
N049a: Sometimes the paper wants the covariance itself. We have already done most of the work. Remember in Lucknow, when we multiplied each pair of deviations and added them up, the total was eighty-eight. Divide by the five months: seventeen point six. That is the covariance.
N049b: So covariance is the average of the products of the deviations. If the question says the data are only a sample, divide by n minus one — that is four — and you get twenty-two.
N049c: And you can also work that first shortcut backwards when the exam gives you r and the two standard deviations. The correlation is zero point six, and the two Standard Deviations are five and four. What is the covariance?
(pause 7 seconds)
N049d: Zero point six times five times four, twelve.
N050: Now shortcut two: when the question gives you raw totals straight away — n, sum of X, sum of Y, sum of X squared, sum of Y squared, and sum of X times Y. You do not need to find means or deviations at all.
N051: Look at the six given numbers on the board: n equals five, sum of X is twenty, sum of Y is thirty, sum of X squared is ninety, sum of Y squared is two hundred, and sum of X times Y is one hundred thirty-four.
N052: Work the top first — n times the sum of X times Y, minus the sum of X times the sum of Y: five times one hundred thirty-four is six hundred seventy. Subtract twenty times thirty, which is six hundred. Six hundred seventy minus six hundred gives seventy.
N053: Now work the two pieces inside the square root. First piece: five times ninety is four hundred fifty; subtract twenty squared, which is four hundred; you get fifty. Second piece: five times two hundred is one thousand; subtract thirty squared, which is nine hundred; you get one hundred.
N054: Multiply the two pieces: fifty times one hundred equals five thousand. Press the square root key to get seventy point seven one zero seven. Divide seventy by seventy point seven one zero seven — you get plus zero point nine eight nine nine.

**Spearman rank correlation**
N055: Sometimes a bank does not have rupee figures — it only has rankings. Farooq walks in from his field visit with a ranking of five sub-branches from first to fifth on customer service, and a second ranking of the same five sub-branches on deposit growth.
N056: For ranked data — or for curved relationships that still move steadily in one direction — we use Spearman rank correlation, written with the Greek letter rho. Like Pearson r, rho always stays between minus one and plus one.
N057: Let us name the two symbols clearly before we calculate: n is the number of paired items, and d is the difference between the two ranks for each item, rank of X minus rank of Y. As a quick sanity check, the sum of d always equals zero.
N058: Look at the five sub-branches on the board: service ranks run from one to five, and deposit-growth ranks stay close behind them. Subtracting rank of Y from rank of X gives five small rank differences — one zero, two minus ones, and two plus ones — and notice they add up to zero.
N059: Square each d and add them up: zero plus one plus one plus one plus one equals four. Now plug into the formula: six times four equals twenty-four. On the bottom, n is five, and n squared minus one is twenty-five minus one, which is twenty-four; five times twenty-four equals one hundred twenty. Divide twenty-four by one hundred twenty to get zero point two zero. Subtract from one: one minus zero point two zero equals plus zero point eight zero.
N060: Now a twist: what if two sub-branches get the same score and tie for second place? Two rules fire together. First, give both tied items the average of the ranks they share — second and third average to two point five, and the next item jumps to rank four. Second, add a tie adjustment of m cubed minus m divided by twelve to the sum of d squared, where m is the number of tied items in that group. Carry this third line: share the rank, then add m cubed minus m over twelve.
N061: Memorise the two numbers you will meet most often: when two items tie, m is two, so two cubed minus two is six, divided by twelve gives zero point five. When three items tie, m is three, so twenty-seven minus three is twenty-four, divided by twelve gives two. Add one adjustment for every tied group across both columns.
N062: Let us work one tie on the board. Suppose our second and third sub-branches tie in service: both share rank two point five in column X, while column Y keeps its five distinct ranks from one to five.
N063: Subtract rank of Y from rank of X on the board: the five differences range from minus one to plus one, with the tied pair giving plus zero point five and minus zero point five. Square each difference and add them up — the sum of d squared is two point five.
N064: Now add the tie adjustment for that one tied pair: zero point five. Two point five plus zero point five equals three. Multiply by six to get eighteen. Divide eighteen by one hundred twenty to get zero point one five. Subtract from one — rho equals plus zero point eight five.
N065: Your turn on the board. Five loan officers are ranked on audit quality and recovery speed, with one tied pair in the first column so m equals two. In column X the ranks are one, and two point five twice. Then four and five. In column Y in the same order they are one, four and two. Then five and three. Compute Spearman rho with the tie adjustment. Pause the video if you need a few extra moments.
(pause 25 seconds)
N066: Let us check each line on the board. Subtracting rank of Y from rank of X gives five differences running from minus one point five up to plus two. Squaring each difference and adding them gives a sum of d squared equal to seven point five.
N067: Add the tie adjustment of zero point five for the tied pair: seven point five plus zero point five equals eight. Multiply six by eight to get forty-eight. Divide forty-eight by one hundred twenty to get zero point four zero. Subtract from one: Spearman rho equals plus zero point six zero.

**Coefficient of determination, standard error, and probable error**
N068: Back at Alka's desk, Dheeraj looks at a study where r equals zero point eight zero and starts to write, marketing explains eighty per cent of deposit growth. Alka catches his pen right away.
N069: Never read r itself as a percentage explained. To find how much of the variation in Y is linearly explained by X, you must square r. That square, written as r squared, is the coefficient of determination.
N070: When r equals zero point eight zero, square it: zero point eight zero times zero point eight zero equals zero point six four. So sixty-four per cent of the variation in Y is linearly explained by X, and the remaining thirty-six per cent — one minus r squared — stays unexplained.
N071: Notice one more neat fact: if r were minus zero point eight zero, squaring it still gives plus zero point six four. The coefficient of determination is always between zero and one, never negative.
N072: And for Lucknow's own five-month result of zero point nine eight eight eight, squaring it gives zero point nine seven seven eight — ninety-seven point seven eight per cent of the variation in new deposits is linearly explained by marketing spend, leaving two point two two per cent unexplained.
N073: Now a pair of measures that past papers have asked, and that many officers mix up: the standard error of r, written as SE of r, and the probable error, written as PE. Let us keep their formulas clearly apart.
N074: First, the standard error of r. Take one minus r squared, divide by n minus two, and take the square root of that whole fraction. This is the standard error used when testing whether a sample correlation is significantly different from zero, using n minus two — called degrees of freedom, meaning the number of paired observations left free after estimating both variables.
N075: Second, probable error, an older classical measure still asked in Indian banking exams. Multiply zero point six seven four five by one minus r squared, and divide by the square root of n. Notice two sharp differences: probable error uses zero point six seven four five, and only n sits inside the square root — one minus r squared stays outside the root.
N076: Under the classic probable error rule, if the absolute value of r is greater than six times the probable error, the correlation is treated as significant; if it is less than the probable error, there is no real evidence of correlation.
N077: Let us work both measures side by side on one clean example: Kalpana runs a study across fifty-two branches, so n equals fifty-two, and gets r equal to zero point eight zero.
N078: First, find one minus r squared: zero point eight zero squared is zero point six four; one minus zero point six four equals zero point three six.
N079: For the standard error of r: n minus two is fifty-two minus two, which equals fifty. On the basic calculator, zero point three six divided by fifty equals zero point zero zero seven two. Press the square root key — you get zero point zero eight four nine.
N079a: Is this correlation real, or only luck? To test whether the true correlation is zero, divide r by its standard error to get a test score called t. Zero point eight zero divided by zero point zero eight four nine gives nine point four two. That is far above the usual ninety-five per cent cutoff of one point nine six for a large sample. So the correlation is real.
N080: Now for the probable error: first find the square root of fifty-two — press fifty-two and square root to get seven point two one one one. Multiply zero point six seven four five by zero point three six to get zero point two four two eight. Divide zero point two four two eight by seven point two one one one — probable error equals zero point zero three three seven. Multiply by six to get zero point two zero two zero. Since zero point eight zero is far above zero point two zero two zero, the correlation is highly significant.
N081: Carry this fourth line with you: square r for the share explained; divide by n minus two under the root for standard error, and by root n with zero point six seven four five for probable error.
N082: Your turn by ear. Across thirty-eight branches, n equals thirty-eight, a regional analyst finds Pearson r equal to minus zero point six zero. Work out the coefficient of determination r squared, and the standard error SE of r — feel free to pause the video while you tap through the keys.
(pause 20 seconds)
N083: First, r squared: minus zero point six zero times minus zero point six zero equals plus zero point three six, so thirty-six per cent of the variation is linearly explained, leaving zero point six four unexplained.
N084: Second, the standard error: n minus two is thirty-eight minus two, which equals thirty-six. Divide zero point six four by thirty-six to get zero point zero one seven eight. Press the square root key — you get zero point one three three three.
N084a: Remember how we just used this Standard Error to test whether a correlation is real or came by chance: dividing r by its Standard Error gives a t value.
N084b: Try it — and pause the video if you need a few extra seconds on the calculator. Eighteen branches, and r is zero point six. What is t?
(pause 18 seconds)
N084c: One minus zero point three six is zero point six four. Divide by sixteen, zero point zero four, and the root is zero point two. Zero point six divided by zero point two is three. Because eighteen is a smaller sample, we check the t-table at n minus two — sixteen degrees of freedom — where the ninety-five per cent cutoff is two point one two. Three is bigger, so the correlation is real, not chance.
N084d: One last quick note before we move to our practice case: when a paper asks for a rough ninety-five per cent confidence interval around r, it simply takes r plus or minus one point nine six Standard Errors, just as you did for the mean.

**Practice case**
N085: Time to step out of Lucknow and test every piece on a fresh bank. Travel south to Amravati, at Wainganga Bank's regional office.
N086: Regional Analyst Rohini is reviewing five quarterly files with Operations Lead Uday and Credit Officer Kiran. Five exam-style questions — let us take them one by one.
N087: Question one. Across forty working days, Rohini plots daily branch footfall against teller error rate. The scatter diagram shows a tight U-shaped curve — errors are high when the hall is nearly empty, drop to their lowest at steady midday traffic, and rise again during peak rush — yet Pearson r comes out to plus zero point zero two. Uday says, the numbers settle it, footfall and teller errors have no relationship at all. Is Uday right or wrong, and why?
(pause 7 seconds)
N088: Uday is wrong. There is a clear, strong curved relationship between footfall and teller errors; Pearson r is near zero only because r measures straight-line correlation, and the falling left half of the U cancels the rising right half.
N089: The near miss is treating a correlation near zero as proof of zero relationship of any kind — always check the scatter diagram for curvature before dismissing a link.
N090: Question two. Kiran hands Rohini a credit summary showing covariance of X and Y equal to twenty-eight, standard deviation of X equal to five, and standard deviation of Y equal to five. He divides twenty-eight by twenty-five and writes r equals plus one point one two. What should Rohini tell him?
(pause 5 seconds)
N091: Rohini must reject the sheet immediately: Pearson r can never exceed plus one or fall below minus one, so plus one point one two is mathematically impossible and points to a data or calculation error in the summary inputs.
N092: Many pick an answer like extra-strong positive correlation when they see a figure just above one; anything outside minus one to plus one is invalid on sight.
N093: Question three stands on the board. Across five quarters of Wainganga Bank's gold-loan desk, X is turnaround time in hours and Y is customer satisfaction score. The six totals are n equal to five, sum of X equal to fifteen, sum of Y equal to fifty, sum of X squared equal to fifty-five, sum of Y squared equal to five hundred forty, and sum of X times Y equal to one hundred thirty-four. Compute Pearson r from these totals. Pause the video if you need a few extra moments.
(pause 15 seconds)
N094: Work the numerator first: five times one hundred thirty-four equals six hundred seventy; subtract fifteen times fifty, which is seven hundred fifty; six hundred seventy minus seven hundred fifty equals minus eighty.
N095: Now the two pieces inside the square root. First piece: five times fifty-five is two hundred seventy-five, minus fifteen squared, which is two hundred twenty-five, leaving fifty. Second piece: five times five hundred forty is two thousand seven hundred, minus fifty squared, which is two thousand five hundred, leaving two hundred.
N096: Multiply fifty by two hundred to get ten thousand. Press the square root key — an exact one hundred. Divide minus eighty by one hundred — Pearson r equals minus zero point eight zero.
N097: Watch out for dropping the minus sign on the numerator and reporting plus zero point eight zero, or forgetting to multiply by n before subtracting the squared sums — both errors flip or break the answer.
N098: Question four. In Wainganga Bank's credit-monitoring review, the correlation between weekly borrower visits and overdue non-performing asset percentage is minus zero point nine zero. Kiran makes two claims: first, that ninety per cent of the variation in overdue percentage is explained by borrower visits; second, that sending officers on more visits automatically causes overdues to drop. What is wrong with each claim, and what is the true explained percentage?
(pause 10 seconds)
N099: Both claims slip. First, explained variation is r squared, not r: minus zero point nine zero squared is zero point eight one, so eighty-one per cent of the variation is linearly explained, leaving nineteen per cent unexplained. Second, strong correlation never proves causation by itself — a third factor like stronger local crop prices or tighter initial loan screening could drive both higher visits and lower overdues.
N100: Do not mix up r with r squared when a question asks for percentage of variation explained, and never treat a negative sign on r as a negative r squared — squaring always makes it positive.
N101: Question five — final check at Amravati. Across twenty-five branches of Wainganga Bank, n equals twenty-five, Rohini finds Pearson r equal to plus zero point six zero. Compute the probable error PE, and state whether this correlation is significant under the six-times-PE rule — pause the video if you need a few extra moments on the calculator.
(pause 20 seconds)
N102: First find one minus r squared: zero point six zero squared is zero point three six, so one minus zero point three six equals zero point six four. Next find the square root of twenty-five, which is five.
N103: Now multiply zero point six seven four five by zero point six four to get zero point four three one seven. Divide by five — probable error equals zero point zero eight six three. Multiply zero point zero eight six three by six to get zero point five one eight zero. Since plus zero point six zero is greater than zero point five one eight zero, yes, the correlation is significant under the six-times-PE rule.
N104: The common slip here is dividing by twenty-five instead of the square root of twenty-five, or plugging n minus two under the root from the standard error formula — keep probable error on root n with zero point six seven four five.
N105: Five clean answers at Amravati — Rohini signs off the quarterly note, and Uday and Kiran know exactly what r can and cannot promise.

**Closing**
N106: To close, try a quick recall without looking back. Name the four main tools we used today to judge how two columns move together.
(pause 12 seconds)
N107: First is the scatter diagram: plot the dots first to spot direction, strength, curves, and outliers. Second is Pearson correlation r — built from deviations or raw totals or covariance over the two standard deviations — always between minus one and plus one. Third is Spearman rank correlation rho using rank differences and adding m cubed minus m over twelve whenever ranks tie. Fourth is the coefficient of determination r squared for the share of variation explained, paired with standard error on n minus two under the root and probable error on zero point six seven four five over root n.
[MIND MAP ON SCREEN: centre "Correlation Analysis" · "Scatter Diagram: Plot dots first before calculating; Shows direction, strength, curves, outliers; U-shape curve gives near-zero r (trap)" · "Pearson r Basics: Lies between -1 and +1; Pure unitless number, symmetric x-y; Correlation never proves causation (trap); r = Covariance / (SDx x SDy)" · "Pearson r Formulas: Deviation: Sum(dx dy)/sqrt(Sum dx² Sum dy²); Raw: (n SumXY - SumX SumY)/denominator" · "Spearman Rank rho: rho = 1 - 6Sum(d²)/(n(n²-1)); Tie add-on = (m³ - m)/12; m=2 adds 0.5, m=3 adds 2" · "r-Squared and Error: r² = explained variance, never negative; SE(r) = sqrt((1 - r²)/(n - 2)); PE = 0.6745(1 - r²) / sqrt(n); Significant when |r| > 6 PE"]
N109: One short homework sum before our next class. Pearson r is minus zero point seven zero. What is the coefficient of determination, and what percentage of the variation in Y stays unexplained by X?
N110: Back in Lucknow, Alka sends Kalpana the confirmed correlation of plus zero point nine eight eight eight — and Kalpana's reply lands right away: now that we know marketing spend and deposits move tightly together, give me the exact line to forecast next quarter's deposits.
N111: Keep squaring r before you speak in percentages, and next time we draw the best-fit line through Lucknow's five dots to forecast next month's deposits.
