# STUDENT_ABM_A_8: the whole subject as a student · A10 to A11

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_8.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 8 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A10: From Single Odds to Expected Rupees: Random Variables, Expectation, and Standard Deviation

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Credit Officer Dheeraj folds away the thousand-account tree from our last class.
N002: Remember how cleanly that tree worked: sixty per cent Branch Desk at two per cent Non-Performing Assets, or NPAs, gave twelve bad loans, and forty per cent Direct Selling Agents, or DSAs, at five per cent gave twenty bad loans — so twenty divided by thirty-two showed that sixty-two point five per cent of bad loans came from external agents.
N003: Today, Regional Credit Head Kalpana sends Branch Manager Alka a harder question on a brand-new retail loan product. In a strong economy the product earns ten lakh rupees, in a normal year it earns four lakh rupees, and in a downturn it loses six lakh rupees.
N004: Alka looks across at Dheeraj and Operations Officer Farooq and asks the two questions every banker asks before launching anything new: what may the bank expect to earn on average, and how unsure is that outcome?
N005: Pull a chair beside Alka's desk in Lucknow, and let us turn uncertain future outcomes into one expected figure and one clear measure of risk.
N006: By the time we finish, you will classify random variables, verify any probability table, compute expected value, variance, and standard deviation on a basic calculator, and update both instantly when fees or charges shift every outcome.

**Discrete and Continuous Random Variables**
N007: Before touching a calculator, Alka names what we are measuring. Whenever a random outcome is turned into a real number, like rupees earned or number of ATM cash-outs, statistics calls that numerical outcome a random variable, usually written as capital X.
N008: Recall the steel drawer of loan files we opened in our very first two classes: some figures are counted in clean whole steps, while others are measured along a smooth scale.
N009: A discrete random variable takes countable values — like zero, one, two, or three ATM cash-outs in a week, or the number of coins landing heads when you flip three coins. You can list its values one by one with clear gaps between them.
N010: A continuous random variable can take any value — integer or fractional — anywhere inside a specified range, because it is obtained by measuring rather than counting. Examples in a bank include a customer's waiting time in minutes, a loan's interest yield, or the exact weight of a gold ornament.
N011: Here is one crucial difference that shows up in exams: for a continuous random variable, the probability of hitting one single exact point — like waiting for exactly four point zero zero zero minutes — is zero. We measure continuous probabilities only over intervals, such as between three and five minutes.
N012: Keep our first memory hook simple: Count it for discrete; measure it for continuous.
N013: Let us check that distinction cleanly. Suppose a branch tracks two numbers every Friday: first, the number of bounced cheques in a day; second, the exact time in minutes taken to clear a housing loan file. Which one is discrete, and which one is continuous?
(pause 7 seconds)
N014: Bounced cheques per day is discrete because you count whole cheques — zero, one, two, and so on. Exact minutes to clear a loan is continuous because time is measured along a smooth range and can take any decimal value.

**Valid Probability Distributions and Finding the Missing Probability**
N015: Now Dheeraj writes Kalpana's three economic scenarios for Lucknow's new loan product onto the board as a small three-row table: strong year earns plus ten lakh rupees with probability zero point three zero; normal year earns plus four lakh rupees with probability zero point five zero; and downturn loses six lakh rupees — written as minus six — with a blank space where its probability should be.
N016: A table that pairs every possible value of a discrete random variable with its probability is called a probability distribution, or Probability Mass Function, PMF for short.
N017: Every valid discrete probability distribution must pass two checks. First, every single probability must sit between zero and one inclusive — never negative, never above one. Second, all the probabilities in the table must add up to exactly one.
N018: Remember this simple check before you multiply: every probability table must add up to one. Always run that sum check first.
N019: Let us find the missing probability for the downturn row on our basic calculator. Press zero point three zero, plus, zero point five zero, equals zero point eight zero. Now press one, minus, zero point eight zero, equals zero point two zero. So the downturn has a twenty per cent chance.
N020: Your turn on the calculator. Farooq tracks weekly cash-outs at Lucknow's lobby ATM: zero cash-outs has probability zero point four zero, one cash-out has probability zero point three zero, two cash-outs has probability zero point two zero, and three cash-outs has a missing probability. What is the missing probability for three cash-outs?
(pause 10 seconds)
N021: Add the three given probabilities: zero point four zero plus zero point three zero plus zero point two zero equals zero point nine zero. Subtract from one: one minus zero point nine zero equals zero point one zero — a ten per cent chance of three cash-outs.
N022: For Alka, checking that probabilities sum to one guarantees no economic scenario has been accidentally left out of the branch's risk model.
N022a: Now look back at Farooq's ATM cash-outs table. That same table can also be read as a running total: zero cash-outs is zero point four zero; one or fewer is zero point four zero plus zero point three zero, which is zero point seven zero; two or fewer is zero point nine zero; and three or fewer is one.
N022b: This running total has its own name: the Cumulative Distribution Function, or CDF, written capital F of x. It answers the question "at most how many", and at the top value it always reaches one.
N022c: Three short names look alike in the options, so sort them now. PMF, probability mass function, is for things you count. It gives the chance of each exact value.
N022d: PDF, probability density function, is for things you measure. It is the height of the smooth curve. For a continuous curve, the height at one point is not a probability. The area under the curve is the chance, and the whole area is one.
N022e: And CDF works for both. It is the running total up to a value. So for a measured thing, which one gives you a probability straight away: the PDF, or the CDF?
(pause 5 seconds)
N022f: The CDF. With the PDF, you still have to find an area.
N022g: Since we just looked at continuous curves, take one quick minute for a continuous distribution that shows up in past papers before we return to Lucknow's profit table: the exponential distribution. It is used for how long you wait or how long a machine lasts, and you need only the mean.
N022h: The chance that it lasts longer than a certain time is e — a fixed mathematical number whose value the exam gives you — to the power minus time over mean. For less than that time, take it away from one.
N022i: A bulb lasts one thousand hours on average. What is the chance that it fails before five hundred hours? The paper gives e to the power minus zero point five as zero point six zero six five.
(pause 12 seconds)
N022j: Five hundred over one thousand is zero point five. One minus zero point six zero six five is zero point three nine three five. So about thirty-nine per cent, not fifty.

**Expected Value: The Probability-Weighted Long-Term Average**
N023: Now Dheeraj answers Alka's first big question: what profit can Gomti Bank expect on average from this new retail loan product?
N024: Farooq tries a quick shortcut: "Ten plus four minus six is eight; divide by three scenarios and we get two point six seven lakh." Dheeraj stops him gently. That simple average treats all three scenarios as equally likely — thirty-three per cent each — when in reality a normal year happens half the time and a downturn happens only one-fifth of the time.
N025: Instead, we calculate the Expected Value, written E of X, or the Greek letter mu. Expected value is the long-term average you would get if you repeated the same experiment over and over. To find it, multiply every outcome x by its own probability P of x, and add up those products.
N026: Let us key Lucknow's three-row product table into our basic calculator, one row at a time, writing each running figure down so a left-to-right calculator never trips us up.
N027: Row one, strong year: press ten, times, zero point three zero, equals three point zero. Jot down plus three point zero.
N028: Row two, normal year: press four, times, zero point five zero, equals two point zero. Jot down plus two point zero.
N029: Row three, downturn: watch the minus sign. The loss is minus six lakh. Press six times zero point two zero to get one point two, and because it is a loss, jot down minus one point two.
N030: Now combine the three jotted figures: press three point zero plus two point zero minus one point two, which equals three point eight. The expected profit is plus three point eight lakh rupees.
N031: Notice one thing: in any single year, the bank will never earn exactly three point eight lakh — it earns ten, earns four, or loses six. Three point eight lakh is the long-run probability-weighted average across many similar product cycles.
N032: Your turn with a real banking question that has come up in past exams. A bank launches a promotional deposit scheme with a prize draw: there is a ten per cent chance of winning one lakh rupees — that is one hundred thousand rupees — and a ninety per cent chance of winning zero. What is the expected value of the prize payout?
(pause 10 seconds)
N033: Multiply each prize by its chance: one hundred thousand times zero point one zero equals ten thousand. Zero times zero point nine zero equals zero. Add them: ten thousand plus zero equals ten thousand rupees.
N034: For a product manager, expected value immediately tells the bank how much promotional budget per customer that prize draw really costs on average.

**Variance and Standard Deviation Without an x-Squared Key**
N035: Alka nods at three point eight lakh, then asks her second question: "Three point eight lakh looks pleasant on paper, Dheeraj, but we could still lose six lakh in a downturn. How wide is the swing around that average?"
N036: To measure that uncertainty, we compute the Variance and the Standard Deviation of our discrete random variable. Variance measures the probability-weighted average of the squared distances from the mean, and Standard Deviation is simply the square root of Variance — bringing the risk back into plain lakh rupees.
N037: On a basic exam calculator that has no x-squared key, the cleanest shortcut is the two-piece formula: first find E of X squared by pressing x, times, x, times, P of x for each row and adding them up; then square your mean by pressing mu times mu; then subtract the squared mean from E of X squared.
N038: Keep this memory hook sharp: Square x first, multiply by p, add them up, and then subtract the mean squared.
N039: Watch how smoothly Dheeraj works Lucknow's three-row product table on a basic calculator. Remember E of X is three point eight.
N040: Step one: build E of X squared, row by row. Row one: press ten, times, ten, times, zero point three zero, equals thirty point zero. Jot down thirty point zero.
N041: Row two: press four, times, four, times, zero point five zero, equals eight point zero. Jot down eight point zero.
N042: Row three: remember that minus six times minus six is positive thirty-six. A squared number is never negative. Press six times six times zero point two zero to get seven point two, and jot down seven point two.
N043: Add the three jotted numbers: press thirty point zero, plus, eight point zero, plus, seven point two, equals forty-five point two. That is E of X squared.
N044: Step two: square the mean. Press three point eight, times, three point eight, equals fourteen point four four. Jot down fourteen point four four.
N045: Step three: subtract to get Variance. Press forty-five point two, minus, fourteen point four four, equals thirty point seven six.
N046: Step four: take the square root for Standard Deviation. With thirty point seven six on screen, press the square-root key and you get five point five four six, or about five point five five lakh rupees.
N047: Look at what that number tells Alka right away: expected profit is three point eight lakh, while the typical swing is five point five five lakh, bigger than the average profit itself. That is a high-volatility product that needs a tight credit cap before launch.
N048: Now your turn on a four-row board table of daily ATM outages that mirrors a past exam sum. Listen to the four rows of that table: zero outages has probability zero point two five, one outage has zero point one five, two outages has zero point two zero, and three outages has zero point four zero. First check that they add to one, then find E of X, Variance, and Standard Deviation. Stop the video while you work through the four rows.
(pause 25 seconds)
N049: Let us walk every key press together. First check sum of probabilities: zero point two five plus zero point one five plus zero point two zero plus zero point four zero equals exactly one.
N050: Next, E of X: zero times zero point two five is zero; one times zero point one five is zero point one five; two times zero point two zero is zero point four zero; three times zero point four zero is one point two zero. Add them: zero point one five plus zero point four zero plus one point two zero equals one point seven five outages per day.
N051: Next, E of X squared: zero squared times zero point two five is zero; one times one times zero point one five is zero point one five; two times two times zero point two zero is zero point eight zero; three times three times zero point four zero is three point six zero. Add them: zero point one five plus zero point eight zero plus three point six zero equals four point five five.
N052: Now square the mean: press one point seven five, times, one point seven five, equals three point zero six two five. Subtract: four point five five minus three point zero six two five equals one point four eight seven five. That is the Variance.
N053: Finally, press the square-root key on one point four eight seven five: you get one point two one nine six — roughly one point two two outages. Notice how fast the basic calculator handled a four-row distribution with zero brackets and zero x-squared keys.
N053x: One quick exam extension on this same standard deviation: if a paper asks for the standard error of a forty-day average, meaning how much the sample mean itself can vary, simply divide the standard deviation by the square root of forty. Here, one point two one nine six divided by six point three two four six gives zero point one nine two eight.
N053a: One more tiny two-row table comes up in past papers right here: a single trial with only two results, yes or no. Say a customer renews a deposit with probability zero point eight zero, and does not with probability zero point two zero. Write one for yes and zero for no.
N053b: The mean is one times zero point eight zero, that is zero point eight zero. One times one is still one, so E of X squared is also zero point eight zero. Subtract the squared mean — zero point eight zero times zero point eight zero, which is zero point six four — and you get a variance of zero point one six.
N053c: Now multiply the two chances: zero point eight zero times zero point two zero is also zero point one six. That is the short way for one yes-or-no trial: variance is p times q, the chance of yes times the chance of no.
N053d: And one yes-or-no trial has a name in the papers: a Bernoulli trial.

**Linear Transformations: What Happens to Mean and Variance Under a + bX**
N054: Now Farooq brings in the rupee bill for those ATM outages. Every time Lucknow's ATM goes out of cash, the branch pays five hundred rupees in emergency cash-van charges, plus a fixed daily monitoring fee of two hundred rupees whether there is an outage or not. So total daily cost Y equals two hundred plus five hundred X.
N055: Do we need to rebuild the entire four-row table from scratch in rupees? Not at all. Linear transformation rules update the mean, variance, and standard deviation in one quick step.
N056: First, the mean follows both the fixed shift — two hundred here — and the multiplier — five hundred here. Expected daily cost equals two hundred plus five hundred times one point seven five. Press five hundred, times, one point seven five, equals eight hundred and seventy-five; plus two hundred equals one thousand and seventy-five rupees per day.
N057: Now pause and think about spread. Adding a fixed two hundred rupee fee to every single day lifts Monday, Tuesday, and Wednesday by the same two hundred rupees. Did the gap between a busy day and a quiet day change by even one paisa? No.
N058: That is why the constant a vanishes completely from Variance and Standard Deviation. Only the multiplier b affects spread: Standard Deviation gets multiplied by the absolute value of b, while Variance — because it is in squared units — gets multiplied by b squared.
N058a: Books change the letters. One writes a times X plus b, another writes a plus b times X. So do not learn the letter. The number that is added disappears. The number that multiplies X stays, and in variance it is squared.
N058b: One quick visual note before we finish Lucknow's cost spread: how does any discrete probability table look as a bar chart? When any discrete probability table is drawn as a bar chart, the height of each bar shows the probability of that value, and all the bar heights together add up to one.
N059: Keep this last memory hook close: Shift moves the mean alone; scale stretches the spread, and squares the variance.
N060: Let us check Lucknow's daily cost spread. Standard deviation of outages X was one point two one nine six. Multiply by five hundred — ignoring the two hundred fixed fee: press five hundred, times, one point two one nine six, equals six hundred and nine point eight rupees.
N061: Now try a past-exam favorite yourself — it takes three key presses. If the variance of a random variable X is three, what is the variance of four X plus two?
(pause 12 seconds)
N062: The constant plus two drops out completely. The multiplier four gets squared: four times four equals sixteen. Now multiply sixteen times three to get forty-eight. Never multiply three by four to get twelve, and never add two.
N063: For Alka's budgeting sheet, linear transformations let her test new vendor fee structures instantly without re-running the entire branch outage model.

**Case Study: Subarnarekha Bank, Jamshedpur Branch**
N064: Now let us step out of Lucknow and test our full toolkit at a fresh branch. Meet Branch Manager Dipankar, Credit Officer Barnali, and Risk Analyst Pranjal at Subarnarekha Bank's Jamshedpur branch.
N065: Jamshedpur has rolled out a Point of Sale, or POS, card-machine scheme for small merchants, and the board shows the three-row daily service-ticket table. Tickets X run from zero to two, with probability zero point two zero for zero tickets, zero point five zero for one ticket, and a missing value k for two tickets.
N066: Each technician visit costs four hundred rupees per ticket, plus a fixed one hundred rupee daily software monitoring fee — so total daily cost C equals one hundred plus four hundred X. Let us work through five exam-style questions.
N067: Question one. What must the missing probability k be for two daily tickets so that Barnali's table is a valid probability distribution?
(pause 10 seconds)
N068: Zero point two zero plus zero point five zero equals zero point seven zero. Subtract from one: one minus zero point seven zero equals zero point three zero. Do not mix it up with zero point seven zero, which is the sum of the first two rows rather than the remaining share.
N069: Question two. Using that complete three-row table — zero at zero point two zero, one at zero point five zero, and two at zero point three zero — calculate the expected number of daily POS tickets, E of X.
(pause 15 seconds)
N070: Multiply each row: zero times zero point two zero is zero; one times zero point five zero is zero point five zero; two times zero point three zero is zero point six zero. Add them: zero plus zero point five zero plus zero point six zero equals one point one tickets per day. Many pick one point zero by taking a simple unweighted average of zero, one, and two.
N071: Question three. Using E of X equal to one point one, calculate the variance and standard deviation of daily POS tickets X on your basic calculator.
(pause 30 seconds)
N072: First find E of X squared: zero times zero times zero point two zero is zero; one times one times zero point five zero is zero point five zero; two times two times zero point three zero is one point two zero. Add them: zero point five zero plus one point two zero equals one point seven zero.
N073: Next square the mean: one point one times one point one equals one point two one. Subtract: one point seven zero minus one point two one equals zero point four nine for Variance. Press square root on zero point four nine: you get exactly zero point seven zero tickets for Standard Deviation. Watch out for zero point six zero, which comes from forgetting to square the mean one point one before subtracting.
N074: Question four. Given Dipankar's daily cost formula C equals one hundred plus four hundred X, what is the expected daily POS support cost in rupees?
(pause 10 seconds)
N075: Multiply four hundred times one point one to get four hundred and forty, then add the fixed one hundred rupee software fee: five hundred and forty rupees per day. A common slip is stopping at four hundred and forty and forgetting the fixed fee.
N076: Question five. Using Standard Deviation of X equal to zero point seven zero tickets and the same cost formula C equals one hundred plus four hundred X, what is the standard deviation of daily support cost in rupees?
(pause 10 seconds)
N077: The fixed one hundred rupee shift drops out completely. Multiply four hundred times zero point seven zero: two hundred and eighty rupees. The near miss is three hundred and eighty rupees, from mistakenly adding the fixed one hundred rupee fee onto the standard deviation.

**Rapid-Fire Past-Exam Round**
N078: Let us finish with six quick questions, in the style of past papers.
N079: One. A list of all possible outcomes of a random variable together with their corresponding probability values is called what?
(pause 5 seconds)
N080: A probability distribution.
N081: Two. Which of these three is not a continuous random variable: a loan interest rate, a customer's waiting time, or the number of coins landing heads when three coins are flipped?
(pause 5 seconds)
N082: The number of coins landing heads when three coins are flipped — that is countable, so it is a discrete random variable.
N083: Three. The Normal distribution is the familiar bell curve. Is it a discrete probability distribution, or a continuous one?
(pause 5 seconds)
N084: A continuous probability distribution.
N085: Four. For a continuous random variable such as exact borrower waiting time, what is the probability that X equals one exact single number, like five point zero zero zero minutes?
(pause 5 seconds)
N086: Zero — continuous probability is always measured over an interval, never at one single exact point.
N087: Five. In a single loan trial, a borrower either pays the EMI on time with probability zero point nine zero, or defaults with probability zero point one zero. What is the variance of this single trial?
(pause 7 seconds)
N088: Multiply p times q: zero point nine zero times zero point one zero equals zero point zero nine.
N089: Six. A question paper prints capital F of three. In words, which probability is it asking for?
(pause 5 seconds)
N090: The probability that X is three or less. Capital F is the cumulative function, the running total up to that value, not the chance of exactly three.

**Close**
N091: Before we close today's notebook, pause for a moment and recall the four core steps we used to judge any uncertain bank product today.
(pause 12 seconds)
N092: First, verify that all probabilities add to one; second, compute Expected Value by summing x times P of x; third, find Variance and Standard Deviation by summing x times x times P of x and subtracting the mean squared; and fourth, apply a plus b X linear rules whenever fixed fees or scaling change.
[MIND MAP ON SCREEN: centre "Random Variables and Expectation" · "Discrete vs Continuous: Discrete counts jumps, Continuous measures smooth range; Continuous exact point probability = 0 (trap)" · "Distribution Functions: PMF discrete chance, PDF area equals chance; CDF F(x) = running total P(X<=x); Valid table: 0<=P<=1, total sums to 1; Exponential survival: P(T>t) = e to the power -t/mean" · "Expected Value: E(X) = sum of x*P(x); Probability-weighted long-run average outcome" · "Variance SD Bernoulli: Var(X) = E(X²) - [E(X)]²; SD = sqrt(Var), Standard Error = SD/sqrt(n); Bernoulli yes/no trial: Variance = p*q" · "Linear Rules: Y = a+bX: Mean = a+b*E(X); Constant a vanishes from spread (trap); SD(Y) = |b|*SD(X), Var(Y) = b²*Var(X)"]
N093: Try this one small habit at your desk this week: whenever a new deposit or loan pitch quotes an average return across optimistic, normal, and downturn scenarios, ask to see the probability weight on each row before trusting the headline number.
N094: Today we finished with a single yes-or-no borrower EMI check; next class, Alka asks what happens when Lucknow runs that same yes-or-no check across ten independent loans in a row — moving straight into the Binomial and Poisson distributions.
N095: Keep that weighted-average-and-spread habit open on your desk, and I will meet you in Lucknow when one yes-or-no check repeats ten times.

### Class A11: Ten Loans in a Row, or Three Outages a Day? Binomial and Poisson Distributions

**Warm-up & The Two Counting Worlds**
N001: Keep your basic calculator beside your notebook, and let us count what repeats.
N002: Last class ended with one yes-or-no trial: one borrower pays the EMI, or does not. We found that its variance is simply p times q, the chance of yes times the chance of no. Keep that p and q; today they carry the whole class.
N003: Now Branch Manager Alka puts the exact follow-up question on the conference table: what happens when Gomti Bank repeats that same yes-or-no check across ten independent loans in a row?
(pause 4 seconds)
N004: Right beside Alka's loan batch sits a second counting problem from Operations Officer Farooq: unexpected breakdowns at the lobby ATM, averaging three breakdowns a day, with no fixed upper limit on how many could strike.
N005: Those two branch problems introduce the two most tested discrete probability distributions in banking: the Binomial distribution for a fixed number of yes-or-no trials, and the Poisson distribution for rare independent events arriving over a fixed window of time or space.
[MIND MAP ON SCREEN: "Lesson roadmap: Binomial (BINS, PMF, Mean/Var/SD, Reverse, Mode) → Poisson (PMF, Scaling, Approximation) → Shape Card → Jabalpur Case → Exam Round"]

**Part 1 · The Binomial Distribution: Conditions and Probability Formula**
N006: Let us start with Alka's fixed loan batch and set out the four conditions a Binomial setting must satisfy, remembered cleanly by the letters B, I, N, S.
N007: B stands for Binary: every single trial has exactly two mutually exclusive outcomes—either success or failure, such as rejected or approved, default or paid on time.
N008: I stands for Independent: the outcome of one loan file never changes the probability of the next loan file.
N009: N stands for Number fixed: you know the exact count of trials n in advance—say five loans or ten loans—before you begin counting.
N010: S stands for Same probability: the probability of success p stays constant on every single trial, and the probability of failure q is always one minus p.
N011: Whenever all four BINS conditions hold, the probability of getting exactly r successes out of n trials equals n C r, multiplied by p raised to the power r, multiplied by q raised to the power n minus r.
N012: Remember from our probability class that n C r counts how many ways r successes can land inside n slots, while p to the power r times q to the power n minus r gives the chance of each specific sequence.
N013: Let us work Credit Officer Dheeraj's first small batch right now on a basic eight-function calculator with no power key and no brackets.
N014: Suppose Dheeraj checks a fixed batch of five independent retail loans, where each loan has a ten per cent—zero point one zero—chance of defaulting, so q is zero point nine zero.
N015: Try the first one on your calculator, and pause the video if you need longer. What is the probability that exactly two loans out of five default?
(pause 25 seconds)
N016: Step one: compute five C two—five times four divided by two equals ten. Jot down ten.
N017: Step two: compute zero point one zero squared—press zero point one, times, zero point one, equals zero point zero one. Multiply by ten: your display shows zero point one. Jot that down.
N018: Step three: compute zero point nine zero cubed—press zero point nine, times, zero point nine, times, zero point nine, equals zero point seven two nine.
N019: Step four: multiply zero point one by zero point seven two nine—your display reads zero point zero seven two nine, or seven point two nine per cent.
N020: Now watch how fast the complement rule handles the follow-up question often paired with this: what is the probability that at least one loan defaults?
(pause 25 seconds)
N021: Instead of adding every positive default count from one up to five separately, compute zero defaults first: five C zero is one and zero point one to the zero is one, so P of zero is simply zero point nine to the fifth power.
N022: On your basic calculator, multiply zero point nine by itself five times in a row, and the display reads zero point five nine zero four nine.
N023: Subtract from one: press one, minus, zero point five nine zero four nine, equals zero point four zero nine five one—rounded to zero point four zero nine five.
N024: One more slice from the same five-loan batch: what is the probability of at most one default, meaning X less than or equal to one?
(pause 30 seconds)
N025: Never forget zero. At most one always means zero defaults plus one default.
N026: Compute P of one: five C one is five, times zero point one zero gives zero point five, times zero point nine to the fourth power—zero point six five six one—gives zero point three two eight zero five.
N027: Add P of zero and P of one: zero point five nine zero four nine plus zero point three two eight zero five equals zero point nine one eight five four—or zero point nine one eight five.
N028: Now pick up your basic calculator and try a four-loan batch yourself.
N029: Out of four independent loans, each has a zero point two zero chance of late payment and a zero point eight zero chance of timely payment. Pause the video for a minute and find four probabilities in order: zero late loans, at least one, exactly one, and at most one.
(pause 30 seconds)
N030: Check your display step by step: P of zero is zero point eight to the fourth power—zero point eight times zero point eight is zero point six four, times zero point six four gives zero point four zero nine six; so P of at least one is one minus zero point four zero nine six, equal to zero point five nine zero four.
N031: For P of one, four times zero point two zero is zero point eight zero, times zero point eight cubed—zero point five one two—gives zero point four zero nine six; adding P of zero plus P of one gives zero point eight one nine two for at most one late loan.

**Part 2 · Binomial Mean, Variance, Standard Deviation, Reverse Sums, and Mode**
N032: Now let us return to Alka's full batch of ten retail loan applications, where each application independently has a twenty per cent—zero point two zero—rejection probability, so q is zero point eight zero.
N033: You never need a giant probability table to find the average and spread of a Binomial count: Mean equals n times p, Variance equals n times p times q, and Standard Deviation equals the square root of n times p times q.
N034: On Alka's ten-loan batch, press ten, times, zero point two, equals two point zero zero for the Mean; multiply two by zero point eight to get one point six zero for the Variance; then press the square-root key on one point six zero to get a Standard Deviation of one point two six four nine.
N035: Here is the most asked rule of the Binomial distribution: because Variance equals Mean multiplied by q, and q is strictly less than one, in a Binomial distribution Variance is always strictly smaller than the Mean.
N036: If an exam option claims a Binomial distribution has a Mean of five and a Variance of six, cross it out instantly—that is mathematically impossible.
N037: That exact relationship—Variance equals Mean times q—unlocks a classic reverse exam problem: what if a question gives you only the Mean and the Variance, and asks you to recover q, p, and the sample size n?
(pause 4 seconds)
N038: Suppose Regional Credit Head Kalpana hands Dheeraj a Binomial summary showing a Mean of six and a Variance of four point two, and asks how many loans were in the batch.
N039: Step one: divide Variance by Mean to isolate q—press four point two, divided by, six, equals zero point seven zero.
N040: Step two: subtract q from one to find p—one minus zero point seven zero equals zero point three zero.
N041: Step three: divide Mean by p to recover n—press six, divided by, zero point three zero, equals twenty loans.
N042: Check it forward: twenty times zero point three zero is six, and six times zero point seven zero is four point two.
N043: Your turn on the calculator: a Binomial distribution has a Mean of eight and a Variance of four point eight; find q, p, and n.
(pause 15 seconds)
N044: Divide four point eight by eight to get q equal to zero point six zero; subtract from one to get p equal to zero point four zero; divide eight by zero point four zero to get n equal to twenty—verify: twenty times zero point four is eight, times zero point six is four point eight.
N045: Now a question that past exams like to ask: finding the Mode—the single most likely count of successes.
N046: Compute the test number m equal to n plus one, multiplied by p.
N047: Look at our first case, Alka's ten-loan batch with p equal to zero point two zero: ten plus one is eleven, times zero point two zero equals two point two—not an integer, so drop the decimal and keep only the whole number part: the unique mode is two.
N048: Now take the famous past-exam trap: n equals eight and p equals zero point five zero. Eight plus one is nine, times zero point five zero equals four point five—never pick four point five as the mode. A discrete loan count cannot be four point five, so drop the decimal to get the unique mode of four.
N049: Now take the second case, where m lands on an exact whole integer: suppose n equals eleven and p equals zero point two five. Eleven plus one is twelve, times zero point two five equals exactly three.
N050: Whenever n plus one times p is an exact integer, the Binomial distribution is bimodal—two neighbouring counts tie for the peak, at m minus one and m, so here both two and three are modes with the same probability.
N051: Keep that rule clear in one line: non-integer drops the decimal; exact integer keeps itself and one below.
N052: Your turn right now: a Binomial batch has n equal to fourteen and p equal to zero point four zero; find its mode or modes.
(pause 10 seconds)
N053: Fourteen plus one is fifteen, times zero point four zero equals exactly six—an exact integer, so the distribution is bimodal with two modes, five and six.

**Part 3 · The Poisson Distribution: Rare Events, Scaling, and Approximation**
N054: Now turn from Alka's fixed loan batch to Operations Officer Farooq's lobby ATM log, where breakdowns arrive randomly through the day with no fixed cap n.
N055: Whenever we count rare, independent events occurring at a constant average rate lambda inside a fixed interval of time or space—ATM breakdowns per day, helpdesk calls per hour, or printing errors per page—we use the Poisson distribution.
N056: Notice the signature identity that separates Poisson from Binomial in one glance: in a Poisson distribution, Mean equals Variance equals lambda, and Standard Deviation equals the square root of lambda.
N057: The Poisson probability formula for exactly x events is e raised to the power minus lambda, times lambda raised to the power x, all divided by x factorial.
N058: And on a basic calculator, you do not even need factorials after P of zero: since P of zero equals e to the minus lambda, each new probability P of x equals the previous probability times lambda, divided by that new count x.
N059: One quick warning about the letter e in this formula: e is not an error term—it is the mathematical constant approximately equal to two point seven one eight.
N060: Usually the exam prints e to the minus lambda right inside the question. If it is ever missing and lambda is a whole number, multiply two point seven one eight by itself lambda times, jot that down, and divide one by that number.
N061: Let us work Farooq's ATM log together: breakdowns average lambda equal to three per day, and we are given e to the minus three equal to zero point zero four nine eight; find the Standard Deviation, P of zero, P of two, and P of at most two breakdowns.
N062: First, Standard Deviation is the square root of three—press three, press square root, and the display shows one point seven three two one. Next, P of zero is simply e to the minus three, which is zero point zero four nine eight.
N063: Now use the recurrence shortcut on your calculator: with zero point zero four nine eight on display, press times three, equals zero point one four nine four—that is P of one. Jot it down.
N064: With zero point one four nine four still on display, press times three, divided by two, equals zero point two two four one—that is P of two.
N065: Finally, for at most two breakdowns, add all three counts—never forget zero. Zero point zero four nine eight plus zero point one four nine four plus zero point two two four one equals zero point four two three three.
N066: As a quick check, factor out e to the minus three: add one, plus three, plus three squared over two — which is four point five — to get eight point five, and multiply by zero point zero four nine eight to reach zero point four two three three again.
N067: Now your turn on the basic calculator: suppose helpdesk errors average lambda equal to two per shift, with e to the minus two given as zero point one three five three; find P of one error, and P of at least one error.
(pause 15 seconds)
N068: P of one equals zero point one three five three times two, which is zero point two seven zero six.
N069: And P of at least one uses the complement rule—one minus P of zero: press one, minus, zero point one three five three, equals zero point eight six four seven.
N070: Now watch a very common time-window twist in Poisson problems: what if the question gives an hourly rate, yet asks for a twenty-minute window or a six-hour shift?
(pause 4 seconds)
N071: Suppose Farooq's call desk receives an average of six calls per hour, and Alka asks for the probability of receiving exactly two calls in a twenty-minute window, given e to the minus two equal to zero point one three five three.
N072: Never compute an hourly probability and divide it by three—always scale lambda proportionally first.
N073: Twenty minutes is one-third of sixty minutes, so press six, times twenty, divided by sixty, equals a new lambda of two calls per twenty minutes.
N074: Now apply the Poisson formula with lambda equal to two: P of two equals zero point one three five three times two times two divided by two, which is zero point two seven zero six.
N075: Try scaling lambda yourself: a branch server averages one glitch every two hours; find the probability of exactly one glitch during a six-hour banking day, given e to the minus three equal to zero point zero four nine eight.
(pause 15 seconds)
N076: Six hours is three blocks of two hours, so scale lambda first: one times six divided by two equals three glitches per six-hour day.
N077: Now multiply e to the minus three by three: zero point zero four nine eight times three equals zero point one four nine four.
N078: Remember this simple order: when the time window changes, scale lambda first, then compute the probability.
N079: Finally, what connects our two worlds—Binomial and Poisson—into one bridge?
(pause 4 seconds)
N080: Whenever a Binomial problem has a very large number of trials n and a very small success probability p, computing huge powers like zero point nine nine to the two hundredth power is painful on a basic calculator, so Poisson steps in cleanly by setting lambda equal to n times p.
N081: Suppose Lucknow's clearing cell processes two hundred cheques with a one per cent—zero point zero one—bounce probability, and we are given e to the minus two equal to zero point one three five three.
N082: Set lambda equal to two hundred times zero point zero one, which is two. Then P of zero bounces is zero point one three five three, and P of one bounce is zero point one three five three times two, which is zero point two seven zero six.
N083: Adding P of zero and P of one gives zero point four zero five nine for at most one bounce, so the probability of two or more bounces is one minus zero point four zero five nine, equal to zero point five nine four one.
N084: Check how close the two spreads are: exact Binomial Standard Deviation is the square root of two hundred times zero point zero one times zero point nine nine—square root of one point nine eight, equal to one point four zero seven one—while Poisson Standard Deviation is square root of two, equal to one point four one four two; almost identical.
N085: Try one fast Poisson approximation yourself: five hundred new debit cards are issued with a defect rate of zero point zero zero two, and e to the minus one is given as zero point three six seven nine; find the probability that zero cards are defective.
(pause 10 seconds)
N086: Multiply five hundred by zero point zero zero two to get lambda equal to one.
N087: With lambda equal to one, P of zero is simply e to the minus one, which is zero point three six seven nine.
N087a: Before we wrap up Poisson, watch out for one unusual past-paper twist when lambda is very large: a restaurant gets one hundred visitors a day on average, and the question asks for the chance of getting exactly one hundred. Your calculator cannot work out the factorial of one hundred.
N087b: When the count asked equals a large average lambda, the bell curve gives a quick exam shortcut: one divided by the square root of two times pi times lambda.
N087c: Take pi as three point one four one six. Two times pi, times a hundred, is six hundred and twenty-eight point three two. Its square root is twenty-five point zero seven. One divided by that is about zero point zero four.
N087d: So even the most likely number has only a four per cent chance. In the exam, pick the option closest to zero point zero four.
N087e: And how far can the crowd swing on a normal day? For a large lambda, we can also estimate the spread with the bell curve, which we will study in full next class. The standard deviation is the square root of lambda, which is ten, and under the bell curve ninety-five per cent of days lie within roughly two standard deviations — one point nine six times ten, or about twenty visitors on either side — from around eighty to one hundred twenty visitors.

**Part 4 · Shape Card: Skewness and Kurtosis of Binomial and Poisson**
N088: Past exams also ask how the Binomial and Poisson curves are shaped, starting with the fact that a Poisson curve sits highest near its average, lambda. Two measures tell us more: skewness, how far a curve leans, and kurtosis, how sharp its peak is. Each curve has one short formula for each.
N089: For a Binomial distribution, skewness is q minus p divided by the square root of n p q — so whenever p equals zero point five, skewness is zero and the curve is perfectly symmetrical. Its kurtosis, written beta-two, is three plus a fraction: one minus six p q on top, and n p q at the bottom.
N090: For a Poisson distribution, skewness is one divided by the square root of lambda. That number is always above zero, so Poisson always leans to the right. It is positively skewed, and it grows more symmetrical as lambda increases. Its kurtosis, beta-two, is simply three plus one divided by lambda.
N091: Quick numbers check on lambda equal to four: square root of four is two, so Poisson skewness is one divided by two equal to zero point five zero, and kurtosis beta-two is three plus one divided by four, equal to three point two five.

**Part 5 · Five-Question Case Study: Mahakoshal Bank, Jabalpur**
N092: Now let us test every tool together at another branch: Mahakoshal Bank in Jabalpur, where Branch Manager Sudhakar, Credit Officer Nidhi, and Risk Officer Arjun are reviewing two audit sheets.
N093: Question one: Nidhi tracks one hundred independent microloans where forty per cent—zero point four zero—are repeat borrowers and sixty per cent—zero point six zero—are first-timers; calculate the Binomial Variance and Standard Deviation of repeat borrowers.
(pause 20 seconds)
N094: Variance is one hundred times zero point four zero times zero point six zero, equal to twenty-four; press square root on twenty-four, and the display shows four point eight nine nine zero.
N095: Question two: Sudhakar checks a small batch of five independent loan files where each has an equal zero point five zero chance of needing collateral re-valuation; find the mode or modes of this Binomial count.
(pause 10 seconds)
N096: Five plus one is six, times zero point five zero equals exactly three—an exact integer, so the distribution is bimodal with modes two and three.
N097: Question three: Arjun reviews lobby ATM cash-jam logs averaging lambda equal to two jams per day, with e to the minus two equal to zero point one three five three; find the probability of strictly fewer than two jams in a day.
(pause 20 seconds)
N098: Strictly fewer than two means zero jams plus one jam: P of zero is zero point one three five three, P of one is zero point one three five three times two equal to zero point two seven zero six, and adding them gives zero point four zero five nine.
N099: Question four: on peak festival days, Arjun's ATM alert rate rises to a Poisson mean of lambda equal to four per day; state the Variance and compute the Standard Deviation.
(pause 7 seconds)
N100: In a Poisson distribution, Variance equals the Mean, so Variance is four, and Standard Deviation is the square root of four, which is exactly two.
N101: Question five: if Arjun's daily Poisson rate climbs further from four to six, does the skewness of the distribution increase or decrease?
(pause 7 seconds)
N102: It decreases: Poisson skewness is one divided by the square root of lambda, so it drops from zero point five zero at lambda four down to zero point four zero eight two at lambda six as the curve grows more symmetrical.

**Part 6 · Five-Question Exam Round, Recall, and Homework**
N103: Let us finish with five fast exam-style questions. Question one: in which distribution is Variance strictly smaller than the Mean, and in which distribution does Variance equal the Mean?
(pause 8 seconds)
N104: Variance is strictly smaller than Mean in the Binomial distribution, and Variance equals Mean in the Poisson distribution.
N105: Question two: in the Poisson probability formula, what does the letter e represent, and what is its approximate numerical value?
(pause 8 seconds)
N106: It is a mathematical constant approximately equal to two point seven one eight—never an error term.
N107: Question three, in the style of a past paper: a call centre averages one hundred calls per day under a Poisson distribution; if the daily average rises from one hundred to one hundred and twenty calls, what happens to the probability of receiving exactly one hundred calls?
(pause 10 seconds)
N108: That probability decreases, because the peak of the Poisson curve shifts rightward from one hundred toward one hundred and twenty.
N109: Question four: if a branch averages two errors per hour, can you compute the hourly probability of one error and multiply that probability by three to get the three-hour probability?
(pause 5 seconds)
N110: No—never multiply probabilities by time; scale lambda to six first, then compute the Poisson probability.
N111: Question five: what is the formula for the skewness of a Binomial distribution, and when does it equal zero?
(pause 10 seconds)
N112: Skewness equals q minus p divided by the square root of n p q, and it equals zero whenever p equals zero point five zero.
N113: Before we close today's notebook, recall four things: the Binomial conditions and spread, the Binomial mode, the Poisson mean and its scaling, and the bridge from Binomial to Poisson.
(pause 12 seconds)
N114: Binomial needs fixed n independent yes-or-no trials with Variance smaller than Mean; Binomial mode drops decimals on non-integers and is bimodal on exact integers; Poisson has Mean equal to Variance equal to lambda and always scales lambda before computing; and large n with small p links Binomial to Poisson via lambda equal to n p.
[MIND MAP ON SCREEN: centre "Binomial and Poisson" · "Binomial BINS Conditions: Binary two outcomes; Independent trials; Fixed count n; Same probability p, q=1-p" · "Binomial Probability: P(r) = nCr pʳ qⁿ⁻ʳ; At least one = 1 - P(0); At most one includes P(0) (trap)" · "Binomial Spread and Mode: Mean = np, Variance = npq; Variance always below mean; Reverse q = Variance / Mean; Mode m=(n+1)p, integer bimodal (trap)" · "Poisson Distribution: Rare events in fixed window; Mean = Variance = lambda; SD = root(lambda), e = 2.718; P(x) = e to the power -lambda lambdaˣ / x!" · "Poisson Scaling and Bridge: Scale lambda before computing probability; Large n, small p: lambda = np; Recurrence: P(x) = P(x-1) lambda/x" · "Skewness and Kurtosis: Binomial skew = (q-p)/root(npq); Binomial kurtosis = 3 + (1-6pq)/npq; Poisson skew = 1/root(lambda); Poisson kurtosis = 3 + 1/lambda"]
N115: Watch two common slips: picking four point five as the Binomial mode when n is eight and p is zero point five, and forgetting P of zero inside an at-most Poisson sum.
N116: Here is your homework sum for our next class: if a Poisson random variable has a variance of sixteen, what are its mean and standard deviation?
(pause 3 seconds)
N117: Today we counted discrete whole numbers; next class, Alka opens a file of continuous measurements—exact borrower wait times and asset returns—as we enter the Normal distribution and the Z-table.
N118: Keep that Binomial-versus-Poisson split clear in your head, and I will meet you in our next class.
